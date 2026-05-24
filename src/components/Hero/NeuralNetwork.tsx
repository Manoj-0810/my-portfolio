import { useRef, useMemo, useState, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { PROJECTS, NEURAL_EDGES } from '../../constants/projects';
import { Html } from '@react-three/drei';

const NODE_COUNT = PROJECTS.length;
const PARTICLE_PER_EDGE = 3;

/* ─── Node tooltip that appears on hover ─── */
function NodeTooltip({ project, position }: { project: typeof PROJECTS[0]; position: [number, number, number] }) {
  const colorMap = { cyan: '#00D9FF', violet: '#7C3AED', emerald: '#00FF87' };
  return (
    <Html position={position} center style={{ pointerEvents: 'none' }}>
      <div
        style={{
          background: 'rgba(13, 17, 23, 0.92)',
          backdropFilter: 'blur(16px)',
          border: `1px solid ${colorMap[project.color]}33`,
          borderRadius: 12,
          padding: '12px 18px',
          minWidth: 180,
          textAlign: 'center',
          transform: 'translateY(-60px)',
        }}
      >
        <div
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 14,
            fontWeight: 700,
            color: colorMap[project.color],
            marginBottom: 4,
          }}
        >
          {project.title}
        </div>
        <div
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 11,
            color: '#94A3B8',
            lineHeight: 1.4,
          }}
        >
          {project.tagline.split('—')[0].trim()}
        </div>
      </div>
    </Html>
  );
}

