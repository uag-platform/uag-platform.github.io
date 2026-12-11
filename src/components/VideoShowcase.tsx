import React, { useState } from "react";
import { Film, Play, Sparkles, Video } from "lucide-react";
import { getYouTubeEmbedUrl, SITE_CONFIG } from "../config/site";
import { VIDEO_CHAPTERS } from "../data/uagData";
import { UagShieldLogo } from "./UagLogo";

const ACCENT_STYLES = {
  crimson: "border-rose-500/40 bg-rose-500/10 text-rose-300",
  cyan: "border-cyan-400/40 bg-cyan-400/10 text-cyan-300",
  indigo: "border-indigo-400/40 bg-indigo-400/10 text-indigo-300",
  emerald: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
  amber: "border-amber-400/40 bg-amber-400/10 text-amber-300",
} as const;

export const VideoShowcase: React.FC = () => {
  const embedUrl = getYouTubeEmbedUrl(SITE_CONFIG.youtubeVideoUrl);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const activeChapter = VIDEO_CHAPTERS[activeSceneIndex] ?? VIDEO_CHAPTERS[0];

  return (
    <section id="video" className="relative py-20 sm:py-24 border-b border-slate-400/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-cyan-300">
              <Video className="h-3.5 w-3.5" />
              Platform Walkthrough
            </div>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl">
              See UAG Stop Rogue Agent Calls in Real Time
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Walk through the 5-layer split between probabilistic AI reasoning and cryptographic execution,
              ephemeral Kubernetes shadow runs, and offline Rekor audit verification.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-slate-400/20 bg-slate-900/75 px-3.5 py-1.5 font-mono text-xs text-slate-300">
            <Film className="h-3.5 w-3.5 text-emerald-400" />
            {embedUrl ? "YouTube Embed Active" : "YouTube Video Placeholder · 1920×1080"}
          </div>
        </div>

        {/* Cinema Frame */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-400/25 bg-[#0B1120] shadow-[0_24px_90px_rgba(0,0,0,0.65)]">
          {embedUrl ? (
            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={embedUrl}
                title="UAG Platform — Deterministic Governance for Enterprise AI Agents"
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="relative aspect-video w-full overflow-hidden bg-[#050814]">
              {/* Ambient Glow & Telemetry Grid */}
              <div className="telemetry-grid absolute inset-0 opacity-40" />
              <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-400/15 blur-3xl animate-shield-pulse" />
              <div className="pointer-events-none absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-emerald-500/12 blur-3xl" />

              {/* Subtle animated scanline */}
              <div className="pointer-events-none absolute inset-x-0 h-20 bg-gradient-to-b from-transparent via-cyan-400/5 to-transparent animate-scanline" />

              {/* Top Overlay Bar */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-slate-400/10 bg-[#050814]/75 px-4 py-3 sm:px-6 backdrop-blur-md">
                <div className="flex items-center gap-2.5 font-mono text-[11px] text-amber-300">
                  <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
                  YOUTUBE VIDEO PLACEHOLDER · UPLOAD PENDING
                </div>
                <div className="hidden sm:flex items-center gap-2 font-mono text-[11px] text-slate-400">
                  <span>SCENE {activeChapter.scene} / 05</span>
                  <span>·</span>
                  <span>1920×1080 · 30fps</span>
                </div>
              </div>

              {/* Center Preview Canvas */}
              <div className="relative z-10 flex h-[calc(100%-3rem)] flex-col items-center justify-center px-6 py-8 text-center">
                <div className="relative mb-5 flex items-center justify-center">
                  <div className="absolute h-28 w-28 rounded-full border border-cyan-400/25 bg-cyan-400/10 blur-md" />
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-cyan-400/50 bg-[#0F172A]/90 shadow-[0_0_35px_rgba(34,211,238,0.28)]">
                    <Play className="ml-1 h-8 w-8 text-cyan-300 fill-cyan-300/25" />
                  </div>
                </div>

                <div className="flex items-center gap-2.5 mb-2">
                  <UagShieldLogo size={28} />
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">
                    Scene {activeChapter.scene} — {activeChapter.title}
                  </span>
                </div>

                <h3 className="max-w-2xl text-xl font-bold tracking-tight text-slate-50 sm:text-3xl">
                  “{activeChapter.callout}”
                </h3>

                <p className="mt-3 max-w-xl text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {activeChapter.summary}
                </p>

                <div className="mt-5 hidden md:inline-flex items-center gap-2 rounded-lg border border-slate-400/20 bg-slate-900/80 px-3.5 py-1.5 font-mono text-[11px] text-slate-300">
                  <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
                  Visual: {activeChapter.visual}
                </div>
              </div>
            </div>
          )}

          {/* Storyboard Chapter Selector */}
          <div className="border-t border-slate-400/15 bg-[#0B1120] p-4 sm:p-5">
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
              {VIDEO_CHAPTERS.map((chapter, idx) => {
                const isActive = idx === activeSceneIndex;
                return (
                  <button
                    key={chapter.scene}
                    type="button"
                    onClick={() => setActiveSceneIndex(idx)}
                    className={`text-left rounded-xl border p-3 transition ${
                      isActive
                        ? "border-cyan-400/55 bg-slate-900/95 shadow-[0_0_24px_rgba(34,211,238,0.12)]"
                        : "border-slate-400/15 bg-slate-900/45 hover:border-slate-400/35 hover:bg-slate-900/75"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${
                          ACCENT_STYLES[chapter.accent]
                        }`}
                      >
                        SCENE {chapter.scene}
                      </span>
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />}
                    </div>
                    <div className="mt-2 text-xs font-semibold text-slate-100">{chapter.title}</div>
                    <div className="mt-1 line-clamp-2 text-[11px] text-slate-400">{chapter.callout}</div>
                  </button>
                );
              })}
            </div>

            {!embedUrl && (
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 rounded-xl border border-slate-400/15 bg-slate-950/60 px-4 py-2.5 font-mono text-[11px] text-slate-400">
                <span>
                  Video ready to embed: set{" "}
                  <code className="text-cyan-300">SITE_CONFIG.youtubeVideoUrl</code> in{" "}
                  <code className="text-slate-200">src/config/site.ts</code> once your YouTube upload is live.
                </span>
                <span className="text-emerald-400 shrink-0">Supports youtu.be · watch?v= · ID</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
