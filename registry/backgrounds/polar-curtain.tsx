"use client";

import { FieldCanvas } from "./_lib/field-canvas";

const fragment = `
vec3 field(vec2 p, float t) {
  p.y -= pointer.y * .09;
  p.x += pointer.x * .12;
  vec3 col = vec3(.018,.034,.085) + .032 * exp(-4. * length(p));
  for (int i=0; i<5; i++) {
    float k = float(i);
    float arc = -.19 + k*.061 + .095*sin(3.4*p.x + .23*t + k*.4) + .035*sin(9.*p.x-.31*t);
    float h = p.y-arc;
    float rays = .55+.45*sin(89.*p.x + 2.5*sin(14.*p.x + k + t*.18));
    float light = exp(-max(h,0.)*(8.+3.*rays))*smoothstep(-.025,.01,h);
    col += mix(ink,vec3(.52,.28,.92),k*.17) * light * (.12 + rays*.17);
  }
  return col;
}
`;

export function PolarCurtain({ accent = "#50efb6", speed = 1, scale = 1 } = {}) {
  return <FieldCanvas fragment={fragment} accent={accent} speed={speed} scale={scale} />;
}
