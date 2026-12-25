"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createTerrain, decode, locate } from "./terrain-gl";
import { runLoop, prefersStill } from "./loop";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const btn = "min-h-11 border border-forest-300/60 bg-forest-900/80 px-4 text-sm font-medium text-ivory-50 transition-colors hover:border-ivory-50 hover:bg-forest-800";

/** Draggable 3D relief of Nepal and the Himalaya with the project places pinned on it. */
export default function HimalayaHero({ places, children }) {
  const wrap = useRef(null), canvas = useRef(null), pins = useRef({}), api = useRef(null);
  const [state, setState] = useState("loading");
  const [picked, setPicked] = useState(null);

  useEffect(() => {
    let stop = () => {}, gone = false, gl = null;
    const el = canvas.current;
    const bag = new AbortController();
    fetch("/data/himalaya-relief.bin", { signal: bag.signal })
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then((buf) => {
        if (gone) return;
        const h = decode(new Uint8Array(buf));
        gl = createTerrain(el, h);
        if (!gl) { setState("off"); return; }
        const still = prefersStill();
        const spots = places.map((p) => ({ id: p.id, at: locate(h, p.lon, p.lat) }));
        const home = () => {
          const wide = wrap.current.clientWidth >= 1024;
          return { yaw: -0.38, pitch: 0.62, dist: wide ? 3.15 : 4.1 / clamp(el.clientWidth / el.clientHeight, 0.9, 1.6), cx: 0, cz: 0, ox: wide ? 0.38 : 0, oy: wide ? 0.02 : 0 };
        };
        const cur = home(), goal = home();
        let touched = false, spin = 0, drag = null, t = 0;
        if (!still) { cur.yaw = -1.1; cur.dist += 1.2; }

        api.current = {
          go(id) {
            touched = true; spin = 0;
            const face = Math.PI * 2 * Math.round((goal.yaw + 0.38) / (Math.PI * 2)); // turn back to the south the short way
            const s = spots.find((q) => q.id === id), base = home();
            if (s) Object.assign(goal, { cx: s.at[0], cz: s.at[2], dist: base.dist * 0.6, pitch: 0.72, yaw: base.yaw + face });
            else Object.assign(goal, base, { yaw: base.yaw + face });
          },
        };
        const on = (type, fn) => el.addEventListener(type, fn, { signal: bag.signal });
        on("pointerdown", (e) => { drag = { x: e.clientX, y: e.clientY }; touched = true; spin = 0; el.setPointerCapture(e.pointerId); });
        on("pointermove", (e) => {
          if (!drag) return;
          const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
          drag = { x: e.clientX, y: e.clientY };
          goal.yaw += dx * 0.0065; spin = dx * 0.0065;
          if (e.pointerType === "mouse") goal.pitch = clamp(goal.pitch + dy * 0.004, 0.25, 1.35);
        });
        const end = () => { drag = null; };
        on("pointerup", end); on("pointercancel", end);
        on("keydown", (e) => {
          const k = { ArrowLeft: [-0.2, 0], ArrowRight: [0.2, 0], ArrowUp: [0, 0.12], ArrowDown: [0, -0.12] }[e.key];
          if (!k) return;
          e.preventDefault(); touched = true;
          goal.yaw += k[0]; goal.pitch = clamp(goal.pitch + k[1], 0.25, 1.35);
        });
        gl.resize();
        const ro = new ResizeObserver(() => {
          if (!el.isConnected) return; // page left, clean-up still to run
          gl.resize();
          const b = home(); goal.ox = b.ox; goal.oy = b.oy;
          if (!touched) goal.dist = b.dist;
        });
        ro.observe(el);
        const halt = runLoop(el, (dt) => {
          t += dt;
          if (!drag && Math.abs(spin) > 1e-4) { goal.yaw += spin; spin *= Math.exp(-dt * 3.2); }
          const sway = touched || still ? 0 : Math.sin(t * 0.35) * 0.16;
          const k = still ? 1 : 1 - Math.exp(-dt * (drag ? 18 : 3.6));
          for (const q of Object.keys(goal)) cur[q] += (goal[q] + (q === "yaw" ? sway : 0) - cur[q]) * k;
          gl.draw(cur);
          for (const s of spots) {
            const n = pins.current[s.id];
            if (!n) continue;
            const [x, y] = gl.project(s.at);
            n.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
          }
        });
        stop = () => { halt(); ro.disconnect(); };
        setState("on");
      })
      .catch(() => { if (!gone) setState("off"); });
    return () => { gone = true; bag.abort(); stop(); gl?.dispose(); };
  }, [places]);

  const choose = (id) => { setPicked(id); api.current?.go(id); };
  const step = (d) => {
    const i = places.findIndex((p) => p.id === picked);
    choose(places[(i + d + places.length) % places.length].id);
  };
  const place = places.find((p) => p.id === picked);

  return (
    <div ref={wrap} className="relative lg:min-h-[46rem]">
      <div className="pointer-events-none relative z-10 mx-auto max-w-site px-5 pt-12 sm:px-8 sm:pt-16 lg:px-12 lg:pt-20">
        <div className="pointer-events-auto max-w-[29rem]">{children}</div>
      </div>
      <div className="relative h-[21rem] overflow-hidden sm:h-[30rem] lg:absolute lg:inset-0 lg:h-auto">
        <canvas
          ref={canvas}
          tabIndex={0}
          role="application"
          aria-label="3D relief of Nepal and the Himalaya. Drag, or use the arrow keys, to turn it. Project places follow as buttons."
          className={`absolute inset-0 h-full w-full cursor-grab touch-pan-y transition-opacity duration-700 active:cursor-grabbing ${state === "on" ? "opacity-100" : "opacity-0"}`}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 hidden w-[58%] bg-linear-to-r from-forest-900 from-55% to-transparent lg:block" />
        {state === "off" && <div className="topo-texture absolute inset-0 opacity-30" aria-hidden="true" />}
        {state === "on" && places.map((p) => (
          <button
            key={p.id}
            ref={(n) => { pins.current[p.id] = n; }}
            type="button"
            onClick={() => choose(p.id)}
            aria-pressed={p.id === picked}
            className={`play-pin group absolute left-0 top-0 ${p.id === picked ? "is-on z-20" : "z-10 hover:z-20 focus-visible:z-20"}`}
          >
            <span className="play-pin-stem" aria-hidden="true" />
            <span className="play-pin-name">{p.name}</span>
          </button>
        ))}
      </div>
      <div className="pointer-events-none relative z-20 mx-auto max-w-site px-5 pb-8 sm:px-8 lg:absolute lg:inset-x-0 lg:bottom-0 lg:px-12">
        <div className="pointer-events-auto flex flex-col gap-4 lg:ml-auto lg:w-[25rem]">
          {place && (
            <div className="border border-forest-700 bg-forest-900/95 p-5" aria-live="polite">
              <p className="font-display text-lg font-semibold">{place.name}</p>
              <ul className="mt-3 space-y-3">
                {place.projects.map((q) => (
                  <li key={q.href}>
                    <Link href={q.href} className="text-[0.9375rem] font-medium leading-snug text-sage-300 underline decoration-sage-300/40 underline-offset-4 hover:text-ivory-50">{q.title}</Link>
                    <span className="block text-sm text-forest-300">{q.period}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {state === "on" && (
            <div className="flex flex-wrap items-center gap-2">
              <button type="button" className={btn} onClick={() => step(1)}>{place ? "Next place" : "Tour my projects"}</button>
              {place && <button type="button" className={btn} onClick={() => choose(null)}>Whole view</button>}
              {!place && <p className="text-sm text-forest-300">Drag to turn the land. Heights are exaggerated.</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
