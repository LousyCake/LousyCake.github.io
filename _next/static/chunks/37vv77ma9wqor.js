(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,79461,a=>{"use strict";let b=`#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,c=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uPrev;
uniform vec2 uTexel;
uniform vec4 uDrops[6];   // x, y (grid px, GL origin), radius (grid px), strength
uniform float uDamp;
out vec4 o;
void main() {
  vec2 s = texture(uPrev, vUv).rg;
  float l = texture(uPrev, vUv - vec2(uTexel.x, 0.0)).r;
  float r = texture(uPrev, vUv + vec2(uTexel.x, 0.0)).r;
  float d = texture(uPrev, vUv - vec2(0.0, uTexel.y)).r;
  float u = texture(uPrev, vUv + vec2(0.0, uTexel.y)).r;
  float next = (l + r + u + d) * 0.5 - s.g;
  next *= uDamp;
  vec2 gp = vUv / uTexel;
  for (int i = 0; i < 6; i++) {
    vec4 dr = uDrops[i];
    if (dr.w == 0.0) continue;
    vec2 q = gp - dr.xy;
    next += dr.w * exp(-dot(q, q) / (dr.z * dr.z));
  }
  o = vec4(clamp(next, -2.0, 2.0), s.r, 0.0, 1.0);
}`,d=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uBase;     // scene without swing
uniform sampler2D uFull;     // scene with swing
uniform sampler2D uRegions;  // r water, g foliage sway, b swing
uniform sampler2D uRipple;
uniform vec2 uView;          // css px
uniform vec2 uSpan;          // css px covered by the fine grid
uniform float uCellPx;       // css px per cell of the target being rendered
uniform vec2 uScene;         // cols, rows
uniform float uKind;         // 0 forest + swing, 1 sea at sunset
uniform float uWave;         // 0..1 scroll progress of the ASCII wave transition
uniform vec4 uCam;           // cx, cy (uv), z (visible height in uv), unused
uniform vec2 uParallax;      // -1..1
uniform float uTime;
uniform float uWind;
uniform float uSwing;        // radians
uniform vec2 uPivot;         // uv
uniform vec2 uPointerUV;
uniform float uPresence;
uniform vec3 uLeaf;          // uv.xy, alpha
uniform float uWaterline;    // screen y (0 top .. 1 bottom), >1.1 = none
uniform float uUnder;        // 0..1 how much of the view is underwater (for ripples)
uniform float uAbyss;
uniform float uDusk;
uniform float uRippleOn;
uniform vec2 uRipTexel;
out vec4 o;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

// sea scene constants, shared with scripts/make-sunset.mjs
const float SEA_HZ = 0.545;
const vec3 SUN = vec3(0.635, 0.533, 0.04);

float fbm(vec2 p, int oct) {
  float s = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    if (i >= oct) break;
    s += a * vnoise(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return s;
}

// cloud banks: horizontally stretched noise, domain-warped so it never looks tiled,
// drifting slowly and changing shape as it goes. Densest in a few bands of the sky,
// thin high cirrus, and nothing where the name sits (upper left).
float cloudDensity(vec2 q, float t) {
  vec2 p = vec2(q.x * 2.6 + t * 0.006, q.y * 22.0);
  vec2 w = vec2(fbm(p * vec2(0.6, 0.35) + vec2(t * 0.012, 0.0), 3), fbm(p * vec2(0.5, 0.3) + vec2(5.2, t * 0.008), 3));
  float n = fbm(p + (w - 0.5) * vec2(1.6, 2.4), 4);
  float right = smoothstep(0.34, 0.62, q.x);
  float bands = 0.3 * exp(-pow((q.y - 0.08) / 0.05, 2.0)) * right
              + 0.75 * exp(-pow((q.y - 0.24) / 0.05, 2.0)) * right
              + exp(-pow((q.y - 0.36) / 0.05, 2.0)) * mix(0.55, 1.0, right)
              + 0.95 * exp(-pow((q.y - 0.435) / 0.03, 2.0))
              + 0.6 * exp(-pow((q.y - 0.497) / 0.014, 2.0));
  return smoothstep(0.4, 0.72, n) * bands;
}

vec2 camUV(vec2 p) {
  float aspect = uView.x / uView.y;
  vec2 span = vec2(uCam.z * aspect * uScene.y / uScene.x, uCam.z);
  return uCam.xy + (p / uView - 0.5) * span;
}

// caustic network: distance to the nearest cell border of a drifting Voronoi
float caustic(vec2 p, float t) {
  vec2 i = floor(p), f = fract(p);
  float d1 = 8.0, d2 = 8.0;
  for (int y = -1; y <= 1; y++)
    for (int x = -1; x <= 1; x++) {
      vec2 g = vec2(float(x), float(y));
      vec2 o = vec2(hash(i + g), hash(i + g + 19.7));
      o = 0.5 + 0.42 * sin(t * 0.55 + 6.2831 * o);
      float d = length(g + o - f);
      if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) d2 = d;
    }
  return 1.0 - smoothstep(0.0, 0.16, d2 - d1);
}

vec3 underwater(vec2 sp, float t, float h) {
  float aspect = uView.x / uView.y;
  vec3 top = vec3(0.075, 0.27, 0.285);
  vec3 bot = vec3(0.010, 0.050, 0.060);
  vec3 c = mix(top, bot, smoothstep(-0.1, 1.05, sp.y));
  c *= 1.0 - 0.55 * uAbyss;
  vec2 cp = vec2(sp.x * aspect, sp.y * 1.35) * 7.0;
  float fade = (1.0 - smoothstep(-0.1, 0.95, sp.y)) * (1.0 - 0.75 * uAbyss);
  float k = caustic(cp + vec2(t * 0.05, 0.0), t) * 0.65 + caustic(cp * 1.6 - vec2(0.0, t * 0.04), t * 1.2) * 0.35;
  c += vec3(0.32, 0.66, 0.58) * k * fade * 0.3;
  // slanted shafts from the surface
  float ray = pow(max(0.0, sin((sp.x * aspect * 0.8 + sp.y * 0.45) * 7.0 + t * 0.12) * 0.5 + 0.5), 10.0);
  c += vec3(0.16, 0.36, 0.33) * ray * (1.0 - sp.y) * 0.5 * (1.0 - uAbyss);
  // drifting motes, sparse
  vec2 mc = floor(vec2(sp.x * uView.x, sp.y * uView.y + t * 3.0) / uCellPx);
  float m = step(0.996, hash(mc));
  c += vec3(0.45, 0.7, 0.65) * m * 0.3 * (0.5 + 0.5 * sin(t * 1.3 + hash(mc + 3.0) * 30.0));
  c += h * 0.22;
  return c;
}

void main() {
  // fine cell centre in css px (top-left origin); vUv is exact at fragment centres.
  // The grid covers uSpan (≥ the viewport: whole cells).
  vec2 p = vec2(vUv.x, 1.0 - vUv.y) * uSpan;
  vec2 sp = p / uView;
  float t = uTime;

  // parallax: canopy (top) and lawn (bottom) are nearer than the lake
  float near = abs(sp.y - 0.5) * 2.0;
  vec2 par = uParallax * vec2(0.010, 0.006) * (0.25 + near);
  vec2 uv0 = camUV(p) + par;
  vec2 cells = uScene;

  vec4 reg = texture(uRegions, uv0);
  float water = reg.r;
  float foli = reg.g;

  // ripples (screen-space height field)
  float h = 0.0;
  vec2 g = vec2(0.0);
  if (uRippleOn > 0.5) {
    vec2 ruv = vec2(p.x / uSpan.x, 1.0 - p.y / uSpan.y);
    h = texture(uRipple, ruv).r;
    g.x = texture(uRipple, ruv + vec2(uRipTexel.x, 0.0)).r - texture(uRipple, ruv - vec2(uRipTexel.x, 0.0)).r;
    g.y = -(texture(uRipple, ruv + vec2(0.0, uRipTexel.y)).r - texture(uRipple, ruv - vec2(0.0, uRipTexel.y)).r);
  }

  // --- motion, in scene cells ---
  vec2 off = vec2(0.0);
  if (uKind < 0.5) {
    // g = foliage: willow strands sway with the wind
    float gust = uWind;
    float sway = sin(t * 0.85 + uv0.y * 7.0 + uv0.x * 2.3) * 0.6 + sin(t * 1.9 + uv0.y * 15.0 - uv0.x * 4.0) * 0.22;
    off.x += sway * foli * (0.55 + 1.5 * gust);
    off.y += sin(t * 1.3 + uv0.x * 9.0) * foli * 0.18 * gust;
    // the cursor parts the strands
    vec2 dC = (uv0 - uPointerUV) * cells;
    float dist = length(dC);
    float part = exp(-dist * dist / 70.0) * uPresence;
    off += (dC / max(dist, 0.001)) * part * 2.6 * foli;
  } else {
    // heat haze: the rows just above and below the horizon waver
    off.x += sin(uv0.y * cells.y * 0.9 + t * 2.2) * 0.22 * exp(-abs(uv0.y - SEA_HZ) * 140.0);
  }
  // water flow + shimmer
  float n1 = vnoise(uv0 * vec2(5.0, 70.0) + vec2(t * 0.32, 0.0));
  off.x += (n1 - 0.5) * water * (uKind < 0.5 ? 1.6 : 1.1);
  off.y += sin(uv0.x * 46.0 + t * 1.4) * water * 0.22;
  off += g * (water + uUnder) * 9.0;

  // sea scene: b marks solid objects (the jetty posts); the water's motion must not smear them
  if (uKind > 0.5) off *= 1.0 - smoothstep(0.2, 0.6, reg.b);
  vec2 uv = uv0 - off / cells;
  vec3 col = texture(uBase, uv).rgb;

  // outside the artwork horizontally the scene continues as a mirror image
  float outside = max(-uv0.x, uv0.x - 1.0);

  // the swing: pendulum around the branch pivot (never in the mirrored extension)
  if (uKind < 0.5 && outside <= 0.0) {
    vec2 q = (rot(-uSwing) * ((uv0 - uPivot) * cells)) / cells + uPivot;
    float sm = texture(uRegions, q).b;
    if (sm > 0.03) col = mix(col, texture(uFull, q).rgb, smoothstep(0.12, 0.55, sm));
  }

  float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));

  // sparkles on bright water (keyed to the screen grid so they stay one dot wide when zoomed)
  vec2 sc = floor(p / uCellPx);
  float tw = hash(sc + floor(t * 2.3 + hash(sc) * 9.0));
  // (the sea at sunset glints only on its bright glitter path, not along the pink horizon)
  float bright = uKind < 0.5 ? smoothstep(0.42, 0.62, luma) : smoothstep(0.6, 0.78, luma);
  if (uKind < 0.5) {
    float sparkle = step(0.86, tw) * bright * smoothstep(0.35, 0.8, water);
    col += vec3(0.75, 0.95, 0.92) * sparkle * 0.55 * (1.0 - 0.75 * uDusk);
  }
  // ripple crests catch a little light (soft and pastel on the sunset sea)
  col += (uKind < 0.5 ? vec3(0.6, 0.85, 0.85) * 0.5 : vec3(1.0, 0.92, 0.95) * 0.14) * max(h, 0.0) * water;

  if (uKind > 0.5) {
    // ---- the sea at sunset. Horizon, sun and shoreline match scripts/make-sunset.mjs ----
    float sh = 0.8 + 0.035 * sin(uv0.x * 4.2 - 0.6) + 0.012 * sin(uv0.x * 9.1 + 0.7);
    float sunD = length(vec2(uv0.x - SUN.x, (uv0.y - SUN.y) * cells.y / cells.x));

    // sky: drifting, slowly evolving cloud banks, lit from below and warmed near the sun
    float open = reg.g;
    if (open > 0.01) {
      float d = cloudDensity(uv0, t);
      if (d > 0.002) {
        float above = cloudDensity(uv0 - vec2(0.0, 0.014), t);
        float under = clamp((above - d) * 2.5 + 0.35, 0.0, 1.0);
        float nearSun = exp(-pow((uv0.x - SUN.x) / 0.3, 2.0)) * smoothstep(0.25, 0.52, uv0.y);
        vec3 shade = mix(vec3(0.6, 0.53, 0.84), vec3(0.95, 0.68, 0.82), smoothstep(0.2, 0.5, uv0.y));
        vec3 lit = mix(vec3(1.0, 0.83, 0.88), vec3(1.0, 0.9, 0.72), nearSun);
        vec3 cc = mix(shade, lit, clamp(under * 0.75 + nearSun * 0.35, 0.0, 1.0));
        col = mix(col, cc, min(d * 1.05, 0.92) * open);
      }
      // the sun's glow breathes; a haze drifts along the horizon
      col += vec3(1.0, 0.84, 0.6) * exp(-sunD * sunD / 0.006) * 0.07 * (0.6 + 0.4 * sin(t * 0.25)) * open;
    }
    float haze = exp(-abs(uv0.y - SEA_HZ) * 38.0) * (0.55 + 0.45 * vnoise(vec2(uv0.x * 4.0 + t * 0.025, t * 0.05)));
    col = mix(col, vec3(1.0, 0.91, 0.86), haze * 0.1);

    if (uv0.y > SEA_HZ && uv0.y < sh) {
      float s = clamp((uv0.y - SEA_HZ) / (sh - SEA_HZ), 0.0, 1.0);
      // no waves to alias at the horizon; the sea grows choppier as the wave awakens
      float amp = smoothstep(0.015, 0.22, s) * (1.0 + 2.6 * smoothstep(0.0, 0.1, uWave));
      // three wave trains in perspective; where they meet they reinforce and cancel
      float z = 1.0 / (s * 0.92 + 0.08);
      vec2 wp = vec2((uv0.x - 0.5) * z * 2.2, z * 0.9);
      float wv = sin(dot(wp, vec2(0.15, 1.0)) * 7.0 - t * 0.8) * 0.5
               + sin(dot(wp, vec2(-0.55, 0.85)) * 10.0 - t * 1.15 + 1.3) * 0.32
               + sin(dot(wp, vec2(0.7, 0.7)) * 15.0 - t * 1.6 + 4.1) * 0.18;
      col += vec3(0.95, 0.88, 0.97) * smoothstep(0.5, 0.95, wv) * 0.07 * amp; // crests catch the sky
      col *= 1.0 - 0.05 * smoothstep(-0.4, -0.95, wv) * amp;                  // troughs fall into shade
      // the sun's path: wave faces that tilt toward the sun shimmer gold
      float path = exp(-pow((uv0.x - SUN.x) / (0.02 + 0.1 * s), 2.0));
      col += vec3(1.0, 0.9, 0.7) * path * smoothstep(0.3, 0.9, wv) * 0.3 * (1.0 - 0.4 * s);
      // a wide pink sheen that slowly travels across the water
      col += vec3(1.0, 0.74, 0.82) * exp(-pow((uv0.x - SUN.x) / 0.26, 2.0)) * (1.0 - s) * 0.05 * (0.5 + 0.5 * sin(t * 0.3 + uv0.y * 40.0));
      // tiny highlights that come and go on the crests
      float spark = step(0.982, hash(sc + floor(t * 1.4 + hash(sc) * 10.0))) * smoothstep(0.35, 0.9, wv);
      col += vec3(1.0, 0.96, 0.9) * spark * (0.25 + 0.6 * path) * amp;
    }
    // the wash: a thin film runs up the sand and slides back, its edge a line of foam
    float sw = 0.5 + 0.5 * sin(t * 0.36);
    sw = sw * sw * (3.0 - 2.0 * sw);
    float edge = sh + 0.042 * sw;
    float film = step(sh, uv0.y) * step(uv0.y, edge);
    col = mix(col, col * 1.08 + vec3(0.06, 0.08, 0.1), film * 0.5);
    float foam = exp(-abs(uv0.y - edge) * cells.y * 1.1) * step(sh - 0.004, uv0.y);
    foam *= 0.5 + 0.5 * vnoise(vec2(uv0.x * cells.x * 0.12 + t * 0.25, t * 0.1));
    col = mix(col, vec3(1.0, 0.97, 0.95), foam * 0.5 * (0.55 + 0.45 * (1.0 - sw)));
    // the whole scene's light breathes, very slowly
    col *= 1.0 + 0.025 * sin(t * 0.12);
  }

  if (uKind < 0.5) {
    // breathing light in the mist between canopy and lake
    float mist = (1.0 - water) * (1.0 - smoothstep(0.05, 0.25, foli)) * smoothstep(0.12, 0.3, uv0.y) * (1.0 - smoothstep(0.4, 0.52, uv0.y));
    float shaft = 0.5 + 0.5 * sin((uv0.x - uv0.y * 0.55) * 22.0 - t * 0.35);
    col += vec3(0.8, 0.95, 0.85) * mist * shaft * 0.06 * (0.6 + 0.4 * sin(t * 0.27));
    // a single falling leaf
    float dl = length((uv0 - uLeaf.xy) * cells * vec2(1.0, 1.3));
    col = mix(col, vec3(0.78, 0.86, 0.32), uLeaf.z * smoothstep(1.1, 0.45, dl));
  }

  // the mirrored extension sinks gently into shadow
  col *= 1.0 - smoothstep(0.0, 0.3, outside) * 0.5;

  // dusk: blue hour. Cool shadows, last warm light on bright canopy, a warm band on the water.
  if (uDusk > 0.001) {
    float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
    // blue-hour ramp: ink blue shadows → slate mid-tones → pale sky on the lake
    vec3 cool = mix(vec3(0.025, 0.038, 0.075), vec3(0.24, 0.31, 0.44), smoothstep(0.0, 0.55, l));
    cool = mix(cool, vec3(0.52, 0.64, 0.72), smoothstep(0.5, 0.85, l) * water);
    vec3 warm = vec3(0.96, 0.70, 0.58) * (0.2 + 0.7 * l);
    float lit = smoothstep(0.45, 0.85, l) * (1.0 - smoothstep(0.1, 0.32, uv0.y)) * (1.0 - water);
    vec3 d = mix(cool, warm, lit * 0.7) * 0.85;
    // the last light on the water, a narrow warm band
    d += vec3(0.85, 0.5, 0.3) * water * smoothstep(0.55, 0.8, l) * 0.18;
    col = mix(col, d, uDusk);
    // fireflies: a few, low in the foliage and over the lawn, drifting and pulsing
    vec2 fg = uv0 * cells / 3.0;
    vec2 fi = floor(fg);
    float f = hash(fi + 17.0);
    vec2 fpos = fi + 0.5 + 0.35 * vec2(sin(t * 0.31 + f * 50.0), cos(t * 0.27 + f * 31.0));
    float fd = length((fg - fpos) * 3.0);
    float blink = pow(0.5 + 0.5 * sin(t * (0.6 + f) * 1.7 + f * 40.0), 3.0);
    float place = step(0.965, f) * step(0.42, uv0.y) * (1.0 - water);
    col += vec3(1.0, 0.84, 0.42) * smoothstep(0.9, 0.2, fd) * blink * place * uDusk * 0.9;
  }

  // underwater, below the travelling waterline
  if (uWaterline < 1.2) {
    float aspect = uView.x / uView.y;
    float x = sp.x * aspect;
    float wob = sin(x * 9.0 + t * 1.4) * 0.007 + sin(x * 3.1 - t * 0.7) * 0.012 + (vnoise(vec2(x * 6.0, t * 0.6)) - 0.5) * 0.02 + h * 0.01;
    float wl = uWaterline + wob;
    float dy = sp.y - wl;
    float below = smoothstep(-0.002, 0.002, dy);
    // above: the surface darkens as the eye nears it
    col *= 1.0 - 0.35 * smoothstep(-0.25, 0.0, dy) * (1.0 - below);
    vec3 uw = underwater(sp, t, h);
    // under the surface: a lighter band (the underside catching the sky), wavering
    float under = exp(-max(dy, 0.0) * 22.0) * below;
    uw += vec3(0.20, 0.42, 0.40) * under * (0.75 + 0.25 * sin(x * 30.0 + t * 2.0));
    col = mix(col, uw, below);
    col += vec3(0.7, 0.95, 0.92) * exp(-abs(dy) * 300.0) * 0.6 * step(-0.05, uWaterline);
  }

  // alpha carries the water mask (sea 1, wet sand 0.5) for the ASCII wave in the dot pass
  o = vec4(clamp(col, 0.0, 1.0), water);
}`,e=`#version 300 es
precision highp float;
uniform sampler2D uCoarse; // one colour per dot (exact, texelFetch)
uniform sampler2D uFine;   // one colour per half-size dot, for glass
uniform ivec2 uGrid;        // coarse grid size
uniform vec2 uView;         // css px
uniform float uDpr;
uniform float uCell;        // coarse cell, css px (fine = uCell / 2)
uniform float uIntro;       // 0..1
uniform vec2 uLight;        // pointer css px
uniform int uLensCount;
uniform vec4 uLensA[5];     // cx, cy, hw, hh (css px)
uniform vec4 uLensB[5];     // corner radius, shape (0 pill, 1 ellipse, 2 squircle), strength, tint
uniform vec4 uLensC[5];     // hover, opacity, shadow, unused
uniform vec3 uGap;
uniform float uFocus;       // 0..1 pointer presence (fine pointers only)
// ASCII wave transition
uniform float uWave;        // 0..1 scroll progress
uniform float uTime;
uniform float uHorizon;     // the horizon's screen y, 0 top .. 1 bottom
uniform float uAscii;       // base character cell width, css px
uniform sampler2D uGlyphs;  // one row of glyphs, white on black
uniform float uGlyphN;      // glyphs in the atlas
uniform vec4 uRampA;        // water start, count, streak start, count
uniform vec2 uRampB;        // foam start, count
out vec4 o;

