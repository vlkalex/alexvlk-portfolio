import { ExperienceItem } from "@/components/home/experience-item";
import { SectionHeading } from "@/components/ui/section-heading";
import type { ExperienceRole } from "@/types";

interface ExperienceSectionProps {
  roles: ExperienceRole[];
}

export function ExperienceSection({ roles }: Readonly<ExperienceSectionProps>) {
  return (
    <section className="py-24" id="experience">
      <div className="space-y-8">
        <SectionHeading>Experience</SectionHeading>
        <ul className="border-b border-border">
          {roles.map((role) => (
            <ExperienceItem key={role.company} role={role} />
          ))}
        </ul>
        <p className="text-base leading-7 text-muted">
          I studied Electrical Engineering and Computer Science at CTU Prague
          from 2019 to 2022 (BSc coursework). I speak Slovak, Czech and
          English.
        </p>
      </div>
    </section>
  );
}
