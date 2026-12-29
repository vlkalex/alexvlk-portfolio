import { records } from "@/content/records";

import type { Prop } from "./primitives";
import { createCar } from "./props/car";
import { createCards } from "./props/cards";
import { createGamepad } from "./props/gamepad";
import { createLaptop } from "./props/laptop";
import { createPhone } from "./props/phone";
import { createPopcorn } from "./props/popcorn";
import { createTelevision } from "./props/television";
import { createVinyl } from "./props/vinyl";

export type PropKind =
  | "phone"
  | "laptop"
  | "gamepad"
  | "car"
  | "television"
  | "vinyl"
  | "popcorn"
  | "cards";

/** `x` and `y` are fractions of the anchor's box, `size` is in pixels, `turn` in radians. */
export interface Spot {
  x: number;
  y: number;
  size: number;
  turn: number;
}

export interface Placement {
  kind: PropKind;
  create: () => Prop | Promise<Prop>;
  /** The element that the object scrolls with. */
  anchor: string;
  wide?: Spot;
  narrow?: Spot;
}

export interface HeroPlacement extends Placement {
  wide: Spot;
  narrow: Spot;
  /** Its size in pixels while its word is showing. */
  leadSize: number;
  /** On phones, measure `narrow.y` from the whole header instead of the gap under the word. */
  narrowInSection?: boolean;
}

const spot = (x: number, y: number, size: number, turn: number): Spot => ({
  x,
  y,
  size,
  turn,
});

const HERO = "#top";
const WORK = "#work";
const ROAD = "#road";
const CONTACT = "#hello";

/** In the order of the words in the header. On phones, `y` is a fraction of the gap between the word and the intro. */
export const heroPlacements: HeroPlacement[] = [
  {
    kind: "phone",
    create: createPhone,
    anchor: HERO,
    wide: spot(0.95, 0.91, 105, -0.4),
    narrow: spot(0.97, 0.82, 62, -0.4),
    leadSize: 300,
  },
  {
    kind: "laptop",
    create: createLaptop,
    anchor: HERO,
    wide: spot(0.47, 0.075, 115, 0.5),
    narrow: spot(0.05, 0.16, 66, 0.5),
    leadSize: 330,
  },
  {
    kind: "gamepad",
    create: createGamepad,
    anchor: HERO,
    wide: spot(0.54, 0.95, 130, 0.3),
    narrow: spot(0.04, 0.74, 72, 0.3),
    leadSize: 340,
  },
  {
    kind: "car",
    create: createCar,
    anchor: HERO,
    wide: spot(0.965, 0.165, 130, -0.8),
    narrow: spot(0.95, 0.16, 74, -0.8),
    leadSize: 370,
  },
  {
    kind: "television",
    create: createTelevision,
    anchor: HERO,
    wide: spot(0.45, 0.66, 105, 0.4),
    narrow: spot(0.86, 0.945, 58, 0.2),
    narrowInSection: true,
    leadSize: 290,
  },
];

/** Beside the drawing at the top of one stop on the timeline, on phones only. */
const besideStop = (
  stop: number,
  kind: PropKind,
  create: () => Prop,
  x: number,
  size: number,
  turn: number,
): Placement => ({
  kind,
  create,
  anchor: `${ROAD} li:nth-of-type(${stop}) [data-vignette]`,
  narrow: spot(x, 0.5, size, turn),
});

export const placements: Placement[] = [
  {
    kind: "vinyl",
    create: () => createVinyl(records[1]),
    anchor: WORK,
    wide: spot(0.93, 0.05, 170, -0.4),
    narrow: spot(0.92, 0.025, 92, -0.4),
  },
  {
    kind: "cards",
    create: createCards,
    anchor: WORK,
    wide: spot(0.035, 0.55, 150, 0.3),
    narrow: spot(0.99, 0.51, 80, 0.3),
  },
  {
    kind: "gamepad",
    create: createGamepad,
    anchor: ROAD,
    wide: spot(0.93, 0.1, 190, -0.35),
  },
  {
    kind: "car",
    create: createCar,
    anchor: ROAD,
    wide: spot(0.035, 0.43, 190, 0.6),
  },
  {
    kind: "popcorn",
    create: createPopcorn,
    anchor: ROAD,
    wide: spot(0.95, 0.66, 170, 0.2),
  },
  besideStop(2, "gamepad", createGamepad, 0.82, 110, -0.35),
  besideStop(3, "television", createTelevision, 0.83, 92, -0.35),
  besideStop(5, "car", createCar, 0.82, 112, -0.6),
  besideStop(6, "popcorn", createPopcorn, 0.84, 92, 0.2),
  besideStop(7, "cards", createCards, 0.84, 78, 0.3),
  besideStop(8, "vinyl", createVinyl, 0.82, 100, -0.3),
  {
    kind: "vinyl",
    create: () => createVinyl(records[4]),
    anchor: CONTACT,
    wide: spot(0.09, 0.24, 210, 0.3),
    narrow: spot(0.12, 0.12, 110, 0.3),
  },
  {
    kind: "television",
    create: createTelevision,
    anchor: CONTACT,
    wide: spot(0.9, 0.25, 220, -0.35),
    narrow: spot(0.86, 0.13, 115, -0.35),
  },
  {
    kind: "car",
    create: createCar,
    anchor: CONTACT,
    wide: spot(0.8, 0.8, 260, -0.7),
    narrow: spot(0.78, 0.87, 135, -0.7),
  },
  {
    kind: "gamepad",
    create: createGamepad,
    anchor: CONTACT,
    wide: spot(0.16, 0.8, 210, 0.4),
    narrow: spot(0.18, 0.88, 110, 0.4),
  },
];
