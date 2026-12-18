# How the sim works

Rough notes so I remember why things are the way they are.

## Car pace

Each car has aero, chassis, reliability and a power unit rating (shared by every team using that engine). Overall pace at a track blends them by how power-sensitive the track is:

- aero weight: `0.55 - 0.25 * power`
- PU weight: `0.15 + 0.30 * power`
- chassis weight: `0.30 - 0.05 * power`

Every point below 95 overall costs about 0.09s a lap. On long tracks the gaps get scaled by `lap time / 90`, otherwise the Nordschleife would be weirdly close.

## Lap time

```
base + car + setup + driver pace + morale
     + wet penalty + tyre compound + tyre deg
     + driving mode + fuel + noise
```

Noise depends on consistency. Tyre deg is `1.4 * wear^2` plus a cliff once wear goes past 100%. Tyre life depends on the track, chassis, the driver's tyre skill, race setup and driving mode (push wears 40% faster, save 30% slower).

Wet: slicks fall off a cliff above ~20% wetness, inters are best between 25% and 75%, full wets above that. The radar warns about 3 laps before rain arrives.

## Overtaking

If the car behind is quicker over the lap, it tries a pass. The chance depends on the track's overtaking rating, how much faster it is, and the racecraft difference. A failed pass leaves it stuck in dirty air and occasionally ends in contact (penalty, puncture or both out).

## Safety car

Crashes trigger an SC about 55% of the time, a VSC 30%. There's also random debris. Under the SC, gaps shrink by 65% a lap and a stop costs about half the normal pit loss.

## Development

Projects have a cost, a lead time and an expected gain with spread. The gain is multiplied by:

- ATR factor from last year's finish (0.80 for P1 up to 1.18 for P11)
- wind tunnel level for aero, factory level for everything else

Gains shrink as a rating gets close to 100. AI teams develop a bit every race. Over the winter the field converges a little toward the middle.

## Board

Board confidence moves every race based on points versus what your target position would normally score, plus a nudge for being above or below target in the table. At the end of the season it moves again on final position. You get sacked if confidence is low and you missed the target by more than one place.
