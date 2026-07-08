import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const description =
  "A private capital system building, allocating, and compounding assets across business, digital, and reserve holdings.";

export const metadata: Metadata = {
  metadataBase: new URL("https://pinnateflow.com"),
  title: {
    default: "PinnateFlow — Private Capital",
    template: "%s · PinnateFlow",
  },
  description,
  keywords: [
    "private capital",
    "asset allocation",
    "cashflow",
    "crypto",
    "wealth building",
  ],
  openGraph: {
    title: "PinnateFlow — Private Capital",
    description,
    type: "website",
    siteName: "PinnateFlow",
  },
  twitter: {
    card: "summary_large_image",
    title: "PinnateFlow — Private Capital",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${display.variable} ${mono.variable} antialiased`}
    >
      <body className="noise min-h-screen bg-background text-foreground">
        <a
          href="#top"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.18em] focus:text-black"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
