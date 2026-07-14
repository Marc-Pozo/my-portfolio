import awsIcon from '../assets/aws.png';
import athletixImg from "../assets/athletix.jpg"
import keplerImg from "../assets/kepler.jpg"
import theresnogamesImg from "../assets/theresnogames.jpg"
// ─── Types ────────────────────────────────────────────────────────────────────

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface Tech {
  name: string;
  icon: string;
}

export interface Project {
  number: string;
  name: string;
  role: string;
  description: string;
  tech: string[];
  gradient: string;
  image?: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

// ─── Content ──────────────────────────────────────────────────────────────────

const si = (slug: string) => `https://cdn.simpleicons.org/${slug}`;

export const techStack: Tech[] = [
  { name: "TypeScript",       icon: si("typescript") },
  { name: "JavaScript",       icon: si("javascript") },
  { name: "Python",           icon: si("python") },
  { name: "PostgreSQL",       icon: si("postgresql") },
  { name: "React",            icon: si("react") },
  { name: "React Native",     icon: si("react") },
  { name: "Node.js",          icon: si("nodedotjs") },
  { name: "AWS",              icon: awsIcon },
  { name: "Express",          icon: si("express") },
  { name: "Google Cloud",     icon: si("googlecloud") },
  { name: "Git",              icon: si("git") },
  { name: "Docker",           icon: si("docker") },
  { name: "Kubernetes",       icon: si("kubernetes") },
  { name: "GitHub Actions",   icon: si("githubactions") },
  { name: "MongoDB",          icon: si("mongodb") },
  { name: "Redis",            icon: si("redis") },
  { name: "Expo",             icon: si("expo") },
];

export const aboutMeSteps: ProcessStep[] = [
  {
    number: "1",
    title: "Software Engineer",
    description:
      `From learning the in's and out's of game development, to creating full-stack web and native applications I've spent a large part of my life trying to hone my craft.
      In this stage of my career, I'm focused on improving my frontend development skills while diving deeper into cloud architecture and backend systems. 
      I have a deep appreciation for complex systems and could spend hours thinking of ways to improve or optimize them.`,
  },
  {
    number: "2",
    title: "Collaborator & Teammate",
    description:
      `In a field as fast paced and demanding as tech, a project is deployed or destroyed if clear communication and teamwork aren't the #1 priority. 
      I thrive on the energy my team brings, working with passionate, motivated and talented individuals pushes me to my limits and allows me to produce my best work.`,
  },
  {
    number: "3",
    title: "Outside the Code",
    description:
      `Outside of work, I always have some project or hobby I'm excited about. I enjoy exploring new things and challenging myself to learn skills outside of software engineering. 
      Whether its traveling, cooking, playing basketball, practicing the drums or 3d modeling, I like to change things up and discover new passions.`,
  },
];

export const projects: Project[] = [
  {
    number: "1",
    name: "Athletix Social",
    description:
      `Designed, architected and built a cross-platform community driven social platform enabling users to discover nearby parks, rec centers, and local events, securing $35K in pre-seed funding.`,
    tech: ["React Native", "Node.js", "TypeScript", "PostgreSQL", "Redis", "AWS", "OpenAI", "Expo"],
    gradient: "linear-gradient(135deg, #a78bfa 0%, #c4b5fd 40%, #fbbf24 100%)",
    image: athletixImg,
    role: "Founder & Lead Software Engineer"
  },
  {
    number: "2",
    name: "theresnogames",
    description:
      `Developed a game discovery platform with AI-powered semantic search across 120,000+ games, leveraging OpenAI vector embeddings and natural-language queries to drive game searches.`,
    tech: ["React", "Node.js", "TypeScript", "GCP", "PostgreSQL", "OpenAI"],
    gradient: "linear-gradient(135deg, #fbbf24 0%, #f97316 55%, #a78bfa 100%)",
    role: "Full Stack Engineer",
    image: theresnogamesImg
  },
  {
    number: "3",
    name: "PMR Simulation Cluster",
    description:
      "Built the backend system for the PMR Simulation Cluster enabling research teams at the UCF branch of the Florida Space Institute to submit and monitor up to 200 computational jobs in parallel.",
    tech: ["Node.js", "Express", "Docker", "Kubernetes", "REST APIs"],
    gradient: "linear-gradient(135deg, #818cf8 0%, #a78bfa 55%, #e0e7ff 100%)",
    image: keplerImg,
    role: "Backend Engineer"
  },
];

export const experiences: Experience[] = [
  {
    role: "Founder & Lead Software Engineer",
    company: "Athletix Social",
    period: "April 2025 – Present",
    highlights: [
      "Architected a cross-platform social platform (iOS & Android) with React Native, Node.js, TypeScript, PostgreSQL, Redis, and AWS.",
      "Deployed serverless AWS infrastructure (Lambda, API Gateway, S3, SQS, Amplify) supporting 20,000+ monthly API requests.",
      "Built an AI-powered geospatial data pipeline to enrich and index 6,000+ recreational facilities.",
      "Secured $35K in pre-seed funding by delivering a production-ready MVP.",
    ],
  },
  {
    role: "Associate Backend Engineer",
    company: "66degrees",
    period: "June 2024 – June 2025",
    highlights: [
      "Built and deployed 8+ production REST APIs using Node.js, Express, and TypeScript on Google Cloud Platform.",
      "Modernized legacy backend systems, improving deployment efficiency by 60%.",
      "Designed scalable Firestore data models, reducing average query latency.",
      "Containerized backend services with Docker and deployed via CI/CD on Cloud Run.",
    ],
  },
  {
    role: "Software Engineering Intern",
    company: "66degrees",
    period: "June 2022 – June 2024",
    highlights: [
      "Built analytics dashboards and secure cloud based internal tools using SQL, Looker, REST APIs, and GCP.",
      "Provided real-time insights for 20+ stakeholders through automated reporting and visualization.",
    ],
  },
];
