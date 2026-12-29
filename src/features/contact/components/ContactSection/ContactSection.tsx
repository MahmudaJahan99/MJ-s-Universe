import ContactCard from "../ContactCard/ContactCard";
import ContactForm from "../ContactForm/ContactForm";

import styles from "./ContactSection.module.css";

const ContactSection = () => {
  return (
    <section
      id="contact"
      className={styles.contact}
      aria-labelledby="contact-title"
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>BEYOND THE HORIZON</p>
          <h2 id="contact-title" className={styles.sectionTitle}>
            Where new possibilities begin.
          </h2>
        </header>

        <div className={styles.grid}>
          <ContactCard />
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
