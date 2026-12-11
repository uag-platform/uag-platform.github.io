import React from "react";
import { Boxes, Plug, Shield } from "lucide-react";
import { ADAPTERS_AND_POLICIES, AccentColor, PRODUCTION_CONNECTORS } from "../data/uagData";

const ACCENT_BORDER: Record<AccentColor, string> = {
  cyan: "border-cyan-400/35 text-cyan-300 bg-cyan-400/10",
  indigo: "border-indigo-400/35 text-indigo-300 bg-indigo-400/10",
  emerald: "border-emerald-400/35 text-emerald-300 bg-emerald-400/10",
  amber: "border-amber-400/35 text-amber-300 bg-amber-400/10",
  crimson: "border-rose-500/35 text-rose-300 bg-rose-500/10",
};

export const EcosystemSection: React.FC = () => {
  return (
    <section id="ecosystem" className="py-20 sm:py-24 border-b border-slate-400/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-cyan-300">
            <Boxes className="h-3.5 w-3.5" />
            Production Connectors &amp; Policy Adapters
          </div>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
            Keep Your Agents. Govern Every Real Infrastructure Plane.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Drop UAG directly in front of existing SRE, DevOps, and MCP tool workflows, and plug in sector
            rules or external OPA Rego / AWS Cedar engines without touching core governance invariants.
          </p>
        </div>

        {/* Connectors */}
        <div className="mt-10">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
            <Plug className="h-3.5 w-3.5 text-cyan-300" />
            Drop-In Infrastructure Connectors (uag.connectors)
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PRODUCTION_CONNECTORS.map((item) => (
              <div
                key={item.name}
                className="glass-card rounded-2xl p-5 flex flex-col justify-between transition hover:border-cyan-400/40"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-50">{item.name}</h3>
                    <span
                      className={`shrink-0 rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${
                        ACCENT_BORDER[item.accent]
                      }`}
                    >
                      {item.commandOrType}
                    </span>
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-slate-400">{item.module}</div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-300">{item.description}</p>
                </div>

                <ul className="mt-4 space-y-1.5 border-t border-slate-400/15 pt-3">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs text-slate-300">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-300" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Industry Adapters & Policy Engines */}
        <div className="mt-12">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
            <Shield className="h-3.5 w-3.5 text-emerald-400" />
            Industry Adapters, Policy Engines &amp; Workload Identity
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {ADAPTERS_AND_POLICIES.map((item) => (
              <div
                key={item.name}
                className="glass-card rounded-2xl p-5 flex flex-col justify-between transition hover:border-emerald-400/40"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-50">{item.name}</h3>
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${
                        ACCENT_BORDER[item.accent]
                      }`}
                    >
                      {item.commandOrType}
                    </span>
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-slate-400">{item.module}</div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-300">{item.description}</p>
                </div>

                <ul className="mt-4 space-y-1.5 border-t border-slate-400/15 pt-3">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs text-slate-300">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
