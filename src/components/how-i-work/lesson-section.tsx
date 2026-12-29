import { SectionHeading } from "@/components/ui/section-heading";

export function LessonSection() {
  return (
    <section className="pb-24">
      <div className="space-y-6">
        <SectionHeading>Why the running app matters</SectionHeading>
        <p className="max-w-3xl text-xl leading-relaxed">
          In November, a price typed as 3,000 Kč showed up as 2,999.89 Kč. An
          agent&apos;s fix passed its tests, an AI review and a first check in
          the simulator. Later that evening, a check of a different feature
          showed 2,999.89 again. Reopening a screen after 30 seconds was enough
          to bring it back. The next fix was tested by waiting, reopening,
          editing, selling and restarting before I merged it.
        </p>
      </div>
    </section>
  );
}
