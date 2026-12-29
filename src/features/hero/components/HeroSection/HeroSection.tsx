import StardustTitle from "../StardustTitle/StardustTitle";
import CosmicButton from "../../../../components/layout/ui/CosmicButton/CosmicButton";

import useHeroReveal from "../../hooks/useHeroReveal";

import styles from "./HeroSection.module.css";

function HeroSection() {
  const { isNameVisible, isRoleVisible, isCtaVisible } = useHeroReveal();

  return (
    <section id="home" className={styles.hero} aria-label="Home">
      <div
        className={`${styles.heroContent} ${
          isNameVisible ? styles.visible : styles.hidden
        }`}
      >
        {/* Eyebrow */}
        <p className={styles.eyebrow}>
          A Mind Full Of Possibilities & Potentials
        </p>

        {/* Title */}
        <StardustTitle text="Mahmuda Jahan" isVisible={isNameVisible} />

        {/* Role */}
        <p
          className={`${styles.role} ${
            isRoleVisible ? styles.visible : styles.hidden
          }`}
        >
          Frontend Developer · Creative Thinker · Eternal Explorer
        </p>

        {/* CTA Button */}
        <CosmicButton
          className={`${styles.cta} ${
            isCtaVisible ? styles.visible : styles.hidden
          }`}
          arrowDirection="down"
          onClick={() => {
            document
              .getElementById("projects")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          Explore my work
        </CosmicButton>
      </div>
    </section>
  );
}

export default HeroSection;
