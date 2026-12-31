# Analytics

PostHog, following the studio's [event contract](https://github.com/philcon93/ai-studio/blob/main/docs/analytics-event-contract.md). `apps/web/lib/analytics.ts` sets up the SDK and `analytics-contract.ts` is the tested filter that every event passes through.

All studio sites share a PostHog project. Every event carries `product: "portfolio"` (from `product.json`), `surface` (always `marketing` here) and `environment` (`production`, `preview` or `development`).

## Configuration

`NEXT_PUBLIC_POSTHOG_KEY` turns analytics on. The explicit `NEXT_PUBLIC_ANALYTICS_ENV` wins over Vercel's `NEXT_PUBLIC_VERCEL_ENV`; a non-development build without either does not capture. Analytics respects Do Not Track and Global Privacy Control.

## Events

- `$pageview`: a page this site has. Only its path is sent, never query strings, hashes or referrers.
- `card_clicked`: a card on Products or Projects. `item` is the item's path, such as `/products/toro`.

Item paths come from the markdown files, so a new item needs no change here. The SDK's auto-clicks, replay, flags, surveys and performance collection are off. To add an event, extend the adapter, the filter and the tests together.

## Identity

There are no cookies. An anonymous id is kept in the browser's `localStorage`. Never identify people or join them across products.
