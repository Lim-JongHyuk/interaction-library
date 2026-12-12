"use client";

// Requires React. No external textures.
import { shader } from "../_lib/kinetic-shader";
import { KineticStage, type Settings } from "../_lib/kinetic-stage";

type Options = Settings & { swell: number; sunSize: number };

const setup = shader("swell", "sunSize", `
vec3 shade(vec2 p) {
  p.y -= .055 + pointer.y*.06;
  float sun = pointer.x*.24 + .06*sin(.2*t);
  float h = max(0., -p.y);
  float d = length(p - vec2(sun,.105));
  vec3 sky = mix(accent, primary*.55, smoothstep(-.06,.5,p.y));
  float clouds = fbm(p*vec2(2.,11.) + vec2(t*.045,0.));
  sky += .25*accent*smoothstep(.38,.7,clouds);
  sky += vec3(1.,.67,.39)*(.35*exp(-8.*d)+line(d,sunSize));

  // Perspective compresses the wave fronts toward the horizon.
  float z = 1./(h+.045);
  vec2 uv = vec2(p.x*z, z*2.5);
  float a = noise(uv*vec2(1.,3.)-vec2(.2,.8)*t);
  float b = noise(uv*vec2(3.,6.)+vec2(0.,1.2)*t+a*2.);
  float slope = (a*.65+b*.35-.5)*swell;
  float streak = exp(-abs(p.x-sun+slope*(.3+h))*8./(.35+h*2.));
  float glint = smoothstep(.45,.68,a*.6+b*.4+streak*.25);
  vec3 water = primary*mix(.13,.82,smoothstep(-.27,.32,slope))*(1.1-h);
  water += (accent + vec3(.35,.2,.1)) * (streak*(.26+1.6*glint)+glint*.18);
  water = mix(water, accent*.81, exp(-h*26.));
  return mix(water,sky,smoothstep(-.002,.002,p.y));
}
`);

export function TidalSun({
  speed = 1,
  primary = "#236f92",
  accent = "#ff965b",
  swell = 1,
  sunSize = 0.1,
  className,
}: Partial<Options> & { className?: string } = {}) {
  return (
    <KineticStage
      className={className}
      setup={setup}
      settings={{ speed, primary, accent, swell, sunSize }}
      background="linear-gradient(145deg, #236f92, #ff965b)"
    />
  );
}
