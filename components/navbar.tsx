"use client";

import { useState, useEffect } from "react";
import {
  Heart,
  Sparkles,
  ShoppingBag,
  MapPin,
  Shuffle,
  BookOpen,
  X,
  Menu,
  ShoppingCart,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/useCart";

interface NavbarProps {
  transparant?: boolean;
}

export default function Navbar({ transparant = false }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { cart } = useCart();

  useEffect(() => {
    if (!transparant) return;
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [transparant]);

  const navLinks = [
    { naam: "Shop", href: "/shop", icon: ShoppingBag },
    { naam: "Date Generator", href: "/generator", icon: Shuffle },
    { naam: "ABC Dates", href: "/abc", icon: BookOpen },
    { naam: "Ontdek per stad", href: "/steden", icon: MapPin },
    { naam: "Date Roulette", href: "/roulette", icon: Sparkles },
  ];

  const isTransparant = transparant && !scrolled;

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isTransparant
          ? "bg-transparent"
          : "bg-white/95 backdrop-blur-md shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <Heart className="w-7 h-7 text-coral-500 fill-coral-500" />
            <span className="text-xl font-display font-bold text-navy-500">
              DateNights
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.naam}
                href={link.href}
                className={`text-sm transition-colors ${
                  pathname === link.href
                    ? "text-coral-500 font-medium"
                    : "text-navy-500/70 hover:text-coral-500"
                }`}
              >
                {link.naam}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm text-navy-500/70 hover:text-coral-500 transition-colors"
            >
              Inloggen
            </Link>
            <Link
              href="/checkout"
              className="relative text-navy-500/70 hover:text-coral-500 transition-colors p-1"
              title="Winkelmand"
            >
              <ShoppingCart className="w-5 h-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-coral-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </Link>
            <Link
              href="/shop"
              className="bg-coral-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-coral-600 transition-colors"
            >
              Bekijk Shop
            </Link>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-navy-500"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.naam}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 py-2 text-navy-500/80 hover:text-coral-500"
              >
                <link.icon className="w-5 h-5" />
                {link.naam}
              </Link>
            ))}
            <hr className="my-2" />
            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="block py-2 text-navy-500/80"
            >
              Inloggen
            </Link>
            <Link
              href="/shop"
              onClick={() => setMenuOpen(false)}
              className="block bg-coral-500 text-white text-center py-2 rounded-full font-medium"
            >
              Bekijk Shop
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
