import { useState } from "react";

import IntroSequence from "../features/intro/components/IntroSequence/IntroSequence";
import Footer from "../components/layout/Footer/Footer";

import styles from "./App.module.css";
import HeroSection from "../features/hero/components/HeroSection/HeroSection";
import AboutSection from "../features/about/components/AboutSection/AboutSection";

function App() {
  const [isHeroVisible, setIsHeroVisible] = useState(false);

  return (
    <div className={styles.app}>
      <IntroSequence onComplete={() => setIsHeroVisible(true)} />

      {isHeroVisible && (
        <>
          <main className={styles.main}>
            <HeroSection />

            <AboutSection />
          </main>

          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
