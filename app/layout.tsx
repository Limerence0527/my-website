import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_TC } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoSansTC = Noto_Sans_TC({
  variable: "--font-noto-sans-tc",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  display: "swap",
});

const siteUrl = "https://my-website-sigma-gilt.vercel.app";
const title = "林威辰 (Limerence LIN)";
const description =
  "林威辰（Limerence LIN）的自介／形象網站。在讀資訊與通訊學系。希望將創意轉化為程式碼，將想法具象化呈現。";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: title,
  authors: [{ name: "林威辰", url: "https://github.com/Limerence0527" }],
  creator: "林威辰",
  keywords: ["林威辰", "Limerence LIN", "Limerence0527", "資訊與通訊學系"],
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: title,
    locale: "zh_TW",
    type: "website",
    images: [
      {
        url: "/me.jpg",
        width: 744,
        height: 744,
        alt: "林威辰 (Limerence LIN)",
      },
    ],
  },
  twitter: {
    card: "summary",
    title,
    description,
    images: ["/me.jpg"],
  },
  alternates: {
    canonical: siteUrl,
  },
};

const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem("theme");
    var dark =
      stored === "dark" ||
      (stored !== "light" &&
        window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.classList.toggle("dark", dark);
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-Hant"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${notoSansTC.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
