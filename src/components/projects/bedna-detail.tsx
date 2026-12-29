import { bednaLinks } from "@/content/links";

import styles from "./project-detail.module.css";
import { RecordPlayer } from "./record-player";
import { RecordStack } from "./record-stack";
import { StoreLinks } from "./store-links";

export function BednaDetail() {
  return (
    <>
      <header>
        <div>
          <h1>Bedna</h1>
          <p className={styles.question}>Is this record for you?</p>
          <p>
            An iPhone app for people who dig through record crates. Coming soon
            to iPhone.
          </p>
          <StoreLinks links={bednaLinks} />
        </div>
        <RecordPlayer />
      </header>
      <div className={styles.features}>
        <article>
          <div className={styles.barcode} aria-hidden="true" />
          <h2>Scan</h2>
          <p>
            Point your phone at the barcode of a record or CD. See at once if it
            suits you.
          </p>
        </article>
        <article>
          <div>
            <RecordStack size="small" />
          </div>
          <h2>Discover</h2>
          <p>
            Pick five albums you love. Get records you don’t know yet, one at a
            time.
          </p>
        </article>
        <article>
          <div className={styles.crateBox} aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
            <b />
          </div>
          <h2>Keep your crate</h2>
          <p>The records you own and the ones you want, all in one place.</p>
        </article>
      </div>
      <p className={styles.closing}>
        No account. No ads. Your crate stays on your phone.
      </p>
    </>
  );
}
