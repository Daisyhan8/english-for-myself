'use strict';

const recitationCatalog = () => globalThis.recitationLessons || {};
const recitationChunks = () => globalThis.recitationChunks || {};
let recitationMode = 'full';
let recitationFull = false;
let recitationSelected = '';
const recitationCategory = {daily:'日常英语', business:'商务英语', opinion:'观点表达', story:'叙事与口语'};
const recitationRatings = {again:'未掌握', learning:'基本掌握', fluent:'熟练掌握'};

function recitationMinutes() {
  const key = [0, 6].includes(new Date().getDay()) ? 'weekend' : 'weekday';
  return Math.min(coreTarget(), RecitationStore.read().plan[key]);
}

function dailyStudyPlan() {
  const minutes = recitationCatalog()[lesson().id] ? recitationMinutes() : 0;
  return {plan: distributeCore(coreTarget() - minutes), minutes};
}

function saveRecitationTime(form) {
  RecitationStore.update(store => {
    store.plan = {weekday: Number(form.elements.recWeek.value), weekend: Number(form.elements.recWeekend.value)};
  });
  render();
}

function recitationTimeMarkup() {
  const {weekday, weekend} = RecitationStore.read().plan;
  return `<form onsubmit="event.preventDefault();saveRecitationTime(this)">
    <label>工作日背诵 <input name="recWeek" type="number" min="0" max="240" value="${weekday}" required> 分钟</label>
    <label>周末背诵 <input name="recWeekend" type="number" min="0" max="240" value="${weekend}" required> 分钟</label>
    <button>保存背诵时间</button>
  </form><p>背诵时间包含在主课预算内。设为 0 分钟时仍可自行练习；听说读写教材随时可打开。</p>`;
}

function recitationEntry(id) {
  const course = recitationCatalog()[id];
  if (course) return course;
  const item = RecitationStore.read().library[id];
  if (!item) return null;
  return {
    ...item, personal: true, title: item.title || '个人文章', level: '自选',
    paragraphs: item.text.split(/\n\s*\n/).filter(Boolean).map((text, i) =>
      [text, item.translation.split(/\n\s*\n/)[i] || '']),
    chunks: [], exercises: [], questions: [], output: null
  };
}

function openRecitation(id = lesson().id) {
  recitationSelected = id;
  recitationMode = 'full';
  recitationFull = false;
  go('recitation');
}

function favoriteReading(key, title) {
  const unit = Array.from(document.querySelectorAll('.inkUnit')).find(el => el.dataset.inkKey === key);
  const paragraph = unit?.querySelector('[id="readingPaper"] p')?.textContent;
  if (!paragraph) return;
  RecitationStore.add({id: 'reading-' + key, title, text: paragraph, category: '阅读摘录'});
  const signal = document.querySelector('[data-rec-favorite="' + CSS.escape(key) + '"]');
  if (signal) signal.textContent = '已收藏至背诵库';
}

function recitationReadingFavorite(id, title) {
  return `<button class="secondary" data-rec-favorite="${esc(id)}" data-rec-title="${esc(title)}">收藏段落</button>`;
}

function recitationQueue() {
  const state = RecitationStore.read();
  const due = RecitationStore.due(state).filter(([id]) => recitationEntry(id));
  return `<section><h2>今日待复习 · ${due.length}</h2>${due.length ? due.map(([id, entry]) =>
    `<p><button data-open-rec="${esc(id)}">${esc(recitationEntry(id).title)}</button>
      ${esc(entry.next)} · ${recitationRatings[entry.rating] || '练习'}</p>`).join('') : '<p>今天暂无到期材料。</p>'}</section>`;
}

