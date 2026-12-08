// Renders one or more schema.org JSON-LD objects.
export default function JsonLd({ data }) {
  return (Array.isArray(data) ? data : [data]).map((d, i) => (
    <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, "\\u003c") }} />
  ));
}
