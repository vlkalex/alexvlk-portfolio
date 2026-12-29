export interface WorkStep {
  title: string;
  description: string;
}

export interface TimelineEntry {
  time: string;
  title: string;
  description: string;
}

export interface SimulatorLane {
  user: string;
  device: string;
  note: string;
}
