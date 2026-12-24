"use client";

import { useEffect, useRef, useState } from "react";
import path from "@/data/rasuwa-path.json";
import { createTerrain, decode, TRISHULI } from "./terrain-gl";
import { runLoop, prefersStill } from "./loop";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/**
 * Scroll story: the flood runs down a 3D relief of the Bhote Koshi and Trishuli
 * valleys as the steps pass. The steps are plain text and read without WebGL.
 */
export default function FloodStory({ steps, afterId }) {
  const canvas = useRef(null), list = useRef(null), tags = useRef([]), front = useRef(null), turn = useRef(0);
  const [state, setState] = useState("loading");
  const [active, setActive] = useState(0);

  useEffect(() => {
    let stop = () => {}, gone = false, gl = null;
    const el = canvas.current, bag = new AbortController();
    const cards = [...list.current.children];
    // Position in the story: 2.4 is 40% of the way from step 2 to step 3.
    const where = () => {
      const line = window.innerHeight * (window.innerWidth >= 1024 ? 0.55 : 0.8);
      const at = cards.map((c) => c.firstElementChild.getBoundingClientRect().top - line);
      let i = at.findIndex((v) => v > 0);
      if (i === 0) return 0;
      if (i < 0) i = cards.length;
      const a = at[i - 1], b = i < cards.length ? at[i] : a + 1;
      return i - 1 + (i < cards.length ? clamp(-a / (b - a), 0, 1) : 0);
    };
    const onScroll = () => setActive(Math.floor(where()));
    window.addEventListener("scroll", onScroll, { passive: true, signal: bag.signal });
    onScroll();

    const start = () => fetch("/data/rasuwa-relief.bin", { signal: bag.signal })
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then((buf) => {
        if (gone) return;
        gl = createTerrain(el, decode(new Uint8Array(buf)), TRISHULI, path);
        if (!gl) { setState("off"); return; }
        const still = prefersStill();
        const stops = steps.map((s, i) => (i === 0 ? 0 : i === steps.length - 1 ? 1 : gl.fraction(s.lon, s.lat)));
        const spots = stops.map((t) => gl.along(t));
        const view = (i) => {
          const wide = el.clientWidth >= 1024, last = i === steps.length - 1, near = i < 5;
          const fit = wide ? 1 : clamp(1 / (el.clientWidth / el.clientHeight), 0.7, 1.2) * (last ? 0.9 : 1.02);
          return {
            yaw: near ? -0.75 + i * 0.12 : -0.1, pitch: last ? 1.0 : 0.82,
            dist: (last ? 3.5 : near ? 1.6 : 1.9) * fit,
            cx: last ? 0 : spots[i][0], cz: last ? 0 : spots[i][2],
            ox: wide ? 0.3 : 0, oy: wide ? 0 : -0.12,
          };
        };
        const cur = view(0);
        let lit = 0, drag = null, seen = 0;
        const on = (type, fn) => el.addEventListener(type, fn, { signal: bag.signal });
        on("pointerdown", (e) => { drag = e.clientX; el.setPointerCapture(e.pointerId); });
        on("pointermove", (e) => { if (drag !== null) { turn.current += (e.clientX - drag) * 0.006; drag = e.clientX; } });
        const end = () => { drag = null; };
        on("pointerup", end); on("pointercancel", end);
        on("keydown", (e) => {
          const d = { ArrowLeft: -0.2, ArrowRight: 0.2 }[e.key];
          if (d) { e.preventDefault(); turn.current += d; }
        });
        gl.resize();
        const ro = new ResizeObserver(() => gl.resize());
        ro.observe(el);
        const halt = runLoop(el, (dt, now) => {
          const w = where(), i = Math.floor(w), j = Math.min(i + 1, steps.length - 1);
          if (i !== seen) { seen = i; turn.current = 0; }
          // Rest at each place while its card is read, then run on to the next.
          const run = clamp((w - i - 0.5) / 0.5, 0, 1), go = run * run * (3 - 2 * run);
          const goal = view(i), k = still ? 1 : 1 - Math.exp(-dt * 2.6);
          goal.yaw += turn.current;
          for (const q of Object.keys(goal)) cur[q] += (goal[q] - cur[q]) * (drag !== null && q === "yaw" ? 0.35 : k);
          lit += ((still ? stops[i] : stops[i] + (stops[j] - stops[i]) * go) - lit) * (still ? 1 : 1 - Math.exp(-dt * 6));
          gl.draw(cur, lit, still ? 0 : (now / 1000) % 1000);
          const put = (n, p) => { const [x, y] = gl.project(p); n.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; };
          put(front.current, gl.along(lit));
          tags.current.forEach((n, m) => n && put(n, spots[m]));
        });
        stop = () => { halt(); ro.disconnect(); };
        setState("on");
      })
      .catch(() => { if (!gone) setState("off"); });
    // Load only when the reader gets close.
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); start(); } }, { rootMargin: "600px" });
    io.observe(el);
    return () => { gone = true; io.disconnect(); bag.abort(); stop(); gl?.dispose(); };
  }, [steps]);

  return (
    <section aria-labelledby="story-title" className="on-dark bg-forest-900 text-ivory-50">
      <div className="mx-auto max-w-site px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <h2 id="story-title" className="text-[2rem] font-semibold leading-[1.12] sm:text-[2.75rem]">Follow the flood</h2>
        <p className="mt-5 max-w-[38rem] text-lg leading-relaxed text-ivory-50/85">
          Scroll to follow the water from the mountain to Devghat. You can also drag the land sideways to look around.
        </p>
        <a href={`#${afterId}`} className="mt-5 inline-block text-[0.9375rem] font-medium text-sage-300 underline decoration-sage-300/40 underline-offset-4 hover:text-ivory-50">Skip to the article</a>
      </div>
      <div className="relative">
        <div className="sticky top-16 z-10 h-[42svh] overflow-hidden border-b border-forest-700 bg-forest-900 lg:top-[4.5rem] lg:z-0 lg:h-[calc(100svh-4.5rem)] lg:border-0">
          <canvas
            ref={canvas}
            tabIndex={state === "on" ? 0 : -1}
            role="application"
            aria-label="3D relief of the Bhote Koshi and Trishuli valleys with the flood path. Drag, or use the left and right arrow keys, to turn it."
            className={`absolute inset-0 h-full w-full cursor-grab touch-pan-y transition-opacity duration-700 active:cursor-grabbing ${state === "on" ? "opacity-100" : "opacity-0"}`}
          />
          {state === "off" && <div className="topo-texture absolute inset-0 opacity-30" aria-hidden="true" />}
          <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${state === "on" ? "" : "invisible"}`}>
            <span ref={front} className="story-front" />
            {steps.map((s, i) => s.place && (
              <span key={s.place} ref={(n) => { tags.current[i] = n; }} className={`story-tag ${i === active ? "is-now" : i < active && i !== 1 && !(i === 0 && active > 4) ? "is-past" : ""}`}>
                <span>{s.place}</span>
              </span>
            ))}
          </div>
        </div>
        <ol ref={list} className="pointer-events-none relative mx-auto max-w-site px-5 sm:px-8 lg:-mt-[calc(100svh-4.5rem)] lg:px-12">
          {steps.map((s, i) => (
            <li key={s.title} className="flex min-h-[56svh] items-start py-6 lg:min-h-[92svh] lg:items-center">
              <div className={`pointer-events-auto w-full border-l-2 bg-forest-900/90 py-2 pl-5 transition-colors duration-300 lg:w-[25rem] lg:p-7 ${i === active ? "border-earth-500" : "border-forest-700"}`}>
                <p className="font-display text-lg font-semibold text-sage-300">
                  {s.time}{s.place && `, ${s.place}`}
                </p>
                <h3 className="mt-2 text-[1.625rem] font-semibold leading-tight">{s.title}</h3>
                <p className="mt-4 leading-relaxed text-ivory-50/90">{s.text}</p>
                {s.evidence && <p className="mt-4 text-sm leading-snug text-forest-300">{s.evidence}</p>}
                {i === steps.length - 1 && (
                  <a href={`#${afterId}`} className="mt-5 inline-flex min-h-11 items-center bg-ivory-50 px-5 font-medium text-forest-900 hover:bg-ivory-200">Read the full reconstruction</a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
      <p className="mx-auto max-w-site px-5 py-8 text-sm leading-relaxed text-forest-300 sm:px-8 lg:px-12">
        Times are Nepal time. The river path is traced from elevation data and heights are exaggerated. The source position is approximate, and the moving water shows the order of places, not the real speed or width of the flood. Terrain: Terrain Tiles, AWS Open Data. Places: © OpenStreetMap contributors.
      </p>
    </section>
  );
}
