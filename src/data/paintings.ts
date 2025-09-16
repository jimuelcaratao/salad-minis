export interface Painting {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  images?: string[]; // Additional images for gallery view
  dimensions: string;
  medium: string;
  year: number;
  category: "warhammer" | "75mm" | "32mm" | "28mm" | "busts" | "vehicles";
  available: boolean;
}

export const paintingsData: Painting[] = [
  {
    id: 1,
    title: "Chaos Skull Champion",
    description:
      "Dramatic chaos warrior bust featuring intricate skull details, flowing banners, and masterful contrast work. The bone textures and fabric flow showcase advanced painting techniques.",
    imageUrl: "/images/chaos-skull-champion.jpg",
    images: [
      "/images/chaos-skull-champion.jpg",
      "/images/chaos-skull-champion-back.jpg",
      "/images/chaos-skull-champion-detail.jpg",
    ],
    dimensions: "75mm scale",
    medium: "Acrylic Paint",
    year: 2024,
    category: "busts",
    available: true,
  },
  {
    id: 2,
    title: "Orc Barbarian Warlord",
    description:
      "Fierce orc warrior with incredible muscle definition and weathered armor. The skin tones and battle-worn details bring this savage character to life.",
    imageUrl: "/images/orc-barbarian.jpg",
    dimensions: "75mm scale",
    medium: "Acrylic Paint",
    year: 2024,
    category: "75mm",
    available: true,
  },
  {
    id: 3,
    title: "Dragon Sorceress",
    description:
      "Elegant spellcaster with flowing robes and dragon-headed staff. Beautiful color transitions and magical effects make this piece truly enchanting.",
    imageUrl: "/images/dragon-sorceress.jpg",
    dimensions: "75mm scale",
    medium: "Acrylic Paint",
    year: 2024,
    category: "75mm",
    available: false,
  },
  {
    id: 4,
    title: "Portrait Study - Red Hair",
    description:
      "Elegant portrait bust showcasing realistic skin tones and beautiful hair work. The subtle shading and expression capture a sense of quiet grace.",
    imageUrl: "/images/red-hair-portrait.jpg",
    dimensions: "75mm scale",
    medium: "Acrylic Paint",
    year: 2024,
    category: "busts",
    available: true,
  },
  {
    id: 5,
    title: "Samurai Warrior Woman",
    description:
      "Eastern-inspired warrior with traditional robes and mystical smoke effects. The fabric painting and atmospheric elements create a sense of movement and magic.",
    imageUrl: "/images/samurai-woman.jpg",
    dimensions: "75mm scale",
    medium: "Acrylic Paint",
    year: 2024,
    category: "75mm",
    available: true,
  },
  {
    id: 6,
    title: "Goblin Berserker",
    description:
      "Dynamic action pose showing a fierce goblin warrior mid-leap. The green skin tones and battle fury expression capture the savage nature perfectly.",
    imageUrl: "/images/goblin-berserker.jpg",
    dimensions: "32mm scale",
    medium: "Acrylic Paint",
    year: 2024,
    category: "32mm",
    available: true,
  },
  {
    id: 7,
    title: "Silver Paladin (WIP)",
    description:
      "Work in progress showing a noble paladin in gleaming silver armor. This piece demonstrates the painting process and attention to metallic effects.",
    imageUrl: "/images/silver-paladin-wip.jpg",
    dimensions: "75mm scale",
    medium: "Acrylic Paint",
    year: 2024,
    category: "75mm",
    available: false,
  },
  {
    id: 8,
    title: "Space Marine Veteran",
    description:
      "Detailed Warhammer 40K Space Marine with battle damage and chapter markings. Every armor plate tells a story of countless battles.",
    imageUrl:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop",
    dimensions: "32mm scale",
    medium: "Acrylic Paint",
    year: 2023,
    category: "warhammer",
    available: true,
  },
];

export const categories = [
  {
    id: "warhammer",
    name: "Warhammer 40K/AoS",
    description: "Games Workshop miniatures and characters",
  },
  {
    id: "75mm",
    name: "75mm Scale",
    description: "Large scale display miniatures and busts",
  },
  {
    id: "32mm",
    name: "32mm Scale",
    description: "Standard gaming scale fantasy and sci-fi",
  },
  {
    id: "28mm",
    name: "28mm Scale",
    description: "Classic tabletop gaming miniatures",
  },
  {
    id: "busts",
    name: "Busts & Display",
    description: "Portrait busts and display pieces",
  },
  {
    id: "vehicles",
    name: "Vehicles",
    description: "Tanks, mechs, and other vehicles",
  },
] as const;