/* ─── The main neural network scene ─── */
function NeuralNetworkScene() {
  const { viewport } = useThree();
  const scaleFactor = Math.min(viewport.width / 14, viewport.height / 10, 1);

  const nodesMeshRef = useRef<THREE.InstancedMesh>(null);
  const particlesMeshRef = useRef<THREE.InstancedMesh>(null);
  const timeRef = useRef(0);
  const [hoveredIndex, setHoveredIndex] = useState(-1);

  const tempMatrix = useMemo(() => new THREE.Matrix4(), []);
  const tempColor = useMemo(() => new THREE.Color(), []);

  // Pre-compute base positions
  const basePositions = useMemo(() => {
    const arr = new Float32Array(NODE_COUNT * 3);
    PROJECTS.forEach((p, i) => {
      arr[i * 3] = p.position[0] * scaleFactor;
      arr[i * 3 + 1] = p.position[1] * scaleFactor;
      arr[i * 3 + 2] = p.position[2] * scaleFactor * 0.5;
    });
    return arr;
  }, [scaleFactor]);

  // Scales and opacities for smooth transitions
  const scales = useRef(new Float32Array(NODE_COUNT).fill(1));
  const opacities = useRef(new Float32Array(NODE_COUNT).fill(0.8));

  const getColor = useCallback((idx: number) => {
    const c = PROJECTS[idx].color;
    if (c === 'cyan') return '#00D9FF';
    if (c === 'violet') return '#7C3AED';
    return '#00FF87';
  }, []);

  // Edge line geometries
  const edgeGeometries = useMemo(() => {
    return NEURAL_EDGES.map(([from, to]) => {
      const points: THREE.Vector3[] = [];
      const fx = basePositions[from * 3], fy = basePositions[from * 3 + 1], fz = basePositions[from * 3 + 2];
      const tx = basePositions[to * 3], ty = basePositions[to * 3 + 1], tz = basePositions[to * 3 + 2];

      const mid = new THREE.Vector3((fx + tx) / 2, (fy + ty) / 2, (fz + tz) / 2);
      const dir = new THREE.Vector3(tx - fx, ty - fy, 0);
      const perp = new THREE.Vector3(-dir.y, dir.x, 0).normalize().multiplyScalar(0.2 * scaleFactor);
      mid.add(perp);

      const curve = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(fx, fy, fz),
        mid,
        new THREE.Vector3(tx, ty, tz)
      );
      points.push(...curve.getPoints(24));
      return new THREE.BufferGeometry().setFromPoints(points);
    });
  }, [basePositions, scaleFactor]);

  // Raycast handler
  const handlePointerMove = useCallback((e: THREE.Event) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const ev = e as any;
    if (ev.instanceId !== undefined) {
      setHoveredIndex(ev.instanceId);
    }
  }, []);

  const handlePointerLeave = useCallback(() => {
    setHoveredIndex(-1);
  }, []);

  useFrame((_, delta) => {
    timeRef.current += delta;
    const t = timeRef.current;

    const nodesMesh = nodesMeshRef.current;
    const particlesMesh = particlesMeshRef.current;
    if (!nodesMesh) return;

    // Update nodes
    for (let i = 0; i < NODE_COUNT; i++) {
      const bx = basePositions[i * 3];
      const by = basePositions[i * 3 + 1];
      const bz = basePositions[i * 3 + 2];

      // Breathing
      const breath = 1 + 0.08 * Math.sin(t * (2 * Math.PI / 3) + i * 0.7);
      const isHov = hoveredIndex === i;
      const targetScale = isHov ? 1.5 : breath;
      const targetOp = hoveredIndex === -1 ? 0.8 : (isHov ? 1 : 0.3);

      scales.current[i] += (targetScale - scales.current[i]) * 0.1;
      opacities.current[i] += (targetOp - opacities.current[i]) * 0.1;

      const floatX = Math.sin(t * 0.5 + i * 1.3) * 0.04;
      const floatY = Math.cos(t * 0.4 + i * 0.9) * 0.04;

      const s = scales.current[i] * 0.15;
      tempMatrix.makeScale(s, s, s);
      tempMatrix.setPosition(bx + floatX, by + floatY, bz);
      nodesMesh.setMatrixAt(i, tempMatrix);
      nodesMesh.setColorAt(i, tempColor.set(getColor(i)));
    }
    nodesMesh.instanceMatrix.needsUpdate = true;
    if (nodesMesh.instanceColor) nodesMesh.instanceColor.needsUpdate = true;

    // Update particles
    if (particlesMesh) {
      let pi = 0;
      for (let e = 0; e < NEURAL_EDGES.length; e++) {
        const [fromIdx, toIdx] = NEURAL_EDGES[e];
        const fx = basePositions[fromIdx * 3], fy = basePositions[fromIdx * 3 + 1], fz = basePositions[fromIdx * 3 + 2];
        const tx = basePositions[toIdx * 3], ty = basePositions[toIdx * 3 + 1], tz = basePositions[toIdx * 3 + 2];

        for (let p = 0; p < PARTICLE_PER_EDGE; p++) {
          if (pi >= NEURAL_EDGES.length * PARTICLE_PER_EDGE) break;
          const prog = ((t * 0.3 + p / PARTICLE_PER_EDGE + e * 0.07) % 1);
          const edgeFade = Math.sin(prog * Math.PI);
          const isConn = hoveredIndex === fromIdx || hoveredIndex === toIdx;
          const bMul = hoveredIndex === -1 ? 1 : (isConn ? 2.5 : 0.15);
          const sc = 0.035 * edgeFade * Math.min(bMul, 3);

          tempMatrix.makeScale(sc, sc, sc);
          tempMatrix.setPosition(
            fx + (tx - fx) * prog,
            fy + (ty - fy) * prog,
            fz + (tz - fz) * prog
          );
          particlesMesh.setMatrixAt(pi, tempMatrix);
          particlesMesh.setColorAt(pi, tempColor.set(getColor(fromIdx)));
          pi++;
        }
      }
      particlesMesh.instanceMatrix.needsUpdate = true;
      if (particlesMesh.instanceColor) particlesMesh.instanceColor.needsUpdate = true;
    }
  });

  return (
    <>
      {/* Ambient + Point lights */}
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={0.3} color="#00D9FF" />
      <pointLight position={[-5, -3, 3]} intensity={0.2} color="#7C3AED" />

      {/* Node instances */}
      <instancedMesh
        ref={nodesMeshRef}
        args={[undefined, undefined, NODE_COUNT]}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <sphereGeometry args={[1, 20, 20]} />
        <meshBasicMaterial transparent opacity={0.9} toneMapped={false} />
      </instancedMesh>

      {/* Particle instances */}
      <instancedMesh
        ref={particlesMeshRef}
        args={[undefined, undefined, NEURAL_EDGES.length * PARTICLE_PER_EDGE]}
      >
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial transparent opacity={0.9} toneMapped={false} />
      </instancedMesh>

      {/* Edge lines */}
      <group>
        {edgeGeometries.map((geom, i) => {
          const [fromIdx, toIdx] = NEURAL_EDGES[i];
          const isConn = hoveredIndex === fromIdx || hoveredIndex === toIdx;
          const opacity = hoveredIndex === -1 ? 0.12 : (isConn ? 0.35 : 0.04);
          return (
            <line key={i}>
              <primitive object={geom} attach="geometry" />
              <lineBasicMaterial
                color={getColor(fromIdx)}
                transparent
                opacity={opacity}
                linewidth={1}
              />
            </line>
          );
        })}
      </group>

      {/* Tooltip for hovered node */}
      {hoveredIndex >= 0 && hoveredIndex < NODE_COUNT && (
        <NodeTooltip
          project={PROJECTS[hoveredIndex]}
          position={[
            basePositions[hoveredIndex * 3],
            basePositions[hoveredIndex * 3 + 1] + 0.35,
            basePositions[hoveredIndex * 3 + 2],
          ]}
        />
      )}
    </>
  );
}

/* ─── Canvas wrapper ─── */
export default function NeuralNetwork() {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 'var(--z-canvas)' as unknown as number,
      }}
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <NeuralNetworkScene />
      </Canvas>
    </div>
  );
}
