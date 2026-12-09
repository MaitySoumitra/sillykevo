import { useState, useRef, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import child_magician from "@/assets/child_magician.png";
import balloon_artists from "@/assets/balloon-artists.png";
import magical from "@/assets/magical.jpg";
import halloween from "@/assets/halloween.jpeg";
import party from "@/assets/party.jpg";
import visual_storytellers from "@/assets/visual-storytellers.png";
import facepainters from "@/assets/facepainters.png";
import strolling_magic from "@/assets/strolling-magic.png";
import party_characters from "@/assets/party-characters.png";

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

function PortfolioHeader() {
  const size = "text-3xl leading-none tracking-wide sm:text-4xl lg:text-5xl";
  return (
    <div className="mb-8 text-left">
      <p className="mb-2 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[.25em] text-cyan">
        <Spark className="hero-twinkle h-3.5 w-3.5 text-cyan" /> MOMENTS IN ACTION
      </p>
      <h2 aria-label="Moments That Sparkle" className="font-normal uppercase" style={DISPLAY}>
        <span aria-hidden="true" className={`inline-flex flex-wrap items-baseline gap-x-3 sm:gap-x-4 ${size}`}>
          <span className="text-transparent" style={{ WebkitTextStroke: "2px rgba(255,255,255,.9)" }}>
            <Word text="MOMENTS" outline />
          </span>
          <span className="text-gold">
            <Word text="THAT" />
          </span>
          <span className="text-white">
            <Word text="SPARKLE" />
            <Spark className="hero-twinkle relative -top-[.42em] ml-2 inline-block h-[.34em] w-[.34em] align-baseline text-cyan sm:ml-3" />
          </span>
        </span>
      </h2>
    </div>
  );
}

/* ───────────── Balanced Safe-Corner Painted Mask ───────────── */

function PaintedMaskSvgDef() {
  return (
    <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden="true">
      <defs>
        <clipPath id="paintedEdgeMask" clipPathUnits="objectBoundingBox">
          <path
            d="
              M 0.025,0.025
              C 0.16,0.008 0.30,0.028 0.45,0.012
              C 0.60,0.004 0.75,0.024 0.88,0.010
              C 0.95,0.015 0.975,0.03 0.982,0.06
              C 0.995,0.18 0.978,0.32 0.992,0.48
              C 0.978,0.64 0.995,0.78 0.982,0.92
              C 0.975,0.965 0.95,0.982 0.89,0.988
              C 0.75,0.996 0.60,0.976 0.45,0.992
              C 0.30,0.976 0.16,0.994 0.04,0.982
              C 0.015,0.965 0.022,0.91 0.014,0.78
              C 0.028,0.62 0.008,0.46 0.022,0.30
              C 0.008,0.16 0.018,0.06 0.025,0.025 Z
            "
          />
        </clipPath>
      </defs>
    </svg>
  );
}

interface GalleryCard {
  id: string;
  serviceSlug: string;
  badge: string;
  title: string;
  subtitle: string;
  image: string;
  /** Tablet (md) + Desktop (lg) responsive bento positioning */
  layoutClass: string;
}

const GALLERY_ITEMS: GalleryCard[] = [
  // ─── BLOCK 1: Tablet Left 1 Tall Image | Tablet Right 2 Stacked Images ───
  {
    id: "magical-birthday-party",
    serviceSlug: "magicians",
    badge: "MAGIC SHOWS",
    title: "Magical Birthday Party",
    subtitle: "Explore Magic Shows ✨",
    image: child_magician,
    layoutClass:
      "md:col-span-6 md:row-span-2 md:h-full md:min-h-[430px] lg:col-span-6 lg:row-span-2 lg:min-h-[445px]",
  },
  {
    id: "balloon-decorations",
    serviceSlug: "balloon-artists",
    badge: "BALLOON ART",
    title: "Beautiful Balloon Decorations",
    subtitle: "Explore Balloon Art ✨",
    image: balloon_artists,
    layoutClass: "md:col-span-6 md:row-span-1 md:h-[208px] lg:col-span-3 lg:h-[215px]",
  },
  {
    id: "colorful-celebrations",
    serviceSlug: "clowns-and-caricature-artists",
    badge: "COMEDY & CLOWNS",
    title: "Colorful Celebrations",
    subtitle: "Explore Clowns & Comedy ✨",
    image: magical,
    layoutClass: "md:col-span-6 md:row-span-1 md:h-[208px] lg:col-span-3 lg:h-[215px]",
  },

  // ─── BLOCK 2 (OPPOSITE ON TABLET): Tablet Left 2 Stacked Images | Tablet Right 1 Tall Image ───
  {
    id: "special-moments",
    serviceSlug: "facepainters",
    badge: "FACE ARTISTRY",
    title: "Special Moments",
    subtitle: "Explore Facepainters ✨",
    image: facepainters,
    layoutClass:
      "md:col-span-6 md:col-start-1 md:row-start-3 md:h-[208px] lg:col-span-3 lg:col-start-auto lg:row-start-auto lg:h-[215px]",
  },
  {
    id: "kids-birthday-celebration",
    serviceSlug: "magicians",
    badge: "BIRTHDAY PARTIES",
    title: "Kids Birthday Celebration",
    subtitle: "Explore Kids Magic ✨",
    image: party,
    layoutClass:
      "md:col-span-6 md:col-start-1 md:row-start-4 md:h-[208px] lg:col-span-3 lg:col-start-auto lg:row-start-auto lg:h-[215px]",
  },
  {
    id: "wonderful-party-moments",
    serviceSlug: "party-characters",
    badge: "THEME EVENTS",
    title: "Wonderful Party Moments",
    subtitle: "Explore Party Characters ✨",
    image: halloween,
    layoutClass:
      "md:col-span-6 md:col-start-7 md:row-start-3 md:row-span-2 md:h-full md:min-h-[430px] lg:col-span-3 lg:col-start-auto lg:row-start-auto lg:row-span-1 lg:min-h-0 lg:h-[205px]",
  },

  // ─── BLOCK 3: Bottom Trio on Tablet / Remaining Row on Desktop ───
  {
    id: "magical-decorations",
    serviceSlug: "visual-storytellers",
    badge: "STORYTELLING",
    title: "Magical Decorations",
    subtitle: "Explore Visual Storytelling ✨",
    image: visual_storytellers,
    layoutClass: "md:col-span-4 md:h-[200px] lg:col-span-3 lg:h-[205px]",
  },
  {
    id: "unforgettable-celebrations",
    serviceSlug: "strolling-close-up-magic",
    badge: "CLOSE-UP MAGIC",
    title: "Unforgettable Celebrations",
    subtitle: "Explore Strolling Magic ✨",
    image: strolling_magic,
    layoutClass: "md:col-span-4 md:h-[200px] lg:col-span-3 lg:h-[205px]",
  },
  {
    id: "beautiful-celebrations",
    serviceSlug: "party-characters",
    badge: "SUPERHEROES",
    title: "Beautiful Celebrations",
    subtitle: "Explore Party Characters ✨",
    image: party_characters,
    layoutClass: "md:col-span-4 md:h-[200px] lg:col-span-3 lg:h-[205px]",
  },
];

/* ───────────── Unique Mobile Spotlight Stage + Interactive Filmstrip ───────────── */

function MobilePortfolioStage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const count = GALLERY_ITEMS.length;
  const activeItem = GALLERY_ITEMS[activeIdx];

  const goNext = () => setActiveIdx((prev) => (prev + 1) % count);
  const goPrev = () => setActiveIdx((prev) => (prev - 1 + count) % count);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(dx) > 36) {
      if (dx > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  return (
    <div className="md:hidden">
      {/* Main Painted Spotlight Stage Card (Swipeable + Direct Redirect to Service Details) */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative"
        style={{ filter: "drop-shadow(0 14px 26px rgba(0,0,0,0.65))" }}
      >
        <Link
          to={`/service/${activeItem.serviceSlug}`}
          className="group relative block h-[360px] w-full overflow-hidden bg-black"
          style={{
            clipPath: "url(#paintedEdgeMask)",
            WebkitClipPath: "url(#paintedEdgeMask)",
          }}
        >
          <img
            key={activeItem.id}
            src={activeItem.image}
            alt={activeItem.title}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-active:scale-105"
          />

          {/* Theatrical Vignette */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b071a]/95 via-[#0b071a]/25 to-black/25" />

          {/* Top Bar: Category Pill + Stage Counter */}
          <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-black/60 px-3 py-1 text-[10px] font-bold tracking-wider text-gold backdrop-blur-md">
              <Spark className="h-2.5 w-2.5 text-cyan" />
              {activeItem.badge}
            </span>
            <span className="rounded-full border border-white/15 bg-black/50 px-2.5 py-0.5 font-display text-xs tracking-widest text-white/85 backdrop-blur-md">
              0{activeIdx + 1} / 0{count}
            </span>
          </div>

          {/* Bottom Content + Redirect CTA */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-5">
            <div className="pr-3">
              <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                {activeItem.title}
              </h3>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-cyan">
                <span>{activeItem.subtitle}</span>
              </p>
            </div>

            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#fed700] text-[#100b24] shadow-[0_4px_14px_rgba(254,215,0,0.5)]">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </div>
          </div>
        </Link>
      </div>

      {/* Interactive Filmstrip Thumbnail Selector */}
      <div className="mt-4 flex items-center gap-2.5 overflow-x-auto pb-2 no-scrollbar">
        {GALLERY_ITEMS.map((item, idx) => {
          const isSelected = idx === activeIdx;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-label={`Preview ${item.title}`}
              className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 transition-all duration-300 ${
                isSelected
                  ? "scale-105 border-[#fed700] shadow-[0_0_14px_rgba(254,215,0,0.45)]"
                  : "border-white/15 opacity-55 hover:opacity-90"
              }`}
            >
              <img
                src={item.image}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover"
              />
              {isSelected && (
                <span className="absolute inset-0 ring-1 ring-inset ring-white/40" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ───────────── Main Component ───────────── */

export default function HomePortfolio() {
  return (
    <section className="relative overflow-hidden bg-[#100b24] py-12 text-white lg:py-14">
      <PaintedMaskSvgDef />

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background:
            "radial-gradient(ellipse at 10% 20%, rgba(112,224,248,.15), transparent 45%), radial-gradient(ellipse at 90% 80%, rgba(160,72,216,.2), transparent 45%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5">
        <PortfolioHeader />

        {/* Mobile (< md): Unique Spotlight Stage + Filmstrip Thumbnail Switcher */}
        <MobilePortfolioStage />

        {/* Tablet (md: Left-1/Right-2 then Opposite Left-2/Right-1) & Desktop (lg: 12-Col Bento) */}
        <div className="hidden gap-4 md:grid md:grid-cols-12">
          {GALLERY_ITEMS.map((item) => (
            <Link
              key={item.id}
              to={`/service/${item.serviceSlug}`}
              className={`group relative block cursor-pointer transition-transform duration-300 hover:-translate-y-1 ${item.layoutClass}`}
              style={{
                filter: "drop-shadow(0 10px 18px rgba(0,0,0,0.45))",
              }}
            >
              <div
                className="relative h-full w-full overflow-hidden bg-black"
                style={{
                  clipPath: "url(#paintedEdgeMask)",
                  WebkitClipPath: "url(#paintedEdgeMask)",
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />

                {/* Bottom Gradient */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                {/* Top Badge */}
                <div className="pointer-events-none absolute left-4 top-4 z-10">
                  <span className="inline-flex items-center rounded-full border border-white/20 bg-black/50 px-3 py-0.5 text-[10px] font-semibold tracking-wider text-gold backdrop-blur-sm">
                    {item.badge}
                  </span>
                </div>

                {/* Bottom Info & Redirect Arrow */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-5">
                  <div className="pr-3">
                    <h3 className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-white/80">
                      {item.subtitle}
                    </p>
                  </div>

                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#fed700] text-[#100b24] shadow-[0_4px_12px_rgba(254,215,0,0.45)] transition-transform duration-300 group-hover:scale-110">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4"
                    >
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}