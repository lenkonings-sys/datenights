import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: {
    default: "DateNights - Maak van elke avond een onvergetelijke date",
    template: "%s | DateNights",
  },
  description:
    "Ontdek unieke date-ervaringen, genereer het perfecte date-idee en bestel zelfgemaakte moord-mysteries, escape rooms en meer. Voor stellen in heel Nederland.",
  keywords: [
    "date ideeën", "date night", "date avond", "moord mysterie",
    "escape room thuis", "date generator", "date inspiratie",
    "romantische avond", "date challenges", "cadeau stellen",
  ],
  authors: [{ name: "DateNights" }],
  creator: "DateNights",
  metadataBase: new URL("https://datenights-lyart.vercel.app"),
  openGraph: {
    type: "website",
    locale: "nl_NL",
    siteName: "DateNights",
    title: "DateNights — Maak van elke avond een onvergetelijke date",
    description:
      "Unieke date-ervaringen voor thuis. Moord-mysteries, escape rooms, date challenges en meer. Direct te downloaden!",
  },
  twitter: {
    card: "summary_large_image",
    title: "DateNights - Maak van elke avond een onvergetelijke date",
    description:
      "Unieke date-ervaringen voor thuis. Direct te downloaden!",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-warmwit text-donkergrijs`}
      >
        {children}
      </body>
    </html>
  );
}
