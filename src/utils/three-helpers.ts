import * as THREE from 'three';

/**
 * Create line geometry for neural network edges
 */
export function createEdgeGeometry(
  from: THREE.Vector3,
  to: THREE.Vector3,
  curveStrength: number = 0.3
): THREE.BufferGeometry {
  const mid = new THREE.Vector3()
    .addVectors(from, to)
    .multiplyScalar(0.5);

  // Add some curve perpendicular to the line
  const dir = new THREE.Vector3().subVectors(to, from);
  const perp = new THREE.Vector3(-dir.y, dir.x, 0).normalize();
  mid.add(perp.multiplyScalar(curveStrength));

  const curve = new THREE.QuadraticBezierCurve3(from, mid, to);
  const points = curve.getPoints(20);
  const geometry = new THREE.BufferGeometry().setFromPoints(points);

  return geometry;
}

/**
 * Create a glow material for nodes
 */
export function createGlowMaterial(color: string): THREE.MeshBasicMaterial {
  return new THREE.MeshBasicMaterial({
    color: new THREE.Color(color),
    transparent: true,
    opacity: 0.8,
  });
}

/**
 * Get edge positions from project data
 */
export function getEdgePositions(
  edges: [number, number][],
  positions: Float32Array
): Array<{ from: THREE.Vector3; to: THREE.Vector3 }> {
  return edges.map(([fromIdx, toIdx]) => ({
    from: new THREE.Vector3(
      positions[fromIdx * 3],
      positions[fromIdx * 3 + 1],
      positions[fromIdx * 3 + 2]
    ),
    to: new THREE.Vector3(
      positions[toIdx * 3],
      positions[toIdx * 3 + 1],
      positions[toIdx * 3 + 2]
    ),
  }));
}

/**
 * Lerp between two colors
 */
export function lerpColor(
  colorA: THREE.Color,
  colorB: THREE.Color,
  t: number
): THREE.Color {
  return new THREE.Color().lerpColors(colorA, colorB, t);
}
