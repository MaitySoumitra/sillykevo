import { useState, useRef, type CSSProperties } from "react";
import { Link } from "react-router-dom";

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
  stroke: "rgba(255,255,255,.85)",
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
      <path
        d="M2 12 H38 V24 H26 V68 H14 V24 H2 Z"
        {...(outline ? OUTLINE : { fill: "currentColor" })}
      />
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

/* ───────────── Header: Left-Aligned Single Row "WHAT WE OFFER" ───────────── */

function ServicesHeadline() {
  const size = "text-3xl leading-none tracking-wide sm:text-4xl lg:text-5xl";
  return (
    <div className="mb-8 text-left sm:mb-14">
      <p className="mb-3 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[.25em] text-cyan">
        <Spark className="hero-twinkle h-3.5 w-3.5" /> Our Services
      </p>
      <h2 aria-label="What We Offer" className="font-normal uppercase" style={DISPLAY}>
        <span aria-hidden="true" className={`inline-flex flex-wrap items-baseline gap-x-3 sm:gap-x-4 ${size}`}>
          <span className="text-transparent" style={{ WebkitTextStroke: "2px rgba(255,255,255,.85)" }}>
            <Word text="WHAT" outline />
          </span>
          <span className="text-gold">
            <Word text="WE" />
          </span>
          <span className="text-white">
            <Word text="OFFER" />
            <Spark className="hero-twinkle relative -top-[.42em] ml-2 inline-block h-[.34em] w-[.34em] align-baseline text-cyan sm:ml-3" />
          </span>
        </span>
      </h2>
    </div>
  );
}

/* ───────────── Theme Configuration ───────────── */

type ServiceTheme = "gold" | "purple" | "cyan" | "orange";

interface HomeService {
  slug: string;
  title: string;
  text: string;
  theme: ServiceTheme;
  spanLg?: boolean;
  bgImage: string;
}

const THEMES: Record<
  ServiceTheme,
  {
    border: string;
    cardBg: string;
    solidStackBg: string;
    enquireColor: string;
    sparkleColor: string;
  }
> = {
  gold: {
    border: "border-[#f7c844]/45 hover:border-[#f7c844]/85",
    cardBg: "bg-[#211b33]/95 hover:bg-[#251e3b]",
    solidStackBg: "bg-[#1f1833] border-[#f7c844]/55 shadow-[0_-10px_24px_rgba(0,0,0,0.65)]",
    enquireColor: "text-[#f5c332] group-hover:text-[#fed964]",
    sparkleColor: "text-[#f5c332]",
  },
  purple: {
    border: "border-[#a855f7]/45 hover:border-[#a855f7]/85",
    cardBg: "bg-[#23173d]/95 hover:bg-[#2a1a4a]",
    solidStackBg: "bg-[#21153b] border-[#a855f7]/55 shadow-[0_-10px_24px_rgba(0,0,0,0.65)]",
    enquireColor: "text-[#af5af2] group-hover:text-[#d896ff]",
    sparkleColor: "text-[#af5af2]",
  },
  cyan: {
    border: "border-[#38bdf8]/45 hover:border-[#38bdf8]/85",
    cardBg: "bg-[#18233d]/95 hover:bg-[#1c2c4d]",
    solidStackBg: "bg-[#152038] border-[#38bdf8]/55 shadow-[0_-10px_24px_rgba(0,0,0,0.65)]",
    enquireColor: "text-[#5de2ff] group-hover:text-[#92edff]",
    sparkleColor: "text-[#5de2ff]",
  },
  orange: {
    border: "border-[#f97316]/45 hover:border-[#f97316]/85",
    cardBg: "bg-[#251b2f]/95 hover:bg-[#2e203b]",
    solidStackBg: "bg-[#24182e] border-[#f97316]/55 shadow-[0_-10px_24px_rgba(0,0,0,0.65)]",
    enquireColor: "text-[#f59e0b] group-hover:text-[#ffbe5b]",
    sparkleColor: "text-[#f59e0b]",
  },
};

/* ───────────── All 6 Services ───────────── */

