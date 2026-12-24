import JsonLd from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";
import PageIntro from "@/components/layout/PageIntro";
import ContactForm from "@/components/ContactForm";
import { Section, ExternalIcon } from "@/components/ui/primitives";
import { profile } from "@/data/profile";
import { enquiryTypes } from "@/data/contact";

export const metadata = {
  title: "Contact — Consulting, Research Collaboration & Assignments",
  description:
    "Contact Sandip Acharya in Kathmandu about flood and disaster risk consulting, research collaboration, geospatial tool development, international development assignments or professional opportunities.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <PageIntro
        title="Let’s talk about risk, resilience and evidence."
        lead="Tell me about the problem, the place and the decision it needs to support."
      />
      <Section>
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-semibold text-forest-900">What I can help with</h2>
            <dl className="mt-5 border-b border-line">
              {enquiryTypes.filter((t) => t.detail).map((t) => (
                <div key={t.id} className="border-t border-line py-5">
                  <dt className="font-display text-lg font-semibold text-forest-900">{t.label}</dt>
                  <dd className="mt-1.5 text-[0.9375rem] leading-relaxed text-forest-700">
                    {t.detail}
                    <span className="mt-1.5 block text-forest-500">Helpful to include: {t.include}</span>
                  </dd>
                </div>
              ))}
            </dl>

            <h2 className="mt-12 text-2xl font-semibold text-forest-900">Contact details</h2>
            <ul className="mt-4 space-y-3 text-[0.9375rem]">
              <li>
                <span className="label mr-3 inline-block w-20 text-forest-500">Email</span>
                <a href={`mailto:${profile.email}`} className="link break-all">{profile.email}</a>
              </li>
              <li>
                <span className="label mr-3 inline-block w-20 text-forest-500">Phone</span>
                <a href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`} className="link">{profile.phone}</a>
              </li>
              <li>
                <span className="label mr-3 inline-block w-20 text-forest-500">LinkedIn</span>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link">
                  Profile<span className="sr-only"> (opens in a new tab)</span> <ExternalIcon />
                </a>
              </li>
              <li>
                <span className="label mr-3 inline-block w-20 text-forest-500">Based</span>
                <span className="text-forest-900">{profile.location} (UTC+05:45)</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <h2 className="mb-5 text-2xl font-semibold text-forest-900">Send a message</h2>
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
