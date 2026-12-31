import type { CaptureResult } from "posthog-js";
import { describe, expect, it } from "vitest";
import { analyticsContext, publicRoute, sanitizeAnalyticsEvent } from "./analytics-contract";

const distinctId = "018e86a5-c9fd-7fa0-929d-1f821537a1bd";
const sessionId = "018e86a5-c9fd-7fa0-929d-1f821537a1be";
const projectKey = "phc_fake_test_key";
const itemPaths = ["/products/toro", "/projects/shader-orb"];
const production = { environment: "production" } as const;

function capture(event: string, properties: Record<string, unknown> = {}): CaptureResult {
  return {
    uuid: distinctId,
    event,
    properties: {
      distinct_id: distinctId,
      $current_url: "https://example.com/products?token=SECRET#email@example.com",
      ...properties,
    },
    $set: { email: "test@example.com" },
    $set_once: { initial_url: "https://example.com/secret" },
  };
}

const sanitize = (event: CaptureResult) =>
  sanitizeAnalyticsEvent(event, production, projectKey, itemPaths);

describe("analytics environment", () => {
  it("labels a Vercel preview even on a production Next build", () => {
    expect(analyticsContext(undefined, "preview", "production", undefined)).toEqual({
      environment: "preview",
    });
  });

  it("requires explicit deployment context for non-development builds", () => {
    expect(analyticsContext(undefined, undefined, "production", undefined)).toBeUndefined();
    expect(analyticsContext("prod", "production", "production", undefined)).toBeUndefined();
    expect(analyticsContext(undefined, undefined, "development", undefined)).toEqual({
      environment: "development",
    });
  });

  it("only emits explicit internal classification", () => {
    expect(analyticsContext("production", "preview", "production", "true")).toEqual({
      environment: "production",
      isInternal: true,
    });
    expect(analyticsContext("preview", undefined, "production", "unknown")).toEqual({
      environment: "preview",
    });
  });
});

describe("analytics path and payload allowlist", () => {
  it("accepts only pages the site has and strips query strings and fragments", () => {
    expect(publicRoute("/about/?email=secret#name", itemPaths)).toBe("/about");
    expect(publicRoute("https://example.com/products/toro?code=x", itemPaths)).toBe(
      "/products/toro",
    );
    expect(publicRoute("/products/someone@example.com", itemPaths)).toBeUndefined();
    expect(publicRoute("/sketch-book", itemPaths)).toBeUndefined();
  });

  it("drops all unapproved SDK or caller properties", () => {
    const event = capture("$pageview", {
      product: "wrong-product",
      email: "secret@example.com",
      $referrer: "https://private.example.com/?secret=code",
      $session_id: sessionId,
      $device_type: "Desktop",
    });
    expect(sanitize(event)).toEqual({
      event: "$pageview",
      uuid: distinctId,
      timestamp: undefined,
      properties: {
        token: projectKey,
        distinct_id: distinctId,
        product: "portfolio",
        surface: "marketing",
        environment: "production",
        pathname: "/products",
        $current_url: "/products",
        $process_person_profile: false,
        $session_id: sessionId,
        $device_type: "Desktop",
      },
    });
  });

  it("sends a card click only for an item the site has", () => {
    expect(sanitize(capture("card_clicked", { item: "/products/toro" }))?.properties.item).toBe(
      "/products/toro",
    );
    expect(sanitize(capture("card_clicked", { item: "someone@example.com" }))).toBeNull();
    expect(sanitize(capture("card_clicked"))).toBeNull();
  });

  it("drops unapproved events, unknown pages and non-anonymous IDs", () => {
    expect(sanitize(capture("$autocapture"))).toBeNull();
    expect(sanitize(capture("$identify"))).toBeNull();
    expect(sanitize(capture("$pageview", { $current_url: "/private" }))).toBeNull();
    expect(sanitize(capture("$pageview", { distinct_id: "user@example.com" }))).toBeNull();
  });
});