const vec3 LUMA = vec3(0.2126, 0.7152, 0.0722);

float sdPill(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// rounded rectangle whose corners are superellipse quadrants (n = 4): the curvature
// eases into the straight sides instead of jumping, like iOS's continuous corners
float sdSquircle(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  vec2 m = max(q, 0.0);
  float c = pow(pow(m.x, 4.0) + pow(m.y, 4.0), 0.25);
  return c + min(max(q.x, q.y), 0.0) - r;
}
float sdEllipse(vec2 p, vec2 ab) {
  // Inigo Quilez's cheap ellipse distance bound
  float k0 = length(p / ab);
  float k1 = length(p / (ab * ab));
  return k0 * (k0 - 1.0) / max(k1, 1e-4);
}
float sdLens(int i, vec2 p) {
  vec4 a = uLensA[i];
  vec2 q = p - a.xy;
  float shape = uLensB[i].y;
  if (shape < 0.5) return sdPill(q, a.zw, uLensB[i].x);
  if (shape < 1.5) return sdEllipse(q, a.zw);
  return sdSquircle(q, a.zw, uLensB[i].x);
}

// colour of the dot whose cell (of size cell, a multiple of uCell) contains sp
vec3 fetchCell(vec2 sp, float cell) {
  vec2 cc = (floor(sp / cell) + 0.5) * cell;
  ivec2 id = clamp(ivec2(floor(cc / uCell)), ivec2(0), uGrid - 1);
  return texelFetch(uCoarse, ivec2(id.x, uGrid.y - 1 - id.y), 0).rgb;
}
vec3 fetchFine(vec2 sp) {
  ivec2 g = uGrid * 2;
  ivec2 id = clamp(ivec2(floor(sp / (uCell * 0.5))), ivec2(0), g - 1);
  return texelFetch(uFine, ivec2(id.x, g.y - 1 - id.y), 0).rgb;
}

// the dot of a cell, given the colour that the cell carries.
// soft > 0 widens the dot's falloff: under glass the matrix melts toward a continuous image.
vec3 dotShade(vec2 sp, float cell, vec3 col, float lift, float soft) {
  vec2 f = fract(sp / cell) - 0.5;
  float l = dot(col, LUMA);
  // brighter light, fuller dots: highlights almost merge into continuous light, the
  // shadows keep a visible matrix
  float r = mix(0.37, 0.5, smoothstep(0.1, 0.9, l));
  vec2 a = abs(f);
#ifdef LITE
  // software rendering: a round dot (pow() is costly on the CPU; at 4–7 px the
  // squircle and the circle are practically the same)
  float d = length(a) * 0.96;
#else
  float d = pow(pow(a.x, 2.4) + pow(a.y, 2.4), 1.0 / 2.4);
#endif
  float aa = max(0.8 / (cell * uDpr), soft);
  float m = 1.0 - smoothstep(r - aa, r + aa, d);
  // soft gaps: most of the cell's own colour, never a dark mesh
  vec3 gap = col * mix(0.7, 0.84, l) + lift * 0.05;
  return mix(gap, col * 1.03, m);
}

float hash2(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

// Coarse ↔ fine: around the pointer the matrix resolves into half-size dots (a focus
// you can move across the scene), crossfading smoothly at the edge of the focus.
vec3 plain(vec2 p, float cell) {
  vec3 c = fetchCell(p, cell);
  vec3 coarse = dotShade(p, cell, c, 0.0, 0.0);
#ifdef LITE
  return coarse;
#endif
  if (cell > uCell * 1.01 || uFocus < 0.01) return coarse;
  vec2 dp = p - uLight;
  float k = uFocus * smoothstep(1.0, 0.45, length(dp) / 170.0);
  if (k < 0.01) return coarse;
  vec3 fine = dotShade(p, cell * 0.5, fetchFine(p), 0.08, 0.0);
  return mix(coarse, fine, k);
}

vec3 asciiWave(vec2 p, vec3 col, out float alpha); // defined after main

vec2 lensNormal(int i, vec2 p) {
  vec2 e = vec2(0.75, 0.0);
  return normalize(vec2(sdLens(i, p + e.xy) - sdLens(i, p - e.xy), sdLens(i, p + e.yx) - sdLens(i, p - e.yx)) + 1e-5);
}

vec3 glass(int i, vec2 p, float d, float cell) {
  vec4 a = uLensA[i];
  vec4 b = uLensB[i];
  vec4 c = uLensC[i];
  vec2 n = lensNormal(i, p);
  float edge = -d;
  float bevelW = clamp(min(a.z, a.w) * 0.5, 6.0, 20.0);
  float bev = 1.0 - smoothstep(0.0, bevelW, edge);
  float strength = b.z * (1.0 + 0.3 * c.x);
  // Refraction is evaluated per dot, not per pixel: each half-size dot takes its
  // colour from a bent sample point, but stays round on screen (no smeared rings).
  float fine = cell * 0.5;
  vec2 cc = (floor(p / fine) + 0.5) * fine;
  vec2 nc = lensNormal(i, cc);
  float bc = 1.0 - smoothstep(0.0, bevelW, -sdLens(i, cc));
  vec2 bend = -nc * bc * bc * bevelW * 0.9 * strength;
  vec2 base = a.xy + (cc - a.xy) * (1.0 - 0.07 * strength);
  vec3 col;
  col.g = fetchFine(base + bend).g;
  col.r = fetchFine(base + bend * 1.1).r;
  col.b = fetchFine(base + bend * 0.9).b;
  float l = dot(col, LUMA);
  col = mix(vec3(l), col, 1.12);                  // glass slightly saturates
  // frosted: gaps catch light and the dots melt toward a continuous image, so the view
  // through the glass resolves (on dpr-1 screens 4px dots can't read as dots anyway)
  vec3 shade = mix(dotShade(p, fine, col, 0.35, 0.3), col * 0.9, 0.42);
  shade = mix(shade, shade * vec3(0.55, 0.6, 0.58), b.w); // tint for legibility
  // light: rim highlight facing the light, softer bevel shading opposite
  vec2 toLight = normalize(mix(vec2(-0.35, -1.0), (uLight - a.xy) / max(length(uLight - a.xy), 1.0), 0.45 * c.x));
  float facing = max(0.0, dot(n, toLight));
  float rim = 1.0 - smoothstep(0.0, 1.4, edge);
  shade += vec3(0.95, 1.0, 0.95) * rim * (0.07 + 0.42 * facing) * (0.75 + 0.35 * c.x);
  float inner = (1.0 - smoothstep(1.4, bevelW * 0.9, edge)) * bev;
  shade += vec3(0.8, 0.95, 0.9) * inner * facing * 0.06;
  shade *= 1.0 - 0.16 * bev * max(0.0, dot(n, -toLight));
  // broad soft sheen in the upper part
  float sheen = smoothstep(0.15, -0.9, (p.y - a.y) / a.w) * (1.0 - bev);
  shade += vec3(1.0) * sheen * (0.018 + 0.02 * c.x);
  return shade;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uView.y * uDpr - gl_FragCoord.y) / uDpr;

  // resolve-in: coarse steps that sharpen to the real grid
  float k = uIntro;
  float mul = k < 0.25 ? 8.0 : k < 0.45 ? 5.0 : k < 0.62 ? 3.0 : k < 0.78 ? 2.0 : 1.0;
  float cell = uCell * mul;

  vec3 col;
#ifdef LITE
  // software rendering: the dots alone (no glass lenses, no fine focus), the same look
  col = plain(p, cell);
#else
  float dmin = 1e6;
  int li = -1;
  for (int i = 0; i < 5; i++) {
    if (i >= uLensCount) break;
    if (uLensC[i].y < 0.005) continue;
    float d = sdLens(i, p);
    if (d < dmin) { dmin = d; li = i; }
  }

  if (li < 0 || dmin > 1.0) {
    col = plain(p, cell);
    if (li >= 0) {
      float sh = uLensC[li].z * uLensC[li].y;
      col *= 1.0 - 0.28 * sh * pow(1.0 - clamp(dmin / 26.0, 0.0, 1.0), 2.0);
    }
  } else {
    vec3 g = glass(li, p, dmin, cell);
    float op = uLensC[li].y;
    vec3 outside = plain(p, cell);
    float cover = clamp(0.5 - dmin, 0.0, 1.0) * op;
    col = mix(outside, g, cover);
  }
#endif

  // the faintest vignette, only at the far corners
  vec2 v = (p / uView - 0.5) * vec2(1.0, 1.15);
  col *= 1.0 - 0.06 * smoothstep(0.45, 0.95, length(v));
  // intro: the light comes up from a warm dusk rather than fading in from black
  float expo = smoothstep(0.0, 0.85, k);
  col = mix(col * vec3(0.55, 0.38, 0.42) * 0.5, col, expo);
  col *= smoothstep(0.0, 0.12, k);

  float alpha = 1.0;
  if (uWave > 0.0005) col = asciiWave(p, col, alpha);
  o = vec4(col * alpha, alpha); // premultiplied: where the wave dissolves, the page shows through
}

// ---------------------------------------------------------------------------------
// The ASCII wave. Scroll progress P drives five overlapping movements:
//   awake  0.00–0.17  the sea turns from dots into characters, shore first; it gets choppy
//   rise   0.13–0.50  a wall of water lifts from the horizon toward and over the viewer
//   under  0.47–0.56  the crest passes overhead; you are carried through the water
//   (held) 0.56–0.80  inside the wave while the next section slides in beneath
//   diss   0.80–0.99  the characters thin out and wash away left to right, revealing it
// Characters are chosen per cell from ramps sorted by ink coverage, by the brightness of
// the water there, so density follows depth and light. Colour comes from the scene
// (colour-preserving) and blends into the wave's own backlit palette as it rises.
float vn(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash2(i), hash2(i + vec2(1, 0)), f.x), mix(hash2(i + vec2(0, 1)), hash2(i + vec2(1, 1)), f.x), f.y);
}
float glyphInk(float idx, vec2 f) {
  vec2 uv = vec2((idx + clamp(f.x, 0.06, 0.94)) / uGlyphN, clamp(f.y, 0.06, 0.94));
  return texture(uGlyphs, uv).r;
}
float pick(float start, float count, float b) {
  return start + min(floor(clamp(b, 0.0, 1.0) * count), count - 1.0);
}

