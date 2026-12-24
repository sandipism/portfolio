"use client";

import { useEffect, useRef, useState } from "react";
import { runLoop, prefersStill } from "./loop";

// River cross-section, 400 × 340 drawing units. The river stage follows rain
// with a rating-curve exponent (0.6); numbers are illustrative.
const BED = 306, BANK = 236, L = 150, R = 250, MAXBANK = 62;
const HOUSES = [22, 64, 106, 276, 318, 360];
const land = (x) => (x < L ? BANK - ((L - x) / L) * 20 : x > R ? BANK - ((x - R) / 150) * 20 : BANK);
const stage = (rain) => BED - 8 - 116 * (rain / 400) ** 0.6;
const status = (rain, bank) => {
  const y = stage(rain), over = y < BANK - bank;
  return { y, over, wet: HOUSES.map((x) => over && y < land(x + 9) - 3) };
};

export default function FloodTest() {
  const root = useRef(null), sim = useRef({ rain: 90, bank: 0 });
  const [rain, setRain] = useState(90);
  const [bank, setBank] = useState(0);
  const { over, wet } = status(rain, bank);
  const count = wet.filter(Boolean).length;

  useEffect(() => { sim.current = { rain, bank }; }, [rain, bank]);

  useEffect(() => {
    const svg = root.current, still = prefersStill();
    const river = svg.querySelector("[data-river]"), plain = svg.querySelector("[data-plain]"), drops = [...svg.querySelectorAll("[data-drop]")];
    const seed = drops.map((_, i) => ({ x: (i * 73) % 400, y: (i * 131) % 230, s: 260 + ((i * 47) % 120) }));
    let y = stage(90), flood = BANK + 6, t = 0;
    const surface = (x0, x1, level, amp) => {
      let d = `M${x0} 340`;
      for (let x = x0; x <= x1; x += 5) d += `L${x} ${(level + amp * Math.sin(x * 0.09 + t * 2.4) + amp * 0.6 * Math.sin(x * 0.05 - t * 1.7)).toFixed(2)}`;
      return `${d}L${x1} 340Z`;
    };
    const stop = runLoop(svg, (dt) => {
      if (!still) t += dt;
      const S = sim.current, q = status(S.rain, S.bank), k = still ? 1 : 1 - Math.exp(-dt * 3);
      y += (q.y - y) * k;
      flood += ((q.over ? y : BANK + 8) - flood) * k;
      river.setAttribute("d", surface(100, 300, y, 1.6));
      plain.setAttribute("d", surface(0, 400, flood, 1.4));
      const n = Math.round((S.rain / 400) * drops.length);
      drops.forEach((el, i) => {
        el.style.opacity = i < n ? 0.55 : 0;
        const p = seed[i];
        p.y += p.s * dt * (still ? 0 : 1);
        if (p.y > 225) p.y = -14;
        el.setAttribute("transform", `translate(${p.x} ${p.y.toFixed(1)})`);
      });
    });
    let drag = null;
    const bag = new AbortController();
    const on = (type, fn) => svg.addEventListener(type, fn, { signal: bag.signal });
    const py = (e) => { const r = svg.getBoundingClientRect(); return ((e.clientY - r.top) * 340) / r.height; };
    on("pointerdown", (e) => {
      if (!e.target.closest("[data-grab]")) return;
      drag = py(e) + sim.current.bank;
      svg.setPointerCapture(e.pointerId); e.preventDefault();
    });
    on("pointermove", (e) => { if (drag !== null) setBank(Math.round(Math.max(0, Math.min(MAXBANK, drag - py(e))))); });
    const end = () => { drag = null; };
    on("pointerup", end); on("pointercancel", end);
    return () => { stop(); bag.abort(); };
  }, []);

  const wall = (x, dir) => {
    const top = BANK - bank;
    return `M${x} ${BANK + 6}L${x} ${top}L${x + dir * 9} ${top}L${x + dir * (12 + bank * 0.35)} ${BANK + 6}Z`;
  };
  return (
    <article className="play-card" aria-labelledby="flood-title">
      <h3 id="flood-title" className="text-2xl font-semibold text-forest-900">Hold back a flood</h3>
      <p className="mt-2 text-forest-700">Turn up the rain and watch the river rise. Drag the orange handles to raise the embankments.</p>
      <svg ref={root} viewBox="0 0 400 340" className="mt-5 w-full select-none bg-ivory-50" role="img" aria-label={`River cross-section with six houses; ${count} flooded`}>
        <defs><clipPath id="river-clip"><path d={`M${L} ${BANK - bank}H${R}V${BANK}L228 ${BED}H172L${L} ${BANK}Z`} /></clipPath></defs>
        <g className="stroke-teal-500" strokeWidth="1.5">{Array.from({ length: 46 }, (_, i) => <path key={i} data-drop="" d="M0 0l-2 11" style={{ opacity: 0 }} />)}</g>
        {HOUSES.map((x, i) => {
          const g = land(x + 9);
          return (
            <g key={x} className={`transition-colors duration-300 ${wet[i] ? "fill-earth-700" : "fill-forest-700"}`}>
              <path d={`M${x - 3} ${g - 17}L${x + 9} ${g - 29}L${x + 21} ${g - 17}Z`} />
              <path d={`M${x} ${g - 17}h18v22h-18z`} />
              <path d={`M${x + 6} ${g - 12}h6v6h-6z`} className="fill-ivory-50" />
            </g>
          );
        })}
        <path data-plain="" className="fill-teal-500" opacity="0.8" />
        <path d={`M0 340V${land(0)}L${L} ${BANK}L172 ${BED}H228L${R} ${BANK}L400 ${land(400)}V340Z`} className="fill-ivory-200 stroke-forest-900" strokeWidth="1.5" />
        <g clipPath="url(#river-clip)"><path data-river="" className="fill-teal-500" /></g>
        <path d={wall(L, -1)} className="fill-forest-500" />
        <path d={wall(R, 1)} className="fill-forest-500" />
        {[L - 5, R + 5].map((x) => (
          <g key={x} data-grab="" className="cursor-ns-resize touch-none" transform={`translate(${x} ${BANK - bank})`}>
            <circle r="24" fill="transparent" />
            <circle r="10" className="fill-earth-500 stroke-ivory-50" strokeWidth="2" />
            <path d="M-3.5 -2L0 -5.5L3.5 -2M-3.5 2L0 5.5L3.5 2" className="fill-none stroke-forest-900" strokeWidth="1.5" />
          </g>
        ))}
      </svg>
      <div className="mt-5 grid gap-5">
        <p className={`min-h-11 border px-4 py-2.5 font-medium ${count ? "border-earth-700 text-earth-700" : "border-teal-600 text-teal-700"}`} aria-live="polite">
          {count ? `${count} of ${HOUSES.length} houses flooded` : over ? "River over the banks, houses still dry" : "All houses dry"}
        </p>
        <label className="block text-[0.9375rem] font-medium text-forest-900">
          <span className="flex justify-between"><span>Rain in one day</span><span className="tabular-nums">{rain} mm</span></span>
          <input type="range" min="0" max="400" step="5" value={rain} onChange={(e) => setRain(+e.target.value)} className="play-range mt-2" />
        </label>
        <label className="block text-[0.9375rem] font-medium text-forest-900">
          Embankment height
          <input type="range" min="0" max={MAXBANK} value={bank} onChange={(e) => setBank(+e.target.value)} className="play-range mt-2" />
        </label>
        <p className="text-sm text-forest-700">Walls can move the problem: water held in here arrives faster and higher downstream. Real plans look at the whole river basin.</p>
      </div>
      <p className="mt-5 text-sm text-forest-500">Simplified model with illustrative numbers, not a forecast.</p>
    </article>
  );
}
