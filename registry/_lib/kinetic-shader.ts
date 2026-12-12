import type { Settings, Setup } from "./kinetic-stage";

const vertex = `#version 300 es
void main() {
  vec2 v = vec2(gl_VertexID == 1 ? 3. : -1., gl_VertexID == 2 ? 3. : -1.);
  gl_Position = vec4(v, 0., 1.);
}`;

const common = `#version 300 es
precision highp float;
uniform vec2 resolution, pointer;
uniform vec3 primary, accent;
uniform float t, hover;
out vec4 fragColor;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(.1031,.1030,.0973));
  q += dot(q,q.yzx + 33.33);
  return fract((q.x+q.y)*q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.-2.*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x),
             mix(hash(i+vec2(0,1)), hash(i+1.), f.x), f.y);
}

mat2 turn(float a) {
  return mat2(cos(a),sin(a),-sin(a),cos(a));
}

float fbm(vec2 p) {
  float s = 0.;
  float a = .5;
  for (int i=0; i<5; ++i) {
    s += noise(p)*a;
    p = mat2(1.6,1.2,-1.2,1.6)*p + 3.1;
    a *= .5;
  }
  return s;
}

float line(float d, float width) {
  float pixel = 1.5 / resolution.y;
  return 1. - smoothstep(width, width + pixel, abs(d));
}

vec3 spectrum(float h) {
  return .55 + .45*cos(6.28318*(h+vec3(0.,.67,.33)));
}

vec3 shade(vec2 p);

void main() {
  vec2 p = (gl_FragCoord.xy - .5*resolution)/resolution.y;
  vec3 color = shade(p);
  float grain = (hash(gl_FragCoord.xy) - .5)*.034;
  fragColor = vec4(color + grain, 1.);
}
`;

function rgb(hex: string) {
  const full = hex.length === 4 ? hex.slice(1).split("").map(c => c+c).join("") : hex.slice(1);
  const n = parseInt(full, 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export function shader<A extends string, B extends string>(
  first: A, second: B, fragment: string,
): Setup<Settings & Record<A | B, number>> {
  return (canvas, gl) => {
    const program = gl.createProgram()!;
    function attach(type: number, source: string) {
      const part = gl.createShader(type)!;
      gl.shaderSource(part, source);
      gl.compileShader(part);
      gl.attachShader(program, part);
      gl.deleteShader(part);
    }
    attach(gl.VERTEX_SHADER, vertex);
    attach(gl.FRAGMENT_SHADER, common + `uniform float ${first}, ${second};\n` + fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      const details = gl.getAttachedShaders(program)?.map(s => gl.getShaderInfoLog(s)).join("\n");
      const error = gl.getProgramInfoLog(program);
      gl.deleteProgram(program);
      throw new Error(details || error || "Shader link failed");
    }
    gl.useProgram(program);
    const locations = new Map([first, second, "primary", "accent", "pointer", "resolution", "hover", "t"]
      .map(key => [key, gl.getUniformLocation(program, key)]));
    return {
      draw({ width, height, x, y, time, hover }, options) {
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
          gl.viewport(0, 0, width, height);
        }
        gl.uniform2f(locations.get("resolution")!, width, height);
        gl.uniform2f(locations.get("pointer")!, x, y);
        gl.uniform1f(locations.get("hover")!, hover);
        gl.uniform1f(locations.get("t")!, time);
        gl.uniform1f(locations.get(first)!, options[first]);
        gl.uniform1f(locations.get(second)!, options[second]);
        gl.uniform3fv(locations.get("primary")!, rgb(options.primary));
        gl.uniform3fv(locations.get("accent")!, rgb(options.accent));
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
      dispose() { gl.deleteProgram(program); },
    };
  };
}
