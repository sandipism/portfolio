import Link from "next/link";
import outline from "./nepal-outline.json";
import HeroContours, { CONTOUR_BOUNDS as D } from "@/components/home/HeroContours";
import { Figure, Label } from "@/components/ui/primitives";

// Two-panel map: Nepal locator + detailed contour panel of central Nepal.
// `entries`: [{ number, name, note, lon, lat, href, title, anchor }]
export default function ProjectMap({ entries, figureNumber = "01" }) {
  const nx = (lon) => ((lon - outline.west) / (outline.east - outline.west)) * outline.width;
  const ny = (lat) => ((outline.north - lat) / (outline.north - outline.south)) * outline.height;
  const box = { x: nx(D.west), y: ny(D.north), w: nx(D.east) - nx(D.west), h: ny(D.south) - ny(D.north) };

  return (
    <Figure
      number={figureNumber}
      caption="Locations of work and research with a published place. District and municipality points are approximate centroids; assignments without a published location (e.g. the river-basin masterplan, multi-district evaluations) are not mapped."
      source="Natural Earth boundaries; Terrain Tiles (SRTM-derived) contours; river lines from the Rasuwa event map."
    >
      <div className="grid gap-px border border-line bg-line lg:grid-cols-12">
        <div className="flex flex-col bg-ivory-50 p-5 lg:col-span-5">
          <Label className="text-forest-500">Nepal</Label>
          <svg viewBox={`0 0 ${outline.width} ${outline.height}`} className="mt-4 h-auto w-full" role="img" aria-label="Outline of Nepal with the detail area in central Nepal highlighted">
            <path d={outline.d} fill="#E3EADB" stroke="#102A30" strokeWidth="2" strokeLinejoin="round" />
            <rect x={box.x} y={box.y} width={box.w} height={box.h} fill="#C78A46" fillOpacity="0.18" stroke="#8F5E26" strokeWidth="2.5" />
            <text x={box.x + box.w + 10} y={box.y + 18} fontSize="22" fill="#8F5E26" fontFamily="var(--font-plex-mono)">DETAIL</text>
          </svg>
          <ol className="mt-6 space-y-4 border-t border-line pt-5 lg:mt-auto">
            {entries.map((e) => (
              <li key={e.number} className="flex gap-3">
                <span className="label mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-earth-500 text-forest-900">
                  {e.number}
                </span>
                <span>
                  <span className="block text-[0.9375rem] font-medium text-forest-900">{e.name}</span>
                  <Link href={e.href} className="link text-[0.9375rem]">
                    {e.title}
                  </Link>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="bg-ivory-50 lg:col-span-7">
          <HeroContours
            className="aspect-[1000/1132] w-full"
            places={entries}
            title="Contour map of central Nepal with numbered locations of work and research, listed alongside."
          />
        </div>
      </div>
    </Figure>
  );
}
