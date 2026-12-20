# Proposed Changes

- **`stratBox` (`js/ui.js` + `projectStrategy` / `strategyTable` in `js/engine.js`):** Renders **Recommended strategy** and **Alternate strategy** above **Lights out** with estimated race time (`Est.`), plotting remaining tyre life (`100%` to `0%`) by lap with dashed `Pit window` jump lines and a dashed `30%` reference line (`c.wear > 0.7`). Evaluates no-stops in Sprints, legal 1- and 2-stops, and 3-stop fallbacks on Grands Prix (`laps >= 32`).
- **`c.dirty` (`js/engine.js`):** Gap-scaled dirty-air tyre wear on green-flag laps inside `lapTime` within `1.5s` of the car ahead (`0` at `1.5s` ramping linearly to `0.22` at `0.6s` and closer).
- **`wkStock` (`js/engine.js` & `js/ui.js`):** Shared per-driver weekend tyre pool (`{ S: 4, M: 3, H: 2, I: 4, W: 3 }`) carried across qualifying (`Q` / `SQ`), Sprint, and Grand Prix, shown on pre-race and live compound buttons.
- **`0`-set pit lock (`js/engine.js` & `js/ui.js`):** Disables live compound buttons when `c.stock[t] <= 0` and cancels queued manual stops onto depleted compounds while keeping a scrubbed fallback (`c.wear = 0.18`) for AI/auto cars.
