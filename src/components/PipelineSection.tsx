import React from "react";
import { ArrowRight, CheckCircle2, Workflow } from "lucide-react";
import { AccentColor, PIPELINE_STAGES } from "../data/uagData";

const STAGE_STYLES: Record<AccentColor, { border: string; pill: string; num: string }> = {
  cyan: {
    border: "border-cyan-400/35 hover:border-cyan-400/65",
    pill: "border-cyan-400/40 bg-cyan-400/10 text-cyan-300",
    num: "text-cyan-300",
  },
  indigo: {
    border: "border-indigo-400/35 hover:border-indigo-400/65",
    pill: "border-indigo-400/40 bg-indigo-400/10 text-indigo-300",
    num: "text-indigo-300",
  },
  amber: {
    border: "border-amber-400/35 hover:border-amber-400/65",
    pill: "border-amber-400/40 bg-amber-400/10 text-amber-300",
    num: "text-amber-300",
  },
  emerald: {
    border: "border-emerald-400/35 hover:border-emerald-400/65",
    pill: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
    num: "text-emerald-300",
  },
  crimson: {
    border: "border-rose-500/35 hover:border-rose-500/65",
    pill: "border-rose-500/40 bg-rose-500/10 text-rose-300",
    num: "text-rose-300",
  },
};

export const PipelineSection: React.FC = () => {
  return (
    <section id="pipeline" className="py-20 sm:py-24 border-b border-slate-400/10 bg-[#0B1120]/45">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-emerald-400">
              <Workflow className="h-3.5 w-3.5" />
              4-Stage Deterministic Pipeline
            </div>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
              Isolate. Shadow-Test. Authorize. Execute Safely.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Your execution plane never trusts raw LLM output—only short-lived cryptographic proof backed by
              shadow validation and targeted compensating rollback.
            </p>
          </div>

          <div className="font-mono text-xs text-slate-400">
            Per-phase telemetry: <span className="text-cyan-300">detection_ms</span> ·{" "}
            <span className="text-indigo-300">diagnosis_ms</span> ·{" "}
            <span className="text-amber-300">authorization_ms</span> ·{" "}
            <span className="text-emerald-300">execution_ms</span>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {PIPELINE_STAGES.map((stage, idx) => {
            const style = STAGE_STYLES[stage.accent];
            return (
              <div key={stage.num} className="relative flex flex-col">
                <div
                  className={`glass-card flex h-full flex-col justify-between rounded-2xl border p-5 transition ${style.border}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`font-mono text-2xl font-extrabold ${style.num}`}>{stage.num}</span>
                      <span className="rounded-md border border-slate-400/20 bg-slate-950/70 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-300">
                        {stage.layer}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-slate-50">{stage.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{stage.detail}</p>

                    <ul className="mt-4 space-y-2 border-t border-slate-400/15 pt-4">
                      {stage.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2 text-xs text-slate-200">
                          <CheckCircle2 className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${style.num}`} />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5">
                    <span
                      className={`inline-flex w-full items-center justify-center rounded-lg border px-3 py-1.5 font-mono text-[11px] font-semibold tracking-wide ${style.pill}`}
                    >
                      {stage.badge}
                    </span>
                  </div>
                </div>

                {idx < PIPELINE_STAGES.length - 1 && (
                  <div className="pointer-events-none hidden xl:flex absolute -right-4 top-1/2 z-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-400/25 bg-[#050814] p-1 text-slate-400">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
