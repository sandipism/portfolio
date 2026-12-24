// Small WebGL2 renderer for one height field. No dependencies.
// depth: north-south extent relative to east-west. rise: drawing height of
// 8,800 m (exaggerated).
export const HIMALAYA = { nx: 240, ny: 140, west: 80, east: 88.4, south: 26.2, north: 30.6, depth: 0.593, rise: 0.22 };
export const TRISHULI = { nx: 296, ny: 216, west: 84.3, east: 85.77, south: 27.62, north: 28.56, depth: 0.725, rise: 0.225 };
const BASE = -0.045;

const vert = (rise) => `#version 300 es
in vec3 p; in vec3 n; uniform mat4 m; out float h; out vec3 nn; out float side;
void main(){ gl_Position = m * vec4(p, 1.); h = p.y / ${rise}; nn = n; side = n.y < -.5 ? 1. : 0.; }`;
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

// Line of constant screen width laid along a path. t runs 0 to 1 along it.
const LINE_VERT = `#version 300 es
in vec3 a; in vec3 b; in vec2 st; uniform mat4 m; uniform vec2 px; uniform float w; out float t;
void main(){ vec4 c = m * vec4(a, 1.), d = m * vec4(b, 1.);
  vec2 v = (d.xy / d.w - c.xy / c.w) / px; v = v / max(length(v), 1e-5);
  c.xy += vec2(-v.y, v.x) * st.x * w * px * c.w; t = st.y; gl_Position = c; }`;
const LINE_FRAG = `#version 300 es
precision highp float; in float t; uniform float upto; uniform vec4 done; uniform vec4 todo; out vec4 o;
void main(){ vec4 c = t <= upto ? done : todo; o = vec4(c.rgb * c.a, c.a); }`;

export function decode(bytes) {
  const h = new Float32Array(bytes.length);
  for (let k = 0; k < h.length; k++) h[k] = (bytes[k] / 255) ** 2;
  return h;
}

/** Model position of a place, resting on the surface. */
export function locate(h, lon, lat, area = HIMALAYA) {
  const { nx, ny, west, east, south, north, depth, rise } = area;
  const u = (lon - west) / (east - west), v = (north - lat) / (north - south);
  const i = Math.round(u * (nx - 1)), j = Math.round(v * (ny - 1));
  return [u * 2 - 1, h[j * nx + i] * rise, (v * 2 - 1) * depth];
}

