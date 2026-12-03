import { useEffect } from "react";
import { SITE, absoluteUrl, CORE_KEYWORDS } from "../content/site";

interface SeoProps {
  /** Page title without the brand suffix. */
  title: string;
  description: string;
  /** Path of this page, e.g. "/features/crm-leads". */
  path: string;
  keywords?: readonly string[];
  /** Absolute or root-relative image for social previews. */
  image?: string;
  /** Extra JSON-LD objects for this page. */
  jsonLd?: Record<string, unknown>[];
  noindex?: boolean;
}

/**
 * Per-page SEO. React 19 hoists <title>/<meta>/<link> into <head>.
 * Emits canonical, Open Graph, Twitter and JSON-LD structured data.
 */
const Seo = ({ title, description, path, keywords, image, jsonLd, noindex }: SeoProps) => {
  const fullTitle = path === "/" ? title : `${title} | ${SITE.name}`;
  const url = absoluteUrl(path);
  const img = image ? (image.startsWith("http") ? image : absoluteUrl(image)) : absoluteUrl(SITE.ogImage);
  const kw = [...(keywords ?? []), ...CORE_KEYWORDS.slice(0, 3)];

  // index.html already has a <title>; update it rather than adding a second one
  useEffect(() => {
    document.title = fullTitle;
  }, [fullTitle]);

  return (
    <>
      <meta name="description" content={description} />
      <meta name="keywords" content={[...new Set(kw)].join(", ")} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}

      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      <meta property="og:locale" content="en_IN" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={img} />

      {jsonLd?.map((data, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      ))}
    </>
  );
};

export default Seo;
