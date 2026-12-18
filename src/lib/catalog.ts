import type {
  BackgroundId,
  BirthdayProject,
  CakeId,
  PhotoAnimationId,
} from "./types";

export interface CakeMeta {
  id: CakeId;
  name: string;
  tagline: string;
  accentColor: string;
  badgeText: string;
}

export const CAKES: CakeMeta[] = [
  {
    id: "classic",
    name: "Classic Birthday Cake",
    tagline: "Whipped vanilla cream tiers, rainbow sprinkles & wax candles",
    accentColor: "#f43f5e",
    badgeText: "Timeless",
  },
  {
    id: "chocolate",
    name: "Chocolate Cake",
    tagline: "Velvet dark cocoa layers, rich ganache drip & golden curls",
    accentColor: "#92400e",
    badgeText: "Rich Cocoa",
  },
  {
    id: "strawberry",
    name: "Strawberry Cake",
    tagline: "Blush berry sponge, fresh sliced strawberries & cream",
    accentColor: "#ec4899",
    badgeText: "Sweet Berry",
  },
  {
    id: "luxury-gold",
    name: "Luxury Golden Cake",
    tagline: "Obsidian velvet glaze, 24k gold leaf & champagne shimmer",
    accentColor: "#d97706",
    badgeText: "24K Gold",
  },
  {
    id: "floral",
    name: "Floral Cake",
    tagline: "Pastel buttercream with sculpted garden blooms & leaves",
    accentColor: "#db2777",
    badgeText: "Botanical",
  },
  {
    id: "cartoon",
    name: "Cartoon-Style Cake",
    tagline: "Playful comic-book frosting, bold outlines & star confetti",
    accentColor: "#8b5cf6",
    badgeText: "Pop Art",
  },
  {
    id: "minimalist",
    name: "Minimalist Cake",
    tagline: "Architectural ivory buttercream, silk ribbon & single taper",
    accentColor: "#475569",
    badgeText: "Editorial",
  },
  {
    id: "fantasy",
    name: "Fantasy-Themed Cake",
    tagline: "Iridescent nebula frosting, stardust crystals & crescent moon",
    accentColor: "#6366f1",
    badgeText: "Enchanted",
  },
];

export interface BackgroundMeta {
  id: BackgroundId;
  name: string;
  tagline: string;
  isDark: boolean;
  previewGradient: string;
  textColor: string;
  subtextColor: string;
  cardBg: string;
  accentHex: string;
}

export const BACKGROUNDS: BackgroundMeta[] = [
  {
    id: "romantic-pink",
    name: "Romantic Pink",
    tagline: "Soft rose quartz glow with drifting petals & warm blush",
    isDark: false,
    previewGradient:
      "radial-gradient(circle at 20% 20%, #ffe4ec 0%, #fbcfe8 45%, #fda4af 100%)",
    textColor: "#4c0519",
    subtextColor: "#881337",
    cardBg: "rgba(255, 255, 255, 0.72)",
    accentHex: "#e11d48",
  },
  {
    id: "purple-fantasy",
    name: "Purple Fantasy",
    tagline: "Dreamy amethyst aurora with shimmering twilight orbs",
    isDark: true,
    previewGradient:
      "radial-gradient(circle at 80% 15%, #7e22ce 0%, #3b0764 52%, #1e1b4b 100%)",
    textColor: "#faf5ff",
    subtextColor: "#e9d5ff",
    cardBg: "rgba(30, 27, 75, 0.62)",
    accentHex: "#c084fc",
  },
  {
    id: "golden-celebration",
    name: "Golden Celebration",
    tagline: "Champagne amber rays with festive metallic sparkles",
    isDark: true,
    previewGradient:
      "radial-gradient(circle at 50% 15%, #78350f 0%, #291807 55%, #120c05 100%)",
    textColor: "#fef3c7",
    subtextColor: "#fde68a",
    cardBg: "rgba(28, 20, 10, 0.66)",
    accentHex: "#f59e0b",
  },
  {
    id: "blue-dreamy-night",
    name: "Blue Dreamy Night",
    tagline: "Midnight sapphire sky with soft clouds & moonlight halo",
    isDark: true,
    previewGradient:
      "radial-gradient(circle at 30% 20%, #1d4ed8 0%, #0f172a 60%, #020617 100%)",
    textColor: "#eff6ff",
    subtextColor: "#bfdbfe",
    cardBg: "rgba(15, 23, 42, 0.64)",
    accentHex: "#60a5fa",
  },
  {
    id: "floral-garden",
    name: "Floral Garden",
    tagline: "Sunlit botanical meadow with sage greens & spring blossoms",
    isDark: false,
    previewGradient:
      "radial-gradient(circle at 25% 20%, #ecfdf5 0%, #d1fae5 45%, #fce7f3 100%)",
    textColor: "#064e3b",
    subtextColor: "#047857",
    cardBg: "rgba(255, 255, 255, 0.78)",
    accentHex: "#10b981",
  },
  {
    id: "starry-sky",
    name: "Starry Sky",
    tagline: "Deep cosmic indigo filled with twinkling constellations",
    isDark: true,
    previewGradient:
      "radial-gradient(circle at 50% 0%, #312e81 0%, #0f172a 55%, #030712 100%)",
    textColor: "#f8fafc",
    subtextColor: "#cbd5e1",
    cardBg: "rgba(15, 23, 42, 0.68)",
    accentHex: "#fbbf24",
  },
  {
    id: "colorful-party",
    name: "Colorful Party",
    tagline: "Joyful confetti ribbons, floating balloons & bright sky",
    isDark: false,
    previewGradient:
      "linear-gradient(135deg, #fef08a 0%, #fbcfe8 48%, #bae6fd 100%)",
    textColor: "#1e1b4b",
    subtextColor: "#4338ca",
    cardBg: "rgba(255, 255, 255, 0.8)",
    accentHex: "#7c3aed",
  },
  {
    id: "minimal-elegant",
    name: "Minimal Elegant",
    tagline: "Warm alabaster silk & subtle editorial contrast",
    isDark: false,
    previewGradient:
      "radial-gradient(circle at 70% 15%, #fafaf9 0%, #f5f5f4 55%, #e7e5e4 100%)",
    textColor: "#1c1917",
    subtextColor: "#57534e",
    cardBg: "rgba(255, 255, 255, 0.86)",
    accentHex: "#292524",
  },
];

