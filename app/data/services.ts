import {
  Monitor,
  LayoutDashboard,
  Server,
  Workflow,
  GraduationCap,
  Cloud,
  Database,
  Boxes,
} from "lucide-react";

export const services = [
  {
    id: "web-development",
    icon: Monitor,
    title: "Full-Stack Web Development",
    description:
      "Building modern, responsive and scalable web applications tailored to business requirements.",
    features: [
      "React & Next.js applications",
      "Responsive UI development",
      "Authentication & authorization",
      "Third-party API integration",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "admin-dashboard",
    icon: LayoutDashboard,
    title: "Admin Panels & Dashboards",
    description:
      "Creating powerful management portals and data-driven dashboards for business operations.",
    features: [
      "Dynamic dashboards",
      "Role-based access control",
      "Data tables & analytics",
      "Configurable UI components",
    ],
    technologies: ["Next.js", "MUI", "Recharts", "TypeScript"],
  },
  {
    id: "backend-api",
    icon: Server,
    title: "Backend & API Development",
    description:
      "Developing reliable backend systems, REST APIs and maintainable application architecture.",
    features: [
      "REST API development",
      "Authentication systems",
      "Business logic implementation",
      "API integrations",
    ],
    technologies: ["Node.js", "Express.js", "Java", "Spring Boot"],
  },
  {
    id: "workflow",
    icon: Workflow,
    title: "Workflow & Approval Systems",
    description:
      "Building configurable business workflows that simplify complex processes and operations.",
    features: [
      "Multi-level approval workflows",
      "Dynamic eligibility criteria",
      "Document configuration",
      "Form and process automation",
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "REST APIs"],
  },
  {
    id: "education",
    icon: GraduationCap,
    title: "Education & LMS Platforms",
    description:
      "Developing digital learning platforms for students, tutors, trainers and administrators.",
    features: [
      "Course management",
      "Student and tutor portals",
      "Assignments and assessments",
      "Learning material management",
    ],
    technologies: ["React", "Next.js", "Node.js", "Supabase"],
  },
  {
    id: "deployment",
    icon: Cloud,
    title: "Deployment & Infrastructure",
    description:
      "Setting up application hosting and deployment workflows for reliable production delivery.",
    features: [
      "VPS deployment",
      "Nginx configuration",
      "Process management",
      "Domain and SSL configuration",
    ],
    technologies: ["Docker", "Nginx", "PM2", "Hostinger"],
  },
  {
    id: "database",
    icon: Database,
    title: "Database Design & Integration",
    description:
      "Designing structured data models and integrating databases with application services.",
    features: [
      "Database schema design",
      "SQL queries and relationships",
      "API data integration",
      "Data validation",
    ],
    technologies: ["PostgreSQL", "MySQL", "MongoDB", "Supabase"],
  },
  {
    id: "saas",
    icon: Boxes,
    title: "SaaS & Digital Product Development",
    description:
      "Building feature-rich digital products with reusable modules and scalable foundations.",
    features: [
      "Multi-module applications",
      "User and role management",
      "Subscription-ready architecture",
      "Product feature development",
    ],
    technologies: ["Next.js", "Node.js", "PostgreSQL", "TypeScript"],
  },
] as const;
