import SkyMap from "../SkyMap/SkyMap";

import styles from "./SkillsSection.module.css";

const SkillsSection = () => {
  return (
    <section
      id="skills"
      className={styles.skills}
      aria-labelledby="skills-title"
    >
      <div className={styles.container}>
        <h2 id="skills-title" className={styles.sectionTitle}>
          FUNDAMENTAL SKILLS OF MY UNIVERSE
        </h2>

        {/* Star field */}
        <SkyMap />
      </div>
    </section>
  );
};

export default SkillsSection;
