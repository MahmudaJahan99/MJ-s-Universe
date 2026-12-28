export type ExperienceType = "education" | "work" | "project" | "milestone";

export interface ExperienceEntry {
  id: string;
  period: string;
  title: string;
  place: string;
  type: ExperienceType;
  description?: string;
  isCurrent?: boolean;
}

// Ordered from oldest to newest
export const experienceEntries: ExperienceEntry[] = [
  {
    id: "igcse",
    period: "2016",
    title: "International GCSE (IGCSE)",
    place: "Bangladesh School Sohar · Sohar, Oman",
    type: "education",
  },
  {
    id: "a-levels",
    period: "2018",
    title: "International A Levels (IAL)",
    place: "Bangladesh School Sohar · Sohar, Oman",
    type: "education",
  },
  {
    id: "bsc-cse",
    period: "2019 – 2024",
    title: "B.Sc. in Computer Science & Engineering",
    place: "Royal University of Dhaka · Dhaka, Bangladesh",
    type: "education",
  },
  {
    id: "ict-teacher",
    period: "Sep 2023 – Mar 2024",
    title: "ICT Teacher",
    place: "Bhairab Ideal School · Bangladesh",
    type: "work",
  },
  {
    id: "softsasi",
    period: "May 2026 – Nov 2026",
    title: "Web Developer Intern",
    place: "Softsasi · Remote",
    type: "work",
  },
  {
    id: "digi5",
    period: "Dec 2026 – Present",
    title: "Software Engineer Intern",
    place: "Digi5 · Remote",
    type: "work",
    isCurrent: true,
  },
];
