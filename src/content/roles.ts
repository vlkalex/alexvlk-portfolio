export type Lettering =
  "designer" | "developer" | "gamer" | "carLover" | "bingeWatcher";

export interface Role {
  word: string;
  lettering: Lettering;
  background: string;
}

/** In the same order as `heroPlacements`, so each word brings its own object forward. */
export const roles: Role[] = [
  { word: "designer", lettering: "designer", background: "#ff8463" },
  { word: "developer", lettering: "developer", background: "#7cc4ff" },
  { word: "gamer", lettering: "gamer", background: "#b9a2ff" },
  { word: "car lover", lettering: "carLover", background: "#ffcb3d" },
  { word: "binge-watcher", lettering: "bingeWatcher", background: "#ff9dc0" },
];
