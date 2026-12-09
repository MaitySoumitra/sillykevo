import type { CSSProperties } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import PageBanner from "@/components/common/PageBanner";
import Icon from "@/components/common/Icon";
import child_magician from "../../../../assets/child_magician.png";
import balloon_artists from "../../../../assets/balloon-artists.png";
import visual_storytellers from "../../../../assets/visual-storytellers.png";
import facepainters from "../../../../assets/facepainters.png";
import strolling_magic from "../../../../assets/strolling-magic.png";
import clowns from "../../../../assets/clowns.jpg";
import party_characters from "../../../../assets/party-characters.png";

/* ───────────── Typography & Glyphs ───────────── */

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

function DetailMaskDefs() {
  return (
    <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden="true">
      <defs>
        <clipPath id="detailImagePaintMask" clipPathUnits="objectBoundingBox">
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
        <clipPath id="detailBtnPaintMask" clipPathUnits="objectBoundingBox">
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

/* ───────────── Complete Service Details Database (All 7 Services) ───────────── */

interface ServiceReview {
  quote: string;
  author: string;
  eventType: string;
}

interface ServiceDetailData {
  slug: string;
  title: string;
  eyebrow: string;
  subtitle: string;
  image: string;
  ageGroup: string;
  duration: string;
  idealFor: string;
  paragraphs: string[];
  highlights: string[];
  reviews: ServiceReview[];
}

const SERVICE_DETAILS: Record<string, ServiceDetailData> = {
  magicians: {
    slug: "magicians",
    title: "Magicians",
    eyebrow: "Interactive Stage & Comedy Magic",
    subtitle: "High-energy magic shows packed with laughter, mystery, and audience participation",
    image:
      child_magician,
    ageGroup: "Ages 3–7 (Kevo Klown) & 8+ / Adults (Silly Kevo)",
    duration: "30 – 45 Minutes",
    idealFor: "Birthdays, Schools, Libraries & Corporate Banquets",
    paragraphs: [
      "For Children's Birthday Parties you may want to book Kevo the Magic Klown who is perfect for children aged 3–7 yrs old. A high-energy show along with an animated Clown is sure to be a hit with the youngsters!",
      "We advise Silly Kevo the Magician for kids 8 years old and up. He brings nonsense and comic fun to the older kids while still injecting genuine wonder and mystery into his Magic Shows. For tweens, teens, and adults, Kevin tailors the comedy and illusions so everyone in the room stays engaged.",
    ],
    highlights: [
      "Birthday child becomes the star assistant on stage",
      "Clean, family-friendly comedy suitable for all ages",
      "Self-contained stage setup for living rooms, parks, or auditoriums",
      "Award-winning Children's Magic performer (IBM, SAM & SYM)",
    ],
    reviews: [
      {
        quote:
          "Kevo kept 25 eight-year-olds completely mesmerized for 45 minutes straight! Even the parents were laughing and trying to figure out how he pulled off the final trick.",
        author: "Sarah M.",
        eventType: "8th Birthday Party · Overland Park, KS",
      },
      {
        quote:
          "We booked Silly Kevo for our elementary school assembly and the auditorium erupted with laughter. Best assembly we have had all year.",
        author: "Principal David R.",
        eventType: "School Assembly · Kansas City",
      },
    ],
  },
  "balloon-artists": {
    slug: "balloon-artists",
    title: "Balloon Artists",
    eyebrow: "Live Balloon Twisting & Décor",
    subtitle: "Custom balloon animals, wearable headbands, and colorful sculptures made right before your eyes",
    image: balloon_artists,
    ageGroup: "All Ages (Kids & Adults)",
    duration: "1 – 3+ Hours",
    idealFor: "Birthday Parties, Company Picnics, Festivals & Grand Openings",
    paragraphs: [
      "We offer skilled Balloon Artists or Balloon Twisters as they are sometimes called. This can make any event 'pop' as they say! Kids and Adults alike love having their own balloon creation made right in front of them.",
      "We pick our balloons fresh from the balloon garden daily! From animals such as Lions, and Tigers, and Bears, Oh My! to Flowers, Butterflies, Swords, and elaborate Balloon Headbands, they are an instant hit for enthusiastic crowds.",
    ],
    highlights: [
      "Fast line-moving twisting for large festivals and company picnics",
      "Custom multi-balloon wearables, hats, and characters",
      "Founder of The Greater Kansas City Balloon Jam",
      "Option to add Balloon Arches & Columns for venue décor",
    ],
    reviews: [
      {
        quote:
          "The balloon headbands and animals were the talk of our company picnic. Kids walked around wearing giant balloon crowns all afternoon!",
        author: "Jessica T.",
        eventType: "Corporate Family Picnic",
      },
      {
        quote:
          "Kevin twisted non-stop for two hours and made sure every single child left with something custom. True artist!",
        author: "Marcus L.",
        eventType: "Community Festival",
      },
    ],
  },
  facepainters: {
    slug: "facepainters",
    title: "Facepainters",
    eyebrow: "Theatrical & Circus Face Art",
    subtitle: "Hypo-allergenic water-based paints transforming kids into superheroes, butterflies, and unicorns",
    image: facepainters,
    ageGroup: "Toddlers, Kids & Teens",
    duration: "1 – 3+ Hours",
    idealFor: "Circus Themes, Birthday Parties, School Carnivals & Fairs",
    paragraphs: [
      "We offer Facepainters to any event when you want to have something special. Using only hypo-allergenic industry standard water-based paints, we offer a gentle, smooth, and skin-friendly product that delights kids of all ages.",
      "From Spiderman, Butterflies, and Unicorns, it's evident how much they love it when a big smile crosses their delighted faces! For circus-themed events, book Kevo the Klown Facepainter to add authentic colorful aesthetic to your celebration.",
    ],
    highlights: [
      "100% FDA-compliant, hypo-allergenic water-based theatrical paints",
      "Washes off easily with mild soap and water",
      "Full-face designs, cheek art, and superhero masks",
      "Available in traditional attire or full Kevo the Klown costume",
    ],
    reviews: [
      {
        quote:
          "The detail on the butterflies and Spiderman masks was incredible, and it washed off effortlessly at bedtime with zero skin irritation.",
        author: "Amanda K.",
        eventType: "6th Birthday Celebration",
      },
      {
        quote:
          "Having Kevo in full clown attire painting faces made our carnival theme feel completely authentic.",
        author: "Emily W.",
        eventType: "Church Fall Festival",
      },
    ],
  },
  "strolling-close-up-magic": {
    slug: "strolling-close-up-magic",
    title: "Strolling Close-Up Magic",
    eyebrow: "Walk-Around & Table-Side Miracles",
    subtitle: "Intimate sleight-of-hand magic happening inches away—and often inside your guests' own hands",
    image: strolling_magic,      
    ageGroup: "Teens & Adults",
    duration: "1 – 3 Hours",
    idealFor: "Cocktail Hours, Weddings, Corporate Dinners & Gala Receptions",
    paragraphs: [
      "We offer Strolling Close-Up Magic for any event where guests are mingling and hanging out, such as cocktail parties, banquets, and hospitality suites where guests interact casually in small groups.",
      "As the Walk-Around Magician moves seamlessly from table to table or group to group, he performs mini-miracles up-close and sometimes right in the guests' own hands! Guests are left in wonder, awe, and outbursts of laughter that break the ice and spark conversation.",
    ],
    highlights: [
      "No stage, sound system, or formal seating required",
      "Perfect ice-breaker during cocktail hours and dinner courses",
      "Trusted by Helzberg Diamonds, KC Zoo & private galas",
      "Interactive card, coin, and mind-reading illusions",
    ],
    reviews: [
      {
        quote:
          "We hired Kevin for our annual employee recognition dinner and tables were erupting in applause all evening. Best ice-breaker we've ever booked.",
        author: "corporate Events Coordinator",
        eventType: "Corporate Banquet · Kansas City",
      },
      {
        quote:
          "Watching a coin vanish right inside my own closed fist blew my mind. Our wedding cocktail hour guests couldn't stop talking about him!",
        author: "Ryan & Lauren P.",
        eventType: "Wedding Reception",
      },
    ],
  },
  "visual-storytellers": {
    slug: "visual-storytellers",
    title: "Visual Storytellers",
    eyebrow: "Giant Balloon Magic & Storytelling",
    subtitle: "Original interactive stories brought to life through giant balloon sculptures and stage magic",
    image: visual_storytellers,
    ageGroup: "Preschool through Elementary",
    duration: "35 – 45 Minutes",
    idealFor: "Libraries, Daycares, Schools, Churches & Reading Programs",
    paragraphs: [
      "We offer Visual Storytelling to events such as Birthday Parties, Libraries, Daycares, Schools, and Churches. We tell engaging stories through the medium of Large Balloons combined with visual magic effects to create a one-of-a-kind Balloon Magic Show!",
      "Kevo developed this original concept by merging his mastery of large-scale balloon creations with theatrical magic skills, keeping audiences of all ages captivated from the very first twist to the grand finale.",
    ],
    highlights: [
      "Ideal for Summer Library Reading Programs & school assemblies",
      "Combines educational themes, storytelling, and giant balloon props",
      "Visual spectacles visible from the back of large auditoriums",
      "Interactive call-and-response moments for young audiences",
    ],
    reviews: [
      {
        quote:
          "Over 120 kids sat cross-legged in total awe during our Summer Reading kickoff. Combining giant balloons with storytelling is pure genius.",
        author: "Linda H., Youth Librarian",
        eventType: "Public Library Program",
      },
      {
        quote:
          "Our daycare kids still talk about the giant balloon shark story weeks later!",
        author: "Monica G.",
        eventType: "Early Learning Center",
      },
    ],
  },
  "clowns-and-caricature-artists": {
    slug: "clowns-and-caricature-artists",
    title: "Clowns & Caricature Artists",
    eyebrow: "25+ Years of Zany Family Comedy",
    subtitle: "Classic friendly clowning, interactive birthday shows, and live keepsake caricatures",
    image: clowns,
    ageGroup: "All Ages",
    duration: "1 – 3 Hours",
    idealFor: "Circus Themes, Company Picnics, Daycares & Birthday Parties",
    paragraphs: [
      "We offer Clowns for Children's Parties or any special event such as circus-themed events at companies, picnics, libraries, schools, or daycares. Kevo the Klown has been performing and entertaining kids of all ages for over 25 years!",
      "His zany interactive Birthday Party Magic Shows make the birthday child the star of the show. He can also bundle Facepainting, Balloon Artistry, and Caricature Artists into a complete multi-attraction package that highlights your event for years to come.",
    ],
    highlights: [
      "Member of World Association of Clowns (WCA) & COAI",
      "Warm, approachable, non-scary classic clown character",
      "All-in-one combo packages: Magic + Balloons + Facepainting",
      "Live Caricature Artists available for take-home guest portraits",
    ],
    reviews: [
      {
        quote:
          "Kevo the Klown made our son feel like a true celebrity on his 5th birthday. Hilarious, warm, and super professional from arrival to pack-up.",
        author: "Brett & Hannah D.",
        eventType: "5th Birthday Party",
      },
      {
        quote:
          "The combo of Kevo's clown magic and caricature drawings kept families entertained at our company picnic all day.",
        author: "HR Events Team",
        eventType: "Annual Company Picnic",
      },
    ],
  },
  "party-characters": {
    slug: "party-characters",
    title: "Party Characters",
    eyebrow: "Superheroes & Special Appearances",
    subtitle: "Action-packed superhero visits with photo ops, themed magic shows, and balloon artistry",
    image: party_characters,
    ageGroup: "Kids Ages 3–10",
    duration: "45 Minutes – 2 Hours",
    idealFor: "Themed Birthday Parties, Meet & Greets & Photo Sessions",
    paragraphs: [
      "We offer Party Characters for Children's Parties, Children's Birthday Parties, or Special Event Appearances of favorite characters. Meet our Superhero Team! We offer Batman and Spiderman as our two most popular Superheroes.",
      "They can appear at your child's party for unforgettable picture-taking moments, or upgrade your package so they perform a full Superhero Magic Show, Superhero-Themed Balloon Artistry, and Facepainting that will be a huge hit with the youngsters!",
    ],
    highlights: [
      "Batman & Spiderman costumed character appearances",
      "Dedicated meet-and-greet & birthday cake photo opportunities",
      "Optional add-on: Superhero Magic Show & themed balloons",
      "Interactive hero training games for party guests",
    ],
    reviews: [
      {
        quote:
          "When Batman walked through our front door, my son's jaw dropped! The photos and superhero magic tricks made it his best birthday ever.",
        author: "Chris V.",
        eventType: "Superhero Birthday Party",
      },
      {
        quote:
          "Spiderman stayed in character the entire time, posed with every single child, and twisted spider-web balloons!",
        author: "natalie S.",
        eventType: "4th Birthday Celebration",
      },
    ],
  },
};

export default function ServiceDetails() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? SERVICE_DETAILS[slug] : undefined;

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const headlineSize = "text-3xl leading-none tracking-wide sm:text-4xl lg:text-5xl";

  return (
    <div className="bg-[#100b24] text-white">
      <DetailMaskDefs />

      {/* 1. Same Dynamic PageBanner */}
      <PageBanner
        title={service.title}
        subtitle={service.subtitle}
        eyebrow={service.eyebrow}
      />

      {/* 2. Section 1: Experience Overview, Specs & Painted Image */}
      <section className="relative overflow-hidden py-14 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            background:
              "radial-gradient(circle at 15% 25%, rgba(112,224,248,.16), transparent 45%), radial-gradient(circle at 85% 75%, rgba(160,72,216,.22), transparent 45%)",
          }}
        />

        <div className="relative mx-auto max-w-6xl px-5">
          {/* Back Breadcrumb Link */}
          <div className="mb-8">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wider text-cyan transition hover:text-[#fed700]"
            >
              <span>←</span>
              <span>Back to All Services</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left: Soft Painted Image */}
            <div
              className="lg:col-span-5"
              style={{ filter: "drop-shadow(0 16px 28px rgba(0,0,0,0.75))" }}
            >
              <div
                className="relative h-[340px] w-full overflow-hidden bg-black sm:h-[430px]"
                style={{
                  clipPath: "url(#detailImagePaintMask)",
                  WebkitClipPath: "url(#detailImagePaintMask)",
                }}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
            </div>

            {/* Right: Full Story, Quick Specs & Highlights */}
            <div className="text-left lg:col-span-7">
              <p className="mb-2 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.25em] text-cyan">
                <Spark className="hero-twinkle h-3 w-3 text-cyan" /> WHAT TO EXPECT
              </p>

              <h2 aria-label="The Experience" className="font-normal uppercase" style={DISPLAY}>
                <span aria-hidden="true" className={`inline-flex flex-wrap items-baseline gap-x-3 ${headlineSize}`}>
                  <span className="text-transparent" style={{ WebkitTextStroke: "1.8px rgba(255,255,255,.9)" }}>
                    <Word text="THE" outline />
                  </span>
                  <span className="text-[#fed700]">
                    <Word text="EXPERIENCE" />
                  </span>
                  <Spark className="hero-twinkle relative -top-[.42em] ml-1.5 inline-block h-[.32em] w-[.32em] align-baseline text-cyan" />
                </span>
              </h2>

              {/* Quick Spec Pills */}
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-[#160f2e]/80 p-3.5">
                  <span className="block font-display text-[11px] uppercase tracking-wider text-cyan">
                    Recommended Ages
                  </span>
                  <span className="mt-0.5 block text-xs font-semibold text-white">
                    {service.ageGroup}
                  </span>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#160f2e]/80 p-3.5">
                  <span className="block font-display text-[11px] uppercase tracking-wider text-[#fed700]">
                    Typical Duration
                  </span>
                  <span className="mt-0.5 block text-xs font-semibold text-white">
                    {service.duration}
                  </span>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#160f2e]/80 p-3.5">
                  <span className="block font-display text-[11px] uppercase tracking-wider text-[#d896ff]">
                    Best Suited For
                  </span>
                  <span className="mt-0.5 block text-xs font-semibold text-white">
                    {service.idealFor}
                  </span>
                </div>
              </div>

              {/* Description Paragraphs */}
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#c3bdd8] sm:text-base">
                {service.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* Bullet Highlights */}
              <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {service.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-white/90">
                    <Spark className="mt-1 h-3.5 w-3.5 shrink-0 text-[#fed700]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Painted CTA Button */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <div
                  className="transition-transform duration-200 hover:scale-105 active:scale-95"
                  style={{ filter: "drop-shadow(0 4px 14px rgba(254, 215, 0, 0.4))" }}
                >
                  <Link
                    to={`/contact?service=${service.slug}`}
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-[#fed700] via-amber to-[#fed700] px-8 py-3.5 font-display text-sm font-extrabold uppercase tracking-wider text-[#100b24]"
                    style={{
                      clipPath: "url(#detailBtnPaintMask)",
                      WebkitClipPath: "url(#detailBtnPaintMask)",
                    }}
                  >
                    <span>Book {service.title}</span>
                    <span className="text-base leading-none">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Section 2: Showcase Reviews & Audience Reactions */}
      <section className="relative overflow-hidden bg-[#0c0819] py-14 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(160,72,216,.26), transparent 60%)",
          }}
        />

        <div className="relative mx-auto max-w-6xl px-5">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.25em] text-cyan">
                <Spark className="hero-twinkle h-3 w-3 text-cyan" /> AUDIENCE REACTIONS
              </p>

              <h2 aria-label="Show Reviews" className="font-normal uppercase" style={DISPLAY}>
                <span aria-hidden="true" className={`inline-flex flex-wrap items-baseline gap-x-3 ${headlineSize}`}>
                  <span className="text-transparent" style={{ WebkitTextStroke: "1.8px rgba(255,255,255,.9)" }}>
                    <Word text="REAL" outline />
                  </span>
                  <span className="text-[#fed700]">
                    <Word text="CROWD" />
                  </span>
                  <span className="text-white">
                    <Word text="REVIEWS" />
                    <Spark className="hero-twinkle relative -top-[.42em] ml-2 inline-block h-[.34em] w-[.34em] align-baseline text-cyan" />
                  </span>
                </span>
              </h2>
            </div>

            <Link
              to="/testimonials"
              className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wider text-[#fed700] transition hover:text-cyan"
            >
              <span>Read All Reviews</span>
              <span>→</span>
            </Link>
          </div>

          {/* 2-Column Showcase Review Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {service.reviews.map((rev, i) => (
              <article
                key={i}
                className="relative flex flex-col justify-between rounded-[26px] border border-gold/30 bg-[#160f2e]/85 p-8 shadow-[0_14px_32px_rgba(0,0,0,0.5)]"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#fed700]">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Icon key={star} name="star" solid className="h-4 w-4" />
                    ))}
                  </div>

                  <blockquote className="mt-4 text-base leading-relaxed text-[#dcd6f7]">
                    “{rev.quote}”
                  </blockquote>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cyan/15 text-cyan">
                    <Spark className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <div className="font-display text-base font-bold text-white">
                      {rev.author}
                    </div>
                    <div className="text-xs uppercase tracking-wider text-cyan/90">
                      {rev.eventType}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

 
    </div>
  );
}