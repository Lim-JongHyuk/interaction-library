"use client";

import { FieldCanvas } from "./_lib/field-canvas";

const fragment = `
vec3 field(vec2 p, float t) {
  p = mat2(.89,.46,-.46,.89)*p;
  float bend = .22*sin(p.y*5.+t*.32) + .12*sin(p.x*4.-2.*p.y+t*.24);
  float phase = (p.x+bend)*15. + pointer.x*.8;
  float ridges = .5+.5*cos(phase);
  float shine = pow(ridges,9.)*(.6+.4*cos(4.*p.y+t*.3));
  float weave = .97+.03*cos(gl_FragCoord.y*2.1+phase);
  return (mix(vec3(.055,.032,.082),ink*.66,pow(ridges,1.7)) + vec3(.62,.51,.63)*shine)*weave;
}
`;

export function SatinLoom({ accent = "#d9a6da", speed = 1, scale = 1 } = {}) {
  return <FieldCanvas fragment={fragment} accent={accent} speed={speed} scale={scale} />;
}
