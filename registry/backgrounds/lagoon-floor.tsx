"use client";

// Requires React. No external textures.
import { shader } from "../_lib/kinetic-shader";
import { KineticStage, type Settings } from "../_lib/kinetic-stage";

type Options = Settings & { scale: number; focus: number };

const setup = shader("scale", "focus", `
vec3 shade(vec2 p) {
  vec2 delta = p-.5*pointer*vec2(resolution.x/resolution.y,1.);
  float r = length(delta);
  p += hover*.024*sin(44.*r-t*3.)*exp(-4.*r)*delta/(r+.01);
  vec2 uv = p*scale;
  vec3 water = mix(primary*.46,primary*1.26,noise(p*3.+t*.09));
  for (int j=0; j<2; j++) {
    vec2 q = turn(.72*float(j))*uv + float(j)*7.;
    q += .21*sin(q.yx*2.2+t*.75)+.1*cos(q*.8-t*.9);
    float nearest = 8., nextDist = 8.;
    for (int y=-1; y<=1; y++) for (int x=-1; x<=1; x++) {
      vec2 cell = vec2(x,y);
      float seed = hash(floor(q)+cell);
      vec2 pos = .5 + .38*sin(t*.87+seed*vec2(43.,71.));
      float dist = length(cell + pos - fract(q));
      nextDist = min(nextDist,max(dist,nearest));
      nearest = min(nearest,dist);
    }
    water += accent*(.14+.55*nearest)*exp(-focus*5.*(nextDist-nearest));
    water += accent*.19*nearest;
  }
  return water;
}
`);

export function LagoonFloor({
  speed = 1,
  primary = "#005581",
  accent = "#79ffe7",
  scale = 6,
  focus = 3,
  className,
}: Partial<Options> & { className?: string } = {}) {
  return (
    <KineticStage
      className={className}
      setup={setup}
      settings={{ speed, primary, accent, scale, focus }}
      background="linear-gradient(145deg, #005581, #79ffe7)"
    />
  );
}
