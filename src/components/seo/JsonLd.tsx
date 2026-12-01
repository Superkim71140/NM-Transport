import React from 'react';

/**
 * Native, server-rendered JSON-LD emitter.
 *
 * Uses a plain <script type="application/ld+json"> element (NOT next/script) so
 * structured data is present in the very first HTML byte returned to
 * Googlebot, Bingbot and AI crawlers (ChatGPT, Perplexity, Gemini).
 *
 * `<` is escaped to \u003c to prevent premature </script> termination (XSS-safe
 * when any string originates from content).
 */
export function JsonLd({
  id,
  data,
}: {
  id?: string;
  data: unknown;
}): React.ReactElement {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  );
}

export default JsonLd;
