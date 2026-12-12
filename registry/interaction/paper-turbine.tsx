"use client";

// Requires React and three. No external textures.
import * as THREE from "three";
import { sculpture } from "../_lib/kinetic-scene";
import { KineticStage, type Settings } from "../_lib/kinetic-stage";

type Options = Settings & { pitch: number; reach: number };

const setup = sculpture<Options>(({ root, body, trim }) => {
  const count = 32;
  const blade = new THREE.BufferGeometry();
  // A raised diagonal crease separates the two faces of each paper blade.
  blade.setAttribute("position", new THREE.Float32BufferAttribute([
    0, 0, 0,  -.22, 1.58, 0,  .2, 1.96, .16,
    0, 0, 0,  .2, 1.96, .16,  .48, 1.4, -.06,
  ], 3));
  blade.computeVertexNormals();
  blade.addGroup(0, 3, 0);
  blade.addGroup(3, 3, 1);
  const fan = new THREE.InstancedMesh(blade, [body, trim], count);
  root.add(fan);
  const hub = new THREE.Mesh(new THREE.TorusGeometry(.21, .036, 20, 60), body);
  root.add(hub);
  const part = new THREE.Object3D();
  return ({ time, x, y, hover }, { pitch, reach }) => {
    root.rotation.set(-.3 + .55 * y, x * .55, time * .28);
    for (let i = 0; i < count; i++) {
      const a = i / count * Math.PI * 2;
      const wave = .5 + .5 * Math.sin(3 * a + time * 1.6);
      const angle = a + .1 * Math.sin(2 * a + time * .8) * (1 - hover);
      part.rotation.set(.24 * wave, .18 + pitch * wave + .51 * hover, angle, "ZXY");
      part.position.set(-.2 * Math.sin(angle), .2 * Math.cos(angle), .02);
      part.scale.set(1, reach * (.8 + .2 * wave + .08 * hover), 1);
      part.updateMatrix();
      fan.setMatrixAt(i, part.matrix);
    }
    fan.instanceMatrix.needsUpdate = true;
  };
}, .04, .68);

export function PaperTurbine({
  speed = 1,
  primary = "#f25029",
  accent = "#ffc2a3",
  pitch = 0.65,
  reach = 0.9,
  className,
}: Partial<Options> & { className?: string } = {}) {
  return (
    <KineticStage
      className={className}
      setup={setup}
      settings={{ speed, primary, accent, pitch, reach }}
      background="radial-gradient(ellipse at 50% 44%, #f9ebce, #d5b896 78%)"
    />
  );
}
