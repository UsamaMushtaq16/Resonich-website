import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import * as THREE from "three";

function NeuralNetwork() {
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  // Generate node positions in a brain-like cluster
  const nodes = useMemo(() => {
    const count = 60;
    const positions: THREE.Vector3[] = [];
    for (let i = 0; i < count; i++) {
      const radius = 2 + Math.random() * 1.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.cos(phi) * 0.7;
      const z = radius * Math.sin(phi) * Math.sin(theta);
      positions.push(new THREE.Vector3(x, y, z));
    }
    return positions;
  }, []);

  // Generate connections between nearby nodes
  const connections = useMemo(() => {
    const conns: [number, number][] = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < 2.2) {
          conns.push([i, j]);
        }
      }
    }
    return conns;
  }, [nodes]);

  const lineRefs = useRef<(THREE.Line | null)[]>([]);
  const nodeRefs = useRef<(THREE.Mesh | null)[]>([]);
  const flowParticlesRef = useRef<THREE.Points>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    // Rotate group with mouse parallax
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002;
      groupRef.current.rotation.x = Math.sin(t * 0.15) * 0.1 + pointer.y * 0.05;
      groupRef.current.rotation.z = Math.sin(t * 0.1) * 0.05;
    }

    // Pulse node sizes
    nodeRefs.current.forEach((mesh, i) => {
      if (mesh) {
        const pulse = Math.sin(t * 0.8 + i * 0.3) * 0.15 + 0.85;
        mesh.scale.setScalar(pulse);
      }
    });

    // Animate line opacity
    lineRefs.current.forEach((line, i) => {
      if (line) {
        const material = line.material as THREE.LineBasicMaterial;
        const idx = i % connections.length;
        material.opacity = 0.15 + Math.sin(t * 0.5 + idx * 0.1) * 0.1 + 0.1;
      }
    });

    // Animate flow particles along connections
    if (flowParticlesRef.current) {
      const positions = flowParticlesRef.current.geometry.attributes.position;
      const array = positions.array as Float32Array;
      const flowCount = 80;
      for (let i = 0; i < flowCount; i++) {
        const connIdx = i % connections.length;
        const [a, b] = connections[connIdx];
        const progress = ((t * 0.15 + i * 0.05) % 1);
        const pA = nodes[a];
        const pB = nodes[b];
        array[i * 3] = pA.x + (pB.x - pA.x) * progress;
        array[i * 3 + 1] = pA.y + (pB.y - pA.y) * progress;
        array[i * 3 + 2] = pA.z + (pB.z - pA.z) * progress;
      }
      positions.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Connection lines */}
      {connections.map(([i, j], idx) => {
        const points = [nodes[i], nodes[j]];
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        return (
          <line key={`conn-${idx}`} geometry={geometry} ref={(el) => { lineRefs.current[idx] = el; }}>
            <lineBasicMaterial
              color="#4B2B8E"
              transparent
              opacity={0.2}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </line>
        );
      })}

      {/* Nodes */}
      {nodes.map((pos, i) => (
        <mesh
          key={`node-${i}`}
          position={pos}
          ref={(el) => { nodeRefs.current[i] = el; }}
        >
          <sphereGeometry args={[0.06, 12, 12]} />
          <meshBasicMaterial color="#4B2B8E" />
        </mesh>
      ))}

      {/* Node glow halos */}
      {nodes.map((pos, i) => (
        <mesh key={`halo-${i}`} position={pos}>
          <sphereGeometry args={[0.15, 12, 12]} />
          <meshBasicMaterial
            color="#4B2B8E"
            transparent
            opacity={0.08}
            depthWrite={false}
          />
        </mesh>
      ))}

      {/* Flow particles */}
      <points ref={flowParticlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={80}
            array={new Float32Array(80 * 3)}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.04}
          color="#C8348C"
          transparent
          opacity={0.6}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

function BackgroundGrid() {
  const gridRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (gridRef.current) {
      gridRef.current.rotation.y = clock.getElapsedTime() * 0.02;
    }
  });

  const dots = useMemo(() => {
    const count = 300;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const radius = 8 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi);
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    return positions;
  }, []);

  return (
    <group ref={gridRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={300}
            array={dots}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.02}
          color="#4B2B8E"
          transparent
          opacity={0.15}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={0.4} color="#4B2B8E" />
      <directionalLight position={[-5, -3, -5]} intensity={0.3} color="#C8348C" />
      <NeuralNetwork />
      <BackgroundGrid />
      <fog attach="fog" args={["#f5f0fa", 6, 16]} />
      <Environment preset="city" />
    </>
  );
}

export default function ThreeScene() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0.5, 5.5], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={["#f5f0fa"]} />
        <SceneContent />
      </Canvas>
    </div>
  );
}
