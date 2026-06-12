"use client";

import { useState, useEffect, useCallback } from "react";

export interface CartItem {
  id: string;
  naam: string;
  prijs: number;
  categorie: string;
}

const CART_KEY = "dn_cart";
const CART_EVENT = "dn_cart_update";

function broadcastUpdate() {
  window.dispatchEvent(new Event(CART_EVENT));
}

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>([]);

  const lees = useCallback(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  }, []);

  useEffect(() => {
    setCart(lees());
    const handler = () => setCart(lees());
    window.addEventListener(CART_EVENT, handler);
    return () => window.removeEventListener(CART_EVENT, handler);
  }, [lees]);

  const schrijf = useCallback((items: CartItem[]) => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
    setCart(items);
    broadcastUpdate();
  }, []);

  const toevoegen = useCallback((item: CartItem) => {
    const huidig = lees();
    if (huidig.find((i) => i.id === item.id)) return;
    schrijf([...huidig, item]);
  }, [lees, schrijf]);

  const verwijderen = useCallback((id: string) => {
    schrijf(lees().filter((i) => i.id !== id));
  }, [lees, schrijf]);

  const leegmaken = useCallback(() => {
    localStorage.removeItem(CART_KEY);
    setCart([]);
    broadcastUpdate();
  }, []);

  const zitIn = useCallback((id: string) => cart.some((i) => i.id === id), [cart]);

  const totaal = cart.reduce((sum, item) => sum + item.prijs, 0);

  return { cart, toevoegen, verwijderen, leegmaken, zitIn, totaal };
}
