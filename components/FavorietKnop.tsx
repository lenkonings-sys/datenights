"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { useRouter } from "next/navigation";

interface FavorietKnopProps {
  dateIdeeId: string;
  isFavoriet: boolean;
  isIngelogd: boolean;
  onToggle: (id: string) => void;
}

export default function FavorietKnop({ dateIdeeId, isFavoriet, isIngelogd, onToggle }: FavorietKnopProps) {
  const [animatie, setAnimatie] = useState(false);
  const router = useRouter();

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();

    if (!isIngelogd) {
      router.push("/login");
      return;
    }

    setAnimatie(true);
    onToggle(dateIdeeId);
    setTimeout(() => setAnimatie(false), 300);
  };

  return (
    <button
      onClick={handleClick}
      className={`p-2 rounded-full transition-all ${
        isFavoriet
          ? "bg-coral-50 text-coral-500 hover:bg-coral-100"
          : "bg-white/80 text-navy-500/30 hover:text-coral-500 hover:bg-coral-50"
      } ${animatie ? "scale-125" : "scale-100"}`}
      title={isFavoriet ? "Verwijder uit favorieten" : "Voeg toe aan favorieten"}
    >
      <Heart className={`w-5 h-5 transition-all ${isFavoriet ? "fill-coral-500" : ""}`} />
    </button>
  );
}
