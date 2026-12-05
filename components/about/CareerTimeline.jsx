// Horizontal career timeline built from data/experience.js start/end dates.
// Pure CSS positioning; on small screens it scrolls horizontally inside its
// own region rather than squeezing labels.
const toMonths = (ym) => {
  const [y, m] = ym.split("-").map(Number);
  return y * 12 + (m - 1);
};

export default function CareerTimeline({ items: all, now = "2026-12" }) {
  const items = all.filter((i) => i.start);
  const undated = all.filter((i) => !i.start);
  const startYear = Math.min(...items.map((i) => Number(i.start.slice(0, 4))));
  const endYear = Number(now.slice(0, 4)) + 1;
  const min = startYear * 12;
  const max = endYear * 12;
  const pct = (m) => ((m - min) / (max - min)) * 100;
  const years = Array.from({ length: endYear - startYear + 1 }, (_, i) => startYear + i);
  const rows = [...items].sort((a, b) => toMonths(a.start) - toMonths(b.start));

  return (
    <div
      className="overflow-x-auto"
      role="region"
      aria-label="Career timeline, 2017 to present (scrollable)"
      tabIndex={0}
    >
      <div className="relative min-w-[720px] pb-2">
        <div className="relative h-7 border-b border-forest-900" aria-hidden="true">
          {years.map((y) => (
            <span
              key={y}
              className={`label absolute top-0 text-forest-500 ${y === startYear ? "" : y === endYear ? "-translate-x-full" : "-translate-x-1/2"}`}
              style={{ left: `${pct(y * 12)}%` }}
            >
              {y}
            </span>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-7 bottom-0" aria-hidden="true">
          {years.map((y) => (
            <span key={y} className="absolute top-0 bottom-0 w-px bg-line" style={{ left: `${pct(y * 12)}%` }} />
          ))}
        </div>
        <ol className="relative mt-4 space-y-2.5">
          {rows.map((r) => {
            const s = toMonths(r.start);
            const e = r.end ? toMonths(r.end) + 1 : toMonths(now) + 1;
            return (
              <li key={r.title} className="relative h-11">
                <a
                  href={`#role-${r.start}`}
                  className={`group absolute inset-y-0 flex min-w-[2.75rem] items-center overflow-visible border-l-2 px-2.5 ${
                    r.end ? "border-forest-900 bg-sage-300/70 hover:bg-sage-300" : "border-teal-600 bg-teal-600/30 hover:bg-teal-600/40"
                  }`}
                  style={{ left: `${pct(s)}%`, width: `${pct(e) - pct(s)}%` }}
                >
                  <span className={`whitespace-nowrap text-[0.8125rem] font-medium text-forest-900 ${pct(s) > 60 ? "absolute right-full mr-3" : ""}`}>
                    {r.title.split("–")[0].trim()}
                    <span className="ml-2 font-normal text-forest-700">{r.employer.replace(/\s*\(.*\)/, "").replace(/,?\s*(Co\.,\s*Ltd\.|Pvt\.\s*Ltd)/, "")}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
        <p className="label mt-4 flex gap-5 text-forest-500">
          <span className="flex items-center gap-2"><span className="h-3 w-5 bg-sage-300/70" aria-hidden="true" /> Completed</span>
          <span className="flex items-center gap-2"><span className="h-3 w-5 bg-teal-600/30" aria-hidden="true" /> Ongoing</span>
        </p>
        {undated.length > 0 && (
          <p className="mt-3 text-sm text-forest-500">
            Not yet placed on the timeline (dates being verified):{" "}
            {undated.map((u, i) => (
              <a key={u.title} href={`#role-${u.caseStudy || i}`} className="link">
                {u.title}, {u.employer.replace(/\s*\(.*\)/, "")}
              </a>
            ))}
          </p>
        )}
      </div>
    </div>
  );
}
