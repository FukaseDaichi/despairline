import type { Metadata, Viewport } from "next";
import "./globals.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const appName = "絶望ライン コマンドボード";

export const metadata: Metadata = {
  title: appName,
  description: "謎解きゲーム用のコマンドボード",
  manifest: `${basePath}/manifest.webmanifest`,
  applicationName: appName,
  appleWebApp: {
    capable: true,
    title: "コマンドボード",
    statusBarStyle: "black-translucent"
  },
  formatDetection: {
    telephone: false
  },
  icons: {
    icon: `${basePath}/icons/icon.svg`,
    apple: `${basePath}/icons/apple-touch-icon.png`
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#111111"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
