import type { ReactNode } from "react";

interface HomeLayoutProps {
  children: ReactNode;
  /** The project that is open over the home page. */
  modal: ReactNode;
}

export default function HomeLayout({
  children,
  modal,
}: Readonly<HomeLayoutProps>) {
  return (
    <>
      {children}
      {modal}
    </>
  );
}
