"use client";

import { useState } from "react";

// Loads an app in an iframe only when asked, so the page stays light.
export default function ClickToLoadApp({ src, title, poster, posterSmall, posterAlt }) {
  const [on, setOn] = useState(false);
  if (on) {
    return (
      <iframe
        src={src}
        title={title}
        className="block w-full border border-line bg-ivory-50"
        style={{ height: "calc(100vh - 6rem)", minHeight: 720 }}
      />
    );
  }
  return (
    <div className="relative border border-line">
      <picture>
        {posterSmall && <source media="(max-width: 960px)" srcSet={posterSmall} />}
        <img src={poster} alt={posterAlt} width={1440} height={900} loading="lazy" decoding="async" className="block h-auto w-full opacity-60" />
      </picture>
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <button
          type="button"
          onClick={() => setOn(true)}
          className="bg-teal-600 px-5 py-3 text-[0.9375rem] font-medium text-ivory-50 shadow-sm hover:bg-teal-700"
        >
          Load {title} on this page
        </button>
      </div>
    </div>
  );
}