export const HOME_SERVICES: HomeService[] = [
  {
    slug: "magicians",
    theme: "gold",
    spanLg: true,
    title: "We Offer Magicians",
    text: "For Children's Birthday Parties you may want to book Kevo the Magic Klown, who is perfect for children aged 3–7. A high-energy show along with an animated Clown is sure to be a hit with the youngsters! We…",
    bgImage: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "balloon-artists",
    theme: "purple",
    spanLg: false,
    title: "Balloon Artists",
    text: "We offer skilled Balloon Artists or Balloon Twisters, as they are sometimes called. This can make any event “pop”! Kids and adults alike love having their own balloon creation made right in front of them. We do…",
    bgImage: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "facepainters",
    theme: "cyan",
    spanLg: false,
    title: "Facepainters",
    text: "We offer Facepainters to any event when you want to have something special. Using only hypo-allergenic, water-based paints, we offer a gentle, smooth and friendly face-paint product that will delight kids of all ages! From Spiderman, Butterflies,…",
    bgImage: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "strolling-close-up-magic",
    theme: "orange",
    spanLg: true,
    title: "Strolling Close-Up Magic",
    text: "We offer Strolling Close-Up Magic for any event where guests are talking and hanging out, such as cocktail parties, and where they interact in a more casual manner in small groups. As the Walk-Around Magician goes from table to table…",
    bgImage: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "visual-storytellers",
    theme: "purple",
    spanLg: true,
    title: "Visual Storytellers",
    text: "We offer Visual Storytelling for events such as Birthday Parties, Libraries, Daycares, Schools and Churches. We tell our stories through the medium of large balloons, combining the visual of magic effects to create a unique Balloon Magic…",
    bgImage: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "clowns-and-caricature-artists",
    theme: "gold",
    spanLg: false,
    title: "Clowns and Caricature Artists",
    text: "We offer Clowns for Children's Parties or any special event such as circus-themed events at companies, picnics, libraries, schools or daycares. His zany, interactive shows delight kids of all ages…",
    bgImage: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
  },
];

/* ───────────── Mobile Full 6-Card Apple Wallet Cascade Deck ───────────── */

