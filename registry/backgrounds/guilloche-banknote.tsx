"use client";

import { FieldCanvas } from "./_lib/field-canvas";

const fragment = `
vec3 field(vec2 p, float t) {
  p += pointer * .07;
  float r = length(p * vec2(.83, 1.));
  float a = atan(p.y, p.x + .0001);
  float left = r + .026 * sin(a * 18. + t * .4 + r * 14.);
  float right = r + .032 * cos(a * 16. - t * .32 - r * 17.);
  float lineA = smoothstep(.55, .98, cos(left * 188.));
  float lineB = smoothstep(.64, .98, cos(right * 175.));
  return vec3(.025,.095,.09) + ink * (lineA * .48 + lineB * .34) * (.85 - .28 * sin(r * 8.));
}
`;

export function GuillocheBanknote({
  accent = "#99f5cb",
  speed = 1,
  scale = 1,
} = {}) {
  return (
    <FieldCanvas
      fragment={fragment}
      accent={accent}
      speed={speed}
      scale={scale}
    />
  );
}
