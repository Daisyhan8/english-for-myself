'use strict';

const $ = id => document.getElementById(id);
function load(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || '{}') || {};
  } catch {
    return {};
  }
}

function decodeGrammar(batches) {
  return batches.flatMap(batch => batch.trim().split(/\n{2,}/).map(block => {
    const [header, rules, models, questions, transfer] = block.split('\n');
    const [title, flow] = header.split('|');
    const [mistake, translation, production] = transfer.split('|');
    return {
      title, flow: flow.replaceAll('⟶', '→'), rules: rules.split('|'), models: models.split('|'), mistake,
      translation: translation.split('~'), production: production.split('~'),
      questions: questions.split(/(?<=~[123]);/).map(line => {
        const [prompt, choices, rule] = line.split('~');
        const [answer, distractor] = choices.split('/');
        return {prompt, answer, distractor, rule: Number(rule) - 1};
      })
    };
  }));
}

const course = decodeGrammar(globalThis.grammarBatches);
const key = 'efm-grammar-course';
const prior = load('efm-grammar');
const state = {
  day: 0, minutes: prior.minutes || {weekday: 30, weekend: 30},
  done: {}, notes: {}, wrong: {}, ink: {}, ...load(key)
};
let day = Math.max(0, Math.min(course.length - 1, Number(state.day) || 0));
const weekday = $('settings').elements.weekday;
const weekend = $('settings').elements.weekend;
weekday.value = state.minutes.weekday;
weekend.value = state.minutes.weekend;

function save() {
  state.day = day;
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    $('notice').textContent = '本机存储已满，最近的修改未保存。';
  }
}

function node(tag, content) {
  const el = document.createElement(tag);
  if (content !== undefined) el.textContent = content;
  return el;
}

function archiveWords() {
  return load('efm2').words || {};
}

