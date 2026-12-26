# Drone Flight Time Calculator

Drone flight time calculator: minutes in the air from battery capacity and average current, or from weight and hover efficiency.

This is the maths behind the free [Drone flight time calculator](https://fpvdrone.racing/tools/flight-time-calculator) on fpvdrone.racing, published as plain TypeScript with tests so anyone can read it, check it and reuse it. Texts and number formats are available in English and Romanian.

**Use it online:** <https://fpvdrone.racing/tools/flight-time-calculator>

## Estimates only

This calculator gives an estimate for planning only. Always watch battery voltage and warnings in flight and land with a reserve. fpvdrone.racing accepts no liability for decisions or results based on these numbers.

Real flight time can differ. It depends on:

- Flying style: punch-outs, fast forward flight and freestyle draw far more current than hovering.
- Wind, gusts and climbing, which add load.
- Temperature: cold batteries deliver less capacity and sag more.
- Battery age, health and real capacity, which is often below the label.
- All-up weight, including a camera, filters or a bigger battery.
- Propellers, motors and the efficiency you assume; the g/W value is only an estimate.
- Your landing reserve and low-voltage warnings, which end the flight before the pack is empty.

Any app built on this code should show this list and the note next to the numbers, as the site does. `report()` returns both.

## Use it

The package is not on npm. Clone and build:

```sh
git clone https://github.com/fpvdroneracing/drone-flight-time-calculator.git
cd drone-flight-time-calculator
npm install
npm run build
node examples/run.mjs
```

```js
import { report } from "./dist/index.js";

const r = report({ mode: "current", capacityMah: 1300, cells: 6, avgCurrentA: 20 });
for (const row of r.rows) console.log(`${row.label}: ${row.value}`);
console.log(r.disclaimer);
```

Output:

```
Flight time: 3.1 min
Flight time (mm:ss): 3:07 min:s
Pack nominal voltage: 22.2 V
Energy: 28.9 Wh
Current used: 20.0 A
This calculator gives an estimate for planning only. Always watch battery voltage and warnings in flight and land with a reserve. fpvdrone.racing accepts no liability for decisions or results based on these numbers.
```

`report(input, locale)` checks the input, runs the maths and returns the values, the formatted lines, the factors and the note. `locale` is `"en"` (default) or `"ro"`. If the input is not valid, `ok` is `false` and `message` says what to fix; no number is returned.

### Input

| Field | Type | Meaning |
|---|---|---|
| `mode` | `"current"` or `"weight"` | Start from the average current or from weight and hover efficiency |
| `capacityMah` | number | Battery capacity, mAh |
| `cells` | number | Cells in series |
| `chemistry` | string, optional | A key of `CELL_NOMINAL_V`. Default `"lipo"` |
| `usablePct` | number, optional | Usable share of the capacity, 10–100. Default 80 |
| `avgCurrentA` | number | Mode `current`: average current, A |
| `weightG` | number | Mode `weight`: take-off weight, g |
| `efficiencyGPerW` | number | Mode `weight`: hover efficiency, g/W |

`computeFlight(input)` returns the raw values without rounding. The single formulas in [`src/flighttime.ts`](src/flighttime.ts) are pure functions with no dependencies.

## How it works

- Flight time in minutes = usable capacity in amp-hours ÷ average current in amps × 60. A 1500 mAh pack used to 80 % at 20 A average gives 1.2 ÷ 20 × 60 = 3.6 minutes.
- If you do not know the current, it can be estimated from power: hover power in watts ≈ all-up weight in grams ÷ hover efficiency in grams per watt, and current = power ÷ pack voltage.
- Pilots rarely use the whole pack: landing with a reserve protects the battery and leaves time for the unexpected.

Sources:

- [Tattu: LiPo runtime and depth of discharge](https://www.tattuworld.com/resources/what-is-a-28s-lipo-battery-for-drones.html)
- [Rotorama LiPo manual (cell voltages)](https://www.rotorama.com/assets/docs/d606636e562cad741a5c4abb5aff7849/51869-1/manual-lipo-8s-en_6b0adbfb8c113.pdf)

## How the numbers are checked

```sh
npm test
```

- `src/flighttime.test.ts` checks the formulas against published reference values.
- `test/site.test.ts` compares the package with the live calculator: `test/site-fixtures.json` holds the result lines that fpvdrone.racing showed for these inputs in each language, and the package must return the same lines, character for character.

## Related

All nine calculators, an MCP server for AI assistants and a Chrome extension live in [fpv-calculators](https://github.com/fpvdroneracing/fpv-calculators). The other calculators on their own:

- [ND Filter Calculator for Drone Video](https://github.com/fpvdroneracing/nd-filter-calculator)
- [GSD Calculator for Drone Mapping](https://github.com/fpvdroneracing/gsd-calculator)
- [FPV Range Calculator](https://github.com/fpvdroneracing/fpv-range-calculator)
- [Motor KV Calculator: KV to RPM and Tip Speed](https://github.com/fpvdroneracing/motor-kv-calculator)
- [LiPo Battery Calculator](https://github.com/fpvdroneracing/lipo-battery-calculator)
- [Thrust-to-Weight Ratio Calculator for Drones](https://github.com/fpvdroneracing/thrust-to-weight-calculator)
- [FPV Frequency & IMD Calculator](https://github.com/fpvdroneracing/fpv-imd-calculator)
- [Motor Noise & RPM Filter Calculator](https://github.com/fpvdroneracing/motor-noise-filter-calculator)
- [FPV Line of Sight Map](https://github.com/fpvdroneracing/fpv-line-of-sight)

## Privacy

The code runs where you run it. It makes no network requests, reads no files and stores nothing.

## Licence

[MIT](LICENSE)
