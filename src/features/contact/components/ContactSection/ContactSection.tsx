import ContactCard from "../ContactCard/ContactCard";
import ContactForm from "../ContactForm/ContactForm";

import styles from "./ContactSection.module.css";

const ContactSection = () => {
  return (
    <section id="contact" className={styles.contact} aria-label="Contact">
      <div className={styles.container}>
        <div className={styles.mainGrid}>
          {/* Left column */}
          <ContactCard />

          {/* Right column */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
