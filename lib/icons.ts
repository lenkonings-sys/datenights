import {
  Sparkles, Heart, Moon, Dumbbell, Coffee, Wine, Drama, Music,
  Palette, Sun, Home, TreePine, Camera, Map, Gamepad2, Bike,
  Flame, IceCreamCone, BookOpen, Utensils, ShoppingBag,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Sparkles, Heart, Moon, Dumbbell, Coffee, Wine, Drama, Music,
  Palette, Sun, Home, TreePine, Camera, Map, Gamepad2, Bike,
  Flame, IceCreamCone, BookOpen, Utensils, ShoppingBag,
};

export function getIcon(naam: string): LucideIcon {
  return iconMap[naam] || Sparkles;
}
