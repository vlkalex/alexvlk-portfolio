export type VignetteKind =
  | "website"
  | "support"
  | "clients"
  | "board"
  | "loader"
  | "mortgage"
  | "growth"
  | "barcode";

export interface TimelineStop {
  time: string;
  title: string;
  description: string;
  vignette: VignetteKind;
  project?: string;
}

export const timeline: TimelineStop[] = [
  {
    time: "Before 2020",
    title: "Websites for my family",
    description:
      "Very simple WordPress sites, first for family and then for a few clients.",
    vignette: "website",
  },
  {
    time: "2020",
    title: "IT support at a property developer",
    description:
      "While I was at university, I fixed computers and printers. I learned to communicate with nontechnical people.",
    vignette: "support",
  },
  {
    time: "2020",
    title: "Taking on clients with a friend",
    description:
      "I built websites for very big companies, whose clients didn’t know what they wanted.",
    vignette: "clients",
  },
  {
    time: "December 2020 to 2026, part-time",
    title: "Consult Point",
    description:
      "I co-built a project management platform for businesses: the React frontend and the product design.",
    vignette: "board",
  },
  {
    time: "April 2022 to August 2024",
    title: "Bankovní identita",
    description:
      "On day one I made a loading animation, and people still see it when they log in. I was the company’s only designer and frontend developer, on a React Native app and several React apps.",
    vignette: "loader",
  },
  {
    time: "September 2024 to now",
    title: "Partners Bank",
    description:
      "On contract, I build the mortgage section of the platform the bank’s advisors use, in React and React Native.",
    vignette: "mortgage",
  },
  {
    time: "2026",
    title: "Sealed Market",
    description:
      "My own app for card collectors, with 5,000+ registered users.",
    vignette: "growth",
    project: "/sealed-market",
  },
  {
    time: "Next",
    title: "Bedna",
    description: "My iPhone app for record diggers.",
    vignette: "barcode",
    project: "/bedna",
  },
];
