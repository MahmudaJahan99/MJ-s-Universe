import AboutVisualColumn from "../AboutVisualColumn/AboutVisualColumn";
import AboutStoryColumn from "../AboutStoryColumn/AboutStoryColumn";

import styles from "./AboutSection.module.css";

function AboutSection() {
  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <div className={styles.container}>
        <h2 id="about-title" className={styles.sectionTitle}>
          THE MIND BEHIND THE MAKING
        </h2>
        {/* Main editorial layout */}
        <div className={styles.mainGrid}>
          {/* Left column */}
          <AboutVisualColumn />

          {/* Right column */}
          <AboutStoryColumn />
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
