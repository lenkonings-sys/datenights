import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Date Ideeën per Stad — Ontdek activiteiten bij jou in de buurt",
  description:
    "Bekijk de leukste date-activiteiten in Amsterdam, Rotterdam, Utrecht, Den Haag en Eindhoven. Filters op categorie en budget.",
  keywords: ["date amsterdam", "date rotterdam", "date utrecht", "date den haag", "date ideeën stad"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
