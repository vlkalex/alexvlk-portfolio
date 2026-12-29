import type { ExperienceRole } from "@/types";

interface ExperienceItemProps {
  role: ExperienceRole;
}

export function ExperienceItem({ role }: Readonly<ExperienceItemProps>) {
  return (
    <li className="space-y-2 border-t border-border py-6">
      <div className="flex flex-col gap-x-4 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="text-base font-semibold leading-7 text-foreground">
          {role.title}
          <span className="font-normal text-muted"> · {role.company}</span>
        </h3>
        <p className="shrink-0 text-sm leading-7 text-muted">{role.period}</p>
      </div>
      {role.highlights.map((highlight) => (
        <p className="text-base leading-7 text-muted" key={highlight}>
          {highlight}
        </p>
      ))}
      <p className="text-sm leading-7 text-muted">{role.location}</p>
    </li>
  );
}
