import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Icon from "../common/Icon";
import { NAV } from "@/data/site";

const LOGO = "/sillykevo.png"; // file lives in /public

const SPARK =
  "M0 -1 C .1 -.3 .3 -.1 1 0 C .3 .1 .1 .3 0 1 C -.1 .3 -.3 .1 -1 0 C -.3 -.1 -.1 -.3 0 -1 Z";

function Spark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-1 -1 2 2" className={className} aria-hidden="true">
      <path d={SPARK} fill="currentColor" />
    </svg>
  );
}

/* ───────────── Painted Button Clip-Path Definition ───────────── */

function NavPaintedBtnMask() {
  return (
    <svg width="0" height="0" className="pointer-events-none absolute" aria-hidden="true">
      <defs>
        <clipPath id="navPaintedBtnMask" clipPathUnits="objectBoundingBox">
          <path
            d="
              M 0.05,0.14
              C 0.18,0.03 0.36,0.10 0.52,0.04
              C 0.68,0.02 0.84,0.11 0.95,0.07
              C 0.99,0.20 0.97,0.42 0.99,0.58
              C 0.96,0.76 0.99,0.88 0.94,0.94
              C 0.82,0.98 0.65,0.92 0.50,0.96
              C 0.32,0.92 0.18,0.99 0.06,0.92
              C 0.01,0.82 0.04,0.64 0.01,0.50
              C 0.04,0.34 0.01,0.22 0.05,0.14 Z
            "
          />
        </clipPath>
      </defs>
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  // Transparent at the top → solid sticky bar once scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on route change / Esc
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <NavPaintedBtnMask />

      {/* Custom shimmer & sparkle keyframes for sticky CTA transition */}
      <style>{`
        @keyframes nav-cta-shimmer {
          0% { transform: translateX(-140%) skewX(-20deg); }
          55%, 100% { transform: translateX(240%) skewX(-20deg); }
        }
        .nav-cta-shimmer {
          animation: nav-cta-shimmer 3.2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .nav-cta-shimmer { animation: none; display: none; }
        }
      `}</style>

      {/* Background layers cross-fade */}
      <div
        aria-hidden
        className={`absolute inset-0 -z-10 bg-gradient-to-b from-[#100b24]/80 to-transparent transition-opacity duration-500 ${
          solid ? "opacity-0" : "opacity-100"
        }`}
      />
      <div
        aria-hidden
        className={`absolute inset-0 -z-10 bg-[#100b24]/95 shadow-[0_10px_30px_rgba(0,0,0,0.65)] backdrop-blur-md transition-opacity duration-500 ${
          solid ? "opacity-100" : "opacity-0"
        }`}
      />
      {/* Glowing gradient bottom border when sticky */}
      <div
        aria-hidden
        className={`absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-purple via-[#fed700] to-cyan transition-opacity duration-500 ${
          solid ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-5 transition-all duration-300 ${
          scrolled ? "h-[68px]" : "h-20 md:h-24"
        }`}
      >
        {/* Logo */}
        <Link to="/" aria-label="Silly Kevo Events – home" className="shrink-0">
          <img
            src={LOGO}
            alt="Silly Kevo Events"
            className={`w-auto object-contain drop-shadow-[0_2px_6px_rgba(29,24,64,.45)] transition-all duration-300 ${
              scrolled ? "h-11 md:h-12" : "h-14 md:h-16"
            }`}
          />
        </Link>

        {/* Desktop navigation */}
        <div className="ml-auto hidden items-center gap-9 md:flex">
          <nav className="flex items-center gap-8" aria-label="Main">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === "/"}
                className={({ isActive }) =>
                  `group relative px-1 py-2 text-sm font-bold tracking-wide transition-colors duration-300 ${
                    isActive ? "text-[#fed700]" : "text-white hover:text-cyan"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{n.label}</span>
                    {/* Spark + line underline */}
                    <span
                      aria-hidden
                      className={`pointer-events-none absolute inset-x-0 -bottom-1.5 flex items-center justify-center gap-1 transition-all duration-300 ${
                        isActive
                          ? "opacity-100"
                          : "scale-x-50 opacity-0 group-hover:scale-x-100 group-hover:opacity-60"
                      }`}
                    >
                      <span className="h-px flex-1 bg-gradient-to-l from-[#fed700] to-transparent" />
                      <Icon
                        name="spark"
                        solid
                        className="h-3 w-3 shrink-0 text-[#fed700] motion-safe:animate-pulse"
                      />
                      <span className="h-px flex-1 bg-gradient-to-r from-[#fed700] to-transparent" />
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* ───────────── Sticky-Aware Painted CTA Button ───────────── */}
          <div
            className={`transition-all duration-300 hover:scale-105 active:scale-95 ${
              scrolled
                ? "drop-shadow-[0_0_16px_rgba(254,215,0,0.65)]"
                : "drop-shadow-[0_4px_12px_rgba(254,215,0,0.3)]"
            }`}
          >
            <Link
              to="/contact"
              className={`group relative inline-flex items-center gap-2 overflow-hidden font-display font-extrabold uppercase tracking-wider transition-all duration-300 ${
                scrolled
                  ? "bg-gradient-to-r from-[#fed700] via-[#fff08a] to-[#fed700] px-6 py-2.5 text-xs text-[#100b24]"
                  : "bg-gradient-to-r from-[#fed700] via-amber to-[#fed700] px-7 py-3 text-sm text-[#100b24]"
              }`}
              style={{
                clipPath: "url(#navPaintedBtnMask)",
                WebkitClipPath: "url(#navPaintedBtnMask)",
              }}
            >
              {/* Automatic light sweep shimmer when navbar becomes sticky */}
              {scrolled && (
                <span
                  aria-hidden="true"
                  className="nav-cta-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/75 to-transparent"
                />
              )}

              {/* Rotating/pulsing sparkle icon */}
              <Spark
                className={`relative z-10 h-3.5 w-3.5 text-[#100b24] transition-transform duration-500 ${
                  scrolled ? "rotate-45 scale-110" : "group-hover:rotate-45"
                }`}
              />

              <span className="relative z-10">Book Now</span>

              {/* Arrow slides in smoothly when sticky or hovered */}
              <span
                aria-hidden="true"
                className={`relative z-10 inline-block overflow-hidden transition-all duration-300 ${
                  scrolled
                    ? "max-w-[16px] translate-x-0 opacity-100"
                    : "max-w-0 -translate-x-2 opacity-0 group-hover:max-w-[16px] group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                →
              </span>
            </Link>
          </div>
        </div>

        {/* Mobile toggle – sparkle ✦ turns into ✕ */}
        <button
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className={`relative grid h-12 w-12 place-items-center rounded-full border-[1.5px] transition-all duration-300 md:hidden ${
            open
              ? "border-[#fed700] bg-gradient-to-br from-[#fed700] to-amber text-[#100b24]"
              : "border-[#fed700]/50 bg-gradient-to-br from-purple to-[#100b24] text-[#fed700]"
          }`}
        >
          <Icon
            name="spark"
            solid
            className={`absolute h-6 w-6 transition-all duration-300 ${
              open
                ? "rotate-90 scale-0 opacity-0"
                : "scale-100 opacity-100 motion-safe:animate-pulse"
            }`}
          />
          <Icon
            name="close"
            className={`absolute h-5 w-5 transition-all duration-300 ${
              open ? "scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
            }`}
          />
        </button>
      </div>

      {/* Mobile navigation */}
      <div
        id="mobile-nav"
        className={`absolute inset-x-0 top-full origin-top overflow-hidden rounded-b-3xl border-b-2 border-[#fed700]/60 bg-[#100b24]/95 backdrop-blur-xl transition-all duration-500 md:hidden ${
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0"
        }`}
      >
        <Icon
          name="spark"
          solid
          aria-hidden
          className="pointer-events-none absolute -right-5 -top-5 h-28 w-28 text-purple/20"
        />
        <Icon
          name="wand"
          aria-hidden
          className="pointer-events-none absolute -bottom-4 -left-3 h-24 w-24 text-cyan/15"
        />

        <nav className="relative flex flex-col gap-2 px-5 py-5" aria-label="Mobile">
          {NAV.map((n, i) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === "/"}
              className={({ isActive }) =>
                `flex items-center justify-between rounded-2xl border px-4 py-3.5 font-bold transition-colors duration-300 hover:bg-white/10 ${
                  isActive
                    ? "border-[#fed700]/40 bg-[#fed700]/10 text-[#fed700]"
                    : "border-white/10 text-white"
                }`
              }
              style={{
                opacity: open ? 1 : 0,
                transform: open ? "translateX(0)" : "translateX(30px)",
                transition:
                  "opacity 350ms ease, transform 350ms ease, background-color 300ms, color 300ms",
                transitionDelay: open ? `${i * 70}ms` : "0ms",
              }}
            >
              {({ isActive }) => (
                <>
                  <span>{n.label}</span>
                  {isActive && (
                    <Icon
                      name="spark"
                      solid
                      className="h-4 w-4 text-[#fed700] motion-safe:animate-pulse"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}

          {/* Mobile Painted CTA Button */}
          <div
            className="mt-2 drop-shadow-[0_4px_14px_rgba(254,215,0,0.4)]"
            style={{
              opacity: open ? 1 : 0,
              transform: open ? "translateX(0)" : "translateX(30px)",
              transition: "opacity 350ms ease, transform 350ms ease",
              transitionDelay: open ? `${NAV.length * 70}ms` : "0ms",
            }}
          >
            <Link
              to="/contact"
              className="relative flex items-center justify-center gap-2 overflow-hidden bg-gradient-to-r from-[#fed700] via-amber to-[#fed700] px-6 py-3.5 font-display text-base font-extrabold uppercase tracking-wider text-[#100b24]"
              style={{
                clipPath: "url(#navPaintedBtnMask)",
                WebkitClipPath: "url(#navPaintedBtnMask)",
              }}
            >
              <span
                aria-hidden="true"
                className="nav-cta-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/75 to-transparent"
              />
              <Spark className="h-3.5 w-3.5 text-[#100b24]" />
              <span>Book Now</span>
              <span>→</span>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}