function recitationLibraryMarkup() {
  const state = RecitationStore.read();
  const groups = Object.create(null);
  for (const item of Object.values(state.library)) (groups[item.category || '未分类'] ??= []).push(item);
  const categories = ['日常英语','商务英语','语法','口语','观点表达','叙事与口语','阅读摘录','英文日记','未分类'];
  const categoryOptions = chosen => [...new Set([...categories, chosen].filter(Boolean))]
    .map(category => `<option ${category===chosen?'selected':''}>${esc(category)}</option>`).join('');
  return `<section><h2>个人背诵库</h2>
    <form id="rec-import">
      <label>标题 <input name="title" maxlength="120" required></label>
      <label>分类 <select name="category">${categoryOptions('日常英语')}</select></label>
      <label>复习间隔（0 为自适应） <input name="interval" type="number" min="0" max="365" value="0" required></label>
      <label>英文正文 <textarea name="text" maxlength="12000" required></textarea></label>
      <label>或导入英文文本 <input id="rec-file" type="file" accept=".txt,text/plain"></label>
      <label>中文提示（选填） <textarea name="translation" maxlength="12000"></textarea></label>
      <button>加入背诵库</button>
    </form><p data-rec-status role="status"></p></section>${recitationQueue()}
    ${Object.entries(groups).map(([group, items]) => `<section><h2>${esc(group)}</h2>${items.map(item =>
      `<details><summary>${esc(item.title)}</summary>
        <button data-open-rec="${esc(item.id)}">开始复习</button>
        <form data-rec-edit="${esc(item.id)}">
          <label>标题 <input name="title" maxlength="120" required value="${esc(item.title)}"></label>
          <label>分类 <select name="category">${categoryOptions(item.category)}</select></label>
          <label>复习间隔 <input name="interval" type="number" min="0" max="365" value="${item.interval || 0}" required></label>
          ${recitationCatalog()[item.id] ? '' : `<label>英文正文 <textarea name="text" maxlength="12000" required>${esc(item.text)}</textarea></label>
            <label>中文提示 <textarea name="translation" maxlength="12000">${esc(item.translation || '')}</textarea></label>`}
          <button>保存修改</button><button type="button" data-rec-delete="${esc(item.id)}">移除收藏</button>
        </form></details>`).join('')}</section>`).join('')}`;
}

