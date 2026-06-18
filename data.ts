import {
  Activity,
  Bot,
  Box,
  Briefcase,
  CheckCircle,
  Cloud,
  Code2,
  Coffee,
  Cpu,
  Database,
  Gauge,
  GitBranch,
  Globe,
  GraduationCap,
  Layers,
  Layout,
  Mail,
  MapPin,
  Monitor,
  Package,
  Palette,
  Phone,
  Server,
  Smartphone,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";

import { FaGithub, FaLinkedin, FaLinkedinIn } from "react-icons/fa6";

export const stats = [
  { label: "Tata Neu, Nielsen & Edusmart", value: "Worked At" },
  { label: "Years Experience", value: "4.5+" },
  { label: "MCA from NIT Trichy", value: "NIT" },
  { label: "NIMCET Rank", value: "AIR 9" },
];

export const highlights = [
  { icon: MapPin, text: "Based in Gurugram, Haryana" },
  { icon: Briefcase, text: "Open for job opportunities" },
  { icon: GraduationCap, text: "CS Graduate from NIT Trichy" },
  { icon: Coffee, text: "Powered by coffee & curiosity" },
];

export const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "swati08tawar@gmail.com",
    href: "mailto:swati08tawar@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 9926003216",
    href: "tel:+9199260032",
  },
//   {
//     icon: MapPin,
//     label: "Location",
//     value: "San Francisco, CA",
//     href: "#",
//   },
];

export const socialLinks = [
  { icon: FaGithub, href: "https://github.com", label: "GitHub" },
  { icon: FaLinkedinIn, href: "https://linkedin.com", label: "LinkedIn" },
];

export const experiences = [
  {
    type: "work",
    title: "Member of Technical Staff II",
    company: "Nielsen Media",
    period: "Sep 2024 - Present",
    description:
      "Led development of scalable campaign workflow systems for digital and TV campaigns, focusing on performance optimization, reusable frontend architecture, and API-driven user experiences.",
    technologies: [
      "React",
      "TypeScript",
      "Redux",
      "JavaScript",
      "Performance Optimization",
      "CI/CD",
    ],
  },
  {
    type: "work",
    title: "Software Development Engineer",
    company: "Edusmart",
    period: "Nov 2023 - Sep 2024",
    description:
      "Built interactive learning platforms including quiz systems, onboarding workflows, gamified modules, and document management features for digital education products.",
    technologies: [
      "React",
      "JavaScript",
      "Intro.js",
      "REST APIs",
      "HTML",
      "CSS",
    ],
  },
  {
    type: "work",
    title: "Senior Frontend Developer",
    company: "Tata Digital (Tata Neu)",
    period: "Aug 2022 - Nov 2023",
    description:
      "Developed large-scale customer-facing features including referral systems, content discovery modules, profile management, and authentication flows for Tata Neu web platform.",
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "MobX",
      "JavaScript",
      "Redux",
    ],
  },
  {
    type: "work",
    title: "Frontend Developer",
    company: "Tata Digital (Tata Neu)",
    period: "Jun 2021 - Aug 2022",
    description:
      "Built responsive onboarding and authentication workflows while contributing to frontend architecture, reusable components, and CI/CD automation.",
    technologies: [
      "React",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "MobX",
      "GitHub Actions",
    ],
  },
  {
    type: "work",
    title: "Frontend Developer Intern",
    company: "Tata Digital (Tata Neu)",
    period: "Jan 2021 - Jun 2021",
    description:
      "Worked on frontend feature development, debugging, and responsive UI implementation while strengthening fundamentals of scalable web application development.",
    technologies: [
      "React",
      "JavaScript",
      "HTML",
      "CSS",
      "Git",
    ],
  },
  {
    type: "education",
    title: "Master of Computer Applications",
    company: "National Institute of Technology Trichy",
    period: "Aug 2018 - May 2021",
    description:
      "Built strong foundations in software engineering, data structures, algorithms, databases, and full-stack application development.",
    technologies: [
      "Data Structures",
      "Algorithms",
      "OOPS",
      "Database Systems",
      "Problem Solving",
    ],
  },
  {
  type: "education",
  title: "Bachelor of Science",
  company: "Devi Ahilya Vishwavidhyalaya Indore",
  period: "July 2014 - May 2017",
  description:
    "Completed undergraduate studies with focus on mathematics and computer science fundamentals, which built my analytical and problem-solving foundation.",
  technologies: [
    "Mathematics",
    "Computer Science",
    "Problem Solving",
  ],
},
];

export const footerSocialLinks = [
  { icon: FaGithub, href: "https://github.com/swati78-tech", label: "GitHub" },
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/swati-tawar/", label: "LinkedIn" },
  { icon: Mail, href: "mailto:swati08tawar@gmail.com", label: "Email" },
];

export const projects = [
 {
  title: "Movie Trailers & Watchlist",
  description: "A curated movie explorer featuring advanced filtering, real-time search, interactive trailers, and a personalized watchlist with fluid infinite scrolling.",
  image: "/images/p5.jpg",
  techStack: ["React", "JavaScript", "Tailwind CSS", "Netlify"],
  demoUrl: "https://tranquil-florentine-621fe4.netlify.app/", 
  githubUrl: "https://github.com/swati78-tech/movie-watchlist",
},
  // {
  //   title: "Task Management App",
  //   description:
  //     "Collaborative project management tool with real-time updates, Kanban boards, and team analytics.",
  //   image: "/images/p2.jpg",
  //   techStack: ["React", "Node.js", "Socket.io", "PostgreSQL"],
  //   demoUrl: "https://example.com",
  //   githubUrl: "https://github.com",
  // },
  // {
  //   title: "AI Content Generator",
  //   description:
  //     "GPT-powered content creation platform for marketers with templates and workflow automation.",
  //   image: "/images/p3.jpg",
  //   techStack: ["React", "Python", "OpenAI", "FastAPI"],
  //   demoUrl: "https://example.com",
  //   githubUrl: "https://github.com",
  // }
];

export const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "React JS", icon: Code2 },
      { name: "Next.js", icon: Globe },
      { name: "TypeScript", icon: Terminal },
      { name: "Redux", icon: Layers },
      { name: "Context API", icon: Cpu },
      { name: "JavaScript", icon: Code2 },
      { name: "HTML5", icon: Layout },
      { name: "CSS3", icon: Palette },
      { name: "SASS/SCSS", icon: Palette },
      { name: "Tailwind CSS", icon: Smartphone },
      { name: "Bootstrap", icon: Smartphone },
      { name: "Material UI", icon: Layout },
      { name: "Styled Components", icon: Palette },
      { name: "Responsive UI", icon: Monitor },
    ],
  },

  {
    title: "Testing & Performance",
    skills: [
      { name: "Jest", icon: Cpu },
      { name: "React Testing Library", icon: Terminal },
      { name: "Code Splitting", icon: Zap },
      { name: "Lazy Loading", icon: Cloud },
      { name: "Virtualized Lists", icon: Database },
      { name: "Core Web Vitals", icon: Activity },
    ],
  },

  {
    title: "Tools & DevOps",
    skills: [
      { name: "Git", icon: GitBranch },
      { name: "CI/CD", icon: Cpu },
      { name: "Webpack", icon: Box },
      { name: "ESLint", icon: CheckCircle },
      { name: "REST APIs", icon: Cloud },
      { name: "Node.js", icon: Server },
    ],
  },

  {
    title: "AI-Assisted Development",
    skills: [
      { name: "GitHub Copilot", icon: Bot },
      { name: "ChatGPT", icon: Sparkles },
      { name: "Cursor", icon: Cpu },
    ],
  },
];