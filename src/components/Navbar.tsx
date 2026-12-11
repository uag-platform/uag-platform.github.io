import React, { useState } from "react";
import { Menu, X, ExternalLink, Shield } from "lucide-react";
import { SITE_CONFIG } from "../config/site";
import { UagShieldLogo } from "./UagLogo";

const NAV_LINKS = [
  { label: "Video", href: "#video" },
  { label: "Architecture", href: "#architecture" },
  { label: "Pipeline", href: "#pipeline" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Compliance", href: "#compliance" },
  { label: "Formal Proof", href: "#formal-proof" },
  { label: "Quick Start", href: "#quickstart" },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-400/15 bg-[#050814]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#" className="flex items-center gap-3 group focus:outline-none">
          <UagShieldLogo size={34} className="transition-transform duration-200 group-hover:scale-105" />
          <div className="flex items-center gap-2.5">
            <span className="text-base font-bold tracking-tight text-slate-50">UAG Platform</span>
            <span className="hidden sm:inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5 font-mono text-[11px] font-medium text-cyan-300">
              v{SITE_CONFIG.version}
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-cyan-300 focus-visible:text-cyan-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={SITE_CONFIG.links.protocol}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/20 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-slate-400/40 hover:text-white"
          >
            <Shield className="h-3.5 w-3.5 text-emerald-400" />
            UAG-Core Spec
          </a>
          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 px-3.5 py-1.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(34,211,238,0.16)] transition hover:border-cyan-300/70 hover:from-cyan-500/30 hover:to-emerald-500/30"
          >
            GitHub
            <ExternalLink className="h-3.5 w-3.5 text-cyan-300" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-400/20 bg-slate-900/70 p-2 text-slate-200 lg:hidden hover:border-cyan-400/40"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-400/15 bg-[#0B1120]/95 px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800/70 hover:text-cyan-300"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-slate-400/15 pt-3">
              <a
                href={SITE_CONFIG.links.protocol}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-400/25 bg-slate-900/80 px-4 py-2 text-xs font-semibold text-slate-100"
              >
                Read UAG-Core v{SITE_CONFIG.version} Spec
              </a>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-cyan-400/50 bg-cyan-500/20 px-4 py-2 text-xs font-semibold text-white"
              >
                Explore on GitHub
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
