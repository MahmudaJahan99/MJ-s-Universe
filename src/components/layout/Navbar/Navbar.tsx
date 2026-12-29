import { useEffect, useState } from "react";

import styles from "./Navbar.module.css";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={`${styles.navbar} ${isScrolled ? styles.scrolled : ""}`}>
      <nav className={styles.navContainer} aria-label="Main navigation">
        <a
          href="#home"
          className={styles.logo}
          aria-label="Mahmuda Jahan - Home"
          onClick={closeMenu}
        >
          MJ
        </a>

        <div
          id="primary-navigation"
          className={`${styles.navLinks} ${isMenuOpen ? styles.open : ""}`}
        >
          {navLinks.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className={styles.navLink}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}

          <a href="#contact" className={styles.mobileCta} onClick={closeMenu}>
            LET'S CONNECT <span aria-hidden="true">↗</span>
          </a>
        </div>

        <a href="#contact" className={styles.cta}>
          LET'S CONNECT <span aria-hidden="true">↗</span>
        </a>

        <button
          type="button"
          className={`${styles.menuButton} ${
            isMenuOpen ? styles.menuOpen : ""
          }`}
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((previous) => !previous)}
        >
          <span />
          <span />
        </button>
      </nav>
    </header>
  );
};

export default Navbar;
