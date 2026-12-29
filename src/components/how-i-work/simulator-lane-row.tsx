import type { SimulatorLane } from "@/types";

interface SimulatorLaneRowProps {
  lane: SimulatorLane;
}

export function SimulatorLaneRow({ lane }: Readonly<SimulatorLaneRowProps>) {
  return (
    <li className="grid grid-cols-[5rem_1fr] items-center gap-3 sm:grid-cols-[6rem_1fr]">
      <span className="text-base font-semibold">{lane.user}</span>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 rounded-2xl bg-white px-6 py-5">
        <span className="text-xl font-semibold">{lane.device}</span>
        <span className="text-base text-muted">{lane.note}</span>
      </div>
    </li>
  );
}
