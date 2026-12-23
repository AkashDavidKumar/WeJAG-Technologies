import process from 'node:process';
import { Buffer } from 'node:buffer';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Vite dev-only middleware so `POST /api/contact` executes `api/contact.js`
 * during `npm run dev` (localhost:5173) as well as in Vercel production.
 */
function localApiPlugin() {
  return {
    name: 'local-api-contact',
    configureServer(server) {
      const env = loadEnv('development', process.cwd(), '');
      Object.assign(process.env, env);

      server.middlewares.use('/api/contact', async (req, res) => {
        try {
          const chunks = [];
          for await (const chunk of req) {
            chunks.push(chunk);
          }
          const rawBody = Buffer.concat(chunks).toString('utf8');
          req.body = rawBody || undefined;

          const wrappedRes = {
            setHeader(name, value) {
              res.setHeader(name, value);
            },
            status(code) {
              res.statusCode = code;
              return wrappedRes;
            },
            json(payload) {
              if (!res.getHeader('Content-Type')) {
                res.setHeader('Content-Type', 'application/json');
              }
              res.end(JSON.stringify(payload));
              return wrappedRes;
            },
          };

          const { default: handler } = await import('./api/contact.js');
          await handler(req, wrappedRes);
        } catch (err) {
          console.error('[vite-local-api]', err);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Local API handler error.' }));
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localApiPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'motion-vendor': ['framer-motion', 'gsap'],
          'three-vendor': ['three', '@react-three/fiber', '@react-three/drei'],
        },
      },
    },
  },
});
