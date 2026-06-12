import { useState, useEffect } from "react";
import { supabase } from "./supabase";

export function useFavorieten(userId: string | undefined) {
  const [favorieten, setFavorieten] = useState<string[]>([]);
  const [laden, setLaden] = useState(true);

  useEffect(() => {
    if (!userId) {
      setFavorieten([]);
      setLaden(false);
      return;
    }
    fetchFavorieten();
  }, [userId]);

  const fetchFavorieten = async () => {
    if (!userId) return;
    const { data } = await supabase
      .from("favorieten")
      .select("date_idee_id")
      .eq("user_id", userId);
    if (data) setFavorieten(data.map((f) => f.date_idee_id));
    setLaden(false);
  };

  const toggleFavoriet = async (dateIdeeId: string) => {
    if (!userId) return false;

    const isFavoriet = favorieten.includes(dateIdeeId);

    if (isFavoriet) {
      await supabase
        .from("favorieten")
        .delete()
        .eq("user_id", userId)
        .eq("date_idee_id", dateIdeeId);
      setFavorieten(favorieten.filter((id) => id !== dateIdeeId));
    } else {
      await supabase
        .from("favorieten")
        .insert({ user_id: userId, date_idee_id: dateIdeeId });
      setFavorieten([...favorieten, dateIdeeId]);
    }

    return !isFavoriet;
  };

  const isFavoriet = (dateIdeeId: string) => {
    return favorieten.includes(dateIdeeId);
  };

  return {
    favorieten,
    laden,
    toggleFavoriet,
    isFavoriet,
    aantalFavorieten: favorieten.length,
  };
}
