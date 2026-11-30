"use client";

import { FieldCanvas } from "./_lib/field-canvas";

const fragment = `
vec3 field(vec2 p, float t) {
  vec2 q = p * 7. + pointer * .3;
  for (int i = 1; i <= 4; i++) {
    float k = float(i);
    q += .75 / k * vec2(sin(q.y * 1.7 + t * .36 + k), cos(q.x * 1.9 - t * .32 + k));
    q = mat2(.8,-.6,.6,.8) * q;
  }
  float crest = 1. - abs(sin(q.x + sin(q.y)) * cos(q.y));
  vec3 sea = mix(vec3(.013,.05,.12), ink * .32, .5 + .5 * sin(q.y));
  return sea + ink * pow(crest, 12.) * .58 + vec3(.75,.9,.93) * pow(crest, 55.) * .38;
}
`;

export function TidalCaustics({
  accent = "#54e4de",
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
