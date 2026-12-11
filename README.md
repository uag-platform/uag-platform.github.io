# UAG Platform — Official Website

[![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)
[![Built with Vite + React + TypeScript](https://img.shields.io/badge/Vite-React_19_%2B_TS-646CFF.svg)](package.json)
[![Core Platform](https://img.shields.io/badge/UAG--Core-v0.5.2-22D3EE.svg)](https://github.com/uag-platform/uag)

> **Understand. Govern. Maintain. Improve.**  
> Official showcase website for the **Universal AI Governance (UAG Platform)** — the deterministic governance and execution firewall for enterprise AI agents ([`uag-platform/uag`](https://github.com/uag-platform/uag)).

## Local Development & Build

Requires **Node.js 22+** and **npm**.

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Typecheck and build production bundle into dist/
npx tsc --noEmit
npm run build

# Preview production bundle locally
npm run preview
```

## Updating the Promotional Video Link

The website renders an interactive 5-scene storyboard placeholder until a YouTube video is configured. Once your video is uploaded, open [`src/config/site.ts`](src/config/site.ts) and set `SITE_CONFIG.youtubeVideoUrl`:

```ts
export const SITE_CONFIG = {
  // ...
  youtubeVideoUrl: "https://youtu.be/<your-video-id>",
} as const;
```

Accepted formats: `https://youtu.be/<id>`, `https://www.youtube.com/watch?v=<id>`, `https://www.youtube.com/embed/<id>`, `https://www.youtube.com/shorts/<id>`, or a bare 11-character YouTube video ID.

## GitHub Pages Deployment

This repository includes [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) to build and deploy `dist/` automatically on pushes to `main`.

In the repository on GitHub, ensure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**.

## Regulatory Alignment Notice

UAG implements technical controls and audit-evidence schemas aligned with EU frameworks including DORA, NIS2, the EU AI Act, GDPR, and CRA. As noted in [NOTICE](NOTICE), all software and documentation are provided "AS IS" without warranty and do not constitute legal advice or automatic regulatory compliance or certification.

## License

Licensed under the **Apache License, Version 2.0**. See [LICENSE](LICENSE) and [NOTICE](NOTICE) for full terms and attribution.
