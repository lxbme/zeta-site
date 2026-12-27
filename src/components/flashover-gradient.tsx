"use client";
import { useEffect, useRef, type CSSProperties } from "react";

const VERTEX = `#version 300 es
void main() { gl_Position = vec4(vec2(gl_VertexID == 1 ? 3 : -1, gl_VertexID == 2 ? 3 : -1), 0, 1); }`;
const FRAGMENT = `#version 300 es
precision highp float;
precision highp int; // hash() needs 32 bits; without this a phone may give whole numbers only 16
out vec4 color;
uniform vec2 res;
uniform float phase, frame, px;
const int N = 7;
const bool LAB = true;
const vec3 cols[N] = vec3[N](vec3(0.1395, -0.0006, -0.0048), vec3(0.3161, -0.0175, -0.1406), vec3(0.4215, -0.0235, -0.197), vec3(0.5322, -0.0315, -0.2329), vec3(0.6295, -0.0584, -0.1695), vec3(0.8306, -0.112, -0.0274), vec3(0.9767, -0.0332, 0.043));
const float ats[N] = float[N](0., 0.1667, 0.3333, 0.5, 0.6667, 0.8333, 1.);
const vec2 pts[N] = vec2[N](vec2(0.6469, 0.6067), vec2(0.2055, 0.5335), vec2(0.748, 0.2149), vec2(0.5115, 0.9445), vec2(0.1511, 0.1383), vec2(1., 0.5342), vec2(0.0318, 0.8785));
#define center (vec2(0., 0.) * vec2(aspect, 1))
const float seed = 3., motion = 0.3, soft = 0.5, exposure = 0., contrast = 1., saturation = 1., size = 1., film1 = 1., film = 0.5;
const float TAU = 6.2831853;
const vec3 LUMA = vec3(.2126, .7152, .0722);
float aspect, rib = 0., grainFit; // grain is as big as a pixel, so a small picture gets less of it
float hash(vec2 v) {
  uvec2 q = uvec2(ivec2(v)) * uvec2(1597334673u, 3812015801u);
  uint n = (q.x ^ q.y) * 1597334673u;
  n ^= n >> 15;
  return float(n * 2246822519u >> 8) / 16777216.;
}
mat2 rot(float degrees) { float a = radians(degrees), c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
// Noise whose slopes swing to and fro, so it moves without travelling and always loops.
vec2 slope(vec2 i) {
  float a = TAU * (hash(i + seed * 7.) + motion * .45 * sin(TAU * (phase + hash(i + seed * 7. + 91.))));
  return vec2(cos(a), sin(a));
}
float noise(vec2 p) {
  vec2 i = floor(p), f = p - i, u = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(dot(slope(i), f), dot(slope(i + vec2(1, 0)), f - vec2(1, 0)), u.x), mix(dot(slope(i + vec2(0, 1)), f - vec2(0, 1)), dot(slope(i + 1.), f - 1.), u.x), u.y);
}
float fbm(vec2 p) { return noise(p) + .35 * noise(p * 2.03 + 7.3); }
vec2 wob(vec2 p) { return vec2(fbm(p), fbm(p + 17.7)); }
// The colours along a line.
vec3 ramp(float t) {
  vec3 c = cols[0];
  float w = max(.5 * soft, .003);
  for (int i = 1; i < N; i++) {
    float f = clamp((t - ats[i - 1]) / max(ats[i] - ats[i - 1], 1e-4), 0., 1.);
    c = mix(c, cols[i], mix(smoothstep(.5 - w, .5 + w, f), f, soft * .35));
  }
  return c;
}
// The colours as points on the picture, each one fading into its neighbours.
vec3 mesh(vec2 p) {
  float d[N], near = 1e9, k = mix(90., 5., pow(soft, .6)), sum = 0.;
  for (int i = 0; i < N; i++) {
    float a = TAU * (phase + hash(vec2(i, 3.)));
    vec2 q = p - (pts[i] - .5) * vec2(aspect, 1) - motion * .12 * vec2(cos(a), sin(a));
    d[i] = dot(q, q);
    near = min(near, d[i]);
  }
  vec3 c = vec3(0);
  for (int i = 0; i < N; i++) { float w = exp((near - d[i]) * k); c += cols[i] * w; sum += w; }
  return c / sum;
}
vec3 lift(vec3 c, float v) { return LAB ? c + vec3(v, 0, 0) : c + v; }
vec3 screen(vec3 c) {
  if (!LAB) return c;
  vec3 m = vec3(c.x + .3963377774 * c.y + .2158037573 * c.z, c.x - .1055613458 * c.y - .0638541728 * c.z, c.x - .0894841775 * c.y - 1.291485548 * c.z);
  m = m * m * m;
  vec3 r = max(vec3(0), vec3(dot(m, vec3(4.0767416621, -3.3077115913, .2309699292)), dot(m, vec3(-1.2684380046, 2.6097574011, -.3413193965)), dot(m, vec3(-.0041960863, -.7034186147, 1.707614701))));
  return mix(12.92 * r, 1.055 * pow(r, vec3(1. / 2.4)) - .055, step(.0031308, r));
}
float grains(vec2 v, float k) {
  vec2 q = rot(33.) * v / k, i = floor(q), f = q - i;
  i += frame * 31. + k * 97.;
  f = f * f * (3. - 2. * f);
  return (mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y) - .5) * 2.6;
}
float still(vec2 q) {
  vec2 i = floor(q), f = q - i;
  i += 40.;
  f = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}
vec3 line(float t) {
  vec3 c = cols[0];
  for (int i = 1; i < N; i++) c = mix(c, cols[i], clamp((t - ats[i - 1]) / max(ats[i] - ats[i - 1], 1e-4), 0., 1.));
  return c;
}
vec3 glow(vec3 c, vec3 l, float a) { return LAB ? vec3(c.x + (1. - c.x) * l.x * a, mix(c.yz, l.yz, clamp(a * .85, 0., 1.))) : c + (1. - c) * l * a; }
float sq(float x) { return x * x; }
vec3 light(vec3 c, float v) { return LAB ? vec3(c.x + v, c.yz * (1. - min(abs(v) * .8, .7))) : c + v; }
vec3 pure(float t, float bright, float strong) { float a = TAU * (.07 + .78 * t); return LAB ? vec3(bright, strong * cos(a), strong * sin(a)) : bright + 2. * strong * cos(a - vec3(.4, 2.5, 4.6)); }
float fb(vec2 p) { float s = 0., a = .52; for (int i = 0; i < 5; i++) { s += a * still(p); p = mat2(.8, .6, -.6, .8) * p * 2.03 + 7.1; a *= .5; } return s; }
float tooth(vec2 v) { return .75 * (still(v * .62) - .5) + .65 * (still(v * 1.21 + 40.) - .5); }
float speck(vec2 v, float s, float few) { vec2 u = v / s, i = floor(u); float h = hash(i + s * 7.); vec2 o = u - i - .5 - .4 * (vec2(hash(i + 3.), hash(i + 8.)) - .5); return step(few, h) * smoothstep(.45, .1, length(o)) * (.4 + .6 * hash(i + 15.)); }
vec3 star(vec3 c, vec2 d, float s, vec3 w) { d /= s; float l = length(d), h = exp(-abs(d.y) * 190.) * exp(-abs(d.x) * 11.), u = exp(-abs(d.x) * 190.) * exp(-abs(d.y) * 11.); c = glow(c, w, clamp(1.3 * exp(-l * l * 1400.) + .3 * exp(-l * 30.) + .06 * exp(-l * 9.), 0., 1.)); c = glow(c, w, clamp(.95 * (h + u), 0., 1.)); c = glow(c, pure(.0, .7, .17), .8 * h * smoothstep(.06, .22, d.x)); c = glow(c, pure(.48, .7, .15), .8 * h * smoothstep(.06, .22, -d.x)); c = glow(c, pure(.12, .72, .15), .6 * u * smoothstep(.06, .22, -d.y)); return glow(c, pure(.72, .66, .15), .6 * u * smoothstep(.06, .22, d.y)); }
vec3 fringe(vec3 c, float k, float a) { float on = smoothstep(0., .16, k) * smoothstep(1., .62, k); return glow(c, pure(clamp(k, 0., 1.) * .82, .74, .19), clamp(a * on, 0., .95)); }
vec3 filmed(vec3 c, vec2 v, float a) { float n = .7 * (still(v * .8) - .5) + .6 * (still(v * 1.7 + 31.) - .5); vec2 k = vec2(still(v * .9 + 71.), still(v * .9 + 133.)) - .5; c = light(c, .085 * a * n); if (LAB) c.yz += .035 * a * k; return c; }
vec3 on(float t) { return line(clamp(t, 0., 1.)); }
vec2 stir(vec2 a, vec2 mo, float amp, float f) { for (int i = 0; i < 4; i++) { vec2 b = a * f + float(i) * 7.3 + .05 * mo; float e = .05, n0 = noise(b); vec2 g1 = vec2(noise(b + vec2(e, 0.)) - n0, noise(b + vec2(0., e)) - n0) / e; a += amp * vec2(g1.y, -g1.x); f *= 1.4; amp *= .6; } return a; }
vec3 paint(vec2 p) {
  vec2 v = gl_FragCoord.xy / px;
  float g = (film * grainFit) * (.62 * grains(v, .72) + .4 * grains(v, 1.35)), an = TAU * phase, tall = smoothstep(1., .6, aspect);
  vec2 q = (p - center) / size, mo = motion * vec2(cos(an), sin(an)); float th = tooth(v) * (film1 * grainFit); vec3 c;
  vec2 a = stir(q * vec2(.7, 1.) + 21., mo, .16, 1.); float d = (a.y - 21.) + .42 * noise(a * vec2(1.1, .8)) - .18 * q.x + .04, x = d; float up = exp(-max(-x, 0.) * 2.5), dn = exp(-max(x, 0.) * 13.); float t = x < 0. ? .95 * up : .95 * dn; float fringe1 = exp(-sq((x + .012) / .02)); c = on(t * .84 + .16 * fringe1 + .06 * th * (1. - .5 * t));
  return filmed(c, v, .8 * (film1 * grainFit));
}
void main() {
  aspect = res.x / res.y;
  grainFit = clamp(sqrt(res.x * res.y) / px / 800., .3, 1.);
  vec2 uv = vec2(gl_FragCoord.x, res.y - gl_FragCoord.y) / res;
  vec2 p = (uv - .5) * vec2(aspect, 1);
  vec3 c = screen(paint(p));
  c = (c * exp2(exposure) - .5) * contrast + .5;
  c = mix(vec3(dot(c, LUMA)), c, saturation);
  color = vec4(c + (hash(gl_FragCoord.xy + 77.) - .5) / 255., 1);
}`;
const LOOP = 30; // seconds
const MOST = 2.6e6; // pixels drawn at most

