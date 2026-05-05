export interface Product {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  originalPrice: number;
  features: string[];
  reelsCount: number;
  format: string;
  niche: string;
  isTrending?: boolean;
  demoVideos?: { title: string; description: string; url?: string }[];
  imageUrl?: string;
  downloadLinks?: string[];
}

export const CATEGORIES = [
  "AI INFLUENCER REELS",
  "3D FACTS REELS",
  "RIO REELS",
  "AI DANCE REELS",
  "AI FOOD REELS",
  "DR SKELETON REELS",
  "AI FLOOR REELS",
  "AI STORY REELS",
  "AI HULK REELS",
  "HOLLYWOOD EDITS REELS",
  "AI HEALTH REELS",
  "LUXURY REELS",
  "STICKMAN ANIMATION REELS",
  "GLOW MOTION REELS",
  "ANIME EDITS REELS",
  "CAR CRASH REELS",
  "GHOST STORIES REELS",
  "MAD SCIENTIST REELS",
  "BED ASMR AI REELS",
  "TOM AND JERRY REELS"
];

const CATEGORY_IMAGES: Record<string, string> = {
  "AI INFLUENCER REELS": "1531746110757-b08f40822606",
  "3D FACTS REELS": "1618005182384-a83a8bd57fbe",
  "RIO REELS": "1483729558449-99ef09a8c325",
  "AI DANCE REELS": "1547153760-18fc86324498",
  "AI FOOD REELS": "1496116218417-1a781b1c416c",
  "DR SKELETON REELS": "1508214751196-bcfd4ca60f91",
  "AI FLOOR REELS": "1550684376-ef3b2f5ea1ed",
  "AI STORY REELS": "1532012197267-da84d127e765",
  "AI HULK REELS": "1534447677769-be435a60839e",
  "HOLLYWOOD EDITS REELS": "1505682614136-0c034add8eeb",
  "AI HEALTH REELS": "1505751172876-08ea8a243d41",
  "LUXURY REELS": "1521590838128-66236b251ce7",
  "STICKMAN ANIMATION REELS": "1550745165-9bc0b252726f",
  "GLOW MOTION REELS": "1550684848-fac1c5b4e853",
  "ANIME EDITS REELS": "1578632767115-351597cf2477",
  "CAR CRASH REELS": "1539659029965-091f3583bea5",
  "GHOST STORIES REELS": "1505322101000-19457c18b14b",
  "MAD SCIENTIST REELS": "1532187863486-aba50a1fe211",
  "BED ASMR AI REELS": "1541085025-a13a2900faec",
  "TOM AND JERRY REELS": "1585647347345-d81a9acc1bd6"
};

const DRIVE_LINKS = [
  "https://drive.google.com/drive/folders/1ebHNOPHZcMWe1KBetMVFc0YqzXjtHAbh",
  "https://drive.google.com/drive/folders/1Lj14aGRYHXlxU_X4oZRU0Z3PLF8YO7kc",
  "https://drive.google.com/drive/folders/1V8QWATv3VAQ6Lf2GT301GQJ09Pp6VWep",
  "https://drive.google.com/drive/folders/1U6dLfc0ssPMPmKS5YYSnpFmY74U_Z_z-",
  "https://drive.google.com/drive/folders/1maID_DgrGhrXMvCs7d7JtGPorOmMfbKH",
  "https://drive.google.com/drive/folders/1xvFG6p1cgBJ0PZtbr2wERWGqLZ8Eg6uP",
  "https://drive.google.com/drive/folders/1AdesTP57-BpQmJeEwhrIPzag5wxDOreY"
];

export const INDIVIDUAL_PRODUCTS: Product[] = CATEGORIES.map((cat, index) => ({
  id: `prod-${index}`,
  title: `${cat} Bundle`,
  slug: cat.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, ''),
  description: `Get the ultimate collection of viral ${cat.toLowerCase()}. Ready to post and monetize. High quality MP4 files without watermarks.`,
  price: 99,
  originalPrice: 299,
  features: [
    "No Watermark",
    "High Quality 1080p MP4",
    "Copyright Free",
    "Ready to Upload",
    "Instant Download Link"
  ],
  reelsCount: 500, // 500 reels per category
  format: "MP4 (1080x1920)",
  niche: cat,
  imageUrl: `https://images.unsplash.com/photo-${CATEGORY_IMAGES[cat]}?auto=format&fit=crop&w=400&q=80`,
  isTrending: [0, 1, 10, 11, 12, 13, 14, 15, 16, 18].includes(index), // Mark specific ones as trending as requested
  downloadLinks: [DRIVE_LINKS[index % DRIVE_LINKS.length]],
  ...(cat === "3D FACTS REELS" ? {
    demoVideos: [
      {
        title: "Medical 3D Animation Fact",
        description: "A man doing a bike stunt crashes into a branch, impaling his chest, followed by a dramatic 3D animation showing the internal lung puncture.",
        url: "https://storage.googleapis.com/aistudio-sample-assets/zack_d_films_bike.mp4" 
      },
      {
        title: "Medieval Lie Detector",
        description: "A historical 3D fact animation showing how a rooster under a garlic-rubbed basket was used as a lie detector in medieval times.",
        url: "https://storage.googleapis.com/aistudio-sample-assets/zack_d_films_rooster.mp4"
      }
    ]
  } : {})
}));

export const MEGA_BUNDLE: Product = {
  id: 'prod-mega',
  title: 'MEGA BUNDLE (All Categories)',
  slug: 'mega-bundle-all-categories',
  description: `Get the ultimate MEGA BUNDLE including over ${CATEGORIES.length * 500}+ viral reels from ALL our premium categories. Ready to post and monetize. High quality MP4 files without watermarks.`,
  price: 399,
  originalPrice: 1999,
  features: [
    "All 20+ Categories Included",
    `${CATEGORIES.length * 500}+ High Quality 1080p MP4 Reels`,
    "No Watermark & Copyright Free",
    "Ready to Upload & Monetize",
    "Instant Download Link"
  ],
  reelsCount: CATEGORIES.length * 500,
  format: "MP4 (1080x1920)",
  niche: "All Niches",
  imageUrl: `https://images.unsplash.com/photo-1614729939124-032f0b56c9ce?auto=format&fit=crop&w=400&q=80`,
  isTrending: true,
  downloadLinks: DRIVE_LINKS,
};

export const PRODUCTS: Product[] = [...INDIVIDUAL_PRODUCTS, MEGA_BUNDLE];
