"use client";

// Requires React and three. No external textures.
import * as THREE from "three";
import { sculpture } from "../_lib/kinetic-scene";
import { KineticStage, type Settings } from "../_lib/kinetic-stage";

type Options = Settings & { swing: number; spread: number };

const setup = sculpture<Options>(({ root, body, trim }) => {
  const axle = new THREE.Mesh(new THREE.CylinderGeometry(.038, .038, 4.05, 24), body);
  axle.rotation.z = Math.PI / 2;
  axle.position.y = 1.62;
  root.add(axle);
  const count = 15, ball = new THREE.SphereGeometry(.123, 28, 18);
  const thread = new THREE.CylinderGeometry(.006, .006, 1, 6);
  const pivots = Array.from({ length: count }, (_, i) => {
    const pivot = new THREE.Group();
    const cord = new THREE.Mesh(thread, body);
    const bob = new THREE.Mesh(ball, i % 4 ? body : trim);
    pivot.position.set((i - 7) * .27, 1.62, 0);
    pivot.add(bob, cord);
    root.add(pivot);
    return { pivot, cord, bob };
  });
  return ({ time, x, y }, { swing, spread }) => {
    root.rotation.set(.31 + .47 * y, -.68 + .63 * x, -.08);
    pivots.forEach(({ pivot, cord, bob }, i) => {
      // Derive length from the target frequency for a pendulum wave.
      const omega = 2.2 + (count - i - 1) * spread;
      const length = 3.13 * (2.2 / omega) ** 2;
      cord.position.y = -length / 2;
      cord.scale.y = length;
      bob.position.y = -length;
      pivot.rotation.x = swing * Math.cos(omega * (time + 3.2));
    });
  };
}, .8, .17);

export function PendulumChoir({
  speed = 1,
  primary = "#b4c5d9",
  accent = "#fe633b",
  swing = 0.6,
  spread = 0.04,
  className,
}: Partial<Options> & { className?: string } = {}) {
  return (
    <KineticStage
      className={className}
      setup={setup}
      settings={{ speed, primary, accent, swing, spread }}
      background="radial-gradient(ellipse at 50% 44%, #303540, #090b11 78%)"
    />
  );
}
