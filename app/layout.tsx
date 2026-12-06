import type { Metadata } from "next";
import { Sora, Space_Grotesk, Source_Code_Pro } from "next/font/google";
import "@/styles/globals.css";
import { DOMAIN, SITE_ICON_PATH } from "@/lib/constants";
import { PortfolioAnalytics } from "@/components/portfolio/analytics";
import { portfolioGa4Id } from "@/lib/portfolio-analytics";

const sora = Sora({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sora",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-grotesk",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-code",
});

export const metadata: Metadata = {
  metadataBase: new URL(DOMAIN),
  title: "Steven Zimmer | Full-Stack & AI Engineer",
  description:
    "Steven Zimmer builds web products, AI workflows, and content platforms for teams and small businesses.",
  icons: {
    icon: [
      {
        url: SITE_ICON_PATH,
        sizes: "any",
      },
      {
        url: SITE_ICON_PATH,
        type: "image/svg+xml",
      },
    ],
    shortcut: SITE_ICON_PATH,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Steven Zimmer",
  url: `${DOMAIN}/`,
  image: `${DOMAIN}/steven-zimmer-headshot.jpg`,
  sameAs: [
    "https://github.com/stevenzimmer",
    "https://www.linkedin.com/in/webdevzim/",
    "https://twitter.com/webdevzim",
  ],
  jobTitle: "Full Stack Engineer",
  worksFor: {
    "@type": "Organization",
    name: "Atlassian",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "UC Berkeley",
  },
  knowsAbout: [
    "Web Development",
    "Software Engineering",
    "AI Integrations",
    "Technical SEO",
    "Growth Engineering",
    "Next.js",
    "React",
    "TypeScript",
    "Sanity CMS",
    "Contentful",
    "HubSpot CMS",
    "WordPress",
    "Node.js",
  ],
  description:
    "Steven Zimmer is a full stack engineer who builds fast web products, AI-enabled workflows, CMS platforms, and technical SEO systems for product, marketing, and go-to-market teams.",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Work",
    email: "stevenzimmer40@gmail.com",
  },
  hasOccupation: {
    "@type": "Occupation",
    name: "Full Stack Engineer",
    skills: [
      "Full Stack Web Development",
      "AI Integrations",
      "Technical SEO",
      "Growth Engineering",
      "Next.js",
      "React",
      "TypeScript",
      "Sanity CMS",
      "Contentful",
      "HubSpot CMS",
      "WordPress",
      "Node.js",
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${spaceGrotesk.variable} ${sourceCodePro.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-sm focus:text-slate-100"
        >
          Skip to content
        </a>
        {children}
        <PortfolioAnalytics
          measurementId={portfolioGa4Id(
            process.env.VERCEL_ENV,
            process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID,
          )}
        />
      </body>
    </html>
  );
}
