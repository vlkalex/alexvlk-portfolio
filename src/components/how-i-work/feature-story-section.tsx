import { TimelineItem } from "@/components/how-i-work/timeline-item";
import { SectionHeading } from "@/components/ui/section-heading";
import type { TimelineEntry } from "@/types";

interface FeatureStorySectionProps {
  entries: TimelineEntry[];
}

export function FeatureStorySection({ entries }: Readonly<FeatureStorySectionProps>) {
  return (
    <section className="pb-16">
      <div className="space-y-5">
        <SectionHeading>One feature, one day</SectionHeading>
        <p className="text-lg leading-8 text-foreground">
          Some collectors want to see more at once, so I asked for a compact
          view and a choice of grid or list. This is 3 December 2026, from the
          signed-off spec to the last test.
        </p>
        <ol className="border-b border-border">
          {entries.map((entry) => (
            <TimelineItem entry={entry} key={entry.title} />
          ))}
        </ol>
      </div>
    </section>
  );
}
