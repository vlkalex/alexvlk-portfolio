import type { TimelineEntry } from "@/types";

interface TimelineItemProps {
  entry: TimelineEntry;
}

export function TimelineItem({ entry }: Readonly<TimelineItemProps>) {
  return (
    <li className="grid gap-1 border-t border-border py-5 sm:grid-cols-[8.5rem_1fr] sm:gap-4">
      <p className="text-base font-semibold text-muted">{entry.time}</p>
      <div className="space-y-1">
        <h3 className="text-2xl">{entry.title}</h3>
        <p className="text-lg leading-relaxed text-muted">
          {entry.description}
        </p>
      </div>
    </li>
  );
}
