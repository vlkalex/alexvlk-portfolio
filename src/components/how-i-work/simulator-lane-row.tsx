import type { SimulatorLane } from "@/types";

interface SimulatorLaneRowProps {
  lane: SimulatorLane;
}

export function SimulatorLaneRow({ lane }: Readonly<SimulatorLaneRowProps>) {
  return (
    <li className="grid grid-cols-[5rem_1fr] items-center gap-3 sm:grid-cols-[6rem_1fr]">
      <span className="text-sm font-medium text-foreground">{lane.user}</span>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 rounded-lg border border-border px-4 py-3">
        <span className="text-base font-semibold text-foreground">
          {lane.device}
        </span>
        <span className="text-sm text-muted">{lane.note}</span>
      </div>
    </li>
  );
}
