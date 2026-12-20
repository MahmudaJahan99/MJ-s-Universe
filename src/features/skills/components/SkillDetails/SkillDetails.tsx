import type { Skill, SkillCategory } from "../../types/skills.types";
import type { PositionedAsterism } from "../../utils/buildSkyMapData";

import styles from "./SkillDetails.module.css";

interface SkillDetailsProps {
  selectedCategory: PositionedAsterism | null;
  selectedCategoryId: SkillCategory | null;
  selectedSkill: Skill | null;
  categorySkillCount: number;
  onClose: () => void;
}

const categoryNames: Record<SkillCategory, string> = {
  languages: "Programming Languages",
  frontend: "Frontend Development",
  backend: "Backend & Databases",
  "ai-workflow": "AI-Assisted Workflow",
  tools: "Tools & Platforms",
};

const categoryDescriptions: Record<SkillCategory, string> = {
  languages:
    "The programming languages that form the foundation of my development work.",
  frontend:
    "The technologies I use to build responsive, interactive, and engaging user interfaces.",
  backend:
    "The databases and backend technologies I am exploring to build more complete applications.",
  "ai-workflow":
    "AI-powered tools that support my research, problem-solving, and development workflow.",
  tools:
    "The development, design, and deployment tools I use throughout the product-building process.",
};

const levelNames: Record<Skill["level"], string> = {
  core: "Core",
  comfortable: "Comfortable",
  familiar: "Familiar",
};

const SkillDetails = ({
  selectedCategory,
  selectedCategoryId,
  selectedSkill,
  categorySkillCount,
  onClose,
}: SkillDetailsProps) => {
  const isVisible = Boolean(selectedCategory && selectedCategoryId);

  return (
    <div
      className={`${styles.skillDetails} ${
        isVisible ? styles.skillDetailsVisible : ""
      }`}
      aria-live="polite"
      aria-atomic="true"
    >
      {selectedCategory && selectedCategoryId && (
        <div className={styles.detailsLayout}>
          <div className={styles.constellationLabel}>
            <span>{selectedCategory.name}</span>
          </div>

          <div className={styles.detailsMain}>
            <div className={styles.detailsHeader}>
              <h3 className={styles.detailsSubtitle}>
                {categoryNames[selectedCategoryId]}
              </h3>

              <button
                className={styles.closeButton}
                type="button"
                onClick={onClose}
                aria-label="Close constellation details"
              >
                ×
              </button>
            </div>

            <dl className={styles.detailsRows}>
              <div className={styles.detailRow}>
                <dt>Overview</dt>
                <dd>{categoryDescriptions[selectedCategoryId]}</dd>
              </div>

              <div className={styles.detailRow}>
                <dt>Technologies</dt>
                <dd>{categorySkillCount} technologies</dd>
              </div>

              <div className={styles.detailRow}>
                <dt>Selected star</dt>
                <dd>{selectedSkill?.name ?? "—"}</dd>
              </div>

              {selectedSkill && (
                <>
                  <div className={styles.detailRow}>
                    <dt>Proficiency</dt>
                    <dd>{levelNames[selectedSkill.level]}</dd>
                  </div>

                  {selectedSkill.description && (
                    <div className={styles.detailRow}>
                      <dt>Description</dt>
                      <dd>{selectedSkill.description}</dd>
                    </div>
                  )}
                </>
              )}
            </dl>
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillDetails;
