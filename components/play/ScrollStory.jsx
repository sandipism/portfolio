"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { runLoop, prefersStill } from "./loop";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/**
 * Scroll story over a 3D relief or a flat map: a sticky scene, and plain-text steps that also
 * read without WebGL.
 *
 * steps: {kicker, title, text, evidence, href, link}. labels: {name, look(active)}.
 * scene: {file, start(canvas, bytes, steps)}; start returns null or
 *   {gl, spots, front, view(from, el, to, share), at(from, to, share)}, where at
 *   gives {upto, fx} on the way between two steps. Optional trail(upto) gives
 *   {past, now, car}: finished lines and the one being drawn, as scene points,
 *   and whether it is driven rather than flown.
 */
export default function ScrollStory({ steps, labels, scene, afterId, title, intro, note, canvasLabel, more, skip = "Skip to the article" }) {
  const canvas = useRef(null), list = useRef(null), tags = useRef([]), front = useRef(null), lines = useRef([]), turn = useRef(0);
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

    const start = () => fetch(scene.file, { signal: bag.signal })
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then((buf) => {
        if (gone) return;
        const show = scene.start(el, buf, steps);
        if (!show) { setState("off"); return; }
        gl = show.gl;
        const still = prefersStill(), view = (...a) => show.view(a[0], el, a[1], a[2]);
        const cur = view(0);
        const lit = show.at(0, 0, 0);
        let drag = null, seen = 0;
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
          if (!el.isConnected) return; // page left, clean-up still to run
          const w = where(), i = Math.floor(w), j = Math.min(i + 1, steps.length - 1);
          if (i !== seen) { seen = i; turn.current = 0; }
          // Rest at each place while its card is read, then run on to the next.
          const run = clamp((w - i - 0.5) / 0.5, 0, 1), go = run * run * (3 - 2 * run);
          const goal = view(i, j, still ? 0 : go), k = still ? 1 : 1 - Math.exp(-dt * 2.6);
          goal.yaw += turn.current;
          for (const q of Object.keys(goal)) cur[q] += (goal[q] - cur[q]) * (drag !== null && q === "yaw" ? 0.35 : k);
          const to = show.at(i, j, still ? 0 : go), e = still ? 1 : 1 - Math.exp(-dt * 6);
          lit.upto += (to.upto - lit.upto) * e;
          for (const q of Object.keys(to.fx)) lit.fx[q] += (to.fx[q] - lit.fx[q]) * e;
          gl.draw(cur, lit.upto, still ? 0 : (now / 1000) % 1000, lit.fx);
          const put = (n, p) => { const [x, y] = gl.project(p); n.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; };
          if (show.front) put(front.current, gl.along(lit.upto));
          if (show.trail) {
            const { past, now, car } = show.trail(lit.upto);
            const flat = (p) => p.map((q) => gl.project(q).map((v) => v.toFixed(1)).join(" ")).join("L");
            lines.current[0].setAttribute("d", past.map((p) => `M${flat(p)}`).join(""));
            lines.current[1].setAttribute("d", now.length ? `M${flat(now)}` : "");
            const [x, y] = now.length ? gl.project(now.at(-1)) : [-99, -99];
            const [px, py] = now.length > 2 ? gl.project(now.at(-3)) : [x, y];
            const face = (Math.atan2(y - py, x - px) * 180) / Math.PI;
            lines.current[2].dataset.by = car ? "car" : "plane";
            lines.current[2].setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${face.toFixed(1)})`);
          }
          tags.current.forEach((n, m) => n && put(n, show.spots[m]));
        });
        stop = () => { halt(); ro.disconnect(); };
        setState("on");
      })
      .catch(() => { if (!gone) setState("off"); });
    // Load only when the reader gets close.
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); start(); } }, { rootMargin: "600px" });
    io.observe(el);
    return () => { gone = true; io.disconnect(); bag.abort(); stop(); gl?.dispose(); };
  }, [steps, scene]);

  return (
    <section aria-labelledby="story-title" className="on-dark bg-forest-900 text-ivory-50">
      <div className="mx-auto max-w-site px-5 py-14 sm:px-8 lg:px-12 lg:py-20">
        <h2 id="story-title" className="text-[2rem] font-semibold leading-[1.12] sm:text-[2.75rem]">{title}</h2>
        <p className="mt-5 max-w-[38rem] text-lg leading-relaxed text-ivory-50/85">
          {intro}
        </p>
        <a href={`#${afterId}`} className="mt-5 inline-block text-[0.9375rem] font-medium text-sage-300 underline decoration-sage-300/40 underline-offset-4 hover:text-ivory-50">{skip}</a>
      </div>
      <div className="relative">
        <div className="sticky top-16 z-10 h-[42svh] overflow-hidden border-b border-forest-700 bg-forest-900 lg:top-[4.5rem] lg:z-0 lg:h-[calc(100svh-4.5rem)] lg:border-0">
          <canvas
            ref={canvas}
            tabIndex={state === "on" ? 0 : -1}
            role="application"
            aria-label={canvasLabel}
            className={`absolute inset-0 h-full w-full cursor-grab touch-pan-y transition-opacity duration-700 active:cursor-grabbing ${state === "on" ? "opacity-100" : "opacity-0"}`}
          />
          {state === "off" && <div className="topo-texture absolute inset-0 opacity-30" aria-hidden="true" />}
          <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${state === "on" ? "" : "invisible"}`}>
            <svg className="story-trail">
              <path ref={(n) => { lines.current[0] = n; }} />
              <path ref={(n) => { lines.current[1] = n; }} />
              {/* A plane and a car seen from above, facing right */}
              <g ref={(n) => { lines.current[2] = n; }} transform="translate(-99 -99)">
                <path className="by-plane" d="M17 0C17-1.6 14-2.4 11-2.4H5L-3-13H-6.5L-2.5-2.4H-9L-12.5-6.5H-15L-13 0L-15 6.5H-12.5L-9 2.4H-2.5L-6.5 13H-3L5 2.4H11C14 2.4 17 1.6 17 0Z" />
                <g className="by-car">
                  <rect x="-13" y="-7" width="26" height="14" rx="4.5" />
                  <path className="glass" d="M3.5-5.2L7.5-4.2V4.2L3.5 5.2ZM-6.5-4.8L-9.5-4V4L-6.5 4.8Z" />
                </g>
              </g>
            </svg>
            <span ref={front} className="story-front" />
            {labels.map((q, i) => (
              <span key={q.name} ref={(n) => { tags.current[i] = n; }} className={`story-tag ${q.look(active)}`}>
                <span>{q.name}</span>
              </span>
            ))}
          </div>
        </div>
        <ol ref={list} className="pointer-events-none relative mx-auto max-w-site px-5 sm:px-8 lg:-mt-[calc(100svh-4.5rem)] lg:px-12">
          {steps.map((s, i) => (
            <li key={s.title} className="flex min-h-[56svh] items-start py-6 lg:min-h-[92svh] lg:items-center">
              <div className={`pointer-events-auto w-full border-l-2 bg-forest-900/90 py-2 pl-5 transition-colors duration-300 lg:w-[25rem] lg:p-7 ${i === active ? "border-earth-500" : "border-forest-700"}`}>
                <p className="font-display text-lg font-semibold text-sage-300">
                  {s.kicker}
                </p>
                <h3 className="mt-2 text-[1.625rem] font-semibold leading-tight">{s.title}</h3>
                <p className="mt-4 leading-relaxed text-ivory-50/90">{s.text}</p>
                {s.evidence && <p className="mt-4 text-sm leading-snug text-forest-300">{s.evidence}</p>}
                {s.href && (
                  <Link href={s.href} className="mt-4 inline-block text-[0.9375rem] font-medium text-sage-300 underline decoration-sage-300/40 underline-offset-4 hover:text-ivory-50">
                    {s.link}<span className="sr-only">: {s.title}</span>
                  </Link>
                )}
                {i === steps.length - 1 && (
                  <a href={`#${afterId}`} className="mt-5 inline-flex min-h-11 items-center bg-ivory-50 px-5 font-medium text-forest-900 hover:bg-ivory-200">{more}</a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
      <p className="mx-auto max-w-site px-5 py-8 text-sm leading-relaxed text-forest-300 sm:px-8 lg:px-12">
        {note}
      </p>
    </section>
  );
}
