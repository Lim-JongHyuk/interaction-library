"use client";

// Requires React. No external textures.
import { shader } from "../_lib/kinetic-shader";
import { KineticStage, type Settings } from "../_lib/kinetic-stage";

type Options = Settings & { grid: number; relief: number };

const setup = shader("grid", "relief", `
vec3 shade(vec2 p) {
  p.y -= pointer.y*.08;
  float horizon = -.025;
  vec3 col = mix(accent*.67,vec3(.025,.006,.096),smoothstep(.0,.49,p.y));
  float sun = length(p-vec2(.12,.127));
  col += accent*.45*exp(-sun*5.);
  col += mix(accent,vec3(1.,.92,.49),smoothstep(.02,.29,p.y))
       * line(sun,.146)*smoothstep(.07,.19,fract(62.*p.y)+p.y*.9);
  // A projected height profile per row gives far ridges a real silhouette.
  float travel = t*.64;
  float lastY = horizon, lastDepth = 14.;
  for (int i=28; i>=0; --i) {
    float depth = .85+(float(i)-fract(travel))*.46;
    float u = p.x*depth + .48*pointer.x;
    float z = float(i)-floor(travel);
    float hill = .45+.32*sin(u*2.1+z*.37)+.23*cos(3.5*u-.7*z);
    float edge = smoothstep(.23,1.5,abs(u));
    float y = horizon+(-.64+edge*relief*hill)/depth;
    float across = clamp((p.y-y)/max(lastY-y,.0001),0.,1.);
    float projected = p.x*mix(depth,lastDepth,across) + .48*pointer.x;
    float vertical = abs(fract(projected*grid*.18)-.5);
    float mesh = 1.-smoothstep(.002,.004+depth*.012,vertical);
    float fog = exp(-depth*.16);
    vec3 ground = mix(accent*.28,vec3(.028,.01,.09),fog+.13);
    if (p.y<y) col = ground;
    else if (p.y<lastY) col += primary*mesh*.72*fog;
    col += primary*line(p.y-y,.0007)*fog + primary*.18*exp(-abs(p.y-y)*110.)*fog;
    lastY = y;
    lastDepth = depth;
  }
  return col;
}
`);

export function VectorValley({
  speed = 1,
  primary = "#ad50ff",
  accent = "#ff724a",
  grid = 14,
  relief = 1,
  className,
}: Partial<Options> & { className?: string } = {}) {
  return (
    <KineticStage
      className={className}
      setup={setup}
      settings={{ speed, primary, accent, grid, relief }}
      background="linear-gradient(145deg, #ad50ff, #ff724a)"
    />
  );
}
