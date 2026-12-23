import { useState } from "react";
import { Check, Clipboard, FileText, WandSparkles } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { salvagedItems } from "../data/items";

interface AnnouncementPanelProps {
  template: string;
  onTemplateChange: (template: string) => void;
  generatedReport: string | null;
  onGenerate: () => void;
}

export function AnnouncementPanel({
  template,
  onTemplateChange,
  generatedReport,
  onGenerate,
}: AnnouncementPanelProps) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const previewContent = generatedReport ?? template;

  async function copyReport() {
    if (!generatedReport) return;
    try {
      await navigator.clipboard.writeText(generatedReport);
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), 1800);
    } catch {
      setCopyState("error");
    }
  }

  return (
    <section className="panel overflow-hidden">
      <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-500">
            <FileText size={16} className="text-teal-600" />
            公告產生器
          </div>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900">自訂分配公告</h2>
        </div>
        <div className="flex gap-2">
          {generatedReport && (
            <button type="button" className="button-secondary" onClick={copyReport}>
              {copyState === "copied" ? <Check size={16} /> : <Clipboard size={16} />}
              {copyState === "copied" ? "已複製" : "複製公告"}
            </button>
          )}
          <button type="button" className="button-primary" onClick={onGenerate}>
            <WandSparkles size={16} />
            生成公告
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-2">
        <div className="border-b border-slate-100 p-5 lg:border-b-0 lg:border-r sm:p-7">
          <div className="mb-3 flex items-center justify-between">
            <label htmlFor="announcement-template" className="text-sm font-semibold text-slate-700">
              Markdown 模板
            </label>
            <span className="text-xs text-slate-400">支援 Markdown</span>
          </div>
          <textarea
            id="announcement-template"
            className="template-input"
            value={template}
            onChange={(event) => onTemplateChange(event.currentTarget.value)}
            spellCheck={false}
          />
          <details className="mt-4 rounded-xl bg-slate-50 px-4 py-3">
            <summary className="cursor-pointer text-xs font-semibold text-slate-600">
              可用的字串模板
            </summary>
            <div className="mt-3 space-y-4 text-xs leading-relaxed text-slate-500">
              <p>
                通用：<code>{"{total-price}"}</code>、<code>{"{member-count}"}</code>、
                <code>{"{share-price}"}</code>、<code>{"{remaining-price}"}</code>、
                <code>{"{guild-fund}"}</code>、<code>{"{distribution-pool}"}</code>、
                <code>{"{bonus-percentage}"}</code>、<code>{"{rounding-unit}"}</code>
              </p>
              <div className="space-y-2">
                {salvagedItems.map((item) => (
                  <div
                    key={item.id}
                    className="template-item-card rounded-lg border border-slate-200/70 bg-white/60 px-3 py-2"
                  >
                    <div className="template-item-name mb-1.5 font-medium text-slate-700">
                      {item.name} <code>{item.id}</code>
                    </div>
                    <div className="template-item-fields flex flex-wrap gap-x-3 gap-y-1">
                      <span>
                        單價 <code>{`{${item.id}-price}`}</code>
                      </span>
                      <span>
                        數量 <code>{`{${item.id}-count}`}</code>
                      </span>
                      <span>
                        總價 <code>{`{${item.id}-total-price}`}</code>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </details>
          {copyState === "error" && (
            <p role="alert" className="mt-3 text-sm text-rose-600">
              複製失敗，請確認瀏覽器剪貼簿權限後再試。
            </p>
          )}
        </div>

        <div className="p-5 sm:p-7">
          <div className="mb-3 flex items-center justify-between">
            <div className="text-sm font-semibold text-slate-700">
              {generatedReport ? "公告預覽" : "模板預覽"}
            </div>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-500">
              {generatedReport ? "已套用數值" : "即時預覽"}
            </span>
          </div>
          <div className="markdown-preview">
            {previewContent.trim() ? (
              <ReactMarkdown remarkPlugins={[remarkGfm]}>{previewContent}</ReactMarkdown>
            ) : (
              <p className="text-sm text-slate-400">輸入模板後，預覽會顯示在這裡。</p>
            )}
          </div>
          {!generatedReport && (
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              生成前會先顯示模板預覽；按下「生成公告」後，預覽將替換為套用本次金額的報告。
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
