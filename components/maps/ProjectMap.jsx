"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

// Interactive project map (Leaflet + markercluster), loaded only when the map
// scrolls near the viewport. Browser-only libraries are imported dynamically
// inside effects, so static export / SSR never touches `window`.
//
// Basemaps (see REDESIGN_PLAN.md "Basemap & licensing"):
//  - Default "Satellite + labels": Esri World Imagery with Esri reference
//    overlays (roads, boundaries & places). Google Hybrid is not used: Google
//    imagery is only licensed through its Map Tiles API (API key + session
//    tokens), and unofficial Google tile URLs are not permitted.
//  - "Streets": OpenStreetMap standard tiles.
const ESRI = "https://server.arcgisonline.com/ArcGIS/rest/services";
const BASEMAPS = {
  hybrid: {
    label: "Satellite + labels",
    layers: [
      [`${ESRI}/World_Imagery/MapServer/tile/{z}/{y}/{x}`, "Imagery © Esri, Maxar, Earthstar Geographics, and the GIS User Community"],
      [`${ESRI}/Reference/World_Transportation/MapServer/tile/{z}/{y}/{x}`, ""],
      [`${ESRI}/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}`, "Labels © Esri"],
    ],
  },
  streets: {
    label: "Streets",
    layers: [["https://tile.openstreetmap.org/{z}/{x}/{y}.png", "© <a href=\"https://www.openstreetmap.org/copyright\">OpenStreetMap</a> contributors"]],
  },
};

