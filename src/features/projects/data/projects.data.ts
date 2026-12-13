import type { Project } from "../types/project.types";

export const projects: Project[] = [
  {
    id: "bytespace",
    title: "ByteSpace",
    category: "REACT APP",

    tagline:
      "A learning space where discovering your next skill feels effortless.",

    technologies: [
      "VITE",
      "REACT 19",
      "TYPESCRIPT",
      "TAILWIND CSS",
      "REACT ROUTER",
      "LUCIDE REACT",
      "MOTION",
    ],

    screenshots: [
      {
        src: "/images/projects/byteSpace-home.png",
        alt: "ByteSpace online learning platform homepage",
      },
      {
        src: "/images/projects/byteSpace-courses.png",
        alt: "ByteSpace course discovery page with course listings and filtering",
      },
      {
        src: "/images/projects/byteSpace-login.png",
        alt: "ByteSpace login interface",
      },
    ],

    liveUrl: "https://byte-space-web-seven.vercel.app/",
    githubUrl: "https://github.com/MahmudaJahan99/Byte-Space",
    size: "large",
    previewBackground:
      "radial-gradient(circle at 50% 80%, #19294A 0%, #0E1524 100%)",
  },

  {
    id: "floka",
    title: "Floka",
    category: "REACT WEBSITE",

    tagline:
      "A creative digital presence bringing agency storytelling and interactive design together.",

    technologies: [
      "REACT 19",
      "TAILWIND CSS 4",
      "DAISYUI",
      "SWIPER.JS",
      "REACT COUNTUP",
      "REACT ICONS",
      "EMAILJS",
      "VITE",
    ],

    screenshots: [
      {
        src: "/images/projects/floka-home.png",
        alt: "Floka digital agency website homepage with hero section and navigation",
      },
      {
        src: "/images/projects/floka-team.png",
        alt: "Floka agency's team",
      },
      {
        src: "/images/projects/floka-contact.png",
        alt: "Floka digital agency contact section with inquiry form",
      },
    ],

    liveUrl: "https://floka-home-replica.vercel.app/",
    githubUrl: "https://github.com/MahmudaJahan99/Floka-agency-clone",
    size: "medium",
    previewBackground:
      "radial-gradient(circle at 50% 65%, #1D333C 0%, #101B20 100%)",
  },

  {
    id: "cara",
    title: "Cara",
    category: "ECOMMERCE WEBSITE",

    tagline:
      "A modern fashion storefront designed to make online shopping feel effortless.",

    technologies: ["HTML5", "CSS3", "JAVASCRIPT"],

    screenshots: [
      {
        src: "/images/projects/cara-home.png",
        alt: "CARA fashion ecommerce homepage featuring promotional banners and product collections",
      },
      {
        src: "/images/projects/cara-shop.png",
        alt: "CARA online shop page displaying fashion products in a responsive product grid",
      },
      {
        src: "/images/projects/cara-sale.png",
        alt: "CARA ecommerce contact sales section",
      },
    ],

    liveUrl: "https://mahmudajahan99.github.io/Cara-Ecommerce-Website/",
    githubUrl: "https://github.com/MahmudaJahan99/Cara-Ecommerce-Website",
    size: "medium",
    previewBackground: "#132320",
  },

  {
    id: "taskly",
    title: "Taskly",
    category: "REACT APP",

    tagline: "A little more organized, one completed task at a time.",

    technologies: [
      "REACT 19",
      "TAILWIND CSS",
      "ZUSTAND",
      "REACT ROUTER",
      "MOTION",
      "REACT ICONS",
      "VITE",
    ],

    screenshots: [
      {
        src: "/images/projects/taskly-home-light.png",
        alt: "Taskly task management dashboard displaying tasks and progress",
      },
      {
        src: "/images/projects/taskly-home-dark.png",
        alt: "Taskly task management dashboard in dark mode",
      },
      {
        src: "/images/projects/taskly-done.png",
        alt: "Taskly Done view displaying completed tasks",
      },
    ],

    liveUrl: "https://taskly-done-feels-good.netlify.app/",
    githubUrl: "https://github.com/MahmudaJahan99/Taskly---Done-Feels-Good",
    size: "small",
    previewBackground:
      "radial-gradient(circle at 60% 75%, #2E2028 0%, #181217 100%)",
  },

  {
    id: "nexcalc",
    title: "NexCalc",
    category: "REACT APP",

    tagline: "Precision meets a futuristic interface.",

    technologies: [
      "REACT 19",
      "MATH.JS",
      "FRAMER MOTION",
      "CSS MODULES",
      "VITEST",
      "VITE",
      "ESLINT",
      "PRETTIER",
    ],

    screenshots: [
      {
        src: "/images/projects/NexCalc.png",
        alt: "NEXCALC futuristic scientific calculator interface",
      },
      {
        src: "/images/projects/NexCalc-calculation.png",
        alt: "NEXCALC scientific calculator displaying advanced mathematical functions",
      },
      {
        src: "/images/projects/NexCalc-history.png",
        alt: "NEXCALC calculation history with previously evaluated expressions",
      },
    ],

    liveUrl: "https://mahmudajahan99.github.io/NexCalc/",
    githubUrl: "https://github.com/MahmudaJahan99/NexCalc",
    size: "small",
    previewBackground:
      "radial-gradient(circle at 50% 60%, #2A353D 0%, #181E23 100%)",
  },

  {
    id: "applio",
    title: "Applio",
    category: "WEB APPLICATION",

    tagline: "Discover applications worth exploring",

    technologies: [
      "REACT 19",
      "REACT ROUTER",
      "TAILWIND CSS",
      "DAISYUI",
      "RECHARTS",
    ],

    screenshots: [
      {
        src: "/images/projects/applio-home.png",
        alt: "Applio application discovery homepage",
      },
      {
        src: "/images/projects/applio-details.png",
        alt: "Applio application details and rating chart",
      },
      {
        src: "/images/projects/applio-apps.png",
        alt: "Applio installed applications page",
      },
    ],

    liveUrl: "https://applio-bootcamp-assignment.netlify.app/",
    githubUrl: "https://github.com/MahmudaJahan99/applio-app-simplified",
    size: "small",
    previewBackground:
      "radial-gradient(circle at 50% 75%, #27233D 0%, #141220 100%)",
  },
];
