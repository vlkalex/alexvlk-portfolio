import type { ReactNode } from "react";

interface SectionHeadingProps {
  children: ReactNode;
}

export function SectionHeading({ children }: Readonly<SectionHeadingProps>) {
  return <h2 className="text-4xl sm:text-5xl">{children}</h2>;
}
