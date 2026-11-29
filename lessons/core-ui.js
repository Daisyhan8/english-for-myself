'use strict';

const skillLabels = {
  listening: ['听力', 'Listening'], speaking: ['口语', 'Speaking'],
  reading: ['阅读', 'Reading'], writing: ['写作', 'Writing'], words: ['词汇', 'Words']
};
const phaseLabels = ['A2–B1', 'B1', 'B1–B2', 'B2', 'B2', 'B2+'];
const writingFormats = [
  ['a short message', 'Say why you are writing, give the essential details and ask for one clear action.'],
  ['a first-person account', 'Put the events in order. Include a turning point and the result.'],
  ['a confirmation email', 'Name the reference or item, state the condition and ask the recipient to confirm it.'],
  ['a comparison', 'Describe the two positions fairly. Use a detail from each source.'],
  ['a recommendation', 'State your preferred option and a condition that could change your decision.'],
  ['a decision record', 'Record the decision, its evidence, the next action and the owner of that action.']
];
const speakingRounds = [
  'Give the other person the essential facts in 30 seconds. Wait for a clarification question and answer it.',
  'Retell the events with first, then and finally. Repeat without notes and correct one missing detail.',
  'Play both sides of a clarification call. Ask for one condition to be repeated and confirm it in your own words.',
  'Describe the issue as each of two people. Give one reason each would accept and one each would question.',
  'Recommend one option. Speak again as a listener who needs to challenge the main assumption.',
  'Give a brief handover. State what was confirmed, what is open and when the next update is due.'
];

function coreTarget() {
  const key = [0, 6].includes(new Date().getDay()) ? 'weekend' : 'weekday';
  const value = s.coreMinutes?.[key];
  if (Number.isInteger(value) && value >= 5 && value <= 600) return value;
  if (s.mode !== 'auto' && Number(s.mode) >= 5 && Number(s.mode) <= 600) return Number(s.mode);
  return key === 'weekday' ? 60 : 180;
}

function saveCoreTime(form) {
  s.coreMinutes = {
    weekday: Number(form.elements.weekday.value),
    weekend: Number(form.elements.weekend.value)
  };
  s.mode = 'auto';
  save();
  render();
}

function coreTimeMarkup() {
  const fixed = s.mode !== 'auto' ? Number(s.mode) : 0;
  const {weekday = fixed || 60, weekend = fixed || 180} = s.coreMinutes || {};
  return `<form onsubmit="event.preventDefault();saveCoreTime(this)">
    <label>${tr('工作日主课', 'Weekday course')} <input name="weekday" type="number" min="5" max="600" required value="${weekday}"> min</label>
    <label>${tr('周末主课', 'Weekend course')} <input name="weekend" type="number" min="5" max="600" required value="${weekend}"> min</label>
    <button>${tr('保存学习时间', 'Save study time')}</button>
  </form><p><a href="grammar.html">${tr('独立设置额外语法时间', 'Set separate grammar time')}</a></p>`;
}

function evidenceList(items) {
  return '<ol>' + items.map(item => '<li>' + esc(item) + '</li>').join('') + '</ol>';
}

function reference(summary, p) {
  return '<details><summary>' + esc(summary) + '</summary>' + p + '</details>';
}

function assignments(items, minutes, interval) {
  const count = assignedCount(minutes, 1, items.length, interval);
  return evidenceList(items.slice(0, count)) + (count < items.length
    ? reference(tr('额外练习', 'Additional practice'), evidenceList(items.slice(count))) : '');
}

