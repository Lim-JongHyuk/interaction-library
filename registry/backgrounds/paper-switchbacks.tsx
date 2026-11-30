"use client";

import { FieldCanvas } from "./_lib/field-canvas";

const fragment = `
vec3 field(vec2 p, float t) {
  vec3 color = vec3(.12,.15,.21);
  for (int i = 0; i < 7; i++) {
    float k = float(i);
    float x = p.x + pointer.x*.015*k + t*(.012+.004*k);
    float edge = .35-.116*k + .08*sin(x*8.+k*2.4) + .043*sin(x*15.-k);
    float d = p.y-edge;
    color *= 1.-.31*exp(-max(d,0.)*37.);
    vec3 paper = mix(ink,vec3(.15,.12,.17),k*.123);
    color = mix(color,paper + .11*exp(-abs(d)*120.),1.-smoothstep(-.002,.002,d));
  }
  return color;
}
`;

export function PaperSwitchbacks({
  accent = "#e4b78a",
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
