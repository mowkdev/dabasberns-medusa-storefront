"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

type LengthOption = { label: string; dim?: boolean };
type SwatchOption = { value: string; name: string; color: string };
type SeatOption = { label: string; dim?: boolean };
type ThumbView = { key: string; label: string };

export type ProductDetailProps = {
  eyebrow: string;
  title: { line1: string; line2?: string };
  sku: string;
  price: number;
  priceLabel: string;
  shipNote: string;
  lede: React.ReactNode;
  options: {
    length: { current: string; values: LengthOption[] };
    wrap: { current: string; values: SwatchOption[] };
    seat: { current: string; values: SeatOption[] };
  };
  benchNote: string;
  galleryLabel: string;
  galleryCorner: string;
  thumbs: ThumbView[];
};

export function ProductDetail(props: ProductDetailProps) {
  const {
    eyebrow,
    title,
    sku,
    price,
    priceLabel,
    shipNote,
    lede,
    options,
    benchNote,
    galleryLabel,
    galleryCorner,
    thumbs,
  } = props;

  const [activeThumb, setActiveThumb] = useState(thumbs[0]?.key ?? "");
  const [length, setLength] = useState(options.length.current);
  const [wrap, setWrap] = useState(options.wrap.current);
  const [seat, setSeat] = useState(options.seat.current);
  const [qty, setQty] = useState(1);

  const activeThumbObj = thumbs.find((t) => t.key === activeThumb) ?? thumbs[0];
  const wrapName =
    options.wrap.values.find((v) => v.value === wrap)?.name ?? wrap;

  const heroLabel = `${galleryLabel} · ${(activeThumbObj?.label ?? "FULL").toUpperCase()} VIEW`;

  return (
    <div className="pdp-main">
      {/* GALLERY */}
      <div className="gallery">
        <div className="hero-img">
          <div className="ph" />
          <span className="corner">{galleryCorner}</span>
          <span className="ph-label">{heroLabel}</span>
        </div>
        <div className="thumbs">
          {thumbs.map((t) => (
            <button
              key={t.key}
              type="button"
              className={cn("thumb", activeThumb === t.key && "on")}
              aria-label={t.label}
              onClick={() => setActiveThumb(t.key)}
            >
              <span className="ph" />
              <span className="lbl">{t.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* DETAIL */}
      <div className="detail">
        <span className="eyebrow">{eyebrow}</span>
        <h1>
          {title.line1}
          {title.line2 && (
            <>
              <br />
              {title.line2}
            </>
          )}
        </h1>
        <span className="sku">{sku}</span>

        <div className="price-row">
          <span className="price">{priceLabel}</span>
          <span className="ship">
            <span className="dot" />
            {shipNote}
          </span>
        </div>

        <p className="lede">{lede}</p>

        {/* LENGTH × WEIGHT */}
        <div className="opt">
          <div className="head">
            <span className="lbl">Length × Weight</span>
            <span className="val">{length}</span>
          </div>
          <div className="opt-row">
            {options.length.values.map((v) => (
              <button
                key={v.label}
                type="button"
                className={cn(
                  "pick",
                  length === v.label && "on",
                  v.dim && "dim"
                )}
                onClick={() => !v.dim && setLength(v.label)}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        {/* WRAP COLOUR */}
        <div className="opt">
          <div className="head">
            <span className="lbl">Wrap colour</span>
            <span className="val">{wrapName}</span>
          </div>
          <div className="opt-row swatches">
            {options.wrap.values.map((v) => (
              <button
                key={v.value}
                type="button"
                className={cn("csw", wrap === v.value && "on")}
                data-val={v.value}
                onClick={() => setWrap(v.value)}
              >
                <span className="dot" style={{ background: v.color }} />
                <span className="name">{v.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* REEL SEAT */}
        <div className="opt">
          <div className="head">
            <span className="lbl">Reel seat</span>
            <span className="val">{seat}</span>
          </div>
          <div className="opt-row">
            {options.seat.values.map((v) => (
              <button
                key={v.label}
                type="button"
                className={cn(
                  "pick",
                  seat === v.label && "on",
                  v.dim && "dim"
                )}
                onClick={() => !v.dim && setSeat(v.label)}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        {/* BUY */}
        <div className="buy">
          <div className="qty">
            <button
              type="button"
              aria-label="Decrease"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
            >
              −
            </button>
            <span className="val">{qty}</span>
            <button
              type="button"
              aria-label="Increase"
              onClick={() => setQty((q) => Math.min(9, q + 1))}
            >
              +
            </button>
          </div>
          <button className="add" type="button">
            <span>Add to bench</span>
            <span className="price-mini">€{price * qty}</span>
          </button>
        </div>

        <div className="bench-note">
          <span className="mark">From the bench</span>
          <div>{benchNote}</div>
        </div>
      </div>
    </div>
  );
}
