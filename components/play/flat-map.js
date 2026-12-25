// Flat map of Nepal on a 2D canvas, with the same calls ScrollStory makes on
// the 3D terrain: resize, draw, project, dispose. Map units are degrees of
// latitude; x is squeezed so that shapes look right at Nepal's latitude.
const SQUEEZE = Math.cos((28.3 * Math.PI) / 180);
const PAN = 160; // pixels moved per unit of ScrollStory's drag value

export const place = (lon, lat) => [(lon - 84.13) * SQUEEZE, 28.4 - lat];

/**
 * map: {districts: [{name, rings}], outline, rivers}, with flat
 * [lon, lat, lon, lat, ...] lists. lit(upto, all) gives {district: [visited,
 * current]}, each 0 to 1.
 */
export function createFlatMap(canvas, map, lit) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const trace = (lists, close) => {
    const p = new Path2D();
    for (const r of lists) {
      for (let k = 0; k < r.length; k += 2) p[k ? "lineTo" : "moveTo"](...place(r[k], r[k + 1]));
      if (close) p.closePath();
    }
    return p;
  };
  const districts = map.districts.map((d) => ({ name: d.name, path: trace(d.rings, true) }));
  const outline = trace(map.outline, true), rivers = trace(map.rivers, false);
  let W = 1, H = 1, ratio = 1, s = 1, dx = 0, dy = 0, last = "";
  return {
    resize() {
      ratio = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.round(W * ratio); canvas.height = Math.round(H * ratio);
      last = "";
    },
    /** cam: zoom is the natural log of the map width shown across `fit` pixels. */
    draw(cam, upto, time, fx) {
      s = cam.fit / Math.exp(cam.zoom);
      dx = W * cam.ox + cam.yaw * PAN - cam.cx * s;
      dy = H * cam.oy - cam.cy * s;
      const show = lit(upto, fx.all);
      const key = [s, dx, dy, ...Object.values(show).flat()].map((v) => v.toFixed(2)).join();
      if (key === last) return;
      last = key;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(s * ratio, 0, 0, s * ratio, dx * ratio, dy * ratio);
      ctx.lineJoin = "round";
      ctx.fillStyle = "#1f4448";
      ctx.fill(outline);
      for (const d of districts) {
        const on = show[d.name];
        if (!on) continue;
        ctx.globalAlpha = on[0]; ctx.fillStyle = "#3a8c82"; ctx.fill(d.path);
        ctx.globalAlpha = on[1]; ctx.fillStyle = "#b5c9a5"; ctx.fill(d.path);
      }
      ctx.globalAlpha = 1;
      ctx.lineWidth = 0.8 / s; ctx.strokeStyle = "rgb(159 176 176 / 0.34)";
      for (const d of districts) ctx.stroke(d.path);
      ctx.lineWidth = 1.6 / s; ctx.strokeStyle = "rgb(120 188 200 / 0.6)";
      ctx.stroke(rivers);
      ctx.lineWidth = 1.8 / s; ctx.strokeStyle = "#9fb0b0";
      ctx.stroke(outline);
    },
    project: ([x, y]) => [x * s + dx, y * s + dy],
    dispose() {},
  };
}
