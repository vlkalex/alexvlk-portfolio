import type { ReactNode } from "react";

interface ExternalLinkProps {
  children: ReactNode;
  href: string;
}

export function ExternalLink({ children, href }: Readonly<ExternalLinkProps>) {
  return (
    <a href={href} rel="noopener noreferrer" target="_blank">
      {children}
    </a>
  );
}
