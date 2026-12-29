import type { IconType } from "react-icons";
import styles from "./SocialLink.module.css";

type SocialLinkProps = {
  href: string;
  fullLabel: string;
  shortLabel: string;
  icon: IconType;
  iconOnly?: boolean;
};

const SocialLink = ({
  href,
  fullLabel,
  shortLabel,
  icon: Icon,
  iconOnly,
}: SocialLinkProps) => {
  const isExternal = href.startsWith("http");

  return (
    <div
      className={`${styles.socialLinkWrapper} ${iconOnly ? styles.iconOnly : ""}`}
    >
      <a
        href={href}
        className={styles.socialLink}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
      >
        {/* Initial full text */}
        <span className={styles.socialLinkFull}>{fullLabel}</span>

        {/* Short text on hover */}
        <span className={styles.socialLinkShort} aria-hidden="true">
          {shortLabel}
        </span>

        {/* Icon only instead of text */}
        {iconOnly && (
          <span className={styles.restIcon} aria-hidden="true">
            <Icon size={20} />
          </span>
        )}
      </a>

      {/* Icon at arrow upon hover */}
      <span className={styles.socialIcon} aria-hidden="true">
        <Icon size={18} />
      </span>
    </div>
  );
};

export default SocialLink;
