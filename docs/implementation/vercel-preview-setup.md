# Vercel Preview Deployment Setup

**Target:** Initial preview deployment of the Next.js app  
**Git branch:** `develop/foundation-blueprint`  
**Application root:** `apps/web`

## Vercel project settings

- Framework preset: Next.js (auto-detected).
- Root directory: `apps/web`.
- Production branch: `main` (keep production promotion separate from this foundation preview).
- Build/install/output commands: use Vercel's Next.js detected defaults.
- Node.js: 20.9 or later.
- Environment variables: none are required for the static foundation page.

## Triggering the first preview

After importing the GitHub repository into Vercel and authorizing access, push a new commit to `develop/foundation-blueprint` or use Vercel's Deployments interface to create a deployment from that branch. The initial branch commits may predate the Git integration, so they may not automatically have generated a deployment.

## Safety

Do not add API keys or production credentials to Git. Add environment variables through Vercel Project Settings only when a backend integration is ready. Do not promote this preview to production until the application, security controls and stakeholder acceptance criteria have been reviewed.

## Verification checklist

- [ ] Git repository connected to the intended Vercel project.
- [ ] Root directory is `apps/web`.
- [ ] Preview deployment uses `develop/foundation-blueprint`.
- [ ] Build completes successfully.
- [ ] Preview URL opens and page renders.
- [ ] Production branch remains `main`.
