import React, { useState } from "react";
import { CheckCircle2, ExternalLink, FileCheck2, Lock, Scale } from "lucide-react";
import { SITE_CONFIG } from "../config/site";
import { REGULATORY_MATRIX, RegulatoryRow } from "../data/uagData";

const FILTERS: ("All" | RegulatoryRow["regulation"])[] = [
  "All",
  "EU AI Act",
  "DORA",
  "NIS2",
  "GDPR",
  "CRA",
];

export const ComplianceSection: React.FC = () => {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const rows =
    filter === "All"
      ? REGULATORY_MATRIX
      : REGULATORY_MATRIX.filter((row) => row.regulation === filter);

  return (
    <section id="compliance" className="py-20 sm:py-24 border-b border-slate-400/10 bg-[#0B1120]/45">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-emerald-400">
              <Scale className="h-3.5 w-3.5" />
              EU Regulatory Alignment &amp; Offline Audit Proof
            </div>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
              Built-In Technical Traceability for DORA, NIS2 &amp; EU AI Act
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Every decision exports a tamper-evident, externally anchored{" "}
              <code className="text-cyan-300">uag-audit-bundle/v1</code> package that auditors can verify
              completely offline.
            </p>
          </div>

          <a
            href={SITE_CONFIG.links.regulatoryMatrix}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 self-start rounded-xl border border-slate-400/25 bg-slate-900/75 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/50 hover:text-white"
          >
            Full EU Regulatory Matrix
            <ExternalLink className="h-3.5 w-3.5 text-cyan-300" />
          </a>
        </div>

        {/* Offline Audit Bundle Showcase */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="glass-card-strong rounded-2xl overflow-hidden lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-400/15 bg-[#050814]/80 px-4 py-3">
                <div className="flex items-center gap-2 font-mono text-xs text-cyan-300">
                  <FileCheck2 className="h-4 w-4" />
                  uag-audit-bundle/v1 Verifier
                </div>
                <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                  OFFLINE READY
                </span>
              </div>
              <div className="p-5 font-mono text-xs space-y-2.5">
                <div className="text-slate-300 break-all">
                  <span className="text-slate-500">$ </span>
                  uag verify-bundle ./uag-audit-bundle.json --require-anchor --rekor-origin sigstore
                </div>
                <div className="text-emerald-400 flex items-center gap-2 pt-1">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  Ed25519 Monitor Signature Valid (pinned pubkey)
                </div>
                <div className="text-emerald-400 flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  Rekor SET, C2SP Checkpoint &amp; RFC 6962 Merkle Proof Valid
                </div>
                <div className="text-emerald-400 flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  SHA-256 Hash-Chained Ledger Intact (0 gaps)
                </div>
                <div className="mt-3 rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-3 py-2 text-emerald-200 font-bold">
                  STATUS: VERIFIED OFFLINE (uag-audit-bundle/v1)
                </div>
              </div>
            </div>

            <div className="border-t border-slate-400/15 bg-slate-950/60 px-5 py-3.5 text-[11px] leading-relaxed text-slate-400">
              <strong className="text-slate-200">Regulatory Notice:</strong> UAG implements technical controls
              and audit schemas aligned with EU frameworks. Software is provided “AS IS” under Apache 2.0 and
              does not constitute legal advice or automatic certification.
            </div>
          </div>

          {/* Filterable Matrix */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex flex-wrap gap-2 mb-4">
              {FILTERS.map((item) => {
                const active = item === filter;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFilter(item)}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition ${
                      active
                        ? "border-cyan-400/55 bg-cyan-400/15 text-cyan-200"
                        : "border-slate-400/20 bg-slate-900/60 text-slate-300 hover:border-slate-400/40 hover:text-white"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            <div className="space-y-3">
              {rows.map((row) => (
                <div
                  key={`${row.regulation}-${row.requirement}`}
                  className="glass-card rounded-xl p-4 transition hover:border-cyan-400/35"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md border border-emerald-400/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-300">
                        {row.regulation}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400">{row.citation}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {row.verifiedBy.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 rounded bg-slate-950/75 px-2 py-0.5 font-mono text-[10px] text-cyan-300 border border-slate-400/15"
                        >
                          <Lock className="h-2.5 w-2.5" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-2 text-sm font-semibold text-slate-100">{row.requirement}</div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">{row.control}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {row.modules.map((mod) => (
                      <code
                        key={mod}
                        className="rounded bg-slate-950/80 px-1.5 py-0.5 font-mono text-[10px] text-slate-400"
                      >
                        {mod}
                      </code>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
