/**
 * Mock tenant context for local dev. Update these values to match
 * the tenant you're building for so the preview at localhost:3000
 * resembles the real rendering at <slug>.dev.sanidesk.ch.
 */
import type { Tenant, TenantBranding } from '@sanidesk/types';

export const MOCK_SLUG = 'starter';

export const MOCK_TENANT: Tenant = {
  id: '00000000-0000-0000-0000-000000000001',
  slug: MOCK_SLUG,
  name: 'Acme Bistro',
  plan: 'professional',
  is_active: true,
  timezone: 'Europe/Zurich',
  locale: 'de-CH',
  currency: 'CHF',
  template_id: MOCK_SLUG,
  business_type: 'restaurant',
  owner_verified: true,
  created_at: '2026-01-01T00:00:00Z',
  updated_at: '2026-01-01T00:00:00Z',
};

export const MOCK_BRANDING: TenantBranding = {
  tenant_id: MOCK_TENANT.id,
  primary_color: '#3b82f6',
  logo_url: null,
  receipt_logo_url: null,
  favicon_url: null,
  font_family: null,
  custom_css: null,
  hero_image_url: null,
  og_image_url: null,
  pwa_icon_url: null,
  tagline: 'Made with love in Switzerland',
  footer_text: null,
  social_links: {},
  colors: {},
  updated_at: '2026-01-01T00:00:00Z',
  logo_width: null,
  logo_height: null,
  favicon_width: null,
  favicon_height: null,
  hero_image_width: null,
  hero_image_height: null,
  og_image_width: null,
  og_image_height: null,
  pwa_icon_width: null,
  pwa_icon_height: null,
  receipt_logo_width: null,
  receipt_logo_height: null,
};
