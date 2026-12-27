import SkyMap from "../SkyMap/SkyMap";

import styles from "./SkillsSection.module.css";

// Decorative background stars
const backgroundStars = [
  { x: 8, y: 18, size: 1.5, color: "#E9E3D7", duration: 4, delay: 0 },
  { x: 17, y: 72, size: 2, color: "#B8A9C9", duration: 5.5, delay: 2.1 },
  { x: 28, y: 28, size: 1, color: "#E9E3D7", duration: 3.5, delay: 1.2 },
  { x: 39, y: 84, size: 2, color: "#D6B987", duration: 6, delay: 3.4 },
  { x: 48, y: 15, size: 1.5, color: "#E9E3D7", duration: 4.5, delay: 0.7 },
  { x: 59, y: 68, size: 2, color: "#B8A9C9", duration: 5, delay: 2.8 },
  { x: 69, y: 23, size: 1, color: "#E9E3D7", duration: 3, delay: 1.9 },
  { x: 81, y: 82, size: 2, color: "#D6B987", duration: 6.5, delay: 0.4 },
  { x: 92, y: 38, size: 1.5, color: "#E9E3D7", duration: 4.2, delay: 3 },
  { x: 13, y: 48, size: 1, color: "#E9E3D7", duration: 5.2, delay: 1.5 },
  { x: 74, y: 52, size: 1, color: "#E9E3D7", duration: 3.8, delay: 2.4 },
  { x: 55, y: 92, size: 1.5, color: "#B8A9C9", duration: 4.8, delay: 0.9 },
];

const SkillsSection = () => {
  return (
    <section
      id="skills"
      className={styles.skills}
      aria-labelledby="skills-title"
    >
      {/* Decorative background stars with positions and animations */}
      <div className={styles.starField} aria-hidden="true">
        {backgroundStars.map((star) => (
          <span
            key={`${star.x}-${star.y}`}
            className={styles.backgroundStar}
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
              backgroundColor: star.color,
              animationDuration: `${star.duration}s`,
              animationDelay: `-${star.delay}s`,
            }}
          />
        ))}
      </div>

      <div className={styles.container}>
        <h2 id="skills-title" className={styles.sectionTitle}>
          FUNDAMENTAL SKILLS OF MY UNIVERSE
        </h2>

        {/* Interactive sky map */}
        <SkyMap />
      </div>
    </section>
  );
};

export default SkillsSection;
