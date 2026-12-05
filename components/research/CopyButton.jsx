"use client";

import { useState } from "react";

// Copies text to the clipboard; announces the result to screen readers.
export default function CopyButton({ text, label = "Copy" }) {
  const [state, setState] = useState("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("done");
    } catch {
      setState("error");
    }
    setTimeout(() => setState("idle"), 2500);
  }
  return (
    <button
      type="button"
      onClick={copy}
      className="label border border-line bg-ivory-50 px-3 py-1.5 text-forest-700 transition-colors hover:border-forest-900 hover:text-forest-900"
    >
      <span aria-live="polite">{state === "done" ? "Copied" : state === "error" ? "Copy failed — select the text" : label}</span>
    </button>
  );
}
