import type {
  Skill,
  SkillCategoryInfo,
  SkillLevelInfo,
} from "../types/skills.types";

/* ==================== SKILL CATEGORIES ====================*/
export const skillCategories: SkillCategoryInfo[] = [
  {
    id: "languages",
    title: "Programming Languages",
    subtitle: "The languages behind my code.",
  },
  {
    id: "frontend",
    title: "Frontend Development",
    subtitle: "Building interactive user experiences.",
  },
  {
    id: "backend",
    title: "Backend & Databases",
    subtitle: "Working with data and backend technologies.",
  },
  {
    id: "ai-workflow",
    title: "AI-Assisted Workflow",
    subtitle: "AI tools that support my development process.",
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    subtitle: "Tools I use throughout development.",
  },
];

/* ==================== SKILL PROFICIENCY LEVELS ====================*/
export const skillLevels: SkillLevelInfo[] = [
  {
    id: "core",
    title: "Core",
    description: "Strong understanding and practical experience.",
  },
  {
    id: "comfortable",
    title: "Comfortable",
    description: "Good working knowledge and practical familiarity.",
  },
  {
    id: "familiar",
    title: "Familiar",
    description: "Basic understanding and introductory experience.",
  },
];

/* ==================== SKILLS ====================*/
export const skills: Skill[] = [
  // ---------- PROGRAMMING LANGUAGES ----------
  {
    id: "javascript",
    name: "JavaScript",
    category: "languages",
    level: "core",
    icon: "javascript",
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "languages",
    level: "comfortable",
    icon: "typescript",
  },
  {
    id: "python",
    name: "Python",
    category: "languages",
    level: "familiar",
    icon: "python",
  },
  {
    id: "c",
    name: "C",
    category: "languages",
    level: "core",
    icon: "c",
  },

  // ---------- FRONTEND DEVELOPMENT ----------
  {
    id: "html5",
    name: "HTML5",
    category: "frontend",
    level: "core",
    icon: "html5",
  },
  {
    id: "css3",
    name: "CSS3",
    category: "frontend",
    level: "core",
    icon: "css3",
  },
  {
    id: "tailwind-css",
    name: "Tailwind CSS",
    category: "frontend",
    level: "core",
    icon: "tailwindcss",
  },
  {
    id: "react",
    name: "React",
    category: "frontend",
    level: "core",
    icon: "react",
  },
  {
    id: "react-router",
    name: "React Router",
    category: "frontend",
    level: "core",
    icon: "reactrouter",
  },
  {
    id: "bootstrap",
    name: "Bootstrap",
    category: "frontend",
    level: "core",
    icon: "bootstrap",
  },
  {
    id: "framer-motion",
    name: "Framer Motion",
    category: "frontend",
    level: "comfortable",
    icon: "framer",
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "frontend",
    level: "familiar",
    icon: "nextdotjs",
  },

  // ---------------------------------------
  // BACKEND & DATABASES
  // ---------------------------------------

  {
    id: "mongodb",
    name: "MongoDB",
    category: "backend",
    level: "familiar",
    icon: "mongodb",
  },
  {
    id: "sql",
    name: "SQL",
    category: "backend",
    level: "comfortable",
    icon: "mysql",
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "backend",
    level: "familiar",
    icon: "postgresql",
  },
  {
    id: "prisma",
    name: "Prisma",
    category: "backend",
    level: "familiar",
    icon: "prisma",
  },

  // ---------------------------------------
  // AI-ASSISTED WORKFLOW
  // ---------------------------------------

  {
    id: "chatgpt",
    name: "ChatGPT",
    category: "ai-workflow",
    level: "core",
    icon: "openai",
  },
  {
    id: "claude",
    name: "Claude",
    category: "ai-workflow",
    level: "core",
    icon: "claude",
  },
  {
    id: "gemini",
    name: "Gemini",
    category: "ai-workflow",
    level: "comfortable",
    icon: "googlegemini",
  },
  {
    id: "github-copilot",
    name: "GitHub Copilot",
    category: "ai-workflow",
    level: "comfortable",
    icon: "githubcopilot",
  },
  {
    id: "grok",
    name: "Grok",
    category: "ai-workflow",
    level: "familiar",
    icon: "grok",
  },
  {
    id: "antigravity",
    name: "Antigravity",
    category: "ai-workflow",
    level: "comfortable",
    icon: "antigravity",
  },

  // ---------------------------------------
  // TOOLS & PLATFORMS
  // ---------------------------------------

  {
    id: "git",
    name: "Git",
    category: "tools",
    level: "comfortable",
    icon: "git",
  },
  {
    id: "github",
    name: "GitHub",
    category: "tools",
    level: "core",
    icon: "github",
  },
  {
    id: "vite",
    name: "Vite",
    category: "tools",
    level: "comfortable",
    icon: "vite",
  },
  {
    id: "figma",
    name: "Figma",
    category: "tools",
    level: "comfortable",
    icon: "figma",
  },
  {
    id: "vercel",
    name: "Vercel",
    category: "tools",
    level: "comfortable",
    icon: "vercel",
  },
  {
    id: "netlify",
    name: "Netlify",
    category: "tools",
    level: "familiar",
    icon: "netlify",
  },
];
