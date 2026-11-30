"use client";

import { FieldCanvas } from "./_lib/field-canvas";

const fragment = `
vec3 field(vec2 p, float t) {
  vec2 q=p*3.6+pointer*.24;
  for (int i=1; i<=4; i++) {
    float k=float(i);
    q += vec2(.75*sin(q.y*k+t*.21+k),.67*cos(q.x*k-t*.16))/k;
  }
  float v=sin(q.x*2.7+q.y*1.9);
  float ribbon = smoothstep(-.54,-.19,v)*(1.-smoothstep(.48,.83,v));
  vec3 base=mix(vec3(.09,.034,.105),vec3(.21,.08,.22),.5+.5*cos(q.y*2.));
  vec3 dye=mix(ink,vec3(.99,.76,.43),smoothstep(-.25,.57,v));
  return mix(base,dye,ribbon*.91)+vec3(.6,.37,.16)*exp(-34.*abs(v+.44));
}
`;

export function PlasmaInlay({ accent = "#ff855e", speed = 1, scale = 1 } = {}) {
  return <FieldCanvas fragment={fragment} accent={accent} speed={speed} scale={scale} />;
}
