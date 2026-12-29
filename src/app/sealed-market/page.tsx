import type { Metadata } from "next";

import { ProjectPage } from "@/components/projects/project-page";
import { SealedMarketDetail } from "@/components/projects/sealed-market-detail";

export const metadata: Metadata = {
  title: "Sealed Market · Alex Vlk",
  description:
    "A portfolio tracker for card collectors on iOS and Android, designed and built by Alex Vlk.",
};

export default function SealedMarketPage() {
  return (
    <ProjectPage theme="sealedMarket">
      <SealedMarketDetail />
    </ProjectPage>
  );
}
