import { ExternalLink } from "@/components/ui/external-link";

import styles from "./project-detail.module.css";

interface StoreLinksProps {
  links: { label: string; href: string }[];
}

export function StoreLinks({ links }: Readonly<StoreLinksProps>) {
  return (
    <p className={styles.stores}>
      {links.map(({ label, href }) => (
        <ExternalLink key={href} href={href}>
          {label}
        </ExternalLink>
      ))}
    </p>
  );
}
