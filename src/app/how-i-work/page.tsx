import type { Metadata } from "next";
import Link from "next/link";

import { FeatureStorySection } from "@/components/how-i-work/feature-story-section";
import { HowIWorkHeader } from "@/components/how-i-work/how-i-work-header";
import { LessonSection } from "@/components/how-i-work/lesson-section";
import { RulesSection } from "@/components/how-i-work/rules-section";
import { SimulatorLanesSection } from "@/components/how-i-work/simulator-lanes-section";
import { WorkStepsSection } from "@/components/how-i-work/work-steps-section";
import { BackLink } from "@/components/ui/back-link";
import { PageLayout } from "@/components/ui/page-layout";

import { featureTimeline, simulatorLanes, workSteps } from "./const";

export const metadata: Metadata = {
  title: "How I work · Alex Vlk",
  description:
    "How I build Sealed Market with AI agents: signed-off specs, separate reviewers and testers, and a simulator lane for each agent.",
};

export default function HowIWork() {
  return (
    <PageLayout
      footer={
        <Link href="/" className="hover:text-foreground hover:underline">
          Alex Vlk · 2026
        </Link>
      }
    >
      <BackLink />
      <HowIWorkHeader />
      <WorkStepsSection steps={workSteps} />
      <SimulatorLanesSection lanes={simulatorLanes} />
      <FeatureStorySection entries={featureTimeline} />
      <LessonSection />
      <RulesSection />
    </PageLayout>
  );
}
