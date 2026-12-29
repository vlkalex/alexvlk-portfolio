export type Lettering =
  "designer" | "developer" | "gamer" | "carLover" | "bingeWatcher";

export interface Role {
  word: string;
  lettering: Lettering;
  /** The CSS variable with its typeface. */
  font: string;
  background: string;
}

/** In the same order as `heroPlacements`, so each word brings its own object forward. */
export const roles: Role[] = [
  {
    word: "designer",
    lettering: "designer",
    font: "--font-serif-display",
    background: "#ff8463",
  },
  {
    word: "developer",
    lettering: "developer",
    font: "--font-geist-mono",
    background: "#7cc4ff",
  },
  {
    word: "gamer",
    lettering: "gamer",
    font: "--font-pixel",
    background: "#b9a2ff",
  },
  {
    word: "car lover",
    lettering: "carLover",
    font: "--font-racing",
    background: "#ffcb3d",
  },
  {
    word: "binge-watcher",
    lettering: "bingeWatcher",
    font: "--font-bowlby",
    background: "#ff9dc0",
  },
];
