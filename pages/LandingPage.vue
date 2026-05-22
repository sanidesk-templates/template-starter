<script setup lang="ts">
/**
 * Landing page — rendered at `/` on your tenant's domain.
 *
 * The platform's apps/sites Nuxt host renders this file with the
 * tenant context as props. You have full creative control over the
 * markup; site-kit primitives provide the data plumbing.
 *
 * To add another page (e.g. /menu, /about), drop a `<Name>Page.vue`
 * into `pages/`. The route is auto-generated from the filename:
 *   - `LandingPage.vue`     -> `/`
 *   - `MenuPage.vue`        -> `/menu`
 *   - `AboutUsPage.vue`     -> `/about-us`
 *
 * See https://www.npmjs.com/package/@sanidesk/site-kit for the full
 * primitive list (MenuPreview, ReservationForm, HoursBlock, etc).
 */
import type { Tenant, TenantBranding } from '@sanidesk/types';
import { PoweredBy } from '@sanidesk/site-kit';
import { asset } from '../lib/asset';

import '../styles/variables.css';
import '../styles/base.css';

defineProps<{
  /** Tenant slug — useful for primitive props that need it. */
  slug: string;
  /** Tenant row (name, locale, currency, ...). May be null on apex. */
  tenant: Tenant | null;
  /** Branding (colors, logo URLs, ...). May be null until configured. */
  branding: TenantBranding | null;
}>();
</script>

<template>
  <div class="starter-root">
    <header class="container">
      <h1>{{ tenant?.name ?? 'New SaniDesk Template' }}</h1>
      <p>
        Welcome to your template. Edit
        <code>pages/LandingPage.vue</code>
        to make this yours.
      </p>
    </header>

    <main class="container">
      <section>
        <h2>What's here</h2>
        <p>
          This is the starter template. It renders a basic landing
          page using the tenant context injected by the platform.
        </p>
      </section>

      <section>
        <h2>Next steps for the frontend developer</h2>
        <ol>
          <li>Rename <code>starter</code> in <code>lib/asset.ts</code> and <code>styles/base.css</code> to your tenant slug.</li>
          <li>Replace <code>styles/variables.css</code> tokens with the tenant's brand colors + fonts.</li>
          <li>Drop hero assets into <code>assets/</code>. Reference them via <code>asset('hero.jpg')</code> rather than hardcoded paths.</li>
          <li>Import site-kit primitives (<code>MenuPreview</code>, <code>ReservationForm</code>, <code>AddressBlock</code>, ...) as you need them.</li>
          <li>Add more pages by dropping <code>&lt;Name&gt;Page.vue</code> files into <code>pages/</code>.</li>
        </ol>
      </section>

      <section>
        <h2>Asset helper demo</h2>
        <p>
          When you place a file in <code>assets/</code>, reference it like this:
        </p>
        <pre><code>&lt;img :src="asset('hero.jpg')" /&gt;</code></pre>
        <p>
          Resolves to <code>/assets/hero.jpg</code> in local dev,
          <code>/templates/{{ slug }}/assets/hero.jpg</code> on the platform's
          dev server, and the versioned CDN URL in production.
        </p>
      </section>
    </main>

    <footer class="container">
      <PoweredBy />
    </footer>
  </div>
</template>
