import {
  GraduationCap,
  Workflow,
  LayoutDashboard,
  BookOpen,
  Cloud,
} from "lucide-react";

export const projects = [
  {
    id: "salesforce-academy",
    title: "Salesforce Academy – LMS & DMS",
    category: "Professional Project",
    description:
      "A combined Learning Management System and Document Management System supporting student, trainer, and admin workflows.",
    icon: GraduationCap,
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
    ],
    features: [
      "Course and student management",
      "Trainer and live class workflows",
      "Document management",
      "Certificates and learning progress",
    ],
    image: "/projects/salesforce-academy.png",
    liveUrl: "",
    githubUrl: "",
  },
  {
    id: "approval-process",
    title: "Approval Process Configuration",
    category: "Professional Project",
    description:
      "A configurable application workflow system for managing application forms, eligibility rules, document requirements, and applicant processes.",
    icon: Workflow,
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Material UI",
      "Node.js",
      "PostgreSQL",
    ],
    features: [
      "Dynamic application form configuration",
      "Parent-child eligibility criteria",
      "Document upload configuration",
      "Applicant workflow management",
    ],
    image: "/projects/approval-process.png",
    liveUrl: "",
    githubUrl: "",
  },
  {
    id: "dashboard-configuration",
    title: "Dashboard Configuration",
    category: "Professional Project",
    description:
      "A dynamic dashboard configuration interface for building dashboards using configurable modules, layouts, and reusable components.",
    icon: LayoutDashboard,
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Material UI",
      "Tailwind CSS",
    ],
    features: [
      "Dynamic dashboard layouts",
      "Reusable dashboard components",
      "Drag-and-drop configuration",
      "Module-based configuration",
    ],
    image: "/projects/dashboard-configuration.png",
    liveUrl: "",
    githubUrl: "",
  },
];

export const products = [
  {
    id: "echhatra",
    title: "eChhatra",
    category: "Personal Product",
    description:
      "An educational platform designed to help students from standards 6 to 10 access learning materials, assignments, and revision tests.",
    icon: BookOpen,
    technologies: ["React Native", "Expo", "TypeScript", "Supabase"],
    features: [
      "Tutor and student access",
      "Standard, subject, and chapter structure",
      "Study materials and assignments",
      "Revision tests and learning resources",
    ],
    image: "/images/echhatra.png",
    liveUrl: "https://echhatra.com",
    githubUrl: "https://github.com/RavindraThombre",
  },
  {
    id: "bluecloudmentor",
    title: "BlueCloudMentor",
    category: "Personal Brand",
    description:
      "A personal technology brand focused on software development, digital solutions, and technology.",
    icon: Cloud,
    technologies: ["Web Development", "React", "Next.js", "Node.js"],
    features: [
      "Technology and software solutions",
      "Digital product development",
      "Modern web experiences",
    ],
    image: "/images/bluecloudmentor.png",
    liveUrl: "https://bluecloudmentor.com",
    githubUrl: "https://github.com/RavindraThombre",
  },
];
