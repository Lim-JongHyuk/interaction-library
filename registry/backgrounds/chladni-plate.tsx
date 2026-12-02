"use client";

// deps: React + the included FieldCanvas renderer
import { FieldCanvas } from "./_lib/field-canvas";

const fragment = `
float grain(vec2 cell) {
  vec2 h = fract(cell * vec2(.1031, .1137));
  h += dot(h, h.yx + 19.19);
  return fract((h.x + h.y) * h.x);
}

vec3 field(vec2 p, float time) {
  vec2 q = p * 3.14159 + pointer * .16;
  vec2 low = q * 2., high = q * 5.;
  float balance = .84 + .42 * sin(time * .28);

  // Superpose two standing waves on a square plate. Sand accumulates
  // where the plate hardly moves. The gradient keeps node widths even.
  float mode = cos(low.x) * cos(high.y) - balance * cos(high.x) * cos(low.y);
  vec2 grad = vec2(
    -2. * sin(low.x) * cos(high.y) + 5. * balance * sin(high.x) * cos(low.y),
    -5. * cos(low.x) * sin(high.y) + 2. * balance * cos(high.x) * sin(low.y)
  );
  float distanceToNode = abs(mode) / max(.85, length(grad));
  float ridge = exp(-distanceToNode * distanceToNode * 620.);
  vec2 bed = p * 205.;
  vec2 cell = floor(bed);
  float seed = grain(cell);
  vec2 center = .18 + .64 * vec2(seed, grain(cell + 9.3));
  float radius = mix(.10, .40, grain(cell + 31.2));
  float aa = clamp(205. * scale / resolution.y, .07, .55);
  float dotMask = 1. - smoothstep(radius - aa, radius + aa, length(fract(bed) - center));
  float density = smoothstep(seed - .06, seed + .06, .035 + .94 * ridge);
  vec3 plate = vec3(.063, .060, .073) + .026 * grain(floor(gl_FragCoord.xy));
  return plate + ink * (.14 * ridge + density * dotMask * (.42 + .65 * seed));
}
`;

export function ChladniPlate({ accent = "#ffdb9a", speed = 1, scale = 1 } = {}) {
  return <FieldCanvas fragment={fragment} accent={accent} speed={speed} scale={scale} />;
}
