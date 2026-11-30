"use client";

import { FieldCanvas } from "./_lib/field-canvas";

const fragment = `
float bayer2(vec2 cell) {
  vec2 b=mod(cell,2.);
  return 2.*b.x+3.*b.y-4.*b.x*b.y;
}
vec3 field(vec2 p,float t) {
  vec2 cell=floor(gl_FragCoord.xy/3.);
  vec2 q=(cell*3.-resolution*.5)/resolution.y * scale;
  float d=length(q*vec2(1.,1.55)-pointer*.16);
  float wave=.5+.28*sin(13.*d-.72*t+2.8*sin(q.x*3.+t*.23))+.16*cos(q.y*8.+q.x*4.);
  float threshold=(4.*bayer2(cell)+bayer2(floor(cell/2.))+.5)/16.;
  float level=floor(clamp(wave,0.,.999)*3.+threshold)/3.;
  return mix(vec3(.035,.079,.078),ink,level);
}
`;

export function DitherBasin({ accent = "#b6df85", speed = 1, scale = 1 } = {}) {
  return <FieldCanvas fragment={fragment} accent={accent} speed={speed} scale={scale} />;
}
