import Image from "next/image";

import { FeedbackFields } from "@/components/ui/feedback-fields";
import { sealedMarketLinks } from "@/content/links";
import { grownRequests, screens, stats } from "@/content/sealed-market";

import styles from "./project-detail.module.css";
import { ScreenCarousel } from "./screen-carousel";
import { StoreLinks } from "./store-links";

export function SealedMarketDetail() {
  return (
    <>
      <header>
        <div>
          <Image
            src="/projects/sealed-market/logo.png"
            alt=""
            width={72}
            height={72}
          />
          <h1>Sealed Market</h1>
          <p>
            Collectors had no good way to see what their cards and sealed
            products were worth. There were spreadsheets, clunky web apps from
            the 2000s, and US prices that are no use in Europe. So I built the
            app I wanted.
          </p>
          <StoreLinks links={sealedMarketLinks} />
        </div>
        <Image
          className={styles.phone}
          src="/projects/sealed-market/all.jpg"
          alt="All portfolios: total value, a month’s chart and buttons to add or sell"
          width={786}
          height={1704}
          sizes="310px"
          loading="eager"
        />
      </header>
      <dl className={styles.stats}>
        {stats.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <h2>The new design</h2>
      <ScreenCarousel label="Screens of the new design" screens={screens} />
      <h2>Small requests that grew</h2>
      <div className={styles.stories}>
        <article className={styles.feedback}>
          <div>
            <h3>“Just add an email”</h3>
            <p>
              That was a friend’s idea for collecting feedback. I built a form
              that changes with what you’re reporting, sends the device details
              along, and opens from any product. Try it.
            </p>
          </div>
          <div className={styles.form}>
            <FeedbackFields />
          </div>
        </article>
        {grownRequests.map(({ title, description, image }) => (
          <article key={title}>
            <Image src={image} alt="" width={786} height={1704} sizes="600px" />
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
      <p className={styles.closing}>
        I design and build the whole mobile app, working with AI agents.
      </p>
    </>
  );
}
