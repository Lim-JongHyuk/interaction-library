"use client";

// Requires React and three. No external textures.
import * as THREE from "three";
import { sculpture } from "../_lib/kinetic-scene";
import { KineticStage, type Settings } from "../_lib/kinetic-stage";

type Options = Settings & { inclination: number; satelliteSize: number };

const setup = sculpture<Options>(({ root, body, trim }) => {
  root.add(new THREE.Mesh(new THREE.IcosahedronGeometry(.45, 1), trim));
  const bead = new THREE.SphereGeometry(1, 32, 20);
  const orbits = Array.from({ length: 6 }, (_, i) => {
    const radius = .72 + i * .235;
    const pivot = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, .023 + .003 * i, 12, 144), body);
    const satellite = new THREE.Mesh(bead, i % 2 ? trim : body);
    const counter = new THREE.Mesh(bead, body);
    satellite.position.x = radius;
    counter.position.x = -radius;
    counter.scale.setScalar(.075);
    ring.add(satellite, counter);
    pivot.add(ring);
    root.add(pivot);
    return { pivot, ring, satellite };
  });
  return ({ time, x, y, hover }, { inclination, satelliteSize }) => {
    root.rotation.set(y * .9, time * .23 + x, time * .28);
    orbits.forEach(({ pivot, ring, satellite }, i) => {
      pivot.rotation.set(
        (inclination + .45 * hover) * Math.sin(time * .64 + i * .77),
        .75 * Math.cos(time * .41 - i * .47), i * .38,
      );
      ring.rotation.z = 2.4 * i + time * (1.24 - i * .165);
      satellite.scale.setScalar(satelliteSize);
    });
  };
}, .84, .19);

export function ClockworkOrbit({
  speed = 1,
  primary = "#ffba65",
  accent = "#81e4ed",
  inclination = 0.9,
  satelliteSize = 0.14,
  className,
}: Partial<Options> & { className?: string } = {}) {
  return (
    <KineticStage
      className={className}
      setup={setup}
      settings={{ speed, primary, accent, inclination, satelliteSize }}
      background="radial-gradient(ellipse at 50% 44%, #322b24, #090809 78%)"
    />
  );
}
