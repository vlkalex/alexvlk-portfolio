import { ProjectDialog } from "@/components/projects/project-dialog";
import { SealedMarketDetail } from "@/components/projects/sealed-market-detail";

export default function SealedMarketOverHome() {
  return (
    <ProjectDialog label="Sealed Market" theme="sealedMarket">
      <SealedMarketDetail />
    </ProjectDialog>
  );
}
