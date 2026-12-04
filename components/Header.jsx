"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/data/profile";
import { primaryNav, isActive } from "@/lib/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const buttonRef = useRef(null);
  const [lastPath, setLastPath] = useState(pathname);

  // Close the mobile menu after navigation.
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Escape closes the menu and returns focus to the toggle.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ivory-50/95 backdrop-blur-sm supports-[backdrop-filter]:bg-ivory-50/85">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-site items-center justify-between gap-6 px-5 sm:px-8 lg:h-[4.5rem] lg:px-12"
      >
        <Link href="/" className="group flex flex-col leading-none">
          <span className="font-display text-[1.0625rem] font-bold tracking-tight text-forest-900">
            Sandip Acharya
          </span>
          <span className="label mt-1 text-[0.625rem] text-forest-500">
            Disaster Risk · Flood · GIS
          </span>
        </Link>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {primaryNav.map((item) => {
            const active = isActive(item.href, pathname);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative block px-3 py-2 text-[0.9375rem] transition-colors ${
                    active
                      ? "font-medium text-forest-900 after:absolute after:inset-x-3 after:-bottom-[0.9rem] after:h-0.5 after:bg-teal-600 lg:after:-bottom-[1.15rem]"
                      : "text-forest-700 hover:text-teal-600"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
          {profile.cvUrl && (
            <li className="ml-3">
              <a
                href={profile.cvUrl}
                download
                className="inline-flex min-h-10 items-center gap-2 border border-forest-900 px-4 text-sm font-medium text-forest-900 transition-colors hover:bg-forest-900 hover:text-ivory-50"
              >
                Download CV <span aria-hidden="true">↓</span>
              </a>
            </li>
          )}
        </ul>

        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 inline-flex h-11 items-center gap-2 px-2 text-sm font-medium text-forest-900 lg:hidden"
        >
          <span className="label">{open ? "Close" : "Menu"}</span>
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 8h16M4 16h16" />
            )}
          </svg>
        </button>
      </nav>

      <div id="mobile-menu" hidden={!open} className="border-t border-line bg-ivory-50 lg:hidden">
        <ul className="mx-auto max-w-site px-5 py-3 sm:px-8">
          {primaryNav.map((item, i) => {
            const active = isActive(item.href, pathname);
            return (
              <li key={item.href} className="border-b border-line last:border-0">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-baseline gap-4 py-3.5 font-display text-lg ${
                    active ? "font-semibold text-teal-600" : "text-forest-900"
                  }`}
                >
                  <span className="label w-6 text-forest-500" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </Link>
              </li>
            );
          })}
          {profile.cvUrl && (
            <li className="pt-4 pb-2">
              <a
                href={profile.cvUrl}
                download
                className="flex min-h-11 items-center justify-center gap-2 bg-teal-600 px-4 text-sm font-medium text-ivory-50"
              >
                Download CV <span aria-hidden="true">↓</span>
              </a>
            </li>
          )}
        </ul>
      </div>
    </header>
  );
}
