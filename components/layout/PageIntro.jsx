import { Container, Label } from "@/components/ui/primitives";

// Page-level masthead used by inner pages.
export default function PageIntro({ label, title, lead, aside, children }) {
  return (
    <header className="border-b border-line">
      <Container className={`py-14 sm:py-20 ${aside ? "grid items-center gap-10 lg:grid-cols-12 lg:gap-12 lg:py-14" : ""}`}>
        <div className={aside ? "lg:col-span-7" : undefined}>
        {label && <Label className="mb-4 text-teal-600">{label}</Label>}
        <h1 className="max-w-4xl text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.02em] text-forest-900 sm:text-5xl">
          {title}
        </h1>
        {lead && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-forest-700 sm:text-xl">{lead}</p>}
        {children}
        </div>
        {aside && <div className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">{aside}</div>}
      </Container>
    </header>
  );
}
