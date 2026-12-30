import type { Metadata, Viewport } from "next";
import { DM_Sans, League_Spartan } from "next/font/google";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { GalleryProvider } from "@/components/gallery";
import { Header } from "@/components/header";
import { ThemeScript } from "@/components/theme-script";
import "./globals.css";

const leagueSpartan = League_Spartan({
  variable: "--font-league-spartan",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.dwardesigns.in"),
  title: {
    default: "Dwar Designs | Architecture and interior design",
    template: "%s | Dwar Designs",
  },
  description:
    "Spaces that shape your life. Dwar Designs is an architecture and interior design studio in Bengaluru, working across India.",
  openGraph: { siteName: "Dwar Designs", locale: "en_IN", type: "website" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#171617" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${leagueSpartan.variable} ${dmSans.variable} antialiased`}
    >
      <head>
        <ThemeScript />
      </head>
      <body className="font-sans">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-ink px-4 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header />
        <GalleryProvider>
          <main id="main">{children}</main>
        </GalleryProvider>
        <Contact />
        <Footer />
      </body>
    </html>
  );
}
