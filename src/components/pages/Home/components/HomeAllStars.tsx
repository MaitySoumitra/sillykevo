import { useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import magicians from "@/assets/abut_img.png"
import facepainters from "../../../../assets/facepainters.png"
import clowns from "../../../../assets/clowns.jpg"

/* ───────────── Typography & Sparkle Glyphs ───────────── */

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

/* ───────────── Painted Edge Mask Definitions ───────────── */

function PaintedEdgeDefs() {
  return (
    <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
      <defs>
        {/* Organic torn & painted edge mask for image frames and details container */}
        <clipPath id="paintedStarMask" clipPathUnits="objectBoundingBox">
          <path
            d="
              M 0.04,0.04
              C 0.16,0.01 0.32,0.04 0.48,0.02
              C 0.64,0.00 0.80,0.03 0.94,0.02
              C 0.98,0.08 0.96,0.22 0.98,0.40
              C 0.96,0.58 0.99,0.76 0.96,0.92
              C 0.90,0.97 0.74,0.96 0.58,0.98
              C 0.42,1.00 0.26,0.96 0.10,0.98
              C 0.04,0.94 0.02,0.82 0.03,0.64
              C 0.01,0.46 0.04,0.28 0.02,0.14
              C 0.02,0.08 0.03,0.05 0.04,0.04 Z
            "
          />
        </clipPath>
      </defs>
    </svg>
  );
}

/* ───────────── Entertainer Showcase Data ───────────── */

interface StarProfile {
  id: string;
  name: string;
  role: string;
  badge: string;
  bio: string;
  image: string;
}

const ALL_STARS: StarProfile[] = [
  {
    id: "magician",
    name: "Kevo the Magician",
    role: "COMEDY MAGICIAN",
    badge: "Comedy Magician",
    bio: "For Company Parties Kevo the Magician can provide Magical Entertainment via his Stand-Up Magic Show lasting anywhere from 30-45 minutes. Combining Magic skills along with his feats of Mentalism he is sure to be a hit amongst the adult crowd. He can even tailor his shows to fit a theme the event would like to emphasize.",
    image:magicians,
  },
  {
    id: "facepainter",
    name: "Kevo the Facepainter",
    role: "FACEPAINTER",
    badge: "Facepainter",
    bio: "We offer Facepainters to any event when you want to have something special. Using only hypo-allergenic industry standard water-based paints we offer a gentle, smooth and friendly face paint product that will delight kids of all ages! From Spiderman, Butterflies, and Unicorns its evident they love it when their big smile lights up.",
    image:facepainters,
  },
  {
    id: "klown",
    name: "Kevo the Klown",
    role: "ALL STAR KLOWN",
    badge: "All Star Klown",
    bio: "Kevo the Klown has been performing and entertaining kids of all ages for over 25 years! His zany interactive Birthday Party Magic Shows are great for birthday parties where he makes the child the star! He can also offer Facepainting and Balloon Artistry which is a complete package that will definitely highlight that celebration.",
    image:clowns,
  },
];

/* ───────────── Main Painted Showcase Component ───────────── */

export default function HomeAllStars() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = ALL_STARS[activeIdx];
  const headlineSize = "text-3xl leading-none tracking-wide sm:text-4xl lg:text-5xl";

  return (
    <section className="relative overflow-hidden bg-[#0c081a] py-20 text-white lg:py-28">
      {/* SVG Clip Path Def */}
      <PaintedEdgeDefs />

      {/* Atmospheric Background Ambience */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background:
            "radial-gradient(ellipse at 85% 20%, rgba(160,72,216,.28), transparent 50%), radial-gradient(ellipse at 15% 80%, rgba(112,224,248,.18), transparent 50%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5">
        {/* Left-Aligned Headline with Cyan Sparkle */}
        <div className="mb-14 text-left">
          <p className="mb-3 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[.25em] text-cyan">
            <Spark className="hero-twinkle h-3.5 w-3.5 text-cyan" /> FEATURED PERFORMERS
          </p>

          <h2 aria-label="Our All Stars" className="font-normal uppercase" style={DISPLAY}>
            <span aria-hidden="true" className={`inline-flex flex-wrap items-baseline gap-x-3 sm:gap-x-4 ${headlineSize}`}>
              <span className="text-transparent" style={{ WebkitTextStroke: "2px rgba(255,255,255,.9)" }}>
                <Word text="OUR" outline />
              </span>
              <span className="text-[#fed700]">
                <Word text="ALL" />
              </span>
              <span className="text-white">
                <Word text="STARS" />
                <Spark className="hero-twinkle relative -top-[.42em] ml-2 inline-block h-[.34em] w-[.34em] align-baseline text-cyan sm:ml-3" />
              </span>
            </span>
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Meet the talented entertainers who bring laughter, magic, and unforgettable moments to every special occasion.
          </p>
        </div>

        {/* 2-Column Painted Showcase Layout */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          
          {/* Left: 3 Painted Image Frames */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-7">
            {/* Top Left Painted Frame */}
            <div
              onClick={() => setActiveIdx(0)}
              className={`group relative h-48 cursor-pointer transition-all duration-300 sm:h-60 ${
                activeIdx === 0
                  ? "scale-[1.03]"
                  : "opacity-60 hover:opacity-100"
              }`}
              style={{ filter: "drop-shadow(0 14px 22px rgba(0,0,0,0.65))" }}
            >
              <div
                className="relative h-full w-full overflow-hidden bg-black"
                style={{
                  clipPath: "url(#paintedStarMask)",
                  WebkitClipPath: "url(#paintedStarMask)",
                }}
              >
                <img
                  src={ALL_STARS[0].image}
                  alt={ALL_STARS[0].name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                <div className="pointer-events-none absolute bottom-4 left-5 flex items-center gap-1.5">
                  <Spark className="h-3 w-3 text-[#fed700]" />
                  <span className="font-display text-xs font-bold uppercase tracking-wider text-[#fed700]">
                    01 · Magician
                  </span>
                </div>
              </div>
            </div>

            {/* Top Right Painted Frame */}
            <div
              onClick={() => setActiveIdx(1)}
              className={`group relative h-48 cursor-pointer transition-all duration-300 sm:h-60 ${
                activeIdx === 1
                  ? "scale-[1.03]"
                  : "opacity-60 hover:opacity-100"
              }`}
              style={{ filter: "drop-shadow(0 14px 22px rgba(0,0,0,0.65))" }}
            >
              <div
                className="relative h-full w-full overflow-hidden bg-black"
                style={{
                  clipPath: "url(#paintedStarMask)",
                  WebkitClipPath: "url(#paintedStarMask)",
                }}
              >
                <img
                  src={ALL_STARS[1].image}
                  alt={ALL_STARS[1].name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                <div className="pointer-events-none absolute bottom-4 left-5 flex items-center gap-1.5">
                  <Spark className="h-3 w-3 text-[#fed700]" />
                  <span className="font-display text-xs font-bold uppercase tracking-wider text-[#fed700]">
                    02 · Facepainter
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Wide Painted Frame */}
            <div
              onClick={() => setActiveIdx(2)}
              className={`group relative col-span-2 h-52 cursor-pointer transition-all duration-300 sm:h-64 ${
                activeIdx === 2
                  ? "scale-[1.02]"
                  : "opacity-60 hover:opacity-100"
              }`}
              style={{ filter: "drop-shadow(0 14px 22px rgba(0,0,0,0.65))" }}
            >
              <div
                className="relative h-full w-full overflow-hidden bg-black"
                style={{
                  clipPath: "url(#paintedStarMask)",
                  WebkitClipPath: "url(#paintedStarMask)",
                }}
              >
                <img
                  src={ALL_STARS[2].image}
                  alt={ALL_STARS[2].name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                <div className="pointer-events-none absolute bottom-4 left-6 flex items-center gap-1.5">
                  <Spark className="h-3 w-3 text-[#fed700]" />
                  <span className="font-display text-xs font-bold uppercase tracking-wider text-[#fed700]">
                    03 · All Star Klown
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Painted Details Container (No Boxy Card) */}
          <div className="flex flex-col justify-center text-left lg:col-span-5">
            <div
              className="relative transition-all duration-500"
              style={{ filter: "drop-shadow(0 16px 28px rgba(0,0,0,0.65))" }}
            >
              {/* Painted Organic Body */}
              <div
                className="relative overflow-hidden bg-[#181033] p-8 sm:p-10"
                style={{
                  clipPath: "url(#paintedStarMask)",
                  WebkitClipPath: "url(#paintedStarMask)",
                }}
              >
                {/* Internal Glow Highlight */}
                <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-purple/20 blur-2xl" />

                {/* Badge */}
                <div className="mb-4 inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-[#fed700]">
                  <Spark className="h-3 w-3 text-[#fed700]" />
                  <span>★ {current.badge}</span>
                </div>

                {/* Title with Sparkle */}
                <h3 className="inline-flex items-center gap-2.5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  <span>{current.name}</span>
                  <Spark className="hero-twinkle h-4 w-4 text-[#fed700]" />
                </h3>

                {/* Accent Role */}
                <div className="mt-2.5 flex items-center gap-2">
                  <span className="h-[2px] w-6 bg-[#fed700]" />
                  <span className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#fed700]">
                    {current.role}
                  </span>
                </div>

                {/* Biography */}
                <p className="mt-5 text-sm font-normal leading-relaxed text-[#c3bdd8] sm:text-[15px]">
                  {current.bio}
                </p>

                {/* Action Links */}
                <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-white/10 pt-6">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-[#fed700] transition-colors hover:text-white"
                  >
                    <span>Book {current.name.split(" ")[0]}</span>
                    <span aria-hidden="true">→</span>
                  </Link>

                  <Link
                    to="/services"
                    className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-cyan transition hover:text-white"
                  >
                    <span>View Services</span>
                    <span>↗</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}