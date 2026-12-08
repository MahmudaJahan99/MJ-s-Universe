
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
  },
];
