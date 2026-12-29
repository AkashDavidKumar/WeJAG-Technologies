import fs from 'node:fs';
import path from 'node:path';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const SITE_URL = 'https://www.wejagtech.com';

const ROUTES = [
  {
    path: '/',
    title: 'WeJAG Technologies | Web Development, Mobile Apps & Digital Solutions',
    description:
      'WeJAG Technologies is an emerging technology company delivering innovative web development, mobile application development and digital solutions to help businesses grow through technology.',
    h1: 'Turn Ideas Into Reality — WeJAG Technologies',
    body: 'WeJAG Technologies is an emerging technology company delivering innovative web development, mobile application development, custom software, AI automation, and IT infrastructure solutions. Code today, lead tomorrow.',
  },
  {
    path: '/about',
    title: 'About Us | WeJAG Technologies',
    description:
      'Learn about WeJAG Technologies—our story, vision, mission, core values, culture, and leadership.',
    h1: 'About WeJAG Technologies',
    body: 'WeJAG Technologies is a multidisciplinary technology solutions company focused on web development, mobile applications, custom software, intelligent automation, and network engineering.',
  },
  {
    path: '/services',
    title: 'Services | WeJAG Technologies',
    description:
      'Explore WeJAG Technologies services: Web Design & Development, Software Development, Mobile App Development, AI & Intelligent Automation, SaaS & Product Development, and Network Engineering & IT Solutions.',
    h1: 'WeJAG Technologies Services',
    body: 'End-to-end technology services: Web Design & Development, Software Development, Mobile App Development, AI & Intelligent Automation, SaaS & Product Development, and Network Engineering & IT Solutions.',
  },
  {
    path: '/products',
    title: 'Products | WeJAG Technologies',
    description: 'Software products by WeJAG Technologies.',
    h1: 'Software Products — WeJAG Technologies',
    body: 'Explore modular software products built for growing organizations by WeJAG Technologies.',
  },
  {
    path: '/industries',
    title: 'Industries | WeJAG Technologies',
    description:
      'Discover how WeJAG Technologies supports Education, Healthcare, Retail & E-commerce, Hospitality, Real Estate, Corporate & Enterprises, and Startups.',
    h1: 'Industries We Serve — WeJAG Technologies',
    body: 'Digital solutions tailored for Education, Healthcare, Retail & E-commerce, Hospitality, Real Estate, Corporate & Enterprises, and Startups.',
  },
  {
    path: '/projects',
    title: 'Projects | WeJAG Technologies',
    description: 'Explore WeJAG Technologies projects and upcoming client engagements.',
    h1: 'Projects & Engagements — WeJAG Technologies',
    body: 'Explore active and upcoming client work at WeJAG Technologies, including the Bishop Ambrose College website redesign.',
  },
  {
    path: '/our-process',
    title: 'Our Process | WeJAG Technologies',
    description:
      'Discover how WeJAG Technologies delivers projects across seven structured stages: Discover, Plan, Design, Develop, Test, Launch, and Support.',
    h1: 'Our Process — WeJAG Technologies',
    body: 'Our seven-stage development process: Discover, Plan, Design, Develop, Test, Launch, and Support.',
  },
  {
    path: '/contact',
    title: 'Contact Us | WeJAG Technologies',
    description:
      'Get in touch with WeJAG Technologies to discuss your website, mobile app, custom software, AI automation, or IT infrastructure project.',
    h1: 'Contact WeJAG Technologies',
    body: 'Get in touch with WeJAG Technologies to discuss your web development, mobile application, software, or IT infrastructure project.',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | WeJAG Technologies',
    description: 'Draft Privacy Policy for WeJAG Technologies.',
    h1: 'Privacy Policy — WeJAG Technologies',
    body: 'Privacy Policy explaining how WeJAG Technologies handles enquiry information submitted through https://wejagtech.com/.',
  },
  {
    path: '/terms-and-conditions',
    title: 'Terms & Conditions | WeJAG Technologies',
    description: 'Draft Terms and Conditions for using the WeJAG Technologies website.',
    h1: 'Terms & Conditions — WeJAG Technologies',
    body: 'Terms and Conditions governing access to and use of https://wejagtech.com/.',
  },
  {
    path: '/cookie-policy',
    title: 'Cookie Policy | WeJAG Technologies',
    description: 'Draft Cookie Policy for WeJAG Technologies.',
    h1: 'Cookie Policy — WeJAG Technologies',
    body: 'Cookie Policy explaining essential browser storage used on https://wejagtech.com/.',
  },
];

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildStaticFallback(route) {
  return `<div id="root"></div><noscript><main style="font-family:system-ui,sans-serif;max-width:960px;margin:0 auto;padding:48px 20px;color:#1A1E24;"><h1>${escapeHtml(
    route.h1
  )}</h1><p>${escapeHtml(
    route.body
  )}</p><nav aria-label="Primary"><a href="/">Home</a> | <a href="/about">About</a> | <a href="/services">Services</a> | <a href="/products">Products</a> | <a href="/industries">Industries</a> | <a href="/projects">Projects</a> | <a href="/our-process">Our Process</a> | <a href="/contact">Contact</a></nav></main></noscript>`;
}

function main() {
  const baseHtmlPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(baseHtmlPath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }
  const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');

  for (const route of ROUTES) {
    const canonical = `${SITE_URL}${route.path === '/' ? '/' : route.path}`;
    const safeTitle = escapeHtml(route.title);
    const safeDesc = escapeHtml(route.description);

    let html = baseHtml
      .replace(/<title>.*?<\/title>/s, `<title>${safeTitle}</title>`)
      .replace(
        /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/s,
        `<meta name="description" content="${safeDesc}" />`
      )
      .replace(
        /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/s,
        `<link rel="canonical" href="${canonical}" />`
      )
      .replace(
        /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/s,
        `<meta property="og:title" content="${safeTitle}" />`
      )
      .replace(
        /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/s,
        `<meta property="og:description" content="${safeDesc}" />`
      )
      .replace(
        /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/s,
        `<meta property="og:url" content="${canonical}" />`
      )
      .replace(
        /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/s,
        `<meta name="twitter:title" content="${safeTitle}" />`
      )
      .replace(
        /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/s,
        `<meta name="twitter:description" content="${safeDesc}" />`
      )
      .replace('<div id="root"></div>', buildStaticFallback(route));

    if (route.path === '/') {
      fs.writeFileSync(baseHtmlPath, html, 'utf8');
    } else {
      const routeDir = path.join(DIST_DIR, route.path.slice(1));
      fs.mkdirSync(routeDir, { recursive: true });
      fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf8');
    }
  }

  console.log(`[prerender-seo] Generated static SEO HTML for ${ROUTES.length} routes.`);
}

main();
