import Link from "next/link";

export const metadata = {
  title: "Our Story",
  description:
    "The story behind Heart Creations — handmade Christian gifts crafted with love in South Africa.",
};

export default function AboutPage() {
  return (
    <>
      {/* Page header */}
      <section className="pt-28 md:pt-36 pb-10">
        <div className="container-x">
          <p className="text-xs font-medium text-clay tracking-widest uppercase mb-3">
            Our Story
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-ink mb-4">
            It started with one cross
          </h1>
          <p className="text-ink-soft text-lg max-w-xl leading-relaxed">
            Faith, offcuts of wood, and a kitchen table.
          </p>
        </div>
      </section>

      {/* Story split */}
      <section className="pb-16 md:pb-24">
        <div className="container-x grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="aspect-[4/5] rounded-lg overflow-hidden bg-sand border border-line order-2 lg:order-1">
            <img
              src="/images/artisan.jpg"
              alt="Crafting by hand"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="order-1 lg:order-2">
            <p className="text-xs font-medium text-clay tracking-widest uppercase mb-3">
              The beginning
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink mb-5">
              From a kitchen table to homes across the country
            </h2>
            <p className="text-ink-soft leading-relaxed mb-4">
              Heart Creations began simply — with a love for making things by
              hand and a desire to fill everyday life with reminders of God's
              grace. The first cross was carved from a piece of scrap wood,
              sanded smooth, and given away.
            </p>
            <p className="text-ink-soft leading-relaxed mb-4">
              Word spread. Friends asked for crosses of their own. Then t-shirts
              for church events. Then a pair of shoes someone wanted painted
              with her testimony.
            </p>
            <p className="text-ink-soft leading-relaxed mb-6">
              Today, Heart Creations is a small workshop of faith — where every
              order is made by hand, prayed over, and sent out with love.
            </p>
            <blockquote className="border-l-3 border-clay pl-5 py-2">
              <p className="font-display italic text-lg text-ink leading-relaxed">
                "If one piece can remind one person of God's love every single
                day, then it's worth every hour at the workbench."
              </p>
            </blockquote>
          </div>
        </div>
      </section>

      {/* How it's made — editorial steps */}
      <section className="py-16 md:py-24 bg-linen/50 border-y border-line">
        <div className="container-x">
          <div className="text-center mb-12">
            <p className="text-xs font-medium text-clay tracking-widest uppercase mb-3">
              The craft
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink">
              How every piece is made
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6">
            {[
              { num: "01", title: "Chosen", text: "Wood, fabric and leather are selected by hand — each piece for its grain, texture and character." },
              { num: "02", title: "Crafted", text: "Carved, painted, stitched or engraved. Slowly. Carefully. No production lines here." },
              { num: "03", title: "Prayed over", text: "Before anything leaves the workshop, it's prayed over — for the home and the person it's going to." },
              { num: "04", title: "Given", text: "Packaged carefully and sent out — most pieces are bought as gifts, and that's exactly the point." },
            ].map((step) => (
              <div key={step.num} className="text-center">
                <div className="font-display text-4xl font-light text-clay/30 mb-3">
                  {step.num}
                </div>
                <h3 className="font-display text-lg font-semibold text-ink mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-ink-soft leading-relaxed">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission split */}
      <section className="py-16 md:py-24">
        <div className="container-x grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <p className="text-xs font-medium text-clay tracking-widest uppercase mb-3">
              Why it matters
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-ink mb-5">
              Gifts that point somewhere
            </h2>
            <p className="text-ink-soft leading-relaxed mb-4">
              A cross on a wall. A verse on a plaque. A pair of shoes that starts
              a conversation. The things we live with and wear shape the way we
              see our days — so she makes things that point to grace.
            </p>
            <p className="text-ink-soft leading-relaxed mb-6">
              Every purchase also supports the work of Heart Creations NPC —
              food projects and support for the homeless in Pretoria. When you
              buy something beautiful, something good happens in the streets too.
            </p>
            <Link
              href="/shop"
              className="inline-block px-7 py-3.5 rounded-lg bg-ink text-cream font-medium text-sm hover:bg-clay transition-colors"
            >
              Browse the Collection
            </Link>
          </div>
          <div className="aspect-[4/5] rounded-lg overflow-hidden bg-sand border border-line">
            <img
              src="/images/plaque.jpg"
              alt="Engraved verse plaque"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Verse band */}
      <section className="py-20 md:py-28 bg-ink text-cream">
        <div className="container-x text-center">
          <p className="font-display italic text-2xl md:text-3xl text-cream leading-relaxed max-w-2xl mx-auto">
            "And whatever you do, whether in word or deed, do it all in the name
            of the Lord Jesus."
          </p>
          <p className="text-gold-soft text-sm tracking-widest uppercase mt-5">
            Colossians 3:17
          </p>
        </div>
      </section>
    </>
  );
}
