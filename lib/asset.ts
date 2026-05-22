/**
 * Slug-bound asset URL helper for this template.
 *
 * The slug appears here exactly once, on purpose. Every other file
 * imports `asset` from this module and never re-types the slug.
 *
 * REPLACE `'starter'` BELOW with your tenant slug when you fork this
 * starter to begin a new template (e.g. `'medusabar'`, `'lapuro'`).
 *
 * Asset resolution (handled by @sanidesk/site-kit):
 *   - Local `pnpm dev` (`VITE_TEMPLATE_LOCAL=true`)  ->  /assets/<path>
 *   - Platform dev (<slug>.dev.sanidesk.ch)          ->  /templates/<slug>/assets/<path>
 *   - Production (<slug>.sanidesk.ch)                ->  https://cdn.sanidesk.ch/templates/<slug>/v<N>/assets/<path>
 *
 * Absolute URLs (https://...) pass through unchanged.
 */
import { createAssetFn } from '@sanidesk/site-kit';

export const asset = createAssetFn('starter');
