import type { SimulatorLane, TimelineEntry, WorkStep } from "@/types";

export const workSteps: WorkStep[] = [
  {
    title: "I agree the spec",
    description:
      "An agent questions me about the cases that are easy to forget, such as empty screens, large text and returning users. I sign off numbered requirements and the scenarios that will prove them.",
  },
  {
    title: "Agents build it in slices",
    description:
      "A lead agent splits the work. Before a builder starts, it says how it will handle each requirement, so a missed one shows up early.",
  },
  {
    title: "Other agents check it",
    description:
      "A reviewer reads the code and a tester uses the app. Neither of them wrote it, and the tester doesn't fix what it finds.",
  },
  {
    title: "I make the final check",
    description:
      "Product questions come to me during the build. At the end I look at the result myself.",
  },
];

export const simulatorLanes: SimulatorLane[] = [
  { user: "Agent 1", device: "iPhone 17 Pro", note: "its own app and server" },
  { user: "Agent 2", device: "iPad Pro 13", note: "its own app and server" },
  { user: "Me", device: "My simulators", note: "off limits to agents" },
];

export const featureTimeline: TimelineEntry[] = [
  {
    time: "11:58",
    title: "Spec signed off",
    description: "17 requirements and 14 scenarios to test.",
  },
  {
    time: "12:14",
    title: "Building starts",
    description: "The lead agent hands out five slices, one after another.",
  },
  {
    time: "14:05",
    title: "Review and testing start together",
    description:
      "All 3,495 main unit tests passed, and there were still problems. The reviewer found a tap target about 31 points high where the spec asked for 44, and an amount field that ignored the compact view. The tester, on its own lane, changed the text size while the app was open and got cards of different heights in one row.",
  },
  {
    time: "14:22",
    title: "Fixes, then another look",
    description:
      "Three rounds of fixes followed. Each was reviewed again, and the tester went back to the screens they touched.",
  },
  {
    time: "17:45",
    title: "All 14 scenarios pass",
    description:
      "The tester walked 13 of them in the app. There was no iPad lane yet, so the iPad layout only had an automated test. One extreme jump in text size still left uneven cards, so that was written down for later.",
  },
  {
    time: "15 Dec",
    title: "Live in version 1.2.1",
    description: "Compact view and the new layouts reached the App Store.",
  },
];
