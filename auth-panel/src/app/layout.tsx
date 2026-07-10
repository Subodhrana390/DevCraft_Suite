import type { Metadata } from "next";
import Providers from "./providers";
import "./animations.css";
import "./globals.css";

const geistSans = { variable: "font-sans" };
const geistMono = { variable: "font-mono" };


export const metadata: Metadata = {
  title: {
    default: "DevCraft – Web, Mobile & AI Agent Development Platform",
    template: "%s | DevCraft"
  },
  description: "Enterprise software services platform. Discover, scope, request, and manage Next.js web applications, React Native mobile apps, autonomous AI agents, and custom RAG solutions.",
  metadataBase: new URL("https://devcraft-platform.vercel.app"),
  openGraph: {
    title: "DevCraft – Web, Mobile & AI Agent Development Platform",
    description: "Enterprise software services platform. Discover, scope, request, and manage Next.js web applications, React Native mobile apps, autonomous AI agents, and custom RAG solutions.",
    url: "https://devcraft-platform.vercel.app",
    siteName: "DevCraft",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "DevCraft – Web, Mobile & AI Agent Development Platform",
    description: "Enterprise software services platform. Discover, scope, request, and manage Next.js web applications, React Native mobile apps, autonomous AI agents, and custom RAG solutions.",
    creator: "@devcraft",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    }
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark antialiased h-full`}
      style={{ colorScheme: "dark" }}
    >
      <body className="h-full bg-ink text-body-dev selection:bg-accent-dev selection:text-white custom-scrollbar">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
