import { useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, RoundedBox, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

export const VIEWS = {
  Overview: { pos: [7.2, 5.2, 8.2], target: [0, 1, 0] },
  Bed: { pos: [3.4, 2.8, 3.6], target: [-0.6, 0.9, -1] },
  Window: { pos: [5.4, 2.4, 0.6], target: [-3, 1.7, 0.4] },
  Lounge: { pos: [4.6, 3, 5.6], target: [1.6, 0.6, 1.4] },
};
export const MOODS = {
  Day: { sky: '#bcd7e6', sea: '#5f93a6', sun: '#fff4dc', ambient: 0.9, key: 2.2, lamp: 0.5 },
  Sunset: { sky: '#e9a679', sea: '#7b6a72', sun: '#ffb169', ambient: 0.55, key: 1.8, lamp: 3 },
  Night: { sky: '#1b2440', sea: '#111a2e', sun: '#9fb6ff', ambient: 0.22, key: 0.5, lamp: 7 },
};

const Box = ({ p, s, c, r = 0.04, rough = 0.8, metal = 0, rot }) => (
  <RoundedBox position={p} args={s} radius={Math.min(r, Math.min(...s) / 2.2)} smoothness={3} rotation={rot} castShadow receiveShadow>
    <meshStandardMaterial color={c} roughness={rough} metalness={metal} />
  </RoundedBox>
);

function Lamp({ position, intensity }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.16, 0]} castShadow><cylinderGeometry args={[0.03, 0.09, 0.32, 24]} /><meshStandardMaterial color="#b69a70" metalness={1} roughness={0.25} /></mesh>
      <mesh position={[0, 0.45, 0]}><cylinderGeometry args={[0.14, 0.22, 0.28, 32, 1, true]} /><meshStandardMaterial color="#f3e5c8" emissive="#ffcf8a" emissiveIntensity={intensity / 6} side={THREE.DoubleSide} /></mesh>
      <pointLight position={[0, 0.45, 0]} intensity={intensity} distance={6} color="#ffc27a" />
    </group>
  );
}

function Room({ mood, still }) {
  const m = MOODS[mood];
  const ring = useRef();
  useFrame((_, dt) => { if (!still && ring.current) ring.current.rotation.y += dt * 0.5; });
  return (
    <group position={[0, -0.4, 0]}>
      {/* shell: floor, back wall, window wall */}
      <Box p={[0, -0.15, 0]} s={[8, 0.3, 7]} c="#7a5c42" rough={0.55} />
      {Array.from({ length: 13 }, (_, i) => <Box key={i} p={[-3.6 + i * 0.6, 0.002, 0]} s={[0.012, 0.004, 6.95]} c="#5d4431" />)}
      <Box p={[0, 1.8, -3.55]} s={[8, 3.6, 0.1]} c="#e6ded0" />
      <Box p={[-4.05, 0.3, 0]} s={[0.1, 0.6, 7]} c="#e6ded0" />
      <Box p={[-4.05, 3.35, 0]} s={[0.1, 0.5, 7]} c="#e6ded0" />
      {[-3.3, 3.3].map((z) => <Box key={z} p={[-4.05, 1.85, z]} s={[0.1, 2.5, 0.4]} c="#e6ded0" />)}
      {[-1.05, 1.05].map((z) => <Box key={z} p={[-4.02, 1.85, z]} s={[0.07, 2.5, 0.07]} c="#29231e" />)}
      {/* view beyond the glass */}
      <mesh position={[-4.6, 2.35, 0]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[6.6, 1.9]} /><meshBasicMaterial color={m.sky} /></mesh>
      <mesh position={[-4.59, 1, 0]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[6.6, 0.9]} /><meshBasicMaterial color={m.sea} /></mesh>
      <mesh position={[-4.57, 1.75, -1.6]} rotation={[0, Math.PI / 2, 0]}><circleGeometry args={[0.28, 40]} /><meshBasicMaterial color={m.sun} /></mesh>
      {[-2.75, 2.75].map((z) => (
        <group key={z}>{[0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[-3.85, 1.6, z + (i - 1.5) * 0.17]} castShadow><cylinderGeometry args={[0.1, 0.12, 3.15, 16]} /><meshStandardMaterial color="#d8d0c4" roughness={1} /></mesh>
        ))}</group>
      ))}
      {/* headboard panelling */}
      {Array.from({ length: 17 }, (_, i) => <Box key={i} p={[-2.2 + i * 0.2, 1.4, -3.45]} s={[0.12, 2.6, 0.09]} c="#8a6a4c" rough={0.5} />)}
      {/* bed */}
      <group position={[-0.6, 0, -1.9]}>
        <Box p={[0, 0.2, 0]} s={[2.9, 0.4, 3]} c="#29231e" />
        <Box p={[0, 0.55, 0.02]} s={[2.7, 0.34, 2.85]} c="#f5f1e9" r={0.14} />
        <Box p={[0, 0.74, 0.55]} s={[2.76, 0.1, 1.75]} c="#e9e2d5" r={0.05} />
        <Box p={[0, 0.81, 1.05]} s={[2.8, 0.07, 0.6]} c="#b69a70" />
        <Box p={[0, 1.05, -1.42]} s={[3.1, 1.2, 0.18]} c="#cbbfae" r={0.09} />
        {[-0.65, 0.65].map((x) => <Box key={x} p={[x, 0.86, -0.95]} s={[1.05, 0.22, 0.55]} c="#fffaf0" r={0.11} rot={[-0.25, 0, 0]} />)}
      </group>
      {[-2.55, 1.35].map((x) => (
        <group key={x} position={[x, 0, -3]}>
          <Box p={[0, 0.3, 0]} s={[0.7, 0.6, 0.6]} c="#3b3028" rough={0.4} />
          <Lamp position={[0, 0.6, 0]} intensity={m.lamp} />
        </group>
      ))}
      {/* lounge */}
      <mesh position={[1.5, 0.012, 1.4]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><circleGeometry args={[1.7, 64]} /><meshStandardMaterial color="#d8d0c4" roughness={1} /></mesh>
      <group position={[2.65, 0, 1.3]} rotation={[0, -1.9, 0]}>
        <Box p={[0, 0.38, 0]} s={[1.1, 0.34, 1]} c="#6e7468" r={0.14} />
        <Box p={[0, 0.85, -0.43]} s={[1.1, 0.8, 0.24]} c="#6e7468" r={0.12} />
        {[-0.55, 0.55].map((x) => <Box key={x} p={[x, 0.55, 0]} s={[0.2, 0.45, 1]} c="#667063" r={0.09} />)}
        {[-0.45, 0.45].flatMap((x) => [-0.4, 0.4].map((z) => <Box key={`${x}${z}`} p={[x, 0.1, z]} s={[0.07, 0.22, 0.07]} c="#29231e" />))}
      </group>
      <group position={[1.1, 0, 1.6]}>
        <mesh position={[0, 0.46, 0]} castShadow><cylinderGeometry args={[0.55, 0.55, 0.07, 48]} /><meshStandardMaterial color="#eee9df" roughness={0.12} /></mesh>
        <mesh position={[0, 0.22, 0]} castShadow><cylinderGeometry args={[0.1, 0.24, 0.42, 32]} /><meshStandardMaterial color="#b69a70" metalness={1} roughness={0.3} /></mesh>
        <mesh ref={ring} position={[0, 0.74, 0]} castShadow><torusGeometry args={[0.19, 0.035, 24, 80]} /><meshStandardMaterial color="#c9a66b" metalness={1} roughness={0.2} emissive="#5a4420" emissiveIntensity={0.35} /></mesh>
      </group>
      {/* olive tree */}
      <group position={[3.2, 0, -2.6]}>
        <mesh position={[0, 0.3, 0]} castShadow><cylinderGeometry args={[0.34, 0.26, 0.6, 32]} /><meshStandardMaterial color="#cbbfae" roughness={0.9} /></mesh>
        <mesh position={[0, 1.1, 0]} castShadow><cylinderGeometry args={[0.04, 0.07, 1.1, 10]} /><meshStandardMaterial color="#5a4a38" /></mesh>
        {[[0, 1.9, 0, 0.45], [0.3, 1.65, 0.1, 0.3], [-0.28, 1.72, -0.1, 0.32], [0.05, 2.25, 0.05, 0.27]].map(([x, y, z, r], i) => (
          <mesh key={i} position={[x, y, z]} castShadow><icosahedronGeometry args={[r, 1]} /><meshStandardMaterial color="#63704f" roughness={1} flatShading /></mesh>
        ))}
      </group>
      {/* art */}
      <Box p={[2.75, 2.2, -3.47]} s={[1.3, 1.6, 0.06]} c="#b69a70" metal={0.8} rough={0.35} />
      <Box p={[2.75, 2.2, -3.43]} s={[1.18, 1.48, 0.02]} c="#d8d0c4" />
      <mesh position={[2.75, 2.3, -3.41]}><circleGeometry args={[0.34, 48]} /><meshStandardMaterial color="#29231e" /></mesh>
      <ContactShadows position={[0, 0.02, 0]} opacity={0.35} scale={9} blur={2.4} far={2} frames={1} />
    </group>
  );
}

