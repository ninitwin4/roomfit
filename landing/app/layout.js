import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SITE_URL } from "@/lib/content";
import "./globals.css";

// The font files live in ./fonts and are served from our own domain, so no
// visitor ever calls Google — and neither does the build.
//
// These were `next/font/google`, which downloads the files at build time. When
// that download fails (Google intermittently serves a URL shape Turbopack
// can't parse), Next doesn't warn — it fails the build with "Can't resolve
// '@vercel/turbopack-next/internal/font/google/font'", once per @font-face.
// That took joinroomfit.com's deploys down on Dec 9. See vercel/next.js#99574.
//
// Each file is the variable font, latin subset — the same subset the Google
// loader was fetching, so the rendered page is unchanged. To update one, take
// the woff2 URL from fonts.googleapis.com/css2 for that family and weight
// range and replace the file; nothing else needs to change.
// EB Garamond loads its real italic, per the design system.
const display = localFont({
  src: [
    { path: "./fonts/eb-garamond-normal-latin.woff2", weight: "500 700", style: "normal" },
    { path: "./fonts/eb-garamond-italic-latin.woff2", weight: "500 700", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
const body = localFont({
  src: [{ path: "./fonts/plus-jakarta-sans-normal-latin.woff2", weight: "400 700", style: "normal" }],
  variable: "--font-body",
  display: "swap",
  adjustFontFallback: "Arial",
});
const data = localFont({
  src: [{ path: "./fonts/jetbrains-mono-normal-latin.woff2", weight: "500 700", style: "normal" }],
  variable: "--font-data",
  display: "swap",
  adjustFontFallback: "Arial",
});

const title = "roomfit — Find a room that fits in San Francisco";
const description =
  "Rooms ranked by how you actually live, with the reason for every score. Join roomfit in your SF neighborhood.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  openGraph: { title, description, url: "/", siteName: "roomfit", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport = {
  themeColor: "#f4f1e5",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${data.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
