"use client";

import { useEffect, useRef, useState } from "react";
import HL from "./kernel";

// Mean ground elevation (m) of a 9 × 9 grid over central Nepal, 84.5–86.3° E
// and 27.0–28.6° N, about 20 km per cell. First row is north, first column west.
// Averaged from Terrain Tiles (AWS Open Data, terrarium, zoom 9).
const ELEV = [
  [5090, 3760, 4240, 4410, 4800, 5570, 5400, 5080, 5070],
  [3720, 3330, 3860, 4650, 3450, 5250, 5700, 4900, 5440],
  [1440, 1640, 2320, 2960, 3490, 4580, 4910, 4660, 4990],
  [770, 810, 1360, 1370, 2350, 2370, 3000, 3650, 3970],
  [860, 860, 920, 1210, 1610, 1320, 1510, 2480, 2270],
  [330, 890, 1510, 1710, 1620, 1280, 1430, 1890, 2150],
  [440, 470, 720, 1060, 1250, 1470, 1270, 1200, 1560],
  [140, 210, 330, 360, 410, 450, 740, 980, 1100],
  [90, 90, 110, 130, 140, 220, 380, 500, 850],
];
const N = 9, CELL = 14, FOOT = 11.4, EXT = N * CELL, PB = 5;
const HMAX = 62; // drawing units for 5,700 m
const LIFT = 9; // how far the chosen column rises
const HOME = { i: 4, j: 4 }; // the cell holding Kathmandu
const height = (m) => 2 + (m / 5700) * HMAX;

function mount(stage, svg, onRead) {
  const { Cam, clamp, facing, fit, prism, proj, rings, unproj, spring, stepS, mk, pointer, put, register, disposer, solid } = HL;
  const bag = disposer();
  const C = Cam(45, 0.5, 1.58);
  fit(C, [[-6, -6, -PB], [EXT + 6, EXT + 6, -PB], [EXT + 6, -6, -PB], [-6, EXT + 6, -PB], [0, 0, HMAX]], 200, 166);
  const P = proj(C), front = facing(C);
  const g = mk("g", {}, svg), cols = [];
  const [pr, pi] = rings(-6, -6, EXT + 6, EXT + 6, 9, 2.2);
  put(solid(g), prism(P, front, pr, pi, -PB, 0));
  // Back to front, so nearer columns cover farther ones.
  for (let s = 0; s <= 2 * (N - 1); s++) for (let i = 0; i < N; i++) {
    const j = s - i;
    if (j < 0 || j >= N) continue;
    const x0 = i * CELL + (CELL - FOOT) / 2, y0 = j * CELL + (CELL - FOOT) / 2;
    const [ring, inner] = rings(x0, y0, x0 + FOOT, y0 + FOOT, 2.4, 0.9);
    const h0 = height(ELEV[j][i]);
    cols.push({ i, j, h0, ring, inner, sp: spring(h0, { eps: 0.04 }), el: solid(g), drawn: NaN });
  }

  const draw = (c) => {
    if (c.sp.x === c.drawn) return;
    c.drawn = c.sp.x;
    put(c.el, prism(P, front, c.ring, c.inner, 0, c.sp.x));
  };
  const loop = register(stage, (dt) => {
    let moving = false;
    for (const c of cols) { if (stepS(c.sp, dt)) moving = true; draw(c); }
    return moving;
  });
  bag.add(loop.unregister);

  function choose(over) {
    const at = over || HOME;
    for (const c of cols) {
      const d = Math.hypot(c.i - at.i, c.j - at.j);
      c.sp.t = c.h0 + (over ? LIFT * clamp(1 - d / 2.5, 0, 1) : 0);
      c.el.sil.classList.toggle("hi", d === 0);
    }
    onRead(over ? { ...at, m: ELEV[at.j][at.i] } : null);
    loop.wake();
  }

  // Hit test against each column's resting silhouette, nearest column first,
  // so nothing that moves can slip out from under the pointer.
  const tests = [...cols].reverse().map((c) => {
    const pts = c.ring.map((q) => P(q.u, q.v, 0)).concat(c.ring.map((q) => P(q.u, q.v, c.h0)));
    return { c, hull: HL.hull(pts) };
  });
  const inside = ([x, y], poly) => {
    let hit = false;
    for (let a = 0, b = poly.length - 1; a < poly.length; b = a++) {
      const [xa, ya] = poly[a], [xb, yb] = poly[b];
      if (ya > y !== yb > y && x < ((xb - xa) * (y - ya)) / (yb - ya) + xa) hit = !hit;
    }
    return hit;
  };
  const pick = (p) => {
    const t = tests.find((q) => inside(p, q.hull));
    if (t) return { i: t.c.i, j: t.c.j };
    const [x, y] = unproj(C, p[0], p[1], 0);
    if (x < 0 || y < 0 || x >= EXT || y >= EXT) return null;
    return { i: Math.floor(x / CELL), j: Math.floor(y / CELL) };
  };
  bag.add(pointer(stage, {
    move: (p) => choose(pick(p)),
    down: (p) => choose(pick(p)),
    leave: () => choose(null),
  }));
  bag.add(() => svg.replaceChildren());
  choose(null);
  return bag.dispose;
}

/** Isometric relief of central Nepal; the column under the pointer reads out its elevation. */
export default function NepalRelief({ className = "" }) {
  const stage = useRef(null), svg = useRef(null);
  const [cell, setCell] = useState(null);
  useEffect(() => {
    HL.inject(document);
    return mount(stage.current, svg.current, setCell);
  }, []);
  const lat = cell && 28.6 - (cell.j + 0.5) * (1.6 / N);
  const lon = cell && 84.5 + (cell.i + 0.5) * (1.8 / N);
  return (
    <figure className={className}>
      <div
        ref={stage}
        data-hairline=""
        data-hairline-theme="light"
        className="nepal-relief"
        role="img"
        aria-label="Isometric relief of central Nepal, rising from about 90 metres in the Terai plains in the south to over 5,000 metres in the Himalaya in the north. The Kathmandu area is marked."
      >
        <svg ref={svg} viewBox="0 0 400 320" aria-hidden="true" />
      </div>
      <figcaption className="mt-3 text-sm leading-snug text-forest-500">
        <span className="block font-medium tabular-nums text-forest-900">
          {cell
            ? `${cell.m.toLocaleString("en-US")} m mean elevation near ${lat.toFixed(1)}° N, ${lon.toFixed(1)}° E`
            : "Central Nepal, with the Kathmandu area marked"}
        </span>
        Each column is about 20 km wide. Heights are exaggerated. Source: Terrain Tiles.
      </figcaption>
    </figure>
  );
}
