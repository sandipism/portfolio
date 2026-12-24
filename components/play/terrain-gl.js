// Small WebGL2 renderer for one height field. No dependencies.
export const GRID = { nx: 240, ny: 140, west: 80, east: 88.4, south: 26.2, north: 30.6 };
const DEPTH = 0.593; // north-south extent relative to east-west, at 28.4° N
const RISE = 0.22; // drawing height of 8,800 m (strongly exaggerated)
const BASE = -0.045;

const VERT = `#version 300 es
in vec3 p; in vec3 n; uniform mat4 m; out float h; out vec3 nn; out float side;
void main(){ gl_Position = m * vec4(p, 1.); h = p.y / ${RISE}; nn = n; side = n.y < -.5 ? 1. : 0.; }`;
const FRAG = `#version 300 es
precision highp float; in float h; in vec3 nn; in float side; out vec4 o;
vec3 ramp(float e){
  vec3 a = vec3(.110,.271,.267), b = vec3(.180,.459,.412), c = vec3(.569,.678,.490), d = vec3(.760,.560,.330), s = vec3(.961,.953,.929);
  vec3 k = mix(a, b, smoothstep(.0, .12, e)); k = mix(k, c, smoothstep(.12, .32, e));
  k = mix(k, d, smoothstep(.32, .52, e)); return mix(k, s, smoothstep(.54, .68, e)); }
void main(){
  if (side > .5) { o = vec4(.085,.200,.222,1.); return; }
  float l = .42 + .75 * max(dot(normalize(nn), normalize(vec3(-.55,.62,-.45))), 0.);
  vec3 col = ramp(h) * l;
  float q = h * 8.8 * 2.; // a contour every 500 m
  float w = fwidth(q); float line = 1. - smoothstep(0., 1.3, abs(fract(q - .5) - .5) / max(w, 1e-4));
  col = mix(col, vec3(.063,.165,.188), line * .4 * (1. - smoothstep(.12, .38, w)));
  o = vec4(col, 1.); }`;

const mul = (a, b) => {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k];
  return o;
};

export function decode(bytes) {
  const { nx, ny } = GRID, h = new Float32Array(nx * ny);
  for (let k = 0; k < h.length; k++) h[k] = (bytes[k] / 255) ** 2;
  return h;
}

/** Model position of a place, resting on the surface. */
export function locate(h, lon, lat) {
  const { nx, ny, west, east, south, north } = GRID;
  const u = (lon - west) / (east - west), v = (north - lat) / (north - south);
  const i = Math.round(u * (nx - 1)), j = Math.round(v * (ny - 1));
  return [u * 2 - 1, h[j * nx + i] * RISE, (v * 2 - 1) * DEPTH];
}

export function createTerrain(canvas, h) {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true });
  if (!gl) return null;
  const { nx, ny } = GRID;
  const P = [], I = [];
  const at = (i, j) => h[Math.min(ny - 1, Math.max(0, j)) * nx + Math.min(nx - 1, Math.max(0, i))] * RISE;
  const X = (i) => (i / (nx - 1)) * 2 - 1, Zc = (j) => ((j / (ny - 1)) * 2 - 1) * DEPTH;
  const sx = 4 / (nx - 1), sz = (4 * DEPTH) / (ny - 1);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++)
    P.push(X(i), at(i, j), Zc(j), -(at(i + 1, j) - at(i - 1, j)) / sx, 0.55, -(at(i, j + 1) - at(i, j - 1)) / sz);
  for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const a = j * nx + i;
    I.push(a, a + nx, a + 1, a + 1, a + nx, a + nx + 1);
  }
  const wall = (cells) => {
    const s = P.length / 6;
    cells.forEach(([i, j]) => P.push(X(i), at(i, j), Zc(j), 0, -1, 0, X(i), BASE, Zc(j), 0, -1, 0));
    for (let k = 0; k < cells.length - 1; k++) { const a = s + k * 2; I.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); }
  };
  const row = (j) => Array.from({ length: nx }, (_, i) => [i, j]);
  const col = (i) => Array.from({ length: ny }, (_, j) => [i, j]);
  [row(0), row(ny - 1), col(0), col(nx - 1)].forEach(wall);

  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(P), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(I), gl.STATIC_DRAW);
  [["p", 0], ["n", 12]].forEach(([name, off]) => {
    const loc = gl.getAttribLocation(prog, name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 3, gl.FLOAT, false, 24, off);
  });
  gl.enable(gl.DEPTH_TEST);
  const um = gl.getUniformLocation(prog, "m");
  let W = 1, H = 1, M = null;

  return {
    resize() {
      const r = canvas.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      const w = Math.round(W * d), t = Math.round(H * d);
      if (canvas.width !== w || canvas.height !== t) { canvas.width = w; canvas.height = t; }
      gl.viewport(0, 0, w, t);
    },
    /** view: {yaw, pitch, dist, cx, cz, ox, oy}; ox/oy shift the picture in clip space. */
    draw({ yaw, pitch, dist, cx, cz, ox, oy }) {
      const f = 2.6, near = 0.1, far = 12, asp = W / H;
      const proj = new Float32Array([f / asp, 0, 0, 0, 0, f, 0, 0, -ox, -oy, (far + near) / (near - far), -1, 0, 0, (2 * far * near) / (near - far), 0]);
      const c = Math.cos(yaw), s = Math.sin(yaw), a = Math.cos(pitch), b = Math.sin(pitch);
      const ry = new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]);
      const rx = new Float32Array([1, 0, 0, 0, 0, a, b, 0, 0, -b, a, 0, 0, 0, -dist, 1]);
      const tr = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -cx, 0, -cz, 1]);
      M = mul(proj, mul(rx, mul(ry, tr)));
      gl.uniformMatrix4fv(um, false, M);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.drawElements(gl.TRIANGLES, I.length, gl.UNSIGNED_INT, 0);
    },
    project([x, y, z]) {
      const w = M[3] * x + M[7] * y + M[11] * z + M[15];
      return [((M[0] * x + M[4] * y + M[8] * z + M[12]) / w + 1) * 0.5 * W, (1 - (M[1] * x + M[5] * y + M[9] * z + M[13]) / w) * 0.5 * H];
    },
    dispose() { gl.getExtension("WEBGL_lose_context")?.loseContext(); },
  };
}
