"use client";

import { useState } from "react";
import Link from "next/link";
import { Label, SectionHeader } from "@/components/ui/primitives";

// Theme filter over publications and articles. Everything is rendered on the
// server; the filter only hides items, so the page works without JavaScript.
export default function ResearchIndex({ themes, publications, articles }) {
  const [theme, setTheme] = useState("all");
  const show = (item) => theme === "all" || item.themes.includes(theme);
  const pubs = publications.filter(show);
  const arts = articles.filter(show);
  const count = (id) =>
    publications.filter((p) => p.themes.includes(id)).length + articles.filter((a) => a.themes.includes(id)).length;
  const label = themes.find((t) => t.id === theme)?.label;

  return (
    <>
      <div className="border-b border-line bg-ivory-50">
        <div className="mx-auto w-full max-w-site px-5 py-6 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8">
            <span id="theme-filter-label" className="label shrink-0 text-forest-500">
              Filter by theme
            </span>
            <div
              role="group"
              aria-labelledby="theme-filter-label"
              className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
            >
              {[{ id: "all", label: "All" }, ...themes].map((t) => {
                const active = theme === t.id;
                const n = t.id === "all" ? publications.length + articles.length : count(t.id);
                return (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTheme(t.id)}
                    className={`shrink-0 border px-3.5 py-2 text-[0.875rem] transition-colors ${
                      active
                        ? "border-forest-900 bg-forest-900 text-ivory-50"
                        : "border-line bg-ivory-50 text-forest-700 hover:border-forest-900 hover:text-forest-900"
                    }`}
                  >
                    {t.label} <span className={active ? "text-sage-300" : "text-forest-500"}>{n}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <p className="sr-only" aria-live="polite">
            {theme === "all"
              ? "Showing all research."
              : `Showing ${pubs.length} publication${pubs.length === 1 ? "" : "s"} and ${arts.length} article${
                  arts.length === 1 ? "" : "s"
                } on ${label}.`}
          </p>
        </div>
      </div>

      <section id="publications" aria-labelledby="pub-title" className="bg-ivory-50 py-16 sm:py-20">
        <div className="mx-auto w-full max-w-site px-5 sm:px-8 lg:px-12">
          <SectionHeader
            index="01"
            label="Peer-reviewed research"
            id="pub-title"
            title="Publications"
            lead="Papers presented or published through academic review."
          />
          {pubs.length ? (
            <ul className="mt-10 border-b border-line">
              {pubs.map((p) => (
                <li key={p.slug} className="grid gap-4 border-t border-line py-8 lg:grid-cols-12 lg:gap-12">
                  <div className="lg:col-span-3">
                    <Label className="text-earth-700">
                      {p.type} · {p.year}
                    </Label>
                  </div>
                  <div className="lg:col-span-9">
                    <h3 className="max-w-3xl text-xl font-semibold leading-snug text-forest-900">
                      <Link href={`/research/publications/${p.slug}`} className="hover:text-teal-700">
                        {p.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-[0.9375rem] text-forest-700">
                      {p.authors.join(", ")} ({p.year}). <cite>{p.venue}</cite>
                      {p.pages ? `, pp. ${p.pages}` : ""}.
                    </p>
                    <p className="mt-4 max-w-3xl leading-relaxed text-forest-700">{p.description}</p>
                    <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]">
                      <Link href={`/research/publications/${p.slug}`} className="link">
                        Summary and citation
                      </Link>
                      {p.url && (
                        <a href={p.url} target="_blank" rel="noopener noreferrer" className="link">
                          Read the paper (PDF)<span className="sr-only">, opens in a new tab</span> ↗
                        </a>
                      )}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-10 border-t border-line pt-8 text-forest-500">No publications on {label} yet.</p>
          )}
        </div>
      </section>

      <section id="articles" aria-labelledby="art-title" className="bg-ivory-100 py-16 sm:py-20">
        <div className="mx-auto w-full max-w-site px-5 sm:px-8 lg:px-12">
          <SectionHeader
            index="02"
            label="Independent analysis"
            id="art-title"
            title="Technical articles"
            lead="The author's own analysis of recent events and practice. Not peer reviewed; sources are listed in each article."
          />
          {arts.length ? (
            <ul className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {arts.map((a) => (
                <li key={a.slug} className="border-t border-forest-900 pt-5">
                  <Link href={`/blog/${a.slug}`} className="group block">
                    {a.image && (
                      <img
                        src={a.image.src}
                        alt=""
                        width={a.image.width}
                        height={a.image.height}
                        loading="lazy"
                        decoding="async"
                        className="mb-5 aspect-[3/2] w-full object-cover"
                      />
                    )}
                    <div className="flex flex-wrap gap-x-4 gap-y-1">
                      <Label as="span" className="text-teal-600">
                        {a.category}
                      </Label>
                      <time dateTime={a.date} className="label text-forest-500">
                        {a.formattedDate}
                      </time>
                    </div>
                    <h3 className="mt-3 text-xl font-semibold leading-snug text-forest-900 group-hover:text-teal-700">
                      {a.title}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-[0.9375rem] leading-relaxed text-forest-700">{a.excerpt}</p>
                    <p className="label mt-3 text-forest-500">{a.readingTime}</p>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-10 border-t border-forest-900 pt-8 text-forest-500">No articles on {label} yet.</p>
          )}
        </div>
      </section>
    </>
  );
}