function renderRecitation() {
  const id = recitationSelected || lesson().id;
  const entry = recitationEntry(id);
  const catalog = Object.entries(recitationCatalog());
  const available = `<label>已发布课文 <select id="rec-day"><option value="">选择一课</option>
     ${catalog.map(([key, item]) => `<option value="${key}" ${key === id ? 'selected' : ''}>
      Day ${key.slice(1)} · ${esc(item.title)}</option>`).join('')}</select></label>`;
  const top = `<section><h2>背诵训练 · Recitation</h2>
    <button data-rec-library>个人背诵库</button><button onclick="go('lesson')">返回每日课程</button>
    ${available}<p>已发布 ${catalog.length} / 180 课</p></section>`;
  if (!entry) {
    return top + '<section><p>这一天的背诵课尚未发布。可从上方选择已发布课程或打开个人背诵库。</p></section>' + recitationQueue();
  }
  const store = RecitationStore.read();
  const progress = store.progress[id] || {};
  const minutes = recitationMinutes();
  const dose = RecitationLearning.allocation(minutes, entry.paragraphs);
  const count = recitationFull ? entry.paragraphs.length : Math.min(dose.paragraphs, entry.paragraphs.length);
  const passages = entry.paragraphs.slice(0, count);
  const text = passages.map(([en]) => en).join('\n\n');
  const translation = passages.map(([,zh]) => zh).filter(Boolean);
  const chunks = entry.chunks.map(key => recitationChunks()[key]).filter(Boolean);
  const fullMark = passages.map(([en], i) => readingMarkup(en, 'recitation-' + id + '-p' + i)).join('');
  const hiddenMark = passages.map(([en], i) => `<p>${esc(RecitationLearning.cue(en, recitationMode, chunks.map(c => c[0]))
    || (recitationMode === 'blank' ? '第 ' + (i+1) + ' 段' : ''))}</p>`).join('');
  const modes = Object.entries(RecitationLearning.modes).map(([key, label]) => `<option value="${key}"
    ${key===recitationMode?'selected':''}>${label}</option>`).join('');
  const translate = translation.length ? translation.map(zh => '<p>' + esc(zh) + '</p>').join('') : '<p>这篇文章没有中文提示。</p>';
  const skills = entry.questions.length ? `<section><h2>主动输出</h2>
    ${evidenceList(entry.questions.map(([question]) => question))}
    ${reference('引导问题参考答案', evidenceList(entry.questions.map(([,answer]) => answer)))}
    <h3>脱稿复述</h3><p>${esc(entry.output[0])}</p>
    <h3>${dose.speaking} 分钟独立口语</h3><p>${esc(entry.output[1])}</p>
    <h3>联系自己的经历仿写</h3><p>${esc(entry.output[2])}</p>
    ${reference('输出示例', '<p>' + esc(entry.output[3]) + '</p>')}
    <label>我的输出草稿<textarea id="rec-output" maxlength="12000">${esc(progress.output || '')}</textarea></label>
  </section>` : '';
  const chunkMarkup = chunks.map(([phrase, meaning, structure, use, first, second, wrong, correction], i) => {
    const heading = `<p><strong>${esc(phrase)}</strong> · ${esc(meaning)}</p>`;
    const explanation = `<p>${esc(structure)} · ${esc(use)}</p>${evidenceList([first,second])}
      <p>误用 ${esc(wrong)}　改为 ${esc(correction)}</p>
      <button data-save-chunk="${i}">收藏语言块</button>`;
    return i < dose.chunks ? heading+explanation : reference(phrase, heading+explanation);
  }).join('');
  const exercises = entry.exercises.map(([task, answer], i) =>
    `<li><p>${esc(task)}</p>${reference('参考表达', '<p>' + esc(answer) + '</p>')}</li>`);
  const assigned = exercises.slice(0, dose.replacements).join('');
  const optional = exercises.slice(dose.replacements).join('');
  const source = expandedCore.find(item => item.id === id);
  const related = source ? `<p>当天主课 · ${esc(source.title)}。可把背诵里的语言块用于当天的口语或写作。</p>` : '';
  const audioMarkup = recitationAudioMarkup(id, text);
  return top + `<section class="rec-paper">
    <h2>${esc(entry.title)}</h2>
    <p>${esc(entry.level)} · ${esc(recitationCategory[entry.category] || entry.category || '')} · ${minutes} 分钟内任选 · ${RecitationLearning.count(text)} 词</p>
    ${related}${entry.context ? '<p>' + esc(entry.context) + '</p>' : ''}
    <label>背诵模式 <select id="rec-mode">${modes}</select></label>
    ${count < entry.paragraphs.length || recitationFull ? `<button id="rec-length">${recitationFull?'按今日时长选段':'展开全部段落'}</button>` : ''}
    <button id="rec-save">${store.library[id] ? '已收藏 · 更新收藏' : '收藏完整短文'}</button>
    <p data-rec-status role="status"></p>
    <div id="rec-passage">${recitationMode === 'full' ? fullMark : recitationMode === 'chinese' ? translate : hiddenMark}</div>
    ${recitationMode !== 'full' ? reference('查看英文原文', fullMark) : ''}
    ${recitationMode !== 'chinese' ? reference('中文翻译', translate) : ''}
    ${entry.logic ? reference('文章逻辑与句型', '<p>' + esc(entry.logic) + '</p>') : ''}
  </section>
  <section><h2>跟读与听写音频</h2>${audioMarkup}
    <details><summary>发音提示</summary><p>${esc(entry.pronunciation || '在句子中标出重读词，留意辅音接元音时的连读。听写时可先隐藏原文。')}</p></details>
    ${btn('录下跟读','record()')}${btn('停止录音','stopRec()')}
    <p id="recStatus" role="status"></p><audio id="audio" controls></audio><a id="audioDownload">保存录音</a>
  </section>
  ${chunkMarkup ? '<section><h2>核心语言块</h2>' + chunkMarkup + '</section>' : ''}
  <section><h2>闭卷默写</h2>
    <p>可切换到中文提示，或先听上方音频。键盘检查显示与当前选段原文的差异；同义改写请按意义自评。</p>
    <label>英文默写<textarea id="rec-dictation" maxlength="12000">${esc(progress.draft || '')}</textarea></label>
    <button id="rec-check">比对默写</button><div id="rec-diff" role="status"></div>
    <details><summary>Apple Pencil 手写默写</summary>
      <p>开启手写后可在下方写字。此处保留笔迹，键盘输入可进行自动比对。</p>
      ${readingMarkup(Array(Math.min(12, Math.max(5, passages.length * 4))).fill('＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿').join('\n'), 'recitation-' + id + '-draft-' + count)}
    </details>
  </section>
  ${exercises.length ? `<section><h2>句型替换与仿写</h2><ol>${assigned}</ol>
     ${optional ? reference('更多练习', '<ol start="' + (dose.replacements+1) + '">' + optional + '</ol>') : ''}
  </section>` : ''}${skills}
  <section><h2>记下掌握程度</h2>
    ${Object.entries(recitationRatings).map(([value, label]) => `<button data-rec-rating="${value}">${label}</button>`).join('')}
    <p id="rec-progress">${recitationProgress(progress)}</p>
    <button id="rec-log">记录实际学习分钟</button>
  </section><div id="rec-queue-slot">${recitationQueue()}</div>`;
}

