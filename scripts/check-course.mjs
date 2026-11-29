import assert from 'node:assert/strict';
import {readFileSync, statSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import vm from 'node:vm';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const core = vm.createContext({});
for (const file of ['core-cases', 'core-readers', 'core-checks', 'core']) {
  vm.runInContext(read('lessons/' + file + '.js'), core);
}
vm.runInContext(read('audio/index.js'), core);
vm.runInContext(`
  globalThis.daily = expandedCore;
  globalThis.plans = Array.from({length: 596}, (_, i) => Object.values(distributeCore(i + 5)));
`, core);
const {daily, coreChecks, coreReaders, courseAudio, plans} = core;
assert.equal(daily.length, 180);
assert.equal(new Set(daily.map(day => day.primary)).size, 180);
assert.equal(coreChecks.length, 30);
assert.equal(coreReaders.length, 31);
assert.equal(courseAudio.length, 30);
plans.forEach((plan, index) => {
  assert(plan.every(value => value >= 1));
  assert.equal(plan.reduce((sum, item) => sum + item, 0), index + 5);
});
let files = 0;
daily.forEach((day, i) => {
  assert.equal(day.id, 'd' + (i + 1));
  assert.equal(day.phase, Math.floor(i / 30));
  assert.equal(day.reading.length, 6);
  assert.equal(coreChecks[day.group].length, 6);
  assert(coreChecks[day.group][day.position].every(Boolean));
  assert(new Set(day.segments.map(part => part.role)).size >= 2);
  const pack = courseAudio[day.group];
  const times = pack.timing[day.id];
  assert.equal(times.length, day.segments.length);
  for (const [start, end] of times) assert(start >= 0 && end > start);
  if (day.position === 0) {
    const file = new URL('../' + pack.path, import.meta.url);
    assert.equal(statSync(file).size, pack.bytes);
    if (process.argv.includes('--media')) {
      const seconds = Number(execFileSync('ffprobe', [
        '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file.pathname
      ], {encoding: 'utf8'}));
      const end = Object.values(pack.timing).at(-1).at(-1)[1];
      assert(seconds >= end && seconds - end < .15, pack.path);
    }
    files++;
  }
});

const grammar = vm.createContext({});
for (let n = 1; n <= 4; n++) vm.runInContext(read('lessons/grammar-0' + n + '.js'), grammar);
const source = read('lessons/grammar.js');
const decoder = source.slice(source.indexOf('function decodeGrammar'), source.indexOf('const course'));
vm.runInContext(decoder + '\n' + 'globalThis.daily = decodeGrammar(grammarBatches);', grammar);
assert.equal(grammar.daily.length, 90);
assert.equal(new Set(grammar.daily.map(day => day.title)).size, 90);
grammar.daily.forEach(day => {
  assert.equal(day.rules.length, 3, day.title);
  assert(day.flow.includes('→'), day.title);
  assert.equal(day.models.length, 4, day.title);
  assert(day.translation.every(Boolean) && day.production.every(Boolean), day.title);
  assert(day.mistake.includes('→'), day.title);
  assert(day.questions.length >= 5 && day.questions.length <= 10, day.title);
  for (const item of day.questions) {
    assert(item.prompt.includes('___') && item.answer && item.distractor && day.rules[item.rule], day.title);
  }
});
console.log('Validated 90 grammar lessons, 180 main lessons, 596 time plans and ' + files + ' audio packs.');
