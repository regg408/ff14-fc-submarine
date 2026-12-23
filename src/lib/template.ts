import { salvagedItems } from "../data/items";
import type { Distribution, RoundingUnit } from "./finance";
import type { ItemQuantities } from "../types/items";

export const defaultAnnouncementTemplate = `## 潛水艇收益分配

- **總收益：** {total-price} gil
- **分紅比例：** {bonus-percentage}%
- **分紅池：** {distribution-pool} gil
- **分配人數：** {member-count} 人
- **每人可領：** {share-price} gil
- **公會資金：** {guild-fund} gil（包含未分紅及捨去餘額）

### 打撈明細

| 物品 | 單價 | 數量 | 小計 |
| :--- | ---: | ---: | ---: |
${salvagedItems
  .map(
    (item) =>
      `| ${item.name} | {${item.id}-price} | {${item.id}-count} | {${item.id}-total-price} |`,
  )
  .join("\n")}`;

export function createTemplateValues(
  quantities: ItemQuantities,
  distribution: Distribution,
  roundingUnit: RoundingUnit,
): Record<string, string> {
  const values: Record<string, string> = {
    "total-price": formatGil(distribution.total),
    "member-count": String(distribution.memberCount),
    "share-price": formatGil(distribution.share),
    "remaining-price": formatGil(distribution.remainder),
    "guild-fund": formatGil(distribution.guildFund),
    "distribution-pool": formatGil(distribution.distributionPool),
    "bonus-percentage": String(distribution.bonusPercentage),
    "rounding-unit": formatGil(roundingUnit),
  };

  for (const item of salvagedItems) {
    values[`${item.id}-price`] = formatGil(item.unitPrice);
    values[`${item.id}-count`] = String(quantities[item.id]);
    values[`${item.id}-total-price`] = formatGil(distribution.itemTotals[item.id]);
  }

  return values;
}

export function renderAnnouncement(
  template: string,
  quantities: ItemQuantities,
  distribution: Distribution,
  roundingUnit: RoundingUnit,
): string {
  const values = createTemplateValues(quantities, distribution, roundingUnit);
  return template.replace(/\{([^{}]+)\}/g, (placeholder, key: string) =>
    Object.hasOwn(values, key) ? values[key] : placeholder,
  );
}

function formatGil(amount: number): string {
  return new Intl.NumberFormat("en-US").format(amount);
}