function recitationProgress(progress) {
  return '背诵 ' + (progress.repetitions || 0) + ' 次 · 默写 ' + (progress.attempts || 0) + ' 次'
    + (progress.accuracy == null ? '' : ' · 最近原文匹配 ' + progress.accuracy + '%')
    + (progress.next ? ' · 下次 ' + progress.next : '')
    + (progress.rating ? ' · ' + recitationRatings[progress.rating] : '');
}

function recitationAudioMarkup(id, text) {
  const sentences = splitSentences(text);
  const options = sentences.map((_, i) => `<option>${i+1}</option>`).join('');
  return `<div data-course-player class="course-player" data-rec-audio>
    <div class="audio-actions">
      <button data-audio-action="all">全文播放</button><button data-audio-action="pause">暂停</button>
      <button data-audio-action="resume">继续</button><button data-audio-action="stop">停止</button>
    </div>
    <div class="audio-settings">
      <label>口音 <select id="rec-accent"><option value="en-US">美式</option><option value="en-GB">英式</option></select></label>
      <label>选择句子 <select data-loop-from>${options}</select></label>
      <select data-loop-to hidden>${options}</select><input type="hidden" data-gap value="300">
      <label>循环 <input data-repeats type="number" min="1" max="50" required> 次</label>
      <label>语速 <input data-speed type="number" min=".5" max="2" step=".05" required> ×</label>
      <button data-audio-action="loop">单句循环</button>
      <button data-audio-action="sentence" data-segment="0">播放单句</button>
      <button id="rec-download">下载所选口音音频</button>
    </div>
    <p data-player-status role="status"></p><p id="rec-audio-status" role="status"></p>
  </div>`;
}

