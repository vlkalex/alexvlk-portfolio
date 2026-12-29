import type { ExperienceRole, Project } from "@/types";

export const SEALED_MARKET_APP_STORE_URL =
  "https://apps.apple.com/app/sealed-market-tcg-portfolio/id6759202721";
export const SEALED_MARKET_PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.sealedlabs.sealedmarket";
export const SEALED_MARKET_WEBSITE_URL = "https://sealedmarket.com";

export const BEDNA_WEBSITE_URL = "https://bedna.app";

export const projects: Project[] = [
  {
    title: "Sealed Market",
    description:
      "Portfolio tracker for TCG collectors. 5,000+ registered users on iOS and Android.",
    caseStudy: "/sealed-market",
    links: [
      {
        label: "App Store",
        href: SEALED_MARKET_APP_STORE_URL,
      },
      {
        label: "Play Store",
        href: SEALED_MARKET_PLAY_STORE_URL,
      },
    ],
  },
  {
    title: "Bedna",
    description:
      "iPhone app for record diggers. Scan a vinyl or CD to see if it fits your taste, and discover new ones. Coming soon.",
    links: [{ label: "Website", href: BEDNA_WEBSITE_URL }],
  },
];

export const experience: ExperienceRole[] = [
  {
    title: "React / React Native Developer",
    company: "Partners Bank",
    period: "Sep 2024 – Present",
    location: "Contract, Prague",
    highlights: [
      "Built the mortgage section of the internal advisor platform, on the team that launched the bank's mortgages.",
    ],
  },
  {
    title: "React Developer & Designer",
    company: "Bankovní identita",
    period: "Apr 2022 – Aug 2024",
    location: "Prague",
    highlights: [
      "Sole designer and frontend developer of a React Native mobile app, from first design to production.",
      "Designed and built a dashboard, public landing page, internal tools and the company's design manual website.",
    ],
  },
  {
    title: "Full-stack Developer",
    company: "Consult Point",
    period: "Dec 2020 – 2026",
    location: "Part-time, remote",
    highlights: [
      "Co-built a B2B project management platform for web and mobile. I led the Next.js frontend and product design, and added backend features in Node.js, including Stripe payments.",
    ],
  },
  {
    title: "Web Designer",
    company: "Markpoint",
    period: "Apr 2020 – Apr 2024",
    location: "Part-time, remote",
    highlights: [
      "Designed, built and launched client websites and online shops in WordPress.",
    ],
  },
];