function words(text, tag = 'p') {
  const el = node(tag);
  const saved = new Set(Object.keys(archiveWords()).map(word => word.toLowerCase()));
  for (const part of text.split(/([A-Za-z]+(?:['’-][A-Za-z]+)*)/g)) {
    if (!/^[A-Za-z]/.test(part)) {
      el.append(part);
      continue;
    }
    const token = node('span', part);
    const word = part.toLowerCase();
    token.dataset.word = word;
    if (saved.has(word)) token.dataset.saved = '';
    el.append(token);
  }
  return el;
}

const canvas = $('ink');
const paper = $('paper');
const context = canvas.getContext('2d');
let active = null;
let pointer = null;
let writing = false;
let lastPen = 0;

function paint() {
  context.clearRect(0, 0, canvas.width, canvas.height);
  const strokes = state.ink[day] || [];
  for (const stroke of active ? [...strokes, active] : strokes) {
    context.strokeStyle = stroke.color;
    context.lineWidth = 2 * devicePixelRatio;
    context.lineJoin = 'round';
    context.lineCap = 'round';
    context.beginPath();
    const [first, ...rest] = stroke.points;
    context.moveTo(first[0] * canvas.width, first[1] * canvas.height);
    if (!rest.length) context.lineTo(first[0] * canvas.width + 0.1, first[1] * canvas.height);
    for (const [x, y] of rest) context.lineTo(x * canvas.width, y * canvas.height);
    context.stroke();
  }
}

function resize() {
  canvas.width = Math.max(1, Math.round(paper.clientWidth * devicePixelRatio));
  canvas.height = Math.max(1, Math.round(paper.clientHeight * devicePixelRatio));
  paint();
}

function point(event) {
  const bounds = canvas.getBoundingClientRect();
  return [(event.clientX - bounds.left) / bounds.width, (event.clientY - bounds.top) / bounds.height];
}

paper.onpointerdown = event => {
  if ((!writing && event.pointerType !== 'pen') || active) return;
  event.preventDefault();
  pointer = event.pointerId;
  paper.setPointerCapture(pointer);
  active = {color: $('color').value, points: [point(event)]};
  paint();
};
paper.onpointermove = event => {
  if (pointer !== event.pointerId || !active) return;
  active.points.push(point(event));
  paint();
};
paper.onpointerup = paper.onpointercancel = event => {
  if (pointer !== event.pointerId || !active) return;
  (state.ink[day] ??= []).push(active);
  active = null;
  pointer = null;
  lastPen = Date.now();
  save();
  paint();
};
paper.onclick = event => {
  const token = event.target.closest('[data-word]');
  if (!token || writing || event.pointerType === 'pen' || Date.now() - lastPen < 350) return;
  const word = token.dataset.word;
  const core = load('efm2');
  core.words ??= {};
  try {
    if (!Object.keys(core.words).some(item => item.toLowerCase() === word)) {
      Object.defineProperty(core.words, word, {
        value: {en: word, cn: '', stage: 0, due: Date.now()}, enumerable: true
      });
      localStorage.setItem('efm2', JSON.stringify(core));
    }
    for (const el of paper.querySelectorAll('[data-word]')) {
      if (el.dataset.word === word) el.dataset.saved = '';
    }
    $('notice').textContent = word + ' 已收藏';
  } catch {
    $('notice').textContent = '单词收藏未保存。';
  }
};
$('mode').onclick = () => {
  writing = !writing;
  paper.style.touchAction = writing ? 'none' : 'pan-y';
  paper.style.userSelect = writing ? 'none' : 'auto';
  $('mode').setAttribute('aria-pressed', writing);
  $('mode').textContent = writing ? '退出手写批注' : '开启手写批注';
};
$('undo').onclick = () => {
  state.ink[day]?.pop();
  save();
  paint();
};
new ResizeObserver(resize).observe(paper);

function target() {
  return state.minutes[[0, 6].includes(new Date().getDay()) ? 'weekend' : 'weekday'];
}

function updateProgress() {
  $('progress').textContent = '已完成 ' + Object.keys(state.done).length + '/' + course.length
    + ' · 待复习 ' + Object.keys(state.wrong).length + ' 题';
}

function mountQuestion(host, index, number, recall = false) {
  const lesson = course[index];
  const item = lesson.questions[number];
  const id = [index, number, recall ? 'recall' : 'form'].join(':');
  const wrap = node('div');
  wrap.className = 'exercise';
  const task = recall ? '替换错误部分：' + item.prompt.replace('___', '[' + item.distractor + ']') : item.prompt;
  wrap.append(node('p', '第 ' + (index + 1) + ' 课 · ' + task));
  const feedback = node('p');
  feedback.setAttribute('role', 'status');
  const check = input => {
    const normalize = value => value.trim().toLowerCase().replace(/[’]/g, "'").replace(/[.!?]$/, '');
    const correct = normalize(input) === normalize(item.answer);
    if (correct) delete state.wrong[id];
    else state.wrong[id] = true;
    feedback.textContent = (correct ? '正确。' : '参考答案：' + item.answer + '。') + lesson.rules[item.rule];
    updateProgress();
    save();
  };
  if (recall) {
    const form = node('form');
    const input = node('input');
    input.required = true;
    input.setAttribute('aria-label', '填写空格');
    if (item.answer === 'Ø' || item.distractor === 'Ø') input.placeholder = '无需填词时输入 Ø';
    const button = node('button', '检查');
    form.append(input, button);
    form.onsubmit = event => {
      event.preventDefault();
      check(input.value);
    };
    wrap.append(form);
  } else {
    const choices = [item.answer, item.distractor];
    if ((index + number) % 2) choices.reverse();
    for (const choice of choices) {
      const button = node('button', choice);
      button.onclick = () => check(choice);
      wrap.append(button);
    }
  }
  wrap.append(feedback);
  host.append(wrap);
}

function modelAnswer(label, entry, lesson) {
  const details = node('details');
  details.append(node('summary', '参考答案与检查点'));
  details.append(node('p', entry[1]), node('p', lesson.rules[0]));
  const area = node('div');
  area.append(node('h3', label), node('p', entry[0]), details);
  return area;
}

function renderPractice() {
  const m = target();
  const lesson = course[day];
  const full = lesson.questions.map((_, i) => [i, false]);
  for (let i = 0, n = Math.min(15 - full.length, lesson.questions.length); i < n; i++) full.push([i, true]);
  const unique = full;
  const count = Math.min(unique.length, m < 30 ? Math.max(2, Math.floor(m / 3)) : 10 + Math.floor((m - 30) / 10));
  const explanation = Math.max(1, Math.round(m * .3));
  const practice = Math.max(2, Math.round(m * .4));
  const review = m - explanation - practice;
  $('timePlan').textContent = '今日额外 ' + m + ' 分钟 · 讲解与例句 ' + explanation + ' 分钟 · '
    + count + ' 道练习 ' + practice + ' 分钟 · 翻译、造句与复盘 ' + review + ' 分钟';
  $('quiz').replaceChildren();
  $('more').replaceChildren();
  $('moreDetails').hidden = count === unique.length;
  unique.forEach(([n, recall], i) => mountQuestion(i < count ? $('quiz') : $('more'), day, n, recall));
}

function render() {
  const lesson = course[day];
  $('day').value = day;
  $('prev').disabled = day === 0;
  $('next').disabled = day === course.length - 1;
  $('review').replaceChildren();
  $('notice').textContent = '';
  const diagram = node('figure');
  const flow = node('div');
  flow.className = 'diagram';
  lesson.flow.split('→').forEach((text, i) => {
    if (i) flow.append(node('b', '→'));
    flow.append(node('span', text.trim()));
  });
  diagram.append(node('figcaption', '结构图'), flow);
  const examples = node('ol');
  const sentences = [...lesson.models, ...lesson.questions.map(q => q.answer.split(' — ').reduce((sentence, answer) => sentence.replace('___', answer === 'Ø' ? '' : answer), q.prompt.split('（')[0].trim()).replace(/ +([.?,])/g, '$1').replace(/^ +/, ''))];
  sentences.slice(0, 8).forEach(text => {
    const example = words(text, 'li');
    const play = node('button', '▶');
    play.setAttribute('aria-label', '朗读例句：' + text);
    play.onclick = () => VoiceStudio.speak(text);
    example.append(' ', play);
    examples.append(example);
  });
  $('lesson').replaceChildren(node('h2', 'Day ' + (day + 1) + ' · ' + lesson.title), diagram,
    ...lesson.rules.map(rule => words(rule)), node('h3', '例句'), examples,
    node('h3', '易错点'), words(lesson.mistake));
  $('transfer').replaceChildren(modelAnswer('翻译', lesson.translation, lesson), modelAnswer('造句', lesson.production, lesson));
  $('notes').value = state.notes[day] || '';
  $('done').disabled = !!state.done[day];
  $('done').textContent = state.done[day] ? '本课已完成' : '完成本课';
  updateProgress();
  renderPractice();
  resize();
}

$('settings').onsubmit = event => {
  event.preventDefault();
  state.minutes = {weekday: Number(weekday.value), weekend: Number(weekend.value)};
  save();
  renderPractice();
};
course.forEach(({title}, i) => $('day').add(new Option('Day ' + (i + 1) + ' · ' + title, i)));
function go(index) {
  VoiceStudio.stop();
  active = null;
  pointer = null;
  day = index;
  save();
  render();
}
$('day').onchange = () => go(Number($('day').value));
$('prev').onclick = () => go(day - 1);
$('next').onclick = () => go(day + 1);
$('notes').oninput = () => {
  state.notes[day] = $('notes').value;
  save();
};
$('done').onclick = () => {
  state.done[day] = true;
  save();
  $('done').disabled = true;
  $('done').textContent = '本课已完成';
  updateProgress();
};
$('wrong').onclick = () => {
  const entries = Object.keys(state.wrong);
  $('review').replaceChildren();
  if (!entries.length) $('review').append(node('p', '暂无待复习题目。'));
  for (const id of entries) {
    const [index, number, kind] = id.split(':');
    if (course[index]?.questions[number]) mountQuestion($('review'), Number(index), Number(number), kind === 'recall');
  }
};
$('test').onclick = () => {
  $('review').replaceChildren();
  for (let i = 0; i < 10; i++) {
    const index = Math.round(i * (course.length - 1) / 9);
    mountQuestion($('review'), index, i % course[index].questions.length);
  }
};
render();
