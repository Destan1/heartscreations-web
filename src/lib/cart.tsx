"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  ReactNode,
} from "react";
import { Product, WHATSAPP_NUMBER, formatPrice } from "./products";

type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  qty: number;
};

type CartContextType = {
  items: CartItem[];
  count: number;
  total: number;
  isOpen: boolean;
  add: (product: Product) => void;
  remove: (id: string) => void;
  changeQty: (id: string, delta: number) => void;
  openCart: () => void;
  closeCart: () => void;
  checkout: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("hc_cart_v2");
      if (saved) setItems(JSON.parse(saved));
    } catch {}
    setMounted(true);
  }, []);

  // Persist cart to localStorage
  useEffect(() => {
    if (!mounted) return;
    try {
      localStorage.setItem("hc_cart_v2", JSON.stringify(items));
    } catch {}
  }, [items, mounted]);

  const add = useCallback((product: Product) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          qty: 1,
        },
      ];
    });
    setIsOpen(true);
  }, []);

  const remove = useCallback((id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const changeQty = useCallback((id: string, delta: number) => {
    setItems((prev) => {
      const item = prev.find((i) => i.id === id);
      if (!item) return prev;
      const newQty = item.qty + delta;
      if (newQty <= 0) return prev.filter((i) => i.id !== id);
      return prev.map((i) => (i.id === id ? { ...i, qty: newQty } : i));
    });
  }, []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const count = items.reduce((s, i) => s + i.qty, 0);
  const total = items.reduce((s, i) => s + i.qty * i.price, 0);

  const checkout = useCallback(() => {
    if (items.length === 0) return;
    let msg = "Hello Heart Creations! I'd love to place an order:\n\n";
    items.forEach((i) => {
      msg += `• ${i.name} × ${i.qty} — ${formatPrice(i.price * i.qty)}\n`;
    });
    msg += `\nTotal: ${formatPrice(total)}\n\n`;
    msg += "Please let me know about delivery/collection and payment. Thank you!";
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  }, [items, total]);

  return (
    <CartContext.Provider
      value={{
        items,
        count,
        total,
        isOpen,
        add,
        remove,
        changeQty,
        openCart,
        closeCart,
        checkout,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
