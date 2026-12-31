import type { CaptureResult } from "posthog-js";
import product from "../../../product.json";

export type AnalyticsEnvironment = "production" | "preview" | "development";

type AnalyticsContext = {
  environment: AnalyticsEnvironment;
  isInternal?: boolean;
};

const pages = ["/", "/about", "/products", "/projects"];

function isEnvironment(value: string | undefined): value is AnalyticsEnvironment {
  return value === "production" || value === "preview" || value === "development";
}

export function analyticsContext(
  explicit: string | undefined,
  vercel: string | undefined,
  nodeEnv: string | undefined,
  internal: string | undefined,
): AnalyticsContext | undefined {
  // An explicit typo must fail closed; NODE_ENV=production also means preview builds.
  const environment = explicit ?? vercel ?? (nodeEnv === "development" ? "development" : undefined);
  if (!isEnvironment(environment)) return undefined;
  return {
    environment,
    ...(internal === "true" || internal === "false" ? { isInternal: internal === "true" } : {}),
  };
}

/** The path of a page this site really has. Anything else is never sent. */
export function publicRoute(url: unknown, itemPaths: string[]): string | undefined {
  if (typeof url !== "string") return undefined;
  try {
    const parsed = new URL(url, "https://analytics.invalid");
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return undefined;
    const path = parsed.pathname.replace(/\/$/, "") || "/";
    if (pages.includes(path) || itemPaths.includes(path)) return path;
  } catch {
    // Unknown and malformed paths are never sent.
  }
  return undefined;
}

const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i;
const isAnonymousId = (value: unknown): value is string =>
  typeof value === "string" && uuid.test(value);

function eventDetails(
  event: CaptureResult,
  itemPaths: string[],
): Record<string, string> | undefined {
  switch (event.event) {
    case "$pageview":
      return {};
    case "card_clicked": {
      const item: unknown = event.properties.item;
      return typeof item === "string" && itemPaths.includes(item) ? { item } : undefined;
    }
    default:
      return undefined;
  }
}

export function sanitizeAnalyticsEvent(
  event: CaptureResult,
  context: AnalyticsContext,
  projectKey: string,
  itemPaths: string[],
): CaptureResult | null {
  const details = eventDetails(event, itemPaths);
  const route = publicRoute(event.properties.$current_url, itemPaths);
  const id: unknown = event.properties.distinct_id;

  if (!details || !route || !isAnonymousId(id)) return null;

  // Construct a new allowlisted payload; do not copy SDK properties, $set, $set_once,
  // query strings, fragments, referrers, user IDs or other arbitrary fields.
  return {
    event: event.event,
    uuid: event.uuid,
    timestamp: event.timestamp,
    properties: {
      // Public ingestion key required by the SDK when it builds the batch envelope.
      token: projectKey,
      distinct_id: id,
      product: product.slug,
      surface: "marketing",
      environment: context.environment,
      pathname: route,
      $current_url: route,
      $process_person_profile: false,
      ...(context.isInternal === undefined ? {} : { is_internal: context.isInternal }),
      ...details,
      ...(isAnonymousId(event.properties.$session_id)
        ? { $session_id: event.properties.$session_id }
        : {}),
      ...(["Desktop", "Mobile", "Tablet"].includes(event.properties.$device_type)
        ? { $device_type: event.properties.$device_type }
        : {}),
    },
  };
}
