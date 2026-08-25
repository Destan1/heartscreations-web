import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-cream mt-auto">
      <div className="container-x py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <span className="w-9 h-9 rounded-md bg-cream text-ink grid place-items-center text-lg font-display font-semibold">
                ✝
              </span>
              <span className="font-display text-lg font-semibold text-cream">
                Heart Creations
              </span>
            </Link>
            <p className="text-sm text-cream/60 max-w-xs leading-relaxed">
              Handmade Christian gifts, crosses, clothing and shoes. Every piece
              crafted by hand, blessed by heart, made to be given.
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href="https://www.facebook.com/profile.php?id=100070283348405"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg border border-cream/20 grid place-items-center text-cream/60 hover:text-cream hover:border-cream/40 transition-colors"
                aria-label="Facebook"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07c0 6 4.39 10.97 10.13 11.76v-8.31H7.08v-3.45h3.05V9.42c0-3.04 1.79-4.72 4.53-4.72 1.31 0 2.69.24 2.69.24v2.97H15.83c-1.49 0-1.96.93-1.96 1.89v2.27h3.33l-.53 3.45h-2.8v8.31C19.61 23.04 24 18.07 24 12.07z"/></svg>
              </a>
              <a
                href="https://wa.me/27737603715"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg border border-cream/20 grid place-items-center text-cream/60 hover:text-cream hover:border-cream/40 transition-colors"
                aria-label="WhatsApp"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.519 5.255l-.999 3.648 3.969-1.002z"/></svg>
              </a>
              <a
                href="mailto:rousellemarie@gmail.com"
                className="w-10 h-10 rounded-lg border border-cream/20 grid place-items-center text-cream/60 hover:text-cream hover:border-cream/40 transition-colors"
                aria-label="Email"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              </a>
            </div>
          </div>

          {/* Shop links */}
          <div>
            <h4 className="font-display text-sm font-semibold text-cream mb-4 tracking-wide">
              Shop
            </h4>
            <ul className="space-y-2.5">
              <li><Link href="/shop" className="text-sm text-cream/60 hover:text-cream">All Products</Link></li>
              <li><Link href="/shop?cat=Crosses" className="text-sm text-cream/60 hover:text-cream">Crosses</Link></li>
              <li><Link href="/shop?cat=Clothing" className="text-sm text-cream/60 hover:text-cream">Clothing</Link></li>
              <li><Link href="/shop?cat=Shoes" className="text-sm text-cream/60 hover:text-cream">Shoes</Link></li>
              <li><Link href="/shop?cat=Gifts" className="text-sm text-cream/60 hover:text-cream">Gifts & Decor</Link></li>
            </ul>
          </div>

          {/* Contact links */}
          <div>
            <h4 className="font-display text-sm font-semibold text-cream mb-4 tracking-wide">
              Get in Touch
            </h4>
            <ul className="space-y-2.5">
              <li><a href="https://wa.me/27737603715" target="_blank" rel="noopener noreferrer" className="text-sm text-cream/60 hover:text-cream">WhatsApp: 073 760 3715</a></li>
              <li><a href="mailto:rousellemarie@gmail.com" className="text-sm text-cream/60 hover:text-cream">rousellemarie@gmail.com</a></li>
              <li><Link href="/contact" className="text-sm text-cream/60 hover:text-cream">Custom Orders</Link></li>
              <li><Link href="/about" className="text-sm text-cream/60 hover:text-cream">Our Story</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-cream/10 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs text-cream/40">
            © {year} Heart Creations. Made with love in South Africa. 🇿🇦
          </p>
          <p className="text-xs text-cream/40">heartscreations.shop</p>
        </div>
      </div>
    </footer>
  );
}