const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export default function ProjectMap({ data, mode = "full", className = "" }) {
  const full = mode === "full";
  const wrapRef = useRef(null);
  const mapEl = useRef(null);
  const mapRef = useRef(null);
  const LRef = useRef(null);
  const clusterRef = useRef(null);
  const markerById = useRef({});
  const [near, setNear] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | loading | ready | error
  const [active, setActive] = useState("all");
  const [highlight, setHighlight] = useState(null);
  const [nativeFull, setNativeFull] = useState(false);
  const [cssFull, setCssFull] = useState(false); // fallback when the Fullscreen API is unavailable
  const isFull = nativeFull || cssFull;
  const [wheel, setWheel] = useState(false);

  const projectsBySlug = useMemo(() => Object.fromEntries(data.projects.map((p) => [p.slug, p])), [data]);
  const visibleProjects = useMemo(
    () => data.projects.filter((p) => active === "all" || p.category === active),
    [data, active]
  );
  const visibleSlugs = useMemo(() => new Set(visibleProjects.map((p) => p.slug)), [visibleProjects]);
  const visiblePoints = useMemo(
    () => data.points.filter((pt) => pt.base || pt.projects.some((s) => visibleSlugs.has(s))),
    [data, visibleSlugs]
  );

  // 1. Lazy trigger
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver((e) => e[0].isIntersecting && (setNear(true), io.disconnect()), { rootMargin: "300px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // 2. Load Leaflet and create the map once
  useEffect(() => {
    if (!near || mapRef.current) return;
    let cancelled = false;
    setStatus("loading");
    (async () => {
      try {
        const L = (await import("leaflet")).default;
        await import("leaflet/dist/leaflet.css");
        window.L = L; // markercluster attaches to the global
        await import("leaflet.markercluster");
        await import("leaflet.markercluster/dist/MarkerCluster.css");
        if (cancelled || !mapEl.current) return;
        LRef.current = L;

        const map = L.map(mapEl.current, {
          scrollWheelZoom: false,
          zoomControl: false,
          minZoom: 5,
          maxZoom: 18,
          attributionControl: true,
        });
        map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
        L.control.zoom({ position: "topleft" }).addTo(map);

        const groups = {};
        Object.entries(BASEMAPS).forEach(([key, b]) => {
          groups[b.label] = L.layerGroup(
            b.layers.map(([url, attribution]) => L.tileLayer(url, { maxZoom: 19, attribution, crossOrigin: true }))
          );
          if (key === "hybrid") groups[b.label].addTo(map);
        });
        L.control.layers(groups, null, { position: "topright", collapsed: window.innerWidth < 640 }).addTo(map);
        L.control.scale({ imperial: false, position: "bottomleft" }).addTo(map);

        // Scroll-wheel zoom only after the visitor engages with the map.
        map.on("click focus", () => {
          map.scrollWheelZoom.enable();
          setWheel(true);
        });
        map.on("mouseout blur", () => {
          map.scrollWheelZoom.disable();
          setWheel(false);
        });

        clusterRef.current = L.markerClusterGroup({
          maxClusterRadius: 36,
          showCoverageOnHover: false,
          spiderfyOnMaxZoom: true,
          disableClusteringAtZoom: 12,
          iconCreateFunction: (c) =>
            L.divIcon({ html: `<span>${c.getChildCount()}</span>`, className: "pm-cluster", iconSize: [34, 34] }),
        }).addTo(map);

        mapRef.current = map;
        // Deep link: /portfolio?project=<slug>#project-map highlights a project.
        const slug = full ? new URLSearchParams(window.location.search).get("project") : null;
        if (slug && data.projects.some((p) => p.slug === slug)) setHighlight(slug);
        setStatus("ready");
      } catch (err) {
        console.error("Project map failed to load", err);
        if (!cancelled) setStatus("error");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [near, full, data]);

  // Clean up on unmount
  useEffect(() => () => mapRef.current?.remove(), []);

  const fitTo = useCallback(
    (points, maxZoom) => {
      const map = mapRef.current;
      const L = LRef.current;
      if (!map || !points.length) return;
      if (points.length === 1) map.setView([points[0].lat, points[0].lon], maxZoom ?? (full ? 9 : 10));
      else map.fitBounds(L.latLngBounds(points.map((p) => [p.lat, p.lon])), { padding: [48, 48], maxZoom: maxZoom ?? 10 });
    },
    [full]
  );

  // 3. (Re)draw markers when the filter or highlight changes
  useEffect(() => {
    if (status !== "ready") return;
    const L = LRef.current;
    const cluster = clusterRef.current;
    cluster.clearLayers();
    markerById.current = {};
    const hlPoints = highlight ? projectsBySlug[highlight]?.locationIds || [] : [];

    visiblePoints.forEach((pt) => {
      const projs = pt.projects.map((s) => projectsBySlug[s]).filter((p) => p && visibleSlugs.has(p.slug));
      const colors = [...new Set(projs.map((p) => p.color))];
      const ring =
        colors.length > 1
          ? `conic-gradient(${colors.map((c, i) => `${c} ${(i / colors.length) * 100}% ${((i + 1) / colors.length) * 100}%`).join(",")})`
          : colors[0] || data.base.color;
      const hl = hlPoints.includes(pt.id) ? " pm-hl" : "";
      const html = pt.base
        ? `<span class="pm-base${hl}" style="--ring:${ring}">${projs.length ? `<b>${projs.length}</b>` : ""}</span>`
        : `<span class="pm-pin${hl}" style="background:${ring}">${projs.length > 1 ? `<b>${projs.length}</b>` : ""}</span>`;
      const icon = L.divIcon({ html, className: "pm-icon", iconSize: pt.base ? [26, 26] : [22, 22] });

      const items = projs
        .map(
          (p) => `<li>
            <span class="pm-cat"><i style="background:${p.color}"></i>${esc(p.category)}</span>
            <strong>${esc(p.title)}</strong>
            <span>${esc(p.organization)}${p.developmentPartner ? ` · ${esc(p.developmentPartner)}` : ""}</span>
            ${p.role || p.period ? `<span>${[p.role, p.period].filter(Boolean).map(esc).join(" · ")}</span>` : ""}
            <a href="${esc(p.href)}">${p.href.startsWith("/blog") ? "Read article" : "View case study"} →</a>
          </li>`
        )
        .join("");
      const popup = `<div class="pm-popup">
        <p class="pm-loc">${esc(pt.name)}</p>
        <p class="pm-note">${pt.base ? "Professional base · " : ""}${esc(pt.precisionNote)}</p>
        ${items ? `<ul>${items}</ul>` : ""}
      </div>`;

      const marker = L.marker([pt.lat, pt.lon], { icon, title: `${pt.name}${pt.base ? " (professional base)" : ""}`, alt: pt.name, keyboard: true, riseOnHover: true });
      marker.bindPopup(popup, { maxWidth: 300, minWidth: 220, autoPanPadding: [24, 24] });
      cluster.addLayer(marker);
      markerById.current[pt.id] = marker;
    });

    if (highlight) {
      const pts = visiblePoints.filter((p) => hlPoints.includes(p.id));
      fitTo(pts, pts.length === 1 ? 10 : undefined);
      if (pts.length === 1) {
        const m = markerById.current[pts[0].id];
        cluster.zoomToShowLayer(m, () => m.openPopup());
      }
    } else {
      fitTo(visiblePoints);
    }
  }, [status, visiblePoints, visibleSlugs, projectsBySlug, highlight, data.base.color, fitTo, full]);


  // Fullscreen (native API, with a CSS fallback for browsers without it)
  useEffect(() => {
    const onChange = () => setNativeFull(document.fullscreenElement === wrapRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);
  useEffect(() => {
    const t = setTimeout(() => mapRef.current?.invalidateSize(), 120);
    if (!isFull) return () => clearTimeout(t);
    const onKey = (e) => e.key === "Escape" && setCssFull(false);
    document.addEventListener("keydown", onKey);
    return () => (clearTimeout(t), document.removeEventListener("keydown", onKey));
  }, [isFull]);
  const toggleFull = () => {
    const el = wrapRef.current;
    if (document.fullscreenElement) document.exitFullscreen();
    else if (cssFull) setCssFull(false);
    else if (el.requestFullscreen) el.requestFullscreen().catch(() => setCssFull(true));
    else setCssFull(true);
  };
  const reset = () => {
    setHighlight(null);
    mapRef.current?.closePopup();
    fitTo(visiblePoints);
  };
  const choose = (cat) => {
    setActive(cat);
    setHighlight(null);
    mapRef.current?.closePopup();
  };

  const counts = useMemo(() => {
    const c = {};
    data.projects.forEach((p) => (c[p.category] = (c[p.category] || 0) + 1));
    return c;
  }, [data]);

  return (
    <div className={className}>
      {full && (
        <div role="group" aria-label="Filter projects by category" className="-mx-5 mb-4 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {[{ label: "All projects", value: "all", color: null, n: data.projects.length }, ...data.categories.map((c) => ({ label: c.label, value: c.label, color: c.color, n: counts[c.label] }))].map((f) => (
            <button
              key={f.value}
              type="button"
              aria-pressed={active === f.value}
              onClick={() => choose(f.value)}
              className={`inline-flex min-h-9 shrink-0 items-center gap-2 whitespace-nowrap border px-3 py-1.5 text-sm transition-colors ${
                active === f.value ? "border-forest-900 bg-forest-900 text-ivory-50" : "border-line bg-ivory-50 text-forest-900 hover:border-forest-900"
              }`}
            >
              {f.color && <span className="h-2.5 w-2.5 rounded-full ring-1 ring-white/70" style={{ background: f.color }} aria-hidden="true" />}
              {f.label}
              <span className={`font-mono text-xs ${active === f.value ? "text-ivory-50/70" : "text-forest-500"}`}>{f.n}</span>
            </button>
          ))}
        </div>
      )}

      <div className={`grid gap-px border border-line bg-line ${full ? "lg:grid-cols-12" : ""}`}>
        <div
          ref={wrapRef}
          className={`relative bg-ivory-100 ${full ? "lg:col-span-8" : ""} ${cssFull ? "fixed inset-0 z-[70]" : ""}`}
        >
          <div
            ref={mapEl}
            className={`pm-map w-full ${isFull ? "h-screen" : full ? "h-[440px] sm:h-[520px] lg:h-[600px]" : "h-[340px] sm:h-[400px]"}`}
            role="region"
            aria-label="Interactive map of project locations. A text list of the same projects is provided alongside."
          />
          {status !== "ready" && (
            <div className="absolute inset-0 flex items-center justify-center" aria-live="polite">
              <p className="label text-forest-500">
                {status === "error" ? "The map could not load. The project list remains available." : "Loading map…"}
              </p>
            </div>
          )}
          {status === "ready" && (
            <div className="pointer-events-none absolute bottom-7 right-2 z-[500] flex flex-col items-end gap-1.5">
              <div className="pointer-events-auto flex gap-1.5">
                <button type="button" onClick={reset} className="pm-btn">Reset view</button>
                <button type="button" onClick={toggleFull} className="pm-btn" aria-pressed={isFull}>
                  {isFull ? "Exit full screen" : "Full screen"}
                </button>
              </div>
              {!wheel && <span className="pm-hint">Click the map to zoom with the scroll wheel</span>}
            </div>
          )}
        </div>

        {full && (
          <div className="flex flex-col bg-ivory-50 lg:col-span-4">
            <div className="border-b border-line p-4">
              <p className="label text-forest-500">Legend</p>
              <ul className="mt-3 space-y-1.5 text-sm text-forest-700">
                <li className="flex items-center gap-2.5">
                  <span className="inline-block h-3.5 w-3.5 border-2 border-white outline outline-1 outline-forest-900" style={{ background: data.base.color }} aria-hidden="true" />
                  Professional base (Kathmandu)
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="inline-block h-3.5 w-3.5 rounded-full border-2 border-white outline outline-1 outline-forest-900" style={{ background: "conic-gradient(#1D5FA8 0 50%, #2E7D32 50% 100%)" }} aria-hidden="true" />
                  Several projects at one place (number shown)
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="pm-cluster-mini" aria-hidden="true">3</span>
                  Nearby places grouped — zoom in or click
                </li>
              </ul>
              <p className="mt-3 text-xs leading-relaxed text-forest-500">
                Markers show general locations (city, municipality or district centres), not project sites.
              </p>
            </div>
            <ol className="max-h-[360px] flex-1 divide-y divide-line overflow-y-auto lg:max-h-[456px]" aria-label="Projects on the map">
              {visibleProjects.map((p) => {
                const on = highlight === p.slug;
                const places = p.locationIds.map((id) => data.points.find((pt) => pt.id === id)?.name).filter(Boolean);
                return (
                  <li key={p.slug} className={on ? "bg-sage-100" : ""}>
                    <button
                      type="button"
                      onClick={() => setHighlight(on ? null : p.slug)}
                      aria-pressed={on}
                      className="flex w-full items-start gap-3 px-4 pt-3 text-left"
                    >
                      <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: p.color }} aria-hidden="true" />
                      <span className="text-[0.9375rem] font-medium leading-snug text-forest-900">
                        {p.title}
                        <span className="block text-sm font-normal text-forest-500">{places.join(" · ")}</span>
                      </span>
                    </button>
                    <a href={p.href} className="link mb-3 ml-[2.125rem] mt-1 inline-block text-sm">
                      {p.href.startsWith("/blog") ? "Read article" : "Case study"}<span className="sr-only">: {p.title}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </div>
    </div>
  );
}
