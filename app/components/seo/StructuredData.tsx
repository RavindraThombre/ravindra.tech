export default function StructuredData() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://ravindra.tech/#person",
        name: "Ravindra Thombre",
        url: "https://ravindra.tech",
        jobTitle: "Full-Stack Software Developer",
        description:
          "Full-Stack Developer specializing in React, Next.js, Node.js, TypeScript, PostgreSQL, Java and Spring Boot.",
        knowsAbout: [
          "React",
          "Next.js",
          "Node.js",
          "TypeScript",
          "PostgreSQL",
          "Java",
          "Spring Boot",
          "Microservices",
          "Software Engineering",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://ravindra.tech/#website",
        url: "https://ravindra.tech",
        name: "Ravindra Thombre",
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
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
