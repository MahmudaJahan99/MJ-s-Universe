import SocialLink from "../../../../components/layout/ui/SocialLink/SocialLink";
import { contactInfo } from "../../data/contact.data";
import styles from "./ContactCard.module.css";

const ContactCard = () => {
  return (
    <article className={styles.card}>
      {/* Portrait */}
      <figure className={styles.portraitWrapper}>
        <img
          src="./images/mj_portrait.jpeg"
          alt="Portrait of Mahmuda Jahan"
          loading="lazy"
          decoding="async"
          className={styles.portrait}
        />
      </figure>

      {/* Text content */}
      <p className={styles.description}>
        Whether you have an opportunity, an idea, or a challenge worth
        exploring, I'd love to connect and discover what we could create. Let's
        see what we can make happen together.
      </p>

      {/* Socials link */}
      <nav className={styles.links} aria-label="Contact links">
        {contactInfo.links.map(({ label, fullLabel, href, icon }) => (
          <SocialLink
            key={label}
            href={href}
            fullLabel={fullLabel}
            shortLabel={label}
            icon={icon}
            iconOnly
          />
        ))}
      </nav>
    </article>
  );
};

export default ContactCard;
