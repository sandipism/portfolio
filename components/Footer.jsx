import Link from "next/link";
import { profile } from "@/data/profile";
import { DownloadIcon, ExternalIcon } from "@/components/ui/primitives";
import { primaryNav, baseCoordinates } from "@/lib/site";

const explore = [
  { href: "/terrascope", label: "TerraScope" },
  { href: "/portfolio#project-map", label: "Project map" },
  { href: "/research", label: "Publications & articles" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark bg-forest-900 text-ivory-50">
      <div className="mx-auto max-w-site px-5 pt-16 pb-10 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-2xl font-semibold tracking-tight">{profile.name}</p>
            <p className="mt-3 max-w-sm text-[0.9375rem] leading-relaxed text-forest-300">
              Civil engineer working on disaster risk, flood risk and geospatial
              analysis for safer infrastructure and better-informed decisions.
            </p>
            <p className="label mt-6 text-sage-300">
              {baseCoordinates.lat.toFixed(2)}° N, {baseCoordinates.lon.toFixed(2)}° E. {profile.location}
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <p className="label text-forest-300">Site</p>
            <ul className="mt-4 space-y-2.5 text-[0.9375rem]">
              {primaryNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-ivory-50/90 hover:text-sage-300">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <p className="label text-forest-300">GeoLab</p>
            <ul className="mt-4 space-y-2.5 text-[0.9375rem]">
              {explore.map((l) => {
                const Tag = l.href.startsWith("/event_layout") ? "a" : Link;
                return (
                  <li key={l.href}>
                    <Tag href={l.href} className="text-ivory-50/90 hover:text-sage-300">
                      {l.label}
                    </Tag>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="label text-forest-300">Contact</p>
            <ul className="mt-4 space-y-2.5 text-[0.9375rem]">
              <li>
                <a href={`mailto:${profile.email}`} className="break-all text-ivory-50/90 hover:text-sage-300">
                  {profile.email}
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-ivory-50/90 hover:text-sage-300">
                  LinkedIn <ExternalIcon />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              {profile.cvUrl && (
                <li>
                  <a href={profile.cvUrl} download className="text-ivory-50/90 hover:text-sage-300">
                    Download CV <DownloadIcon />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-forest-700 pt-6 text-sm text-forest-300 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {profile.name}</p>
          <p>
            {profile.necRegistration.council}, Registration No.{" "}
            {profile.necRegistration.number.replace(/\D/g, "")}
          </p>
        </div>
      </div>
    </footer>
  );
}
