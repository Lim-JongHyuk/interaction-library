"use client";

// Requires React and three. No external textures.
import * as THREE from "three";
import { sculpture } from "../_lib/kinetic-scene";
import { KineticStage, type Settings } from "../_lib/kinetic-stage";

type Options = Settings & { twist: number; spacing: number };

const setup = sculpture<Options>(({ root, body, trim }) => {
  const count = 25;
  const profile = new THREE.Shape();
  profile.absellipse(0, 0, 1.42, .39, 0, Math.PI * 2, false, 0);
  const fin = new THREE.ExtrudeGeometry(profile, {
    depth: .044, bevelThickness: .016, bevelSize: .018, bevelSegments: 3, curveSegments: 32,
  });
  fin.center();
  fin.rotateX(Math.PI / 2);
  const blades = new THREE.InstancedMesh(fin, body, count);
  const axle = new THREE.Mesh(new THREE.CylinderGeometry(.1, .1, 1, 32), trim);
  root.add(blades, axle);
  const matrix = new THREE.Matrix4();
  return ({ time, x, y }, { twist, spacing }) => {
    root.scale.setScalar(Math.min(1, .125 / spacing));
    root.rotation.set(.36 + y * .64, time * .32, -.18 + .15 * x);
    axle.scale.y = spacing * count;
    for (let i = 0; i < count; i++) {
      const u = i / (count - 1) - .5;
      const angle = u * (twist * 2.4 + x * 5) + .64 * Math.sin(5 * u - 1.4 * time);
      matrix.makeRotationY(angle).setPosition(0, u * (count - 1) * spacing, 0);
      blades.setMatrixAt(i, matrix);
    }
    blades.instanceMatrix.needsUpdate = true;
  };
}, .47, .26);

export function HelixStack({
  speed = 1,
  primary = "#ff6527",
  accent = "#ffc46b",
  twist = 2.8,
  spacing = 0.125,
  className,
}: Partial<Options> & { className?: string } = {}) {
  return (
    <KineticStage
      className={className}
      setup={setup}
      settings={{ speed, primary, accent, twist, spacing }}
      background="radial-gradient(ellipse at 50% 44%, #3b211c, #0c080b 78%)"
    />
  );
}
