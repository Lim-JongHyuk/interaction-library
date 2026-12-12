"use client";

// Requires React. No external textures.
import { shader } from "../_lib/kinetic-shader";
import { KineticStage, type Settings } from "../_lib/kinetic-stage";

type Options = Settings & { lanes: number; trail: number };

const setup = shader("lanes", "trail", `
vec3 shade(vec2 p) {
  p -= pointer*.24 + vec2(.11*sin(t*.5),.07*cos(t*.65));
  float r = max(.002,length(p));
  float a = atan(p.y,p.x)/6.283185 + .12*sin(r*3.-.52*t) + t*.017;
  float u = a*lanes;
  float seed = hash(vec2(mod(floor(u),lanes),32.));
  float depth = .31/r;
  float z = fract(depth+t*(.48+seed*.5)+seed*9.);
  float bar = abs(fract(u)-.5);
  float fade = smoothstep(.035,.26,r);
  vec3 hue = mix(primary,accent,step(.68,seed));
  float pulse = 1.-smoothstep(.0,trail,z);
  vec3 streak = hue*(.18+.9*pulse)*exp(-bar*7.);
  streak += (hue+.45)*pulse*(1.-smoothstep(.015,.055,bar));
  streak += hue*.28*exp(-abs(z)*40.);
  vec3 core = primary*.52*exp(-r*6.);
  return vec3(.009,.012,.036)+core+streak*fade;
}
`);

export function PhotonRun({
  speed = 1,
  primary = "#467bff",
  accent = "#ff5927",
  lanes = 34,
  trail = 0.45,
  className,
}: Partial<Options> & { className?: string } = {}) {
  return (
    <KineticStage
      className={className}
      setup={setup}
      settings={{ speed, primary, accent, lanes, trail }}
      background="linear-gradient(145deg, #467bff, #ff5927)"
    />
  );
}