// crest height (screen y) at screen x: rises from the horizon over the viewer. One broad
// peak right of centre peels away to the left; three scales of travelling noise make the
// silhouette irregular, as water is, rather than a drawn curve
float crestY(float x, float rise, float under, float t) {
  float yc = mix(uHorizon + 0.004, -0.18, rise);
  float shape = smoothstep(0.02, 0.25, rise) * (1.0 - 0.5 * rise);
  float dx = x - 0.6;
  yc += shape * (dx < 0.0 ? 0.32 * pow(-dx * 1.4, 1.5) : 0.18 * pow(dx * 1.6, 2.0));
  float irr = (vn(vec2(x * 5.0 - t * 0.9, 1.3)) - 0.5) * 0.07
            + (vn(vec2(x * 14.0 + t * 1.7, 4.1)) - 0.5) * 0.03
            + (vn(vec2(x * 32.0 - t * 3.0, 7.7)) - 0.5) * 0.012;
  return yc + irr * (0.35 + rise) * (1.0 - under);
}

// how far the breaking lip has fallen down the face at x (screen fraction): the break
// starts at the peak and runs outward along the crest
float lipFall(float x, float brk, float t) {
  float bx = clamp(brk * 1.9 - abs(x - 0.6) * 1.35, 0.0, 1.0);
  return bx * (0.16 + 0.12 * vn(vec2(x * 6.0 - t * 1.2, 2.7)));
}

