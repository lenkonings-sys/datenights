import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Date Roulette — Draai en doe wat eruit komt",
  description:
    "Draai aan het date-wiel en doe wat eruit komt! Pas de opties aan of gebruik onze suggesties. Geen excuses!",
  keywords: ["date roulette", "date wiel", "random date", "spontane date"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
