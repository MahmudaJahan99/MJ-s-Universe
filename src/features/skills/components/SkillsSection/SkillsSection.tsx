import SkyMap from "../SkyMap/SkyMap";

import styles from "./SkillsSection.module.css";

const SkillsSection = () => {
  return (
    <section
      id="skills"
      className={styles.skillsSection}
      aria-labelledby="skills-title"
    >
      <div className={styles.sectionHeader}>
        <span className={styles.eyebrow}>THE CONSTELLATION OF MY CRAFT</span>

        <h2 id="skills-title">My Skills</h2>

        <p>
          Every technology is a star. Together, they form the universe of tools
          and knowledge I use to build.
        </p>
      </div>

      <SkyMap />
    </section>
  );
};

export default SkillsSection;
