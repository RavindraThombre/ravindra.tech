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
    "Ravindra Thombre is a Full-Stack Software Developer specializing in React, Next.js, Node.js, TypeScript, PostgreSQL, Java, Spring Boot, and scalable web applications.",

  applicationName: "Ravindra Thombre Portfolio",

  keywords: [
    "Ravindra Thombre",
    "Ravindra Thombre Developer",
    "Ravindra Thombre Portfolio",
    "Full Stack Developer",
    "Software Engineer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "TypeScript Developer",
    "PostgreSQL Developer",
    "Java Developer",
    "Spring Boot Developer",
    "Microservices",
    "Web Application Developer",
  ],

  authors: [{ name: "Ravindra Thombre" }],
  creator: "Ravindra Thombre",
  publisher: "Ravindra Thombre",

  alternates: {
    canonical: "https://ravindra.tech",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://ravindra.tech",
    siteName: "Ravindra Thombre Portfolio",
    title: "Ravindra Thombre | Full-Stack Software Developer",
    description:
      "Explore Ravindra Thombre's portfolio, software development experience, technical skills, and projects.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ravindra Thombre - Full-Stack Software Developer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Ravindra Thombre | Full-Stack Developer",
    description:
      "Full-Stack Developer building modern web applications and scalable digital products.",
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
    icon: "/favicon.svg",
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
