import { LuGithub, LuLinkedin } from "react-icons/lu";
import { aboutFacts } from "../../data/about.data";
import AboutFactCard from "../AboutFactCard/AboutFactCard";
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
          <div className={styles.visualColumn}>
            <p className={styles.tagline}>Always curious, always creating</p>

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
                  <span className={styles.socialLinkFull}>
                    Explore my GitHub
                  </span>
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
                  <span className={styles.socialLinkFull}>
                    Connect on LinkedIn
                  </span>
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

          {/* Right column */}
          <div className={styles.storyColumn}>
            <h3 className={styles.storyTitle}>Hello, this is Mahmuda Jahan</h3>

            <div className={styles.story}>
              <p>
                I'm someone who is endlessly{" "}
                <span className={styles.highlight}>curious</span> about the
                world around her. I enjoy the process of turning abstract ideas
                into tangible experiences — taking something that exists only in
                imagination and giving it form through code. For me, there's
                always something new to explore, something to question, and
                something waiting to be created.
              </p>

              <p>
                Much like the ever-expanding cosmos, my{" "}
                <span className={styles.highlight}>curiosity</span> has no
                particular boundaries. I'm fascinated by{" "}
                <span className={styles.highlight}>art</span>, the natural
                world, and the vastness of the cosmos. I love exploring how
                different forms of creativity influence one another, and how
                inspiration from seemingly unrelated places can lead to
                something entirely new. I love seeing ordinary things from{" "}
                <span className={styles.highlight}>
                  extraordinary perspectives
                </span>
                .
              </p>

              <p>
                My life outside coding is a little more{" "}
                <span className={styles.highlight}>
                  colorful and a little slower
                </span>
                . You'll often find me painting, tending to my plants, gazing at
                the night sky, and occasionally getting lost in my own thoughts.
                I find beauty in both the extraordinary and the ordinary, and
                inspiration often comes from the most unexpected places.
              </p>
            </div>

            {/* Personal details */}
            <div className={styles.details}>
              <div className={styles.factsGrid}>
                {aboutFacts.map((fact) => (
                  <AboutFactCard key={fact.id} {...fact} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
