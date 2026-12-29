/** What the picture beside the chat shows. */
export type SceneView =
  "idea" | "grill" | "proto" | "design" | "team" | "lanes" | "sim" | "live";

export type AgentRole = "lead" | "builder" | "reviewer" | "tester";

export interface Reply {
  text: string;
  /** Left out while Alex talks to a single agent. */
  from?: string;
}

export interface Beat {
  view: SceneView;
  message: string;
  replies: Reply[];
}

export const beats: Beat[] = [
  {
    view: "idea",
    message: "My friend says I should just add an email for feedback.",
    replies: [
      {
        text: "A few questions before I build anything. What would people write to you about?",
      },
    ],
  },
  {
    view: "grill",
    message: "Missing items, wrong prices, and everything else.",
    replies: [{ text: "Do those all need the same questions?" }],
  },
  {
    view: "grill",
    message: "No. The type should change the fields.",
    replies: [{ text: "And what do you need when something breaks?" }],
  },
  {
    view: "proto",
    message: "Their phone, app version and the time. Add it for them.",
    replies: [{ text: "Clear. Here’s a rough prototype, try it." }],
  },
  {
    view: "design",
    message: "The flow works. I’ll design this one myself, that’s easier.",
    replies: [{ text: "Got your design. I’ll get the others ready." }],
  },
  {
    view: "team",
    message: "Go ahead and build it.",
    replies: [
      {
        from: "Lead",
        text: "Three slices: the form, the fields per type, and the device details.",
      },
      {
        from: "Builder",
        text: "Mine. Here’s how I’ll meet each requirement, then I’ll start.",
      },
      {
        from: "Reviewer",
        text: "I read the code. Send is 31 points high and the plan says 44.",
      },
      { from: "Builder", text: "Fixed, it’s 44 now." },
      { from: "Tester", text: "My turn to use it. I just need a simulator." },
    ],
  },
  {
    view: "lanes",
    message: "Take a lane. Compact view needs testing too, so do both at once.",
    replies: [
      {
        from: "Tester 1",
        text: "I’ve got the iPhone, for the feedback form.",
      },
      { from: "Tester 2", text: "I’ve got the iPad, for compact view." },
      {
        from: "Tester 2",
        text: "I reached for Alex’s simulator by mistake. The guard stopped me.",
      },
      {
        from: "Tester 1",
        text: "Every type sends. My lane is free again.",
      },
    ],
  },
  {
    view: "sim",
    message: "Now let me try it myself.",
    replies: [
      {
        from: "Lead",
        text: "It’s running on yours. Pick a type and the fields follow.",
      },
    ],
  },
  {
    view: "live",
    message: "Good. Put a report button on every product, then ship it.",
    replies: [{ from: "Lead", text: "Done. It’s out, on iOS and Android." }],
  },
];

/** The buttons above the chat, and the beat that each one starts at. */
export const steps = [
  { name: "Idea", beat: 0 },
  { name: "Grilling", beat: 1 },
  { name: "Prototype", beat: 3 },
  { name: "My design", beat: 4 },
  { name: "Agents", beat: 5 },
  { name: "Lanes", beat: 6 },
  { name: "My test", beat: 7 },
  { name: "Live", beat: 8 },
];

export interface Agent {
  role: AgentRole;
  name: string;
  job: string;
  /** What the agent is doing at each reply of the "team" beat. */
  status: string[];
}

export const agents: Agent[] = [
  {
    role: "lead",
    name: "Lead",
    job: "The lead splits the work and hands it out.",
    status: ["splitting", "waiting", "waiting", "waiting", "waiting"],
  },
  {
    role: "builder",
    name: "Builder",
    job: "The builder says how it will meet each requirement before it starts.",
    status: ["waiting", "building", "waiting", "fixing", "done"],
  },
  {
    role: "reviewer",
    name: "Reviewer",
    job: "The reviewer reads the code. It didn’t write any of it.",
    status: ["waiting", "waiting", "reading code", "reading again", "happy"],
  },
  {
    role: "tester",
    name: "Tester",
    job: "The tester uses the app. It reports problems but never fixes them.",
    status: ["waiting", "waiting", "waiting", "waiting", "up next"],
  },
];

/** Who has the work at each reply of the "team" beat. */
export const turns: { role: AgentRole; note?: string }[] = [
  { role: "lead" },
  { role: "builder" },
  { role: "reviewer" },
  {
    role: "builder",
    note: "Problems go back to the builder, and the reviewer reads it again.",
  },
  { role: "tester" },
];
