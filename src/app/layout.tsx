import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { CustomCursor } from "@/components/cursor/custom-cursor";
import { personal } from "@/data/resume";
import { siteUrl } from "@/lib/site";

const title = "Ankita Das | Data Analyst Portfolio - SQL, Power BI, Advanced Excel";
const description =
  "Portfolio of Ankita Das, an aspiring Data Analyst skilled in SQL, Power BI, and Advanced Excel. Explore data analytics projects, dashboards, and business intelligence case studies.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Data Analyst",
    "SQL Developer",
    "Power BI Developer",
    "Data Analyst Portfolio",
    "Business Intelligence",
    "Data Visualization",
    "Advanced Excel Analyst",
    "Ankita Das",
  ],
  authors: [{ name: personal.name }],
  creator: personal.name,
  openGraph: {
    type: "website",
    url: siteUrl,
    title,
    description,
    siteName: `${personal.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1020",
  colorScheme: "dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name,
  jobTitle: personal.title,
  email: personal.email,
  telephone: personal.phone,
  url: siteUrl,
  sameAs: [personal.linkedin, personal.github],
  knowsAbout: ["SQL", "Power BI", "Advanced Excel", "Data Analysis", "Business Intelligence"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#0b1020] text-slate-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <SmoothScroll>
          <CustomCursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