function mountRecitationAudio(root, entry, text) {
  const host = root.querySelector('[data-rec-audio]');
  const accent = root.querySelector('#rec-accent');
  const download = root.querySelector('#rec-download');
  const flag = root.querySelector('#rec-audio-status');
  const preferred = RecitationStore.read().accent || VoiceStudio.preferences().accent;
  accent.value = preferred === 'en-GB' ? preferred : 'en-US';
  const from = host.querySelector('[data-loop-from]');
  const to = host.querySelector('[data-loop-to]');
  from.onchange = () => {
    to.value = from.value;
    host.querySelector('[data-segment]').dataset.segment = Number(from.value) - 1;
  };
  const packForAccent = () => globalThis.recitationAudio?.[entry.id]?.[accent.value];
  let revision = 0;
  async function showAudioStatus() {
    const pack = packForAccent();
    const token = ++revision;
    download.disabled = true;
    flag.textContent = pack ? '检查下载状态…' : '此篇当前使用设备已安装的英语语音。';
    if (!pack) return;
    const cached = await VoiceStudio.isDownloaded(pack);
    if (token !== revision) return;
    flag.textContent = cached ? '已下载 · 可离线播放'
      : '尚未下载 · ' + Math.round(pack.bytes / 1024) + ' KB';
    download.disabled = cached || !navigator.onLine;
  }
  const setup = () => {
    host.dispatchEvent(new Event('course-player-dispose'));
    VoiceStudio.installPlayer(host, {
      id:entry.id, segments: splitSentences(text).map((line, i) => ({id:String(i), role:'Recitation', text:line, voice:0}))
    }, {pack:packForAccent(), accent:accent.value, forceNeural:true});
    showAudioStatus();
  };
  accent.onchange = () => {
    RecitationStore.update(store => { store.accent = accent.value; });
    setup();
  };
  download.onclick = async () => {
    const pack = packForAccent();
    if (!pack) return;
    const token = ++revision;
    try {
      download.disabled = true;
      flag.textContent = '正在下载…';
      await VoiceStudio.download(pack);
      if (token === revision) showAudioStatus();
    } catch (error) {
      if (token !== revision) return;
      download.disabled = false;
      flag.textContent = error.message;
    }
  };
  setup();
}