function MobileAppleCascadeDeck() {
  // Start with index 0 open at the top, and cards 1, 2, 3, 4, 5 stacked below it
  const [activeIdx, setActiveIdx] = useState(0);
  const touchStartY = useRef<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const count = HOME_SERVICES.length; // All 6 cards
  const STRIP_STEP = 54; // Height of each visible title strip
  const EXPANDED_HEIGHT = 225; // Height of the currently opened card

  const goNext = () => setActiveIdx((prev) => (prev + 1) % count);
  const goPrev = () => setActiveIdx((prev) => (prev - 1 + count) % count);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartY.current === null || touchStartX.current === null) return;
    const dy = touchStartY.current - e.changedTouches[0].clientY;
    const dx = touchStartX.current - e.changedTouches[0].clientX;

    if (Math.abs(dy) > 28 || Math.abs(dx) > 32) {
      if (Math.abs(dy) >= Math.abs(dx)) {
        if (dy > 0) goNext();
        else goPrev();
      } else {
        if (dx > 0) goNext();
        else goPrev();
      }
    }

    touchStartY.current = null;
    touchStartX.current = null;
  };

  // Every single one of the 6 cards gets a visible slot in the cascade:
  // Cards before activeIdx sit stacked above as title strips (54px apart)
  // activeIdx sits expanded in full (225px tall)
  // Cards after activeIdx cascade below as title strips (54px apart)
  const getCardY = (idx: number) => {
    if (idx <= activeIdx) {
      return idx * STRIP_STEP;
    }
    return activeIdx * STRIP_STEP + EXPANDED_HEIGHT + (idx - activeIdx - 1) * STRIP_STEP;
  };

  // Total container height holds all 5 collapsed title strips + 1 full expanded card
  const totalDeckHeight = (count - 1) * STRIP_STEP + EXPANDED_HEIGHT;

  return (
    <div className="md:hidden">
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{ height: `${totalDeckHeight}px` }}
        className="relative w-full overflow-hidden rounded-[26px] select-none"
      >
        {HOME_SERVICES.map((s, idx) => {
          const isExpanded = idx === activeIdx;
          const t = THEMES[s.theme];
          const translateY = getCardY(idx);

          return (
            <article
              key={s.slug}
              onClick={() => {
                if (!isExpanded) setActiveIdx(idx);
              }}
              style={{
                transform: `translate3d(0, ${translateY}px, 0)`,
                zIndex: 10 + idx,
              }}
              className={`group absolute inset-x-0 top-0 flex h-[225px] w-full flex-col justify-between overflow-hidden rounded-[24px] border-2 px-5 py-3.5 backdrop-blur-xl transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                t.solidStackBg
              } ${!isExpanded ? "cursor-pointer" : ""}`}
            >
              {/* Subtle card background image */}
              <div
                className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-15 mix-blend-luminosity transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url(${s.bgImage})` }}
                aria-hidden="true"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#100b24]/95 via-[#100b24]/60 to-transparent" />

              {/* Title Row (Always visible on all 6 stacked cards) */}
              <div className="relative z-10">
                <h3 className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white">
                  <Spark
                    className={`h-3.5 w-3.5 shrink-0 transition-transform duration-500 ${
                      isExpanded ? "scale-110 rotate-45" : ""
                    } ${t.sparkleColor}`}
                  />
                  <span>{s.title}</span>
                </h3>

                {/* Description smoothly reveals when this card is expanded */}
                <p
                  className={`mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#c3bdd8] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    isExpanded
                      ? "translate-y-0 opacity-100"
                      : "pointer-events-none translate-y-2 opacity-0"
                  }`}
                >
                  {s.text}
                </p>
              </div>

              {/* Bottom Enquire Link (Visible on expanded card) */}
              <div
                className={`relative z-10 pt-1 transition-all duration-400 ${
                  isExpanded
                    ? "translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-2 opacity-0"
                }`}
              >
                <Link
                  to={`/service/${s.slug}`}
                  onClick={(e) => e.stopPropagation()}
                  className={`inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider ${t.enquireColor}`}
                >
                  <span>Enquire</span>
                  <span aria-hidden="true" className="text-base leading-none">
                    →
                  </span>
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

/* ───────────── Main Section Component ───────────── */

export default function HomeServices() {
  return (
    <section className="relative overflow-hidden bg-[#100b24] py-16 text-white sm:py-20">
      {/* Background Ambience */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          background:
            "radial-gradient(circle at 10% 20%, rgba(112,224,248,.12), transparent 40%), radial-gradient(circle at 90% 80%, rgba(160,72,216,.15), transparent 45%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5">
        {/* Left-Aligned "WHAT WE OFFER" Single Row Header */}
        <ServicesHeadline />

        {/* Mobile View: All 6 Cards Cascading in Full-Width Apple Wallet Stack */}
        <MobileAppleCascadeDeck />

        {/* Desktop / Tablet View: Original 2-col / 3-col Staggered Bento Grid */}
        <div className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
          {HOME_SERVICES.map((s) => {
            const t = THEMES[s.theme];
            return (
              <article
                key={s.slug}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[28px] border-2 p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${t.border} ${t.cardBg} ${
                  s.spanLg ? "lg:col-span-2" : "lg:col-span-1"
                }`}
              >
                <div
                  className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-10 mix-blend-luminosity transition-all duration-500 group-hover:scale-105 group-hover:opacity-20"
                  style={{ backgroundImage: `url(${s.bgImage})` }}
                  aria-hidden="true"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#100b24]/90 via-transparent to-transparent" />

                <div className="relative z-10">
                  <h3 className="inline-flex items-center gap-2.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    <Spark
                      className={`h-4 w-4 shrink-0 transition-transform duration-300 group-hover:scale-125 ${t.sparkleColor}`}
                    />
                    <span>{s.title}</span>
                  </h3>

                  <p className="mt-4 max-w-xl text-[15px] font-normal leading-relaxed text-[#c3bdd8]">
                    {s.text}
                  </p>
                </div>

                <div className="relative z-10 mt-8 pt-2">
                  <Link
                    to={`/service/${s.slug}`}
                    className={`inline-flex items-center gap-2 font-display text-base font-semibold tracking-wide transition duration-200 hover:gap-3 ${t.enquireColor}`}
                  >
                    <span>Enquire</span>
                    <span aria-hidden="true" className="text-lg leading-none">
                      →
                    </span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}