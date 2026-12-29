# Roadrag3r

<img src="docs/worth-it.jpg" width="440" alt="A jar of gold coins labelled WORTH IT. A small blue electric car sits on the lid, charging from the jar.">

Roadrag3r imagines a chat between electric cars that happen to be near each other. Swear in the channel and you owe $1 toward charging stations. The app replies "Worth it" and counts the dollar in your June Rage Report, next to honk bombs fired and cars chatted with.

The tax is supposed to make drivers think before they type. Put it on a scoreboard and it does something closer to the opposite, because the angriest driver has the best report and has also given the most to charity. If I built the full app, I'd have to choose between calming the road and making money from it.

For now it's a single web page with six invented cars and canned replies. It doesn't know where you are and can't charge you. The one thing it's strict about is language: only whole words count, so "hello" and "class" are free.

## What is in this repo

A single-file web prototype in `web/`. It is one HTML file with no dependencies, written for phone and in-car browsers, with simulated data:

- Radar: Six nearby EVs circle your position on a 0.6 mi radar. Tesla owners carry a verified mark.
- Nearby: The same cars as a list, sorted by distance.
- Channel: A shared chat for cars in range. Simulated drivers reply to some of your messages. A message containing a curse word triggers the curse tax notice ($1 to EV charging infrastructure in the planned version).
- Honk bomb: Sends a honk to every car in range.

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

- An iOS app in Swift and SwiftUI as the main client, with the web version kept for in-car browsers.
- A backend on Supabase: PostGIS for proximity queries, Realtime for chat.
- A verified badge through the Tesla Fleet API.
- Payments through Stripe and in-app purchase.

Pricing as planned: a free 100 m chat radius; a subscription for a 1 km radius, a custom car avatar and road captain broadcasts; in-app purchases for honk bombs and curse credits; and the $1 curse tax, routed to a charging infrastructure fund, with a monthly receipt of what your road rage cost.
