import { Contact } from "@/components/home/contact";
import { Hero } from "@/components/home/hero";
import { ProjectTiles } from "@/components/projects/project-tiles";
import { Timeline } from "@/components/timeline/timeline";
import { SiteNav } from "@/components/ui/site-nav";
import { WorkflowSection } from "@/components/workflow/workflow-section";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <WorkflowSection />
        <ProjectTiles />
        <Timeline />
        <Contact />
      </main>
    </>
  );
}
