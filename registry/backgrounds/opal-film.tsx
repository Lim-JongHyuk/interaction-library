"use client";

// Requires React. No external textures.
import { shader } from "../_lib/kinetic-shader";
import { KineticStage, type Settings } from "../_lib/kinetic-stage";

type Options = Settings & { thickness: number; distortion: number };

const setup = shader("thickness", "distortion", `
vec3 shade(vec2 p) {
  vec3 col = vec3(.017,.022,.055) + .11*primary*exp(-4.*dot(p,p));
  for (int i=0; i<6; i++) {
    float k = float(i);
    float radius = .105 + .029*k;
    vec2 center = vec2(.49*cos(2.37*k+.21*t),.39*sin(1.47*k+.27*t));
    vec2 q = (p-center)/radius;
    float r = length(q);
    if (r>1.06) continue;
    float z = sqrt(max(0.,1.-r*r));
    vec3 normal = vec3(q,z);
    float film = fbm(q*1.9+sin(q.yx*3.+t*.43)*.38+vec2(k,.23*t));
    float h = thickness*(z*.28+film*distortion*3.)+.3*pointer.x+.18*pointer.y;
    vec3 iridescence = mix(spectrum(h),mix(primary,accent,film),.44);
    vec3 reflected = reflect(vec3(0.,0.,-1.),normal);
    float reflection = smoothstep(.87,.98,reflected.y)*smoothstep(.05,.6,-reflected.x+.32);
    float rim = pow(1.-z,2.);
    vec3 coat = iridescence*(.12+.54*r*r+rim) + vec3(.87,.9,1.)*reflection*.86;
    coat += vec3(.65,.8,1.)*exp(-100.*abs(reflected.y+.79))*r*.46;
    col = mix(col,col*.62+coat,1.-smoothstep(.99,1.01,r));
    col += accent*.27*exp(-95.*abs(r-1.));
  }
  return col;
}
`);

export function OpalFilm({
  speed = 1,
  primary = "#426aff",
  accent = "#ff98c7",
  thickness = 4,
  distortion = 0.06,
  className,
}: Partial<Options> & { className?: string } = {}) {
  return (
    <KineticStage
      className={className}
      setup={setup}
      settings={{ speed, primary, accent, thickness, distortion }}
      background="linear-gradient(145deg, #426aff, #ff98c7)"
    />
  );
}
