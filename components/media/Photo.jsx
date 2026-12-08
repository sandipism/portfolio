"use client";

import { useRef } from "react";
import { photos } from "@/data/photos";

// Authentic photograph with caption and a native <dialog> lightbox.
// - Responsive: webp srcset sized to the layout (`sizes`).
// - Lazy by default; pass `priority` only for an above-the-fold image.
// - width/height reserve space, so there is no layout shift.
// - The large image in the lightbox is only requested when it opens.
// - Esc closes it, focus returns to the thumbnail (native <dialog> behaviour).
export default function Photo({ id, sizes = "(min-width: 1024px) 40vw, 100vw", priority = false, className = "", maxWidth }) {
  const p = photos[id];
  const dialog = useRef(null);
  if (!p) return null;

  const srcSet = p.widths.map((w) => `${p.base}-${w}.webp ${w}w`).join(", ");
  const largest = `${p.base}-${p.widths[p.widths.length - 1]}.webp`;
  const canZoom = p.widths[p.widths.length - 1] >= 600;

  const img = (
    <img
      src={`${p.base}-${p.widths[0]}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      width={p.width}
      height={p.height}
      alt={p.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      style={p.inline ? { aspectRatio: p.inline.aspect, objectFit: "cover", objectPosition: p.inline.position } : undefined}
      className="block h-auto w-full bg-ivory-100"
    />
  );

  return (
    <figure className={className} style={maxWidth ? { maxWidth } : undefined}>
      {canZoom ? (
        <button
          type="button"
          onClick={() => dialog.current?.showModal()}
          className="group relative block w-full cursor-zoom-in border border-line"
          aria-label={`Enlarge photograph: ${p.caption}`}
        >
          {img}
        </button>
      ) : (
        <div className="border border-line">{img}</div>
      )}
      <figcaption className="mt-3 max-w-[40rem] text-[0.875rem] leading-relaxed text-forest-700">{p.caption}</figcaption>

      {canZoom && (
        <dialog
          ref={dialog}
          aria-label={p.caption}
          onClick={(e) => e.target === dialog.current && dialog.current.close()}
          className="m-auto max-h-[96vh] max-w-[96vw] border-0 bg-forest-900 p-0 text-ivory-50 backdrop:bg-forest-900/85"
        >
          <form method="dialog" className="flex flex-col">
            <div className="flex items-start justify-between gap-6 px-4 py-3">
              <p className="max-w-[44rem] text-sm leading-relaxed text-ivory-50">{p.caption}</p>
              <button type="submit" className="min-h-11 shrink-0 border border-ivory-50/60 px-4 text-sm font-medium text-ivory-50 hover:bg-ivory-50 hover:text-forest-900" autoFocus>
                Close
              </button>
            </div>
            {/* Loaded only once the dialog has been opened at least once. */}
            <img src={largest} alt={p.alt} width={p.width} height={p.height} loading="lazy" decoding="async" className="mx-auto block max-h-[80vh] w-auto max-w-full object-contain" />
          </form>
        </dialog>
      )}
    </figure>
  );
}
