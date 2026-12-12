"use client";

// Requires React and three. No external textures.
import * as THREE from "three";
import { sculpture } from "../_lib/kinetic-scene";
import { KineticStage, type Settings } from "../_lib/kinetic-stage";

type Options = Settings & { opening: number; curl: number };

const setup = sculpture<Options>(({ root, body, trim }) => {
  const petals = 68;
  const geometry = new THREE.SphereGeometry(1, 28, 16);
  const vertices = geometry.getAttribute("position");
  for (let i = 0; i < vertices.count; i++) {
    const x = vertices.getX(i), y = vertices.getY(i), z = vertices.getZ(i);
    vertices.setXYZ(i, x * .32 * (1 + .36 * y), y + 1, z * .07 + .18 * x * x + .27 * y * y);
  }
  geometry.computeVertexNormals();
  const flower = new THREE.InstancedMesh(geometry, body, petals);
  const seeds = new THREE.InstancedMesh(new THREE.SphereGeometry(.043, 12, 8), trim, 89);
  const part = new THREE.Object3D();
  for (let i = 0; i < seeds.count; i++) {
    const r = .027 * Math.sqrt(i), a = i * 2.39996;
    part.position.set(r * Math.cos(a), r * Math.sin(a), .59 - r * r * 3.5);
    part.updateMatrix();
    seeds.setMatrixAt(i, part.matrix);
  }
  root.add(flower, seeds);
  return ({ time, x, y, hover }, { opening, curl }) => {
    root.rotation.set(.32 + .5 * y, -.18 + .64 * x, .12 * time);
    for (let i = 0; i < petals; i++) {
      const u = i / petals, angle = i * 2.39996;
      const lift = 1 - opening + curl * u + .16 * Math.sin(time * 1.25 - u * 4) - .32 * hover;
      part.rotation.set(lift, .19, angle, "ZXY");
      part.position.set(-.1 * Math.sin(angle), .1 * Math.cos(angle), u * .32);
      part.scale.setScalar(.96 - u * .71);
      part.updateMatrix();
      flower.setMatrixAt(i, part.matrix);
    }
    flower.instanceMatrix.needsUpdate = true;
  };
}, .09, .34);

export function PorcelainBloom({
  speed = 1,
  primary = "#fff1f9",
  accent = "#ffa72e",
  opening = 0.65,
  curl = 0.55,
  className,
}: Partial<Options> & { className?: string } = {}) {
  return (
    <KineticStage
      className={className}
      setup={setup}
      settings={{ speed, primary, accent, opening, curl }}
      background="radial-gradient(ellipse at 50% 44%, #714860, #210f21 78%)"
    />
  );
}