// the wave's own light: foam white at the lip, backlit turquoise, clear blue lower down
vec3 facePalette(float depth) {
  vec3 c = mix(vec3(0.88, 0.99, 0.97), vec3(0.44, 0.87, 0.9), smoothstep(0.0, 0.16, depth));
  c = mix(c, vec3(0.22, 0.6, 0.8), smoothstep(0.16, 0.62, depth));
  return mix(c, vec3(0.18, 0.42, 0.7), smoothstep(0.62, 1.0, depth));
}

vec3 asciiWave(vec2 p, vec3 col, out float alpha) {
  float P = uWave;
  float t = uTime * 1.6; // the wave's own clock runs faster than the calm scene's
  float awake = smoothstep(0.0, 0.1, P);
  float rise = smoothstep(0.06, 0.34, P);
  rise = rise * rise * (3.0 - 2.0 * rise);
  float brk = smoothstep(0.22, 0.42, P);
  float under = smoothstep(0.4, 0.48, P);
  float diss = smoothstep(0.75, 0.97, P);
  float span = 0.08 + 0.75 * rise;
  float energy = smoothstep(0.04, 0.3, P) * (1.0 - 0.7 * diss);

  // ---- per pixel: the surface (smooth silhouette, smooth light, no tiles) ----
  vec2 px = p / uView;
  float ycP = crestY(px.x, rise, under, t);
  float dP = px.y - ycP;
  float lipP = lipFall(px.x, brk, t);
  ivec2 idp = clamp(ivec2(floor(p / uCell)), ivec2(0), uGrid - 1);
  vec4 sP = texelFetch(uCoarse, ivec2(idp.x, uGrid.y - 1 - idp.y), 0);
  float bodyP = max(smoothstep(-0.0015, 0.0015, dP) * max(step(0.25, sP.a), smoothstep(0.02, 0.1, rise)), under);
  vec3 faceP = facePalette(clamp((dP - lipP) / span, 0.0, 1.0));
  faceP += vec3(1.0, 0.74, 0.64) * exp(-max(dP, 0.0) * 16.0) * 0.32 * rise * (1.0 - brk);
  // the breaking lip: bright, aerated water folding over; under it the shadow of the barrel
  float inLip = smoothstep(-0.004, 0.012, dP) * (1.0 - smoothstep(lipP - 0.035, lipP, dP)) * smoothstep(0.0, 0.02, lipP);
  float tube = smoothstep(lipP - 0.02, lipP + 0.015, dP) * (1.0 - smoothstep(lipP + 0.02, lipP + 0.1, dP)) * smoothstep(0.0, 0.02, lipP);
  faceP *= 1.0 - tube * 0.38 * (1.0 - under);
  vec3 innerP = mix(vec3(0.62, 0.92, 0.94), vec3(0.2, 0.44, 0.7), smoothstep(-0.15, 1.05, px.y));
  vec3 waterP = mix(col * 0.82, faceP * 0.64, smoothstep(0.03, 0.3, rise));
  waterP = mix(waterP, innerP * 0.6, under);
  float thin = smoothstep(0.0, 0.05, dP) * (1.0 - under) + under;
  waterP = mix(col, waterP, mix(1.0, thin, smoothstep(0.05, 0.2, rise) * (1.0 - brk)));
  // the lip: aerated foam folding over the face, lit directly (not dimmed like the water)
  float foamN = vn(px * vec2(40.0, 18.0) + vec2(0.0, t * 2.5));
  waterP = mix(waterP, vec3(0.86, 0.97, 0.98) * (0.82 + 0.18 * foamN), inLip * 0.9 * (1.0 - under));

  // ---- per cell: characters riding the water ----
  // cells grow as the wave comes at the viewer (perspective, not a zoom)
  float cw = uAscii * mix(1.0, 2.6, smoothstep(0.06, 0.5, P));
  vec2 csz = vec2(cw, cw * 1.5);
  vec2 anchor = vec2(uView.x * 0.56, uView.y * 1.08);
  // the grid itself flows: turbulence, water drawn up the face, the lip tumbling down,
  // and inside the wave everything rushing sideways. Characters glide, they do not blink.
  vec2 tw = vec2(vn(px * vec2(3.0, 5.0) + vec2(t * 0.6, -t * 0.9)), vn(px * vec2(4.0, 3.0) + vec2(-t * 0.5, t * 0.7) + 5.0)) - 0.5;
  vec2 drift = vec2(t * cw * (0.4 + 16.0 * under), -t * cw * 2.2 * rise * (1.0 - under));
  vec2 pw = p + tw * cw * 2.2 * energy + drift * energy;
  vec2 q = (pw - anchor) / csz;
  vec2 cid = floor(q);
  vec2 f = fract(q);
  vec2 cc = (cid + 0.5) * csz + anchor - (pw - p);
  vec2 c = clamp(cc / uView, vec2(-0.2), vec2(1.2));
  float yc = crestY(c.x, rise, under, t);
  float dBelow = c.y - yc;
  float lipC = lipFall(c.x, brk, t);

  ivec2 sid = clamp(ivec2(floor(clamp(cc, vec2(0.0), uView - 1.0) / uCell)), ivec2(0), uGrid - 1);
  vec4 s4 = texelFetch(uCoarse, ivec2(sid.x, uGrid.y - 1 - sid.y), 0);
  float bodyC = max(step(0.0, dBelow) * max(step(0.25, s4.a), smoothstep(0.02, 0.1, rise)), under);
  float fromHz = clamp((c.y - uHorizon) / max(1.0 - uHorizon, 0.1), 0.0, 1.0);
  float front = awake * 1.35 - (1.0 - fromHz) * 0.8 - hash2(cid) * 0.3;
  float conv = max(smoothstep(0.0, 0.1, front), smoothstep(0.03, 0.15, rise));

  vec3 face = facePalette(clamp((dBelow - lipC) / span, 0.0, 1.0));
  vec3 inner = mix(vec3(0.62, 0.92, 0.94), vec3(0.2, 0.44, 0.7), smoothstep(-0.15, 1.05, c.y));
  vec3 wc = mix(s4.rgb, face, smoothstep(0.03, 0.3, rise));
  float lipCell = step(0.0, dBelow) * step(dBelow, lipC) * step(0.001, lipC);
  wc = mix(wc, vec3(0.92, 1.0, 0.99), lipCell * 0.8);
  wc = mix(wc, inner, under);

  // brightness: depth and light, turbulence, the bright crest, shafts of light inside
  vec2 fp = vec2(c.x * 6.0 + t * 0.4 * (1.0 + 3.0 * under), (c.y - yc) * 8.0 - t * 0.9 * rise * (1.0 - under));
  float n = vn(fp) * 0.6 + vn(fp * 2.3 + 3.1) * 0.4;
  float shaft = pow(0.5 + 0.5 * sin(c.x * 9.0 - c.y * 3.0 + t * 0.5), 6.0) * under * (1.0 - c.y);
  float b = clamp(dot(wc, LUMA) * 1.05 + (n - 0.5) * 0.75 + exp(-max(dBelow, 0.0) * 30.0) * 0.4 * rise * (1.0 - under) + shaft * 0.5, 0.0, 1.0);

  float h = hash2(cid + 7.0);
  float gi = pick(uRampA.x, uRampA.y, b);
  if (h < under * 0.7) gi = pick(uRampA.z, uRampA.w, b);
  float crest = (1.0 - smoothstep(0.0, 0.03, dBelow)) * step(0.0, dBelow) * smoothstep(0.08, 0.3, rise) * (1.0 - under);
  if (h < max(crest, lipCell * 0.8)) gi = pick(uRampB.x, uRampB.y, 0.35 + 0.65 * n);
  float thr = c.x * 0.55 + h * 0.4 + (1.0 - c.y) * 0.05;
  float leaving = smoothstep(thr - 0.18, thr, diss * 1.2);
  gi = mix(gi, uRampA.x, step(0.5, leaving));

  float ink = glyphInk(gi, f) * bodyC * conv;
  vec3 chars = mix(wc * 1.12, vec3(1.0, 0.99, 0.97), 0.2 + 0.45 * b);

  // spray: foam characters thrown up off the crest, rising and thinning; denser as it breaks
  float above = yc - c.y;
  float lip = 0.03 + 0.16 * rise + 0.08 * brk;
  float spray = 0.0;
  if (above > 0.0 && above < lip && rise > 0.05 && under < 0.99) {
    vec2 sid2 = cid + vec2(0.0, floor(t * 8.0));
    if (hash2(sid2) < (1.0 - above / lip) * (0.45 * rise + 0.35 * brk)) spray = glyphInk(pick(uRampB.x, uRampB.y, hash2(sid2 + 3.0)), f);
  }

  float m = bodyP * max(conv, smoothstep(0.03, 0.15, rise));
  vec3 outc = mix(col * (1.0 - 0.14 * rise), waterP, m);
  outc = mix(outc, chars, ink);
  outc = mix(outc, vec3(1.0, 0.97, 0.95), spray * 0.85 * (1.0 - bodyP));

  // the dissolve: cells wash away, left to right, revealing the page beneath
  alpha = 1.0 - smoothstep(thr - 0.07, thr + 0.02, diss * 1.2 - 0.1);
  return outc;
}`,f=e.replace("#version 300 es\n","#version 300 es\n#define LITE\n"),g=2*Math.PI;function h(a){let b=43758.5453*Math.sin(127.1*a);return b-Math.floor(b)}class i{waterAt;t;wind;gust;gustT;nextGust;swing;swingV;omega;leaf;constructor(a){this.waterAt=a,this.t=12,this.wind=.3,this.gust=0,this.gustT=0,this.nextGust=6,this.swing=.03,this.swingV=0,this.omega=g/3.6,this.leaf={x:0,y:0,alpha:0,phase:"wait",timer:4,vy:0,seed:1}}step(a){var b;let c,d,e;this.t+=a;let f=this.t;this.nextGust-=a,this.nextGust<=0&&(this.gustT=0,this.gust=.35+.45*h(f),this.nextGust=9+10*h(f+3)),this.gustT+=a;let g=this.gust*Math.exp(-((this.gustT-1.4)**2)/1.1);this.wind=.18+.22*(c=Math.floor(b=.09*f),e=(d=b-c)*d*(3-2*d),h(c)*(1-e)+h(c+1)*e)+g;let i=(.05+.18*this.wind)*Math.cos(this.omega*f)*.04,j=-this.omega*this.omega*Math.sin(this.swing)-.12*this.swingV+i;this.swingV+=j*a,this.swing+=this.swingV*a,Math.abs(this.swing)>.16&&(this.swing=.16*Math.sign(this.swing),this.swingV*=-.3),this.stepLeaf(a)}push(a){this.swingV+=.35*Math.max(-1,Math.min(1,a/1400))}stepLeaf(a){let b=this.leaf;switch(b.timer-=a,b.phase){case"wait":b.timer<=0&&(b.seed=h(7.3*this.t),b.x=.18+.62*b.seed,b.y=.16+.1*h(91*b.seed),b.vy=.016+.008*h(13*b.seed),b.alpha=0,b.phase="fall");break;case"fall":b.alpha=Math.min(1,b.alpha+1.5*a),b.y+=b.vy*a,b.x+=(.022*Math.sin(2.1*this.t+20*b.seed)+(this.wind-.3)*.03)*a,b.y>.6&&this.waterAt(b.x,b.y)>.5?(b.phase="float",b.timer=7):b.y>.8&&(b.phase="fade");break;case"float":b.x+=.004*a,b.y+=6e-4*Math.sin(1.2*this.t)*a,b.timer<=0&&(b.phase="fade");break;case"fade":b.alpha=Math.max(0,b.alpha-.5*a),b.alpha<=0&&(b.phase="wait",b.timer=8+10*h(this.t))}}}var j=a.i(90107),k=a.i(27911);let l=[".","·",":","-","~","=","+","≈","*","x","%","#"],m=["·","-","–","—","=","≡"],n=[".","·","°","o","*"],o={pill:0,ellipse:1,squircle:2},p=(a,b=0,c=1)=>Math.min(c,Math.max(b,a)),q=(a,b,c)=>a+(b-a)*c,r=a=>a<.5?4*a*a*a:1-Math.pow(-2*a+2,3)/2;function s(a){return new Promise((b,c)=>{let d=new Image;d.decoding="async",d.onload=()=>b(d),d.onerror=()=>c(Error(`failed to load ${a}`)),d.src=a})}a.s(["SceneRenderer",0,class{canvas;assets;def;soft;softOut;gl;vao;buf;progs;u;tex;sceneT;fineT;ripT;hero;atlas;glyphTex;cleared;rippleOn;w;h;dpr;maxDpr;cell;cellBump;gridW;gridH;sim;last;ripAcc;frameEMA;slowFor;warm;lastPush;parallax;presence;lastSig;lastRender;waveT;alive;lensA;lensB;lensC;drops;out2d;grid2d;gridPx;gridImg;dotTile;softShown;constructor(a,b,c,d=!1,e=null){this.canvas=a,this.assets=b,this.def=c,this.soft=d,this.softOut=e,this.sceneT=null,this.fineT=null,this.ripT=[],this.hero={cx:.5,cy:.5,z:1},this.atlas=null,this.glyphTex=null,this.cleared=!1,this.rippleOn=!1,this.w=1,this.h=1,this.dpr=1,this.maxDpr=1.5,this.cell=7,this.cellBump=0,this.gridW=1,this.gridH=1,this.last=0,this.ripAcc=0,this.frameEMA=16.7,this.slowFor=0,this.warm=0,this.lastPush=0,this.parallax={x:0,y:0},this.presence=0,this.lastSig="",this.lastRender=0,this.waveT=0,this.alive=!0,this.lensA=new Float32Array(20),this.lensB=new Float32Array(20),this.lensC=new Float32Array(20),this.drops=new Float32Array(24),this.out2d=null,this.grid2d=null,this.gridPx=null,this.gridImg=null,this.dotTile=null,this.softShown="",d&&(this.maxDpr=1),d&&e&&(this.out2d=e.getContext("2d")),this.sim=new i((a,b)=>this.waterAt(a,b));let f=a.getContext("webgl2",{alpha:!0,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0,powerPreference:"high-performance"});if(!f)throw Error("webgl2 unavailable");this.gl=f,this.init()}init(){let a,g,h,i,j,k,o,p,q,r,s=this.gl,t=(a,b)=>{let c=s.createShader(a);if(s.shaderSource(c,b),s.compileShader(c),!s.getShaderParameter(c,s.COMPILE_STATUS)){let a=s.getShaderInfoLog(c);throw s.deleteShader(c),Error(`shader compile failed: ${a}`)}return c},u=a=>{let c=s.createProgram(),d=t(s.VERTEX_SHADER,b),e=t(s.FRAGMENT_SHADER,a);if(s.attachShader(c,d),s.attachShader(c,e),s.bindAttribLocation(c,0,"aPos"),s.linkProgram(c),s.deleteShader(d),s.deleteShader(e),!s.getProgramParameter(c,s.LINK_STATUS))throw Error(`link failed: ${s.getProgramInfoLog(c)}`);return c},v=a=>{let b={},c=s.getProgramParameter(a,s.ACTIVE_UNIFORMS);for(let d=0;d<c;d++){let c=s.getActiveUniform(a,d);b[c.name.replace(/\[0\]$/,"")]=s.getUniformLocation(a,c.name)}return b};this.progs={ripple:u(c),scene:u(d),dots:u(this.soft?f:e)},this.u={ripple:v(this.progs.ripple),scene:v(this.progs.scene),dots:v(this.progs.dots)},this.vao=s.createVertexArray(),this.buf=s.createBuffer(),s.bindVertexArray(this.vao),s.bindBuffer(s.ARRAY_BUFFER,this.buf),s.bufferData(s.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),s.STATIC_DRAW),s.enableVertexAttribArray(0),s.vertexAttribPointer(0,2,s.FLOAT,!1,0,0),s.bindVertexArray(null);let w=a=>{let b=s.createTexture();return s.bindTexture(s.TEXTURE_2D,b),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,a),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.MIRRORED_REPEAT),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),b};this.tex={base:w(this.assets.base),full:w(this.assets.full),regions:w(this.assets.regions)},this.atlas??=(a=[...l,...m,...n],(g=document.createElement("canvas")).width=48*a.length,g.height=72,(h=g.getContext("2d",{willReadFrequently:!0})).fillStyle="#000",h.fillRect(0,0,g.width,g.height),h.fillStyle="#fff",h.textAlign="center",h.textBaseline="middle",h.font='500 45px ui-monospace, "Cascadia Mono", Consolas, "SF Mono", Menlo, monospace',(i=document.createElement("canvas")).width=48,i.height=72,(j=i.getContext("2d",{willReadFrequently:!0})).font=h.font,j.textAlign="center",j.textBaseline="middle",k=0,p=(o=a=>{let b=k;for(let b of a.map(a=>[a,(a=>{j.fillStyle="#000",j.fillRect(0,0,48,72),j.fillStyle="#fff",j.fillText(a,24,36);let b=j.getImageData(0,0,48,72).data,c=0;for(let a=0;a<b.length;a+=4)c+=b[a];return c})(a)]).sort((a,b)=>a[1]-b[1]).map(a=>a[0]))h.fillText(b,48*k+24,36),k++;return[b,a.length]})(l),q=o(m),r=o(n),{canvas:g,count:k,water:p,streak:q,foam:r}),this.glyphTex=s.createTexture(),s.bindTexture(s.TEXTURE_2D,this.glyphTex),s.texImage2D(s.TEXTURE_2D,0,s.RGBA,s.RGBA,s.UNSIGNED_BYTE,this.atlas.canvas),s.generateMipmap(s.TEXTURE_2D),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR_MIPMAP_LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MAG_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),this.rippleOn=!this.soft&&!!s.getExtension("EXT_color_buffer_float"),this.sceneT=null,this.fineT=null,this.ripT=[],this.lastSig="",this.resize(!0)}target(a,b,c,d){let e=this.gl,f=e.createTexture();e.bindTexture(e.TEXTURE_2D,f),c?e.texImage2D(e.TEXTURE_2D,0,e.RGBA16F,a,b,0,e.RGBA,e.HALF_FLOAT,null):e.texImage2D(e.TEXTURE_2D,0,e.RGBA8,a,b,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,d),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,d),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE);let g=e.createFramebuffer();return e.bindFramebuffer(e.FRAMEBUFFER,g),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,f,0),e.clearColor(0,0,0,1),e.clear(e.COLOR_BUFFER_BIT),e.bindFramebuffer(e.FRAMEBUFFER,null),{tex:f,fbo:g,w:a,h:b}}drop(a){a&&(this.gl.deleteFramebuffer(a.fbo),this.gl.deleteTexture(a.tex))}resize(a=!1){let b=Math.max(1,this.canvas.clientWidth),c=Math.max(1,this.canvas.clientHeight),d=this.cellBump>=1?1:this.maxDpr,e=Math.min(window.devicePixelRatio||1,d)*(this.cellBump>=2?.75:1),f=(0,k.m)(this.def,b,c,1),g=f.cell;(a||b!==this.w||c!==this.h||e!==this.dpr||g!==this.cell)&&(this.w=b,this.h=c,this.dpr=e,this.cell=g,this.hero={cx:f.cx,cy:f.cy,z:f.z},this.canvas.width=Math.round(b*e),this.canvas.height=Math.round(c*e),this.gridW=Math.ceil(b/g),this.gridH=Math.ceil(c/g),this.drop(this.sceneT),this.drop(this.fineT),this.sceneT=this.target(this.gridW,this.gridH,!1,this.gl.NEAREST),this.fineT=this.target(2*this.gridW,2*this.gridH,!1,this.gl.NEAREST),this.ripT.forEach(a=>this.drop(a)),this.ripT=this.rippleOn?[this.target(this.gridW,this.gridH,!0,this.gl.LINEAR),this.target(this.gridW,this.gridH,!0,this.gl.LINEAR)]:[],j.e.stats.cell=g,document.documentElement.style.setProperty("--cell",`${(g/1).toFixed(3)}px`),j.e.stats.dpr=e,this.lastSig="",this.publishAnchors())}waterAt(a,b){let{cols:c,rows:d}=this.def,e=Math.floor(p(a<0?-a:a>1?2-a:a)*(c-1)),f=Math.floor(p(b)*(d-1));return this.assets.regionData[(f*c+e)*4]/255}horizonY(a){return 1!==this.def.kind?.62:this.toScreen(.5,.545,a)[1]/this.h}heroCam(){return this.hero}publishAnchors(){let[a,b]=this.toScreen(this.def.cta[0],this.def.cta[1],this.hero);j.e.anchors.cta={x:a,y:b,ok:!0},window.dispatchEvent(new Event("scene:layout"))}swingPoint(a){let{cols:b,rows:c,cta:d,pivot:e}=this.def,[f,g]=d;if(e){let a=this.sim.swing,h=Math.cos(a),i=Math.sin(a),j=(d[0]-e[0])*b,k=(d[1]-e[1])*c;f=e[0]+(h*j+i*k)/b,g=e[1]+(-i*j+h*k)/c}let h=.25+2*Math.abs(this.toScreen(f,g,a)[1]/this.h-.5);return this.toScreen(f-.01*this.parallax.x*h,g-.006*this.parallax.y*h,a)}camera(){let{cx:a,cy:b,z:c}=this.heroCam(),d=j.e.dive*(1-j.e.rise),e=r(p(d/.62));return c=q(c,.6*c,e),a=q(a,.46,e),b=q(b,.62,e),{cx:a,cy:b,z:c,wl:d<.38?2:q(1.08,-.14,r(p((d-.38)/.5))),under:p((d-.55)/.35),depth:d}}toSceneUV(a,b,c){return(0,k.J)(this.def,a,b,c,this.w,this.h)}toScreen(a,b,c){return(0,k.S)(this.def,a,b,c,this.w,this.h)}collectLenses(){let a=0,b=(b,c,d,e,f,g,h,i,j,k,l)=>{a>=5||b+d<-30||b-d>this.w+30||c+e<-30||c-e>this.h+30||(this.lensA.set([b,c,d,e],4*a),this.lensB.set([f,g,h,i],4*a),this.lensC.set([j,k,l,0],4*a),a++)};j.e.lenses.forEach(a=>{let c=a.el.closest("[data-intro]"),d=c?""===c.style.opacity?0:parseFloat(c.style.opacity):1,e=a.opacity*d;if(!a.el.isConnected||e<=.003)return;let f=a.el.getBoundingClientRect();if(f.width<2||f.height<2)return;let g=f.width/2,h=f.height/2,i="squircle"===a.shape?.36*f.height:Math.min(g,h);b(f.left+g,f.top+h,g,h,i,o[a.shape],a.strength,a.tint,a.hover,e,1)});let c=j.e.cursorLens,d=j.e.pointer;return c.visible>.003&&d.active&&b(d.x,d.y,c.radius,c.radius,c.radius,1,.3,0,0,c.visible,.3),a}frame(a){if(!this.alive||this.gl.isContextLost())return;let b=this.gl,c=this.last?(a-this.last)/1e3:1/60;this.last=a;let d=Math.min(c,j.e.lowPower?.15:.05),e=j.e.paused,f=Math.min(c,.05);if(j.e.wave>0&&j.e.wave<.999&&(this.waveT+=f),j.e.wave>=.999){this.out2d&&this.showSoft("gl"),this.cleared||(b.bindFramebuffer(b.FRAMEBUFFER,null),b.viewport(0,0,this.canvas.width,this.canvas.height),b.clearColor(0,0,0,0),b.clear(b.COLOR_BUFFER_BIT),this.cleared=!0);return}this.cleared&&(this.cleared=!1,this.lastSig=""),!(c<.5)||e||j.e.lowPower||this.soft||(this.frameEMA+=(1e3*c-this.frameEMA)*.1,this.warm+=c,this.warm>1.2&&this.frameEMA>21?(this.slowFor+=c,this.slowFor>.8&&(this.slowFor=0,this.warm=0,this.frameEMA>90||this.cellBump>=2?(j.e.lowPower=!0,console.info("[scene] low-power mode: animation continues at a capped frame rate")):(this.cellBump++,this.resize(!0)))):this.slowFor=0),j.e.stats.fps=Math.round(1e3/this.frameEMA),this.resize();let g=this.camera(),h=j.e.pointer;e||this.sim.step(d);let i=this.sim.t,k=h.active&&a-h.lastMove<120;this.presence+=(!!k-this.presence)*(1-Math.exp(-d/(k?.25:1.6)));let l=h.active&&h.fine?h.x/this.w*2-1:e?0:.35*Math.sin(.13*i),m=h.active&&h.fine?h.y/this.h*2-1:e?0:.2*Math.cos(.11*i),n=1-Math.exp(-d/.6);this.parallax.x+=(l-this.parallax.x)*n,this.parallax.y+=(m-this.parallax.y)*n;let[o,p]=this.toSceneUV(h.x,h.y,g),q=this.def.seat;if(q&&!e&&h.active&&g.depth<.2&&a-this.lastPush>350){let[b,c]=this.toScreen(q[0],q[1],g);90>Math.hypot(h.x-b,h.y-c)&&Math.abs(h.vx)>250&&(this.sim.push(h.vx),this.lastPush=a)}if(j.e.onSwing&&g.depth<.01){let[a,b]=this.swingPoint(g);j.e.anchors.cta={x:a,y:b,ok:!0},j.e.onSwing(a,b)}let r=this.collectLenses();if(this.rippleOn&&!e){this.drops.fill(0);let a=0,c=Math.hypot(h.vx,h.vy),e=this.waterAt(o,p)>.4&&g.wl>1;for(k&&c>60&&(e||g.under>.5)&&(this.drops.set([h.x/this.cell,this.gridH-h.y/this.cell,1.5,.55*Math.min(c/1600,1)],4*a),a++);j.e.stones.length&&a<6;){let b=j.e.stones.shift();this.drops.set([b.x/this.cell,this.gridH-b.y/this.cell,2.4,1.6*b.strength],4*a),a++}this.ripAcc=Math.min(this.ripAcc+d,.05);let f=!0;for(;this.ripAcc>=1/60;){this.ripAcc-=1/60,b.bindFramebuffer(b.FRAMEBUFFER,this.ripT[1].fbo),b.viewport(0,0,this.gridW,this.gridH),b.useProgram(this.progs.ripple);let a=this.u.ripple;b.activeTexture(b.TEXTURE0),b.bindTexture(b.TEXTURE_2D,this.ripT[0].tex),b.uniform1i(a.uPrev,0),b.uniform2f(a.uTexel,1/this.gridW,1/this.gridH),b.uniform4fv(a.uDrops,f?this.drops:new Float32Array(24)),b.uniform1f(a.uDamp,.975),b.bindVertexArray(this.vao),b.drawArrays(b.TRIANGLES,0,3),this.ripT.reverse(),f=!1}}else j.e.stones.length=0;if(j.e.lowPower&&a-this.lastRender<48||this.soft&&a-this.lastRender<32)return;let s=j.e.wave>0&&j.e.wave<.999;if(e&&!s){let a=[this.w,this.h,this.dpr,g.cx,g.cy,g.z,g.wl,j.e.rise,j.e.abyss,j.e.intro,j.e.wave,r,...this.lensA.subarray(0,4*r),...this.lensC.subarray(0,4*r)].map(a=>a.toFixed(2)).join(",");if(a===this.lastSig)return;this.lastSig=a}this.lastRender=a;let t=[this.gridW*this.cell,this.gridH*this.cell];b.useProgram(this.progs.scene);let u=this.u.scene,v=(a,c,d)=>{b.activeTexture(b.TEXTURE0+a),b.bindTexture(b.TEXTURE_2D,c),b.uniform1i(d,a)};v(0,this.tex.base,u.uBase),v(1,this.tex.full,u.uFull),v(2,this.tex.regions,u.uRegions),this.rippleOn&&v(3,this.ripT[0].tex,u.uRipple),b.uniform2f(u.uView,this.w,this.h),b.uniform2f(u.uSpan,t[0],t[1]),b.uniform2f(u.uScene,this.def.cols,this.def.rows),b.uniform1f(u.uKind,this.def.kind),b.uniform1f(u.uWave,j.e.wave),b.uniform4f(u.uCam,g.cx,g.cy,g.z,0),b.uniform2f(u.uParallax,this.parallax.x,this.parallax.y),b.uniform1f(u.uTime,i),b.uniform1f(u.uWind,this.sim.wind);let w=this.def.pivot;b.uniform1f(u.uSwing,w?this.sim.swing:0),b.uniform2f(u.uPivot,w?w[0]:0,w?w[1]:0),b.uniform2f(u.uPointerUV,o,p),b.uniform1f(u.uPresence,h.fine?this.presence:0);let x=this.sim.leaf;if(b.uniform3f(u.uLeaf,x.x,x.y,e||0!==this.def.kind?0:x.alpha),b.uniform1f(u.uWaterline,g.wl),b.uniform1f(u.uUnder,g.under),b.uniform1f(u.uAbyss,j.e.abyss),b.uniform1f(u.uDusk,j.e.rise),b.uniform1f(u.uRippleOn,this.rippleOn&&!e?1:0),b.uniform2f(u.uRipTexel,1/this.gridW,1/this.gridH),b.bindVertexArray(this.vao),b.bindFramebuffer(b.FRAMEBUFFER,this.sceneT.fbo),b.viewport(0,0,this.sceneT.w,this.sceneT.h),b.uniform1f(u.uCellPx,this.cell),b.drawArrays(b.TRIANGLES,0,3),this.soft||(b.bindFramebuffer(b.FRAMEBUFFER,this.fineT.fbo),b.viewport(0,0,this.fineT.w,this.fineT.h),b.uniform1f(u.uCellPx,this.cell/2),b.drawArrays(b.TRIANGLES,0,3)),this.out2d){let a=j.e.wave>5e-4,c=a?.6:1,d=Math.round(this.w*c),e=Math.round(this.h*c);if((this.canvas.width!==d||this.canvas.height!==e)&&(this.canvas.width=d,this.canvas.height=e),!a){this.composeDots2D(),this.showSoft("2d"),b.bindVertexArray(null);return}this.showSoft("gl")}b.bindFramebuffer(b.FRAMEBUFFER,null),b.viewport(0,0,this.canvas.width,this.canvas.height),b.useProgram(this.progs.dots);let y=this.u.dots;v(0,this.sceneT.tex,y.uCoarse),v(1,this.fineT.tex,y.uFine),b.uniform2i(y.uGrid,this.gridW,this.gridH),b.uniform2f(y.uView,this.w,this.h),b.uniform1f(y.uDpr,this.canvas.width/this.w),b.uniform1f(y.uCell,this.cell),b.uniform1f(y.uIntro,j.e.intro),b.uniform2f(y.uLight,h.active?h.x:.3*this.w,h.active?h.y:-200),b.uniform1i(y.uLensCount,r),b.uniform4fv(y.uLensA,this.lensA),b.uniform4fv(y.uLensB,this.lensB),b.uniform4fv(y.uLensC,this.lensC),b.uniform1f(y.uFocus,h.fine?this.presence:0);let z=this.atlas;b.activeTexture(b.TEXTURE2),b.bindTexture(b.TEXTURE_2D,this.glyphTex),b.uniform1i(y.uGlyphs,2),b.uniform1f(y.uGlyphN,z.count),b.uniform4f(y.uRampA,z.water[0],z.water[1],z.streak[0],z.streak[1]),b.uniform2f(y.uRampB,z.foam[0],z.foam[1]),b.uniform1f(y.uWave,j.e.wave),b.uniform1f(y.uTime,this.waveT),b.uniform1f(y.uHorizon,this.horizonY(g)),b.uniform1f(y.uAscii,Math.min(10,Math.max(7,this.w/160))),b.drawArrays(b.TRIANGLES,0,3),b.bindVertexArray(null),j.e.stats.t=i,j.e.stats.wind=this.sim.wind,j.e.stats.swing=180*this.sim.swing/Math.PI,j.e.stats.depthM=4.2*g.depth}showSoft(a){this.softShown!==a&&this.softOut&&(this.softShown=a,this.softOut.style.display="block",this.softOut.style.visibility="2d"===a?"visible":"hidden",this.canvas.style.visibility="gl"===a?"visible":"hidden")}composeDots2D(){let a=this.gl,b=this.out2d,c=this.softOut,d=this.gridW,e=this.gridH;(c.width!==this.w||c.height!==this.h)&&(c.width=this.w,c.height=this.h),this.grid2d&&this.grid2d.width===d&&this.grid2d.height===e||(this.grid2d=document.createElement("canvas"),this.grid2d.width=d,this.grid2d.height=e,this.gridPx=new Uint8Array(d*e*4),this.gridImg=new ImageData(d,e)),a.bindFramebuffer(a.FRAMEBUFFER,this.sceneT.fbo),a.readPixels(0,0,d,e,a.RGBA,a.UNSIGNED_BYTE,this.gridPx),a.bindFramebuffer(a.FRAMEBUFFER,null);let f=j.e.intro,g=f<.25?8:f<.45?5:f<.62?3:f<.78?2:1,h=Math.ceil(d/g),i=Math.ceil(e/g),k=this.gridPx,l=1===g?this.gridImg:new ImageData(h,i),m=l.data;for(let a=0;a<i;a++){let b=Math.min(e-1,Math.floor((a+.5)*g)),c=(e-1-b)*d;for(let b=0;b<h;b++){let e=(c+Math.min(d-1,Math.floor((b+.5)*g)))*4,f=(a*h+b)*4;m[f]=k[e],m[f+1]=k[e+1],m[f+2]=k[e+2],m[f+3]=255}}this.grid2d.getContext("2d").putImageData(l,0,0);let n=this.cell*g;if(b.globalCompositeOperation="source-over",b.imageSmoothingEnabled=!1,b.drawImage(this.grid2d,0,0,h,i,0,0,h*n,i*n),!this.dotTile){let a=document.createElement("canvas");a.width=a.height=64;let b=a.getContext("2d");b.fillStyle="rgb(208,208,208)",b.fillRect(0,0,64,64);let c=b.createRadialGradient(32,32,25.6,32,32,32);c.addColorStop(0,"rgb(255,255,255)"),c.addColorStop(1,"rgba(255,255,255,0)"),b.fillStyle=c,b.fillRect(0,0,64,64),this.dotTile=a}let o=b.createPattern(this.dotTile,"repeat");o.setTransform(new DOMMatrix().scale(n/64)),b.globalCompositeOperation="multiply",b.fillStyle=o,b.fillRect(0,0,this.w,this.h);let p=Math.hypot(this.w,1.15*this.h)/2,q=b.createRadialGradient(this.w/2,this.h/2,.45*p,this.w/2,this.h/2,.95*p);if(q.addColorStop(0,"rgb(255,255,255)"),q.addColorStop(1,"rgb(240,240,240)"),b.fillStyle=q,b.fillRect(0,0,this.w,this.h),f<.999){let a=Math.min(1,Math.max(0,f/.85)),c=a*a*(3-2*a),d=Math.min(1,Math.max(0,f/.12)),e=d*d*(3-2*d),g=a=>Math.round(255*e*(.5*a+(1-.5*a)*c));b.fillStyle=`rgb(${g(.55)},${g(.38)},${g(.42)})`,b.fillRect(0,0,this.w,this.h)}b.globalCompositeOperation="source-over"}dispose(){this.alive=!1;let a=this.gl;a.isContextLost()||(this.drop(this.sceneT),this.drop(this.fineT),this.ripT.forEach(a=>this.drop(a)),Object.values(this.tex).forEach(b=>a.deleteTexture(b)),Object.values(this.progs).forEach(b=>a.deleteProgram(b)),a.deleteBuffer(this.buf),a.deleteVertexArray(this.vao))}},"loadSceneAssets",0,async function(a){let[b,c,d]=await Promise.all([s(`${a.root}/base.png`),s(`${a.root}/scene.png`),s(`${a.root}/regions.png`)]),e=document.createElement("canvas");e.width=d.naturalWidth,e.height=d.naturalHeight;let f=e.getContext("2d",{willReadFrequently:!0});return f.drawImage(d,0,0),{base:b,full:c,regions:d,regionData:f.getImageData(0,0,e.width,e.height).data}}],79461)}]);