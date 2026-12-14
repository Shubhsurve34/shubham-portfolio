import type { Metadata, Viewport } from "next";
import { Anybody, Hanken_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { CommandMenu } from "./command-menu";
import { GITHUB, LINKEDIN, SITE_URL, projects } from "./data";
import "./globals.css";

const siteUrl = SITE_URL;

// Tells search engines who this site is about (shown in Google's knowledge panel and results).
// The @ids match the ones Tactora and Dropzuu use, so Google ties all three sites to one author.
const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Shubham Surve",
      alternateName: "Shubham Anant Surve",
      url: SITE_URL,
      jobTitle: "Computer engineering student and web developer",
      brand: { "@type": "Brand", name: "ShubhTechIN" },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mumbai",
        addressCountry: "IN",
      },
      alumniOf: {
        "@type": "EducationalOrganization",
        name: "St. Xavier's Technical Institute, Mumbai",
      },
      sameAs: [GITHUB, LINKEDIN],
      knowsAbout: [
        "Next.js",
        "TypeScript",
        "React",
        "Firebase",
        "Web development",
      ],
      owns: projects
        .filter((p) => p.link)
        .map((p) => ({
          "@type": "WebApplication",
          name: p.name,
          url: p.link!.href,
          description: p.kind,
        })),
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: "ShubhTechIN",
      url: SITE_URL,
      founder: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#site`,
      name: "ShubhTechIN",
      url: SITE_URL,
      author: { "@id": `${SITE_URL}/#person` },
      publisher: { "@id": `${SITE_URL}/#org` },
      inLanguage: "en-IN",
    },
  ],
};

// Google Search Console "HTML tag" code. Set GOOGLE_SITE_VERIFICATION in Vercel, then redeploy.
const googleVerification = process.env.GOOGLE_SITE_VERIFICATION;

// ShubhTechIN house type, shared with Dropzuu and every later product:
// Anybody (variable width) for display, Hanken Grotesk for reading.
const display = Anybody({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["wdth"],
});

const body = Hanken_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Shubham Surve | ShubhTechIN",
    template: "%s | ShubhTechIN",
  },
  description:
    "Shubham Surve, computer engineering student in Mumbai. Projects, skills and resume. Open to internships.",
  applicationName: "ShubhTechIN",
  authors: [{ name: "Shubham Surve", url: siteUrl }],
  creator: "Shubham Surve",
  verification: googleVerification ? { google: googleVerification } : undefined,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png", sizes: "32x32" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "ShubhTechIN",
    title: "Shubham Surve | ShubhTechIN",
    description:
      "Computer engineering student in Mumbai building Dropzuu and other projects. Open to internships.",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ShubhTechIN, the portfolio of Shubham Surve",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shubham Surve | ShubhTechIN",
    description:
      "Computer engineering student in Mumbai building Dropzuu and other projects. Open to internships.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#E3E8E4",
  colorScheme: "light dark",
};

const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t;if(t==="dark"){var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content","#111814")}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Set the theme before first paint so dark mode doesn't flash. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        <CommandMenu />
        <Analytics />
      </body>
    </html>
  );
}
