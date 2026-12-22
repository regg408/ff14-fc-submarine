export type ItemId =
  | "salvaged-earring"
  | "salvaged-necklace"
  | "salvaged-ring"
  | "salvaged-bracelet"
  | "extravagant-salvaged-earring"
  | "extravagant-salvaged-necklace"
  | "extravagant-salvaged-ring"
  | "extravagant-salvaged-bracelet";

export interface SalvagedItem {
  id: ItemId;
  name: string;
  unitPrice: number;
}

export type ItemQuantities = Record<ItemId, number>;
