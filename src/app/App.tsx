import { useState } from "react";

import IntroSequence from "../features/intro/components/IntroSequence/IntroSequence";
import Footer from "../components/layout/Footer/Footer";

import styles from "./App.module.css";
import HeroSection from "../features/hero/components/HeroSection/HeroSection";
import AboutSection from "../features/about/components/AboutSection/AboutSection";
import ProjectsSection from "../features/projects/components/ProjectsSection/ProjectsSection";
import SkillsSection from "../features/skills/components/SkillsSection/SkillsSection";
import ExperieceSection from "../features/experience/components/ExperieceSection/ExperieceSection";

function App() {
  const [isIntroComplete, setIsIntroComplete] = useState(false);

  return (
    <div className={styles.app}>
      <IntroSequence
        onComplete={() => setIsIntroComplete(true)}
        focusTarget="#home"
      />

      {isIntroComplete && (
        <>
          <main className={styles.main}>
            <HeroSection />

            <AboutSection />
            <SkillsSection />

            <ProjectsSection />

            <ExperieceSection />
          </main>

          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
