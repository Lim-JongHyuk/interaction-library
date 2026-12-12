"use client";

// Requires React. No external textures.
import { shader } from "../_lib/kinetic-shader";
import { KineticStage, type Settings } from "../_lib/kinetic-stage";

type Options = Settings & { folds: number; intensity: number };

const setup = shader("folds", "intensity", `
vec3 shade(vec2 p) {
  vec3 col = vec3(.008,.019,.067) + vec3(.04,.1,.19)*exp(-5.*abs(p.y+.25));
  vec2 grid = p*200.;
  float star = hash(floor(grid));
  col += smoothstep(.964,1.,star) * (1.-smoothstep(.03,.27,length(fract(grid)-.5)))
       * (.55+.32*sin(50.*star+t));
  p -= pointer*.13;
  for (int i=0; i<4; i++) {
    float k = float(i);
    float u = folds*p.x + .27*k + .25*sin(.35*t+k);
    float wave = .08*sin(u*1.4 + t*.24) + .053*sin(u*3.2-.4*t+k);
    float v = p.y + .18 - k*.08 + wave;
    float ray = .25 + .75*noise(vec2(u*33.+v*4.,k+t*.28));
    float curtain = smoothstep(-.05,.03,v)*exp(-abs(v)*(5.+ray*3.));
    vec3 light = mix(primary,accent,smoothstep(.02,.34,v+k*.035));
    col += intensity*light*curtain*ray*(.5+.35*cos(u*2.+k+t*.34));
  }
  return col;
}
`);

export function PolarVeil({
  speed = 1,
  primary = "#35f9bb",
  accent = "#8654fd",
  folds = 3,
  intensity = 1.2,
  className,
}: Partial<Options> & { className?: string } = {}) {
  return (
    <KineticStage
      className={className}
      setup={setup}
      settings={{ speed, primary, accent, folds, intensity }}
      background="linear-gradient(145deg, #35f9bb, #8654fd)"
    />
  );
}
