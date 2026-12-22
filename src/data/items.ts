import type { ItemId, ItemQuantities, SalvagedItem } from "../types/items";

export const salvagedItems: SalvagedItem[] = [
  { id: "salvaged-earring", name: "沉船耳飾", unitPrice: 10_000 },
  { id: "salvaged-necklace", name: "沉船項鍊", unitPrice: 13_000 },
  { id: "salvaged-ring", name: "沉船戒指", unitPrice: 8_000 },
  { id: "salvaged-bracelet", name: "沉船手鐲", unitPrice: 9_000 },
  {
    id: "extravagant-salvaged-earring",
    name: "上等沉船耳飾",
    unitPrice: 30_000,
  },
  {
    id: "extravagant-salvaged-necklace",
    name: "上等沉船項鍊",
    unitPrice: 34_500,
  },
  {
    id: "extravagant-salvaged-ring",
    name: "上等沉船戒指",
    unitPrice: 27_000,
  },
  {
    id: "extravagant-salvaged-bracelet",
    name: "上等沉船手鐲",
    unitPrice: 28_500,
  },
];

export const itemIds = salvagedItems.map((item) => item.id);

export const emptyQuantities: ItemQuantities = Object.fromEntries(
  itemIds.map((id) => [id, 0]),
) as Record<ItemId, number>;
