"use client";

// Requires React and three. No external textures.
import * as THREE from "three";
import { sculpture } from "../_lib/kinetic-scene";
import { KineticStage, type Settings } from "../_lib/kinetic-stage";

type Options = Settings & { gap: number; stagger: number };

const setup = sculpture<Options>(({ root, body, trim }) => {
  const shape = new THREE.Shape();
  shape.moveTo(-.176, -.176);
  shape.lineTo(.176, -.176);
  shape.lineTo(.176, .176);
  shape.lineTo(-.176, .176);
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: .352, bevelSize: .035, bevelThickness: .035, bevelSegments: 3,
  });
  geometry.center();
  const blocks = new THREE.InstancedMesh(geometry, body, 125);
  const part = new THREE.Object3D(), tint = new THREE.Color();
  root.add(blocks);
  return ({ time, x, y, hover }, { gap, stagger, primary, accent }) => {
    root.scale.setScalar(1 / (1 + gap * 1.32));
    root.rotation.set(.49 + y * .69, .67 + time * .27 + x, .16 * Math.sin(.52 * time));
    body.color.setScalar(1);
    trim.color.set(accent);
    for (let i = 0; i < 125; i++) {
      const a = i % 5 - 2, b = Math.floor(i / 5) % 5 - 2, c = Math.floor(i / 25) - 2;
      const delay = (a + b + c + 6) / 12 * stagger;
      const phase = (time * .26 + 1.1 - delay * .55) % 1;
      const u = (phase % .5) * 15;
      const spring = Math.exp(-u) * (Math.cos(2 * u) + .5 * Math.sin(2 * u));
      const open = hover + (1 - hover) * (phase < .5 ? 1 - spring : spring);
      const spacing = .46 + gap * open;
      part.position.set(a, b, c).multiplyScalar(spacing);
      part.rotation.set(.36 * open, .21 * open, -.25 * open);
      part.updateMatrix();
      blocks.setMatrixAt(i, part.matrix);
      blocks.setColorAt(i, (a + b + c) % 4 === 0 ? trim.color : tint.set(primary));
    }
    blocks.instanceMatrix.needsUpdate = true;
    blocks.instanceColor!.needsUpdate = true;
  };
}, .32, .29);

export function SpringLattice({
  speed = 1,
  primary = "#b098fe",
  accent = "#eaff78",
  gap = 0.3,
  stagger = 0.4,
  className,
}: Partial<Options> & { className?: string } = {}) {
  return (
    <KineticStage
      className={className}
      setup={setup}
      settings={{ speed, primary, accent, gap, stagger }}
      background="radial-gradient(ellipse at 50% 44%, #33245c, #0e091c 78%)"
    />
  );
}
