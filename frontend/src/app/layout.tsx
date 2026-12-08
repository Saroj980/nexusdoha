import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AnimationProvider } from "@/components/providers/AnimationProvider";
import LenisProvider from "@/components/providers/LenisProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nexus Doha | Premium Tourism & Travel Services",
  description: "Experience the luxury of Qatar with Nexus Doha. Bespoke tours, desert safaris, and exclusive travel experiences in the heart of the Middle East.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} antialiased`}
    >
      <body className="layout-body">
        <LenisProvider>
          <AnimationProvider>
            {children}
          </AnimationProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
