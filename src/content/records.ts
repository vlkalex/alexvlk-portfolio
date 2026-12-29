export interface RecordArt {
  title: string;
  artist: string;
  ground: string;
  first: string;
  second: string;
  shape: string;
  overlay: string;
}

const dot = (x: number, y: number, r: number) =>
  `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0z`;
const stairs = (height: string) =>
  [0, 1, 2, 3, 4, 5].map((i) => `M${i * 50} ${250 - i * 42}${height}`).join("");
const peaks = (columns: number[], top: number) =>
  columns
    .map(
      (i) => `M${i * 60 - 30} 300L${i * 60 + 40} ${top}L${i * 60 + 110} 300z`,
    )
    .join("");

/** Made-up records for Bedna's design. Every path is drawn in a 300 by 300 square. */
export const records: RecordArt[] = [
  {
    title: "Late Train Home",
    artist: "Ruri Asagao, 1976",
    ground: "#5b2a86",
    first: "#ff9f6b",
    second: "#ffe3a3",
    shape: dot(150, 128, 82),
    overlay: "M8 176Q150 236 292 80Q170 176 8 176z",
  },
  {
    title: "Harbour Signal",
    artist: "Shinmachi Five, 1981",
    ground: "#1f6f8b",
    first: "#ffe3a3",
    second: "#d9382a",
    shape: [280, 235, 190, 145, 100].map((r) => dot(300, 300, r)).join(""),
    overlay: dot(300, 300, 55),
  },
  {
    title: "Stairs to Kanda",
    artist: "Jun Odaka Quartet, 1974",
    ground: "#f59bb0",
    first: "#5b2a86",
    second: "#fff1d6",
    shape: stairs("h51V300h-51z"),
    overlay: stairs("h51v16h-51z"),
  },
  {
    title: "Five Small Mountains",
    artist: "Sato and the Lamps, 1979",
    ground: "#17141f",
    first: "#ff7463",
    second: "#ffc61a",
    shape: peaks([0, 2, 4], 90),
    overlay: peaks([1, 3], 150),
  },
  {
    title: "Night Ferry",
    artist: "Mori Tanabe Trio, 1984",
    ground: "#0f8a7a",
    first: "#ffe3a3",
    second: "#17141f",
    shape: dot(150, 130, 92),
    overlay: [0, 1, 2, 3]
      .map(
        (i) =>
          `M0 ${170 + i * 34}q37-24 75 0t75 0t75 0t75 0v16q-37 24-75 0t-75 0t-75 0t-75 0z`,
      )
      .join(""),
  },
];
