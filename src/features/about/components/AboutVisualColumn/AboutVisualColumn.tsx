import { LuGithub, LuLinkedin } from "react-icons/lu";

import SocialLink from "../../../../components/layout/ui/SocialLink/SocialLink";

import styles from "./AboutVisualColumn.module.css";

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
      {/* Social links */}
      <div className={styles.socialLinks}>
        <SocialLink
          href="https://github.com/MahmudaJahan99"
          fullLabel="Explore my GitHub"
          shortLabel="GitHub"
          icon={LuGithub}
        />
        <SocialLink
          href="https://linkedin.com/in/mahmuda-jahan-6bb639224"
          fullLabel="Connect on LinkedIn"
          shortLabel="LinkedIn"
          icon={LuLinkedin}
        />
      </div>
    </div>
  );
};

export default AboutVisualColumn;
