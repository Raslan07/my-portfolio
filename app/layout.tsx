import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Instrument_Sans } from "next/font/google";
import { SkipLink } from "@/components/ui/SkipLink";
import "../styles/globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
  weight: ["400", "500", "600"],
});

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://raslan07.vercel.app"
).replace(/\/$/, "");

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F7F9" },
    { media: "(prefers-color-scheme: dark)", color: "#0D1117" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mostafa Raslan, Computer Science Student & Frontend Engineer",
    template: "%s | Mostafa Raslan",
  },
  description:
    "Portfolio of Mostafa Raslan (@Raslan07), Computer Science student and frontend engineer in Egypt building interfaces with React, Next.js, TypeScript, and C++.",
  keywords: [
    "Mostafa Raslan",
    "Raslan07",
    "Frontend Engineer",
    "Computer Science",
    "React",
    "Next.js",
    "TypeScript",
    "C++",
    "Egypt",
  ],
  authors: [{ name: "Mostafa Raslan", url: "https://github.com/Raslan07" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Mostafa Raslan, Computer Science Student & Frontend Engineer",
    description:
      "Frontend engineering, React and Next.js interfaces, and systems foundations in C++.",
    type: "website",
    url: "/",
    siteName: "Mostafa Raslan",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Mostafa Raslan, Computer Science Student & Frontend Engineer",
    description:
      "Frontend engineering, React and Next.js interfaces, and systems foundations in C++.",
  },
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;}catch(e){}})();`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mostafa Raslan",
  alternateName: "Raslan07",
  url: siteUrl,
  email: "mailto:raslanspeed007@gmail.com",
  jobTitle: "Computer Science Student & Frontend Engineer",
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "Faculty of Science, Computer Science Department",
  },
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
  },
  sameAs: [
    "https://github.com/Raslan07",
    "https://linkedin.com/in/mostafa-hussin-145414347",
    "https://www.facebook.com/raslanr7",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${ibmPlexMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-bg font-sans text-ink antialiased">
        <SkipLink />
        {children}
      </body>
    </html>
  );
}
