import React from "react";
import { Binary, ExternalLink, FileCode2, FlaskConical } from "lucide-react";
import { SITE_CONFIG } from "../config/site";
import { FORMAL_ARTIFACTS } from "../data/uagData";

export const FormalProofSection: React.FC = () => {
  return (
    <section id="formal-proof" className="py-20 sm:py-24 border-b border-slate-400/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-indigo-300">
              <Binary className="h-3.5 w-3.5" />
              Formal Verification, Open Standards &amp; Benchmarks
            </div>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
              Mathematically Checked Core Protocol
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Protocol soundness is verified before deployment with TLA+, Apalache, ProVerif, runtime trace
              conformance, Draft 2020-12 JSON Schemas, and adversarial UAG-Bench red-team suites.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href={SITE_CONFIG.links.formalTla}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-400/35 bg-indigo-500/10 px-3.5 py-2 font-mono text-xs font-medium text-indigo-200 transition hover:border-indigo-300"
            >
              UagCore.tla
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={SITE_CONFIG.links.formalProVerif}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-400/25 bg-slate-900/75 px-3.5 py-2 font-mono text-xs font-medium text-slate-200 transition hover:border-cyan-400/40"
            >
              uag_core.pv
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Formal Proof Cards */}
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {FORMAL_ARTIFACTS.map((item) => (
            <div
              key={item.title}
              className="glass-card rounded-2xl p-6 flex flex-col justify-between transition hover:border-indigo-400/45"
            >
              <div>
                <span className="inline-flex rounded-md border border-indigo-400/35 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-indigo-300">
                  {item.badge}
                </span>
                <div className="mt-4 font-mono text-3xl font-extrabold tracking-tight text-slate-50">
                  {item.metric}
                </div>
                <div className="mt-1 font-mono text-xs text-cyan-300">{item.metricSub}</div>
                <h3 className="mt-4 text-lg font-bold text-slate-100">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{item.description}</p>
              </div>
              <div className="mt-5 border-t border-slate-400/15 pt-3 font-mono text-[11px] text-slate-400">
                {item.file}
              </div>
            </div>
          ))}
        </div>

        {/* Standards & Benchmarks Row */}
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          <div className="glass-card rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-cyan-300">
                  <FileCode2 className="h-4 w-4" />
                  CANONICAL SCHEMAS &amp; OPENAPI 3.1.0
                </span>
                <span className="font-mono text-[11px] text-slate-400">UAG-Core v{SITE_CONFIG.version}</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                Export and validate canonical Draft 2020-12 JSON Schemas (<code className="text-cyan-300">schemas/uag-core-v0.5</code>)
                and OpenAPI 3.1.0 service specs (<code className="text-cyan-300">schemas/openapi-v0.5</code>) for
                Monitor, Executor, and OTLP surfaces.
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.links.schemas}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300 hover:underline"
              >
                Browse JSON Schemas <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={SITE_CONFIG.links.openapi}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300 hover:underline"
              >
                Browse OpenAPI 3.1.0 <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-emerald-300">
                  <FlaskConical className="h-4 w-4" />
                  UAG-BENCH &amp; K8S CHAOS STAGING
                </span>
                <span className="font-mono text-[11px] text-slate-400">57 pytest tests · 21 scenarios</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                Includes 10 Banking/DORA scenarios (<code className="text-emerald-300">S01–S10</code>), 11
                adversarial red-team &amp; cross-industry portability scenarios (
                <code className="text-emerald-300">A01–A11</code>), and Kubernetes staging manifests with{" "}
                <code className="text-cyan-300">ValidatingAdmissionPolicy</code>, <code className="text-cyan-300">NetworkPolicy</code>,
                and Chaos Mesh experiments.
              </p>
            </div>
            <div className="mt-4">
              <a
                href={SITE_CONFIG.links.k8sStaging}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300 hover:underline"
              >
                Inspect deploy/k8s-staging Manifests <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
