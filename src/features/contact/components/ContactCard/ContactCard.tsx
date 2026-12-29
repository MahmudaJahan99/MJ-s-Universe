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
        {contactInfo.links.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            className={styles.link}
            target={label === "Email" ? undefined : "_blank"}
            rel={label === "Email" ? undefined : "noopener noreferrer"}
          >
            <Icon aria-hidden="true" />
            <span>{label}</span>
          </a>
        ))}
      </nav>
    </article>
  );
};

export default ContactCard;
