"use client";

import rivers from "@/data/kathmandu-rivers.json";
import ScrollStory from "./ScrollStory";
import { createTerrain, locate, VALLEY } from "./terrain-gl";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// What each step shows, from 0 to 1. flood: how far the muddy water has run
// from the hills to the valley outlet.
const LOOKS = [
  { flood: 0 },
  { flood: 0.3, rain: 1 },
  { flood: 1, rain: 0.6 },
  { flood: 1, city: 1 },
  { flood: 1, room: 1, city: 0.35 },
  { flood: 0.54, basin: 1, rain: 0.35 },
  { flood: 0, rain: 0.8, city: 0.7 },
  { flood: 0, green: 1, room: 0.5 },
  { flood: 0 },
];
const FX = ["rain", "city", "room", "basin", "green"];
// Camera: centre (lon, lat), turn, tilt and distance.
const VIEWS = [
  [85.345, 27.68, -0.45, 0.72, 2.5],
  [85.36, 27.71, -0.25, 0.62, 2.1],
  [85.325, 27.69, -0.05, 0.85, 1.35],
  [85.335, 27.695, 0.15, 0.95, 1.35],
  [85.337, 27.69, 0.3, 0.9, 1.05],
  [85.36, 27.69, 0.1, 0.95, 2.6],
  [85.335, 27.69, -0.15, 0.7, 1.8],
  [85.35, 27.69, -0.4, 0.75, 2.0],
  [85.345, 27.68, -0.6, 0.7, 2.6],
];
const LABELS = [
  { name: "Kathmandu", lon: 85.317, lat: 27.71, steps: [0, 2, 3, 6, 8] },
  { name: "Lalitpur", lon: 85.3247, lat: 27.6588, steps: [2, 3] },
  { name: "Bhaktapur", lon: 85.4298, lat: 27.671, steps: [0, 3, 8] },
  { name: "Bagmati", lon: 85.352, lat: 27.703, steps: [4] },
  { name: "Bishnumati", lon: 85.3045, lat: 27.722, steps: [4] },
  { name: "Manohara", lon: 85.372, lat: 27.683, steps: [4] },
  { name: "Shivapuri hills", lon: 85.385, lat: 27.81, steps: [1, 5] },
  { name: "Phulchoki hills", lon: 85.392, lat: 27.597, steps: [1, 5] },
];

const scene = {
  file: "/data/kathmandu-valley.bin",
  start(canvas, buf) {
    const n = VALLEY.nx * VALLEY.ny;
    const h = Float32Array.from(new Uint16Array(buf, 0, n), (v) => v / 65535);
    const land = new Uint8Array(buf, n * 2, n);
    const cover = { built: Float32Array.from(land, (v) => (v & 127) / 127), inside: Float32Array.from(land, (v) => v >> 7) };
    const gl = createTerrain(canvas, h, VALLEY, { rivers, cover, rain: true });
    if (!gl) return null;
    const looks = LOOKS.map((q) => ({ upto: q.flood * 1.15, fx: Object.fromEntries(FX.map((k) => [k, q[k] || 0])) }));
    return {
      gl, spots: LABELS.map((q) => locate(h, q.lon, q.lat, VALLEY)), front: false,
      view(i, el) {
        const [lon, lat, yaw, pitch, dist] = VIEWS[i], wide = el.clientWidth >= 1024;
        const [cx, , cz] = locate(h, lon, lat, VALLEY);
        const fit = wide ? 1 : clamp(1.15 / (el.clientWidth / el.clientHeight), 0.8, 1.35);
        return { yaw, pitch, dist: dist * fit, cx, cz, ox: wide ? 0.3 : 0, oy: wide ? -0.15 : -0.25 };
      },
      at(i, j, share) {
        const a = looks[i], b = looks[j], mix = (p, q) => p + (q - p) * share;
        return { upto: mix(a.upto, b.upto), fx: Object.fromEntries(FX.map((k) => [k, mix(a.fx[k], b.fx[k])])) };
      },
    };
  },
};
const labels = LABELS.map((q) => ({ name: q.name, look: (now) => (q.steps.includes(now) ? "is-now" : "is-hidden") }));

/** The Kathmandu Valley in the September 2024 flood, one lesson at a time. */
export default function ValleyStory({ steps, afterId }) {
  return (
    <ScrollStory
      steps={steps} labels={labels} scene={scene} afterId={afterId}
      title="One valley, six lessons"
      intro="Scroll to bring the rain to the Kathmandu Valley and see what the 2024 flood showed. You can also drag the land sideways to look around."
      canvasLabel="3D relief of the Kathmandu Valley with its rivers. Drag, or use the left and right arrow keys, to turn it."
      more="Read the full article"
      note="An illustration of the article’s lessons, not a map of the areas that flooded. River widths, rain and heights are exaggerated. The hills that drain into the valley are traced from elevation data. Terrain: Terrain Tiles, AWS Open Data. Rivers and places: © OpenStreetMap contributors. Built-up land: © ESA WorldCover project 2021, contains modified Copernicus Sentinel data."
    />
  );
}
