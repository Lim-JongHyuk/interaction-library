"use client";

// Requires React. No external textures.
import { shader } from "../_lib/kinetic-shader";
import { KineticStage, type Settings } from "../_lib/kinetic-stage";

type Options = Settings & { flutes: number; refraction: number };

const setup = shader("flutes", "refraction", `
vec3 shade(vec2 p) {
  float phase = fract(p.x*flutes+.5);
  float ridge = 2.*phase-1.;
  float lens = ridge/sqrt(1.04-ridge*ridge);
  p.x += refraction*lens*.48 + pointer.x*.14;
  p.y += .024*ridge + .12*pointer.y;
  vec3 col = vec3(.045,.035,.085);
  for (int i=0; i<4; i++) {
    float k = float(i);
    vec2 center = vec2(.46*cos(.55*t+k*1.8), .32*sin(.37*t+k*2.35));
    float d = length((p-center)*vec2(.8,1.));
    vec3 c = mix(primary,accent,mod(k,2.));
    col += c*(.45*exp(-9.*d*d)+.75*(1.-smoothstep(.1,.32,d)));
  }
  col *= .93 + .14*ridge;
  col += vec3(.94,.95,1.)*(.075*pow(phase,3.)+.32*pow(phase,20.));
  return col;
}
`);

export function FlutedLight({
  speed = 1,
  primary = "#293fff",
  accent = "#ff7548",
  flutes = 32,
  refraction = 0.09,
  className,
}: Partial<Options> & { className?: string } = {}) {
  return (
    <KineticStage
      className={className}
      setup={setup}
      settings={{ speed, primary, accent, flutes, refraction }}
      background="linear-gradient(145deg, #293fff, #ff7548)"
    />
  );
}
