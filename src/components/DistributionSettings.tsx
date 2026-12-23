import { UsersRound } from "lucide-react";
import type { RoundingUnit } from "../lib/finance";

interface DistributionSettingsProps {
  memberCount: number;
  roundingUnit: RoundingUnit;
  bonusPercentage: number;
  onMemberCountChange: (count: number) => void;
  onRoundingUnitChange: (unit: RoundingUnit) => void;
  onBonusPercentageChange: (percentage: number) => void;
}

const roundingOptions: { unit: RoundingUnit; label: string }[] = [
  { unit: 10, label: "十位" },
  { unit: 100, label: "百位" },
  { unit: 1000, label: "千位" },
];

export function DistributionSettings({
  memberCount,
  roundingUnit,
  bonusPercentage,
  onMemberCountChange,
  onRoundingUnitChange,
  onBonusPercentageChange,
}: DistributionSettingsProps) {
  return (
    <section className="panel p-5 sm:p-6">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-500">
        <UsersRound size={16} className="text-teal-600" />
        分配設定
      </div>
      <label htmlFor="member-count" className="mt-5 block text-sm font-semibold text-slate-800">
        參與分配人數
      </label>
      <div className="relative mt-2">
        <input
          id="member-count"
          className="field-input pr-14"
          type="number"
          min="1"
          step="1"
          value={memberCount}
          onChange={(event) => {
            const nextValue = Number(event.currentTarget.value);
            onMemberCountChange(Number.isFinite(nextValue) ? Math.max(1, Math.floor(nextValue)) : 1);
          }}
        />
        <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm text-slate-400">
          人
        </span>
      </div>
      <label htmlFor="bonus-percentage" className="mt-5 block text-sm font-semibold text-slate-800">
        分紅比例
      </label>
      <div className="relative mt-2">
        <input
          id="bonus-percentage"
          className="field-input pr-14"
          type="number"
          min="0"
          max="100"
          step="1"
          value={bonusPercentage}
          onChange={(event) => {
            const nextValue = Number(event.currentTarget.value);
            onBonusPercentageChange(
              Number.isFinite(nextValue) ? Math.min(100, Math.max(0, nextValue)) : 0,
            );
          }}
        />
        <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm text-slate-400">
          %
        </span>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-slate-400">
        剩餘 {(100 - bonusPercentage).toLocaleString("en-US")}% 作為公會資金。
      </p>
      <div className="mt-5">
        <div className="text-sm font-semibold text-slate-800">每人金額進位方式</div>
        <div className="mt-2 grid grid-cols-3 gap-2">
          {roundingOptions.map(({ unit, label }) => (
            <button
              key={unit}
              type="button"
              aria-pressed={roundingUnit === unit}
              className={`rounding-option ${roundingUnit === unit ? "rounding-option-active" : ""}`}
              onClick={() => onRoundingUnitChange(unit)}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs leading-relaxed text-slate-400">
          每人分配金額無條件捨去至所選位數，差額會列為未分配餘額。
        </p>
      </div>
    </section>
  );
}
