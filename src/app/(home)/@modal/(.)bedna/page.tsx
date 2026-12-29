import { BednaDetail } from "@/components/projects/bedna-detail";
import { ProjectDialog } from "@/components/projects/project-dialog";

export default function BednaOverHome() {
  return (
    <ProjectDialog label="Bedna" theme="bedna">
      <BednaDetail />
    </ProjectDialog>
  );
}
