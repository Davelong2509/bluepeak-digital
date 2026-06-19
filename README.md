# BluePeak Digital

Premium, enterprise-grade websites for landscaping companies — the BluePeak Digital
agency site plus standalone demo sites built for showcase clients.

This is a multi-app repository. Each app is a self-contained Next.js 14 (App Router)
project so it can be deployed to its own Vercel project / URL independently.

## Apps

| App | Description | Status |
| --- | --- | --- |
| [`bluepeak/`](./bluepeak) | BluePeak Digital agency website | ✅ Built |
| `miami-elite/` | Miami Elite Landscaping — flagship demo | 🔜 Next |
| `green-horizon/` | Green Horizon Lawns — demo | ⏳ Planned |
| `paradise-outdoor/` | Paradise Outdoor Living — demo | ⏳ Planned |
| `coastal-solutions/` | Coastal Landscape Solutions — demo | ⏳ Planned |
| `luxe-lawn/` | Luxe Lawn Care — demo | ⏳ Planned |
| `blue-palm/` | Blue Palm Landscaping — demo | ⏳ Planned |

## Tech

- **Next.js 14** (App Router) · **React 18** · **TypeScript**
- **Tailwind CSS** design system (deep navy → electric blue → sky, glassmorphism, gradients)
- **Framer Motion** for scroll reveals, parallax, animated counters, and interactive filtering
- Edge-ready API routes for lead capture

## Local development

```bash
cd bluepeak
npm install
npm run dev
```

Each app deploys cleanly to Vercel with **Framework Preset: Next.js** and the app
folder set as the **Root Directory**.
