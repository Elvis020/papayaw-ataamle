import type { Metadata, Viewport } from "next";
import { Bowlby_One, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "./site";

const bowlby = Bowlby_One({
  variable: "--font-bowlby",
  weight: "400",
  subsets: ["latin"],
});

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
});

const title = "Papa Yaw Ataamle, stand-up comedian from Ghana";
const description =
  "Ghanaian stand-up comedian. See upcoming shows, watch clips, and book Papa Yaw Ataamle for your event or brand.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${SITE_NAME}` },
  description,
  authors: [{ name: SITE_NAME }],
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "/",
    siteName: SITE_NAME,
    title,
    description,
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Papa Yaw Ataamle leaning in with a big grin beside his name",
      },
    ],
  },
  twitter: { card: "summary_large_image", creator: "@papayawataamle" },
  icons: { icon: "/favicon.png", apple: "/apple-touch-icon.png" },
  verification: { google: "YMnXZw_emmlrmCYNu_4ZjVl5mtDPjZmZjMjRn404yjw" },
};

export const viewport: Viewport = { themeColor: "#ffc414" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bowlby.variable} ${schibsted.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
