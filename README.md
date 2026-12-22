# WoodKit — Measure Twice, Cut Once

A free, single-file woodworking companion for home carpenters in India.
No signup, no backend, no tracking — everything is saved in your browser's local storage.

**Live:** https://abhiramunni.github.io/woodkit/

## What it does

1. **Timber maths** — plank size and quantity to board feet, cubic feet,
   approximate weight and cost in rupees, for eight Indian woods.
2. **Cut-list optimiser** — packs the pieces you need into the fewest boards
   you can buy, allowing for saw kerf, with a visual cutting plan and waste %.
3. **Shelf planner** — outside measurements to an exact cut list, board area
   and 8x4 ft plywood sheets needed.
4. **Finish estimator** — surface area, finish type and coats to litres and
   the tin size to buy, plus a sanding-grit order.
5. **Know your wood** — teak, sheesham, mango, sal, pine, neem, plywood and
   MDF: density, indicative price, best uses, honest notes. Tap to load a
   wood into the calculator.
6. **Workshop wisdom** — six plain-language guides and a screw pilot-hole chart.

## Design

Warm editorial palette (ivory paper, espresso ink, bronze/amber/terracotta),
Fraunces + Inter, a workshop-bench layout with a ruler strip, Ken Burns
AI-generated workshop photography, a cinematic intro with tap-to-skip
(quick on return visits) and a 3-step coach tour.

## Numbers, honestly

- Board feet = thickness (in) x width (in) x length (ft) / 12.
  Twelve board feet = one cubic foot.
- Hand-checked default: 4 teak planks 1.5 x 9 in x 6 ft = 27.0 board feet
  = 2.25 cu ft, about 41.7 kg at 655 kg/m3, Rs 14,625 at Rs 6,500/cu ft.
- Cut list default: pieces 35x4 + 23x4 + 17x2 inches pack into three 8 ft
  boards, 266 inches of pieces, 7.6% waste including kerf.
- Shelf default 36x48x12 in: 21.7 sq ft of board, one 8x4 plywood sheet.
- Finish default: 22 sq ft, oil at 120 sq ft/L/coat, 3 coats = 0.55 L.
- Densities, prices and coverage are indicative mid-range estimates.
  Your yard, city and season will differ. Always buy 10-15% extra.

## Files

- `index.html` — the whole app (single file, inline CSS/JS)
- `woodkit-hero.webp`, `woodkit-flatlay.webp` — AI-generated photography
- `qa-test.js` — headless jsdom QA suite (31 assertions)
- Guide notes: `TIMBER.md`, `CUTLIST.md`, `SHELF.md`, `FINISH.md`,
  `WOODS.md`, `SANDING.md`, `SCREWS.md`, `SAFETY.md`

## Run the QA

```
NODE_PATH=../sundown/node_modules node qa-test.js
```

## Privacy

No account, no analytics, no server. Your plans never leave the device.
Erase everything any time with the two-tap "Erase my data" button.
