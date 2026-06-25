import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import LayoutShell from "@/components/LayoutShell";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Khan Builders & Developers | Premium Real Estate",
  description:
    "Khan Builders & Developers — Premium residential and commercial developments across India. Elevating landscapes and redefining modern living through meticulous architecture.",
  openGraph: {
    title: "Khan Builders & Developers | Premium Real Estate",
    description:
      "Premium residential and commercial developments across India. Discover luxury villas, apartments, and commercial spaces.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body
        style={{
          fontFamily: "Inter, sans-serif",
          background: "#FFFFFF",
          color: "#111111",
          margin: 0,
          padding: 0,
        }}
      >
        <LayoutShell>{children}</LayoutShell>
      </body>
    </html>
  );
}
