import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const headingFont = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nkechi-portfolio.vercel.app"),
  title: "Nkechi Echeta | Software Developer",
  description: "Software developer portfolio featuring full-stack applications, backend engineering, cloud infrastructure and AI solutions.",
  openGraph: { title: "Nkechi Echeta | Software Developer", description: "Explore engineering projects, architecture, live demos and professional experience.", type: "website", siteName: "Nkechi Echeta Portfolio" },
  twitter: { card: "summary", title: "Nkechi Echeta | Software Developer", description: "Engineering projects, live demos and professional experience." },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${headingFont.variable}`}
    >
      <body className="bg-[#0E0E0E] text-[#F2F2F2] font-sans">
        {children}
      </body>
    </html>
  );
}
