export const CONSTANT_SLOT_IDS = [
  "re-owner-ravi",
  "re-owner-rocky",
  "re-showroom-front",
  "re-showroom-interior-1",
  "re-showroom-interior-2",
  "re-showroom-interior-3",
];

export const COVER_SLOT_IDS = [
  "re-hero-cover",
  "re-edit-glass",
  "re-edit-kitchen",
  "re-edit-plywood",
  "re-look-kitchen",
  "re-look-interiors",
  "re-look-hardware",
  "cat-glass-work",
  "cat-plywood",
  "cat-laminates",
  "cat-louvers-panels",
  "cat-handles-locks",
  "cat-modular-kitchen",
  "cat-railings",
  "cat-doors",
  "cat-bath-accessories",
  "cat-interiors-acp-lights",
  "glass-railing-craft",
  "plywood-laminate-studio",
  "modular-kitchen-studio",
  "hardware-locks-collection",
  "doors-interiors-edit",
];

export function isPermanentCoverOrShopSlot(slotId) {
  if (!slotId) return false;
  return (
    CONSTANT_SLOT_IDS.includes(slotId) ||
    COVER_SLOT_IDS.includes(slotId) ||
    slotId.startsWith("col-")
  );
}

export const DEFAULT_RAIL_CARDS = [
  {
    id: "re-rail-glass",
    badge: "Since 1990",
    title: "Best Glass Work in Burhar",
    subtitle: "Toughened, Fluted & Mirror Glass",
    category: "glass-work",
    image: "/opt/glass-work.webp",
  },
  {
    id: "re-rail-kitchen",
    badge: "Top Seller #5",
    title: "Sleek & Hettich Kitchens",
    subtitle: "Modular Kitchen Studio",
    category: "modular-kitchen",
    image: "/modular kithen image.jpeg",
  },
  {
    id: "re-rail-handles",
    badge: "Top Seller #4",
    title: "Designer Door & Cabinet Handles",
    subtitle: "PVD Gold, Black & Rose Gold",
    category: "handles-locks",
    image: "/opt/handle.webp",
  },
  {
    id: "re-rail-plywood",
    badge: "Top Seller #1",
    title: "Century & Greenply Plywood",
    subtitle: "Black Cobra, JMJ, Red Teak & Pearl",
    category: "plywood",
    image: "/opt/plywood.webp",
  },
  {
    id: "re-rail-louvers",
    badge: "Top Seller #3",
    title: "Charcoal Louvers & PVC Panels",
    subtitle: "Architectural Feature Walls",
    category: "louvers-panels",
    image: "/opt/louvers-panels.webp",
  },
  {
    id: "re-rail-locks",
    badge: "Security",
    title: "Mortise Locks & Door Sets",
    subtitle: "Pearl, Godrej & Dorset",
    category: "handles-locks",
    image: "/opt/dorset.webp",
  },
];
