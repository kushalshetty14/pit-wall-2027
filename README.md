# Pit Wall 2027

A Formula 1 team boss game that runs in the browser. You pick a team on the 2027 grid, then run every weekend from practice to the chequered flag: qualifying risk, tyre choice, pit calls in the rain, team orders. Between races you spend the cost cap on upgrades and fight over drivers in the market. It keeps going season after season.

There's also a **Legends** mode with classic championship cars (MP4/4, F2004, FW14B, Lotus 79...) and a draft of all-time greats on old-school circuits like the Nordschleife and 14km Spa.

No frameworks, no build step, no backend. Just HTML, CSS and plain JavaScript.

**Play it:** https://pit-wall-2027.onrender.com

![Live race](assets/screenshots/race.png)

## What's in it

**Race weekends**
- Practice programme (quali sims / balanced / long runs) sets your one-lap and race setup
- Q1/Q2/Q3 with a push level per driver. All-in finds time but drivers bin it more often
- 10 sprint weekends, same as the real calendar
- Live race on a track map with a timing tower. You call the stops, tyre compound and driving mode (save / normal / push) for each car, or hand it to the engineer
- Rain that comes and goes, with a radar warning a few laps out. Safety cars, VSCs, punctures, slow stops, track limits, reliability failures
- Two-compound rule in dry races. Forget it and you get disqualified

**Between races**
- Factory: minor / major / radical upgrade projects on aero, chassis, reliability, and power unit if you're a works team. Some upgrades don't work
- Wind tunnel allocation scales with last season's finish, like the real ATR
- Facilities (wind tunnel, simulator, factory, pit crew) paid from cash, outside the cap
- Sponsor bonus targets every race, media questions that hit driver morale
- Board confidence. Miss your target badly and you're out

**Seasons**
- Driver market opens after the summer break. Buyouts, contract lengths, drivers turning you down
- Young drivers improve, older ones fade and retire, new juniors come through
- Records, achievements and a season history

## Screenshots

| Paddock | Legends draft |
| --- | --- |
| ![Paddock](assets/screenshots/paddock.png) | ![Draft](assets/screenshots/draft.png) |

## Running it

Open `index.html` in a browser. That's it.

If you want a local server instead (some browsers are fussy about `file://`):

```
npm start
```

which runs `npx serve .`, or use any static server you like.

## Deploying

It's a static site, so anywhere that serves files works (Render, Netlify, GitHub Pages, Vercel).

On Render: **New > Static Site**, pick the repo, leave the build command empty and set the publish directory to `./`. There's a `render.yaml` in the repo too if you'd rather use a Blueprint.

## Project layout

```
index.html          page shell
css/style.css       all styles
js/data.js          teams, drivers, power units, 2027 calendar
js/engine.js        weekend sim, race engine, development, market, seasons
js/legends.js       Legends mode data and draft
js/ui.js            screens and input
tests/simulate.js   plays full seasons headless and checks the results
docs/               notes on how the sim works
```

`engine.js` doesn't touch the DOM, so it can be run under node. `npm test` plays two full seasons and a Legends season and fails if anything looks off (races not finishing, too many retirements, teams without two drivers).

## Saves

Progress is stored in `localStorage`, so it lives in the browser you play in. The Save tab gives you a code you can paste into another browser to carry a career over.

## Notes

Driver and car ratings are my own estimates, tuned so the game plays well. They aren't official numbers, so don't @ me about your favourite driver's racecraft.

This is a fan project. It isn't affiliated with or endorsed by Formula 1, the FIA or any team. Team and driver names are used for identification only.

## License

MIT, see [LICENSE](LICENSE).