function soundControls(item) {
  const segments = item.segments;
  const options = segments.map((_, i) => `<option>${i + 1}</option>`).join('');
  return `<div class="course-player" data-course-player>
    <div class="audio-actions">
      <button data-audio-action="all">全文播放</button><button data-audio-action="pause">暂停</button>
      <button data-audio-action="resume">继续</button><button data-audio-action="stop">停止</button>
      <button data-audio-action="transcript">显示或隐藏原文</button>
    </div>
    <div class="audio-settings">
      <label>语速 <input data-speed type="number" min=".5" max="2" step=".05" required> ×</label>
      <label>句间停顿 <input data-gap type="number" min="0" max="10000" step="100" required> ms</label>
      <label>从第 <select data-loop-from>${options}</select> 句</label>
      <label>到第 <select data-loop-to>${options}</select> 句</label>
      <label>循环 <input data-repeats type="number" min="1" max="50" required> 次</label>
      <button data-audio-action="loop">播放所选范围</button>
    </div>
    <p data-player-status role="status"></p>
    <div data-transcript hidden>${segments.map((part, i) => `
      <div data-segment-mark="${i}">
        <button data-audio-action="sentence" data-segment="${i}" aria-label="播放第 ${i + 1} 句">▶ ${i + 1}</button>
        <strong>${esc(part.role)}</strong>
        ${readingMarkup(part.text, 'course-' + item.id + '-audio-' + part.id)}
      </div>`).join('')}</div>
  </div>`;
}