function Rig({ view, still }) {
  const controls = useRef();
  const flying = useRef(true);
  const { camera, gl, invalidate, size } = useThree();
  useEffect(() => { flying.current = true; invalidate(); }, [view, invalidate, size.width]);
  // Let a vertical swipe scroll the page; horizontal drags rotate the room.
  useEffect(() => { gl.domElement.style.touchAction = 'pan-y'; });
  useFrame(() => {
    if (!flying.current || !controls.current) return;
    const v = VIEWS[view];
    const target = new THREE.Vector3(...v.target);
    const fit = Math.max(1, 1.25 / (size.width / size.height));
    const pos = new THREE.Vector3(...v.pos).sub(target).multiplyScalar(fit).add(target);
    const k = still ? 1 : 0.07;
    camera.position.lerp(pos, k);
    controls.current.target.lerp(target, k);
    controls.current.update();
    if (camera.position.distanceTo(pos) < 0.03) flying.current = false; else invalidate();
  });
  return (
    <OrbitControls ref={controls} enableZoom={false} enablePan={false} enableDamping={!still}
      minPolarAngle={0.6} maxPolarAngle={1.45} minAzimuthAngle={-0.15} maxAzimuthAngle={1.5}
      onStart={() => { flying.current = false; }} />
  );
}

export default function SuiteScene({ view, mood, still, active }) {
  const m = MOODS[mood];
  return (
    <Canvas shadows="percentage" dpr={[1, 1.6]} camera={{ position: [10, 7, 11], fov: 40 }} frameloop={still ? 'demand' : active ? 'always' : 'never'}>
      <color attach="background" args={['#211c18']} />
      <hemisphereLight args={[m.sky, '#3a2c20', m.ambient]} />
      <directionalLight position={[-3, 6, 4]} intensity={m.key} color={m.sun} castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.0004}>
        <orthographicCamera attach="shadow-camera" args={[-7, 7, 7, -7, 0.5, 20]} />
      </directionalLight>
      <directionalLight position={[5, 4, 6]} intensity={m.ambient * 0.8} />
      <Room mood={mood} still={still} />
      <Rig view={view} still={still} />
    </Canvas>
  );
}
