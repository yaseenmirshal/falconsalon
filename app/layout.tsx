
import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import LanguageGate from "./Components/layout/languagegate";
import WhatsAppButton from "./Components/Whatsappicon";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://your-domain.com"),

  title: {
    default: "Falcon Beauty Lounge | Premium Grooming & Wellness",
    template: "%s | Falcon Beauty Lounge",
  },

  description:
    "Discover Falcon Beauty Lounge, your destination for premium grooming, haircuts, beard styling, facial treatments, massage, and wellness services.",

  keywords: [
    "Falcon Beauty Lounge",
    "Beauty Lounge",
    "Men's Grooming",
    "Hair Cutting",
    "Beard Styling",
    "Facial Treatments",
    "Hydra Facial",
    "Massage Therapy",
    "Moroccan Bath",
    "Spa Services",
  ],

  authors: [{ name: "Falcon Beauty Lounge" }],

  creator: "Falcon Beauty Lounge",

  openGraph: {
    title: "Falcon Men Salon",
    description:
      "More than grooming. Experience premium haircuts, beard styling, facial treatments, and wellness services at Falcon Beauty Lounge.",
    url: "https://your-domain.com",
    siteName: "Falcon Beauty Lounge",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Falcon Beauty Lounge",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Falcon Beauty Lounge | Premium Grooming & Wellness",
    description:
      "Premium grooming, personal care, and wellness experiences.",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <body className={`${serif.variable} ${sans.variable}`}>
        <LanguageGate>
        {children}
        <WhatsAppButton/>
        </LanguageGate>
      </body>
    </html>
  );
}
