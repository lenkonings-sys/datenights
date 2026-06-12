import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Date Night Shop - Unieke date-ervaringen voor thuis",
  description:
    "Bestel zelfgemaakte moord-mysteries, escape rooms en date challenges. Digitaal geleverd, direct speelbaar. Vanaf €5,95.",
  keywords: ["date night kopen", "moord mysterie thuis", "escape room thuis", "date cadeau", "date challenges"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
