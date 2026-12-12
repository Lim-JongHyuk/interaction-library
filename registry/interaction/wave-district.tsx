"use client";

// Requires React and three. No external textures.
import * as THREE from "three";
import { sculpture } from "../_lib/kinetic-scene";
import { KineticStage, type Settings } from "../_lib/kinetic-stage";

type Options = Settings & { height: number; frequency: number };

const setup = sculpture<Options>(({ root, body, trim }) => {
  const side = 17, count = side * side;
  const columns = new THREE.InstancedMesh(new THREE.BoxGeometry(.19, 1, .19), body, count);
  const caps = new THREE.InstancedMesh(new THREE.BoxGeometry(.19, .022, .19), trim, count);
  root.add(columns, caps);
  const part = new THREE.Object3D();
  return ({ time, x, y, hover }, { height, frequency }) => {
    const angle = .75 + .19 * Math.sin(.34 * time);
    root.rotation.set(.61, angle, 0);
    root.scale.setScalar(.92);
    root.position.y = -.26;
    const cx = (x * Math.cos(angle) + y * Math.sin(angle)) * 1.85 + .4 * Math.sin(time) * (1 - hover);
    const cz = (x * Math.sin(angle) - y * Math.cos(angle)) * 1.85;
    for (let i = 0; i < count; i++) {
      const u = (i % side - 8) * .213, v = (Math.floor(i / side) - 8) * .213;
      const d = Math.hypot(u - cx, v - cz);
      const h = .12 + height * (.56 + .4 * Math.cos(frequency * d - time * 2.3)) / (1 + d * .41);
      part.position.set(u, h * .5, v);
      part.scale.y = h;
      part.updateMatrix();
      columns.setMatrixAt(i, part.matrix);
      part.position.y = h;
      part.scale.y = 1;
      part.updateMatrix();
      caps.setMatrixAt(i, part.matrix);
    }
    caps.instanceMatrix.needsUpdate = columns.instanceMatrix.needsUpdate = true;
  };
}, .42, .34);

export function WaveDistrict({
  speed = 1,
  primary = "#739cff",
  accent = "#c0fff6",
  height = 1.1,
  frequency = 5,
  className,
}: Partial<Options> & { className?: string } = {}) {
  return (
    <KineticStage
      className={className}
      setup={setup}
      settings={{ speed, primary, accent, height, frequency }}
      background="radial-gradient(ellipse at 50% 44%, #192950, #050815 78%)"
    />
  );
}
