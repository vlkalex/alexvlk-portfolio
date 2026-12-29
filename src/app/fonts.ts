import {
  Bowlby_One,
  Figtree,
  Geist,
  Geist_Mono,
  Instrument_Serif,
  Inter,
  Racing_Sans_One,
  Silkscreen,
} from "next/font/google";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

/** One lettering for each word in the header. Only the first one is needed right away. */
const serifDisplay = Instrument_Serif({
  variable: "--font-serif-display",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
});
const pixel = Silkscreen({
  variable: "--font-pixel",
  subsets: ["latin"],
  weight: "400",
  preload: false,
});
const racing = Racing_Sans_One({
  variable: "--font-racing",
  subsets: ["latin"],
  weight: "400",
  preload: false,
});
const bowlby = Bowlby_One({
  variable: "--font-bowlby",
  subsets: ["latin"],
  weight: "400",
  preload: false,
});

/** The typefaces of Sealed Market and Bedna. */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  preload: false,
});
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  preload: false,
});

export const fontVariables = [
  geistSans,
  geistMono,
  serifDisplay,
  pixel,
  racing,
  bowlby,
  inter,
  figtree,
]
  .map(({ variable }) => variable)
  .join(" ");
