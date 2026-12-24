"use client";

import { useEffect, useRef, useState } from "react";
import { runLoop } from "./loop";

// Five-storey shear building: one mass per floor, one spring and damper per
// storey. Units are drawing units; amplitudes are exaggerated for the eye.
const N = 5, STOREY = 48, BAY = 150, X0 = 125, GROUND = 300;
const KINDS = { bare: { k: 400, beta: 0.014 }, fit: { k: 1700, beta: 0.02 } };
const CRACK = 13; // storey sway that marks damage
const SHAKE = 7; // seconds
// The same ground motion every time, so the two buildings can be compared.
const WAVES = [[5.4, 0.3, 1], [8.3, 1.9, 0.7], [12.1, 4.1, 0.65], [19.7, 2.6, 0.5]];
const ground = (t) => {
  const env = Math.min(t / 1.2, 1) * Math.min((SHAKE - t) / 2.5, 1);
  return env * WAVES.reduce((s, [w, p, a]) => s + a * Math.sin(w * t + p), 0);
};

export default function QuakeTest() {
  const root = useRef(null), sim = useRef(null);
  const [fit, setFit] = useState(false);
  const [power, setPower] = useState(60);
  const [shaking, setShaking] = useState(false);
  const [peak, setPeak] = useState({ bare: 0, fit: 0 });

  useEffect(() => {
    const svg = root.current;
    const S = { u: Array(N + 1).fill(0), v: Array(N + 1).fill(0), hit: Array(N + 1).fill(false), kind: "bare", power: 60, t: null, peak: 0, drag: null };
    sim.current = S;
    const q = (s) => [...svg.querySelectorAll(s)];
    const floors = q("[data-floor]"), walls = q("[data-wall]"), braces = q("[data-brace]"), cracks = q("[data-crack]"), base = svg.querySelector("[data-ground]");
    const y = (i) => GROUND - i * STOREY;
    const draw = (gx) => {
      const x = S.u.map((u) => X0 + u + gx);
      base.setAttribute("transform", `translate(${gx.toFixed(2)} 0)`);
      for (let i = 1; i <= N; i++) {
        const a = x[i - 1], b = x[i], yb = y(i - 1), yt = y(i), m = (yb + yt) / 2;
        floors[i - 1].setAttribute("transform", `translate(${b.toFixed(2)} 0)`);
        const col = (o) => `M${(a + o).toFixed(2)} ${yb}C${(a + o).toFixed(2)} ${m} ${(b + o).toFixed(2)} ${m} ${(b + o).toFixed(2)} ${yt}`;
        walls[i - 1].setAttribute("d", col(4) + col(BAY / 2) + col(BAY - 4));
        braces[i - 1].setAttribute("d", `M${a + 4} ${yb}L${b + BAY / 2} ${yt}L${a + BAY - 4} ${yb}`);
        cracks[i - 1].setAttribute("transform", `translate(${((a + b) / 2).toFixed(2)} ${m})`);
        cracks[i - 1].style.opacity = S.hit[i] ? 1 : 0;
      }
    };
    const stop = runLoop(svg, (dt) => {
      const { k, beta } = KINDS[S.kind], c = beta * k;
      const n = Math.max(1, Math.ceil(dt / 0.002)), h = dt / n;
      let gx = 0;
      for (let s = 0; s < n; s++) {
        let ag = 0;
        if (S.t !== null) {
          S.t += h;
          if (S.t >= SHAKE) {
            S.t = null; setShaking(false);
            const kind = S.kind, p = S.peak;
            setPeak((old) => ({ ...old, [kind]: p }));
          } else { ag = ground(S.t) * S.power * 3.1; gx = ground(S.t) * S.power * 0.045; }
        }
        for (let i = 1; i <= N; i++) {
          let f = -k * (S.u[i] - S.u[i - 1]) - c * (S.v[i] - S.v[i - 1]) - ag;
          if (i < N) f += k * (S.u[i + 1] - S.u[i]) + c * (S.v[i + 1] - S.v[i]);
          if (S.drag?.i === i) f += 2600 * (S.drag.x - S.u[i]) - 60 * S.v[i];
          S.v[i] += f * h;
        }
        for (let i = 1; i <= N; i++) S.u[i] += S.v[i] * h;
        if (S.t !== null) for (let i = 1; i <= N; i++) {
          if (Math.abs(S.u[i] - S.u[i - 1]) > CRACK) S.hit[i] = true;
          S.peak = Math.max(S.peak, Math.abs(S.u[N]));
        }
      }
      draw(gx);
    });
    draw(0);

    const bag = new AbortController();
    const on = (type, fn) => svg.addEventListener(type, fn, { signal: bag.signal });
    const point = (e) => { const r = svg.getBoundingClientRect(); return [((e.clientX - r.left) * 400) / r.width, ((e.clientY - r.top) * 340) / r.height]; };
    on("pointerdown", (e) => {
      const f = e.target.closest("[data-grab]");
      if (!f) return;
      const [px, py] = point(e), i = Math.max(1, Math.min(N, Math.round((GROUND - py) / STOREY)));
      S.drag = { i, from: px - S.u[i], x: S.u[i] };
      svg.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    on("pointermove", (e) => { if (S.drag) S.drag.x = Math.max(-75, Math.min(75, point(e)[0] - S.drag.from)); });
    const end = () => { S.drag = null; };
    on("pointerup", end); on("pointercancel", end);
    return () => { stop(); bag.abort(); };
  }, []);

  const start = () => { const S = sim.current; S.hit.fill(false); S.peak = 0; S.t = 0; S.power = power; setShaking(true); };
  const choose = (on) => { const S = sim.current; S.kind = on ? "fit" : "bare"; S.hit.fill(false); S.t = null; setShaking(false); setFit(on); };
  const cut = peak.bare && peak.fit ? Math.round((1 - peak.fit / peak.bare) * 100) : null;
  const top = Math.max(peak.bare, peak.fit, 1);

  return (
    <article className="play-card" aria-labelledby="quake-title">
      <h3 id="quake-title" className="text-2xl font-semibold text-forest-900">Shake a building</h3>
      <p className="mt-2 text-forest-700">Pull any floor sideways and let go. Then run an earthquake, add the retrofit and run it again.</p>
      <svg ref={root} viewBox="0 0 400 340" className="mt-5 w-full select-none bg-ivory-50" role="img" aria-label="A five-storey building that sways when pulled or shaken">
        <g data-ground="">
          <path d="M20 300H380" className="stroke-forest-900" strokeWidth="2" />
          <path d="M20 300h360v16H20z" className="fill-ivory-200" />
        </g>
        {Array.from({ length: N }, (_, i) => <path key={`b${i}`} data-brace="" className="fill-none stroke-teal-600 transition-opacity duration-300" strokeWidth="3" style={{ opacity: fit ? 1 : 0 }} />)}
        {Array.from({ length: N }, (_, i) => <path key={`w${i}`} data-wall="" className="fill-none stroke-forest-700" strokeWidth="5" />)}
        {Array.from({ length: N }, (_, i) => (
          <path key={`c${i}`} data-crack="" d="M-2 -18l7 10-9 8 10 9-6 10M146 -16l-8 9 9 9-10 8 5 9" className="fill-none stroke-earth-700 transition-opacity duration-150" strokeWidth="2.5" style={{ opacity: 0 }} />
        ))}
        {Array.from({ length: N }, (_, i) => {
          const y = GROUND - (i + 1) * STOREY;
          return (
            <g key={`f${i}`} data-floor="">
              <rect x="-5" y={y - 5} width={BAY + 10} height="10" className="fill-forest-900" />
              <rect data-grab="" x="-14" y={y - 14} width={BAY + 28} height={STOREY - 2} fill="transparent" className="cursor-grab touch-none active:cursor-grabbing" />
            </g>
          );
        })}
      </svg>
      <div className="mt-5 grid gap-5">
        <div className="grid grid-cols-2" role="group" aria-label="Building type">
          {[[false, "Before retrofit"], [true, "After retrofit"]].map(([v, label]) => (
            <button key={label} type="button" aria-pressed={fit === v} onClick={() => choose(v)} className={`min-h-11 border border-forest-900 px-3 text-[0.9375rem] font-medium transition-colors ${fit === v ? "bg-forest-900 text-ivory-50" : "text-forest-900 hover:bg-ivory-200"}`}>{label}</button>
          ))}
        </div>
        <label className="block text-[0.9375rem] font-medium text-forest-900">
          Strength of shaking
          <input type="range" min="20" max="100" value={power} disabled={shaking} onChange={(e) => setPower(+e.target.value)} onPointerUp={() => setPeak({ bare: 0, fit: 0 })} onKeyUp={() => setPeak({ bare: 0, fit: 0 })} className="play-range mt-2" />
        </label>
        <button type="button" onClick={start} disabled={shaking} className="min-h-11 bg-teal-600 px-5 font-medium text-ivory-50 transition-colors hover:bg-teal-700 disabled:opacity-60">{shaking ? "Shaking…" : "Start earthquake"}</button>
        <dl className="grid gap-2 text-sm">
          {[["bare", "Before", "bg-earth-500"], ["fit", "After", "bg-teal-600"]].map(([id, label, color]) => (
            <div key={id} className="grid grid-cols-[4rem_1fr] items-center gap-3">
              <dt className="text-forest-700">{label}</dt>
              <dd className="h-3 bg-ivory-200">
                <span className={`block h-full origin-left transition-transform duration-500 ${color}`} style={{ transform: `scaleX(${peak[id] / top})` }} />
                <span className="sr-only">{peak[id] ? `Roof sway ${Math.round((peak[id] / top) * 100)}% of the larger result` : "Not tested yet"}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className="-mt-2 text-sm text-forest-700" aria-live="polite">{cut === null ? "Run both buildings to compare how far the roof sways." : `Same earthquake: the retrofit cut roof sway by ${cut}%.`}</p>
      </div>
      <p className="mt-5 text-sm text-forest-500">Simplified model with exaggerated movement, not for design.</p>
    </article>
  );
}
