export type Experience = {
  employer: string;
  role: string;
  /** The years of a past role; a current role shows "Now" instead. */
  period: string;
  current?: boolean;
  /** A current role's start year, shown as "2024 — Now". */
  since?: string;
};

export const experiences: Experience[] = [
  { employer: "Payme App", role: "Mobile Developer", period: "Full-time", current: true },
  { employer: "Kori Inc", role: "Mobile & Frontend Developer", period: "Part-time", current: true },
  { employer: "Freelance", role: "Mobile & Frontend Developer", period: "Contract", current: true, since: "2024" },
  { employer: "Kabakoo Academies", role: "Mobile & Frontend Developer", period: "2022 — 2024" },
  { employer: "Kabakoo Academies", role: "UX / UI Designer", period: "2021 — 2022" },
  { employer: "Elim Communication", role: "Frontend Developer", period: "2019 — 2021" },
];

// A brand's logo (square, in /public/images/brands), or a coloured square with its initial.
export type Brand = { name: string; initial: string; color: string; ink?: string; logo?: string };

export const heroBrands: Brand[] = [
  { name: "Kori Pay", initial: "K", color: "#ED2A58", logo: "/images/brands/kori-pay.png" },
  { name: "Kabakoo", initial: "K", color: "#FFFFFF", logo: "/images/brands/kabakoo.png" },
  { name: "O-Bambu", initial: "O", color: "#7E9E2F", logo: "/images/brands/o-bambu.png" },
];

export const shippedFor: Brand[] = [
  { name: "Payme", initial: "P", color: "#1C1C1C", logo: "/images/brands/payme.png" },
  ...heroBrands,
  { name: "Minuit", initial: "M", color: "#C9A7FF", ink: "#0B0B12", logo: "/images/brands/minuit.png" },
  { name: "Maison Amoa", initial: "M", color: "#2D5B41", logo: "/images/brands/maison-amoa.png" },
  { name: "Bamako Art Gallery", initial: "B", color: "#FAFAFA", ink: "#0A0A0A", logo: "/images/brands/bamako-art-gallery.png" },
];

export const dailyTools: { name: string; color: string }[] = [
  { name: "React Native", color: "#61DAFB" },
  { name: "Expo", color: "#FAFAFA" },
  { name: "TypeScript", color: "#3178C6" },
  { name: "Next.js", color: "#A1A1A1" },
  { name: "Supabase", color: "#3ECF8E" },
  { name: "SwiftUI", color: "#F05138" },
];

export const sideProjects: { title: string; note?: string; href: string }[] = [
  { title: "Bereet — comic reader", href: "https://apps.apple.com/app/id6833291773" },
  { title: "Treize", note: "building", href: "https://github.com/mandjou-dama/treize-preview" },
  { title: "Dily", note: "building", href: "https://github.com/mandjou-dama/dily" },
];

export const stacks = [
  "Typescript",
  "Swift",
  "React Native",
  "Expo",
  "SwiftUI",
  "Next.js",
  "Vercel",
  "Node.js",
  "Supabase",
  "Tanstack Query",
  "Cloudflare",
  "Xcode",
  "Android Studio",
  "Push Notifications",
  "Analytics",
  "Crash Reporting",
  "React Navigation",
  "EAS",
  "Sanity.io",
  "Figma",
  "Webflow",
  "SCSS",
  "CSS",
];
