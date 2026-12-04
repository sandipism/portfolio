import rivers from "./central-nepal-rivers.json";

// Projection constants — must match scripts/generate_contours.py
// (see public/images/topo/central-nepal-contours.json).
const B = { west: 84.95, east: 85.8, south: 27.55, north: 28.4, width: 1000, height: 1132 };
const x = (lon) => ((lon - B.west) / (B.east - B.west)) * B.width;
const y = (lat) => ((B.north - lat) / (B.north - B.south)) * B.height;

// Verified locations from the site's own content. District/municipality
// points are approximate centroids.
export const DEFAULT_PLACES = [
  { name: "Kathmandu", note: "Base", lon: 85.324, lat: 27.7172, kind: "base" },
  { name: "Rasuwagadhi", note: "2026 flood · reconstruction", lon: 85.3777, lat: 28.2794, kind: "research", anchor: "end" },
  { name: "Collapse source", note: null, lon: 85.5146, lat: 28.2913, kind: "research" },
  { name: "Nuwakot", note: "Reconstruction support", lon: 85.16, lat: 27.9, kind: "work" },
  { name: "Dakchinkali", note: "Seismic vulnerability study", lon: 85.265, lat: 27.62, kind: "work" },
];

// 1° of longitude at ~28° N ≈ 98.3 km → 20 km in SVG units
const KM20 = (20 / (98.3 * (B.east - B.west))) * B.width;

export const CONTOUR_BOUNDS = B;

export default function HeroContours({ className = "", showPlaces = true, places = DEFAULT_PLACES, title }) {
  return (
    <div className={`relative overflow-hidden bg-ivory-100 ${className}`}>
      <img
        src="/images/topo/central-nepal-contours.svg"
        alt=""
        aria-hidden="true"
        width={B.width}
        height={B.height}
        decoding="async"
        fetchPriority="low"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <svg
        viewBox={`0 0 ${B.width} ${B.height}`}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        role="img"
        aria-label={
          title ||
          "Contour map of central Nepal from the Kathmandu Valley to the Nepal–China border, showing the Trishuli and Bhote Koshi rivers and the locations of selected work and research."
        }
      >
        <g fill="none" stroke="#27766D" strokeLinecap="round" strokeLinejoin="round">
          {rivers.map((r, i) => (
            <path key={i} d={r.d} strokeWidth="3" strokeOpacity="0.9" />
          ))}
        </g>
        <text x={x(85.06)} y={y(27.86)} className="fill-teal-700" fontSize="20" fontStyle="italic" fontFamily="var(--font-display)" transform={`rotate(-38 ${x(85.06)} ${y(27.86)})`}>
          Trishuli
        </text>
        <text x={x(85.29)} y={y(28.22)} className="fill-teal-700" fontSize="20" fontStyle="italic" fontFamily="var(--font-display)" transform={`rotate(-62 ${x(85.29)} ${y(28.22)})`}>
          Bhote Koshi
        </text>

        {showPlaces &&
          places.map((p) => {
            const px = x(p.lon);
            const py = y(p.lat);
            const end = p.anchor === "end";
            const off = p.number ? 26 : 20;
            const tx = end ? px - off : px + off;
            return (
              <g key={p.name}>
                {p.number ? (
                  <>
                    <circle cx={px} cy={py} r="17" fill="#C78A46" stroke="#102A30" strokeWidth="2" />
                    <text x={px} y={py + 6} textAnchor="middle" fontSize="17" fontWeight="600" fill="#102A30" fontFamily="var(--font-plex-mono)">
                      {p.number}
                    </text>
                  </>
                ) : p.kind === "base" ? (
                  <rect x={px - 9} y={py - 9} width="18" height="18" fill="#102A30" />
                ) : (
                  <>
                    <circle cx={px} cy={py} r="16" fill="#C78A46" fillOpacity="0.18" />
                    <circle cx={px} cy={py} r="7" fill="#C78A46" stroke="#102A30" strokeWidth="2" />
                  </>
                )}
                <text x={tx} y={py - 4} textAnchor={end ? "end" : "start"} fontSize="24" fontWeight="600" fill="#102A30" fontFamily="var(--font-display)" paintOrder="stroke" stroke="#ECE8DE" strokeWidth="6">
                  {p.name}
                </text>
                {p.note && (
                  <text x={tx} y={py + 22} textAnchor={end ? "end" : "start"} fontSize="17" fill="#2C4A4F" fontFamily="var(--font-plex-mono)" letterSpacing="0.5" paintOrder="stroke" stroke="#ECE8DE" strokeWidth="5">
                    {p.note.toUpperCase()}
                  </text>
                )}
              </g>
            );
          })}

        {/* North arrow + scale bar */}
        <g transform={`translate(${B.width - 70} 70)`} fill="#102A30">
          <path d="M0 -34 L12 8 L0 0 L-12 8 Z" />
          <text y="34" textAnchor="middle" fontSize="18" fontFamily="var(--font-plex-mono)">N</text>
        </g>
        <g transform={`translate(40 ${B.height - 50})`} fontFamily="var(--font-plex-mono)" fontSize="16" fill="#102A30">
          <rect width={KM20 / 2} height="8" fill="#102A30" />
          <rect x={KM20 / 2} width={KM20 / 2} height="8" fill="#ECE8DE" stroke="#102A30" strokeWidth="1.5" />
          <text y="32">0</text>
          <text x={KM20 / 2} y="32" textAnchor="middle">10</text>
          <text x={KM20} y="32" textAnchor="middle">20 km</text>
        </g>
      </svg>
    </div>
  );
}
