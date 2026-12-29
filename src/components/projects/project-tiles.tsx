import Image from "next/image";

import { ProjectTile } from "./project-tile";
import styles from "./project-tiles.module.css";
import { RecordStack } from "./record-stack";

const fanned = ["insights", "item", "all"];

export function ProjectTiles() {
  return (
    <section id="work" className={styles.work}>
      <div className="wide">
        <h2>Two apps of my own</h2>
        <div className={styles.tiles}>
          <ProjectTile href="/sealed-market" className={styles.sealedMarket}>
            <span className={styles.copy}>
              <Image
                src="/projects/sealed-market/logo.png"
                alt=""
                width={56}
                height={56}
              />
              <strong>Sealed Market</strong>
              <span>
                A portfolio tracker for card collectors, on iOS and Android.
              </span>
              <b>Open the project</b>
            </span>
            <span className={styles.fan}>
              {fanned.map((name) => (
                <Image
                  key={name}
                  src={`/projects/sealed-market/${name}.jpg`}
                  alt=""
                  width={786}
                  height={1704}
                  sizes="215px"
                />
              ))}
            </span>
          </ProjectTile>
          <ProjectTile href="/bedna" className={styles.bedna}>
            <span className={styles.copy}>
              <strong>Bedna</strong>
              <span>
                Is this record for you? An iPhone app for record diggers. Coming
                soon.
              </span>
              <b>Open the project</b>
            </span>
            <RecordStack size="large" />
          </ProjectTile>
        </div>
      </div>
    </section>
  );
}
