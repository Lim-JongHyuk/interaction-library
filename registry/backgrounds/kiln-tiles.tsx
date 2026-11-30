"use client";

import { FieldCanvas } from "./_lib/field-canvas";

const fragment = `
vec3 field(vec2 p, float t) {
  vec2 q = p * 6.;
  q.x += .5 * mod(floor(q.y),2.);
  vec2 tile = floor(q), uv = fract(q) - .5;
  float seed = sin(dot(tile,vec2(2.31,7.17)));
  float rim = .5 - max(abs(uv.x),abs(uv.y));
  float spec = pow(max(0.,cos(uv.x*3. + uv.y*2. + seed*3. + sin(t*.5 + seed) + pointer.x)),9.);
  vec3 glaze = ink*(.3 + .17*seed + .24*(uv.y+.5)) + vec3(1.,.86,.73)*spec*.45;
  glaze += .22*exp(-abs(rim-.025)*78.);
  return mix(vec3(.11,.069,.066),glaze,smoothstep(.006,.021,rim));
}
`;

export function KilnTiles({ accent = "#fb926e", speed = 1, scale = 1 } = {}) {
  return (
    <FieldCanvas
      fragment={fragment}
      accent={accent}
      speed={speed}
      scale={scale}
    />
  );
}
