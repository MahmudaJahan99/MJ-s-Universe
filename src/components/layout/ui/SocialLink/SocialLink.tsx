import type { IconType } from "react-icons";
import styles from "./SocialLink.module.css";

type SocialLinkProps = {
  href: string;
  fullLabel: string;
  shortLabel: string;
  icon: IconType;
};

const SocialLink = ({
  href,
  fullLabel,
  shortLabel,
  icon: Icon,
}: SocialLinkProps) => {
  const isExternal = href.startsWith("http");

  return (
    <div className={styles.socialLinkWrapper}>
      <a
        href={href}
        className={styles.socialLink}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
      >
        <span className={styles.socialLinkFull}>{fullLabel}</span>
        <span className={styles.socialLinkShort} aria-hidden="true">
          {shortLabel}
        </span>
      </a>
      <span className={styles.socialIcon} aria-hidden="true">
        <Icon size={18} />
      </span>
    </div>
  );
};

export default SocialLink;
