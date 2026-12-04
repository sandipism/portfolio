"""Generate the homepage contour figure for central Nepal.

Source: Terrain Tiles on AWS Open Data (terrarium encoding; SRTM-derived for
Nepal, ~30 m native). Output: a static SVG of contour lines, plus the
projection constants used by components/home/HeroContours.jsx.

Tooling only (not a site dependency). Requires numpy, pillow, matplotlib.
    python3 scripts/generate_contours.py
"""
import io, json, math, urllib.request
import numpy as np
from PIL import Image
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

# Kathmandu Valley -> Langtang / Rasuwagadhi (Nepal-China border)
WEST, EAST, SOUTH, NORTH = 84.95, 85.80, 27.55, 28.40
ZOOM = 9
WIDTH = 1000                      # SVG units
INTERVAL, INDEX = 250, 1000       # metres
OUT = "public/images/topo/central-nepal-contours.svg"
META = "public/images/topo/central-nepal-contours.json"

def tile_xy(lon, lat, z):
    n = 2 ** z
    x = (lon + 180) / 360 * n
    y = (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * n
    return x, y

x0, y0 = tile_xy(WEST, NORTH, ZOOM)
x1, y1 = tile_xy(EAST, SOUTH, ZOOM)
tx = range(int(x0), int(x1) + 1)
ty = range(int(y0), int(y1) + 1)
mosaic = np.zeros((len(ty) * 256, len(tx) * 256))
for j, y in enumerate(ty):
    for i, x in enumerate(tx):
        url = f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{ZOOM}/{x}/{y}.png"
        img = np.asarray(Image.open(io.BytesIO(urllib.request.urlopen(url).read())).convert("RGB"), float)
        mosaic[j*256:(j+1)*256, i*256:(i+1)*256] = img[..., 0]*256 + img[..., 1] + img[..., 2]/256 - 32768

# pixel -> lon/lat for each mosaic column/row
n = 2 ** ZOOM
cols = np.arange(mosaic.shape[1]) / 256 + tx[0]
rows = np.arange(mosaic.shape[0]) / 256 + ty[0]
lons = cols / n * 360 - 180
lats = np.degrees(np.arctan(np.sinh(np.pi * (1 - 2 * rows / n))))
ci = (lons >= WEST) & (lons <= EAST); ri = (lats >= SOUTH) & (lats <= NORTH)
dem = mosaic[np.ix_(ri, ci)]; lons = lons[ci]; lats = lats[ri]

# light smoothing (3x3 box) so lines read as drawing, not noise
k = np.ones((3, 3)) / 9
pad = np.pad(dem, 1, mode="edge")
dem = sum(pad[a:a+dem.shape[0], b:b+dem.shape[1]] * k[a, b] for a in range(3) for b in range(3))

kx = math.cos(math.radians((SOUTH + NORTH) / 2))
HEIGHT = WIDTH * (NORTH - SOUTH) / ((EAST - WEST) * kx)
px = lambda lon: (lon - WEST) / (EAST - WEST) * WIDTH
py = lambda lat: (NORTH - lat) / (NORTH - SOUTH) * HEIGHT

levels = np.arange(math.ceil(dem.min() / INTERVAL) * INTERVAL, dem.max(), INTERVAL)
cs = plt.contour(lons, lats, dem, levels=levels)
minor, major = [], []
for lev, segs in zip(cs.levels, cs.allsegs):
    for seg in segs:
        if len(seg) < 12:
            continue
        pts = [(px(a), py(b)) for a, b in seg[::2]]
        d = "M" + "L".join(f"{x:.0f} {y:.0f}" for x, y in pts)
        (major if lev % INDEX == 0 else minor).append(d)

svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {WIDTH} {HEIGHT:.0f}" '
       f'preserveAspectRatio="xMidYMid slice">'
       f'<g fill="none" stroke="#27766D" stroke-linejoin="round">'
       f'<path stroke-width="0.6" stroke-opacity="0.38" d="{"".join(minor)}"/>'
       f'<path stroke-width="1.1" stroke-opacity="0.62" d="{"".join(major)}"/>'
       f'</g></svg>')
open(OUT, "w").write(svg)
json.dump({"west": WEST, "east": EAST, "south": SOUTH, "north": NORTH,
           "width": WIDTH, "height": round(HEIGHT), "interval": INTERVAL,
           "index": INDEX, "minElevation": round(float(dem.min())),
           "maxElevation": round(float(dem.max())),
           "source": "Terrain Tiles, AWS Open Data (SRTM-derived), zoom %d" % ZOOM},
          open(META, "w"), indent=2)
print(OUT, len(svg) // 1024, "KB", "levels", len(levels), "elev", dem.min(), dem.max())

# --- River overlay (from the Rasuwa map's own river layer) -------------------
src = open("public/event_layout/data/Rivers_5.js").read()
rivers = json.loads(src[src.index("{"):].rstrip().rstrip(";"))
paths = []
for f in rivers["features"]:
    for line in f["geometry"]["coordinates"]:
        pts = [(px(a), py(b)) for a, b in line[::4] if WEST <= a <= EAST and SOUTH <= b <= NORTH]
        if len(pts) > 2:
            paths.append({"name": f["properties"].get("river"),
                          "d": "M" + "L".join(f"{x:.0f} {y:.0f}" for x, y in pts)})
with open("components/home/central-nepal-rivers.json", "w") as fh:
    json.dump(paths, fh)
print("rivers", len(paths), [p["name"] for p in paths])
