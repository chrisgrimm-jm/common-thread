// node check.js            — validate all tiers in puzzles.js
// node check.js some.js    — validate one tier file exporting {conn,seq,walls,vowels}
const assert = require('assert'), path = require('path'), arg = process.argv[2];
const B = require(arg ? path.resolve(arg) : './puzzles.js'), tiers = arg ? { [arg]: B } : B;
const seen = new Map();
for (const [name, T] of Object.entries(tiers)) {
  for (const q of [...T.conn, ...T.seq]) assert(q.clues.length == 4 && q.a, `${name}: ${JSON.stringify(q)}`);
  for (const w of T.walls) {
    assert(w.length == 4 && w.every(g => g.tiles.length == 4 && g.a), `${name}: ${JSON.stringify(w)}`);
    const t = w.flatMap(g => g.tiles.map(s => s.toLowerCase()));
    assert(new Set(t).size == 16, `${name}: duplicate tile in wall: ${t}`);
  }
  for (const v of T.vowels) assert(v.clues.length == 4 && v.cat, `${name}: ${JSON.stringify(v)}`);
  assert(T.conn.length >= 6 && T.seq.length >= 6 && T.walls.length >= 2 && T.vowels.length >= 4, `${name}: pool too small`);
  for (const k of [...T.conn, ...T.seq].map(q => q.clues.join('|').toLowerCase())) {
    assert(!seen.has(k), `repeated puzzle in ${name} and ${seen.get(k)}: ${k}`); seen.set(k, name);
  }
  console.log(`${name} ok — fresh days: conn ${T.conn.length/6|0}, seq ${T.seq.length/6|0}, walls ${T.walls.length/2|0} (teams), vowels ${T.vowels.length/4|0}`);
}
