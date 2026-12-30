import type { Metadata } from "next";
import { Cute_Font, Noto_Sans_Kannada, Poppins } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { assetPath } from "@/lib/assetPath";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

const cuteFont = Cute_Font({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-cute-latin",
});

const notoKannada = Noto_Sans_Kannada({
  subsets: ["kannada"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-kannada",
});

export const metadata: Metadata = {
  title:
    "Koojugodu Kattemane Tharavadu Trust (Regd.) | Sri Kenchambadevi & Saparivara Daivas",
  description:
    "Official website of Koojugodu Kattemane Tharavadu Trust (Regd.), Ainekidu, Kadaba Taluk — ancestral sanctuary of Sri Kenchambadevi, Sri Rudra Chamundi, and Saparivara Daivas, governed by our constituent house families.",
  icons: {
    icon: assetPath("/images/tharavadu-devi-logo.png"),
    apple: assetPath("/images/tharavadu-devi-logo.png"),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${poppins.variable} ${cuteFont.variable} ${notoKannada.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <LanguageProvider>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
          <WhatsAppFab />
        </LanguageProvider>
      </body>
    </html>
  );
}
