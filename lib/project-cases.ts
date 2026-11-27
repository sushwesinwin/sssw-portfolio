import { pawConnectProject, selectedWork } from "./portfolio-data";

const academy = selectedWork.find(work => work.slug === "job-academy")!;
const village = selectedWork.find(work => work.slug === "village-link")!;

export const projectCases = [
  {
    slug: "paw-connect",
    title: pawConnectProject.name,
    category: "Personal project / Full-stack application",
    role: "Full-stack development",
    summary: pawConnectProject.summary,
    image: "/project-previews/paw-connect.webp",
    stack: pawConnectProject.stack,
    href: pawConnectProject.demoHref,
    github: pawConnectProject.githubHref,
    challenge: "Bring AI pet-care assistance, service booking, and lost-and-found support into one web application for pet parents.",
    solution: "Built a full-stack application with Next.js, React, TypeScript, Tailwind CSS, and Node.js to bring those workflows together.",
    contribution: "The application combines pet-care assistance with practical services and community support. The live application and source repository are available below.",
  },
  {
    slug: "job-academy",
    title: "Job Academy Platform",
    category: "Professional work / Careers & learning",
    role: academy.role,
    summary: academy.summary,
    image: "/project-previews/job-academy.webp",
    stack: academy.images[0].stack,
    href: academy.images[0].href,
    github: null,
    challenge: "Bridge business logic, system architecture, and hands-on feature development for production-ready software.",
    solution: "Combined technical leadership with feature development using Next.js, TypeScript, PostgreSQL, and Prisma. The documented project scope includes a job platform with an AI résumé builder and an online learning platform.",
    contribution: "Worked across business requirements, architecture, and implementation as Technical Lead at Job Academy. This project is presented as professional work; no public source repository is listed.",
  },
  {
    slug: "htwet-toe",
    title: "Htwet Toe",
    category: "Professional work / Agricultural technology",
    role: village.role,
    summary: village.summary,
    image: "/project-previews/htwet-toe.webp",
    stack: village.images[0].stack,
    href: village.images[0].href,
    github: null,
    challenge: "Support production-ready features and third-party API integrations for an agricultural technology network.",
    solution: "Developed platform features with Next.js, React, and TypeScript, supported QA cycles, and authored product and technical documentation.",
    contribution: "Contributed as a Junior Web Developer at Village Link. The work combined implementation, integration, quality assurance, and documentation.",
  },
];
