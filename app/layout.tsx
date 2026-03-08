import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nexus-ai-rafly.vercel.app"),
  title: "Nexus AI - By Rafly",
  description: "Pengalaman chat AI modern dengan respons cepat dan antarmuka elegan. Chatbot AI dengan model terbaru dari NVIDIA Qwen3.5-122B.",
  keywords: ["AI", "Chatbot", "NVIDIA", "Qwen", "Artificial Intelligence", "Nexus"],
  authors: [{ name: "Rafly" }],
  creator: "Rafly",
  openGraph: {
    title: "Nexus AI - Chatbot Cerdas",
    description: "Chatbot AI dengan model terbaru dari NVIDIA. Pengalaman chat yang modern dan responsif.",
    url: "https://nexus-ai-rafly.vercel.app",
    siteName: "Nexus AI",
    images: [
      {
        url: "/thumbnail.png",
        width: 1200,
        height: 630,
        alt: "Nexus AI - Thumbnail",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexus AI - By Rafly",
    description: "Chatbot AI dengan model terbaru dari NVIDIA.",
    images: ["/thumbnail.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
