import type { Metadata, Viewport } from "next";
import "./globals.css";
import StructuredData from "./components/seo/StructuredData";

export const metadata: Metadata = {
  metadataBase: new URL("https://ravindra.tech"),

  title: {
    default: "Ravindra Thombre | Full-Stack Developer",
    template: "%s | Ravindra Thombre",
  },

  description:
    "Ravindra Thombre is a Full-Stack Developer specializing in React, Next.js, Node.js, TypeScript, PostgreSQL, and scalable software solutions.",

  applicationName: "Ravindra.Tech",

  keywords: [
    "Ravindra Thombre",
    "Full Stack Developer",
    "Software Engineer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "TypeScript Developer",
    "PostgreSQL",
    "Java Spring Boot",
    "Software Development",
    "Portfolio",
  ],

  authors: [{ name: "Ravindra Thombre" }],
  creator: "Ravindra Thombre",
  publisher: "Ravindra Thombre",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://ravindra.tech",
    siteName: "Ravindra.Tech",
    title: "Ravindra Thombre | Full-Stack Developer",
    description:
      "Explore my software development projects, technical skills, and personal products.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ravindra Thombre - Full-Stack Developer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Ravindra Thombre | Full-Stack Developer",
    description:
      "Full-Stack Developer building modern web applications and digital products.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b1020",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
