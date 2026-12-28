import type { Metadata, Viewport } from "next";
import { Archivo, Playfair_Display } from "next/font/google";
import "./globals.css";

const sans = Archivo({ subsets: ["latin"], variable: "--font-sans", weight: ["400", "500", "600", "700", "800"] });
const serif = Playfair_Display({ subsets: ["latin"], variable: "--font-serif", style: ["italic"], weight: ["500", "600"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://ridoy-mojumder.framer.website"),
  title: "Ridoy Mojumder — Frontend & Framer Developer",
  description:
    "Premium portfolio of Ridoy Mojumder, Dhaka-based Frontend & Framer Developer. React, Next.js, TypeScript and Framer builds with motion and 3D detail.",
  openGraph: {
    title: "Ridoy Mojumder — Frontend & Framer Developer",
    description: "React, Next.js, TypeScript and Framer builds with motion and 3D detail.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#040508",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
