import Link from "next/link";

import {
  ActiveTags,
  CategorySidebar,
  ResultsBar,
} from "@/components/category-filters";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

type ProductCard = {
  handle: string;
  label: string;
  name: string;
  price: string;
  cat: string;
  swatches: string[];
  tag?: { label: string; variant?: "accent" };
};

const RODS: ProductCard[] = [
  {
    handle: "saulrieta-spinings",
    label: "SAULRIETA · 9' 5wt",
    name: "Saulrieta Spinings",
    price: "€189",
    cat: "Fly rod · 9' · 5wt · Medium",
    swatches: ["#a06438", "#0c1a26", "#6a7b89"],
    tag: { label: "New", variant: "accent" },
  },
  {
    handle: "klusais-metamais",
    label: "KLUSAIS METAMAIS · 7'6\"",
    name: "Klusais Metamais",
    price: "€92",
    cat: "Spin · 7'6\" · 4-piece travel",
    swatches: ["#0c1a26", "#5a6f4a"],
  },
  {
    handle: "veja-stiegra",
    label: "VĒJA STIEGRA · 8'6\" 4wt",
    name: "Vēja Stiegra",
    price: "€164",
    cat: "Fly rod · 8'6\" · Slow",
    swatches: ["#a06438", "#e4dccb"],
  },
  {
    handle: "meza-bambuks",
    label: "MEŽA BAMBUKS · 7' 3wt",
    name: "Meža Bambuks",
    price: "€240",
    cat: "Split-cane · 7' · Slow",
    swatches: ["#a06438", "#c08949"],
    tag: { label: "Last batch" },
  },
  {
    handle: "lica-spinings",
    label: "LĪČA SPININGS · 9' 6wt",
    name: "Līča Spinings",
    price: "€175",
    cat: "Fly rod · 9' · Medium-fast",
    swatches: ["#5a6f4a", "#0c1a26"],
  },
  {
    handle: "vienigais",
    label: "VIENĪGAIS · MTO",
    name: "Vienīgais",
    price: "from €420",
    cat: "Custom build · 6 wks · Tonkin",
    swatches: ["#a06438", "#0c1a26", "#5a6f4a", "#6a7b89"],
    tag: { label: "Custom", variant: "accent" },
  },
  {
    handle: "virsudens",
    label: "VIRSŪDENS · 8' 4wt",
    name: "Virsūdens",
    price: "€155",
    cat: "Fly rod · 8' · Medium",
    swatches: ["#5a6f4a", "#a06438", "#e4dccb"],
  },
  {
    handle: "purvs-glass",
    label: "PURVS GLASS · 8'6\" 5wt",
    name: "Purvs Glass",
    price: "€132",
    cat: "Fiberglass · 8'6\" · Slow",
    swatches: ["#5a6f4a", "#a06438"],
  },
  {
    handle: "dzilbene",
    label: "DZILBENE · 9'6\" 7wt",
    name: "Dzilbene",
    price: "€198",
    cat: "Fly rod · 9'6\" · Pike & sea",
    swatches: ["#0c1a26", "#6a7b89"],
  },
];

export default function CategoryPage() {
  return (
    <>
      <Header solid />
      <main className="shop" data-screen-label="Category — Rods">
        <div className="crumb">
          <Link href="/">Dabasberns</Link>
          <span className="sep">/</span>
          <Link href="#">Shop</Link>
          <span className="sep">/</span>
          <span className="now">Rods</span>
        </div>

        <header className="shop-head">
          <div>
            <span className="eyebrow">Cat. 01 · 14 in stock</span>
            <h1>Rods</h1>
          </div>
          <p className="lede">
            Split-cane, fiberglass and graphite — each one wrapped, tuned and
            cast on the lake before it leaves the bench. Sized for cold-water
            trout, perch and the occasional pike.
          </p>
        </header>

        <div className="cat-layout">
          <CategorySidebar />

          <section className="results">
            <ResultsBar />
            <ActiveTags />

            <div className="pgrid">
              {RODS.map((p) => (
                <Link
                  key={p.handle}
                  className="product"
                  href={`/products/${p.handle}`}
                >
                  <div className="frame">
                    <div className="ph" />
                    {p.tag && (
                      <span
                        className={
                          p.tag.variant === "accent" ? "tag accent" : "tag"
                        }
                      >
                        {p.tag.label}
                      </span>
                    )}
                    <span className="ph-label">{p.label}</span>
                  </div>
                  <div className="meta">
                    <span className="name">{p.name}</span>
                    <span className="price">{p.price}</span>
                  </div>
                  <span className="cat">{p.cat}</span>
                  <div className="swatches">
                    {p.swatches.map((c, i) => (
                      <span key={i} className="d" style={{ background: c }} />
                    ))}
                  </div>
                </Link>
              ))}
            </div>

            <nav className="pager" aria-label="Pagination">
              <button
                type="button"
                className="nav-btn"
                disabled
                aria-label="Previous"
              >
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path d="M10 3L5 8l5 5" />
                </svg>
              </button>
              <Link className="now" href="#">
                01
              </Link>
              <Link href="#">02</Link>
              <Link className="nav-btn" href="#" aria-label="Next">
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path d="M6 3l5 5-5 5" />
                </svg>
              </Link>
            </nav>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
