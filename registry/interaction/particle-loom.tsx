"use client";

// Requires React and three. No external textures.
import * as THREE from "three";
import { sculpture } from "../_lib/kinetic-scene";
import { KineticStage, type Settings } from "../_lib/kinetic-stage";

type Options = Settings & { scatter: number; size: number };

const setup = sculpture<Options>(({ root }) => {
  const count = 9000;
  const geometry = new THREE.BufferGeometry();
  const positions = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
  const colors = new THREE.BufferAttribute(new Float32Array(count * 3), 3);
  geometry.setAttribute("position", positions);
  geometry.setAttribute("color", colors);
  const material = new THREE.PointsMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexColors: true, opacity: .78, toneMapped: false,
  });
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  root.add(points);
  const poses = [[], [], []] as THREE.Vector3[][];
  for (let i = 0; i < count; i++) {
    const u = i / count, angle = i * 2.399963, a = 2 * Math.PI * u;
    const r = 3.36 * Math.sqrt(u * (1 - u)), ring = 1.37 + .55 * Math.cos(angle);
    poses[0].push(new THREE.Vector3(r * Math.cos(angle), 3.36 * (u - .5), r * Math.sin(angle)));
    poses[1].push(new THREE.Vector3(ring * Math.cos(a), ring * Math.sin(a), .55 * Math.sin(angle)));
    poses[2].push(new THREE.Vector3((i % 125 - 62) * .03, .53 * Math.sin(a * 2 + i % 125 * .065), (u - .5) * 2.3));
  }
  const v = new THREE.Vector3(), col = new THREE.Color();
  const start = new THREE.Color(), end = new THREE.Color();
  let palette = "";
  return ({ time, x, y, hover }, { scatter, size, primary, accent }) => {
    root.scale.setScalar(1 / (1 + .32 * hover * scatter));
    root.rotation.set(.49 + y * .7, .44 * Math.sin(time * .6) + x * .8, .17 * time);
    material.size = size;
    const phase = time / 3.8, pose = Math.floor(phase) % 3;
    if (palette !== primary + accent) {
      start.set(primary);
      end.set(accent);
      for (let i = 0; i < count; i++) {
        col.copy(start).lerp(end, i / count);
        colors.setXYZ(i, col.r, col.g, col.b);
      }
      palette = primary + accent;
      colors.needsUpdate = true;
    }
    for (let i = 0; i < count; i++) {
      const u = Math.max(0, phase % 1 - .16 - .25 * i / count) * 12;
      const mix = 1 - Math.exp(-u) * (Math.cos(1.7 * u) + Math.sin(1.7 * u) / 1.7);
      v.copy(poses[pose][i]).lerp(poses[(pose + 1) % 3][i], mix);
      v.addScaledVector(poses[0][(i * 401) % count], .38 * hover * scatter);
      positions.setXYZ(i, v.x, v.y, v.z);
    }
    positions.needsUpdate = true;
  };
});

export function ParticleLoom({
  speed = 1,
  primary = "#83f9ee",
  accent = "#5466ff",
  scatter = 0.8,
  size = 0.025,
  className,
}: Partial<Options> & { className?: string } = {}) {
  return (
    <KineticStage
      className={className}
      setup={setup}
      settings={{ speed, primary, accent, scatter, size }}
      background="radial-gradient(ellipse at 50% 44%, #10273e, #02050c 78%)"
    />
  );
}
