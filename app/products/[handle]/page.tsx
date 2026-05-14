import Link from "next/link";

import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import {
  ProductDetail,
  type ProductDetailProps,
} from "@/components/product-detail";

const PRODUCT: ProductDetailProps = {
  eyebrow: "No. 04 — new batch · cast Apr ’26",
  title: { line1: "Saulrieta", line2: "Spinings" },
  sku: "SKU · SAU-04 · 9' · 5wt · 4-piece",
  price: 189,
  priceLabel: "€189",
  shipNote: "In stock · ships Tue Apr 28",
  lede: (
    <>
      A nine-foot, five-weight made for the long, slow evenings on a Kurzeme
      lake. Medium action, soft tip, enough backbone for a quiet wind off the
      trees. <em>Wrapped, cast and signed by hand.</em>
    </>
  ),
  options: {
    length: {
      current: "9' · 5wt",
      values: [
        { label: "8' · 4wt" },
        { label: "8'6\" · 4wt" },
        { label: "9' · 5wt" },
        { label: "9' · 6wt" },
        { label: "9'6\" · 7wt", dim: true },
      ],
    },
    wrap: {
      current: "cedar",
      values: [
        { value: "cedar", name: "Cedar", color: "#a06438" },
        { value: "ink", name: "Ink", color: "#0c1a26" },
        { value: "slate", name: "Slate", color: "#6a7b89" },
        { value: "moss", name: "Moss", color: "#5a6f4a" },
        { value: "bone", name: "Bone", color: "#e4dccb" },
      ],
    },
    seat: {
      current: "Walnut",
      values: [
        { label: "Walnut" },
        { label: "Birch" },
        { label: "Cork" },
        { label: "Nickel silver +€24" },
      ],
    },
  },
  benchNote:
    "This is the last of four 5-weights in the spring batch. We cast each one off the dock before it ships — you'll find a small initial mark under the cork. Engraving available at checkout.",
  galleryLabel: "SAULRIETA SPININGS",
  galleryCorner: "No. 04 / 12 — ’25 batch",
  thumbs: [
    { key: "full", label: "Full" },
    { key: "grip", label: "Grip" },
    { key: "wrap", label: "Wrap" },
    { key: "bench", label: "Bench" },
  ],
};

const SPECS = [
  { k: "Length", v: "9'", small: "2.74 m" },
  { k: "Line weight", v: "5wt", small: "WF or DT" },
  { k: "Pieces", v: "4", small: "Travel tube · 76 cm" },
  { k: "Action", v: "Medium", small: "Soft tip · 60/40 flex" },
  { k: "Blank", v: "Graphite", small: "IM8 · matte tonkin wrap" },
  { k: "Reel seat", v: "Walnut", small: "Uplocking · brass band" },
  { k: "Grip", v: "Cork", small: "Portuguese · half-wells" },
  { k: "Weight", v: "89 g", small: "Strung & balanced" },
];

const PAIRS = [
  {
    label: "EZERA · SPOLE 04",
    name: "Ezera Spole",
    price: "€145",
    cat: "Reel · 4/5wt · Machined alu",
    href: "/products/ezera-spole",
  },
  {
    label: "VAKARA AUKLA · WF5F",
    name: "Vakara Aukla",
    price: "€28",
    cat: "Fly line · WF5F · 30m",
    href: "/products/vakara-aukla",
  },
  {
    label: "LAPSENES MUŠIŅA · #14",
    name: "Lapsenes Mušiņa",
    price: "€4.50",
    cat: "Dry fly · Tied to order",
    href: "/products/lapsenes-musina",
  },
  {
    label: "ROZA HOOK CASE",
    name: "Roza Box",
    price: "€34",
    cat: "Tackle · Linden wood",
    href: "/products/roza-box",
  },
];

export default function ProductPage() {
  return (
    <>
      <Header solid />
      <main className="shop" data-screen-label="Product — Saulrieta Spinings">
        <div className="crumb">
          <Link href="/">Dabasberns</Link>
          <span className="sep">/</span>
          <Link href="/products">Rods</Link>
          <span className="sep">/</span>
          <span className="now">Saulrieta Spinings · 9' 5wt</span>
        </div>

        <div className="pdp">
          <ProductDetail {...PRODUCT} />

          <section className="specs-section">
            <div className="specs-head">
              <h3>The bench card</h3>
              <p>
                Every rod that leaves the workshop ships with a hand-written
                bench card — the same numbers we pencil in while we tune the
                blank. These are the ones we've kept on this rod.
              </p>
            </div>
            <div className="specs">
              {SPECS.map((s) => (
                <div key={s.k}>
                  <div className="k">{s.k}</div>
                  <div className="v">
                    {s.v}
                    <small>{s.small}</small>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="pairs">
            <h3>Pairs nicely with</h3>
            <div className="row">
              {PAIRS.map((p) => (
                <Link key={p.label} className="product" href={p.href}>
                  <div className="frame">
                    <div className="ph" />
                    <span className="ph-label">{p.label}</span>
                  </div>
                  <div className="meta">
                    <span className="name">{p.name}</span>
                    <span className="price">{p.price}</span>
                  </div>
                  <span className="cat">{p.cat}</span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
