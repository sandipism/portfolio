"use client";

import { careerSteps } from "@/data/careerStory";
import { locations } from "@/data/locations";
import ScrollStory from "./ScrollStory";
import { createTerrain, decode, locate } from "./terrain-gl";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const PLACES = {
  valley: { ...locations.kathmandu, name: "Kathmandu Valley" },
  surkhet: { ...locations.surkhet, name: "Surkhet" },
  nuwakot: locations.nuwakot,
  pokhara: locations.pokhara,
  kawasoti: locations.kawasoti,
  biratnagar: locations.biratnagar,
  rasuwagadhi: locations.rasuwagadhi,
};
const ids = Object.keys(PLACES);
const LAST = careerSteps.length - 1;

// The places in the order the trail visits them, and where each step rests.
const route = [], rest = [];
for (const s of careerSteps) {
  for (const id of s.at) if (id !== route.at(-1)) route.push(id);
  rest.push(route.length - 1);
}
const LEG = 28;

const scene = {
  file: "/data/himalaya-relief.bin",
  start(canvas, buf) {
    const h = decode(new Uint8Array(buf));
    const gl = createTerrain(canvas, h);
    if (!gl) return null;
    const at = Object.fromEntries(ids.map((id) => [id, locate(h, PLACES[id].lon, PLACES[id].lat)]));
    // Each leg is an arc over the land; longer legs rise higher.
    const legs = route.slice(1).map((id, k) => {
      const a = at[route[k]], b = at[id], up = 0.05 + Math.hypot(b[0] - a[0], b[2] - a[2]) * 0.24;
      return Array.from({ length: LEG + 1 }, (_, n) => {
        const t = n / LEG;
        return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(Math.PI * t) * up, a[2] + (b[2] - a[2]) * t];
      });
    });
    const rests = (i, el) => {
      const wide = el.clientWidth >= 1024, aspect = el.clientWidth / el.clientHeight;
      const base = { yaw: -0.38 + i * 0.05, ox: wide ? 0.3 : 0, oy: wide ? 0 : -0.1 };
      if (i === LAST) return { ...base, yaw: -0.2, pitch: 0.8, dist: wide ? 2.35 : 2.9 / clamp(aspect, 0.9, 1.6), cx: 0, cz: 0.05 };
      const spots = careerSteps[i].at.map((id) => at[id]);
      const mid = (k) => spots.reduce((sum, p) => sum + p[k], 0) / spots.length;
      return { ...base, pitch: 0.68, dist: (spots.length > 1 ? (wide ? 1.4 : 1.65) : 1.2) * (wide ? 1 : clamp(1.15 / aspect, 0.9, 1.3)), cx: clamp(mid(0), -0.6, 0.5), cz: clamp(mid(2) - 0.05, -0.3, 0.2) };
    };
    return {
      gl, spots: ids.map((id) => at[id]), front: false,
      // The camera travels with the trail and pulls back on long legs.
      view(i, el, j = i, share = 0) {
        const a = rests(i, el), b = rests(j, el), out = {};
        for (const k of Object.keys(a)) out[k] = a[k] + (b[k] - a[k]) * share;
        out.dist += Math.sin(Math.PI * share) * Math.hypot(b.cx - a.cx, b.cz - a.cz) * 0.9;
        return out;
      },
      at: (i, j, share) => ({ upto: rest[i] + (rest[j] - rest[i]) * share, fx: {} }),
      trail(upto) {
        const k = clamp(Math.floor(upto + 0.002), 0, legs.length), f = clamp(upto - k, 0, 1);
        const past = legs.slice(0, k);
        if (k === legs.length || f < 0.004) return { past, now: [] };
        const n = f * LEG, q = Math.floor(n), leg = legs[k], a = leg[q], b = leg[Math.min(q + 1, LEG)];
        return { past, now: [...leg.slice(0, q + 1), a.map((c, m) => c + (b[m] - c) * (n - q))] };
      },
    };
  },
};

// Nuwakot and Kawasoti sit too close to their neighbours to be named in the
// final view of the whole country.
const labels = ids.map((id) => ({
  name: PLACES[id].name,
  look: (now) => {
    const on = now === LAST ? !["nuwakot", "kawasoti"].includes(id) : careerSteps[now].at.includes(id);
    const side = { biratnagar: " is-left", kawasoti: " is-low", valley: careerSteps[now].at.length > 1 ? " is-low" : "" }[id] || "";
    const small = now === LAST && ["pokhara", "rasuwagadhi"].includes(id) ? " is-minor" : "";
    return on ? `is-now${side}${small}` : "";
  },
}));
const cards = careerSteps.map((s) => ({ ...s, link: s.link || "Case study" }));

/** Roles and research from 2017 to today, flown in date order across Nepal. */
export default function CareerJourney({ afterId }) {
  return (
    <ScrollStory
      steps={cards} labels={labels} scene={scene} afterId={afterId}
      title="The work, place by place"
      intro="Scroll to follow my work across Nepal, from 2017 to today. You can also drag the land sideways to look around."
      canvasLabel="3D relief of Nepal with a trail between the places I have worked. Drag, or use the left and right arrow keys, to turn it."
      skip="Skip to the full list of roles"
      more="See every role in detail"
      note="Places are general locations, not project sites. Heights are exaggerated. Terrain: Terrain Tiles, AWS Open Data."
    />
  );
}
