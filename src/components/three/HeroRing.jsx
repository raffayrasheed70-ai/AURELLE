import { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';

const GOLD = { color: '#c9a66b', metalness: 1, roughness: 0.18 };

function Sculpture({ pointer, still }) {
  const group = useRef();
  const a = useRef();
  const b = useRef();
  const c = useRef();
  useFrame(({ clock, camera, viewport }) => {
    const t = still ? 2 : clock.elapsedTime;
    const scrolled = Math.min(window.scrollY / window.innerHeight, 1);
    a.current.rotation.set(t * 0.14 + 0.4, t * 0.2, 0);
    b.current.rotation.set(1.2 - t * 0.1, 0.3, t * 0.16);
    c.current.rotation.set(t * 0.22, 1.1 + t * 0.12, 0);
    group.current.position.y = Math.sin(t * 0.7) * 0.12 + scrolled * 1.2;
    group.current.rotation.y += ((pointer.current.x * 0.5) - group.current.rotation.y) * 0.04;
    group.current.rotation.x += ((pointer.current.y * 0.35) - group.current.rotation.x) * 0.04;
    group.current.scale.setScalar(Math.min(1, viewport.width / 4.8));
    camera.position.z = 6 + scrolled * 1.5;
  });
  return (
    <group ref={group}>
      <mesh ref={a}><torusGeometry args={[1.65, 0.11, 48, 160]} /><meshStandardMaterial {...GOLD} /></mesh>
      <mesh ref={b}><torusGeometry args={[1.25, 0.045, 32, 160]} /><meshStandardMaterial {...GOLD} roughness={0.3} /></mesh>
      <mesh ref={c}><torusGeometry args={[0.82, 0.02, 24, 120]} /><meshStandardMaterial {...GOLD} /></mesh>
      <mesh><sphereGeometry args={[0.2, 48, 48]} /><meshPhysicalMaterial color="#f5f1e9" roughness={0.15} clearcoat={1} metalness={0.1} /></mesh>
    </group>
  );
}

export default function HeroRing({ still, active }) {
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    if (still) return undefined;
    const move = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [still]);
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 40 }} dpr={[1, 1.75]} gl={{ alpha: true, antialias: true }}
      frameloop={still ? 'demand' : active ? 'always' : 'never'} style={{ pointerEvents: 'none' }}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 5, 3]} intensity={2} color="#ffe6bd" />
      <Sculpture pointer={pointer} still={still} />
      <Environment resolution={128} frames={1}>
        <Lightformer intensity={4} position={[0, 4, 3]} scale={[8, 2, 1]} color="#fff1d8" />
        <Lightformer intensity={2} position={[-5, 0, 2]} scale={[2, 6, 1]} color="#ffd9a0" />
        <Lightformer intensity={1.5} position={[5, -1, 2]} scale={[2, 4, 1]} color="#cfe0ff" />
        <Lightformer intensity={0.8} position={[0, -4, 1]} scale={[8, 1, 1]} color="#b69a70" />
      </Environment>
    </Canvas>
  );
}
