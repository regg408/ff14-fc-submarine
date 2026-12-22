import { PackageOpen } from "lucide-react";
import { salvagedItems } from "../data/items";
import type { ItemQuantities } from "../types/items";

interface ItemTableProps {
  quantities: ItemQuantities;
  onQuantityChange: (itemId: keyof ItemQuantities, quantity: number) => void;
}

function formatGil(amount: number): string {
  return new Intl.NumberFormat("en-US").format(amount);
}

export function ItemTable({ quantities, onQuantityChange }: ItemTableProps) {
  return (
    <section className="panel overflow-hidden">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-7">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-500">
            <PackageOpen size={16} className="text-teal-600" />
            打撈清單
          </div>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900">本次收益物品</h2>
        </div>
        <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-700">
          {salvagedItems.length} 種物品
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-slate-50/80 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-5 py-3.5 sm:px-7">物品名稱</th>
              <th className="px-4 py-3.5 text-right">單價</th>
              <th className="px-4 py-3.5 text-center">數量</th>
              <th className="px-5 py-3.5 text-right sm:px-7">小計</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {salvagedItems.map((item) => (
              <tr key={item.id} className="transition-colors hover:bg-slate-50/70">
                <td className="px-5 py-3.5 sm:px-7">
                  <div className="flex items-center gap-3 font-semibold text-slate-800">
                    <img
                      className="item-icon size-10 shrink-0 rounded-xl border border-slate-100 bg-slate-50 p-1 object-contain"
                      src={`./images/${item.id}.png`}
                      alt={item.name}
                      width="40"
                      height="40"
                      loading="lazy"
                    />
                    {item.name}
                  </div>
                </td>
                <td className="px-4 py-3.5 text-right tabular-nums text-slate-500">
                  {formatGil(item.unitPrice)}
                </td>
                <td className="px-4 py-3.5 text-center">
                  <input
                    aria-label={`${item.name} 數量`}
                    className="quantity-input"
                    type="number"
                    min="0"
                    step="1"
                    value={quantities[item.id]}
                    onChange={(event) => {
                      const nextValue = Number(event.currentTarget.value);
                      onQuantityChange(
                        item.id,
                        Number.isFinite(nextValue) ? Math.max(0, Math.floor(nextValue)) : 0,
                      );
                    }}
                  />
                </td>
                <td className="px-5 py-3.5 text-right font-semibold tabular-nums text-slate-800 sm:px-7">
                  {formatGil(item.unitPrice * quantities[item.id])}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
