import type { Skill, SkillCategory } from "../../types/skills.types";
import type { PositionedAsterism } from "../../utils/buildSkyMapData";

import { skillLevels } from "../../data/skills.data";

import styles from "./SkillDetails.module.css";

interface SkillDetailsProps {
  asterism: PositionedAsterism;
  categorySkills: Skill[];
  selectedSkill: Skill | null;
  onSelectSkill: (skillId: string) => void;
}

// Maps each skill category ID to its display name
const categoryNames: Record<SkillCategory, string> = {
  languages: "Programming Languages",
  frontend: "Frontend Development",
  backend: "Backend & Databases",
  "ai-workflow": "AI-Assisted Workflow",
  tools: "Tools & Platforms",
};

// Short description of each skill category
const categoryDescriptions: Record<SkillCategory, string> = {
  languages:
    "The programming languages that shape how I think, solve problems, and bring ideas to life through code. They form the foundation of my development journey.",

  frontend:
    "The technologies and frameworks I use to transform ideas and designs into responsive, interactive, and engaging user experiences, with a focus on usability and visual detail.",

  backend:
    "The technologies and databases I use to explore application logic, data management, and server-side development, expanding my understanding of how complete applications work.",

  "ai-workflow":
    "AI-powered tools that complement my development process, helping me explore ideas, research solutions, streamline repetitive tasks, and approach technical challenges more efficiently.",

  tools:
    "The development, design, and deployment tools that support my workflow, from writing and managing code to building, testing, and bringing projects to life.",
};

// Retrieves the proficiency level associated with a skill
const getLevel = (skill: Skill) =>
  skillLevels.find((level) => level.id === skill.level);

const SkillDetails = ({
  asterism,
  categorySkills,
  selectedSkill,
  onSelectSkill,
}: SkillDetailsProps) => {
  // Finds the star associated with the currently selected skill
  const selectedStar = asterism.stars.find(
    (star) => star.skillId === selectedSkill?.id,
  );

  return (
    <div className={styles.skillDetails}>
      <div className={styles.detailsLayout}>
        {/* Constellation's name */}
        <div className={styles.constellationLabel}>
          <span>{asterism.name}</span>
        </div>

        <div className={styles.detailsMain}>
          {/* Category's heading */}
          <h3 className={styles.detailsHeader}>{categoryNames[asterism.id]}</h3>

          {/* Provides an overview of the selected skill category */}
          <p className={styles.overview}>{categoryDescriptions[asterism.id]}</p>

          {/* Only this region is announced when the selected skill changes */}
          <div className={styles.selectedPanel} aria-live="polite">
            {selectedSkill ? (
              <>
                {/* Information about the currently selected skill */}
                <h4 className={styles.selectedName}>{selectedSkill.name}</h4>
                <p>{getLevel(selectedSkill)?.description}</p>

                {/* Displays additional details when a skill description is available */}
                {selectedSkill.description && (
                  <p>{selectedSkill.description}</p>
                )}

                {/* Astronomical information about the associated star */}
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

          {/* Lists all skills belonging to the selected category */}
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

                  {/* Displays the proficiency level associated with each skill */}
                  <span className={styles.level}>{getLevel(skill)?.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SkillDetails;
