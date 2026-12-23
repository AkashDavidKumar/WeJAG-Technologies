import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, RoundedBox } from '@react-three/drei';

/**
 * Stylized Anime-inspired 3D Character 1: Software Architect & Debugger
 * - Coding on a laptop with typing hand motion
 * - Floating holographic code windows that pulse when debugging is active
 */
function CoderCharacter({ active }) {
  const leftArm = useRef(null);
  const rightArm = useRef(null);
  const headRef = useRef(null);
  const screenGlow = useRef(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const speed = active ? 10 : 5;
    if (leftArm.current) leftArm.current.rotation.x = -0.6 + Math.sin(t * speed) * 0.14;
    if (rightArm.current) rightArm.current.rotation.x = -0.6 + Math.cos(t * speed) * 0.14;
    if (headRef.current) headRef.current.rotation.y = Math.sin(t * 0.8) * 0.08;
    if (screenGlow.current) {
      screenGlow.current.material.emissiveIntensity = active ? 1.4 + Math.sin(t * 6) * 0.4 : 0.7;
    }
  });

  return (
    <group position={[0, -0.5, 0]}>
      {/* Desk */}
      <RoundedBox args={[2.1, 0.1, 1.1]} radius={0.04} position={[0, 0.1, 0.35]}>
        <meshStandardMaterial color="#163A50" metalness={0.2} roughness={0.5} />
      </RoundedBox>

      {/* Laptop Base & Screen */}
      <RoundedBox args={[0.85, 0.04, 0.55]} radius={0.015} position={[0, 0.17, 0.25]}>
        <meshStandardMaterial color="#111820" metalness={0.6} roughness={0.3} />
      </RoundedBox>
      <group position={[0, 0.42, 0.0]} rotation={[-0.22, 0, 0]}>
        <RoundedBox args={[0.85, 0.52, 0.03]} radius={0.015}>
          <meshStandardMaterial color="#111820" metalness={0.6} roughness={0.3} />
        </RoundedBox>
        <mesh ref={screenGlow} position={[0, 0, 0.02]}>
          <planeGeometry args={[0.76, 0.44]} />
          <meshStandardMaterial
            color={active ? '#FFA51F' : '#53758A'}
            emissive={active ? '#FFA51F' : '#38bdf8'}
            emissiveIntensity={0.8}
          />
        </mesh>
      </group>

      {/* Character Torso */}
      <RoundedBox args={[0.58, 0.72, 0.34]} radius={0.12} position={[0, 0.52, -0.25]}>
        <meshStandardMaterial color="#163A50" roughness={0.4} />
      </RoundedBox>

      {/* Anime-style Head & Hair */}
      <group ref={headRef} position={[0, 1.15, -0.22]}>
        <mesh>
          <sphereGeometry args={[0.28, 24, 24]} />
          <meshStandardMaterial color="#FDE2C8" roughness={0.5} />
        </mesh>
        {/* Stylized Hair */}
        <mesh position={[0, 0.12, -0.03]}>
          <sphereGeometry args={[0.3, 20, 20, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
          <meshStandardMaterial color="#111820" roughness={0.6} />
        </mesh>
        {/* Glasses */}
        <mesh position={[-0.1, 0.02, 0.26]}>
          <torusGeometry args={[0.06, 0.012, 8, 20]} />
          <meshStandardMaterial color="#FFA51F" metalness={0.7} />
        </mesh>
        <mesh position={[0.1, 0.02, 0.26]}>
          <torusGeometry args={[0.06, 0.012, 8, 20]} />
          <meshStandardMaterial color="#FFA51F" metalness={0.7} />
        </mesh>
      </group>

      {/* Typing Arms */}
      <mesh ref={leftArm} position={[-0.34, 0.48, -0.05]}>
        <capsuleGeometry args={[0.075, 0.36, 8, 12]} />
        <meshStandardMaterial color="#53758A" />
      </mesh>
      <mesh ref={rightArm} position={[0.34, 0.48, -0.05]}>
        <capsuleGeometry args={[0.075, 0.36, 8, 12]} />
        <meshStandardMaterial color="#53758A" />
      </mesh>

      {/* Floating Code Windows */}
      <Float speed={2.2} floatIntensity={0.25}>
        <group position={[-0.95, 1.05, 0.1]} rotation={[0, 0.35, 0]}>
          <RoundedBox args={[0.56, 0.38, 0.02]} radius={0.02}>
            <meshStandardMaterial
              color="#111820"
              emissive={active ? '#FFA51F' : '#163A50'}
              emissiveIntensity={active ? 0.55 : 0.25}
              transparent
              opacity={0.9}
            />
          </RoundedBox>
        </group>
      </Float>
      <Float speed={1.8} floatIntensity={0.3}>
        <group position={[0.98, 1.15, 0.15]} rotation={[0, -0.35, 0]}>
          <RoundedBox args={[0.52, 0.34, 0.02]} radius={0.02}>
            <meshStandardMaterial
              color="#163A50"
              emissive={active ? '#38bdf8' : '#53758A'}
              emissiveIntensity={active ? 0.6 : 0.3}
              transparent
              opacity={0.9}
            />
          </RoundedBox>
        </group>
      </Float>
    </group>
  );
}

/**
 * Stylized Anime-inspired 3D Character 2: Educator & Product Strategist
 * - Standing beside a whiteboard with animated concept blocks
 * - Explaining gestures
 */
function TeacherCharacter({ active }) {
  const gestureArm = useRef(null);
  const conceptOrb = useRef(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (gestureArm.current) {
      gestureArm.current.rotation.z = -0.7 + Math.sin(t * (active ? 4.5 : 2.2)) * 0.35;
    }
    if (conceptOrb.current) {
      conceptOrb.current.rotation.y = t * (active ? 2.2 : 0.9);
      conceptOrb.current.position.y = 1.05 + Math.sin(t * 2) * 0.08;
    }
  });

  return (
    <group position={[0, -0.65, 0]}>
      {/* Whiteboard */}
      <group position={[0.45, 0.95, -0.45]} rotation={[0, -0.2, 0]}>
        <RoundedBox args={[1.55, 1.05, 0.06]} radius={0.03}>
          <meshStandardMaterial color="#EAF1F5" roughness={0.2} />
        </RoundedBox>
        <RoundedBox args={[1.62, 1.12, 0.04]} radius={0.03} position={[0, 0, -0.02]}>
          <meshStandardMaterial color="#163A50" />
        </RoundedBox>
        {/* Concept bars on whiteboard */}
        <mesh position={[-0.35, 0.18, 0.04]}>
          <boxGeometry args={[0.45, 0.12, 0.02]} />
          <meshStandardMaterial color="#FFA51F" emissive="#FFA51F" emissiveIntensity={active ? 0.6 : 0.2} />
        </mesh>
        <mesh position={[0.15, -0.05, 0.04]}>
          <boxGeometry args={[0.7, 0.12, 0.02]} />
          <meshStandardMaterial color="#163A50" />
        </mesh>
        <mesh position={[-0.1, -0.28, 0.04]}>
          <boxGeometry args={[0.55, 0.12, 0.02]} />
          <meshStandardMaterial color="#53758A" />
        </mesh>
      </group>

      {/* Character */}
      <group position={[-0.55, 0, 0.1]}>
        {/* Legs */}
        <mesh position={[-0.12, 0.3, 0]}>
          <capsuleGeometry args={[0.075, 0.45, 8, 12]} />
          <meshStandardMaterial color="#111820" />
        </mesh>
        <mesh position={[0.12, 0.3, 0]}>
          <capsuleGeometry args={[0.075, 0.45, 8, 12]} />
          <meshStandardMaterial color="#111820" />
        </mesh>
        {/* Torso */}
        <RoundedBox args={[0.52, 0.68, 0.3]} radius={0.1} position={[0, 0.88, 0]}>
          <meshStandardMaterial color="#53758A" />
        </RoundedBox>
        {/* Head */}
        <group position={[0, 1.48, 0]}>
          <mesh>
            <sphereGeometry args={[0.25, 24, 24]} />
            <meshStandardMaterial color="#FDE2C8" />
          </mesh>
          <mesh position={[0, 0.1, -0.04]}>
            <sphereGeometry args={[0.27, 20, 20, 0, Math.PI * 2, 0, Math.PI * 0.62]} />
            <meshStandardMaterial color="#163A50" />
          </mesh>
        </group>
        {/* Explaining Arm */}
        <mesh ref={gestureArm} position={[0.36, 0.95, 0.1]}>
          <capsuleGeometry args={[0.07, 0.38, 8, 12]} />
          <meshStandardMaterial color="#FFA51F" />
        </mesh>
      </group>

      {/* Floating Animated Programming Concept */}
      <mesh ref={conceptOrb} position={[0.55, 1.05, 0.3]}>
        <octahedronGeometry args={[0.22, 0]} />
        <meshStandardMaterial
          color="#FFA51F"
          emissive="#FFA51F"
          emissiveIntensity={active ? 0.9 : 0.35}
          wireframe
        />
      </mesh>
    </group>
  );
}

