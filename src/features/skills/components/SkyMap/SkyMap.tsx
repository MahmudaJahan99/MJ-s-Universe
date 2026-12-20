import { useState } from "react";

import type { Skill, SkillCategory } from "../../types/skills.types";

import { skills } from "../../data/skills.data";
import { skyMapDimensions } from "../../data/asterism-layout.data";

import Asterism from "../Asterism/Asterism";

import { buildSkyMapData } from "../../utils/buildSkyMapData";

import styles from "./SkyMap.module.css";

// Lookup table for skills by their ID for quick access
const positionedAsterisms = buildSkyMapData();
const skillsById: Record<string, Skill> = Object.fromEntries(
  skills.map((skill) => [skill.id, skill]),
);

// Lookup table for category names
const categoryNames: Record<SkillCategory, string> = {
  languages: "Programming Languages",
  frontend: "Frontend Development",
  backend: "Backend & Databases",
  "ai-workflow": "AI-Assisted Workflow",
  tools: "Tools & Platforms",
};

// Lookup table for category descriptions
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

// Lookup table for skill proficiency levels
const levelNames: Record<string, string> = {
  core: "Core",
  comfortable: "Comfortable",
  familiar: "Familiar",
};

const SkyMap = () => {
  const [selectedCategoryId, setSelectedCategoryId] =
    useState<SkillCategory | null>(null);

  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);

  const selectedSkill = selectedSkillId ? skillsById[selectedSkillId] : null;

  const selectedCategory = selectedCategoryId
    ? positionedAsterisms.find((asterism) => asterism.id === selectedCategoryId)
    : null;

  const categorySkills = selectedCategoryId
    ? skills.filter((skill) => skill.category === selectedCategoryId)
    : [];

  // Handlers for selecting categories and skills
  const handleSelectCategory = (categoryId: SkillCategory) => {
    setSelectedCategoryId((currentId) =>
      currentId === categoryId ? null : categoryId,
    );

    setSelectedSkillId(null);
  };

  // Handler for selecting a skill
  const handleSelectSkill = (skillId: string) => {
    const skill = skillsById[skillId];

    if (!skill) return;

    if (selectedSkillId === skillId) {
      setSelectedSkillId(null);
      setSelectedCategoryId(null);
      return;
    }

    setSelectedSkillId(skillId);
    setSelectedCategoryId(skill.category);
  };

  // Handler for clearing the current selection
  const handleClearSelection = () => {
    setSelectedCategoryId(null);
    setSelectedSkillId(null);
  };

  return (
    <div className={styles.skyMapWrapper}>
      {/* Map hint for small screen */}
      <p className={styles.mapHint}>
        <span aria-hidden="true">↔</span>
        Explore the sky map
      </p>

      {/* Map container */}
      <div
        className={styles.mapContainer}
        role="region"
        aria-label="Scrollable skills constellation map"
        tabIndex={0}
      >
        <svg
          className={styles.skyMap}
          viewBox={`0 0 ${skyMapDimensions.width} ${skyMapDimensions.height}`}
          preserveAspectRatio="xMidYMid meet"
          role="group"
          aria-labelledby="skills-map-title skills-map-description"
        >
          <title id="skills-map-title">Interactive skills sky map</title>

          <desc id="skills-map-description">
            Five astronomical star patterns representing programming languages,
            frontend development, backend technologies, AI-assisted workflow,
            and development tools. Select a constellation or individual star to
          </desc>

          {positionedAsterisms.map((asterism) => (
            <Asterism
              key={asterism.id}
              asterism={asterism}
              skillsById={skillsById}
              selectedSkillId={selectedSkillId}
              selectedCategoryId={selectedCategoryId}
              onSelectSkill={handleSelectSkill}
              onSelectCategory={handleSelectCategory}
            />
          ))}
        </svg>
      </div>

      {/* Selected constellation / skill details */}
      <div
        className={`${styles.skillDetails} ${
          selectedCategory ? styles.skillDetailsVisible : ""
        }`}
        aria-live="polite"
        aria-atomic="true"
      >
        {selectedCategory && selectedCategoryId && (
          <div className={styles.detailsLayout}>
            {/* Vertical constellation title */}
            <div className={styles.constellationLabel}>
              <span>{selectedCategory.name}</span>
            </div>

            {/* Main information */}
            <div className={styles.detailsMain}>
              {/* Header */}
              <div className={styles.detailsHeader}>
                <h3 className={styles.detailsName}>
                  {categoryNames[selectedCategoryId]}
                </h3>

                <button
                  className={styles.closeButton}
                  type="button"
                  onClick={handleClearSelection}
                  aria-label="Close constellation details"
                >
                  ×
                </button>
              </div>

              {/* Information rows */}
              <dl className={styles.detailsRows}>
                <div className={styles.detailRow}>
                  <dt>Overview</dt>
                  <dd>{categoryDescriptions[selectedCategoryId]}</dd>
                </div>

                <div className={styles.detailRow}>
                  <dt>Technologies</dt>
                  <dd>{categorySkills.length} technologies</dd>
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
    </div>
  );
};

export default SkyMap;
