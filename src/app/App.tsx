import { useState } from "react";

import IntroSequence from "../features/intro/components/IntroSequence/IntroSequence";
import Footer from "../components/layout/Footer/Footer";

import styles from "./App.module.css";
import HeroSection from "../features/hero/components/HeroSection/HeroSection";
import AboutSection from "../features/about/components/AboutSection/AboutSection";
import ProjectsSection from "../features/projects/components/ProjectsSection/ProjectsSection";
import SkillsSection from "../features/skills/components/SkillsSection/SkillsSection";
import ExperienceSection from "../features/experience/components/ExperienceSection/ExperienceSection";
import ContactSection from "../features/contact/components/ContactSection/ContactSection";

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

            <ExperienceSection />

            <ContactSection />
          </main>

          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