/** path: optional list of [lon, lat] drawn as a line on the surface. */
export function createTerrain(canvas, h, area = HIMALAYA, path = null) {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true });
  if (!gl) return null;
  const { nx, ny, depth, rise } = area;
  const P = [], I = [];
  const at = (i, j) => h[Math.min(ny - 1, Math.max(0, j)) * nx + Math.min(nx - 1, Math.max(0, i))] * rise;
  const X = (i) => (i / (nx - 1)) * 2 - 1, Zc = (j) => ((j / (ny - 1)) * 2 - 1) * depth;
  const sx = 4 / (nx - 1), sz = (4 * depth) / (ny - 1);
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
  const link = (v, f) => {
    const p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, v));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f));
    gl.linkProgram(p);
    return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
  };
  const attribs = (p, list, stride) => list.forEach(([name, size, off]) => {
    const loc = gl.getAttribLocation(p, name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride, off);
  });
  const prog = link(vert(rise), FRAG);
  if (!prog) return null;
  const land = gl.createVertexArray();
  gl.bindVertexArray(land);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(P), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(I), gl.STATIC_DRAW);
  attribs(prog, [["p", 3, 0], ["n", 3, 12]], 24);

  let line = null;
  if (path) {
    const at3 = path.map(([lon, lat]) => locate(h, lon, lat, area)).map(([x, y, z]) => [x, y + 0.004, z]);
    const run = [0];
    for (let k = 1; k < at3.length; k++) run.push(run[k - 1] + Math.hypot(at3[k][0] - at3[k - 1][0], at3[k][2] - at3[k - 1][2]));
    const V = [], end = at3.length - 1;
    at3.forEach((p, k) => {
      // Direction from the previous to the next point, applied at this one.
      const u = at3[Math.max(0, k - 1)], n = at3[Math.min(end, k + 1)];
      const q = p.map((c, i) => c + (n[i] - u[i]) * 0.5), t = run[k] / run[end];
      V.push(...p, ...q, -1, t, ...p, ...q, 1, t);
    });
    const lp = link(LINE_VERT, LINE_FRAG);
    if (lp) {
      const vao = gl.createVertexArray();
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(V), gl.STATIC_DRAW);
      attribs(lp, [["a", 3, 0], ["b", 3, 12], ["st", 2, 24]], 32);
      const u = Object.fromEntries(["m", "px", "w", "upto", "done", "todo"].map((n) => [n, gl.getUniformLocation(lp, n)]));
      line = { lp, vao, u, n: V.length / 8, at3, run: run.map((r) => r / run[end]) };
    }
  }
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
    /** view: {yaw, pitch, dist, cx, cz, ox, oy}; ox/oy shift the picture in clip space. upto: how much of the path is lit, 0 to 1. */
    draw({ yaw, pitch, dist, cx, cz, ox, oy }, upto = 0) {
      const f = 2.6, near = 0.1, far = 12, asp = W / H;
      const proj = new Float32Array([f / asp, 0, 0, 0, 0, f, 0, 0, -ox, -oy, (far + near) / (near - far), -1, 0, 0, (2 * far * near) / (near - far), 0]);
      const c = Math.cos(yaw), s = Math.sin(yaw), a = Math.cos(pitch), b = Math.sin(pitch);
      const ry = new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]);
      const rx = new Float32Array([1, 0, 0, 0, 0, a, b, 0, 0, -b, a, 0, 0, 0, -dist, 1]);
      const tr = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -cx, 0, -cz, 1]);
      M = mul(proj, mul(rx, mul(ry, tr)));
      gl.useProgram(prog);
      gl.bindVertexArray(land);
      gl.uniformMatrix4fv(um, false, M);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.drawElements(gl.TRIANGLES, I.length, gl.UNSIGNED_INT, 0);
      if (!line) return;
      const { lp, vao, u, n } = line;
      gl.useProgram(lp);
      gl.bindVertexArray(vao);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.disable(gl.DEPTH_TEST);
      gl.uniformMatrix4fv(u.m, false, M);
      gl.uniform2f(u.px, 2 / W, 2 / H);
      gl.uniform1f(u.upto, upto);
      const pass = (w, done, todo) => {
        gl.uniform1f(u.w, w);
        gl.uniform4f(u.done, ...done);
        gl.uniform4f(u.todo, ...todo);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, n);
      };
      pass(4.5, [0.063, 0.165, 0.188, 0.85], [0, 0, 0, 0]);
      pass(2.75, [1, 0.62, 0.27, 1], [0, 0, 0, 0]);
      pass(1, [0, 0, 0, 0], [0.96, 0.95, 0.93, 0.5]);
      gl.disable(gl.BLEND);
      gl.enable(gl.DEPTH_TEST);
    },
    /** Point at fraction t of the path. */
    along(t) {
      const { run, at3 } = line;
      let k = run.findIndex((r) => r >= t);
      if (k < 1) k = k === 0 ? 1 : run.length - 1;
      const f = Math.min(1, Math.max(0, (t - run[k - 1]) / (run[k] - run[k - 1] || 1)));
      return at3[k].map((c, i) => at3[k - 1][i] + (c - at3[k - 1][i]) * f);
    },
    /** Fraction of the path nearest a place. */
    fraction(lon, lat) {
      const p = locate(h, lon, lat, area);
      let best = 0, d = Infinity;
      line.at3.forEach((q, k) => { const e = Math.hypot(q[0] - p[0], q[2] - p[2]); if (e < d) { d = e; best = k; } });
      return line.run[best];
    },
    project([x, y, z]) {
      const w = M[3] * x + M[7] * y + M[11] * z + M[15];
      return [((M[0] * x + M[4] * y + M[8] * z + M[12]) / w + 1) * 0.5 * W, (1 - (M[1] * x + M[5] * y + M[9] * z + M[13]) / w) * 0.5 * H];
    },
    dispose() { gl.getExtension("WEBGL_lose_context")?.loseContext(); },
  };
}
