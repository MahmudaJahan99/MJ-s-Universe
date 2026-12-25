import type { Skill, SkillCategory } from "../../types/skills.types";
import type { PositionedAsterism } from "../../utils/buildSkyMapData";

import { skillLevels } from "../../data/skills.data";

import styles from "./SkillDetails.module.css";

interface SkillDetailsProps {
  asterism: PositionedAsterism;
  categorySkills: Skill[];
  selectedSkill: Skill | null;
  onSelectSkill: (skillId: string) => void;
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

const getLevel = (skill: Skill) =>
  skillLevels.find((level) => level.id === skill.level);

const SkillDetails = ({
  asterism,
  categorySkills,
  selectedSkill,
  onSelectSkill,
  onClose,
}: SkillDetailsProps) => {
  const selectedStar = asterism.stars.find(
    (star) => star.skillId === selectedSkill?.id,
  );

  return (
    <div className={styles.skillDetails}>
      <div className={styles.detailsLayout}>
        <div className={styles.constellationLabel}>
          <span>{asterism.name}</span>
        </div>

        <div className={styles.detailsMain}>
          <div className={styles.detailsHeader}>
            <h3 className={styles.detailsSubtitle}>
              {categoryNames[asterism.id]}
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

          <p className={styles.overview}>{categoryDescriptions[asterism.id]}</p>

          {/* Only this region is announced when the selection changes */}
          <div className={styles.selectedPanel} aria-live="polite">
            {selectedSkill ? (
              <>
                <h4 className={styles.selectedName}>{selectedSkill.name}</h4>
                <p>{getLevel(selectedSkill)?.description}</p>
                {selectedSkill.description && (
                  <p>{selectedSkill.description}</p>
                )}
                {selectedStar && (
                  <p className={styles.starFacts}>
                    Star: {selectedStar.name} ({selectedStar.designation}),
                    magnitude {selectedStar.magnitude}
                  </p>
                )}
              </>
            ) : (
              <p>Select a star or a skill to see more about it.</p>
            )}
          </div>

          <ul className={styles.skillList}>
            {categorySkills.map((skill) => (
              <li key={skill.id}>
                <button
                  type="button"
                  className={styles.skillButton}
                  aria-pressed={selectedSkill?.id === skill.id}
                  onClick={() => onSelectSkill(skill.id)}
                >
                  <span>{skill.name}</span>
                  <span className={styles.level}>{getLevel(skill)?.title}</span>
                </button>
              </li>
            ))}
          </ul>

          <p className={styles.source}>
            Star data:{" "}
            <a href={asterism.source.url} target="_blank" rel="noreferrer">
              {asterism.source.name}
            </a>
            {asterism.source.license && `, ${asterism.source.license}`}
          </p>
        </div>
      </div>
    </div>
  );
};

export default SkillDetails;
