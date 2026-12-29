import { SectionHeading } from "@/components/ui/section-heading";
import type { WorkStep } from "@/types";

interface WorkStepsSectionProps {
  steps: WorkStep[];
}

export function WorkStepsSection({ steps }: Readonly<WorkStepsSectionProps>) {
  return (
    <section className="pb-16">
      <div className="space-y-5">
        <SectionHeading>Who does what</SectionHeading>
        <ol className="space-y-5">
          {steps.map((step, index) => (
            <li className="flex gap-4" key={step.title}>
              <span className="w-5 shrink-0 font-mono text-base leading-7 text-muted">
                {index + 1}
              </span>
              <div className="space-y-1">
                <h3 className="text-base font-semibold leading-7 text-foreground">
                  {step.title}
                </h3>
                <p className="text-base leading-7 text-muted">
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
