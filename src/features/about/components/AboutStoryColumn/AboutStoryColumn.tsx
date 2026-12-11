import { aboutFacts } from "../../data/about.data";
import AboutFactCard from "../AboutFactCard/AboutFactCard";

import styles from "./AboutStoryColumn.module.css";

const AboutStoryColumn = () => {
  return (
    <div className={styles.storyColumn}>
      <h3 className={styles.storyTitle}>Hello, this is Mahmuda Jahan</h3>

      <div className={styles.story}>
        <p>
          I'm someone who is{" "}
          <span className={styles.highlight}>
            endlessly curious about the world
          </span>{" "}
          around her. I enjoy the process of{" "}
          <span className={styles.highlight}>
            turning abstract ideas into tangible experiences
          </span>{" "}
          — taking something that exists only in imagination and giving it form
          through code. For me, there's always something new to explore,
          something to question, and something waiting to be created.
        </p>

        <p>
          Much like the ever-expanding cosmos,{" "}
          <span className={styles.highlight}>
            my curiosity has no particular boundaries
          </span>
          . I'm fascinated by{" "}
          <span className={styles.highlight}>
            art, the natural world, and the vastness of the cosmos
          </span>
          . I love exploring how different forms of creativity influence one
          another, and how inspiration from seemingly unrelated places can lead
          to something entirely new. I love{" "}
          <span className={styles.highlight}>
            seeing ordinary things from extraordinary perspectives
          </span>
          .
        </p>

        <p>
          My life outside coding is a little more colorful and a little slower .
          You'll often find me{" "}
          <span className={styles.highlight}>
            painting, tending to my plants, gazing at the night sky, and
            occasionally getting lost in my own thoughts
          </span>
          . I find beauty in both the extraordinary and the ordinary, and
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
  );
};

export default AboutStoryColumn;
