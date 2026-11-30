# Uberes Web Application

Initial deployable Next.js App Router foundation.

## Requirements

- Node.js 20.9 or later.
- npm, pnpm, yarn or bun.

## Local development

From this directory:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run lint
npm run build
npm run start
```

## Vercel project settings

When importing this repository into Vercel:

- Framework Preset: **Next.js** (auto-detected).
- Root Directory: **apps/web**.
- Build Command: leave the detected default.
- Install Command: leave the detected default.
- Output Directory: leave the detected default.
- Production Branch: keep **main**. This branch should only be promoted after review and approval.
- Preview deployments: enable for development branches and pull requests.

No environment variables are required for this static foundation page. Add secrets only through Vercel Project Settings after the relevant services have been selected. Never commit secrets to Git.
