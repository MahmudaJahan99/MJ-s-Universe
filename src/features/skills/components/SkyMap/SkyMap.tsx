import { useState } from "react";

import type { Skill, SkillCategory } from "../../types/skills.types";

import { skills } from "../../data/skills.data";
import { skyMapDimensions } from "../../data/asterism-layout.data";

import Asterism from "../Asterism/Asterism";
import SkillDetails from "../SkillDetails/SkillDetails";

import { buildSkyMapData } from "../../utils/buildSkyMapData";

import styles from "./SkyMap.module.css";

// Lookup table for skills by their ID for quick access
const positionedAsterisms = buildSkyMapData();
const skillsById: Record<string, Skill> = Object.fromEntries(
  skills.map((skill) => [skill.id, skill]),
);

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
         viewBox={`${skyMapDimensions.x} ${skyMapDimensions.y} ${skyMapDimensions.width} ${skyMapDimensions.height}`}
          preserveAspectRatio="xMidYMid meet"
          role="group"
          aria-labelledby="skills-map-title skills-map-description"
        >
          <title id="skills-map-title">Interactive skills sky map</title>

          <desc id="skills-map-description">
            Five astronomical star patterns representing programming languages,
            frontend development, backend technologies, AI-assisted workflow,
            and development tools. Select a constellation or individual star to
            view its details.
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
      <SkillDetails
        selectedCategory={selectedCategory ?? null}
        selectedCategoryId={selectedCategoryId}
        selectedSkill={selectedSkill ?? null}
        categorySkillCount={categorySkills.length}
        onClose={handleClearSelection}
      />
    </div>
  );
};

export default SkyMap;
