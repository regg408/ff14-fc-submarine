import { salvagedItems } from "../data/items";
import type { ItemId, ItemQuantities } from "../types/items";

export type RoundingUnit = 10 | 100 | 1000;

export interface Distribution {
  total: number;
  memberCount: number;
  share: number;
  remainder: number;
  itemTotals: Record<ItemId, number>;
}

export function calculateDistribution(
  quantities: ItemQuantities,
  memberCount: number,
  roundingUnit: RoundingUnit,
): Distribution {
  const itemTotals = Object.fromEntries(
    salvagedItems.map((item) => [
      item.id,
      item.unitPrice * Math.max(0, Math.floor(quantities[item.id] || 0)),
    ]),
  ) as Record<ItemId, number>;
  const total = Object.values(itemTotals).reduce((sum, itemTotal) => sum + itemTotal, 0);
  const validMemberCount = Math.max(1, Math.floor(memberCount));
  const share = Math.floor(total / validMemberCount / roundingUnit) * roundingUnit;

  return {
    total,
    memberCount: validMemberCount,
    share,
    remainder: total - share * validMemberCount,
    itemTotals,
  };
}
