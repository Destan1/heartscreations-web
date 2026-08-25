"use client";

import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/products";
import { useEffect } from "react";

export default function CartDrawer() {
  const { items, isOpen, closeCart, remove, changeQty, total, count, checkout } =
    useCart();

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-ink/40 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeCart}
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 right-0 bottom-0 z-[70] w-full max-w-md bg-cream shadow-2xl flex flex-col transition-transform duration-400 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!isOpen}
        aria-label="Shopping cart"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-line">
          <h2 className="font-display text-xl font-semibold">
            Your Cart {count > 0 && <span className="text-ink-mute text-base">({count})</span>}
          </h2>
          <button
            onClick={closeCart}
            className="w-10 h-10 rounded-lg hover:bg-linen grid place-items-center text-ink-soft transition-colors"
            aria-label="Close cart"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-3">
              <div className="text-4xl mb-2">🧺</div>
              <p className="font-display text-lg text-ink">Your cart is empty</p>
              <p className="text-sm text-ink-mute max-w-xs">
                Every piece is made by hand. Find something you love.
              </p>
              <button
                onClick={closeCart}
                className="mt-4 px-6 py-2.5 rounded-lg bg-ink text-cream text-sm font-medium hover:bg-ink-soft transition-colors"
              >
                Browse the Shop
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4"
                >
                  {/* Image */}
                  <div className="w-20 h-20 rounded-lg bg-sand shrink-0 overflow-hidden border border-line">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <h3 className="font-display text-sm font-semibold text-ink leading-tight">
                        {item.name}
                      </h3>
                      <button
                        onClick={() => remove(item.id)}
                        className="text-ink-mute hover:text-clay transition-colors shrink-0"
                        aria-label="Remove"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>
                      </button>
                    </div>
                    <p className="text-sm text-clay font-medium mt-0.5">
                      {formatPrice(item.price)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => changeQty(item.id, -1)}
                        className="w-7 h-7 rounded-md border border-line text-ink-soft grid place-items-center text-sm hover:bg-linen transition-colors"
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-sm font-medium text-ink">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => changeQty(item.id, 1)}
                        className="w-7 h-7 rounded-md border border-line text-ink-soft grid place-items-center text-sm hover:bg-linen transition-colors"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                      <span className="text-sm text-ink-mute ml-auto">
                        {formatPrice(item.price * item.qty)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-line px-6 py-5 space-y-4">
            <div className="flex justify-between items-baseline">
              <span className="text-ink-soft text-sm">Total</span>
              <span className="font-display text-2xl font-semibold text-ink">
                {formatPrice(total)}
              </span>
            </div>
            <p className="text-xs text-ink-mute leading-relaxed">
              Checkout goes to WhatsApp — she'll confirm delivery and payment
              with you personally.
            </p>
            <button
              onClick={checkout}
              className="w-full py-3.5 rounded-lg bg-[#25D366] text-white font-medium text-sm flex items-center justify-center gap-2 hover:bg-[#1eb558] transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.519 5.255l-.999 3.648 3.969-1.002z"/></svg>
              Checkout via WhatsApp
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
