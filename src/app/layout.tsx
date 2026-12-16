import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";
import { siteContent } from "@/lib/content";
import { SiteProvider } from "@/components/SiteContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-lora",
});

export const metadata: Metadata = {
  title: siteContent.site.title,
  description: siteContent.site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${lora.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col bg-white text-ink antialiased selection:bg-slateRoyal selection:text-white">
        <SiteProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <BookingModal />
        </SiteProvider>
      </body>
    </html>
  );
}
