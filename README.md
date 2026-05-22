# template-starter

Starter template for SaniDesk tenant public websites. **Fork this with "Use this template" on GitHub** when starting a new tenant engagement.

## What this is

A minimal Vue 3 + Vite project that renders a tenant landing page using primitives from [`@sanidesk/site-kit`](https://www.npmjs.com/package/@sanidesk/site-kit). The frontend developer iterates locally (`pnpm dev`) and pushes to GitHub; the SaniDesk platform's dev VPS picks up the push, rsyncs the files into its template renderer, and the result is live at `https://<tenant>.dev.sanidesk.ch/` within ~10 seconds.

You never deploy to production yourself. A platform admin presses "Release" in the SaniDesk admin UI when the work is approved.

## Quick start

```sh
git clone git@github.com:sanidesk-templates/template-<tenant>.git
cd template-<tenant>
pnpm install
pnpm dev
```

Opens at http://localhost:3000 with mock tenant data. Edit `pages/LandingPage.vue`, save, see the change instantly (Vite HMR).

## First-day checklist (when forking for a new tenant)

1. Update the slug in `lib/asset.ts` (search for `'starter'` and replace with `'<tenant-slug>'`).
2. Update the root class in `styles/base.css` (search for `.starter-root` and replace with `.<tenant-slug>-root`).
3. Update the `class` on the root `<div>` in `pages/LandingPage.vue` (it's the only `starter-root` reference there).
4. Replace `styles/variables.css` tokens with the tenant's brand colors + fonts.
5. Drop hero/logo images into `assets/` and reference them via `asset('hero.jpg')` (never hardcoded paths).
6. Update `dev/mock-tenant.ts` so the local preview resembles the real tenant.

## Repo layout

```
template-<tenant>/
├── pages/                  REQUIRED — Vue files auto-discovered as routes
│   └── LandingPage.vue     → /
├── sections/               OPTIONAL — reusable section components
├── composables/            OPTIONAL — Vue composables
├── data/                   OPTIONAL — static data (gallery lists, ...)
├── lib/
│   └── asset.ts            REQUIRED — slug-bound asset URL helper
├── styles/                 OPTIONAL — CSS files (variables, base, fonts)
├── assets/                 OPTIONAL — images, fonts, anything static
├── dev/                    LOCAL DEV ONLY — not shipped to platform
│   ├── main.ts             Vite entry that mounts LandingPage with mocks
│   └── mock-tenant.ts      Sample Tenant + TenantBranding
├── index.html              LOCAL DEV ONLY — Vite needs this
├── vite.config.ts          Local dev server config
├── tsconfig.json
└── package.json
```

The platform only sees what's in `pages/`, `sections/`, `composables/`, `data/`, `lib/`, `styles/`, and `assets/`. Everything else (`dev/`, `index.html`, `vite.config.ts`, `tsconfig.json`, `package.json`, `node_modules/`) is local-dev tooling and stays in the repo for the developer's benefit only.

## Adding more pages

Drop a `<Name>Page.vue` file into `pages/`. The route is generated from the filename:

- `LandingPage.vue` → `/`
- `MenuPage.vue` → `/menu`
- `AboutUsPage.vue` → `/about-us`

Each page receives the same props as `LandingPage`:

```vue
<script setup lang="ts">
import type { Tenant, TenantBranding } from '@sanidesk/types';

defineProps<{
  slug: string;
  tenant: Tenant | null;
  branding: TenantBranding | null;
}>();
</script>
```

## Using site-kit primitives

```vue
<script setup lang="ts">
import {
  MenuPreview,
  AddressBlock,
  HoursBlock,
  ReservationForm,
} from '@sanidesk/site-kit';
</script>

<template>
  <MenuPreview :tenant-slug="slug">
    <template #default="{ menu, loading }">
      <div v-if="loading">Loading...</div>
      <section v-for="s in menu.sections" :key="s.id">
        <h3>{{ s.name }}</h3>
        <!-- your markup -->
      </section>
    </template>
  </MenuPreview>
</template>
```

Full primitive list with examples: https://www.npmjs.com/package/@sanidesk/site-kit

## Style guidelines

- **No imports from `@sanidesk/ui`** — that's the platform's staff/admin design system. Templates use plain HTML/CSS or site-kit primitives only.
- **Scope all CSS under `.<tenant-slug>-root`** — multiple templates render in one Nuxt build, so global selectors collide.
- **Mobile-first** — most tenant traffic is mobile.
- **Optimize images** — convert to WebP, ship under 200 KB per hero.

## Release flow

You only ever push to your template repo on GitHub. Everything else is platform-automated.

```
   You: git push
        │
        ▼ (~10s)
   <slug>.dev.sanidesk.ch    — stakeholder review
        │
        ▼ (platform admin presses Release)
   <slug>.sanidesk.ch        — live in production
```

Releases are kept for rollback (last 5 + last 90 days), so a regression can be reverted instantly.

## Need help

- Primitive docs: https://www.npmjs.com/package/@sanidesk/site-kit
- Frontend dev onboarding: ask your engagement lead at SaniGear for `docs/FRONTEND-DEV-ONBOARDING.md`
- Bugs or weird platform behavior: ask the platform team — your template repo is not the right place

## License

UNLICENSED.
