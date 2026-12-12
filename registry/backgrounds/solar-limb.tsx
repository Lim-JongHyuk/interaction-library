"use client";

// Requires React. No external textures.
import { shader } from "../_lib/kinetic-shader";
import { KineticStage, type Settings } from "../_lib/kinetic-stage";

type Options = Settings & { radius: number; flare: number };

const setup = shader("radius", "flare", `
vec3 shade(vec2 p) {
  p /= min(1.,resolution.x/resolution.y);
  float r = length(p), d = r-radius;
  float a = atan(p.y,p.x);
  vec2 v = vec2(cos(a),sin(a));
  float rays = fbm(v*8. + vec2(.26*t,d*4.));
  float edge = noise(v*43.+t*.8);
  vec3 col = vec3(.012,.009,.022);
  col += smoothstep(.992,1.,hash(floor(p*390.)))*.35;
  float flame = exp(-max(d,0.)*21./(.2+rays*1.7));
  col += primary*flare*flame*(.22+rays*.7+edge*.23);
  col += accent*(.6*exp(-abs(d)*120.)+line(d+edge*.004,.002));
  col += accent*(1.-smoothstep(-.01,.002,d));
  vec2 moon = vec2(.025*cos(t*.4),.016*sin(t*.5)) + pointer*.14;
  float m = length(p-moon)-radius*.995;
  vec3 shadow = vec3(.009,.006,.016)+primary*.08*exp(-abs(m)*42.);
  col = mix(shadow,col,smoothstep(-.001,.001,m));
  float glint = length(p+normalize(moon+vec2(.00001))*radius);
  return col + accent*flare*.58*exp(-glint*28.);
}
`);

export function SolarLimb({
  speed = 1,
  primary = "#ff5515",
  accent = "#ffe6a1",
  radius = 0.24,
  flare = 1,
  className,
}: Partial<Options> & { className?: string } = {}) {
  return (
    <KineticStage
      className={className}
      setup={setup}
      settings={{ speed, primary, accent, radius, flare }}
      background="linear-gradient(145deg, #ff5515, #ffe6a1)"
    />
  );
}