function courseMarkup(item, skill) {
  const minutes = distributeCore(coreTarget())[skill];
  const planned = dailyStudyPlan().plan[skill];
  const extension = minutes >= 28;
  const advanced = item.phase >= 3;
  const heading = `<div class="course-intro"><strong>${esc(item.title)}</strong>
    <p>${phaseLabels[item.phase]} · 今日建议 ${planned} min · ${esc(item.focus.task)}</p></div>`;
  const source = text => esc(text);
  const materials = item.reading.map((text, i) => {
    const key = 'course-' + item.id + '-reading-' + i;
    const block = readingMarkup(text, key) + recitationReadingFavorite(key, item.title + ' · ' + (i+1));
    return i < assignedCount(minutes, 1, item.reading.length, 8) ? block
      : reference(tr('拓展材料', 'Additional source') + ' ' + (i + 1), block);
  }).join('');
  const extendedText = globalThis.coreReaders[item.group];
  const extensionKey = 'course-' + item.id + '-reader';
  const extendedReading = readingMarkup(extendedText, extensionKey) + recitationReadingFavorite(extensionKey, item.title + ' · 拓展');
  const reader = extension ? extendedReading : reference('拓展阅读 / Parallel reading', extendedReading);
  const [question, answer] = globalThis.coreChecks[item.group][item.position];
  const evidence = '<p>' + esc(question) + '</p>' + reference('参考答案 / Check your answer', '<p>' + esc(answer) + '</p>');
  const bonus = item.group === globalThis.coreReaders.length - 2
    ? reference('综合复盘 / Public project review', readingMarkup(globalThis.coreReaders.at(-1), 'course-' + item.id + '-project'))
    : '';
  const sample = formatCoreSample(item);
  if (skill === 'listening') {
    const tasks = [
      'First play: without looking at the transcript, write the main subject and the action or issue you heard.',
      'Second play: note the speaker and identify one precise detail from each turn. Mark any detail you are unsure about.',
      'Choose one sentence with a condition, time reference or qualification. Replay it and transcribe it.',
      'Listen again from another speaker’s point of view. Which detail would they ask you to confirm, and why?',
      'Loop two sentences. Mark stressed words, reductions and pauses. Shadow them twice, then listen back.',
      'Give a spoken summary. Use the transcript to check that you did not convert an estimate, plan or suggestion into a confirmed event.',
      'Switch to a different installed accent in Voice Studio and use device playback. List words or rhythms you heard differently.',
      'Ask a partner or record yourself asking three follow-up questions. Answer with details from the recording.'
    ];
    return heading + assignments(tasks, minutes, 4) + soundControls(item) + evidence
      + reference(tr('听写与理解核对', 'Check your dictation and understanding'),
        '<p>' + source(item.primary) + '</p><p>Find the words in the recording that support each detail in your notes.</p>');
  }
  if (skill === 'speaking') {
    const tasks = [
      speakingRounds[item.position],
      'Borrow one useful expression from the source. Record a first attempt. Compare your word stress and linking with the playback.',
      'Repeat without reading. Keep the facts, but shorten the wording and replace one unclear reference with a specific noun.',
      'Switch roles. Ask a follow-up question that requires a specific answer about this case.',
      'Add a realistic interruption. Acknowledge it, finish the important point and check the listener understood.',
      'Listen to both recordings. Mark one unclear phrase, one unnecessary pause and one successful reformulation.',
      'Deliver a third version at natural speed with no notes. Name the part you would practise again tomorrow.'
    ];
    return heading + readingMarkup(item.primary, 'course-' + item.id + '-speaking')
      + assignments(tasks, minutes, 4) + soundControls(item)
      + `${btn('录音','record()')}${btn('停止录音','stopRec()')}
        <p id="recStatus" role="status"></p><audio id="audio" controls></audio>
        <a id="audioDownload">保存录音</a>`;
  }
  if (skill === 'reading') {
    const tasks = [
      'Skim the first document. Give it a six-word heading that captures the most important point.',
      'Underline a detail that supports your heading. Decide whether it is a fact, a proposal, an estimate or someone’s recollection.',
      dailyFocus[item.position].task,
      'Read the second source. Add two facts that the first source does not supply.',
      advanced ? 'Mark where the evidence stops. State what additional source would resolve the uncertainty.' :
        'Make a timeline or short checklist based on the documents. Compare it with the original order of the information.',
      'Compare two further sources. What changes because the speaker, time or purpose changes?',
      'Write a three-sentence synthesis. Attribute each claim so a reader knows which source supports it.',
      'Return to two useful expressions after closing the material. Define them in English, then use them in a different context.'
    ];
    return heading + materials + reader + bonus + evidence + btn('朗读主文', "speak(expandedCore[s.day].primary)") + assignments(tasks, minutes, 4)
      + reference('核对证据 / Evidence', '<p>' + source(item.primary) + '</p><p>' + source(item.reading[1]) + '</p>');
  }
  const [format, instructions] = writingFormats[item.position];
  const scale = minutes < 8 ? '30–60' : minutes < 18 ? (advanced ? '110–150' : '70–110') :
    extension ? (advanced ? '220–300' : '150–210') : (advanced ? '150–210' : '100–150');
  const tasks = [
    'Draft ' + format + ' of ' + scale + ' words. ' + instructions,
    'Check the reader, purpose and audience. Highlight two source details in your draft that must survive editing.',
    'Read your first draft aloud. Check the focus, dates, articles and verb forms. Rewrite one sentence that could be misunderstood.',
    'Compare your draft with the reference model. Make a second version for a person who has not read the source.',
    'Write an alternative for a different stakeholder. Use a more formal or more conversational register as appropriate.',
    'Write a three-line self-review. Note one decision you made, one change after editing and what you will check next time.'
  ];
  return heading + readingMarkup(item.primary, 'course-' + item.id + '-writing')
    + assignments(tasks, minutes, 4)
    + reference('英文参考表达 / Model extract', readingMarkup(sample, 'course-' + item.id + '-writing-model')
      + btn('朗读参考表达', 'speak(formatCoreSample(expandedCore[s.day]))'))
    + '<p><a href="writing.html">写作批改 · Writing Studio</a></p>';
}

function formatCoreSample(item) {
  const sentences = splitSentences(item.primary);
  const next = splitSentences(item.reading[1]);
  return [
    sentences.join(' '),
    sentences[0] + ' ' + next[next.length - 1],
    sentences[0] + ' Could you confirm the next step in writing?',
    sentences[0] + ' ' + next[0] + ' These accounts highlight different parts of the same issue.',
    sentences[0] + ' ' + next[0] + ' Before deciding, I would confirm which option meets the main constraint.',
    sentences.join(' ') + ' Please record who will make the next update.'
  ][item.position];
}
