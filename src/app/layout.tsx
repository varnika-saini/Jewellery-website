import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import BottomNav from "@/components/BottomNav";

// next/font self-hosts the fonts at build time → no extra network request,
// faster loads on slow connections, and no layout shift.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const siteName = "Fioree — Handmade Jewellery";
const siteDescription =
  "Premium handmade jewellery — delicate earrings, necklaces, rings, bracelets and anklets in soft pink and rose gold. Crafted with love.";

export const metadata: Metadata = {
  // Update this to your real domain after deploying to Vercel.
  metadataBase: new URL("https://your-store.vercel.app"),
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  keywords: [
    "handmade jewellery",
    "rose gold jewellery",
    "earrings",
    "necklaces",
    "rings",
    "bracelets",
    "anklets",
  ],
  openGraph: {
    title: siteName,
    description: siteDescription,
    type: "website",
    locale: "en_IN",
    siteName,
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
  },
  robots: { index: true, follow: true },
};

// Colors the mobile browser's address bar to match the brand.
export const viewport: Viewport = {
  themeColor: "#B76E79",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="flex min-h-screen flex-col pb-16 md:pb-0">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <BottomNav />
        </CartProvider>
      </body>
    </html>
  );
}
