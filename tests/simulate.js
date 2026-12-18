// Headless sanity check: plays full seasons with no browser and checks the numbers look sane.
// Run with: npm test   (or: node tests/simulate.js)
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const src = ['js/data.js', 'js/engine.js', 'js/legends.js']
  .map(f => fs.readFileSync(path.join(root, f), 'utf8'))
  .join('\n');

const ctx = { console, Math, Date, JSON };
vm.createContext(ctx);
vm.runInContext(src + '\nthis.api = { newGame, newLegends, draftPick, drvRating, startWeekend, practice, runQuali, newRace, simRaceFast, applyResult, postRace, seasonEnd, newSeason, csOrder, NR };', ctx);
const A = ctx.api;

let failures = 0;
function check(cond, msg) {
  if (!cond) { failures++; console.log('  FAIL ' + msg); }
}

function playRound(G) {
  const W = A.startWeekend(G);
  A.practice(G, W, 'B');
  if (W.sprint) {
    [1, 2, 3].forEach(q => A.runQuali(G, W, 'SQ', q));
    const S = A.newRace(G, W, 'S');
    A.simRaceFast(G, S);
    A.applyResult(G, W, S);
  }
  [1, 2, 3].forEach(q => A.runQuali(G, W, 'Q', q));
  W.auto = {};
  G.teams[G.me].d.forEach(id => (W.auto[id] = true));
  const R = A.newRace(G, W, 'R');
  A.simRaceFast(G, R);
  A.applyResult(G, W, R);
  A.postRace(G, W);
  return R;
}

function season(G, label) {
  let cars = 0, dnf = 0;
  for (let r = 0; r < A.NR(G); r++) {
    const R = playRound(G);
    cars += R.cars.length;
    dnf += R.cars.filter(c => c.dnf).length;
    check(R.done, `${label} round ${r + 1} did not finish`);
    check(R.cars.filter(c => !c.dnf).length >= 10, `${label} round ${r + 1}: too few finishers`);
  }
  const S = A.seasonEnd(G);
  const top = A.csOrder(G)[0];
  console.log(`${label}: champions ${G.teams[top].name}, you P${S.pos}, retirements ${(dnf / cars * 100).toFixed(1)}%`);
  check(dnf / cars < 0.2, `${label}: retirement rate too high`);
  A.newSeason(G);
  Object.values(G.teams).forEach(t => check(t.d.length === 2, `${label}: ${t.name} has ${t.d.length} drivers`));
}

console.log('2027 mode');
const G = A.newGame('MCL');
season(G, 'Season 1');
season(G, 'Season 2');

console.log('Legends mode');
const L = A.newLegends('L79');
while (L.phase === 'draft') {
  const best = Object.values(L.drivers).filter(d => !d.team).sort((a, b) => A.drvRating(b) - A.drvRating(a))[0];
  A.draftPick(L, best.id);
}
Object.values(L.teams).forEach(t => check(t.d.length === 2, `draft: ${t.name} has ${t.d.length} drivers`));
season(L, 'Legends 1');

console.log(failures ? `\n${failures} check(s) failed` : '\nall good');
process.exit(failures ? 1 : 0);
