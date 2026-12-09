import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import child_magician from "../../../../assets/child_magician.png";
import strolling_magic from "../../../../assets/strolling-magic.png";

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
  strokeWidth: 2.2,
  vectorEffect: "non-scaling-stroke",
} as const;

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
        if (c === "O") return <GlyphO key={i} />;
        if (c === "T") return <GlyphT key={i} outline={outline} />;
        return <span key={i}>{c}</span>;
      })}
    </>
  );
}

function PaintedDeckleMaskDef() {
  return (
    <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
      <defs>
        <clipPath id="serviceDeckleMask" clipPathUnits="objectBoundingBox">
          <path
            d="
            M 0.05,0.06
            L 0.08,0.04 L 0.14,0.06 L 0.22,0.03 L 0.35,0.05 L 0.48,0.02 L 0.62,0.04 L 0.74,0.02 L 0.85,0.05 L 0.92,0.03 L 0.95,0.08
            L 0.98,0.12 L 0.93,0.14 L 0.99,0.17 L 0.91,0.20 L 0.97,0.22 L 0.85,0.25 L 0.95,0.28 L 0.91,0.31 L 0.98,0.33 L 0.93,0.36
            L 0.96,0.44 L 0.94,0.52 L 0.97,0.60 L 0.93,0.68 L 0.97,0.73 L 0.88,0.75 L 0.98,0.78 L 0.90,0.80 L 1.00,0.83 L 0.89,0.85
            L 0.96,0.89 L 0.87,0.91 L 0.93,0.94 L 0.84,0.96 L 0.76,0.95 L 0.64,0.98 L 0.52,0.96 L 0.40,0.99 L 0.28,0.96 L 0.15,0.98
            L 0.08,0.94 L 0.04,0.91 L 0.07,0.86 L 0.02,0.82 L 0.09,0.79 L 0.03,0.75 L 0.08,0.71 L 0.02,0.65 L 0.06,0.55 L 0.02,0.45
            L 0.07,0.38 L 0.01,0.32 L 0.06,0.26 L 0.01,0.20 L 0.08,0.15 L 0.03,0.10 Z
          "
          />
        </clipPath>
      </defs>
    </svg>
  );
}

const SPOTLIGHTS = [
  {
    title: "CONTRARY TO POPULAR",
    date: "Sat, 14 Dec, 2026",
    desc: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.",
    image:
      child_magician,
    reverse: false,
  },
  {
    title: "CONTRARY TO POPULAR",
    date: "Sat, 30 Dec, 2026",
    desc: "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable.",
    image: strolling_magic,
    reverse: true,
  },
];

export default function ServiceSpotlightSection() {
  const headlineSize = "text-3xl leading-none tracking-wide sm:text-4xl lg:text-5xl";

  return (
    <section className="relative overflow-hidden bg-black py-20 text-white lg:py-28">
      <PaintedDeckleMaskDef />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          background:
            "radial-gradient(circle at 80% 20%, rgba(160,72,216,.28), transparent 50%), radial-gradient(circle at 20% 80%, rgba(112,224,248,.18), transparent 50%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5">
        <div className="mb-16 text-left">
          <p className="mb-3 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.25em] text-cyan">
            <Spark className="hero-twinkle h-3.5 w-3.5 text-cyan" /> SPECIAL SHOWCASES
          </p>

          <h2 aria-label="Grand Illusions" className="font-normal uppercase" style={DISPLAY}>
            <span aria-hidden="true" className={`inline-flex flex-wrap items-baseline gap-x-3 sm:gap-x-4 ${headlineSize}`}>
              <span className="text-transparent" style={{ WebkitTextStroke: "2px rgba(255,255,255,.9)" }}>
                <Word text="GRAND" outline />
              </span>
              <span className="text-[#fed700]">
                <Word text="STAGE" />
              </span>
              <span className="text-white">
                <Word text="MAGIC" />
                <Spark className="hero-twinkle relative -top-[.42em] ml-2 inline-block h-[.34em] w-[.34em] align-baseline text-cyan sm:ml-3" />
              </span>
            </span>
          </h2>
        </div>

        <div className="space-y-20 lg:space-y-28">
          {SPOTLIGHTS.map((s, idx) => (
            <div
              key={idx}
              className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16 ${
                s.reverse ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div
                className={`lg:col-span-6 ${s.reverse ? "lg:order-2" : "lg:order-1"}`}
                style={{ filter: "drop-shadow(0 16px 28px rgba(0,0,0,0.9))" }}
              >
                <div
                  className="relative h-[340px] w-full overflow-hidden bg-black sm:h-[420px]"
                  style={{
                    clipPath: "url(#serviceDeckleMask)",
                    WebkitClipPath: "url(#serviceDeckleMask)",
                  }}
                >
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                </div>
              </div>

              <div
                className={`text-left lg:col-span-6 ${s.reverse ? "lg:order-1" : "lg:order-2"}`}
              >
                <h3 className="inline-flex items-center gap-2.5 font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
                  <span>{s.title}</span>
                  <Spark className="hero-twinkle h-4 w-4 text-[#fed700]" />
                </h3>

                <div className="mt-3 flex items-center gap-2 text-sm font-semibold text-[#dc2626]">
                  <svg className="h-4 w-4 fill-currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>{s.date}</span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#c3bdd8] sm:text-[15px]">
                  {s.desc}
                </p>

                <div className="mt-8">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center border-2 border-white/60 bg-transparent px-8 py-3 font-display text-sm font-bold uppercase tracking-widest text-white transition-all duration-200 hover:border-[#fed700] hover:bg-[#fed700] hover:text-[#100b24]"
                  >
                    READ MORE
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}