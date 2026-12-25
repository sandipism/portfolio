"use client";

import { careerSteps } from "@/data/careerStory";
import { locations } from "@/data/locations";
import ScrollStory from "./ScrollStory";
import { createFlatMap, place } from "./flat-map";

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
const LEG = 36;

// Districts to light up for each place. Names as in public/data/nepal-map.json.
const DISTRICTS = {
  valley: ["Kathmandu", "Lalitpur", "Bhaktapur"],
  surkhet: ["Surkhet"],
  nuwakot: ["Nuwakot"],
  pokhara: ["Kaski"],
  kawasoti: ["Nawalparasi East"],
  biratnagar: ["Morang"],
  rasuwagadhi: ["Rasuwa"],
};
const at = Object.fromEntries(ids.map((id) => [id, place(PLACES[id].lon, PLACES[id].lat)]));
// Trips under about 90 km go by car, longer ones by plane.
const byCar = route.slice(1).map((id, k) => Math.hypot(at[id][0] - at[route[k]][0], at[id][1] - at[route[k]][1]) < 0.8);
// Each leg curves to one side, so a trip there and back shows as two lines.
const legs = route.slice(1).map((id, k) => {
  const a = at[route[k]], b = at[id], vx = b[0] - a[0], vy = b[1] - a[1];
  return Array.from({ length: LEG + 1 }, (_, n) => {
    const t = n / LEG, bow = Math.sin(Math.PI * t) * 0.17;
    return [a[0] + vx * t + vy * bow, a[1] + vy * t - vx * bow];
  });
});
// A stop that covers two places keeps the first one lit until it ends.
const hold = route.map((id, k) => Math.max(k, ...careerSteps.map((q, i) => (q.at.length > 1 && rest[i] === k + 1 && q.at[0] === id ? k + 1 : k))));
/** How strongly each district shows as visited and as the current one. */
const lit = (upto, all) => {
  const out = {};
  route.forEach((id, k) => {
    const been = clamp((upto - k) / 0.12 + 1, 0, 1), now = Math.max(been * all, Math.min(been, clamp(1 - (upto - hold[k]) / 0.12, 0, 1)));
    for (const d of DISTRICTS[id]) out[d] = [Math.max(out[d]?.[0] || 0, been), Math.max(out[d]?.[1] || 0, now)];
  });
  return out;
};

const rests = (i, el) => {
  const w = el.clientWidth, hgt = el.clientHeight, wide = w >= 1024;
  const base = { yaw: 0, ox: wide ? 0.66 : 0.5, oy: 0.5, fit: wide ? Math.min(w * 0.6, hgt * 1.5) : Math.min(w * 0.94, hgt * 1.5) };
  if (i === LAST) return { ...base, zoom: Math.log(7.5), cx: 0, cy: 0 };
  const spots = careerSteps[i].at.map((id) => at[id]);
  const mid = (k) => spots.reduce((sum, p) => sum + p[k], 0) / spots.length;
  const near = { nuwakot: 1.15, rasuwagadhi: 2.1 }[careerSteps[i].at[0]];
  return { ...base, zoom: Math.log(near || (spots.length > 1 && !wide ? 4.4 : 3.4)), cx: clamp(mid(0), -1.9, 2.35), cy: clamp(mid(1), -1, 1.45) };
};

const scene = {
  file: "/data/nepal-map.json",
  start(canvas, buf) {
    const gl = createFlatMap(canvas, JSON.parse(new TextDecoder().decode(buf)), lit);
    if (!gl) return null;
    return {
      gl, spots: ids.map((id) => at[id]), front: false,
      // The view travels along, pulls back on flights and closes in on drives.
      view(i, el, j = i, share = 0) {
        const a = rests(i, el), b = rests(j, el), out = {};
        for (const k of Object.keys(a)) out[k] = a[k] + (b[k] - a[k]) * share;
        const far = Math.hypot(b.cx - a.cx, b.cy - a.cy), drive = far > 0 && far < 0.8 && rest[j] === rest[i] + 1;
        out.zoom += Math.sin(Math.PI * share) * (drive ? -0.75 : Math.min(0.55, far * 0.2));
        return out;
      },
      at: (i, j, share) => ({
        upto: rest[i] + (rest[j] - rest[i]) * share,
        fx: { all: (i === LAST ? 1 : 0) + (j === LAST && i !== LAST ? share : 0) },
      }),
      trail(upto) {
        const k = clamp(Math.floor(upto + 0.002), 0, legs.length), f = clamp(upto - k, 0, 1);
        const past = legs.slice(0, k);
        if (k === legs.length || f < 0.004) return { past, now: [] };
        const n = f * LEG, q = Math.floor(n), leg = legs[k], a = leg[q], b = leg[Math.min(q + 1, LEG)];
        return { past, car: byCar[k], now: [...leg.slice(0, q + 1), a.map((c, m) => c + (b[m] - c) * (n - q))] };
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
      intro="Scroll to follow my work across Nepal, from 2017 to today. Short trips go by car, long ones by plane, and each district lights up on arrival."
      canvasLabel="Flat map of Nepal with a route between the places I have worked. Drag, or use the left and right arrow keys, to move it."
      skip="Skip to the full list of roles"
      more="See every role in detail"
      note="Places are general locations, not project sites. District boundaries: BIPAD Portal, Government of Nepal. Rivers: Natural Earth."
    />
  );
}
