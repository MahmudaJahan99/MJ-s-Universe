// SKILL PROFICIENCY
export type SkillLevel = "core" | "comfortable" | "familiar";

// SKILL CATEGORIES
export type SkillCategory =
  | "languages"
  | "frontend"
  | "backend"
  | "ai-workflow"
  | "tools";

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  level: SkillLevel;
  icon: string;
  description?: string;
}

export interface SkillCategoryInfo {
  id: SkillCategory;
  title: string;
  subtitle: string;
}

export interface SkillLevelInfo {
  id: SkillLevel;
  title: string;
  description: string;
}
