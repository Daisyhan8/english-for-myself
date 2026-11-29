import {readFileSync, statSync} from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
const files = new Map();
const ctx = vm.createContext({localStorage: {
  getItem: key => files.get(key), setItem: (key, value) => files.set(key, value)
}});
const run = source => vm.runInContext(source, ctx);
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const sentences = text => (text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || []).map(line => line.trim()).filter(Boolean);
ctx.splitSentences = sentences;
for (const name of ['content', 'learning', 'store', 'audio-index']) run(read('recitation/' + name + '.js'));
const {recitationLessons, recitationChunks, recitationAudio, RecitationLearning: learning} = ctx;
const lessons = Object.values(recitationLessons);
assert(lessons.length > 0 && lessons.length <= 180);
assert.equal(new Set(lessons.map(lesson => lesson.title)).size, lessons.length);
let assets = new Set();
for (const lesson of lessons) {
  const paragraphs = lesson.paragraphs;
  const english = paragraphs.map(([en])=>en);
  const regular = learning.count(english.slice(0, 2).join(' '));
  const extended = learning.count(english.join(' '));
  assert(regular >= 80 && regular <= 120, lesson.id + ' weekday ' + regular);
  assert(extended >= 150 && extended <= 250, lesson.id + ' weekend ' + extended);
  assert(paragraphs.every(([en, zh])=>en && /\p{Script=Han}/u.test(zh)), lesson.id);
  assert(lesson.context && lesson.logic && lesson.pronunciation);
  assert(lesson.chunks.length >= 5 && lesson.chunks.length <= 10);
  assert(lesson.chunks.every(key => recitationChunks[key]?.length === 8 && recitationChunks[key].every(Boolean)), lesson.id);
  assert(lesson.exercises.length >= 5 && lesson.exercises.length <= 10 && lesson.exercises.every(pair=>pair.length===2 && pair.every(Boolean)));
  assert(lesson.questions.length >= 3 && lesson.questions.length <= 5 && lesson.questions.every(pair=>pair.length===2 && pair.every(Boolean)));
  assert.equal(lesson.output.length, 4);
  for (const preset of ['en-US','en-GB']) {
    const pack = recitationAudio[lesson.id]?.[preset];
    if (!pack && process.argv.includes('--require-audio')) assert.fail(lesson.id + ' has no ' + preset + ' audio');
    if (!pack) continue;
    const clips = pack.timing[lesson.id];
    assert.equal(clips.length, english.flatMap(sentences).length, lesson.id + ' ' + preset);
    assert(clips.every(([start,end],i)=>start>=0 && end>start && (i===0 || start===clips[i-1][1])));
    assert.equal(statSync(new URL('../' + pack.path, import.meta.url)).size, pack.bytes);
    assets.add(pack.path);
  }
}
const examples = [
  ['We met at noon.', 'We met noon.', 'missing'],
  ['She checked the boxes.', 'She checks the boxes.', 'form'],
  ['We received your message.', 'We recieved your message.', 'spelling'],
  ['Please collect both cartons.', 'Please both collect cartons.', 'order'],
  ['Thanks for the update.', 'Thanks for the report.', 'different']
];
for (const [expected, actual, kind] of examples) assert(learning.compare(expected, actual).parts.some(part => part.type===kind));
assert.equal(learning.compare('Please send it.', 'PLEASE send it!').accuracy, 100);
const sentence = 'Please keep the receipt. Then call me.';
assert.equal(Object.keys(learning.modes).length, 7);
assert.equal(learning.cue(sentence, 'blank'), '');
assert.equal(learning.cue(sentence, 'starts'), 'Please …\nThen …');
assert(!learning.cue(sentence, 'keywords', ['keep the receipt']).includes('receipt'));
assert.equal(learning.allocation(8, [1,2,3]).paragraphs, 1);
assert.equal(learning.allocation(35, [1,2,3]).paragraphs, 3);
assert.equal(run(`(() => {
  const {next, dateKey} = RecitationStore;
  const anchor = new Date(2026, 10, 30, 12);
  let value = {};
  const check = [0,1,2,4,7,14].map(day => {
    const at = new Date(2026, 10, 30 + day, 12);
    value = next(value, 'fluent', at);
    return value.next;
  });
  return check.join(',') === [1,2,4,7,14,30].map(day=>dateKey(anchor,day)).join(',')
    && next({...value, repeatedErrors:3, pendingErrors:3}, 'again', anchor).next === dateKey(anchor,1);
})()`), true);
console.log('Validated ' + lessons.length + ' bilingual recitation lessons, seven cues, word alignment, review dates and ' + assets.size + ' audio assets.');
