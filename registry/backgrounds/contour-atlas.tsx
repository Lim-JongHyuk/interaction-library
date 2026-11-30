"use client";

import { FieldCanvas } from "./_lib/field-canvas";

const fragment = `
vec3 field(vec2 p, float t) {
  p += pointer*.10;
  float elevation = sin(4.2*p.x + sin(3.9*p.y + t*.24)) + .64*cos(5.8*p.y - p.x*2. + t*.17);
  elevation += .28*sin(8.6*p.x+7.*p.y-.22*t);
  float bands = elevation*7.+t*.16;
  float contour = 1.-smoothstep(.018,.13,abs(fract(bands)-.5));
  float indexLine = 1.-smoothstep(.007,.045,abs(fract((bands-.5)/5.)-.0));
  vec3 paper = mix(vec3(.046,.105,.116), vec3(.13,.23,.22),smoothstep(-1.2,1.4,elevation));
  return mix(paper, ink, contour*.75 + indexLine*.22);
}
`;

export function ContourAtlas({ accent = "#f2ca79", speed = 1, scale = 1 } = {}) {
  return <FieldCanvas fragment={fragment} accent={accent} speed={speed} scale={scale} />;
}
