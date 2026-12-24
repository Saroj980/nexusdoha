import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { AnimationProvider } from "@/components/providers/AnimationProvider";
import LenisProvider from "@/components/providers/LenisProvider";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Nexus Doha | Doha Transit Tours, Stopovers & MICE Travel",
  description:
    "Doha transit tours from Hamad International Airport, multi-day Qatar stopovers, desert safaris, and corporate MICE logistics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${cormorant.variable} antialiased`}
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
