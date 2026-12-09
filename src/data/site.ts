import type { IconName } from "@/components/common/Icon";
import g1 from "@/assets/gallery-1.svg";
import g2 from "@/assets/gallery-2.svg";
import g3 from "@/assets/gallery-3.svg";
import g4 from "@/assets/gallery-4.svg";
import g5 from "@/assets/gallery-5.svg";
import g6 from "@/assets/gallery-6.svg";
import g7 from "@/assets/gallery-7.svg";
import g8 from "@/assets/gallery-8.svg";

// ✏️ Edit the client's details here – every page reads from this file.
export const SITE = {
  name: "Silly Kevo Events",
  role: "Magician, Balloon Artist & Family Entertainer",
  phone: "(913) 202-0806",
  email: "sillykevo@yahoo.com",
  city: "Overland Park, KS",
};

export const NAV = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Portfolio", to: "/portfolio" },
  { label: "About", to: "/about" },
  { label: "Reviews", to: "/testimonials" },
  { label: "Contact", to: "/contact" },
];

export type Tone = "gold" | "purple" | "cyan" | "amber";
export interface Service { icon: IconName; title: string; text: string; span: string; tone: Tone }
export const SERVICES: Service[] = [
  { icon: "cards", title: "Close-Up Magic", span: "md:col-span-2", tone: "gold",
    text: "Walk-around magic performed inches from your guests. Perfect for cocktail hours, weddings and mingling crowds." },
  { icon: "hat", title: "Stage Shows", span: "md:col-span-1", tone: "purple",
    text: "A 30–45 minute headline show packed with comedy, mentalism and big reactions." },
  { icon: "ball", title: "Kids' Parties", span: "md:col-span-1", tone: "cyan",
    text: "Interactive, high-energy magic that makes the birthday child the star." },
  { icon: "spark", title: "Corporate Events", span: "md:col-span-2", tone: "amber",
    text: "Polished entertainment for galas, launches and team events, tailored to your theme and brand." },
];

export const STEPS: { icon: IconName; title: string; text: string }[] = [
  { icon: "phone", title: "Tell me your plans", text: "Share your date, venue, guest list and the mood you want." },
  { icon: "wand", title: "I design your show", text: "A custom set built around your event, audience and theme." },
  { icon: "spark", title: "The magic happens", text: "You relax and enjoy while your guests are amazed." },
];

export const HIGHLIGHTS: { icon: IconName; title: string; text: string }[] = [
  { icon: "star", title: "Made for every age", text: "Shows that delight kids, parents and grandparents alike." },
  { icon: "wand", title: "Tailored to your theme", text: "Colours, music and routines matched to your event." },
  { icon: "hat", title: "Stress-free booking", text: "Clear communication from first message to final bow." },
];

export type Category = "Close-up" | "Stage" | "Parties";
export const CATEGORIES: ("All" | Category)[] = ["All", "Close-up", "Stage", "Parties"];
export interface GalleryItem { id: string | number; title: string; category: Category; src: string }
// 👉 Swap `src` for real photos, e.g. "/photos/wedding.jpg" (put files in /public/photos)
export const GALLERY: GalleryItem[] = [
  { id: 1, title: "Card Fan Finale", category: "Close-up", src: g1 },
  { id: 2, title: "Hat & Rabbit", category: "Stage", src: g2 },
  { id: 3, title: "Crystal Ball Reading", category: "Close-up", src: g3 },
  { id: 4, title: "Balloon Birthday", category: "Parties", src: g4 },
  { id: 5, title: "Spotlight Stage Show", category: "Stage", src: g5 },
  { id: 6, title: "Wand Sparkle", category: "Close-up", src: g6 },
  { id: 7, title: "Party Surprise", category: "Parties", src: g7 },
  { id: 8, title: "Gala Mentalism", category: "Stage", src: g8 },
];

export interface Testimonial { name: string; event: string; text: string }
export const TESTIMONIALS: Testimonial[] = [
  { name: "Michael A.", event: "Corporate Event", text: "Professional, hilarious and mind-blowing. Our whole team is still talking about it." },
  { name: "Jennifer W.", event: "Family Celebration", text: "The children absolutely loved every moment. Easy to book and so friendly." },
  { name: "Sarah & Tom", event: "Wedding Reception", text: "Our guests were amazed. The close-up magic during cocktail hour was the highlight of the night." },
];
