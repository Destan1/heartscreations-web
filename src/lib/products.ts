// ============================================================
// Heart Creations — Product Catalog
// Edit prices, names, descriptions here. No code skills needed.
// ============================================================

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number; // in ZAR
  badge?: string;
  image: string;
  description: string;
};

export const WHATSAPP_NUMBER = "27737603715"; // +27 73 760 3715

export const products: Product[] = [
  {
    id: "carved-cross",
    name: "Carved Wooden Cross",
    category: "Crosses",
    price: 285,
    badge: "Bestseller",
    image: "/images/cross.jpg",
    description:
      "Hand-carved from local wood with a small engraved scripture plaque. Each piece is unique — no two grain patterns alike.",
  },
  {
    id: "olive-branch-cross",
    name: "Olive Branch Cross",
    category: "Crosses",
    price: 320,
    image: "/images/cross-2.jpg",
    description:
      "Carved cross with a hand-painted olive branch motif. A symbol of peace, painted in natural earth tones.",
  },
  {
    id: "faith-tee",
    name: "Faith Classic Tee",
    category: "Clothing",
    price: 220,
    badge: "New",
    image: "/images/tee.jpg",
    description:
      "Soft cotton tee with a small, elegant cross embroidered on the chest. Unisex fit. Sizes XS to 3XL.",
  },
  {
    id: "scripture-hoodie",
    name: "Scripture Hoodie",
    category: "Clothing",
    price: 480,
    image: "/images/hoodie.jpg",
    description:
      "Heavyweight cotton hoodie with a discreet scripture reference on the sleeve. Cozy, warm, and quiet.",
  },
  {
    id: "painted-shoes",
    name: "Hand-Painted Canvas Shoes",
    category: "Shoes",
    price: 550,
    badge: "Made to Order",
    image: "/images/shoes.jpg",
    description:
      "White canvas sneakers hand-painted with a cross and dove design. Sealed for durability. Send your own idea — she'll paint it.",
  },
  {
    id: "cross-pendant",
    name: "Cross Pendant Necklace",
    category: "Jewellery",
    price: 180,
    image: "/images/necklace.jpg",
    description:
      "Delicate gold-tone cross pendant on a fine chain. Comes with a matching beaded bracelet.",
  },
  {
    id: "leather-bible-cover",
    name: "Leather Bible Cover",
    category: "Gifts",
    price: 340,
    image: "/images/bible-cover.jpg",
    description:
      "Hand-stitched leather cover with an embossed cross. Custom-fit to your Bible size.",
  },
  {
    id: "verse-plaque",
    name: "Engraved Verse Plaque",
    category: "Home Decor",
    price: 260,
    badge: "Customizable",
    image: "/images/plaque.jpg",
    description:
      "A wooden plaque with your favourite scripture engraved in elegant lettering. Choose your verse.",
  },
  {
    id: "gift-hamper",
    name: "Blessing Gift Hamper",
    category: "Gifts",
    price: 450,
    image: "/images/hamper.jpg",
    description:
      "A rustic crate with a small cross, candle, linen prayer cloth, and dried lavender. Ready to give.",
  },
  {
    id: "linen-tote",
    name: "Linen Tote Bag",
    category: "Clothing",
    price: 160,
    image: "/images/tote.jpg",
    description:
      "Natural linen tote with a small embroidered cross and olive branch. Sturdy, everyday carry.",
  },
];

export const categories = [
  "All",
  ...Array.from(new Set(products.map((p) => p.category))),
].sort();

export function formatPrice(amount: number): string {
  return "R" + amount.toLocaleString("en-ZA");
}
