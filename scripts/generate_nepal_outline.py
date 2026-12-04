"""Extract and simplify Nepal's outline from the Rasuwa map's Natural Earth
country layer into components/maps/nepal-outline.json (SVG path + projection).
Tooling only:  python3 scripts/generate_nepal_outline.py
"""
import json, math

SRC = "public/event_layout/data/Countriesinset_0.js"
OUT = "components/maps/nepal-outline.json"
WEST, EAST, SOUTH, NORTH = 79.9, 88.3, 26.2, 30.6
WIDTH = 1000

src = open(SRC).read()
data = json.loads(src[src.index("{"):].rstrip().rstrip(";"))
nepal = next(f for f in data["features"] if f["properties"].get("NAME") == "Nepal")
kx = math.cos(math.radians((SOUTH + NORTH) / 2))
HEIGHT = WIDTH * (NORTH - SOUTH) / ((EAST - WEST) * kx)
px = lambda lon: (lon - WEST) / (EAST - WEST) * WIDTH
py = lambda lat: (NORTH - lat) / (NORTH - SOUTH) * HEIGHT

def simplify(pts, tol):
    """Douglas-Peucker in projected units."""
    if len(pts) < 3:
        return pts
    (x1, y1), (x2, y2) = pts[0], pts[-1]
    dx, dy = x2 - x1, y2 - y1
    norm = math.hypot(dx, dy) or 1e-9
    dmax, idx = 0, 0
    for i, (x, y) in enumerate(pts[1:-1], 1):
        d = abs(dy * x - dx * y + x2 * y1 - y2 * x1) / norm
        if d > dmax:
            dmax, idx = d, i
    if dmax <= tol:
        return [pts[0], pts[-1]]
    return simplify(pts[: idx + 1], tol)[:-1] + simplify(pts[idx:], tol)

geom = nepal["geometry"]
polys = geom["coordinates"] if geom["type"] == "MultiPolygon" else [geom["coordinates"]]
d = ""
for poly in polys:
    ring = [(px(a), py(b)) for a, b in poly[0]]
    mid = len(ring) // 2  # closed ring: simplify two open halves
    ring = simplify(ring[: mid + 1], 0.6)[:-1] + simplify(ring[mid:], 0.6)
    d += "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in ring) + "Z"
json.dump({"west": WEST, "east": EAST, "south": SOUTH, "north": NORTH,
           "width": WIDTH, "height": round(HEIGHT, 1), "d": d,
           "source": "Natural Earth admin-0 boundaries (via the Rasuwa event map layer)"},
          open(OUT, "w"))
print(OUT, len(d), "chars")
