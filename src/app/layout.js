import { Poppins } from "next/font/google";
import "./globals.css";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import { siteConfig as s } from "@/config/site";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins", display: "swap" });

export const metadata = {
  metadataBase: new URL(s.url),
  title: { default: `${s.name} | Waterproofing Contractors in Delhi NCR`, template: `%s | ${s.shortName}` },
  description: s.description,
  keywords: s.keywords,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_IN", siteName: s.name, title: s.name, description: s.description, url: s.url },
  twitter: { card: "summary_large_image", title: s.name, description: s.description },
  robots: { index: true, follow: true },
};
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#0a1f44" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: s.name, url: s.url, telephone: s.phone, email: s.email, description: s.description,
  address: { "@type": "PostalAddress", addressLocality: "New Delhi", addressCountry: "IN" },
  areaServed: s.areas, slogan: s.tagline,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={poppins.variable}>
      <body className="font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
        <Navbar topBar={<TopBar />} />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
