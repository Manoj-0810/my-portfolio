import { useRef, useCallback, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { PROJECTS, NEURAL_EDGES } from '../constants/projects';

interface NodeState {
  basePositions: Float32Array;
  scales: Float32Array;
  opacities: Float32Array;
  hoveredIndex: number;
  time: number;
}

const NODE_COUNT = PROJECTS.length;
const EDGE_COUNT = NEURAL_EDGES.length;
const PARTICLE_PER_EDGE = 3;

export function useNeuralNetwork() {
  const { viewport } = useThree();
  const stateRef = useRef<NodeState>({
    basePositions: new Float32Array(NODE_COUNT * 3),
    scales: new Float32Array(NODE_COUNT).fill(1),
    opacities: new Float32Array(NODE_COUNT).fill(0.8),
    hoveredIndex: -1,
    time: 0,
  });

  // Instanced mesh refs
  const nodesMeshRef = useRef<THREE.InstancedMesh>(null);
  const particlesRef = useRef<THREE.InstancedMesh>(null);
  const edgeLinesRef = useRef<THREE.Group>(null);

  // Temp objects for instanced mesh updates
  const tempMatrix = useRef(new THREE.Matrix4());
  const tempColor = useRef(new THREE.Color());
  const tempVec = useRef(new THREE.Vector3());

  // Scale factor based on viewport
  const scaleFactor = Math.min(viewport.width / 14, viewport.height / 10, 1);

  // Initialize base positions from project data
  useEffect(() => {
    const state = stateRef.current;
    PROJECTS.forEach((project, i) => {
      state.basePositions[i * 3] = project.position[0] * scaleFactor;
      state.basePositions[i * 3 + 1] = project.position[1] * scaleFactor;
      state.basePositions[i * 3 + 2] = project.position[2] * scaleFactor * 0.5;
    });
  }, [scaleFactor]);

  // Get project color as THREE.Color
  const getNodeColor = useCallback((index: number): THREE.Color => {
    const project = PROJECTS[index];
    const c = tempColor.current;
    switch (project.color) {
      case 'cyan': return c.set('#00D9FF');
      case 'violet': return c.set('#7C3AED');
      case 'emerald': return c.set('#00FF87');
      default: return c.set('#00D9FF');
    }
  }, []);

  // Update hover state
  const setHoveredIndex = useCallback((index: number) => {
    stateRef.current.hoveredIndex = index;
  }, []);

  // Animation frame
  useFrame((stateThree, delta) => {
    const state = stateRef.current;
    state.time += delta;

    const mouseX = (stateThree.pointer.x * viewport.width) / 2;
    const mouseY = (stateThree.pointer.y * viewport.height) / 2;

    const nodesMesh = nodesMeshRef.current;
    const particlesMesh = particlesRef.current;
    if (!nodesMesh) return;

    // Update node instances
    for (let i = 0; i < NODE_COUNT; i++) {
      const bx = state.basePositions[i * 3];
      const by = state.basePositions[i * 3 + 1];
      const bz = state.basePositions[i * 3 + 2];

      // Breathing animation (staggered per node)
      const breathPhase = state.time * (2 * Math.PI / 3) + i * 0.7;
      const breathScale = 1 + 0.08 * Math.sin(breathPhase);

      // Hover state
      const isHovered = state.hoveredIndex === i;
      const targetScale = isHovered ? 1.4 : breathScale;
      const targetOpacity = state.hoveredIndex === -1 ? 0.8 : (isHovered ? 1 : 0.3);

      // Smooth interpolation
      state.scales[i] += (targetScale - state.scales[i]) * 0.08;
      state.opacities[i] += (targetOpacity - state.opacities[i]) * 0.08;

      // Subtle floating motion
      const floatX = Math.sin(state.time * 0.5 + i * 1.3) * 0.05;
      const floatY = Math.cos(state.time * 0.4 + i * 0.9) * 0.05;

      // Mouse repulsion force
      const dx = bx - mouseX;
      const dy = by - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      let repX = 0, repY = 0;
      if (dist > 0 && dist < 3.0) {
        const force = Math.pow((3.0 - dist) / 3.0, 2) * 1.5;
        repX = (dx / dist) * force;
        repY = (dy / dist) * force;
      }

      tempMatrix.current.makeScale(
        state.scales[i] * 0.15,
        state.scales[i] * 0.15,
        state.scales[i] * 0.15
      );
      tempMatrix.current.setPosition(
        bx + floatX + repX,
        by + floatY + repY,
        bz
      );

      nodesMesh.setMatrixAt(i, tempMatrix.current);

      // Set node color with opacity baked in via emissive intensity
      const color = getNodeColor(i);
      nodesMesh.setColorAt(i, color);
    }

    nodesMesh.instanceMatrix.needsUpdate = true;
    if (nodesMesh.instanceColor) nodesMesh.instanceColor.needsUpdate = true;

    // Update particles along edges
    if (particlesMesh) {
      let particleIndex = 0;
      for (let e = 0; e < EDGE_COUNT; e++) {
        const [fromIdx, toIdx] = NEURAL_EDGES[e];
        const fromX = state.basePositions[fromIdx * 3];
        const fromY = state.basePositions[fromIdx * 3 + 1];
        const fromZ = state.basePositions[fromIdx * 3 + 2];
        const toX = state.basePositions[toIdx * 3];
        const toY = state.basePositions[toIdx * 3 + 1];
        const toZ = state.basePositions[toIdx * 3 + 2];

        for (let p = 0; p < PARTICLE_PER_EDGE; p++) {
          if (particleIndex >= EDGE_COUNT * PARTICLE_PER_EDGE) break;

          // Progress along edge (0-1) with time offset, enhanced flow speed
          const t = ((state.time * 0.6 + p / PARTICLE_PER_EDGE + e * 0.1) % 1);

          const px = fromX + (toX - fromX) * t;
          const py = fromY + (toY - fromY) * t;
          const pz = fromZ + (toZ - fromZ) * t;

          // Fade at endpoints
          const edgeFade = Math.sin(t * Math.PI);

          // If hovered, brighten connected edges
          const isConnected = state.hoveredIndex === fromIdx || state.hoveredIndex === toIdx;
          const brightnessMul = state.hoveredIndex === -1 ? 1 : (isConnected ? 3 : 0.1);

          const scale = 0.04 * edgeFade * brightnessMul;

          tempMatrix.current.makeScale(scale, scale, scale);
          tempMatrix.current.setPosition(px, py, pz);
          particlesMesh.setMatrixAt(particleIndex, tempMatrix.current);

          // Color particles based on source node
          const fromColor = getNodeColor(fromIdx);
          particlesMesh.setColorAt(particleIndex, fromColor);

          particleIndex++;
        }
      }

      particlesMesh.instanceMatrix.needsUpdate = true;
      if (particlesMesh.instanceColor) particlesMesh.instanceColor.needsUpdate = true;
    }
  });

  return {
    nodesMeshRef,
    particlesRef,
    edgeLinesRef,
    stateRef,
    setHoveredIndex,
    nodeCount: NODE_COUNT,
    edgeCount: EDGE_COUNT,
    particleCount: EDGE_COUNT * PARTICLE_PER_EDGE,
    scaleFactor,
  };
}
