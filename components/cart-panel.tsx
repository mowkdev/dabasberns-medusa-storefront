"use client";

import Link from "next/link";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { cn } from "@/lib/utils";

type CartUiContextValue = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
};

const CartUiContext = createContext<CartUiContextValue | null>(null);

export function CartUiProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const value = useMemo(() => ({ isOpen, open, close }), [isOpen, open, close]);

  return (
    <CartUiContext.Provider value={value}>
      {children}
      <CartPanel />
    </CartUiContext.Provider>
  );
}

export function useCartUi(): CartUiContextValue {
  const ctx = useContext(CartUiContext);
  if (!ctx) {
    throw new Error("useCartUi must be used inside <CartUiProvider>");
  }
  return ctx;
}

const CART_ITEMS = [
  {
    sku: "SAU·04",
    handle: "saulrieta-spinings",
    name: "Saulrieta Spinings",
    price: "€189",
    meta: "9' · 5wt · Cedar · Walnut seat",
    qty: 1,
  },
  {
    sku: "VAK·5F",
    handle: "vakara-aukla",
    name: "Vakara Aukla",
    price: "€28",
    meta: "Fly line · WF5F · 30m",
    qty: 1,
  },
];

function CartPanel() {
  const { isOpen, close } = useCartUi();

  return (
    <>
      <div
        className={cn("cart-overlay", isOpen && "open")}
        onClick={close}
        aria-hidden
      />
      <aside
        className={cn("cart-panel", isOpen && "open")}
        aria-hidden={!isOpen}
        aria-label="Cart"
      >
        <div className="cart-head">
          <h2>
            Your bench{" "}
            <span className="cnt">
              {CART_ITEMS.length} {CART_ITEMS.length === 1 ? "item" : "items"}
            </span>
          </h2>
          <button
            className="close"
            type="button"
            onClick={close}
            aria-label="Close cart"
          >
            ×
          </button>
        </div>

        <div className="cart-items">
          {CART_ITEMS.map((item) => (
            <div key={item.sku} className="cart-item">
              <Link
                href={`/products/${item.handle}`}
                onClick={close}
                className="thumb"
                aria-label={item.name}
              >
                <div className="ph" />
                <span className="lbl">{item.sku}</span>
              </Link>
              <div className="info">
                <div className="row">
                  <Link
                    href={`/products/${item.handle}`}
                    onClick={close}
                    className="name"
                    style={{
                      textDecoration: "none",
                      color: "inherit",
                    }}
                  >
                    {item.name}
                  </Link>
                  <span className="price">{item.price}</span>
                </div>
                <div className="meta">{item.meta}</div>
                <div className="row">
                  <div className="qty-mini">
                    <button type="button" aria-label="Decrease">
                      −
                    </button>
                    <span className="v">{item.qty}</span>
                    <button type="button" aria-label="Increase">
                      +
                    </button>
                  </div>
                  <button className="rm" type="button">
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-totals">
          <div className="row">
            <span className="k">Shipping</span>
            <span className="v">Calculated next</span>
          </div>
          <div className="row subtotal">
            <span className="k">Subtotal</span>
            <span className="v">€217</span>
          </div>
          <p className="ship-note">
            Ships Tuesday May 19 from Kuldīga, Latvia. Tracked, signed for.
          </p>
          <button className="checkout" type="button">
            <span>Go to checkout</span>
            <span>→</span>
          </button>
          <a className="cont" href="#" onClick={(e) => { e.preventDefault(); close(); }}>
            Continue browsing
          </a>
        </div>
      </aside>
    </>
  );
}
