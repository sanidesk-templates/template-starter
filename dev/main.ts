/**
 * Dev-only mount point. Renders LandingPage with a mock tenant
 * context so the frontend dev can iterate on layout + styles
 * without needing the platform's API or database running locally.
 *
 * This file is NOT shipped to the platform. Only `pages/`, `lib/`,
 * `assets/`, etc are rsynced into apps/sites/templates/<slug>/ by
 * the platform's webhook+sync pipeline. The platform renders each
 * page file via its own Nuxt host (apps/sites) with real tenant
 * data injected from the database.
 */

import { createApp, h } from 'vue';
import LandingPage from '../pages/LandingPage.vue';
import { MOCK_TENANT, MOCK_BRANDING, MOCK_SLUG } from './mock-tenant';

createApp({
  render: () =>
    h(LandingPage, {
      slug: MOCK_SLUG,
      tenant: MOCK_TENANT,
      branding: MOCK_BRANDING,
    }),
}).mount('#app');
