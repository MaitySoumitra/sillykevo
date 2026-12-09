import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router-dom";
import child_magician from "../../../../assets/child_magician.png";
import balloon_artists from "../../../../assets/balloon-artists.png";
import visual_storytellers from "../../../../assets/visual-storytellers.png";
import facepainters from "../../../../assets/facepainters.png";
import strolling_magic from "../../../../assets/strolling-magic.png";
import clowns from "../../../../assets/clowns.jpg";
import party_characters from "../../../../assets/party-characters.png";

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

/* ───────────── Subtle Paint Mask Defs ───────────── */

function SoftPaintMaskDefs() {
  return (
    <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
      <defs>
        {/* Subtle, gentle organic paint edge for photos */}
        <clipPath id="softPaintImageMask" clipPathUnits="objectBoundingBox">
          <path
            d="
              M 0.03,0.03
              C 0.18,0.01 0.36,0.03 0.52,0.01
              C 0.68,0.00 0.84,0.02 0.97,0.02
              C 0.99,0.16 0.97,0.34 0.99,0.50
              C 0.97,0.68 0.99,0.84 0.97,0.97
              C 0.82,0.99 0.64,0.97 0.48,0.99
              C 0.32,1.00 0.16,0.98 0.03,0.97
              C 0.01,0.82 0.03,0.66 0.01,0.50
              C 0.03,0.32 0.00,0.18 0.03,0.03 Z
            "
          />
        </clipPath>

        {/* Gentle brush-stroke contour for the button */}
        <clipPath id="softPaintBtnMask" clipPathUnits="objectBoundingBox">
          <path
            d="
              M 0.04,0.14
              C 0.18,0.04 0.38,0.08 0.54,0.03
              C 0.70,0.02 0.86,0.09 0.96,0.08
              C 0.99,0.22 0.97,0.44 0.99,0.58
              C 0.97,0.76 0.99,0.88 0.95,0.94
              C 0.82,0.97 0.66,0.93 0.50,0.96
              C 0.32,0.93 0.16,0.98 0.05,0.92
              C 0.01,0.82 0.03,0.62 0.01,0.50
              C 0.03,0.34 0.00,0.22 0.04,0.14 Z
            "
          />
        </clipPath>
      </defs>
    </svg>
  );
}

