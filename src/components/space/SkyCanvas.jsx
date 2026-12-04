import { useEffect, useRef } from 'react';
import { view } from './view';
import { useReducedMotion } from '../../hooks';

// Le ciel, rendu en WebGL derrière tout le site : une nébuleuse en bruit fractal
// déformé (domain warping), des bandes de poussière, une voie lactée, et quatre
// couches d'étoiles à des profondeurs différentes. Les couches proches bougent plus
// que les lointaines quand la caméra ou la souris se déplacent : c'est la parallaxe
// qui donne la profondeur. Aucun fichier image, tout est calculé par le GPU.

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes; uniform float uTime; uniform vec2 uCam; uniform float uZoom;
uniform vec2 uMouse; uniform float uDim; uniform float uWarp;

// hachage de Dave Hoskins (« hash without sine ») : pas de motif régulier visible
float hash(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 hash2(vec2 p){ float h = hash(p); return vec2(h, hash(p + h)); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5; mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 5; i++){ v += a * noise(p); p = r * p * 2.03 + 11.7; a *= 0.5; }
  return v;
}

// Une couche d'étoiles : une étoile au plus par case, position, éclat et couleur tirés au hasard.
vec3 stars(vec2 uv, float scale, float density, float para, float sizePx){
  vec2 sp = (uv + uCam * para + uMouse * para * 0.04) * scale;
  vec2 id = floor(sp); vec2 f = fract(sp) - 0.5;
  float h = hash(id);
  if (h > density) return vec3(0.0);
  vec2 o = (hash2(id + 3.1) - 0.5) * 0.7;
  float cellPx = uRes.y / scale;
  float d = length(f - o) * cellPx;
  float b = pow(hash(id + 7.7), 6.0) * 1.6 + 0.12;
  float tw = 0.7 + 0.3 * sin(uTime * (0.6 + h * 2.5) + h * 60.0);
  float core = smoothstep(sizePx, 0.0, d);
  float halo = b * 0.9 / (1.0 + d * d * 0.9);
  vec3 tint = mix(vec3(0.72, 0.82, 1.0), vec3(1.0, 0.86, 0.68), hash(id + 1.9));
  return tint * (core * b + halo * step(1.1, b)) * tw;
}

void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  vec2 cam = vec2(uCam.x, -uCam.y) / 1800.0;
  float t = uTime * 0.012;

  // nébuleuse, très lointaine : elle bouge peu
  vec2 p = uv * 1.5 / (0.9 + 0.1 * uZoom) + cam * 0.3 + uMouse * 0.012;
  vec2 q = vec2(fbm(p * 1.2 + vec2(0.0, t)), fbm(p * 1.2 + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(p * 1.5 + 2.2 * q + vec2(1.7, 9.2)), fbm(p * 1.5 + 2.2 * q + vec2(8.3, 2.8)));
  float n = fbm(p + 2.6 * r);

  vec3 col = vec3(0.010, 0.013, 0.032);
  vec3 violet = vec3(0.20, 0.08, 0.38), teal = vec3(0.04, 0.22, 0.32), rose = vec3(0.52, 0.14, 0.30);
  float dens = smoothstep(0.38, 0.95, n);
  col += mix(violet, teal, clamp(q.x * 1.4 - 0.2, 0.0, 1.0)) * dens * 1.25;
  col += rose * pow(smoothstep(0.55, 1.0, n), 2.0) * clamp(r.y * 1.3, 0.0, 1.0) * 1.3;
  float dust = smoothstep(0.48, 0.78, fbm(p * 2.4 + r * 1.6 + 3.0));
  col *= 1.0 - dust * 0.6;

  // voie lactée : une bande diagonale plus dense
  float band = exp(-pow(dot(uv + cam * 0.25, normalize(vec2(0.62, 1.0))) * 2.8, 2.0));
  col += vec3(0.09, 0.08, 0.14) * band * smoothstep(0.3, 0.9, fbm(p * 3.1 + 4.0)) * 1.3;

  // étoiles, du plus loin au plus près ; pendant l'arrivée elles s'étirent en traînées
  vec3 s = vec3(0.0);
  float zs = 1.0 / (0.92 + 0.08 * uZoom);
  for (int i = 0; i < 6; i++){
    float k = float(i);
    if (k > 0.0 && uWarp < 0.01) break;
    vec2 wuv = uv * zs * (1.0 + uWarp * 0.11 * k);
    float fade = 1.0 - k / 6.0;
    s += (stars(wuv, 240.0, 0.07 + band * 0.12, 0.06, 0.8) * 0.4
        + stars(wuv, 120.0, 0.07, 0.12, 1.0) * 0.8
        + stars(wuv, 55.0, 0.08, 0.22, 1.25)
        + stars(wuv, 22.0, 0.09, 0.38, 1.6)) * fade;
  }
  col += s * (1.0 + band * 0.6) / (1.0 + uWarp * 1.6);

  col *= 1.0 - 0.32 * dot(uv, uv);
  col *= mix(1.0, 0.5, uDim);
  gl_FragColor = vec4(pow(col, vec3(0.92)), 1.0);
}`;

export default function SkyCanvas() {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) { canvas.classList.add('sky-fallback'); return; }   // sans WebGL : un dégradé CSS prend le relais

    const compile = (type, src) => {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
      return s;
    };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(prog)); canvas.classList.add('sky-fallback'); return; }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = {};
    for (const n of ['uRes', 'uTime', 'uCam', 'uZoom', 'uMouse', 'uDim', 'uWarp']) U[n] = gl.getUniformLocation(prog, n);

    // Résolution : le ciel est doux, on peut le calculer un peu en dessous de la résolution écran.
    const small = matchMedia('(max-width: 900px)').matches;
    const resize = () => {
      const scale = Math.min(devicePixelRatio || 1, small ? 1 : 1.25) * (small ? 0.75 : 1);
      canvas.width = Math.round(innerWidth * scale); canvas.height = Math.round(innerHeight * scale);
      gl.viewport(0, 0, canvas.width, canvas.height);
      view.dirty = true;
    };
    resize();
    addEventListener('resize', resize);

    let raf = 0, frame = 0, mx = 0, my = 0;
    const t0 = performance.now();
    const draw = (now) => {
      raf = requestAnimationFrame(draw);
      frame++;
      if (document.hidden) return;
      // hors de l'accueil, le ciel n'est plus qu'un décor : une image sur trois suffit
      if (!view.heroVisible && frame % 3) return;
      if (reduced && !view.dirty) return;
      view.dirty = false;
      mx += (view.mx - mx) * 0.05; my += (view.my - my) * 0.05;
      gl.uniform2f(U.uRes, canvas.width, canvas.height);
      gl.uniform1f(U.uTime, reduced ? 0 : (now - t0) / 1000);
      gl.uniform2f(U.uCam, view.x, view.y);
      gl.uniform1f(U.uZoom, view.z);
      gl.uniform2f(U.uMouse, mx, -my);
      gl.uniform1f(U.uDim, view.dim);
      gl.uniform1f(U.uWarp, view.warp);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    raf = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', resize); };
  }, [reduced]);

  return <canvas ref={ref} className="sky" aria-hidden="true" />;
}
