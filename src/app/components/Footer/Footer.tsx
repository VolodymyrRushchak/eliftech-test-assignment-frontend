import styles from "./footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <span>&copy;2026 Volodymyr Rushchak</span>
      <div className={styles.socialsContainer}>
        <a
          className={styles.socials}
          target="_blank"
          href="https://www.linkedin.com/in/volodymyr-rushchak-9093aa230"
        >
          <img
            className={styles.socials}
            src="https://content.linkedin.com/content/dam/me/business/en-us/amp/xbu/linkedin-revised-brand-guidelines/in-logo/fg/brand-inlogo-hero-fg-dsk-v01.png/jcr:content/renditions/brand-inlogo-hero-fg-dsk-v01-2x.png"
            alt="LinkedIn link"
          />
        </a>
        <a
          className={styles.socials}
          target="_blank"
          href="https://github.com/VolodymyrRushchak"
        >
          <img
            className={styles.socials}
            src="/GitHub_Invertocat_Black.png"
            alt="GitHub link"
          />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
