import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Date Generator — Vind het perfecte date-idee",
  description:
    "Beantwoord een paar vragen over sfeer, budget en locatie en ontvang het perfecte date-idee op maat. Gratis te gebruiken!",
  keywords: ["date generator", "date idee generator", "wat zullen we doen", "date planner"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
