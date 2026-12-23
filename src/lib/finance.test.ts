import { describe, expect, it } from "vitest";
import { emptyQuantities } from "../data/items";
import { calculateDistribution } from "./finance";
import { renderAnnouncement } from "./template";

describe("calculateDistribution", () => {
  it("calculates item totals, equal shares, and the undistributed remainder", () => {
    const quantities = { ...emptyQuantities, "salvaged-earring": 2, "salvaged-ring": 1 };

    expect(calculateDistribution(quantities, 3, 10)).toEqual({
      total: 28_000,
      memberCount: 3,
      share: 9_330,
      remainder: 10,
      distributionPool: 28_000,
      guildFund: 10,
      bonusPercentage: 100,
      itemTotals: {
        "salvaged-earring": 20_000,
        "salvaged-necklace": 0,
        "salvaged-ring": 8_000,
        "salvaged-bracelet": 0,
        "extravagant-salvaged-earring": 0,
        "extravagant-salvaged-necklace": 0,
        "extravagant-salvaged-ring": 0,
        "extravagant-salvaged-bracelet": 0,
      },
    });
  });

  it("rounds each member's share down to the selected unit", () => {
    const quantities = { ...emptyQuantities, "salvaged-earring": 1 };

    expect(calculateDistribution(quantities, 3, 100).share).toBe(3_300);
    expect(calculateDistribution(quantities, 3, 1000).share).toBe(3_000);
  });

  it("treats a non-positive member count as one", () => {
    expect(calculateDistribution(emptyQuantities, 0, 10).memberCount).toBe(1);
  });

  it("moves the non-bonus portion and rounding remainder to guild funds", () => {
    const quantities = { ...emptyQuantities, "salvaged-earring": 1 };
    const distribution = calculateDistribution(quantities, 3, 100, 70);

    expect(distribution.distributionPool).toBe(7_000);
    expect(distribution.share).toBe(2_300);
    expect(distribution.guildFund).toBe(3_100);
  });
});

describe("renderAnnouncement", () => {
  it("replaces known placeholders and preserves unknown placeholders", () => {
    const quantities = { ...emptyQuantities, "salvaged-earring": 2 };
    const distribution = calculateDistribution(quantities, 2, 10);

    expect(
      renderAnnouncement(
        "{total-price} / {salvaged-earring-count} / {missing-token}",
        quantities,
        distribution,
        10,
      ),
    ).toBe("20,000 / 2 / {missing-token}");
  });
});