function mountRecitation(root) {
  const filePicker = root.querySelector('#rec-file');
  if (filePicker) filePicker.onchange = async () => {
    const file = filePicker.files[0];
    if (!file) return;
    const form = filePicker.form;
    const status = root.querySelector('[data-rec-status]');
    try {
      const text = (await file.text()).trim();
      if (!text || text.length > 12000) {
        status.textContent = '请导入不超过 12,000 字符的 UTF-8 文本。';
        return;
      }
      form.elements.text.value = text;
      if (!form.elements.title.value.trim()) form.elements.title.value = file.name.replace(/\.txt$/i, '').slice(0, 120);
      status.textContent = '已读取文本，可编辑后收藏。';
    } catch {
      status.textContent = '无法读取文件。请使用 UTF-8 纯文本。';
    }
  };
  const id = recitationSelected || lesson().id;
  const entry = recitationEntry(id);
  const forms = root.querySelectorAll('#rec-import, [data-rec-edit]');
  for (const form of forms) {
    form.onsubmit = event => {
      event.preventDefault();
      const fields = form.elements;
      const text = fields.text?.value.trim();
      const title = fields.title.value.trim();
      if ((fields.text && !text) || !title) return;
      const interval = Number(fields.interval.value);
      const key = form.dataset.recEdit;
      RecitationStore.add({id:key, title, category:fields.category.value, interval,
        ...(fields.text ? {text, translation:fields.translation.value.trim()} : {})});
      if (key && interval > 0 && RecitationStore.read().progress[key]?.next) {
        RecitationStore.update(state => { state.progress[key].next = RecitationStore.dateKey(new Date(), interval); });
      }
      render();
    };
  }
  const selector = root.querySelector('#rec-day');
  if (selector) selector.onchange = () => { if (selector.value) openRecitation(selector.value); };
  if (!entry || page !== 'recitation') return;
  const mode = root.querySelector('#rec-mode');
  if (!mode) return;
  const feedback = root.querySelector('[data-rec-status]');
  mode.onchange = () => {
    recitationMode = mode.value;
    render();
    root.querySelector('#rec-mode')?.focus({preventScroll:true});
  };
  const length = root.querySelector('#rec-length');
  if (length) length.onclick = () => { recitationFull = !recitationFull; render(); };
  const paragraphs = recitationFull ? entry.paragraphs : entry.paragraphs.slice(0,
    RecitationLearning.allocation(recitationMinutes(), entry.paragraphs).paragraphs);
  const text = paragraphs.map(([en]) => en).join('\n\n');
  mountRecitationAudio(root, entry, text);
  root.querySelector('#rec-save').onclick = () => {
    if (!entry.personal) RecitationStore.add({
      id, title:entry.title, text:entry.paragraphs.map(([en]) => en).join('\n\n'),
      translation:entry.paragraphs.map(([,zh]) => zh).join('\n\n'),
      category:recitationCategory[entry.category] || '日常英语'
    });
    feedback.textContent = '已收藏至个人背诵库。';
  };
  for (const button of root.querySelectorAll('[data-save-chunk]')) {
    button.onclick = () => {
      const key = entry.chunks[Number(button.dataset.saveChunk)];
      const [phrase, meaning, structure, , first, second] = recitationChunks()[key];
      RecitationStore.add({id:'chunk-' + key, title:phrase, text:[phrase,first,second].join('\n\n'),
        translation:meaning + ' · ' + structure, category:recitationCategory[entry.category] || '口语'});
      button.textContent = '已收藏';
    };
  }
  const progress = root.querySelector('#rec-progress');
  root.querySelector('#rec-log').onclick = () => {
    const minutes = Number(prompt('这次背诵实际用了几分钟？', String(recitationMinutes())));
    if (!Number.isInteger(minutes) || minutes <= 0 || minutes > 600) return;
    s.logs.push({date: today(), minutes, skill: 'recitation', day: id});
    save();
    feedback.textContent = '已记入成长档案 · ' + minutes + ' 分钟。';
  };
  for (const button of root.querySelectorAll('[data-rec-rating]')) {
    button.onclick = () => {
      const result = RecitationStore.review(id, button.dataset.recRating, RecitationStore.read().library[id]?.interval);
      progress.textContent = recitationProgress(result.progress[id]);
      const queue = root.querySelector('#rec-queue-slot');
      if (queue) queue.innerHTML = recitationQueue();
    };
  }
  const field = root.querySelector('#rec-dictation');
  function keep(fieldName, value) {
    RecitationStore.update(store => {
      (store.progress[id] ??= {})[fieldName] = value;
    });
  }
  field.oninput = () => keep('draft', field.value);
  const output = root.querySelector('#rec-output');
  if (output) output.oninput = () => keep('output', output.value);
  root.querySelector('#rec-check').onclick = () => {
    const holder = root.querySelector('#rec-diff');
    const wordCount = RecitationLearning.count(field.value);
    if (!wordCount || wordCount > 600 || RecitationLearning.count(text) > 600) {
      holder.textContent = '请输入要比对的英文，并将原文和默写各控制在 600 词以内。';
      return;
    }
    const diff = RecitationLearning.compare(text, field.value);
    const data = RecitationStore.recordDictation(id, diff);
    const labels = {missing:'遗漏', spelling:'疑似拼写', order:'相邻词序', form:'疑似词形', different:'措辞不同', extra:'多写'};
    const changes = diff.parts.filter(part => part.type !== 'match');
    holder.innerHTML = '<p>原文匹配 ' + diff.accuracy + '% · 忽略大小写和标点</p>'
      + (changes.length ? evidenceList(changes.map(part => labels[part.type] + ' · ' +
        (part.actual || '—') + ' → ' + (part.expected || '—'))) : '<p>与原文一致。</p>');
    progress.textContent = recitationProgress(data.progress[id]);
  };
}

document.getElementById('app').addEventListener('click', event => {
  const target = event.target.closest('button');
  if (!target) return;
  if (target.hasAttribute('data-rec-library')) go('recitations');
  if (target.hasAttribute('data-open-rec')) openRecitation(target.dataset.openRec);
  if (target.hasAttribute('data-rec-favorite')) favoriteReading(target.dataset.recFavorite, target.dataset.recTitle);
  if (target.hasAttribute('data-rec-delete') && confirm('从个人背诵库移除这条收藏？')) {
    RecitationStore.update(store => { delete store.library[target.dataset.recDelete]; });
    render();
  }
});
