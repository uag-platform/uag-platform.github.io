import React, { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";
import { QUICKSTART_TABS, QuickStartTab } from "../data/uagData";

export const QuickStartSection: React.FC = () => {
  const [activeTabId, setActiveTabId] = useState<QuickStartTab["id"]>("install");
  const [osMode, setOsMode] = useState<"bash" | "powershell">("bash");
  const [copied, setCopied] = useState(false);

  const activeTab = QUICKSTART_TABS.find((t) => t.id === activeTabId) ?? QUICKSTART_TABS[0];
  const commandText = activeTab.supportsOsToggle
    ? osMode === "bash"
      ? activeTab.commands.bash ?? ""
      : activeTab.commands.powershell ?? ""
    : activeTab.commands.default ?? "";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(commandText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="quickstart" className="py-20 sm:py-24 border-b border-slate-400/10 bg-[#0B1120]/45">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-cyan-300">
            <Terminal className="h-3.5 w-3.5" />
            Developer Quick Start
          </div>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
            Run UAG Locally in Under Two Minutes
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Offline deterministic reasoning works out of the box with zero API keys required—or plug in Gemini
            or OpenAI-compatible backends with <code className="text-cyan-300">UAG_LLM_PROVIDER</code>.
          </p>
        </div>

        <div className="mt-10 glass-card-strong overflow-hidden rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
          {/* Tabs Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-400/15 bg-[#050814]/85 px-4 py-3">
            <div className="flex flex-wrap gap-1.5">
              {QUICKSTART_TABS.map((tab) => {
                const active = tab.id === activeTab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTabId(tab.id)}
                    className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition ${
                      active
                        ? "border border-cyan-400/45 bg-cyan-400/15 text-cyan-200"
                        : "border border-transparent text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              {activeTab.supportsOsToggle && (
                <div className="flex rounded-lg border border-slate-400/20 bg-slate-900/80 p-0.5 font-mono text-[11px]">
                  <button
                    type="button"
                    onClick={() => setOsMode("bash")}
                    className={`rounded-md px-2.5 py-1 transition ${
                      osMode === "bash" ? "bg-slate-700 text-white" : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    Linux / macOS
                  </button>
                  <button
                    type="button"
                    onClick={() => setOsMode("powershell")}
                    className={`rounded-md px-2.5 py-1 transition ${
                      osMode === "powershell" ? "bg-slate-700 text-white" : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    PowerShell
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/25 bg-slate-900/80 px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
                aria-label="Copy command snippet"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-cyan-300" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Description */}
          <div className="border-b border-slate-400/10 bg-slate-900/50 px-5 py-2.5 text-xs text-slate-300">
            {activeTab.description}
          </div>

          {/* Code Body */}
          <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-slate-100">
            <code>{commandText}</code>
          </pre>
        </div>
      </div>
    </section>
  );
};
