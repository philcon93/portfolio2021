import posthog from "posthog-js";
import { analyticsContext, sanitizeAnalyticsEvent } from "./analytics-contract";
import product from "../../../product.json";

/** Item paths come from the markdown files, which only the server can read. */
export function initialiseAnalytics(itemPaths: string[]) {
  const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const context = analyticsContext(
    process.env.NEXT_PUBLIC_ANALYTICS_ENV,
    process.env.NEXT_PUBLIC_VERCEL_ENV,
    process.env.NODE_ENV,
    process.env.NEXT_PUBLIC_ANALYTICS_INTERNAL,
  );
  if (!key || !context) return;
  if (Reflect.get(navigator, "globalPrivacyControl") === true) return;

  posthog.init(key, {
    api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com",
    defaults: "2025-05-24",
    // No cookies: an anonymous id per product and origin, kept in localStorage. Do not identify or alias.
    persistence_name: product.slug,
    persistence: "localStorage",
    cross_subdomain_cookie: false,
    person_profiles: "never",
    respect_dnt: true,
    capture_pageview: "history_change",
    capture_pageleave: false,
    autocapture: false,
    disable_session_recording: true,
    disable_surveys: true,
    disable_product_tours: true,
    enable_heatmaps: false,
    capture_performance: false,
    capture_exceptions: false,
    advanced_disable_flags: true,
    disable_external_dependency_loading: true,
    save_campaign_params: false,
    save_referrer: false,
    before_send: (event) => sanitizeAnalyticsEvent(event, context, key, itemPaths),
  });
}

/** `item` is the item's path, such as `/products/toro`. */
export function captureCardClick(item: string) {
  posthog.capture("card_clicked", { item });
}
