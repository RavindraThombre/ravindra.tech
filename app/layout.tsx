import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import StructuredData from "./components/seo/StructuredData";

// Use the exact host your site is served from (www or non-www) everywhere.
const SITE_URL = "https://www.ravindra.tech";

const DESCRIPTION =
  "Ravindra Thombre is a full-stack software engineer in Pune building fast, reliable web products with React, Next.js, TypeScript, Node.js, Java, Spring Boot and PostgreSQL.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Ravindra Thombre | Full-Stack Software Engineer",
    template: "%s | Ravindra Thombre",
  },

  description: DESCRIPTION,
  applicationName: "Ravindra Thombre Portfolio",

  keywords: [
    "Ravindra Thombre",
    "Ravindra Thombre portfolio",
    "Full-stack developer Pune",
    "Software engineer Pune",
    "React developer",
    "Next.js developer",
    "TypeScript developer",
    "Node.js developer",
    "Java Spring Boot developer",
    "PostgreSQL",
    "Microservices",
  ],

  authors: [{ name: "Ravindra Thombre", url: SITE_URL }],
  creator: "Ravindra Thombre",
  publisher: "Ravindra Thombre",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Ravindra Thombre",
    title: "Ravindra Thombre | Full-Stack Software Engineer",
    description:
      "Portfolio of Ravindra Thombre — full-stack software engineer. Skills, experience and projects including BlueCloudMentor and eChhatra.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ravindra Thombre — Full-Stack Software Engineer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Ravindra Thombre | Full-Stack Software Engineer",
    description:
      "Full-stack software engineer building fast, reliable web products.",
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
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
  },

  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Colour of the mobile browser bar (follows the device setting)
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1020" },
  ],
  colorScheme: "light dark",
};

// Runs before the page paints: applies dark mode only if the visitor chose it,
// so there is no flash of the wrong theme. Light is the default.
const themeScript = `try{if(localStorage.getItem("portfolio-theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
