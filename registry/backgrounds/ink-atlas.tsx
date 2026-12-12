"use client";

// Requires React. No external textures.
import { shader } from "../_lib/kinetic-shader";
import { KineticStage, type Settings } from "../_lib/kinetic-stage";

type Options = Settings & { levels: number; warp: number };

const setup = shader("levels", "warp", `
vec3 shade(vec2 p) {
  vec2 q = p*2.3;
  vec2 drift = vec2(.08*t, -.04*t);
  vec2 flow = vec2(fbm(q+drift),fbm(q-drift+4.5));
  float elevation = fbm(q+warp*flow*1.75);
  vec2 delta = p - .5*pointer*vec2(resolution.x/resolution.y,1.);
  elevation += .24*hover*exp(-15.*dot(delta,delta));
  float n = elevation*levels;
  float aa = max(fwidth(n),.001);
  float major = 1.-smoothstep(.06,.06+aa,abs(mod(n+2.,4.)-2.));
  float minor = 1.-smoothstep(.008,.008+aa,abs(fract(n+.5)-.5));
  vec3 ink = mix(primary*.45, primary*1.5, floor(n)/levels);
  ink = mix(ink,accent,.6*smoothstep(.54,.86,elevation));
  return mix(ink,accent,max(.57*minor,major));
}
`);

export function InkAtlas({
  speed = 1,
  primary = "#173334",
  accent = "#e8d9b2",
  levels = 19,
  warp = 0.8,
  className,
}: Partial<Options> & { className?: string } = {}) {
  return (
    <KineticStage
      className={className}
      setup={setup}
      settings={{ speed, primary, accent, levels, warp }}
      background="linear-gradient(145deg, #173334, #e8d9b2)"
    />
  );
}
