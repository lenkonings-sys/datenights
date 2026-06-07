import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ABC Date Ideeën — Van A tot Z inspiratie",
  description:
    "Van A tot Z date-inspiratie voor stellen. Ontdek 33+ unieke date-ideeën gesorteerd per letter. Nooit meer zonder inspiratie!",
  keywords: ["abc date", "date ideeën a tot z", "date inspiratie", "date lijst"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
