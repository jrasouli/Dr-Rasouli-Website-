import React from 'react';
import { Helmet } from 'react-helmet-async';

interface Breadcrumb {
  name: string;
  item: string;
}

interface SEOProps {
  title: string;
  description: string;
  canonicalPath?: string;
  schema?: string | string[];
  breadcrumbs?: Breadcrumb[];
  /** Keep the page out of search results (used by the 404 page). */
  noindex?: boolean;
  /** Absolute URL for og:image / twitter:image. */
  image?: string;
  /** LCP image to preload, such as the homepage hero AVIF. */
  preloadImage?: string;
  /** Open Graph type. News posts use "article". */
  ogType?: 'website' | 'article';
}

const SEO: React.FC<SEOProps> = ({ title, description, canonicalPath, schema, breadcrumbs, noindex = false, image, preloadImage, ogType = 'website' }) => {
  const domain = 'https://rasouli-md.com';
  const ogImage = image ?? `${domain}/images/dr-rasouli-og-2026.jpg`;
  const canonicalUrl = canonicalPath ? `${domain}${canonicalPath}` : domain;
  
  // If multiple schemas are provided as an array, map them to multiple scripts
  const schemaScripts = Array.isArray(schema) ? schema : schema ? [schema] : [];

  if (breadcrumbs && breadcrumbs.length > 0) {
    const breadcrumbSchema = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": breadcrumbs.map((b, i) => ({
        "@type": "ListItem",
        "position": i + 1,
        "name": b.name,
        "item": b.item.startsWith('http') ? b.item : `${domain}${b.item}`
      }))
    });
    schemaScripts.push(breadcrumbSchema);
  }

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex" />}
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content="Jonathan J. Rasouli, MD, Board-Certified Spinal Neurosurgeon" />
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={canonicalUrl} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={ogImage} />
      
      {/* Canonical URL */}
      {!noindex && <link rel="canonical" href={canonicalUrl} />}
      {preloadImage && <link rel="preload" as="image" href={preloadImage} type="image/avif" fetchPriority="high" />}

      {/* Schema.org Structured Data */}
      {schemaScripts.map((schemaContent, index) => (
        <script type="application/ld+json" key={index}>
          {schemaContent}
        </script>
      ))}
    </Helmet>
  );
};

export default SEO;
