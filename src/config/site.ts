export const SITE_CONFIG = {
  name: "UAG Platform",
  fullName: "Universal AI Governance",
  tagline: "Understand. Govern. Maintain. Improve.",
  version: "0.5.2",
  license: "Apache-2.0",
  githubUrl: "https://github.com/uag-platform/uag",
  links: {
    protocol: "https://github.com/uag-platform/uag/blob/main/docs/UAG_CORE_PROTOCOL.md",
    architecture: "https://github.com/uag-platform/uag/blob/main/docs/ARCHITECTURE.md",
    securityModel: "https://github.com/uag-platform/uag/blob/main/docs/SECURITY_MODEL.md",
    regulatoryMatrix: "https://github.com/uag-platform/uag/blob/main/docs/EU_REGULATORY_MATRIX.md",
    formalTla: "https://github.com/uag-platform/uag/blob/main/formal/UagCore.tla",
    formalProVerif: "https://github.com/uag-platform/uag/blob/main/formal/uag_core.pv",
    schemas: "https://github.com/uag-platform/uag/tree/main/schemas/uag-core-v0.5",
    openapi: "https://github.com/uag-platform/uag/tree/main/schemas/openapi-v0.5",
    k8sStaging: "https://github.com/uag-platform/uag/tree/main/deploy/k8s-staging",
    securityPolicy: "https://github.com/uag-platform/uag/blob/main/SECURITY.md",
    securityAdvisories: "https://github.com/uag-platform/uag/security/advisories/new",
    issues: "https://github.com/uag-platform/uag/issues",
    license: "https://github.com/uag-platform/uag/blob/main/LICENSE",
    changelog: "https://github.com/uag-platform/uag/blob/main/CHANGELOG.md",
  },
  /**
   * YOUTUBE VIDEO PLACEHOLDER
   * Once uploaded, paste your YouTube URL or 11-character video ID below.
   * Accepted formats:
   *   - "https://youtu.be/dQw4w9WgXcQ"
   *   - "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
   *   - "https://www.youtube.com/embed/dQw4w9WgXcQ"
   *   - "dQw4w9WgXcQ"
   * Leave as "" to display the interactive storyboard & coming-soon cinema frame.
   */
  youtubeVideoUrl: "https://youtu.be/AYSIiyxKpgQ",
} as const;

const YOUTUBE_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;

/**
 * Extracts an 11-character YouTube video ID from standard watch, short, shorts,
 * embed URLs, or a bare video ID. Returns null when empty or invalid.
 */
export function parseYouTubeVideoId(urlOrId: string): string | null {
  const trimmed = urlOrId.trim();
  if (!trimmed) {
    return null;
  }

  if (YOUTUBE_ID_REGEX.test(trimmed)) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();

    if (host === "youtu.be") {
      const candidate = parsed.pathname.split("/").filter(Boolean)[0] ?? "";
      return YOUTUBE_ID_REGEX.test(candidate) ? candidate : null;
    }

    if (host === "youtube.com" || host === "m.youtube.com" || host === "youtube-nocookie.com") {
      const vParam = parsed.searchParams.get("v");
      if (vParam && YOUTUBE_ID_REGEX.test(vParam)) {
        return vParam;
      }

      const segments = parsed.pathname.split("/").filter(Boolean);
      if (segments.length >= 2 && ["embed", "shorts", "live", "v"].includes(segments[0])) {
        return YOUTUBE_ID_REGEX.test(segments[1]) ? segments[1] : null;
      }
    }
  } catch {
    return null;
  }

  return null;
}

/**
 * Returns a privacy-enhanced youtube-nocookie embed URL or null when placeholder is active.
 */
export function getYouTubeEmbedUrl(urlOrId: string): string | null {
  const id = parseYouTubeVideoId(urlOrId);
  if (!id) {
    return null;
  }
  return `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`;
}
