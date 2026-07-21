import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.elpmarkets.com"),
  title: {
    default: "Ellipsys Financial Markets | Modern Market Access",
    template: "%s | Ellipsys Financial Markets",
  },
  description: "Explore professional market access, Zen trading platforms and client-oriented service from Ellipsys Financial Markets, licensed and regulated by FSC Mauritius.",
  applicationName: "Ellipsys Financial Markets",
  authors: [{ name: "Ellipsys Financial Markets" }],
  creator: "Ellipsys Financial Markets",
  publisher: "Ellipsys Financial Markets",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Ellipsys Financial Markets",
    title: "Institutional legacy. Modern market access.",
    description: "Professional market access, Zen trading platforms, personalised service and FSC Mauritius regulation.",
    url: "/",
  },
  twitter: {
    card: "summary",
    title: "Ellipsys Financial Markets",
    description: "Institutional legacy. Modern market access.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/assets/ellipsys-logo-dark.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#081d2a",
  colorScheme: "light",
};

const organisationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Ellipsys Financial Markets",
  url: "https://www.elpmarkets.com/",
  logo: "https://www.elpmarkets.com/assets/img/footer-logo.png",
  email: "info@elpmarkets.com",
  sameAs: [
    "https://x.com/EllipsysTrade",
    "https://www.linkedin.com/company/financial-financial-markets/",
    "https://www.instagram.com/ellipsys_finance/",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Header />
        {children}
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationSchema).replace(/</g, "\\u003c") }}
        />
        <script src="/ellipsys-ui.js" defer />
      </body>
    </html>
  );
}
