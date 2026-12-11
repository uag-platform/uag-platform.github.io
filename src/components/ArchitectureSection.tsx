import React, { useState } from "react";
import { Cpu, Layers, Lock, ShieldAlert, ShieldCheck } from "lucide-react";
import { ARCHITECTURE_LAYERS, AUTONOMY_LEVELS, AccentColor } from "../data/uagData";

const BADGE_CLASSES: Record<AccentColor, string> = {
  cyan: "border-cyan-400/40 bg-cyan-400/10 text-cyan-300",
  indigo: "border-indigo-400/40 bg-indigo-400/10 text-indigo-300",
  amber: "border-amber-400/40 bg-amber-400/10 text-amber-300",
  emerald: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
  crimson: "border-rose-500/40 bg-rose-500/10 text-rose-300",
};

const BORDER_ACTIVE: Record<AccentColor, string> = {
  cyan: "border-cyan-400/60 bg-slate-900/95 shadow-[0_0_24px_rgba(34,211,238,0.12)]",
  indigo: "border-indigo-400/60 bg-slate-900/95 shadow-[0_0_24px_rgba(99,102,241,0.14)]",
  amber: "border-amber-400/60 bg-slate-900/95 shadow-[0_0_24px_rgba(245,158,11,0.12)]",
  emerald: "border-emerald-400/60 bg-slate-900/95 shadow-[0_0_24px_rgba(16,185,129,0.14)]",
  crimson: "border-rose-500/60 bg-slate-900/95 shadow-[0_0_24px_rgba(244,63,94,0.14)]",
};

