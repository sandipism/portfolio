import Link from "next/link";

// Shared layout primitives for the redesigned site. Keep styling decisions
// here so pages compose rather than restyle.

export function Container({ className = "", children, narrow = false }) {
  return (
    <div
      className={`mx-auto w-full px-5 sm:px-8 lg:px-12 ${
        narrow ? "max-w-4xl" : "max-w-site"
      } ${className}`}
    >
      {children}
    </div>
  );
}

const TONES = {
  default: "bg-ivory-50 text-forest-900",
  alt: "bg-ivory-100 text-forest-900",
  dark: "on-dark bg-forest-900 text-ivory-50",
};

export function Section({ id, tone = "default", className = "", children, labelledBy }) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`py-16 sm:py-20 lg:py-24 ${TONES[tone]} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function Label({ as: Tag = "p", className = "", children }) {
  return <Tag className={`label ${className}`}>{children}</Tag>;
}

/**
 * Editorial section header: a side label, then a heading and optional lead
 * text. `action` renders a right-aligned link on wide screens.
 */
export function SectionHeader({
  label,
  title,
  lead,
  id,
  action,
  dark = false,
  as: Heading = "h2",
}) {
  return (
    <header
      className={`grid gap-6 border-t pt-6 lg:grid-cols-12 lg:gap-12 ${
        dark ? "border-forest-700" : "border-forest-900"
      }`}
    >
      <Label className={`lg:col-span-3 ${dark ? "text-sage-300" : "text-teal-600"}`}>
        {label}
      </Label>
      <div className="lg:col-span-9">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
          <Heading
            id={id}
            className={`max-w-3xl text-[1.75rem] font-semibold leading-[1.15] sm:text-4xl ${
              dark ? "text-ivory-50" : "text-forest-900"
            }`}
          >
            {title}
          </Heading>
          {action && <div className="shrink-0">{action}</div>}
        </div>
        {lead && (
          <p
            className={`mt-5 max-w-2xl text-lg leading-relaxed ${
              dark ? "text-forest-300" : "text-forest-700"
            }`}
          >
            {lead}
          </p>
        )}
      </div>
    </header>
  );
}

const BUTTON_VARIANTS = {
  primary:
    "bg-teal-600 text-ivory-50 hover:bg-teal-700 border border-teal-600 hover:border-teal-700",
  secondary:
    "border border-forest-900 text-forest-900 hover:bg-forest-900 hover:text-ivory-50",
  light: "bg-ivory-50 text-forest-900 hover:bg-sage-300 border border-ivory-50 hover:border-sage-300",
  ghostLight: "border border-forest-300 text-ivory-50 hover:border-ivory-50",
};

const iconProps = {
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "square",
  "aria-hidden": true,
};

/** Marks links that leave the site or open in a new tab. */
export function ExternalIcon({ className = "" }) {
  return (
    <svg {...iconProps} className={`inline-block h-3.5 w-3.5 shrink-0 ${className}`}>
      <path d="M5 3.5h7.5V11M12 4 3.5 12.5" />
    </svg>
  );
}

export function DownloadIcon({ className = "" }) {
  return (
    <svg {...iconProps} className={`inline-block h-3.5 w-3.5 shrink-0 ${className}`}>
      <path d="M8 2.5v7M4.5 6.5 8 10l3.5-3.5M3 13.5h10" />
    </svg>
  );
}

/** Link styled as a button. External links open in a new tab with a hint. */
export function ButtonLink({
  href,
  variant = "primary",
  external = false,
  download = false,
  className = "",
  children,
}) {
  const cls = `group inline-flex min-h-11 items-center justify-center gap-2 px-5 py-2.5 text-[0.9375rem] font-medium transition-[color,background-color,border-color,translate] duration-150 active:translate-y-px ${BUTTON_VARIANTS[variant]} ${className}`;
  const content = (
    <>
      {children}
      {download ? <DownloadIcon /> : external && <ExternalIcon />}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </>
  );
  // Static files outside the Next app (e.g. /terrascope/index.html) must be plain
  // anchors: <Link> would prefetch a non-existent RSC payload and log a 404.
  if (external || download || /\.html$/.test(href)) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(download ? { download: "" } : {})}
      >
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}

/** Inline text link for "View all"-style actions. */
export function ArrowLink({ href, external = false, className = "", children, dark = false }) {
  const cls = `group inline-flex items-center gap-1.5 text-[0.9375rem] font-medium underline decoration-1 underline-offset-[0.22em] ${
    dark
      ? "text-sage-300 decoration-sage-300/40 hover:text-ivory-50 hover:decoration-ivory-50"
      : "text-teal-600 decoration-teal-600/40 hover:text-teal-700 hover:decoration-teal-700"
  } ${className}`;
  const inner = (
    <>
      {children}
      {external && <ExternalIcon />}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** Definition list of labelled metadata (period, location, partner…). */
export function MetaList({ items, className = "", dark = false }) {
  const rows = items.filter((i) => i && i.value);
  return (
    <dl className={`grid gap-x-6 gap-y-3 ${className}`}>
      {rows.map((item) => (
        <div key={item.term}>
          <dt className={`label ${dark ? "text-forest-300" : "text-forest-500"}`}>{item.term}</dt>
          <dd className={`mt-1 text-[0.9375rem] ${dark ? "text-ivory-50" : "text-forest-900"}`}>
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Numbered figure with caption and source line, journal-style. */
export function Figure({ number, caption, source, className = "", children, dark = false }) {
  return (
    <figure className={className}>
      {children}
      {(caption || source) && (
        <figcaption
          className={`mt-3 flex flex-col gap-1 text-sm leading-snug sm:flex-row sm:gap-3 ${
            dark ? "text-forest-300" : "text-forest-500"
          }`}
        >
          {number && (
            <span className={`label shrink-0 ${dark ? "text-sage-300" : "text-forest-900"}`}>
              Fig. {number}
            </span>
          )}
          <span>
            {caption}
            {source && <span className="block">Source: {source}</span>}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
