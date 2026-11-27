import type { Metadata } from "next";
import { Cairo, Playfair_Display, DM_Sans } from "next/font/google";
import { LocaleProvider } from "@/lib/locale-context";
import LocaleShell from "@/components/layout/LocaleShell";
import { site } from "@/lib/site";
import "./globals.css";

const cairo = Cairo({
  subsets: ["latin", "arabic"],
  weight: ["200", "400", "500", "600", "700"],
  variable: "--font-cairo",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "AET Clinics",
    "Dr. Ahmed Nageeb Taha",
    "Dr. Ebrahim Taha",
    "Neurosurgery Cairo",
    "Spine Surgery Sheikh Zayed",
    "Psychiatrist Cairo",
    "Online Psychiatry Egypt",
    "عيادات AET",
    "د. أحمد نجيب طه",
    "د. إبراهيم طه",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    url: site.url,
    locale: "en_US",
    alternateLocale: ["ar_EG"],
    images: [
      {
        url: "/images/aet-clinic-facility.jpg",
        width: 1200,
        height: 630,
        alt: "AET Clinics — Neurosurgery & Psychiatry in Sheikh Zayed City",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    images: ["/images/aet-clinic-facility.jpg"],
  },
};

const localeInitScript = `(function(){try{var l=localStorage.getItem("aet-locale");if(l==="ar"||l==="en"){document.documentElement.dir=l==="ar"?"rtl":"ltr";document.documentElement.lang=l;document.documentElement.setAttribute("data-lang",l);}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${cairo.variable} ${playfair.variable} ${dmSans.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: localeInitScript }} />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col">
        <LocaleProvider>
          <LocaleShell>{children}</LocaleShell>
        </LocaleProvider>
      </body>
    </html>
  );
}
