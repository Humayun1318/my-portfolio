export const education = [
  {
    title: "Bachelor of Science in Computer Science and Engineering (CSE)",
    description: "East Delta University, Chattogram, Bangladesh | Graduation: 2024",
    link: "https://www.eastdelta.edu.bd",
  },
  {
    title: "Higher Secondary School Certificate (HSC)",
    description: "South Asian College, Chattogram, Bangladesh | Passed: 2018",
    link: "https://sacctg.com/",
  },
];

// experiences.ts
// export const experiences = [
//   {
//     title: "Deputy Project Manager",
//     company: "Financial Improvement Organization (FIO)",
//     duration: "Jan 2022 – Jan 2023",
//     description: [
//       "Managed financial and social sector projects including timeline management, resource allocation, and team coordination",
//       "Developed and implemented financial strategies for organizational growth",
//       "Led social initiatives focused on community development programs",
//       "Ensured project goals were met through rigorous execution monitoring",
//     ],
//     skills: [
//       "Project Management",
//       "Team Leadership",
//       "Financial Strategy",
//       "Community Development",
//     ],
//   },
// ];
// experiences.ts
// export const experiences = [
//   {
//     title: "Jr. Backend Developer (Node.js)",
//     company: "RentYard Ltd.",
//     duration: "Oct 2025 – Present",
//     description: [
//       "Contributing to the development and maintenance of backend services for a property rental and management platform",
//       "Building and maintaining RESTful APIs using Node.js, Express.js, and TypeScript",
//       "Implementing server-side business logic with a focus on performance, security, and scalability",
//       "Automating backend tasks using cron jobs for scheduled system processes",
//       "Utilizing basic Redis caching to improve application performance",
//       "Collaborating with senior backend and frontend developers to integrate third-party APIs and debug issues",
//       "Taking ownership of assigned modules during the probation period",
//     ],
//     skills: [
//       "TypeScript",
//       "Node.js",
//       "Express.js",
//       "MongoDB",
//       "Mongoose",
//       "Redis",
//       "REST APIs",
//       "Cron Jobs",
//       "Backend Development",
//     ],
//   },

//   {
//     title: "Front-End Intern (Next.js / React.js)",
//     company: "RentYard Ltd.",
//     duration: "Jul 2025 – Sep 2025",
//     description: [
//       "Contributed to building RentYard.com, a modern property rental and management web application",
//       "Translated Figma UI designs into responsive, pixel-perfect front-end interfaces",
//       "Developed scalable features using Next.js, React.js, and TypeScript",
//       "Managed API requests and caching using Axios and TanStack Query (React Query)",
//       "Handled dynamic and validated forms using React Hook Form",
//       "Collaborated with UI/UX, backend, and mobile teams in an Agile environment",
//       "Ensured performance, accessibility, and responsiveness across devices",
//     ],
//     skills: [
//       "Next.js",
//       "React.js",
//       "TypeScript",
//       "Tailwind CSS",
//       "React Hook Form",
//       "TanStack Query",
//       "Axios",
//       "Context API",
//       "Redux",
//       "HTML5",
//       "CSS",
//       "Git",
//       "GitHub",
//       "Frontend Development",
//     ],
//   },

//   {
//     title: "Deputy Project Manager",
//     company: "Financial Improvement Organization (FIO)",
//     duration: "Jan 2022 – Jan 2023",
//     description: [
//       "Managed financial and social sector projects including timeline management, resource allocation, and team coordination",
//       "Developed and implemented financial strategies for organizational growth",
//       "Led social initiatives focused on community development programs",
//       "Ensured project goals were met through rigorous execution monitoring",
//     ],
//     skills: [
//       "Project Management",
//       "Team Leadership",
//       "Financial Strategy",
//       "Community Development",
//     ],
//   },
// ];
export type ExperienceType = "full-time" | "internship" | "non-tech";

export interface Experience {
  title: string;
  company: string;
  location: string;
  duration: string;
  type: ExperienceType;
  description: string[];
  skills: string[];
}

export const experiences: Experience[] = [
  {
    title: "Jr. Backend Developer",
    company: "RentYard, Inc.",
    location: "Texas, US · Remote",
    duration: "Oct 2025 – Feb 2026",
    type: "full-time",
    description: [
      "Developed and maintained 150+ RESTful API endpoints supporting core features of a production-grade property rental platform.",
      "Designed standardized API response structures that improved frontend integration efficiency by ~20%, reducing back-and-forth between teams.",
      "Implemented Redis caching strategies that cut redundant database calls and improved average API response performance by ~10%.",
      "Automated time-sensitive backend workflows using node-cron scheduled jobs, reducing manual intervention for recurring system tasks.",
      "Collaborated directly with frontend engineers to align API contracts early in the sprint cycle, minimizing integration bottlenecks.",
    ],
    skills: [
      "Node.js",
      "Express.js",
      "TypeScript",
      "MongoDB",
      "Mongoose",
      "Redis",
      "REST APIs",
      "node-cron",
      "JWT",
    ],
  },

  {
    title: "Front-End Intern — Next.js / React.js",
    company: "RentYard, Inc.",
    location: "Texas, US · Remote",
    duration: "Jul 2025 – Sep 2025",
    type: "internship",
    description: [
      "Contributed to 2 live production applications — rentyard.com and influencercave.com — during a 3-month internship, earning a Certificate of Completion and a Letter of Recommendation.",
      "Converted 30+ Figma UI screens into fully responsive, pixel-perfect components using Next.js, React.js, and TypeScript with cross-device compatibility.",
      "Integrated and managed 20+ API endpoints via Axios and TanStack Query (React Query), improving data fetching efficiency and reducing redundant network calls by 5–10%.",
      "Implemented Redux and Context API for scalable state management across multiple modules, cutting prop drilling complexity and improving code maintainability.",
      "Delivered features in an Agile team environment, collaborating with UI/UX, backend, and mobile engineers within defined sprint timelines.",
    ],
    skills: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      "Axios",
      "Redux",
      "Context API",
      "React Hook Form",
    ],
  },

  {
    title: "Deputy Project Manager",
    company: "Financial Improvement Organization (FIO)",
    location: "Bangladesh",
    duration: "Jan 2022 – Jan 2023",
    type: "non-tech",
    description: [
      "Coordinated cross-functional teams across multiple social and financial sector projects, managing timelines, resource allocation, and stakeholder communication.",
      "Monitored project execution against defined goals, identifying blockers early and adjusting plans to keep delivery on track.",
      "Led community development initiatives, gaining practical experience in structured problem-solving and team leadership under real organizational constraints.",
    ],
    skills: [
      "Project Management",
      "Team Leadership",
      "Stakeholder Communication",
      "Planning & Coordination",
    ],
  },
];
