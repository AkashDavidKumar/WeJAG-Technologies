import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';

function FloatingNodes() {
  const groupRef = useRef(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.08;
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.08;
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.8}>
        <mesh position={[1.8, 0.4, -0.5]}>
          <icosahedronGeometry args={[0.9, 1]} />
          <meshStandardMaterial color="#163A50" wireframe transparent opacity={0.28} />
        </mesh>
      </Float>
      <Float speed={2} rotationIntensity={0.6} floatIntensity={1}>
        <mesh position={[-1.4, -0.5, 0.2]}>
          <octahedronGeometry args={[0.55, 0]} />
          <meshStandardMaterial color="#FFA51F" wireframe transparent opacity={0.45} />
        </mesh>
      </Float>
      <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.6}>
        <mesh position={[0.2, 1.1, -1.2]}>
          <torusGeometry args={[0.65, 0.025, 16, 48]} />
          <meshStandardMaterial color="#53758A" transparent opacity={0.4} />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroScene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 4, 4]} intensity={1.2} color="#ffffff" />
      <pointLight position={[-3, -2, 2]} intensity={0.8} color="#FFA51F" />
      <FloatingNodes />
    </Canvas>
  );
}
