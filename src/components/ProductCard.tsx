"use client";

import { useState } from "react";
import { Product, formatPrice } from "@/lib/products";
import { useCart } from "@/lib/cart";

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    add(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article className="group flex flex-col bg-cream rounded-lg overflow-hidden border border-line hover:border-stone transition-all duration-300 hover:shadow-lg">
      {/* Image */}
      <div className="relative aspect-square bg-sand overflow-hidden img-hover">
        {product.badge && (
          <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full bg-cream/90 backdrop-blur-sm text-xs font-medium text-ink border border-line">
            {product.badge}
          </span>
        )}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Body */}
      <div className="flex flex-col p-5 flex-1">
        <span className="text-xs font-medium text-clay tracking-wide uppercase">
          {product.category}
        </span>
        <h3 className="font-display text-lg font-semibold text-ink mt-1.5 leading-tight">
          {product.name}
        </h3>
        <p className="text-sm text-ink-mute mt-2 leading-relaxed flex-1">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-line">
          <span className="font-display text-xl font-semibold text-ink">
            {formatPrice(product.price)}
          </span>
          <button
            onClick={handleAdd}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
              added
                ? "bg-sage text-white"
                : "bg-ink text-cream hover:bg-clay"
            }`}
          >
            {added ? "Added ✓" : "Add to Cart"}
          </button>
        </div>
      </div>
    </article>
  );
}