export const ArchitectureSection: React.FC = () => {
  const [selectedLayerId, setSelectedLayerId] = useState<number>(5);
  const activeLayer =
    ARCHITECTURE_LAYERS.find((layer) => layer.id === selectedLayerId) ?? ARCHITECTURE_LAYERS[4];

  return (
    <section id="architecture" className="py-20 sm:py-24 border-b border-slate-400/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-cyan-300">
            <Layers className="h-3.5 w-3.5" />
            5-Layer Security Architecture
          </div>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
            Separation of Probabilistic AI &amp; Deterministic Authority
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            Core governance modules contain zero domain hardcoding. Probabilistic AI operations in Layers 1–3
            can diagnose, simulate, and propose—but can never execute without cryptographic authorization from
            out-of-band Layers 4–5.
          </p>
        </div>

        {/* Separation Banner */}
        <div className="mt-8 grid gap-3 rounded-2xl border border-slate-400/20 bg-[#0B1120]/90 p-4 lg:grid-cols-11 lg:items-center">
          <div className="lg:col-span-4 rounded-xl border border-amber-400/30 bg-amber-500/10 p-4">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold text-amber-300">
              <Cpu className="h-4 w-4" />
              LAYERS 1–3 · PROBABILISTIC AI
            </div>
            <p className="mt-1.5 text-xs text-slate-300">
              Untrusted principal: telemetry ingestion, digital twin simulation, and 8 mutually untrusted
              reasoning agents. Zero direct infra secrets.
            </p>
          </div>

          <div className="lg:col-span-3 flex flex-col items-center justify-center py-2 text-center">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/45 bg-cyan-400/10 px-3 py-1 font-mono text-[11px] font-semibold text-cyan-300">
              <Lock className="h-3.5 w-3.5" />
              CRYPTOGRAPHIC BOUNDARY
            </div>
            <span className="mt-1.5 font-mono text-[11px] text-slate-400">
              Ed25519 Grants · mTLS · SPIFFE SVID
            </span>
          </div>

          <div className="lg:col-span-4 rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-4">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-300">
              <ShieldCheck className="h-4 w-4" />
              LAYERS 4–5 · DETERMINISTIC CONTROL
            </div>
            <p className="mt-1.5 text-xs text-slate-300">
              Out-of-band Reference Monitor &amp; least-privilege Controlled Executor holding only the Monitor’s
              pinned Ed25519 public key.
            </p>
          </div>
        </div>

        {/* Interactive 5-Layer Explorer */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Layer Selector List */}
          <div className="space-y-2.5 lg:col-span-5">
            {ARCHITECTURE_LAYERS.map((layer) => {
              const isSelected = layer.id === activeLayer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setSelectedLayerId(layer.id)}
                  className={`w-full text-left rounded-xl border p-4 transition ${
                    isSelected
                      ? BORDER_ACTIVE[layer.accent]
                      : "border-slate-400/15 bg-slate-900/45 hover:border-slate-400/35 hover:bg-slate-900/75"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold ${
                          BADGE_CLASSES[layer.accent]
                        }`}
                      >
                        {layer.code}
                      </span>
                      <span className="text-sm font-bold text-slate-100">{layer.title}</span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      {layer.zone === "deterministic" ? "Control" : "AI / Data"}
                    </span>
                  </div>
                  <div className="mt-1.5 font-mono text-xs text-slate-400">{layer.module}</div>
                </button>
              );
            })}
          </div>

          {/* Layer Details Inspector */}
          <div className="glass-card-strong rounded-2xl p-6 sm:p-8 lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`rounded-full border px-3 py-1 font-mono text-xs font-semibold ${
                    BADGE_CLASSES[activeLayer.accent]
                  }`}
                >
                  {activeLayer.code} · {activeLayer.zoneLabel}
                </span>
                <code className="rounded-md border border-slate-400/20 bg-slate-950/70 px-2.5 py-1 font-mono text-xs text-cyan-300">
                  {activeLayer.module}
                </code>
              </div>

              <h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-50">
                {activeLayer.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{activeLayer.summary}</p>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Core Components
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {activeLayer.components.map((comp) => (
                      <li key={comp} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                        <span>{comp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Security Invariants
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {activeLayer.guarantees.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200">
                        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-slate-400/20 bg-slate-950/70 px-4 py-3 flex items-start gap-3">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
              <div className="text-xs text-slate-300">
                <span className="font-mono font-semibold text-slate-100">Trust Boundary: </span>
                {activeLayer.trustBoundary}
              </div>
            </div>
          </div>
        </div>

        {/* Autonomy Levels L0-L5 Strip */}
        <div className="mt-12">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-100">Bounded Autonomy Levels (L0–L5)</h3>
              <p className="text-xs text-slate-400">
                Explicit runtime authority enforced by Layer 5 PolicyEngine, paired with an independent{" "}
                <code className="text-rose-300">SAFE_MODE</code> kill switch and{" "}
                <code className="text-cyan-300">IndependentFallbackController</code>.
              </p>
            </div>
            <div className="inline-flex items-center gap-1.5 self-start rounded-lg border border-rose-500/35 bg-rose-500/10 px-3 py-1.5 font-mono text-[11px] text-rose-300">
              <ShieldAlert className="h-3.5 w-3.5" />
              SAFE_MODE freezes all AI writes
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {AUTONOMY_LEVELS.map((lvl) => (
              <div
                key={lvl.level}
                className={`rounded-xl border p-3.5 transition ${
                  lvl.highlight
                    ? "border-cyan-400/45 bg-cyan-400/[0.06]"
                    : "border-slate-400/15 bg-slate-900/50"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-bold text-cyan-300">{lvl.level}</span>
                  {lvl.badge && (
                    <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-emerald-300">
                      {lvl.badge}
                    </span>
                  )}
                </div>
                <div className="mt-1 text-xs font-bold text-slate-100">{lvl.name}</div>
                <div className="mt-1 text-[11px] leading-snug text-slate-300">{lvl.authority}</div>
                <div className="mt-2.5 border-t border-slate-400/15 pt-2 font-mono text-[10px] leading-relaxed text-slate-400">
                  {lvl.actions}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
