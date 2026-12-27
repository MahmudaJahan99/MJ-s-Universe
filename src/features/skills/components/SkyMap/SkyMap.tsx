import { useRef, useState } from "react";

import type { Skill, SkillCategory } from "../../types/skills.types";

import { skills } from "../../data/skills.data";
import { skyMapDimensions } from "../../data/asterism-layout.data";

import Asterism from "../Asterism/Asterism";
import SkillDetails from "../SkillDetails/SkillDetails";
import ConstellationModal, {
  type Direction,
} from "../ConstellationModal/ConstellationModal";

import { buildSkyMapData } from "../../utils/buildSkyMapData";
import {
  getAsterismViewBox,
  getFrameSize,
} from "../../utils/getAsterismViewBox";
import { getScreenRect, type ScreenRect } from "../../utils/getScreenRect";

import styles from "./SkyMap.module.css";

// Lookup table for skills by their ID for quick access
const positionedAsterisms = buildSkyMapData();
const frameSize = getFrameSize(positionedAsterisms);
const skillsById: Record<string, Skill> = Object.fromEntries(
  skills.map((skill) => [skill.id, skill]),
);

interface Selection {
  categoryId: SkillCategory;
  skillId: string | null;
  origin: ScreenRect;
  direction: Direction;
}

const SkyMap = () => {
  const [selection, setSelection] = useState<Selection | null>(null);
  const mapRef = useRef<SVGSVGElement>(null);

  // Derives the currently selected category and skill
  const selectedSkillId = selection?.skillId ?? null;
  const selectedCategoryId = selection?.categoryId ?? null;
  const selectedSkill = selectedSkillId ? skillsById[selectedSkillId] : null;

  const selectedIndex = positionedAsterisms.findIndex(
    (asterism) => asterism.id === selectedCategoryId,
  );

  // Selected constellation and its associated skills
  const selectedAsterism = positionedAsterisms[selectedIndex];

  const categorySkills = skills.filter(
    (skill) => skill.category === selectedCategoryId,
  );

  // Calculates the viewBox to display the selected constellation
  const viewBox = selectedAsterism
    ? getAsterismViewBox(selectedAsterism, frameSize)
    : null;

  // Measures a constellation's position on the original sky map
  const measureAsterism = (categoryId: SkillCategory) => {
    const asterism = positionedAsterisms.find((item) => item.id === categoryId);
    const svg = mapRef.current;
    if (!asterism || !svg) return null;

    return getScreenRect(svg, getAsterismViewBox(asterism, frameSize));
  };

  // Where the Back animation should land: the constellation being viewed
  const getReturnPosition = (categoryId: SkillCategory) => {
    mapRef.current
      ?.querySelector(`[data-asterism="${categoryId}"]`)
      ?.scrollIntoView({ block: "nearest", inline: "nearest" });

    return measureAsterism(categoryId);
  };

  // Opens a constellation or updates the selected skill
  const select = (categoryId: SkillCategory, skillId: string | null) => {
    // Already open: change the highlighted skill, keep everything else.
    if (selection) {
      setSelection({ ...selection, skillId });
      return;
    }

    const origin = measureAsterism(categoryId);
    if (!origin) return;

    setSelection({ categoryId, skillId, origin, direction: 1 });
  };

  // Updates the selected constellation and resets the highlighted skill
  const handleNavigate = (direction: Direction) => {
    setSelection((current) => {
      if (!current) return current;

      const index = positionedAsterisms.findIndex(
        (asterism) => asterism.id === current.categoryId,
      );

      // Adding the length keeps the result positive, so the list loops
      const count = positionedAsterisms.length;
      const next = positionedAsterisms[(index + direction + count) % count];

      return { ...current, categoryId: next.id, skillId: null, direction };
    });
  };

  // Opens a constellation without selecting a skill
  const handleSelectCategory = (categoryId: SkillCategory) => {
    select(categoryId, null);
  };

  // Selects a skill and opens its category if needed
  const handleSelectSkill = (skillId: string) => {
    const skill = skillsById[skillId];
    if (!skill) return;

    select(skill.category, skillId);
  };

  // Closes the constellation modal
  const handleClearSelection = () => setSelection(null);

  // Shared by the overview map and the modal
  const asterismProps = {
    skillsById,
    selectedSkillId,
    selectedCategoryId,
    onSelectSkill: handleSelectSkill,
    onSelectCategory: handleSelectCategory,
  };

  return (
    <div className={styles.skyMapWrapper}>
      {/* Map hint for small screen */}
      <p className={styles.mapHint}>
        <span aria-hidden="true">↔</span>
        Explore the sky map
      </p>

      {/* Scrollable overview map */}
      <div
        className={styles.mapContainer}
        role="region"
        aria-label="Scrollable skills constellation map"
        tabIndex={0}
      >
        <svg
          ref={mapRef}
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

          {/* Hides the selected constellation from the overview map */}
          {positionedAsterisms.map((asterism) => (
            <g
              key={asterism.id}
              data-asterism={asterism.id}
              opacity={asterism.id === selectedCategoryId ? 0 : 1}
            >
              <Asterism
                asterism={asterism}
                bounds={skyMapDimensions}
                {...asterismProps}
              />
            </g>
          ))}
        </svg>
      </div>

      {/* Selected constellation and its details */}
      {selection && selectedAsterism && viewBox && (
        <ConstellationModal
          label={`${selectedAsterism.name} details`}
          origin={selection.origin}
          getOrigin={() => getReturnPosition(selection.categoryId)}
          pageKey={selection.categoryId}
          position={selectedIndex + 1}
          total={positionedAsterisms.length}
          direction={selection.direction}
          onNavigate={handleNavigate}
          onClose={handleClearSelection}
          constellation={
            <svg
              viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`}
              role="group"
              aria-label={selectedAsterism.name}
            >
              <Asterism
                asterism={selectedAsterism}
                bounds={viewBox}
                {...asterismProps}
              />
            </svg>
          }
          details={
            <SkillDetails
              asterism={selectedAsterism}
              categorySkills={categorySkills}
              selectedSkill={selectedSkill}
              onSelectSkill={handleSelectSkill}
            />
          }
        />
      )}
    </div>
  );
};

export default SkyMap;
