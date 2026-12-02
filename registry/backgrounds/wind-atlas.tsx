"use client";

// deps: React + the included FieldCanvas renderer
import { FieldCanvas } from "./_lib/field-canvas";

const fragment = `
// A uniform current and two vortices share one stream function. Taking its
// perpendicular gradient keeps every needle tangent to the printed contours.
vec3 current(vec2 p, float t) {
  vec2 a = p - vec2(-.31 + .08 * sin(t), .11) - pointer * .46;
  vec2 b = p - vec2(.43, -.13 + .07 * cos(t)) + pointer * .18;
  float aa = dot(a, a) + .018, bb = dot(b, b) + .032;
  float wave = 2.6 * p.x + 1.4 * p.y + t;
  float stream = .65 * p.y + .09 * sin(wave) + .16 * log(aa) - .12 * log(bb);
  vec2 grad = vec2(0., .65) + .09 * cos(wave) * vec2(2.6, 1.4)
            + .32 * a / aa - .24 * b / bb;
  return vec3(grad.y, -grad.x, stream);
}

vec3 field(vec2 p, float time) {
  float t = time * .19;
  vec3 flow = current(p, t);
  vec3 paper = vec3(.038, .100, .145);
  float contours = abs(fract(flow.z * 13. + .5) - .5);
  float line = 1. - smoothstep(0., max(.018, length(flow.xy) * 13. * scale / resolution.y), contours);
  paper += vec3(.06, .19, .21) * line;

  float spacing = .071;
  vec2 grid = p / spacing;
  float stagger = .5 * mod(floor(grid.y), 2.);
  grid.x += stagger;
  vec2 center = (floor(grid) + .5 - vec2(stagger, 0.)) * spacing;
  vec2 local = fract(grid) - .5;
  vec2 velocity = current(center, t).xy;
  float strength = length(velocity);
  vec2 axis = velocity / max(.001, strength);
  vec2 q = vec2(dot(local, axis), dot(local, vec2(-axis.y, axis.x)));
  float reach = .24 + .15 * smoothstep(.2, 1.6, strength);
  float width = .060 * max(0., 1. - abs(q.x) / reach);
  float aa = clamp(scale / (resolution.y * spacing), .012, .10);
  float needle = 1. - smoothstep(-aa, aa, max(abs(q.y) - width, abs(q.x) - reach));
  vec3 tip = mix(vec3(.55, .83, .82), ink, smoothstep(.28, 1.15, strength));
  return mix(paper, mix(tip * .45, tip, smoothstep(-.015, .015, q.x)), needle);
}
`;

export function WindAtlas({ accent = "#ffab70", speed = 1, scale = 1 } = {}) {
  return <FieldCanvas fragment={fragment} accent={accent} speed={speed} scale={scale} />;
}
