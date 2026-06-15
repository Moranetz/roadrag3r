# Roadrag3r

Proximity chat for EV drivers. Real-time, location-based messaging between nearby cars — road rage with receipts.

## What it is

GPS-based chat bubbles scoped to cars within your range. Text, reactions, honk bombs. Range expands on subscription. Verified Tesla owners get a badge via Fleet API.

Pay per curse word. The dollar goes to EV charging infrastructure. You get a monthly receipt of what your road rage cost you.

## Structure

```
ios/        Swift app — primary client
web/        PWA — runs in Tesla's built-in browser
backend/    Geospatial proximity server + WebSocket chat
docs/       Product specs and API notes
```

## Stack

- **iOS** — Swift / SwiftUI
- **Backend** — Supabase (PostGIS for proximity queries, Realtime for chat)
- **Payments** — Stripe (subscriptions + IAP)
- **EV integration** — Tesla Fleet API (verified ownership + location)
- **PWA** — runs in Tesla Chromium browser

## Monetization

- **Free** — 100m chat radius
- **Subscription** — 1km radius, custom car avatar, road captain broadcast
- **IAP** — honk bombs, curse credits
- **Curse tax** — $1/curse, routed to charging infrastructure fund

## Roadmap

- [ ] v0 — web PWA prototype, GPS proximity, basic chat
- [ ] v1 — iOS app, range tiers, Stripe
- [ ] v2 — Tesla Fleet API integration, verified badge
- [ ] v3 — honk bomb IAP, monthly rage report
