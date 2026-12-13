import { Cloud, GraduationCap } from "lucide-react";
import type { Project } from "@/app/components/projects/Project";

const GITHUB = "https://github.com/RavindraThombre";

// Personal projects only.
export const projects: Project[] = [
  {
    id: "bluecloudmentor",
    title: "BlueCloudMentor",
    category: "Salesforce training platform",
    description:
      "A Salesforce training and certification platform for students and working professionals — live classes, real-world projects, certification guidance and career support in one place.",
    features: [
      "Course catalogue with online checkout (Razorpay)",
      "Live classes, batches and free demo sign-up",
      "Role-based authentication and protected routes",
      "Light and dark themes, responsive on every device",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Tailwind CSS",
      "shadcn/ui",
      "Razorpay",
    ],
    image: "/projects/bluecloudmentor.webp",
    liveUrl: "https://bluecloudmentor.com",
    githubUrl: GITHUB,
    icon: Cloud,
  },
  {
    id: "echhatra",
    title: "eChhatra",
    category: "Digital learning platform",
    description:
      "A digital learning platform for school students from Standard 6 to 10 and their tutors — chapter-wise study material, video lessons, assignments and revision tests.",
    features: [
      "Chapter-wise PDF notes and video lessons",
      "Assignments and revision tests for students",
      "Tutor tools to upload material and create tests",
      "Separate student and tutor roles",
    ],
    technologies: ["Next.js", "TypeScript"], // TODO: update to the real stack
    image: "/projects/echhatra.webp",
    liveUrl: "https://www.echhatra.com",
    githubUrl: GITHUB,
    icon: GraduationCap,
  },
];
