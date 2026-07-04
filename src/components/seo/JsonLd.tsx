type JsonLdProps = {
  data: Record<string, unknown>;
};

/** Emits a JSON-LD structured-data block. `<` is escaped so the serialized JSON
 *  can never break out of the script element. */
export function JsonLd({ data }: JsonLdProps) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
