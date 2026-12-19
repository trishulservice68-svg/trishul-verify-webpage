import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ConsultationModal } from "@/components/consultation-modal";
import { site } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default:
      "Trishul Verify | Background Verification Company in Mumbai, India",
    template: "%s | Trishul Verify",
  },
  description:
    "Trishul Verify is a Mumbai-based background verification company offering structured employee screening, employment verification, education verification, address verification and criminal record checks for organisations across India.",
  keywords: [
    "Background Verification Company in Mumbai",
    "Employee Background Verification Services",
    "Background Check Services in India",
    "Employment Verification Services",
    "Education Verification",
    "Address Verification Services",
    "Criminal Background Verification",
    "Corporate Background Screening",
    "Trishul Verify",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title:
      "Trishul Verify | Background Verification Company in Mumbai, India",
    description:
      "Reliable, structured and confidential background verification solutions that help organisations build safer, stronger and more trusted workplaces.",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Trishul Verify | Background Verification Company in Mumbai, India",
    description:
      "Reliable, structured and confidential background verification solutions that help organisations build safer, stronger and more trusted workplaces.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "Business Services",
};

export const viewport: Viewport = {
  themeColor: "#0B1630",
  width: "device-width",
  initialScale: 1,
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      description: site.description,
      email: site.email,
      telephone: site.phones.map((phone) => `+91${phone.raw.replace(/^0/, "")}`),
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Samarth Bldg, A-103, Opp. Gundecha Trillium, Chikhal Wadi, Thakur Village, Kandivali East",
        addressLocality: "Mumbai",
        addressRegion: "Maharashtra",
        postalCode: "400101",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "Country", name: "India" },
        { "@type": "City", name: "Mumbai" },
      ],
      knowsAbout: [
        "Background Verification",
        "Employee Screening",
        "Employment Verification",
        "Education Verification",
        "Address Verification",
        "Criminal Record Verification",
        "Due Diligence",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: site.email,
        telephone: "+919354661288",
        availableLanguage: ["English", "Hindi", "Marathi"],
        areaServed: "IN",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      publisher: { "@id": `${site.url}/#organization` },
      inLanguage: "en-IN",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${inter.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <ConsultationModal />
      </body>
    </html>
  );
}
