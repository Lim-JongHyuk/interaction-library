"use client";

import { FieldCanvas } from "./_lib/field-canvas";

const fragment = `
vec3 field(vec2 p, float t) {
  p -= vec2(-.28,.14) + pointer*.045;
  float r = length(p), a = atan(p.y,p.x+.0001);
  float groove = .5+.5*cos(r*480.-a-t*.32);
  float sheen = pow(abs(cos(a + .24*sin(t*.42))),7.);
  vec3 disc = vec3(.047,.045,.065) + ink*(.05*groove + sheen*(.17+.38*groove));
  vec3 label = ink*(.64+.055*cos(r*130.));
  return mix(mix(vec3(.045),label,smoothstep(.015,.019,r)),disc,smoothstep(.156,.16,r));
}
`;

export function VinylGroove({ accent = "#b1bcf6", speed = 1, scale = 1 } = {}) {
  return (
    <FieldCanvas
      fragment={fragment}
      accent={accent}
      speed={speed}
      scale={scale}
    />
  );
}
