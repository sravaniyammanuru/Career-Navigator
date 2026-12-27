import { Helmet } from "react-helmet-async";

interface SEOProps {
  title: string;
  description: string;
  canonicalPath?: string;
  keywords?: string;
  ogImage?: string;
  ogType?: string;
  noIndex?: boolean;
  jsonLd?: Record<string, unknown>;
}

const BASE_URL = "https://career-navigator--yammanurusravan.replit.app";
const DEFAULT_IMAGE = `${BASE_URL}/opengraph.jpg`;
const DEFAULT_KEYWORDS = "career guidance, Indian students, career paths after 10th, career paths after 12th, career roadmap, AI career chatbot, career counseling, job opportunities India, NEET, JEE, UPSC, CA, MBA, engineering, medical, commerce, arts, career planning";

export function SEO({
  title,
  description,
  canonicalPath = "",
  keywords = DEFAULT_KEYWORDS,
  ogImage = DEFAULT_IMAGE,
  ogType = "website",
  noIndex = false,
  jsonLd,
}: SEOProps) {
  const fullTitle = `${title} | WhatsNext`;
  const canonicalUrl = `${BASE_URL}${canonicalPath}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="robots" content={noIndex ? "noindex, nofollow" : "index, follow"} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="WhatsNext" />
      <meta property="og:locale" content="en_IN" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:creator" content="@whatsnext" />

      {/* JSON-LD Structured Data */}
      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      )}
    </Helmet>
  );
}

/* Pre-built JSON-LD schemas */
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "WhatsNext",
  url: BASE_URL,
  description: "Free AI-powered career guidance for Indian students. Explore 53+ career paths with detailed roadmaps, real salary data, and honest advice.",
  potentialAction: {
    "@type": "SearchAction",
    target: `${BASE_URL}/careers?search={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "WhatsNext",
  url: BASE_URL,
  logo: `${BASE_URL}/favicon.svg`,
  sameAs: [
    "https://linkedin.com/in/sravani-yammanuru",
  ],
};

export const faqPageSchema = (faqs: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.answer,
    },
  })),
});

export const courseSchema = (
  name: string,
  description: string,
  category: string,
  duration: string,
  salary: string,
  provider: string = "WhatsNext"
) => ({
  "@context": "https://schema.org",
  "@type": "Course",
  name,
  description,
  provider: {
    "@type": "Organization",
    name: provider,
  },
  educationalCredentialAwarded: `${category} Career Path`,
  timeToComplete: duration,
  offers: {
    "@type": "Offer",
    category: "Career Guidance",
    price: "99",
    priceCurrency: "INR",
  },
});
