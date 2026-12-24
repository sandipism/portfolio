"use client";

import { useMemo } from "react";
import path from "@/data/rasuwa-path.json";
import ScrollStory from "./ScrollStory";
import { createTerrain, decode, TRISHULI } from "./terrain-gl";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const scene = {
  file: "/data/rasuwa-relief.bin",
  start(canvas, buf, steps) {
    const gl = createTerrain(canvas, decode(new Uint8Array(buf)), TRISHULI, { rivers: [{ path }] });
    if (!gl) return null;
    const end = steps.length - 1;
    const stops = steps.map((s, i) => (i === 0 ? 0 : i === end ? 1 : gl.fraction(s.lon, s.lat)));
    const spots = stops.map((t) => gl.along(t));
    return {
      gl, spots, front: true,
      view(i, el) {
        const wide = el.clientWidth >= 1024, last = i === end, near = i < 5;
        const fit = wide ? 1 : clamp(1 / (el.clientWidth / el.clientHeight), 0.7, 1.2) * (last ? 0.9 : 1.02);
        return {
          yaw: near ? -0.75 + i * 0.12 : -0.1, pitch: last ? 1.0 : 0.82,
          dist: (last ? 3.5 : near ? 1.6 : 1.9) * fit,
          cx: last ? 0 : spots[i][0], cz: last ? 0 : spots[i][2],
          ox: wide ? 0.3 : 0, oy: wide ? 0 : -0.12,
        };
      },
      at: (i, j, share) => ({ upto: stops[i] + (stops[j] - stops[i]) * share, fx: {} }),
    };
  },
};

/** The Rasuwa flood of August 2026, from its source down to Devghat. */
export default function FloodStory({ steps, afterId }) {
  const cards = useMemo(() => steps.map((s) => ({ ...s, kicker: s.place ? `${s.time}, ${s.place}` : s.time })), [steps]);
  const labels = steps.filter((s) => s.place).map((s, i) => ({
    name: s.place,
    look: (now) => (i === now ? "is-now" : i < now && i !== 1 && !(i === 0 && now > 4) ? "is-past" : ""),
  }));
  return (
    <ScrollStory
      steps={cards} labels={labels} scene={scene} afterId={afterId}
      title="Follow the flood"
      intro="Scroll to follow the water from the mountain to Devghat. You can also drag the land sideways to look around."
      canvasLabel="3D relief of the Bhote Koshi and Trishuli valleys with the flood path. Drag, or use the left and right arrow keys, to turn it."
      more="Read the full reconstruction"
      note="Times are Nepal time. The river path is traced from elevation data and heights are exaggerated. The source position is approximate, and the moving water shows the order of places, not the real speed or width of the flood. Terrain: Terrain Tiles, AWS Open Data. Places: © OpenStreetMap contributors."
    />
  );
}
