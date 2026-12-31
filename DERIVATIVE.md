# 《雨夜快遞》Rainy Night Courier（暫名，未定案）

Derivative work based on **Neon Zenith 霓虹天頂** by Bill Chan
(https://github.com/billpwchan/neon-zenith), used under the MIT licence.
The original `LICENSE` and `CREDITS.md` are kept unchanged in this directory;
third-party 3D models remain CC BY 4.0 with attribution in `CREDITS.md` and
the in-game credits screen. Textures CC0, fonts SIL OFL 1.1 (see CREDITS.md).

## What changed in this derivative

- Identity: working title 《雨夜快遞》, title/loader/meta/share text rewritten;
  share links now use the serving origin instead of the author's domain.
- Removed: author's analytics (sendBeacon), CDN line-racing script, and
  other-worlds links. No tracking is sent anywhere.
- Gameplay: added a delivery core loop (accept order → pick up → deliver
  against the clock → rating/pay/streak → chain orders, engine upgrades),
  in `src/game/delivery.js` + `src/game/delivery-logic.js`. Free flight,
  shards, photo mode kept; the four timed runs are reframed as courier
  training.
- Mobile: safe-area insets for HUD/touch/courier card; PWA manifest plus a
  runtime-cache service worker (`public/sw.js`, production only, no precache:
  assets cache as they are fetched).
- Vehicles (cut 9): original procedural Courier-nine hover car (cargo box,
  amber/blue courier livery, four pivoting levitator pods) and ten procedural
  traffic types with painted atlases; trademark vehicle GLBs deleted
  (-4,943,064 bytes), credits updated to list only models still in the build.
- Signs (cut 10): all 64 street signs rewritten as fictional courier-world
  names and re-baked (`scripts/bake/bake_signs.py`, PIL route because this VM
  has no Chromium/ImageMagick for the original bake); internal tower/font
  identifiers renamed zenith -> spire/courier; author's deploy config removed.
  Original-name mentions remain only as derivative attribution.
- Identity deepening: all 16 LED ad campaigns rewritten for the courier
  world; district display names are fictional courier zones (geography and
  layout unchanged); score re-parameterised (A minor Am F C G, 104 BPM,
  still synthesised, not a recording).

## Not yet replaced (before any sale)

- Vehicle models were replaced in cut 9: the player's Courier-nine and all
  ten traffic types are original procedural geometry; the trademark GLBs
  (Lotus/Toyota/KMB etc.) were deleted from the build.
- City layout (cut 20a): replaced with an original radial/ring skeleton
  (Sign Avenue spine, three ring roads, six radials, five position-based
  districts); the baked night-market district (119MB) was deleted.
  The Dispatch Spire keeps its cut-12 form. Ad layout/graphics and the
  synthesised score timbre still derive from the original.

## Run locally

Node ≥ 20.19: `npm ci --ignore-scripts` then `npm run dev`
(http://127.0.0.1:5200), or `npm run build` + serve `dist/`.
