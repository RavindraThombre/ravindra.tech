const SITE_URL = "https://www.ravindra.tech";

export default function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Ravindra Thombre",
        url: SITE_URL,
        image: `${SITE_URL}/og-image.png`,
        jobTitle: "Full-Stack Software Engineer",
        description:
          "Full-stack software engineer building fast, reliable web products with React, Next.js, TypeScript, Node.js, Java, Spring Boot and PostgreSQL.",
        email: "mailto:ravindrathombre66@gmail.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Pune",
          addressRegion: "Maharashtra",
          addressCountry: "IN",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Sinhgad Institute of Management",
        },
        sameAs: [
          "https://github.com/RavindraThombre",
          "https://www.linkedin.com/in/ravindra-thombre-3823371ba/",
        ],
        knowsAbout: [
          "React",
          "Next.js",
          "TypeScript",
          "Node.js",
          "Java",
          "Spring Boot",
          "PostgreSQL",
          "Microservices",
          "Full-stack web development",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Ravindra Thombre",
        inLanguage: "en-IN",
        publisher: { "@id": `${SITE_URL}/#person` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
