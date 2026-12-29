
import {
  LuMail,
  LuGithub,
  LuLinkedin,
} from "react-icons/lu";

export const contactInfo = {
  headline:
    "Every journey leads somewhere. Perhaps ours leads to something extraordinary.",

  description:
    "Whether you have an opportunity, an idea, or a challenge worth exploring, I'd love to connect and discover what we could create. Let's see what we can make happen together.",

  portrait: "/images/mj_portrait.jpeg",

  links: [
    {
      label: "Email",
      fullLabel: "Email me",
      href: "mailto:mj.mjahan045@gmail.com",
      icon: LuMail,
    },
    {
      label: "LinkedIn",
      fullLabel: "Connect with me",
      href: "https://linkedin.com/in/mahmuda-jahan-6bb639224",
      icon: LuLinkedin,
    },
    {
      label: "GitHub",
      fullLabel: "Explore my work",
      href: "https://github.com/MahmudaJahan99",
      icon: LuGithub,
    },
  ],
};

export const contactSubjects = [
  "Job Opportunity",
  "Collaboration",
  "Freelance Project",
  "Something Else",
];
