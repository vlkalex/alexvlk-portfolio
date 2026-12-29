import { SectionHeading } from "@/components/ui/section-heading";
import type { WorkStep } from "@/types";

interface WorkStepsSectionProps {
  steps: WorkStep[];
}

export function WorkStepsSection({ steps }: Readonly<WorkStepsSectionProps>) {
  return (
    <section className="pb-24">
      <div className="space-y-6">
        <SectionHeading>Who does what</SectionHeading>
        <ol className="space-y-6">
          {steps.map((step, index) => (
            <li className="flex gap-4" key={step.title}>
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-ink font-semibold text-white">
                {index + 1}
              </span>
              <div className="space-y-1">
                <h3 className="text-2xl">{step.title}</h3>
                <p className="text-lg leading-relaxed text-muted">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
