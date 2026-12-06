export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://ravindra.tech/#person",
        name: "Ravindra Thombre",
        url: "https://ravindra.tech",
        jobTitle: "Full-Stack Developer",
        description:
          "Full-Stack Developer specializing in modern web applications, backend systems, and digital products.",
        knowsAbout: [
          "React",
          "Next.js",
          "TypeScript",
          "JavaScript",
          "Node.js",
          "Express.js",
          "PostgreSQL",
          "Java",
          "Spring Boot",
          "Microservices",
        ],
        sameAs: [
          "https://github.com/your-username",
          "https://www.linkedin.com/in/your-profile/",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://ravindra.tech/#website",
        name: "Ravindra.Tech",
        url: "https://ravindra.tech",
        publisher: {
          "@id": "https://ravindra.tech/#person",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
    />
  );
}
