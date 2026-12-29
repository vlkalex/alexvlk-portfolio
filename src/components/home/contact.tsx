import actionStyles from "@/components/ui/action-links.module.css";
import { ExternalLink } from "@/components/ui/external-link";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/content/links";

import styles from "./contact.module.css";
import { CopyButton } from "./copy-button";

export function Contact() {
  return (
    <section id="hello" className={styles.contact}>
      <h2>Say hello</h2>
      <p>
        Available for contract work (B2B), in Prague or remote. I speak English,
        Czech and Slovak.
      </p>
      <p className={styles.mail}>
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
      <div className={`${actionStyles.links} ${styles.links}`}>
        <CopyButton
          className={`${actionStyles.pill} ${styles.pill}`}
          text={EMAIL}
        />
        <ExternalLink href={LINKEDIN_URL}>LinkedIn</ExternalLink>
        <ExternalLink href={GITHUB_URL}>GitHub</ExternalLink>
      </div>
    </section>
  );
}
