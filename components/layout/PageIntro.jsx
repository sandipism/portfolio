import { Container, Label } from "@/components/ui/primitives";

// Page-level masthead used by inner pages.
export default function PageIntro({ label, title, lead, children }) {
  return (
    <header className="border-b border-line">
      <Container className="py-14 sm:py-20">
        <Label className="text-teal-600">{label}</Label>
        <h1 className="mt-5 max-w-4xl text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.02em] text-forest-900 sm:text-5xl">
          {title}
        </h1>
        {lead && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-forest-700 sm:text-xl">{lead}</p>}
        {children}
      </Container>
    </header>
  );
}
