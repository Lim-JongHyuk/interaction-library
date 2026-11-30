"use client";

import { FieldCanvas } from "./_lib/field-canvas";

const fragment = `
vec3 field(vec2 p, float t) {
  p -= vec2(-.24,-.19) + pointer * .065;
  float a = atan(p.y, p.x + .0001);
  float d = length(p) - .37;
  float jets = .5 + .5 * sin(23.*a + 3.*sin(a*7.-t*.5) + t*.34);
  float plume = exp(-max(d,0.) * (10. + 17.*jets));
  vec3 sky = vec3(.036,.025,.052) + ink * plume * (.53 + .35*jets);
  vec3 disc = vec3(.035,.022,.038) + ink * .055 * exp(min(d,0.)*22.);
  return mix(disc, sky, smoothstep(-.002,.002,d)) + vec3(1.,.89,.65)*exp(-abs(d)*280.);
}
`;

export function SolarLimb({ accent = "#ff9955", speed = 1, scale = 1 } = {}) {
  return (
    <FieldCanvas
      fragment={fragment}
      accent={accent}
      speed={speed}
      scale={scale}
    />
  );
}
