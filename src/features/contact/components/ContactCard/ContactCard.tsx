import SocialLink from "../../../../components/layout/ui/SocialLink/SocialLink";
import { contactInfo } from "../../data/contact.data";
import styles from "./ContactCard.module.css";

const ContactCard = () => {
  return (
    <article className={styles.card}>
      <div className={styles.portraitWrapper}>
        <img
          src={contactInfo.portrait}
          alt="Mahmuda Jahan"
          className={styles.portrait}
        />
      </div>

      <p className={styles.description}>{contactInfo.description}</p>

      <nav className={styles.links} aria-label="Contact links">
        {contactInfo.links.map(({ label, fullLabel, href, icon }) => (
          <SocialLink
            key={label}
            href={href}
            fullLabel={fullLabel}
            shortLabel={label}
            icon={icon}
          />
        ))}
      </nav>
    </article>
  );
};

export default ContactCard;
