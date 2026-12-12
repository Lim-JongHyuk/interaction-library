"use client";

// Requires React and three. No external textures.
import * as THREE from "three";
import { sculpture } from "../_lib/kinetic-scene";
import { KineticStage, type Settings } from "../_lib/kinetic-stage";

type Options = Settings & { length: number; falloff: number };

const setup = sculpture<Options>(({ root, body, trim }) => {
  const count = 1150;
  const spines = new THREE.InstancedMesh(new THREE.ConeGeometry(.072, 1, 9), body, count);
  const tips = new THREE.InstancedMesh(new THREE.SphereGeometry(.014, 6, 4), trim, count);
  root.add(spines, tips, new THREE.Mesh(new THREE.SphereGeometry(1.13, 48, 32), body));
  const up = new THREE.Vector3(0, 1, 0), pole = new THREE.Vector3(), hand = new THREE.Vector3();
  const part = new THREE.Object3D();
  const normals = Array.from({ length: count }, (_, i) => {
    const y = 1 - 2 * (i + .5) / count, r = Math.sqrt(1 - y * y);
    return new THREE.Vector3(r * Math.cos(i * 2.39996), y, r * Math.sin(i * 2.39996));
  });
  return ({ time, x, y, hover }, { length, falloff }) => {
    pole.set(Math.cos(time), .75 * Math.sin(time * 1.3), .45).normalize();
    hand.set(x * 2, y * 1.6, .66).normalize();
    pole.lerp(hand, hover).normalize();
    normals.forEach((n, i) => {
      const strength = Math.pow(Math.abs(n.dot(pole)), falloff);
      const h = .18 + length * (.88 * strength + .09 * Math.sin(11 * n.y + time * 2));
      part.position.copy(n).multiplyScalar(1.1 + h / 2);
      part.quaternion.setFromUnitVectors(up, n);
      part.scale.y = h;
      part.updateMatrix();
      spines.setMatrixAt(i, part.matrix);
      part.position.copy(n).multiplyScalar(1.1 + h);
      part.scale.y = 1;
      part.updateMatrix();
      tips.setMatrixAt(i, part.matrix);
    });
    spines.instanceMatrix.needsUpdate = tips.instanceMatrix.needsUpdate = true;
  };
}, .8, .2);

export function MagneticShell({
  speed = 1,
  primary = "#72d1b4",
  accent = "#e6ffac",
  length = 0.85,
  falloff = 8,
  className,
}: Partial<Options> & { className?: string } = {}) {
  return (
    <KineticStage
      className={className}
      setup={setup}
      settings={{ speed, primary, accent, length, falloff }}
      background="radial-gradient(ellipse at 50% 44%, #153834, #030d0b 78%)"
    />
  );
}
