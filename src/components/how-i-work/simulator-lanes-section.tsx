import { SimulatorLaneRow } from "@/components/how-i-work/simulator-lane-row";
import { SectionHeading } from "@/components/ui/section-heading";
import type { SimulatorLane } from "@/types";

interface SimulatorLanesSectionProps {
  lanes: SimulatorLane[];
}

export function SimulatorLanesSection({
  lanes,
}: Readonly<SimulatorLanesSectionProps>) {
  return (
    <section className="pb-16">
      <div className="space-y-5">
        <SectionHeading>Simulator lanes</SectionHeading>
        <p className="text-lg leading-8 text-foreground">
          Several agents need to try their work in the iOS simulator, often
          while I&apos;m using it too. On a shared simulator, one could replace
          the app another is testing. So I built a small command-line tool that
          gives each of them a lane: one simulator, one app and one dev server.
        </p>
        <ul className="space-y-3">
          {lanes.map((lane) => (
            <SimulatorLaneRow key={lane.user} lane={lane} />
          ))}
        </ul>
        <p className="text-base leading-7 text-muted">
          An agent runs{" "}
          <code className="font-mono text-sm text-foreground">lane acquire</code>{" "}
          before testing and{" "}
          <code className="font-mono text-sm text-foreground">lane release</code>{" "}
          after. A forgotten lane frees itself after two hours without use. In
          Claude Code, a hook stops the agent&apos;s testing tool from touching
          a lane it hasn&apos;t taken, or my own simulators.
        </p>
      </div>
    </section>
  );
}
