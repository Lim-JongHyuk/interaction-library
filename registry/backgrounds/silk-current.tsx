"use client";

// Requires React. No external textures.
import { shader } from "../_lib/kinetic-shader";
import { KineticStage, type Settings } from "../_lib/kinetic-stage";

type Options = Settings & { pleats: number; sheen: number };

const setup = shader("pleats", "sheen", `
vec3 shade(vec2 p) {
  p = turn(-.58)*p;
  p += .12*pointer*exp(-2.*dot(p,p));
  float flow = sin(p.y*4.+t*.5)*.44 + .7*cos(3.*p.x+t*.21);
  float u = p.x*pleats + flow + .24*sin(p.y*5.6+p.x*3.-t*.35);
  float h = sin(u*3.+t*.36) + .4*sin(5.*u+flow) + .15*cos(9.*u-t*.25);
  float slope = 3.*cos(3.*u+t*.36)+2.*cos(5.*u+flow)-1.35*sin(9.*u-t*.25);
  float diffuse = smoothstep(-1.3,1.4,h);
  float spec = exp(-abs(slope-.85)*1.3) * diffuse;
  float threads = .96+.04*sin(230.*u);
  vec3 satin = primary*(.25+.8*diffuse) + accent*pow(diffuse,3.)*.45;
  satin += sheen*spec*mix(accent,vec3(1.),.46);
  return satin*threads;
}
`);

export function SilkCurrent({
  speed = 1,
  primary = "#4c0f43",
  accent = "#ff8178",
  pleats = 4,
  sheen = 1.1,
  className,
}: Partial<Options> & { className?: string } = {}) {
  return (
    <KineticStage
      className={className}
      setup={setup}
      settings={{ speed, primary, accent, pleats, sheen }}
      background="linear-gradient(145deg, #4c0f43, #ff8178)"
    />
  );
}
