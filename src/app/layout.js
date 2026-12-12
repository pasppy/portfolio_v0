import { Bricolage_Grotesque, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import { ThemeProvider } from "next-themes";
import Footer from "@/components/footer";
import JsonLd from "@/components/json-ld";
import data from "@/data.json";
import { getSiteUrl, SITE_CONFIG } from "@/lib/site";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: SITE_CONFIG.title,
    template: "%s | Nayedul Alam",
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Nayedul Alam",
    "pasppy",
    "Web Developer",
    "Full Stack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "Software Engineer Portfolio",
    "India",
  ],
  authors: [{ name: SITE_CONFIG.name, url: siteUrl }],
  creator: SITE_CONFIG.name,
  publisher: SITE_CONFIG.name,
  category: "technology",
  openGraph: {
    type: "website",
    locale: SITE_CONFIG.locale,
    url: siteUrl,
    siteName: `${SITE_CONFIG.name} — Portfolio`,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "sujeRsnElBeXHxUc9aslKWlohoWbXE7xIwKRpLjTfZQ",
  },
};

const currentWork = data.works?.[0];

const globalJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: SITE_CONFIG.name,
      alternateName: SITE_CONFIG.handle,
      url: siteUrl,
      email: `mailto:${SITE_CONFIG.email}`,
      jobTitle: "Web Developer",
      description: SITE_CONFIG.description,
      image: `${siteUrl}/opengraph-image`,
      nationality: {
        "@type": "Country",
        name: SITE_CONFIG.location,
      },
      sameAs: [SITE_CONFIG.github, SITE_CONFIG.linkedin],
      knowsAbout: SITE_CONFIG.skills,
      ...(currentWork
        ? {
            worksFor: {
              "@type": "Organization",
              name: currentWork.employer,
              url: currentWork.website_link,
            },
          }
        : {}),
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: SITE_CONFIG.title,
      description: SITE_CONFIG.description,
      inLanguage: "en-US",
      publisher: { "@id": `${siteUrl}/#person` },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={`${bricolage.variable} ${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <a href="#main-content" className="skip-link visually-hidden">
            Skip to main content
          </a>

          <Navbar />

          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>

          <Footer />
        </ThemeProvider>
        <JsonLd data={globalJsonLd} />
      </body>
    </html>
  );
}
