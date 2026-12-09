import type { Project } from "../types/project.types";

export const projects: Project[] = [
  {
    id: "bytespace",
    title: "ByteSpace",
    category: "REACT APP",

    tagline:
      "A learning space where discovering your next skill feels effortless.",

    description:
      "A responsive online learning platform frontend featuring course discovery, category-based filtering, pagination, testimonials, and dedicated authentication interfaces. Originally developed as a frontend evaluation assessment, ByteSpace evolved into an independent project focused on accessible interactions, reusable components, maintainable architecture, and performance.",

    technologies: [
      "REACT 19",
      "TYPESCRIPT",
      "TAILWIND CSS 4",
      "REACT ROUTER 7",
      "MOTION",
      "LUCIDE REACT",
      "CSS MODULES",
      "VITE",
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
  },

  {
    id: "floka",
    title: "Floka",
    category: "REACT WEBSITE",

    tagline:
      "A creative digital presence bringing agency storytelling and interactive design together.",

    description:
      "A responsive single-page digital agency website inspired by the Floka agency template, reimagined with custom layouts, section compositions, and interactive elements. Built with React 19 and Tailwind CSS, the project features animated statistics, a testimonial carousel, accordion-style service listings, and a functional contact form powered by EmailJS. Developed with a reusable component-based architecture and responsive layouts to deliver a polished experience across devices.",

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
  },

  {
    id: "cara",
    title: "CARA",
    category: "ECOMMERCE WEBSITE",

    tagline:
      "A modern fashion storefront designed to make online shopping feel effortless.",

    description:
      "A responsive multi-page ecommerce website template for a fashion and clothing store, built with HTML, CSS, and JavaScript. CARA features curated product collections, promotional banners, seasonal offers, and dedicated shopping and informational pages. The interface brings together responsive product grids, newsletter subscription, app download links, payment gateway badges, and structured navigation to create a complete storefront experience across devices.",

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
  },

  {
    id: "taskly",
    title: "Taskly",
    category: "REACT APP",

    tagline: "A little more organized, one completed task at a time.",

    description:
      "A minimal task management application designed to make everyday planning feel effortless. Taskly features label-based task organization, smart due-date tracking, dedicated task views, filtering, and completion progress indicators. Built with React 19 and Zustand, it includes persistent local storage, undo-delete functionality, dark mode, contextual notifications, and smooth animations for a responsive and intuitive task management experience.",

    technologies: [
      "REACT 19",
      "TAILWIND CSS 4",
      "ZUSTAND 5",
      "REACT ROUTER 7",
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
  },

  {
    id: "nexcalc",
    title: "NEXCALC",
    category: "REACT APP",

    tagline:
      "Precision meets a futuristic interface in a scientific calculator built for curious minds.",

    description:
      "A futuristic scientific calculator featuring advanced mathematical operations, multiple angle modes, calculation history, and keyboard-driven input. Built with React 19, NEXCALC explores modern state management through useReducer and Context API, alongside custom hooks and reusable component composition. It also features safe expression evaluation with Math.js, persistent calculation history, and fluid interface animations powered by Framer Motion.",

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
  },

  {
    id: "applio",
    title: "Applio",
    category: "WEB APPLICATION",

    tagline: "Discover applications worth exploring",

    description:
      "An app discovery platform where users can explore applications, compare ratings, view detailed information, and manage their installed apps.",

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
  },
];
