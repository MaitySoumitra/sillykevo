import type { CSSProperties } from "react";
import magicians from "@/assets/abut_img.png";
const DISPLAY = {
  fontFamily:
    "'Bebas Neue', 'Oswald', 'Anton', Impact, 'Arial Narrow Bold', sans-serif",
} satisfies CSSProperties;

const SPARK =
  "M0 -1 C .1 -.3 .3 -.1 1 0 C .3 .1 .1 .3 0 1 C -.1 .3 -.3 .1 -1 0 C -.3 -.1 -.1 -.3 0 -1 Z";

function Spark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-1 -1 2 2" className={className} aria-hidden="true">
      <path d={SPARK} fill="currentColor" />
    </svg>
  );
}

const GLYPH = "inline-block h-[.7em] w-auto overflow-visible align-baseline";
const OUTLINE = {
  fill: "none",
  stroke: "rgba(255,255,255,.9)",
  strokeWidth: 2,
  vectorEffect: "non-scaling-stroke",
} as const;

function GlyphI({ outline }: { outline: boolean }) {
  return (
    <svg viewBox="0 0 24 70" className={GLYPH} style={{ margin: "0 .03em" }} aria-hidden="true">
      <rect x="6" y="28" width="12" height="42" {...(outline ? OUTLINE : { fill: "currentColor" })} />
      <path d={SPARK} transform="translate(12 11) scale(10)" fill="#f8d000" />
    </svg>
  );
}

function GlyphO() {
  return (
    <svg viewBox="0 0 40 70" className={GLYPH} style={{ margin: "0 .03em" }} aria-hidden="true">
      <ellipse cx="20" cy="35" rx="16" ry="31" fill="#70e0f8" fillOpacity=".28" stroke="#f8d000" strokeWidth="7" />
      <path d="M11 25q2-9 9-12" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity=".9" />
      <path d={SPARK} transform="translate(21 40) scale(8)" fill="#fff" />
    </svg>
  );
}

function GlyphT({ outline = false }: { outline?: boolean }) {
  return (
    <svg viewBox="0 0 40 70" className={GLYPH} style={{ margin: "0 .04em" }} aria-hidden="true">
      <path d="M2 12 H38 V24 H26 V68 H14 V24 H2 Z" {...(outline ? OUTLINE : { fill: "currentColor" })} />
    </svg>
  );
}

function Word({ text, outline = false }: { text: string; outline?: boolean }) {
  return (
    <>
      {text.split("").map((c, i) => {
        if (c === "I") return <GlyphI key={i} outline={outline} />;
        if (c === "O") return <GlyphO key={i} />;
        if (c === "T") return <GlyphT key={i} outline={outline} />;
        return <span key={i}>{c}</span>;
      })}
    </>
  );
}

function SoftPaintMaskDef() {
  return (
    <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
      <defs>
        <clipPath id="bioSoftPaintMask" clipPathUnits="objectBoundingBox">
          <path
            d="
              M 0.04,0.04
              C 0.18,0.01 0.36,0.03 0.52,0.01
              C 0.68,0.00 0.84,0.02 0.96,0.03
              C 0.99,0.16 0.97,0.34 0.99,0.50
              C 0.97,0.68 0.99,0.84 0.96,0.96
              C 0.82,0.99 0.64,0.97 0.48,0.99
              C 0.32,1.00 0.16,0.98 0.04,0.96
              C 0.01,0.82 0.03,0.66 0.01,0.50
              C 0.03,0.32 0.00,0.18 0.04,0.04 Z
            "
          />
        </clipPath>
      </defs>
    </svg>
  );
}

export default function AboutBioSection() {
  const headlineSize = "text-3xl leading-none tracking-wide sm:text-4xl lg:text-5xl";

  return (
    <section className="relative overflow-hidden bg-[#100b24] py-16 text-white lg:py-20">
      <SoftPaintMaskDef />

      {/* Pure Subtle Radial Glow (No Background Image) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background:
            "radial-gradient(circle at 15% 20%, rgba(112,224,248,.18), transparent 45%), radial-gradient(circle at 85% 75%, rgba(160,72,216,.22), transparent 45%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5">
        {/* Left Aligned Section Heading */}
        <div className="mb-10 text-left">
          <p className="mb-2.5 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.25em] text-cyan sm:text-sm">
            <Spark className="hero-twinkle h-3 w-3 text-cyan" /> BIOGRAPHY
          </p>

          <h2 aria-label="Who We Are" className="font-normal uppercase" style={DISPLAY}>
            <span aria-hidden="true" className={`inline-flex flex-wrap items-baseline gap-x-3 sm:gap-x-4 ${headlineSize}`}>
              <span className="text-transparent" style={{ WebkitTextStroke: "1.8px rgba(255,255,255,.9)" }}>
                <Word text="WHO" outline />
              </span>
              <span className="text-[#fed700]">
                <Word text="WE" />
              </span>
              <span className="text-white">
                <Word text="ARE" />
                <Spark className="hero-twinkle relative -top-[.42em] ml-2 inline-block h-[.34em] w-[.34em] align-baseline text-cyan sm:ml-3" />
              </span>
            </span>
          </h2>
        </div>

        {/* 2-Column Exact Equal Height Layout */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          
          {/* Left: Painted Silhouette Photo (Height-matched with content) */}
          <div
            className="lg:col-span-5 flex"
            style={{ filter: "drop-shadow(0 14px 24px rgba(0,0,0,0.75))" }}
          >
            <div
              className="relative h-full min-h-[320px] w-full overflow-hidden bg-black"
              style={{
                clipPath: "url(#bioSoftPaintMask)",
                WebkitClipPath: "url(#bioSoftPaintMask)",
              }}
            >
              <img
                src={magicians}
                alt="Silly Kevo on stage"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
            </div>
          </div>

          {/* Right: Concise Content Matched to Image Height */}
          <div className="flex flex-col justify-between space-y-4 text-left lg:col-span-7">
            <div>
              <h3 className="inline-flex items-center gap-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                <span>The Magic of Silly Kevo</span>
                <Spark className="hero-twinkle h-3.5 w-3.5 text-[#fed700]" />
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#c3bdd8] sm:text-[15px]">
                <strong className="font-semibold text-white">Silly Kevo aka Kevin Emerson</strong> started out in the entertainment field at a young age. While in the 5th grade and only 10 years old, he witnessed a magician present an unforgettable show at his school assembly. Intrigued by the secrets and wonder, he took the magician&apos;s closing advice to heart: visit the library and look up Dewey Decimal number <strong>793.7</strong>.
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#c3bdd8] sm:text-[15px]">
                Little Kevo made an immediate beeline straight to the school library, checked out every book on magic, and began an artistic journey spanning more than three decades. Today, Kevin brings clean comedy, visual balloon spectacles, and close-up miracles to families, schools, and corporate audiences across the region.
              </p>
            </div>

            {/* Credential Tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-display text-[11px] uppercase tracking-wider text-cyan">
                IBM &amp; SAM Member
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-display text-[11px] uppercase tracking-wider text-[#fed700]">
                SYM Co-Leader
              </span>
              <span className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-[#fed700]">
                ★ Best Performer in Children&apos;s Magic
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}