const ICONS = {
  hat: (
    <svg viewBox="0 0 40 40" fill="none" className="h-10 w-10">
      <path d="M10 24h20v6a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2v-6z" fill="#70e0f8" />
      <path d="M6 24h28v3H6z" fill="#fed700" />
      <path d="M15 15l-3-6 5 2 3-5 3 5 5-2-3 6z" fill="#f43f5e" />
    </svg>
  ),
  balloon: (
    <svg viewBox="0 0 40 40" fill="none" className="h-10 w-10">
      <circle cx="16" cy="18" r="9" fill="#f43f5e" />
      <circle cx="24" cy="18" r="9" fill="#06b6d4" />
      <path d="M20 27l2 8M20 27l-2 8" stroke="#fed700" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  masks: (
    <svg viewBox="0 0 40 40" fill="none" className="h-10 w-10">
      <path d="M14 12c-5 0-9 4-9 9s4 9 9 9 9-4 9-9-4-9-9-9z" fill="#a855f7" />
      <path d="M26 12c5 0 9 4 9 9s-4 9-9 9-9-4-9-9 4-9 9-9z" fill="#fbbf24" />
      <circle cx="11" cy="19" r="1.5" fill="#fff" />
      <circle cx="17" cy="19" r="1.5" fill="#fff" />
      <circle cx="23" cy="19" r="1.5" fill="#18181b" />
      <circle cx="29" cy="19" r="1.5" fill="#18181b" />
    </svg>
  ),
  wand: (
    <svg viewBox="0 0 40 40" fill="none" className="h-10 w-10">
      <path d="M10 30L28 12" stroke="#a855f7" strokeWidth="4" strokeLinecap="round" />
      <path d="M10 30l6-6" stroke="#fed700" strokeWidth="4" strokeLinecap="round" />
      <path d="M30 10l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4z" fill="#fed700" />
    </svg>
  ),
  story: (
    <svg viewBox="0 0 40 40" fill="none" className="h-10 w-10">
      <circle cx="20" cy="20" r="14" fill="#06b6d4" />
      <circle cx="20" cy="20" r="9" fill="#f59e0b" />
      <circle cx="20" cy="20" r="4.5" fill="#ec4899" />
    </svg>
  ),
  clown: (
    <svg viewBox="0 0 40 40" fill="none" className="h-10 w-10">
      <circle cx="20" cy="22" r="12" fill="#fff" stroke="#f43f5e" strokeWidth="2" />
      <circle cx="20" cy="22" r="3.5" fill="#f43f5e" />
      <circle cx="12" cy="16" r="3" fill="#a855f7" />
      <circle cx="28" cy="16" r="3" fill="#a855f7" />
      <path d="M15 27q5 4 10 0" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  character: (
    <svg viewBox="0 0 40 40" fill="none" className="h-10 w-10">
      <path d="M12 12l8-5 8 5-3 5H15l-3-5z" fill="#70e0f8" />
      <circle cx="20" cy="22" r="7" fill="#fed7aa" />
      <path d="M16 28h8v6h-8z" fill="#fed700" />
    </svg>
  ),
};

interface ServiceItem {
  slug: string;
  title: string;
  icon: ReactNode;
  text: string;
  image: string;
  imageAlt: string;
}

const ALL_SERVICES: ServiceItem[] = [
  {
    slug: "magicians",
    title: "We Offer Magicians",
    icon: ICONS.hat,
    image:
      child_magician,
    imageAlt: "Magician performing with children",
    text: "For Children's Birthday Parties you may want to book Kevo the Magic Klown who is perfect for children aged 3-7 yrs old. A high-energy show along with an animated Clown is sure to be a hit with the youngsters! We advise Silly Kevo the Magician for kids 8 years old and up. He brings nonsense and comic fun to the older kids while still injecting wonder and mystery in his Magic Shows. For the older kids tween, teens, and adults…",
  },
  {
    slug: "balloon-artists",
    title: "Balloon Artists",
    icon: ICONS.balloon,
    image:
      balloon_artists,
    imageAlt: "Balloon Artist creations",
    text: "We offer skilled Balloon Artists or Balloon Twisters as they are sometimes called. This can make any event 'pop' as they say! Kids and Adults alike love having their own balloon creation made right in front of them. We do pick our balloons fresh from the balloon garden daily! From animals such as Lions, and Tigers, and Bears, Oh My! to Flowers, Butterflies, and Balloon Headbands they are a must need for our enthusiastic crowds!",
  },
  {
    slug: "facepainters",
    title: "Facepainters",
    icon: ICONS.masks,
    image:
      facepainters,
    imageAlt: "Facepainter with painted smiling child",
    text: "We offer Facepainters to any event when you want to have something special. Using only hypo-allergenic industry standard water-based paints we offer a gentle, smooth and friendly face free product that will delight kids of all ages! From Spiderman, Butterflies, and Unicorns its evident they love it when their big smile crosses on their delighted faces! If you have a circus themed event, then you may want Kevo the Klown Facepainter which will add the aesthetic to the event. Dressed…",
  },
  {
    slug: "strolling-close-up-magic",
    title: "Strolling Close-Up Magic",
    icon: ICONS.wand,
    image:
      strolling_magic,
    imageAlt: "Magician close up strolling table show",
    text: "We offer Strolling Close-Up Magic for any event where guests are talking and hanging out such as cocktail parties and where they interact in a more casual manner of small groups. As the Walk-Around Magician goes from table to table as in Table-Side Magic or group to group, he performs for the guests mini-miracles up-close and sometimes in their own hands! The guests are left in wonder and awe and even outbursts of laughter and delight that will forge memories…",
  },
  {
    slug: "visual-storytellers",
    title: "Visual Storytellers",
    icon: ICONS.story,
    image:
      visual_storytellers,
    imageAlt: "Giant balloon visual storytelling shark",
    text: "We offer Visual Storytelling to many events such as Birthday Parties, Children's Parties, Libraries, Daycares, Schools, and Churches. We tell our stories through the medium of Large Balloons combining the visual of Magic effects that create a unique Balloon Magic Show! Kevo has developed this new concept by combining the arts of Balloon Creations along with his magic skills to create a Visual Storytelling concept that has all ages captivated with the highly visual balloons that are being presented. It's…",
  },
  {
    slug: "clowns-and-caricature-artists",
    title: "Clowns and Caricature Artists",
    icon: ICONS.clown,
    image: clowns,
    imageAlt: "Kevo the Klown on balloon motorcycle",
    text: "We offer Clowns for Children's Parties or any special event such as circus themed events at companies, picnics, libraries, schools, or daycares. Kevo the Klown has been performing and entertaining kids of all ages for over 25 years! His zany interactive Birthday Party Magic Shows are great for birthday parties where he makes the child the star! He can also offer Facepainting and Balloon Artistry which is a complete package that will definitely highlight that special event for years to…",
  },
  {
    slug: "party-characters",
    title: "Party Characters",
    icon: ICONS.character,
    image: party_characters,
    imageAlt: "Superhero character appearance",
    text: "We offer Party Characters for Children's Parties, Children's Birthday Parties or Special Event Appearances of one of our favorite Characters. Meet our Superhero Team! We offer Batman and Spiderman for our two most popular Superheroes. They can appear at your Children's party for picture taking moments! For additional fees they can perform their Superhero Magic Show, they can offer Superhero Themed Balloon Artistry, and Facepainting that will be a huge hit for the youngsters! Our other Characters we offer are…",
  },
];

export default function ServiceListSection() {
  const headlineSize = "text-3xl leading-none tracking-wide sm:text-4xl lg:text-5xl";

  return (
    <section className="relative overflow-hidden bg-[#100b24] py-20 text-white">
      <SoftPaintMaskDefs />

      {/* Atmospheric Background Ambience */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          background:
            "radial-gradient(circle at 10% 20%, rgba(112,224,248,.15), transparent 45%), radial-gradient(circle at 90% 80%, rgba(160,72,216,.2), transparent 45%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5">
        {/* Left Header */}
        <div className="mb-16 text-left">
          <p className="mb-3 inline-flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-[0.25em] text-cyan">
            <Spark className="hero-twinkle h-3.5 w-3.5 text-cyan" /> FULL ENTERTAINMENT ROSTER
          </p>

          <h2 aria-label="What We Offer" className="font-normal uppercase" style={DISPLAY}>
            <span aria-hidden="true" className={`inline-flex flex-wrap items-baseline gap-x-3 sm:gap-x-4 ${headlineSize}`}>
              <span className="text-transparent" style={{ WebkitTextStroke: "2px rgba(255,255,255,.9)" }}>
                <Word text="WHAT" outline />
              </span>
              <span className="text-[#fed700]">
                <Word text="WE" />
              </span>
              <span className="text-white">
                <Word text="OFFER" />
                <Spark className="hero-twinkle relative -top-[.42em] ml-2 inline-block h-[.34em] w-[.34em] align-baseline text-cyan sm:ml-3" />
              </span>
            </span>
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#c3bdd8] sm:text-lg">
            High-energy stage performances, visual balloons, master facepainting, and character appearances suited for any crowd.
          </p>
        </div>

        {/* Alternating Layout: Soft Painted Edge Image (No Box Cards) */}
        <div className="space-y-20 lg:space-y-28">
          {ALL_SERVICES.map((item, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={item.slug}
                className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16 ${
                  isReversed ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Photo with subtle organic paint edge */}
                <div
                  className={`lg:col-span-6 ${isReversed ? "lg:order-2" : "lg:order-1"}`}
                  style={{ filter: "drop-shadow(0 14px 26px rgba(0,0,0,0.65))" }}
                >
                  <div
                    className="relative h-[320px] w-full overflow-hidden bg-black sm:h-[400px]"
                    style={{
                      clipPath: "url(#softPaintImageMask)",
                      WebkitClipPath: "url(#softPaintImageMask)",
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  </div>
                </div>

                {/* Content Side: Pure Icon, Title with Sparkle, Body, Painted Button */}
                <div className={`text-left lg:col-span-6 ${isReversed ? "lg:order-1" : "lg:order-2"}`}>
                  
                  {/* Clean Icon with no border container */}
                  <div className="mb-4 inline-flex items-center">
                    {item.icon}
                  </div>

                  {/* Title directly followed by yellow sparkle */}
                  <h3 className="inline-flex items-center gap-2.5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                    <span>{item.title}</span>
                    <Spark className="hero-twinkle h-4 w-4 text-[#fed700]" />
                  </h3>

                  <p className="mt-5 text-sm font-normal leading-relaxed text-[#c3bdd8] sm:text-base">
                    {item.text}
                  </p>

                  {/* Actions: Subtle Painted Button + Link */}
                  <div className="mt-8 flex flex-wrap items-center gap-5">
                    <div
                      className="inline-block transition-transform duration-200 hover:scale-105 active:scale-95"
                      style={{ filter: "drop-shadow(0 4px 14px rgba(99,102,241,0.45))" }}
                    >
                      <Link
                        to={`/service/${item.slug}`}
                        className="inline-flex items-center justify-center bg-gradient-to-r from-[#6366f1] via-[#818cf8] to-[#4f46e5] px-8 py-3.5 font-display text-sm font-black uppercase tracking-wider text-white"
                        style={{
                          clipPath: "url(#softPaintBtnMask)",
                          WebkitClipPath: "url(#softPaintBtnMask)",
                        }}
                      >
                        READ MORE
                      </Link>
                    </div>

                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-cyan transition hover:text-[#fed700]"
                    >
                      <span>Book this service</span>
                      <span>→</span>
                    </Link>
                  </div>

                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}