export function FlashoverGradient({ className, style }: { className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!, gl = canvas.getContext("webgl2", { alpha: false, antialias: false });
    if (!gl) return;
    const program = gl.createProgram()!;
    for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    gl.useProgram(program);
    const at = (name: string) => gl.getUniformLocation(program, name);
    const res = at("res"), phase = at("phase"), frame = at("frame"), px = at("px");
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let request = 0, seen = true, last = 0, slow = 0, late = 0, count = -60, before = 0, scale = 1, settled = false;
    const fit = () => {
      const ratio = Math.min(devicePixelRatio, 2), w = canvas.clientWidth * ratio, h = canvas.clientHeight * ratio;
      const k = scale * Math.min(1, Math.sqrt(MOST / Math.max(1, w * h)));
      canvas.width = Math.max(1, Math.round(w * k));
      canvas.height = Math.max(1, Math.round(h * k));
    };
    // On a slow computer it draws fewer pixels until it runs smoothly. If that does not help, it goes back.
    // The first second does not count: the page is still loading.
    const pace = (took: number) => {
      if (settled || took > 250) return;
      if (++count <= 0) return;
      slow += took;
      if (took > 21) late++;
      if (count < 40) return;
      const mean = slow / count, behind = late > 24;
      slow = late = count = 0;
      if (before && mean > before * .92) { scale = Math.min(1, scale / .7); settled = true; fit(); }
      else if (behind && scale > .45) { before = mean; scale *= .7; fit(); }
      else before = 0;
    };
    const draw = (now: number) => {
      request = seen && !still.matches ? requestAnimationFrame(draw) : 0;
      // 60 pictures a second is plenty, also on a faster screen.
      if (request && now - last < 10) return;
      pace(now - last);
      last = now;
      const time = still.matches ? 0 : (now / 1000) % LOOP;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(res, canvas.width, canvas.height);
      gl.uniform1f(phase, time / LOOP);
      gl.uniform1f(frame, Math.floor(time * 14));
      gl.uniform1f(px, Math.max(1, Math.round(canvas.width / Math.max(1, canvas.clientWidth))));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const wake = () => { last = 0; cancelAnimationFrame(request); draw(performance.now()); };
    const size = new ResizeObserver(() => {
      fit();
      wake();
    });
    const view = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; if (seen) wake(); });
    size.observe(canvas);
    view.observe(canvas);
    still.addEventListener("change", wake);
    return () => {
      cancelAnimationFrame(request);
      size.disconnect();
      view.disconnect();
      still.removeEventListener("change", wake);
      gl.deleteProgram(program);
    };
  }, []);
  return <canvas ref={ref} aria-hidden className={className} style={{ display: "block", width: "100%", height: "100%", ...style }} />;
}