export interface PhotoAnimationMeta {
  id: PhotoAnimationId;
  name: string;
  tagline: string;
  bestFor: string;
}

export const PHOTO_ANIMATIONS: PhotoAnimationMeta[] = [
  {
    id: "fade-slideshow",
    name: "Fade-in Slideshow",
    tagline: "Gentle crossfade showcase with soft zoom and manual controls",
    bestFor: "Storytelling & heartfelt tributes",
  },
  {
    id: "floating-cards",
    name: "Floating Photo Cards",
    tagline: "Weightless memory cards gliding in soft staggered motion",
    bestFor: "Dreamy, effortless photo streams",
  },
  {
    id: "polaroid-gallery",
    name: "Polaroid Gallery",
    tagline: "Nostalgic instant-film frames with captions & warm tilt",
    bestFor: "Candid moments & inside jokes",
  },
  {
    id: "cinematic-reveal",
    name: "Cinematic Photo Reveal",
    tagline: "Dramatic widescreen curtain wipes with spotlight pacing",
    bestFor: "Milestone birthdays & big surprises",
  },
  {
    id: "3d-rotating",
    name: "3D Rotating Photo Cards",
    tagline: "Interactive perspective deck that turns and catches the light",
    bestFor: "Playful modern showcase",
  },
  {
    id: "scattered-photos",
    name: "Scattered Photo Animation",
    tagline: "Artful tabletop spread that snaps upright when tapped",
    bestFor: "Fun party & friend group albums",
  },
  {
    id: "cascade-waterfall",
    name: "Waterfall Cascade",
    tagline: "Photos drop in one-by-one with a silky spring bounce & glow",
    bestFor: "Dramatic staggered memory reveals",
  },
  {
    id: "flip-album",
    name: "3D Flip Album",
    tagline: "Cards flip open in 3D perspective like turning a keepsake book",
    bestFor: "Interactive & tactile surprise reveals",
  },
  {
    id: "ken-burns-masonry",
    name: "Living Mosaic",
    tagline: "Editorial photo tiles that gently zoom, pan, and shimmer",
    bestFor: "Rich multi-photo collages",
  },
  {
    id: "spiral-burst",
    name: "Celebration Pop & Burst",
    tagline: "Photos burst outward with playful celebratory spring motion",
    bestFor: "High-energy birthday parties",
  },
];

export function getCakeMeta(id: CakeId): CakeMeta {
  return CAKES.find((c) => c.id === id) ?? CAKES[0];
}

export function getBackgroundMeta(id: BackgroundId): BackgroundMeta {
  return BACKGROUNDS.find((b) => b.id === id) ?? BACKGROUNDS[0];
}

export function getPhotoAnimationMeta(
  id: PhotoAnimationId
): PhotoAnimationMeta {
  return PHOTO_ANIMATIONS.find((a) => a.id === id) ?? PHOTO_ANIMATIONS[0];
}

// Built-in interactive showcase example for the landing page & /birthday/maya-demo25
export const DEMO_BIRTHDAY_PROJECT: BirthdayProject = {
  id: "demo-maya-25",
  userId: "demo-creator",
  slug: "maya-demo25",
  recipientName: "Maya",
  age: 25,
  nicknames: ["MayMay", "Starlight", "Chief Laugh Officer"],
  message:
    "Happy 25th birthday, Maya! Thank you for filling every room with warmth, spontaneity, and your unmistakable laugh. Here is to another unforgettable year of adventures together.",
  cakeStyle: "floral",
  backgroundTheme: "romantic-pink",
  photoAnimation: "polaroid-gallery",
  photos: [
    {
      id: "demo-1",
      url: "/demo/memory-1.svg",
      caption: "Golden hour rooftops & endless stories",
    },
    {
      id: "demo-2",
      url: "/demo/memory-2.svg",
      caption: "Road trip coffee stops at sunrise",
    },
    {
      id: "demo-3",
      url: "/demo/memory-3.svg",
      caption: "Sparklers and midnight birthday wishes",
    },
    {
      id: "demo-4",
      url: "/demo/memory-4.svg",
      caption: "Your brightest smile from last summer",
    },
  ],
  createdAt: "2026-12-01T00:00:00.000Z",
  updatedAt: "2026-12-01T00:00:00.000Z",
};
