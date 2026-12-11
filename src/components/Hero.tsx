import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Lock,
  Play,
  ShieldAlert,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { SITE_CONFIG } from "../config/site";
import { HERO_METRICS, HERO_SCENARIOS } from "../data/uagData";

export const Hero: React.FC = () => {
  const [selectedId, setSelectedId] = useState<"injection" | "failover">("injection");
  const scenario = HERO_SCENARIOS.find((item) => item.id === selectedId) ?? HERO_SCENARIOS[0];
  const isDenied = scenario.status === "DENIED";

  return (
    <section className="relative overflow-hidden border-b border-slate-400/10 pt-14 pb-16 sm:pt-20 sm:pb-24">
      {/* Telemetry grid backdrop */}
      <div className="telemetry-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3.5 py-1.5 font-mono text-xs text-cyan-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#10B981]" />
              APACHE 2.0 OPEN-CORE · UAG-CORE v{SITE_CONFIG.version}
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.07]">
              Deterministic Governance &amp;{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Execution Firewall
              </span>{" "}
              for Enterprise AI Agents
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Prompt guardrails are not a security boundary. UAG treats every AI model as an untrusted
              principal behind an out-of-band, Ed25519-enforced{" "}
              <span className="font-semibold text-slate-100">Reference Monitor</span>, real shadow-clone
              validation, and verifiable EU DORA, NIS2, and AI Act audit bundles.
            </p>

            {/* Tagline pillars */}
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-sm font-semibold">
              <span className="text-cyan-300">Understand.</span>
              <span className="text-slate-500">·</span>
              <span className="text-emerald-400">Govern.</span>
              <span className="text-slate-500">·</span>
              <span className="text-indigo-300">Maintain.</span>
              <span className="text-slate-500">·</span>
              <span className="text-amber-300">Improve.</span>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/60 bg-gradient-to-r from-cyan-500/25 to-emerald-500/25 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(34,211,238,0.2)] transition hover:border-cyan-300 hover:from-cyan-500/35 hover:to-emerald-500/35"
              >
                Explore on GitHub
                <ExternalLink className="h-4 w-4 text-cyan-300" />
              </a>
              <a
                href="#video"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-5 py-3 text-sm font-semibold text-emerald-300 transition hover:border-emerald-300 hover:bg-emerald-500/25"
              >
                <Play className="h-4 w-4 fill-current" />
                Watch Overview Video
              </a>
              <a
                href="#quickstart"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-400/25 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-300/50 hover:text-white"
              >
                <Terminal className="h-4 w-4 text-cyan-300" />
                Quick Start
                <ArrowRight className="h-4 w-4 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Right Interactive Firewall Simulator */}
          <div className="lg:col-span-6">
            <div className="glass-card-strong relative overflow-hidden rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
              {/* Top window chrome + scenario switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-400/15 bg-[#0B1120]/90 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Layer 5 · ReferenceMonitor Boundary
                  </span>
                </div>

                <div className="flex rounded-lg border border-slate-400/15 bg-slate-950/70 p-0.5">
                  {HERO_SCENARIOS.map((item) => {
                    const active = item.id === scenario.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition ${
                          active
                            ? item.status === "DENIED"
                              ? "bg-rose-500/20 text-rose-300 border border-rose-500/40"
                              : "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                            : "text-slate-400 hover:text-slate-200 border border-transparent"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Scenario Metadata Banner */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-400/10 px-5 py-2.5 bg-slate-900/50">
                <span className="font-mono text-[11px] text-slate-300">{scenario.sourceLabel}</span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                    isDenied
                      ? "border border-rose-500/40 bg-rose-500/15 text-rose-300"
                      : "border border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                  }`}
                >
                  {isDenied ? <ShieldAlert className="h-3.5 w-3.5" /> : <ShieldCheck className="h-3.5 w-3.5" />}
                  {scenario.tag}
                </span>
              </div>

              {/* Terminal Trace */}
              <div className="space-y-2.5 px-5 py-4 font-mono text-xs leading-relaxed">
                {scenario.payloadLines.map((line, index) => {
                  const toneClass =
                    line.tone === "danger"
                      ? "bg-rose-500/10 text-rose-300 border-l-2 border-rose-500 pl-2.5 py-1 rounded-r"
                      : line.tone === "emerald"
                        ? "bg-emerald-500/10 text-emerald-300 border-l-2 border-emerald-400 pl-2.5 py-1 rounded-r"
                        : line.tone === "cyan"
                          ? "text-cyan-300"
                          : line.tone === "amber"
                            ? "text-amber-300"
                            : "text-slate-400";

                  return (
                    <div key={`${scenario.id}-${index}`} className={`break-words ${toneClass}`}>
                      {line.prefix && <span className="mr-2 text-slate-500 select-none">{line.prefix}</span>}
                      <span>{line.text}</span>
                    </div>
                  );
                })}
              </div>

              {/* Verification Checks */}
              <div className="border-t border-slate-400/15 bg-[#0B1120]/70 px-5 py-4 space-y-2">
                {scenario.checks.map((check) => (
                  <div key={check.label} className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-slate-300">{check.label}</span>
                    <span
                      className={`inline-flex items-center gap-1.5 font-mono text-[11px] font-medium ${
                        check.passed ? "text-emerald-400" : "text-rose-400"
                      }`}
                    >
                      {check.passed ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <Lock className="h-3.5 w-3.5" />
                      )}
                      {check.result}
                    </span>
                  </div>
                ))}

                {/* Final Verdict Bar */}
                <div
                  className={`mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 rounded-xl border px-3.5 py-2.5 ${
                    isDenied
                      ? "border-rose-500/35 bg-rose-500/10 text-rose-200"
                      : "border-emerald-500/35 bg-emerald-500/10 text-emerald-200"
                  }`}
                >
                  <span className="font-mono text-xs font-bold tracking-wide">{scenario.verdictCode}</span>
                  <span className="text-[11px] opacity-90">{scenario.verdictDetail}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="glass-card rounded-xl px-4 py-4 transition hover:border-cyan-400/35"
            >
              <div className="font-mono text-2xl font-bold tracking-tight text-slate-50">{metric.value}</div>
              <div className="mt-1 text-xs font-semibold text-cyan-300">{metric.label}</div>
              <div className="mt-0.5 text-[11px] text-slate-400">{metric.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
