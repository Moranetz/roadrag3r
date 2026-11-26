# Roadrag3r

Proximity chat for EV drivers. Road rage with receipts.

![Roadrag3r icon](web/icon-192.png)

## What is in this repo

A single-file web prototype in `web/`. It is one HTML file with no dependencies, written for phone and in-car browsers, and shows the intended experience with simulated data:

- **Radar.** Six nearby EVs circle your position on a 0.6 mi radar. Tesla owners carry a ⚡ verified mark.
- **Nearby.** The same cars as a list, sorted by distance.
- **Channel.** A shared chat for cars in range. Simulated drivers reply to some of your messages. A message containing a curse word triggers the curse tax notice ($1 to EV charging infrastructure in the planned version). Matching is by whole word, so "hello" and "class" are free.
- **Honk bomb.** Sends a honk to every car in range.

The cars, their positions and the replies are hardcoded. The prototype does not read GPS, talk to a server, or charge anything.

## Run it

Open `web/index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000 -d web
```

then visit `http://localhost:8000`.

## How it is verified

`tests/smoke.mjs` loads the page in headless Chromium and checks that the curse tax matches whole words only, that a chat message is always displayed as text and never run as HTML, that the page throws no errors, and that the icons the web manifest names exist. It runs on every push through GitHub Actions.

```
npm ci
npx playwright install chromium
npm test
```

## The plan

None of the following exists in the repo yet.

- **iOS app** in Swift and SwiftUI as the main client, with the web version kept for in-car browsers.
- **Backend** on Supabase: PostGIS for proximity queries, Realtime for chat.
- **Verified badge** through the Tesla Fleet API.
- **Payments** through Stripe and in-app purchase.

Pricing as planned: a free 100 m chat radius; a subscription for a 1 km radius, a custom car avatar and road captain broadcasts; in-app purchases for honk bombs and curse credits; and the $1 curse tax, routed to a charging infrastructure fund, with a monthly receipt of what your road rage cost.

## Roadmap

- [x] v0: web prototype with simulated cars and chat
- [ ] v0.1: real GPS proximity and live chat
- [ ] v1: iOS app, range tiers, Stripe
- [ ] v2: Tesla Fleet API integration, verified badge
- [ ] v3: honk bomb purchases, monthly rage report