/**
 * Stylized Anime-inspired 3D Character 3: Network & Systems Engineer
 * - Server rack with blinking status LEDs
 * - Animated network connection nodes & lines
 */
function NetworkCharacter({ active }) {
  const pulseRef = useRef(null);
  const armRef = useRef(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (pulseRef.current) {
      pulseRef.current.position.x = -0.35 + ((t * (active ? 1.4 : 0.6)) % 1) * 1.05;
    }
    if (armRef.current) {
      armRef.current.rotation.x = -0.4 + Math.sin(t * 2.5) * 0.12;
    }
  });

  return (
    <group position={[0, -0.65, 0]}>
      {/* Server Rack */}
      <group position={[0.58, 0.78, -0.25]}>
        <RoundedBox args={[0.72, 1.45, 0.56]} radius={0.04}>
          <meshStandardMaterial color="#111820" metalness={0.5} roughness={0.4} />
        </RoundedBox>
        {[0.45, 0.15, -0.15, -0.45].map((yPos, i) => (
          <group key={yPos} position={[0, yPos, 0.29]}>
            <mesh>
              <boxGeometry args={[0.58, 0.16, 0.02]} />
              <meshStandardMaterial color="#163A50" />
            </mesh>
            <mesh position={[0.2, 0, 0.02]}>
              <sphereGeometry args={[0.028, 12, 12]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? '#FFA51F' : '#38bdf8'}
                emissive={i % 2 === 0 ? '#FFA51F' : '#38bdf8'}
                emissiveIntensity={active ? 1.8 : 0.9}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Network Engineer Character */}
      <group position={[-0.48, 0, 0.1]}>
        <mesh position={[-0.12, 0.3, 0]}>
          <capsuleGeometry args={[0.075, 0.45, 8, 12]} />
          <meshStandardMaterial color="#163A50" />
        </mesh>
        <mesh position={[0.12, 0.3, 0]}>
          <capsuleGeometry args={[0.075, 0.45, 8, 12]} />
          <meshStandardMaterial color="#163A50" />
        </mesh>
        <RoundedBox args={[0.52, 0.68, 0.3]} radius={0.1} position={[0, 0.88, 0]}>
          <meshStandardMaterial color="#111820" />
        </RoundedBox>
        <group position={[0, 1.48, 0]}>
          <mesh>
            <sphereGeometry args={[0.25, 24, 24]} />
            <meshStandardMaterial color="#FDE2C8" />
          </mesh>
          <mesh position={[0, 0.11, -0.02]}>
            <sphereGeometry args={[0.27, 20, 20, 0, Math.PI * 2, 0, Math.PI * 0.58]} />
            <meshStandardMaterial color="#53758A" />
          </mesh>
        </group>
        {/* Configuring Tablet / Arm */}
        <mesh ref={armRef} position={[0.32, 0.88, 0.2]}>
          <capsuleGeometry args={[0.068, 0.34, 8, 12]} />
          <meshStandardMaterial color="#53758A" />
        </mesh>
      </group>

      {/* Animated Network Connection Line + Data Packet */}
      <mesh position={[0.15, 0.92, 0.05]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.012, 0.012, 1.05, 8]} />
        <meshStandardMaterial color="#53758A" transparent opacity={0.6} />
      </mesh>
      <mesh ref={pulseRef} position={[0, 0.92, 0.05]}>
        <sphereGeometry args={[0.055, 16, 16]} />
        <meshStandardMaterial color="#FFA51F" emissive="#FFA51F" emissiveIntensity={1.6} />
      </mesh>
    </group>
  );
}

export default function Founders3DScene({ variant, active }) {
  return (
    <Canvas
      camera={{ position: [0, 0.8, 3.6], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[3, 5, 4]} intensity={1.15} />
      <pointLight position={[-3, 2, 3]} intensity={0.6} color="#FFA51F" />
      {variant === 'coder' && <CoderCharacter active={active} />}
      {variant === 'teacher' && <TeacherCharacter active={active} />}
      {variant === 'network' && <NetworkCharacter active={active} />}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.9}
      />
    </Canvas>
  );
}
