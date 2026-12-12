"use client";

// Requires React and three. No external textures.
import * as THREE from "three";
import { sculpture } from "../_lib/kinetic-scene";
import { KineticStage, type Settings } from "../_lib/kinetic-stage";

type Options = Settings & { width: number; twist: number };

const setup = sculpture<Options>(({ root, body, trim }) => {
  // Sweep a flattened oval along a closed trefoil using its transported frame.
  class Trefoil extends THREE.Curve<THREE.Vector3> {
    constructor() { super(); }

    getPoint(u: number) {
      const a = 2 * Math.PI * u;
      return new THREE.Vector3(
        Math.sin(a) + 2 * Math.sin(2 * a),
        Math.cos(a) - 2 * Math.cos(2 * a),
        -Math.sin(3 * a),
      ).multiplyScalar(.57);
    }
  }
  const path = new Trefoil();
  const steps = 224, sides = 16;
  const { normals, binormals } = path.computeFrenetFrames(steps, true);
  const centers = path.getSpacedPoints(steps);
  const geometry = new THREE.BufferGeometry();
  const points = new THREE.BufferAttribute(new Float32Array((steps + 1) * sides * 3), 3);
  const indices: number[] = [];
  for (const seam of [false, true]) {
    const start = indices.length;
    for (let i = 0; i < steps; i++) {
      for (let j = 0; j < sides; j++) {
        if ((j % 8 === 0 || j % 8 === 7) !== seam) continue;
        const a = i * sides + j, b = i * sides + (j + 1) % sides;
        indices.push(a, b, b + sides, a, b + sides, a + sides);
      }
    }
    geometry.addGroup(start, indices.length - start, seam ? 1 : 0);
  }
  geometry.setIndex(indices);
  geometry.setAttribute("position", points);
  root.add(new THREE.Mesh(geometry, [body, trim]));
  const v = new THREE.Vector3();
  return ({ time, x, y, hover }, { width, twist }) => {
    root.rotation.set(.32 * Math.sin(time * .6) + y, .4 * Math.cos(time * .38) + x, time * .23);
    for (let i = 0; i <= steps; i++) {
      const phase = twist * Math.sin(6 * Math.PI * i / steps + time * .86) + time * .4;
      const c = Math.cos(phase), s = Math.sin(phase);
      for (let j = 0; j < sides; j++) {
        const a = j * Math.PI * 2 / sides;
        const w = width * Math.cos(a) * (1 + .24 * hover), h = .068 * Math.sin(a);
        v.copy(centers[i]).addScaledVector(normals[i], w * c - h * s)
          .addScaledVector(binormals[i], w * s + h * c);
        points.setXYZ(i * sides + j, v.x, v.y, v.z);
      }
    }
    points.needsUpdate = true;
    geometry.computeVertexNormals();
  };
}, .9, .16);

export function RibbonKnot({
  speed = 1,
  primary = "#9cadff",
  accent = "#fff1c5",
  width = 0.32,
  twist = 1.5,
  className,
}: Partial<Options> & { className?: string } = {}) {
  return (
    <KineticStage
      className={className}
      setup={setup}
      settings={{ speed, primary, accent, width, twist }}
      background="radial-gradient(ellipse at 50% 44%, #20214b, #05050d 78%)"
    />
  );
}
