import { useMemo, useState } from "react";
import { Anchor, Coins, Sparkles, WalletCards } from "lucide-react";
import { AnnouncementPanel } from "./components/AnnouncementPanel";
import { DistributionSettings } from "./components/DistributionSettings";
import { ItemTable } from "./components/ItemTable";
import { ThemeSwitcher } from "./components/ThemeSwitcher";
import { emptyQuantities } from "./data/items";
import { useAnnouncementTemplate } from "./hooks/useAnnouncementTemplate";
import { useTheme } from "./hooks/useTheme";
import { calculateDistribution, type RoundingUnit } from "./lib/finance";
import { renderAnnouncement } from "./lib/template";
import type { ItemQuantities } from "./types/items";

function formatGil(amount: number): string {
  return new Intl.NumberFormat("en-US").format(amount);
}

export default function App() {
  const { preference, setPreference } = useTheme();
  const [quantities, setQuantities] = useState<ItemQuantities>(emptyQuantities);
  const [memberCount, setMemberCount] = useState(4);
  const [roundingUnit, setRoundingUnit] = useState<RoundingUnit>(10);
  const [bonusPercentage, setBonusPercentage] = useState(50);
  const { template, setTemplate } = useAnnouncementTemplate();
  const [generatedReport, setGeneratedReport] = useState<string | null>(null);

  const distribution = useMemo(
    () => calculateDistribution(quantities, memberCount, roundingUnit, bonusPercentage),
    [quantities, memberCount, roundingUnit, bonusPercentage],
  );

  function updateQuantity(itemId: keyof ItemQuantities, quantity: number) {
    setQuantities((current) => ({ ...current, [itemId]: quantity }));
    setGeneratedReport(null);
  }

  function generateReport() {
    setGeneratedReport(renderAnnouncement(template, quantities, distribution, roundingUnit));
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-white/70 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#" className="flex items-center gap-3" aria-label="潛水艇收益分配所首頁">
            <span className="flex size-10 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-lg shadow-teal-600/20">
              <Anchor size={21} strokeWidth={2.2} />
            </span>
            <span>
              <span className="block text-sm font-extrabold tracking-tight text-slate-900">
                潛水艇收益分配所
              </span>
              <span className="mt-0.5 block text-[11px] font-medium tracking-wide text-slate-400">
                FREE COMPANY VOYAGE LEDGER
              </span>
            </span>
          </a>
          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 rounded-full border border-teal-100 bg-teal-50/70 px-3 py-1.5 text-xs font-semibold text-teal-700 md:flex">
              <Sparkles size={13} />
              航海收益管理
            </span>
            <ThemeSwitcher preference={preference} onPreferenceChange={setPreference} />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 pb-16 pt-9 sm:px-8 sm:pt-12">
        <div className="mb-8 max-w-2xl">
          <p className="mb-2 text-sm font-bold tracking-wide text-teal-700">
            FREE COMPANY · TREASURE REPORT
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            這趟航行，收穫如何？
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base">
            填入打撈物品與分配人數，快速算出每人可領金額，生成一份可以直接貼到公會公告的報告。
          </p>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SummaryCard
            label="本次總收益"
            amount={distribution.total}
            icon={<Coins size={18} />}
            tone="teal"
          />
          <SummaryCard
            label={`每人可領 · ${distribution.memberCount} 人`}
            amount={distribution.share}
            icon={<WalletCards size={18} />}
            tone="blue"
          />
          <SummaryCard
            label="公會資金"
            amount={distribution.guildFund}
            icon={<Anchor size={18} />}
            tone="amber"
          />
          <SummaryCard
            label={`分紅比例 · ${distribution.bonusPercentage}%`}
            amount={distribution.distributionPool}
            icon={<Sparkles size={18} />}
            tone="teal"
          />
        </div>

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(300px,0.8fr)]">
          <ItemTable quantities={quantities} onQuantityChange={updateQuantity} />
          <DistributionSettings
            memberCount={memberCount}
            roundingUnit={roundingUnit}
            bonusPercentage={bonusPercentage}
            onMemberCountChange={(count) => {
              setMemberCount(count);
              setGeneratedReport(null);
            }}
            onRoundingUnitChange={(unit) => {
              setRoundingUnit(unit);
              setGeneratedReport(null);
            }}
            onBonusPercentageChange={(percentage) => {
              setBonusPercentage(percentage);
              setGeneratedReport(null);
            }}
          />
        </div>

        <div className="mt-5">
          <AnnouncementPanel
            template={template}
            onTemplateChange={(nextTemplate) => {
              setTemplate(nextTemplate);
              setGeneratedReport(null);
            }}
            generatedReport={generatedReport}
            onGenerate={generateReport}
          />
        </div>

        <footer className="mt-8 text-center text-xs text-slate-400">
          金額依照輸入數量計算，請於發布前確認物品數量與公會分配規則。
        </footer>
      </main>
    </div>
  );
}

interface SummaryCardProps {
  label: string;
  amount: number;
  icon: React.ReactNode;
  tone: "teal" | "blue" | "amber";
}

function SummaryCard({ label, amount, icon, tone }: SummaryCardProps) {
  const toneClass = {
    teal: "bg-teal-50 text-teal-700",
    blue: "bg-blue-50 text-blue-700",
    amber: "bg-amber-50 text-amber-700",
  }[tone];

  return (
    <section className="panel flex items-center gap-4 px-5 py-5 sm:px-6">
      <span className={`flex size-11 shrink-0 items-center justify-center rounded-2xl ${toneClass}`}>
        {icon}
      </span>
      <div className="min-w-0">
        <div className="text-xs font-semibold text-slate-500">{label}</div>
        <div className="mt-1 flex items-baseline gap-1.5">
          <span className="truncate text-2xl font-extrabold tracking-tight tabular-nums text-slate-900">
            {formatGil(amount)}
          </span>
          <span className="text-xs font-semibold text-slate-400">gil</span>
        </div>
      </div>
    </section>
  );
}
