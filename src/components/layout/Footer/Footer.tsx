import type { CSSProperties } from "react";
import styles from "./Footer.module.css";
import RotatingText from "./RotatingText";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaGithub,
  FaInstagram,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const socials = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/MahmudaJahan99",
    icon: FaFacebookF,
    color: "#1877F2",
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/mahmuda-jahan-6bb639224",
    icon: FaLinkedinIn,
    color: "#0A66C2",
  },
  {
    name: "GitHub",
    url: "https://github.com/MahmudaJahan99",
    icon: FaGithub,
    color: "#E9E3D7",
  },
  {
    name: "Twitter",
    url: "https://x.com/PlayPause5",
    icon: FaXTwitter,
    color: "#1DA1F2",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/mj_without_spiderman/",
    icon: FaInstagram,
    color: "#E1306C",
  },
];

function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Left: Rotating signature */}
      <div className={styles.signature}>
        <span>Built with</span>
        <RotatingText />
      </div>

      {/* Center: Copyright */}
      <div className={styles.copyright}>
        <p>© {new Date().getFullYear()} MJ | All Rights Reserved</p>
      </div>

      {/* Right: Social links */}
      <div className={styles.socials}>
        {socials.map((social) => {
          const Icon = social.icon;

          return (
            <a
              key={social.name}
              href={social.url}
              aria-label={social.name}
              title={social.name}
              target="_blank"
              rel="noopener noreferrer"
              style={{ "--social-color": social.color } as CSSProperties}
            >
              <Icon />
            </a>
          );
        })}
      </div>
    </footer>
  );
}

export default Footer;
