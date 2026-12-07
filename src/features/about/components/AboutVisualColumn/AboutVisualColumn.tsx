import { LuGithub, LuLinkedin } from "react-icons/lu";

import styles from "../AboutSection/AboutSection.module.css";

const AboutVisualColumn = () => {
  return (
    <div className={styles.visualColumn}>
      {/* Tagline */}
      <p className={styles.tagline}>Always curious, always creating</p>

      {/* Self portrait */}
      <figure className={styles.portrait}>
        <img
          src="./images/mj_editorial.jpg"
          alt="Portrait of Mahmuda Jahan"
          loading="lazy"
          decoding="async"
        />
      </figure>

      {/* Social links */}
      <div className={styles.socialLinks}>
        <div className={styles.socialLinkWrapper}>
          <a
            href="https://github.com/MahmudaJahan99"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
            aria-label="Explore my GitHub"
          >
            <span className={styles.socialLinkFull}>Explore my GitHub</span>
            <span className={styles.socialLinkShort} aria-hidden="true">
              GitHub
            </span>
          </a>

          <span className={styles.socialIcon} aria-hidden="true">
            <LuGithub size={18} />
          </span>
        </div>

        <div className={styles.socialLinkWrapper}>
          <a
            href="https://linkedin.com/in/mahmuda-jahan-6bb639224"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
            aria-label="Connect on LinkedIn"
          >
            <span className={styles.socialLinkFull}>Connect on LinkedIn</span>
            <span className={styles.socialLinkShort} aria-hidden="true">
              LinkedIn
            </span>
          </a>

          <span className={styles.socialIcon} aria-hidden="true">
            <LuLinkedin size={18} />
          </span>
        </div>
      </div>
    </div>
  );
};

export default AboutVisualColumn;
