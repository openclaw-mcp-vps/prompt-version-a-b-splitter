# Build Task: prompt-version-a-b-splitter

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: prompt-version-a-b-splitter
HEADLINE: Split test AI prompts with automatic winner detection
WHAT: Runs A/B tests on prompt variations, measures response quality, auto-promotes winning versions
WHY: Teams waste hours manually testing prompt variations without data
WHO PAYS: AI teams optimizing prompt performance
NICHE: ai-prompt-management
PRICE: $$29/mo

ARCHITECTURE SPEC:
Next.js app with prompt management dashboard, A/B test runner using OpenAI/Anthropic APIs, and automated quality scoring via LLM judges. Real-time test results with statistical significance detection and auto-promotion of winning prompts.

PLANNED FILES:
- app/page.tsx
- app/dashboard/page.tsx
- app/dashboard/prompts/page.tsx
- app/dashboard/tests/page.tsx
- app/api/prompts/route.ts
- app/api/tests/route.ts
- app/api/tests/run/route.ts
- app/api/webhooks/lemonsqueezy/route.ts
- components/prompt-editor.tsx
- components/test-results.tsx
- components/quality-metrics.tsx
- lib/ai-providers.ts
- lib/test-runner.ts
- lib/quality-scorer.ts
- lib/statistics.ts
- lib/lemonsqueezy.ts
- lib/db.ts
- prisma/schema.prisma

DEPENDENCIES: next, react, typescript, tailwindcss, prisma, @prisma/client, openai, @anthropic-ai/sdk, recharts, @lemonsqueezy/lemonsqueezy.js, zod, lucide-react, next-auth, @next-auth/prisma-adapter

REQUIREMENTS:
- Next.js 15 with App Router (app/ directory)
- TypeScript
- Tailwind CSS v4
- shadcn/ui components (npx shadcn@latest init, then add needed components)
- Dark theme ONLY — background #0d1117, no light mode
- Stripe Payment Link for payments (hosted checkout — use the URL directly as the Buy button href)
- Landing page that converts: hero, problem, solution, pricing, FAQ
- The actual tool/feature behind a paywall (cookie-based access after purchase)
- Mobile responsive
- SEO meta tags, Open Graph tags
- /api/health endpoint that returns {"status":"ok"}
- NO HEAVY ORMs: Do NOT use Prisma, Drizzle, TypeORM, Sequelize, or Mongoose. If the tool needs persistence, use direct SQL via `pg` (Postgres) or `better-sqlite3` (local), or just filesystem JSON. Reason: these ORMs require schema files and codegen steps that fail on Vercel when misconfigured.
- INTERNAL FILE DISCIPLINE: Every internal import (paths starting with `@/`, `./`, or `../`) MUST refer to a file you actually create in this build. If you write `import { Card } from "@/components/ui/card"`, then `components/ui/card.tsx` MUST exist with a real `export const Card` (or `export default Card`). Before finishing, scan all internal imports and verify every target file exists. Do NOT use shadcn/ui patterns unless you create every component from scratch — easier path: write all UI inline in the page that uses it.
- DEPENDENCY DISCIPLINE: Every package imported in any .ts, .tsx, .js, or .jsx file MUST be
  listed in package.json dependencies (or devDependencies for build-only). Before finishing,
  scan all source files for `import` statements and verify every external package (anything
  not starting with `.` or `@/`) appears in package.json. Common shadcn/ui peers that MUST
  be added if used:
  - lucide-react, clsx, tailwind-merge, class-variance-authority
  - react-hook-form, zod, @hookform/resolvers
  - @radix-ui/* (for any shadcn component)
- After running `npm run build`, if you see "Module not found: Can't resolve 'X'", add 'X'
  to package.json dependencies and re-run npm install + npm run build until it passes.

ENVIRONMENT VARIABLES (create .env.example):
- NEXT_PUBLIC_STRIPE_PAYMENT_LINK  (full URL, e.g. https://buy.stripe.com/test_XXX)
- NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY  (pk_test_... or pk_live_...)
- STRIPE_WEBHOOK_SECRET  (set when webhook is wired)

BUY BUTTON RULE: the Buy button's href MUST be `process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK`
used as-is — do NOT construct URLs from a product ID, do NOT prepend any base URL,
do NOT wrap it in an embed iframe. The link opens Stripe's hosted checkout directly.

After creating all files:
1. Run: npm install
2. Run: npm run build
3. Fix any build errors
4. Verify the build succeeds with exit code 0

Do NOT use placeholder text. Write real, helpful content for the landing page
and the tool itself. The tool should actually work and provide value.


PREVIOUS ATTEMPT FAILED WITH:
Codex exited 1: Reading additional input from stdin...
OpenAI Codex v0.121.0 (research preview)
--------
workdir: /tmp/openclaw-builds/prompt-version-a-b-splitter
model: gpt-5.3-codex
provider: openai
approval: never
sandbox: danger-full-access
reasoning effort: xhigh
reasoning summaries: none
session id: 019ded1f-0556-74d2-bf52-a8bc645fc6c1
--------
user
# Build Task: prompt-version-a-b-splitter

Build a complete, production-ready Next.js 15 App Router application.

PROJECT: prompt-version-a-b-splitter
HEADLIN
Please fix the above errors and regenerate.