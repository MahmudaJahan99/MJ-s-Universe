import { useState } from "react";

import IntroSequence from "../features/intro/components/IntroSequence/IntroSequence";
import HeroSection from "../features/hero/components/HeroSection/HeroSection";
import Navbar from "../components/layout/Navbar/Navbar";
import AboutSection from "../features/about/components/AboutSection/AboutSection";
import SkillsSection from "../features/skills/components/SkillsSection/SkillsSection";
import ProjectsSection from "../features/projects/components/ProjectsSection/ProjectsSection";
import ExperienceSection from "../features/experience/components/ExperienceSection/ExperienceSection";
import ContactSection from "../features/contact/components/ContactSection/ContactSection";
import QuoteSection from "../features/quotes/componets/QuoteSection/QuoteSection";
import Footer from "../components/layout/Footer/Footer";

import styles from "./App.module.css";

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
            <Navbar />

            <HeroSection />

            <AboutSection />

            <SkillsSection />

            <ProjectsSection />

            <ExperienceSection />

            <ContactSection />

            <QuoteSection />
          </main>

          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
