import React from "react";
import { ExternalLink, ShieldAlert } from "lucide-react";
import { SITE_CONFIG } from "../config/site";
import { UagShieldLogo } from "./UagLogo";

export const Footer: React.FC = () => {
  return (
    <footer className="relative pt-20 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Closing CTA Banner */}
        <div className="glass-card-strong relative overflow-hidden rounded-3xl p-8 sm:p-12 text-center">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-cyan-400/15 to-emerald-400/10 blur-3xl" />

          <div className="relative flex flex-col items-center">
            <UagShieldLogo size={64} />

            <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
              {SITE_CONFIG.fullName} · {SITE_CONFIG.name}
            </p>
            <h2 className="mt-3 max-w-2xl text-2xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
              Stop Choosing Between Autonomous Velocity and Production Safety
            </h2>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-mono text-base font-bold sm:text-lg">
              <span className="text-emerald-400">Understand.</span>
              <span className="text-emerald-400">Govern.</span>
              <span className="text-emerald-400">Maintain.</span>
              <span className="text-emerald-400">Improve.</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/60 bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 px-5 py-3 font-mono text-xs font-bold text-white shadow-[0_0_24px_rgba(34,211,238,0.18)] transition hover:border-cyan-300"
              >
                github.com/uag-platform/uag
                <ExternalLink className="h-3.5 w-3.5 text-cyan-300" />
              </a>
              <a
                href={SITE_CONFIG.links.k8sStaging}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/50 bg-emerald-500/15 px-5 py-3 font-mono text-xs font-bold text-emerald-300 transition hover:border-emerald-300 hover:bg-emerald-500/25"
              >
                Deploy Staging Pilot (K8s)
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={SITE_CONFIG.links.issues}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-400/25 bg-slate-900/80 px-5 py-3 font-mono text-xs font-semibold text-slate-200 transition hover:border-slate-300/50 hover:text-white"
              >
                GitHub Issues &amp; Feedback
              </a>
            </div>
          </div>
        </div>

        {/* Links & Legal Columns */}
        <div className="mt-14 grid gap-8 border-t border-slate-400/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <UagShieldLogo size={28} />
              <span className="text-sm font-bold text-slate-100">UAG Platform</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Deterministic governance and execution firewall for enterprise AI agents. Released under the{" "}
              <a
                href={SITE_CONFIG.links.license}
                target="_blank"
                rel="noreferrer"
                className="text-cyan-300 hover:underline"
              >
                Apache License 2.0
              </a>
              .
            </p>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-200">
              Specifications
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-slate-400">
              <li>
                <a href={SITE_CONFIG.links.protocol} target="_blank" rel="noreferrer" className="hover:text-cyan-300">
                  UAG-Core Protocol v{SITE_CONFIG.version}
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.links.architecture} target="_blank" rel="noreferrer" className="hover:text-cyan-300">
                  Architecture Specification
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.links.schemas} target="_blank" rel="noreferrer" className="hover:text-cyan-300">
                  JSON Schemas (Draft 2020-12)
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.links.openapi} target="_blank" rel="noreferrer" className="hover:text-cyan-300">
                  OpenAPI 3.1.0 Service Specs
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-200">
              Security &amp; Formal Proof
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-slate-400">
              <li>
                <a href={SITE_CONFIG.links.securityModel} target="_blank" rel="noreferrer" className="hover:text-cyan-300">
                  Security &amp; Threat Model
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.links.regulatoryMatrix} target="_blank" rel="noreferrer" className="hover:text-cyan-300">
                  EU Regulatory Matrix
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.links.formalTla} target="_blank" rel="noreferrer" className="hover:text-cyan-300">
                  TLA+ Core Model (UagCore.tla)
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.links.formalProVerif} target="_blank" rel="noreferrer" className="hover:text-cyan-300">
                  ProVerif Dolev-Yao Model
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-200">
              Vulnerability Disclosure
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Report security issues privately via GitHub Security Advisories rather than public issues.
            </p>
            <div className="mt-3 flex flex-col gap-2 text-xs">
              <a
                href={SITE_CONFIG.links.securityAdvisories}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-rose-300 hover:underline"
              >
                <ShieldAlert className="h-3.5 w-3.5" />
                Report Vulnerability Privately
              </a>
              <a
                href={SITE_CONFIG.links.securityPolicy}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-slate-400 hover:text-cyan-300"
              >
                Read SECURITY.md
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-t border-slate-400/10 pt-6 font-mono text-[11px] text-slate-500">
          <span>Universal AI Governance (UAG Platform) · v{SITE_CONFIG.version} · Apache-2.0</span>
          <span>Understand. Govern. Maintain. Improve.</span>
        </div>
      </div>
    </footer>
  );
};
