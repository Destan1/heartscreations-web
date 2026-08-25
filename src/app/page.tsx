import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export default function HomePage() {
  const featured = products.slice(0, 4);

  return (
    <>
      {/* Hero — clean, warm, editorial */}
      <section className="relative pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden">
        <div className="container-x">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: text */}
            <div className="lg:col-span-6 animate-fade-up">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-linen border border-line mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-sage"></span>
                <span className="text-xs font-medium text-ink-soft tracking-wide">
                  Handcrafted in South Africa
                </span>
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.05] text-ink">
                Faith, made
                <br />
                <span className="italic font-light text-clay">by hand.</span>
              </h1>
              <p className="mt-6 text-lg text-ink-soft max-w-md leading-relaxed">
                Wooden crosses, clothing, hand-painted shoes and Christian gifts.
                Each piece is crafted slowly, prayed over, and made to be given.
              </p>
              <div className="flex flex-wrap gap-3 mt-8">
                <Link
                  href="/shop"
                  className="px-7 py-3.5 rounded-lg bg-ink text-cream font-medium text-sm hover:bg-clay transition-colors"
                >
                  Shop the Collection
                </Link>
                <Link
                  href="/about"
                  className="px-7 py-3.5 rounded-lg border border-ink/20 text-ink font-medium text-sm hover:bg-linen transition-colors"
                >
                  Our Story
                </Link>
              </div>
            </div>

            {/* Right: image collage */}
            <div className="lg:col-span-6 relative animate-fade-up delay-200">
              <div className="relative grid grid-cols-2 gap-3">
                <div className="space-y-3">
                  <div className="aspect-[3/4] rounded-lg overflow-hidden bg-sand border border-line">
                    <img
                      src="/images/cross.jpg"
                      alt="Handmade wooden cross"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-square rounded-lg overflow-hidden bg-sand border border-line">
                    <img
                      src="/images/necklace.jpg"
                      alt="Cross pendant necklace"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="space-y-3 pt-6">
                  <div className="aspect-square rounded-lg overflow-hidden bg-sand border border-line">
                    <img
                      src="/images/shoes.jpg"
                      alt="Hand-painted shoes"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-[3/4] rounded-lg overflow-hidden bg-sand border border-line">
                    <img
                      src="/images/tee.jpg"
                      alt="Faith classic tee"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
              {/* Floating verse tag */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 lg:translate-x-0 lg:left-auto lg:right-4 lg:-bottom-4 bg-cream border border-line rounded-lg px-5 py-3 shadow-md max-w-[260px]">
                <p className="font-display italic text-sm text-ink-soft text-center">
                  "Whatever you do, work at it with all your heart."
                </p>
                <p className="text-xs text-ink-mute mt-1 text-center">
                  Colossians 3:23
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-line bg-linen/50">
        <div className="container-x py-5">
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-sm text-ink-soft">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-clay"></span>
              Handmade with love
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-clay"></span>
              Custom orders welcome
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-clay"></span>
              Nationwide delivery in South Africa
            </span>
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-clay"></span>
              Every piece one of a kind
            </span>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 md:py-24">
        <div className="container-x">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10 gap-4">
            <div>
              <p className="text-xs font-medium text-clay tracking-widest uppercase mb-3">
                Browse by category
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink">
                Made by hand, given with heart
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-sm font-medium text-ink-soft hover:text-clay transition-colors shrink-0"
            >
              View all →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Crosses", img: "/images/cross.jpg", desc: "Carved & engraved" },
              { name: "Clothing", img: "/images/tee.jpg", desc: "Wear your faith" },
              { name: "Shoes", img: "/images/shoes.jpg", desc: "Hand-painted" },
              { name: "Gifts", img: "/images/hamper.jpg", desc: "Made to give" },
            ].map((cat) => (
              <Link
                key={cat.name}
                href={`/shop?cat=${cat.name}`}
                className="group relative aspect-[3/4] rounded-lg overflow-hidden bg-sand border border-line hover:border-stone transition-all duration-300"
              >
                <img
                  src={cat.img}
                  alt={cat.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="font-display text-lg font-semibold text-cream">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-cream/70 mt-0.5">{cat.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="py-16 md:py-24 bg-linen/50 border-y border-line">
        <div className="container-x">
          <div className="text-center mb-12">
            <p className="text-xs font-medium text-clay tracking-widest uppercase mb-3">
              Most loved
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink">
              Featured creations
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/shop"
              className="inline-block px-7 py-3.5 rounded-lg border border-ink/20 text-ink font-medium text-sm hover:bg-ink hover:text-cream transition-colors"
            >
              View Full Shop →
            </Link>
          </div>
        </div>
      </section>

      {/* Story split */}
      <section className="py-16 md:py-24">
        <div className="container-x grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="aspect-[4/5] rounded-lg overflow-hidden bg-sand border border-line">
            <img
              src="/images/artisan.jpg"
              alt="Crafting by hand"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-medium text-clay tracking-widest uppercase mb-3">
              Our story
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink mb-5">
              From her hands to your home
            </h2>
            <p className="text-ink-soft leading-relaxed mb-4">
              Heart Creations began at a kitchen table — with offcuts of wood, a
              sander, and a conviction that faith should live in the everyday
              things we touch, wear, and give.
            </p>
            <p className="text-ink-soft leading-relaxed mb-6">
              Every cross is carved by hand. Every pair of shoes is painted one
              brushstroke at a time. Nothing is mass-produced; everything is
              prayed over.
            </p>
            <Link
              href="/about"
              className="inline-block px-7 py-3.5 rounded-lg bg-ink text-cream font-medium text-sm hover:bg-clay transition-colors"
            >
              Read Our Story
            </Link>
          </div>
        </div>
      </section>

      {/* Values — three columns, no cards, editorial layout */}
      <section className="py-16 md:py-24 bg-linen/50 border-y border-line">
        <div className="container-x">
          <div className="text-center mb-12">
            <p className="text-xs font-medium text-clay tracking-widest uppercase mb-3">
              Why Heart Creations
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink">
              More than a shop
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {[
              {
                num: "01",
                title: "Truly handmade",
                text: "No two pieces are identical. Your gift is genuinely one of a kind — carved, painted, or stitched by hand.",
              },
              {
                num: "02",
                title: "Custom orders",
                text: "A verse, a name, a design close to your heart. She'll make it for you. Most pieces can be personalised.",
              },
              {
                num: "03",
                title: "Delivered nationwide",
                text: "Courier anywhere in South Africa, or collect locally. Every order is packaged carefully by hand.",
              },
            ].map((v) => (
              <div key={v.num} className="text-center">
                <div className="font-display text-4xl font-light text-clay/30 mb-3">
                  {v.num}
                </div>
                <h3 className="font-display text-xl font-semibold text-ink mb-2">
                  {v.title}
                </h3>
                <p className="text-sm text-ink-soft leading-relaxed max-w-xs mx-auto">
                  {v.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24">
        <div className="container-x">
          <div className="text-center mb-12">
            <p className="text-xs font-medium text-clay tracking-widest uppercase mb-3">
              Kind words
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink">
              What people say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              {
                quote:
                  "The cross I ordered was even more beautiful in person. You can feel the care in every detail.",
                who: "Gift customer",
              },
              {
                quote:
                  "My hand-painted shoes start conversations everywhere I go — and I get to share the story behind them.",
                who: "Custom shoes client",
              },
              {
                quote:
                  "Ordered a personalised verse plaque for my mom. She cried. Thank you for making it so special.",
                who: "Returning customer",
              },
            ].map((t, i) => (
              <div
                key={i}
                className="border border-line rounded-lg p-6 bg-cream hover:border-stone transition-colors"
              >
                <div className="text-gold text-lg mb-3 tracking-widest">★★★★★</div>
                <p className="font-display italic text-base text-ink leading-relaxed mb-4">
                  "{t.quote}"
                </p>
                <p className="text-xs font-medium text-clay tracking-wide uppercase">
                  {t.who}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-ink text-cream">
        <div className="container-x text-center">
          <p className="text-xs font-medium text-gold-soft tracking-widest uppercase mb-3">
            Made to order
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-cream mb-4">
            Have something close to your heart?
          </h2>
          <p className="text-cream/60 max-w-md mx-auto mb-8 leading-relaxed">
            Custom verses, colours and designs — most pieces can be personalised.
            Tell her your idea and she'll craft it by hand.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="px-7 py-3.5 rounded-lg bg-cream text-ink font-medium text-sm hover:bg-gold-soft transition-colors"
            >
              Request a Custom Order
            </Link>
            <a
              href="https://wa.me/27737603715"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-lg border border-cream/30 text-cream font-medium text-sm hover:bg-cream/10 transition-colors inline-flex items-center gap-2"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.519 5.255l-.999 3.648 3.969-1.002z"/></svg>
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
