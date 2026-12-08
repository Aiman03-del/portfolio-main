import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

interface SEOProps {
  title: string;
  description?: string;
  type?: string;
  name?: string;
}

const SITE = 'https://aiman-uddin.vercel.app';
const OG_IMAGE = `${SITE}/og-image.jpg`;

export default function SEO({ title, description, type = 'website', name = 'Aiman Uddin' }: SEOProps) {
  const { pathname } = useLocation();
  const metaDescription =
    description ||
    "Portfolio of Aiman Uddin Siam, a junior full-stack developer in Chattogram, Bangladesh. I build fast, modern websites and web apps with React, Next.js and TypeScript.";
  const fullTitle = `${title} | ${name}`;
  const canonical = `${SITE}${pathname === '/' ? '/' : pathname}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content="Aiman Uddin Siam" />
      <meta property="og:image" content={OG_IMAGE} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={OG_IMAGE} />
      <meta name="twitter:creator" content="@au_siaam" />
    </Helmet>
  );
}
