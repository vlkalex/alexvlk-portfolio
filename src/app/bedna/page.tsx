import type { Metadata } from "next";

import { BednaDetail } from "@/components/projects/bedna-detail";
import { ProjectPage } from "@/components/projects/project-page";

export const metadata: Metadata = {
  title: "Bedna · Alex Vlk",
  description:
    "An iPhone app for record diggers, designed and built by Alex Vlk. Coming soon.",
};

export default function BednaPage() {
  return (
    <ProjectPage theme="bedna">
      <BednaDetail />
    </ProjectPage>
  );
}
