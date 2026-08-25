"use client";

import { useState, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/lib/products";

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get("cat") || "All";
  const [activeCat, setActiveCat] = useState(
    categories.includes(initialCat) ? initialCat : "All"
  );

  const filtered = useMemo(() => {
    if (activeCat === "All") return products;
    return products.filter((p) => p.category === activeCat);
  }, [activeCat]);

  return (
    <>
      {/* Page header */}
      <section className="pt-28 md:pt-36 pb-10">
        <div className="container-x">
          <p className="text-xs font-medium text-clay tracking-widest uppercase mb-3">
            The Collection
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-ink mb-4">
            Shop Heart Creations
          </h1>
          <p className="text-ink-soft text-lg max-w-xl leading-relaxed">
            Every piece is handmade — when something is one of a kind, once it's
            gone, it's gone. Custom orders always welcome.
          </p>
        </div>
      </section>

      {/* Filter bar */}
      <section className="sticky top-16 md:top-20 z-30 bg-cream/95 backdrop-blur-md border-y border-line">
        <div className="container-x py-3">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide -mx-1 px-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeCat === cat
                    ? "bg-ink text-cream"
                    : "text-ink-soft hover:bg-linen border border-line"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Product grid */}
      <section className="py-10 md:py-16">
        <div className="container-x">
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-4xl mb-4">✨</p>
              <p className="text-ink-mute">
                Nothing in this category yet — check back soon!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Custom order CTA */}
      <section className="py-16 bg-linen/50 border-y border-line">
        <div className="container-x text-center">
          <h2 className="font-display text-2xl md:text-3xl font-semibold text-ink mb-3">
            Can't find what you're looking for?
          </h2>
          <p className="text-ink-soft max-w-md mx-auto mb-6">
            Custom verses, names, colours and designs — every piece can be
            personalised. Tell her your idea.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="/contact"
              className="px-7 py-3.5 rounded-lg bg-ink text-cream font-medium text-sm hover:bg-clay transition-colors"
            >
              Request a Custom Order
            </a>
            <a
              href="https://wa.me/27737603715"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-lg border border-ink/20 text-ink font-medium text-sm hover:bg-linen transition-colors inline-flex items-center gap-2"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.519 5.255l-.999 3.648 3.969-1.002z"/></svg>
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="pt-36 container-x"><p className="text-ink-mute">Loading shop...</p></div>}>
      <ShopContent />
    </Suspense>
  );
}
