'use strict';
const $=id=>document.getElementById(id), esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const base=expandedCore;
const initial=()=>({extra:[],done:{},notes:{},words:{},logs:[],tests:{},lang:'zh',accent:'en-US',rate:0.9,mode:'auto',day:0,feedback:'',scores:{},level:{listening:'B2',reading:'B2',speaking:'B1',writing:'B1'}});let s;try{s={...initial(),...JSON.parse(localStorage.getItem('efm2')||'{}')}}catch{s=initial()};let page='home', skill='listening', rec, stream, chunks=[], currentAudio, recordingName;const tr=(a,b)=>s.lang==='zh'?a:b;const all=()=>[...base.map(l=>s.extra.find(e=>e.id===l.id)||l),...s.extra.filter(e=>!base.some(l=>l.id===e.id))];const lesson=()=>all()[Math.min(s.day,all().length-1)];const today=()=>new Date().toLocaleDateString('sv-SE');const goal=()=>coreTarget();function save(){try{localStorage.setItem('efm2',JSON.stringify(s))}catch(e){alert('Storage unavailable / 存储失败，请立即导出备份')}}function go(p){stopVoice();page=p;render()}function btn(t,fn,secondary=false){return `<button class="${secondary?'secondary':''}" onclick="${fn}">${esc(t)}</button>`}function set(k,v){s[k]=v;save();render()}function note(k,v){s.notes[k]=v;save()}function log(n){if(!Number.isFinite(n)||n<=0||n>600)return;s.logs.push({date:today(),minutes:n,skill,day:lesson().id});save();render()}function finish(){s.done[lesson().id]=true;save();render()}function choose(i){s.day=i;save();go('lesson')}function speak(text,repeat=false){VoiceStudio.speak(text,{repeat})}function stopVoice(){VoiceStudio.stop()}function activeWords(){return lesson().words}function word(i){const w=activeWords()[i];if(!s.words[w.en])s.words[w.en]={...w,stage:0,due:Date.now()};save();render()}function review(k,ok){const w=s.words[k];w.stage=ok?Math.min(w.stage+1,5):0;w.due=Date.now()+[1,1,3,7,14,30][w.stage]*86400000;save();render()}function download(obj,name){const u=URL.createObjectURL(new Blob([JSON.stringify(obj,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}function report(){download({schema:1,type:'report',baseline:{reading:'B2',listening:'B2 initial',writing:'B1',speaking:'A2–B1 estimated'},...s,course:all().map(({id,title})=>({id,title}))},'EFM-report-'+today()+'.json')}function backup(){download({schema:1,type:'backup',state:s,recitation:RecitationStore.read()},'EFM-backup.json')}async function importFile(f){try{const o=JSON.parse(await f.text());if(o.schema!==1)throw Error('schema');if(o.type==='backup'){if(!confirm('Replace local records? / 覆盖本机记录？'))return;if(!o.state||!Array.isArray(o.state.extra)||!Array.isArray(o.state.logs))throw Error('backup');if(o.recitation)RecitationStore.restore(o.recitation);s={...initial(),...o.state}}else{if(!Array.isArray(o.lessons)||!o.lessons.length||!o.lessons.every(l=>['id','title','listening','reading','speaking','writing'].every(k=>typeof l[k]==='string')&&Array.isArray(l.words)&&l.words.every(w=>typeof w.en==='string'&&typeof w.cn==='string')&&/^[a-zA-Z0-9_-]+$/.test(l.id)))throw Error('lesson format');for(const l of o.lessons)s.extra=[...s.extra.filter(x=>x.id!==l.id),l]}save();render();alert('Imported / 导入成功')}catch(e){alert('Invalid file / 文件格式错误: '+e.message)}}
async function record(){try{if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw Error('HTTPS required');stream=await navigator.mediaDevices.getUserMedia({audio:true});chunks=[];rec=new MediaRecorder(stream);rec.ondataavailable=e=>chunks.push(e.data);rec.onstop=()=>{const b=new Blob(chunks,{type:rec.mimeType});if(currentAudio)URL.revokeObjectURL(currentAudio);currentAudio=URL.createObjectURL(b);recordingName='EFM-'+lesson().id+(rec.mimeType.includes('mp4')?'.m4a':'.webm');if($('audio')){$('audio').src=currentAudio;$('audioDownload').href=currentAudio;$('audioDownload').download=recordingName}stream.getTracks().forEach(t=>t.stop())};rec.start();$('recStatus').textContent='Recording…'}catch(e){alert(e.message)}}function stopRec(){if(rec?.state==='recording'){rec.stop();$('recStatus').textContent='Stopped'}}
function grade(k,i,j){const q=lesson().questions.filter(x=>x.skill===k)[i];s.scores??={};s.scores[lesson().id+'-'+k+'-'+i]=j===q.answer;save();render()}function recommend(k){const vals=Object.entries(s.scores||{}).filter(([id])=>id.includes('-'+k+'-')).slice(-10).map(x=>x[1]);if(vals.length<5)return 'Need 5 answers / 至少5题';const r=vals.filter(Boolean).length/vals.length;return r>=.9?'Try harder material / 尝试提高难度':r>=.75?'Maintain / 保持':r>=.6?'Extra practice / 专项练习':'Try easier material / 降低难度'}
let readingObservers=[];
function readingMarkup(text, key = lesson().id + '-reading') {
  const longPress = page === 'lesson' || page === 'recitation';
  const words = String(text ?? '').split(/([A-Za-z]+(?:['’-][A-Za-z]+)*)/g);
  const wordStyle = longPress
    ? 'cursor:pointer;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none'
    : 'cursor:pointer';
  return `<div class="inkUnit" data-ink-key="${esc(key)}" data-word-gesture="${longPress ? 'hold' : 'tap'}">
    <div style="margin:8px 0">
      <small>手写模式：直接在文章上画；阅读模式：${longPress ? '长按英文单词加入词汇' : '点击单词'}</small><br>
      <button id="readingMode">开启手写批注 ✎</button>
      <input id="readingColor" type="color" value="#92522f" aria-label="笔颜色">
      <select id="readingWidth"><option value="2">细笔</option><option value="5">粗笔</option><option value="12">宽笔</option></select>
      <button id="readingUndo">撤销</button><button id="readingClear">清除批注</button>
      <small data-word-status role="status"></small>
    </div>
    <div id="readingPaper" style="position:relative;touch-action:pan-y;background:#fffaf1;padding:16px;border:1px solid #e4d2b8;border-radius:8px">
      <p style="margin:0;line-height:2.1;white-space:pre-wrap;overflow-wrap:anywhere">${words.map(word =>
        /^[A-Za-z]+(?:['’-][A-Za-z]+)*$/.test(word)
          ? `<span data-reading-word="${esc(word)}" style="${wordStyle}">${esc(word)}</span>`
          : esc(word)).join('')}</p>
      <canvas id="readingInk" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"></canvas>
    </div>
  </div>`;
}

function mountReading() {
  for (const observer of readingObservers) observer.disconnect();
  readingObservers = [];
  document.querySelectorAll('.inkUnit').forEach(mountInk);
}

function mountInk(unit) {
  const $ = id => unit.querySelector('[id="' + id + '"]');
  const paper = $('readingPaper');
  if (!paper) return;
  const key = unit.dataset.inkKey;
  const longPress = unit.dataset.wordGesture === 'hold';
  const status = unit.querySelector('[data-word-status]');
  const knownWord = word => Object.keys(s.words).some(saved => saved.toLowerCase() === word);
  function highlight(element) {
    element.style.background = '#eadbc5';
    element.title = '已收藏';
  }
  for (const element of paper.querySelectorAll('[data-reading-word]')) {
    if (knownWord(element.dataset.readingWord.toLowerCase())) highlight(element);
  }
  function collectWord(element) {
    const word = element.dataset.readingWord.toLowerCase();
    const exists = knownWord(word);
    if (!exists) {
      const meaning = activeWords().find(entry => entry.en.toLowerCase() === word)?.cn || '';
      Object.defineProperty(s.words, word, {
        value: {en: word, cn: meaning.trim(), stage: 0, due: Date.now(), source: key},
        enumerable: true, writable: true, configurable: true
      });
      save();
    }
    highlight(element);
    status.textContent = (exists ? '已收藏：' : '已加入词汇：') + word;
  }

  const canvas = $('readingInk'), ctx = canvas.getContext('2d');
  s.readingInk ??= {};
  const strokes = s.readingInk[key] || (key === lesson().id + '-reading' ? s.readingInk[lesson().id] : null) || [];
  let active = null, penPointer = null, lastPen = 0, inkMode = false;
  let hold = null;
  function cancelHold() {
    clearTimeout(hold?.timer);
    hold = null;
  }
  $('readingMode').onclick = () => {
    cancelHold();
    inkMode = !inkMode;
    canvas.style.pointerEvents = inkMode ? 'auto' : 'none';
    canvas.style.touchAction = inkMode ? 'none' : 'auto';
    paper.style.touchAction = inkMode ? 'none' : 'pan-y';
    paper.style.userSelect = inkMode ? 'none' : 'auto';
    paper.style.webkitUserSelect = inkMode ? 'none' : 'auto';
    $('readingMode').textContent = inkMode ? '退出手写 · 返回阅读' : '开启手写批注 ✎';
  };
  function paint() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const stroke of [...strokes, ...(active ? [active] : [])]) {
      ctx.strokeStyle = stroke.color;
      ctx.lineWidth = stroke.width * devicePixelRatio;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      stroke.points.forEach(([x, y], i) => i ? ctx.lineTo(x * canvas.width, y * canvas.height) : ctx.moveTo(x * canvas.width, y * canvas.height));
      if (stroke.points.length === 1) {
        const [x, y] = stroke.points[0];
        ctx.lineTo(x * canvas.width + .1, y * canvas.height + .1);
      }
      ctx.stroke();
    }
  }
  function resize() {
    canvas.width = Math.max(1, Math.round(paper.clientWidth * devicePixelRatio));
    canvas.height = Math.max(1, Math.round(paper.clientHeight * devicePixelRatio));
    paint();
  }
  function point(event) {
    const rect = canvas.getBoundingClientRect();
    return [(event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height];
  }
  function persist() {
    s.readingInk[key] = strokes;
    save();
    paint();
  }
  paper.onpointerdown = event => {
    if (!inkMode && event.pointerType !== 'pen') {
      if (!longPress) return;
      cancelHold();
      if (!event.isPrimary || event.button !== 0) return;
      const element = event.target.closest('[data-reading-word]');
      if (!element) return;
      hold = {
        id: event.pointerId, x: event.clientX, y: event.clientY,
        timer: setTimeout(() => {
          hold = null;
          if (element.isConnected) collectWord(element);
        }, 500)
      };
      return;
    }
    cancelHold();
    if (active) return;
    event.preventDefault();
    penPointer = event.pointerId;
    paper.setPointerCapture(penPointer);
    active = {color: $('readingColor').value, width: Number($('readingWidth').value), points: [point(event)]};
    paint();
  };
  paper.onpointermove = event => {
    if (hold?.id === event.pointerId && Math.hypot(event.clientX - hold.x, event.clientY - hold.y) > 10) cancelHold();
    if (active && event.pointerId === penPointer) {
      active.points.push(point(event));
      paint();
    }
  };
  paper.onpointerup = paper.onpointercancel = event => {
    if (hold?.id === event.pointerId) cancelHold();
    if (active && event.pointerId === penPointer) {
      strokes.push(active);
      active = null;
      penPointer = null;
      lastPen = Date.now();
      persist();
    }
  };
  paper.onpointerleave = paper.onlostpointercapture = event => {
    if (hold?.id === event.pointerId) cancelHold();
  };
  if (longPress) {
    paper.oncontextmenu = event => {
      if (event.target.closest('[data-reading-word]')) event.preventDefault();
    };
  } else {
    paper.onclick = event => {
      if (inkMode || event.pointerType === 'pen' || Date.now() - lastPen < 350) return;
      const element = event.target.closest('[data-reading-word]');
      if (element) collectWord(element);
    };
  }
  $('readingUndo').onclick = () => { strokes.pop(); persist(); };
  $('readingClear').onclick = () => {
    if (confirm('清除本课阅读批注？')) { strokes.length = 0; persist(); }
  };
  const observer = new ResizeObserver(resize);
  readingObservers.push(observer);
  observer.observe(paper);
  resize();
}

function render(){document.querySelector('[data-course-player]')?.dispatchEvent(new Event('course-player-dispose'));const l=lesson(), count=Object.keys(s.done).filter(k=>s.done[k]).length, mins=s.logs.filter(x=>x.date===today()).reduce((a,b)=>a+b.minutes,0);$('hero').innerHTML=`${tr('已完成','Completed')} ${count}/180 · ${tr('今日','Today')} ${mins}/${goal()} min <progress max="180" value="${count}"></progress>`;$('nav').innerHTML=[['home','首页','Home'],['lesson','课程','Lessons'],['words','词汇','Words'],['tests','检验','Tests'],['progress','成长','Journey'],['update','更新','Update'],['settings','设置','Settings']].map(([p,a,b])=>btn(tr(a,b),`go('${p}')`,page!==p)).join('');let h='';
if(page==='home'){const {plan,minutes}=dailyStudyPlan();h=`<section><h2>${tr('今日学习','Today’s learning')}</h2><h3>${esc(l.title)} · ${esc(l.cn||'')}</h3><div class="grid">${[['listening','听力',15],['speaking','口语',15],['reading','阅读',15],['writing','写作',10]].map(([k,n,m])=>`<div class="tile">${tr(n,k)} · ${esc(s.level[k])}<br>${plan[k]} min<br>${btn(tr('开始','Start'),`skill='${k}';go('lesson')`)}</div>`).join('')}</div>${btn(tr('词汇复习 ','Words ')+plan.words+' min',"go('words')")} ${btn('背诵训练 · '+minutes+' min','openRecitation()')} <button data-rec-library>个人背诵库</button></section><section><h3>${tr('周末拓展','Weekend extension')}</h3><p>今日主课共 ${goal()} 分钟。语法在语法工作室单独计时。</p>${btn(tr('记录额外学习时间','Log extra minutes'),"log(Number(prompt('Minutes / 分钟'))) ")}</section>`}
if(page==='lesson'){const upgraded=base[s.day]===l&&expandedCore[s.day];h=`<section><select onchange="choose(Number(this.value))">${all().map((x,i)=>`<option value="${i}" ${i===s.day?'selected':''}>${i+1}. ${esc(x.title)}</option>`).join('')}</select><h2>${esc(l.title)}</h2><small>${esc(l.cn||'')}</small><div>${['listening','speaking','reading','writing'].map(k=>btn(k,`skill='${k}';stopVoice();render()`,skill!==k)).join('')}</div>`;if(upgraded){h+=btn('背诵训练 · Recitation','openRecitation()',true)+courseMarkup(upgraded,skill)}else{if(skill==='listening'){h+=`<p>${tr('先盲听，再复述大意与两个细节。','Listen first, then recall the main idea and two details.')}</p>${btn('▶ Play',"speak(lesson().listening)")}${btn('Stop','stopVoice()')}<details><summary>${tr('显示原文与单句循环','Transcript & sentence loop')}</summary>${l.listening.match(/[^.!?]+[.!?]?/g).map((x,i)=>`<div>${readingMarkup(x,l.id+'-listening-'+i)} ${btn('↻',`speak(lesson().listening.match(/[^.!?]+[.!?]?/g)[${i}],true)`)}</div>`).join('')}</details>`}if(skill==='reading')h+=`${readingMarkup(l.reading)}<p>What is the main idea? Explain it in your own words and identify one supporting detail.</p>`;if(skill==='speaking')h+=`${readingMarkup(l.speaking,l.id+'-speaking')}${btn('▶ Shadow',"speak(lesson().listening)")}${btn('Record','record()')}${btn('Stop recording','stopRec()')}<span id="recStatus"></span><audio id="audio" controls></audio><a id="audioDownload">Save recording / 保存录音</a>`;if(skill==='writing')h+=`${readingMarkup(l.writing+' Write 80–120 words.',l.id+'-writing')}`;if(l.questions){h+=l.questions.filter(q=>q.skill===skill).map((q,i)=>`<div class="tile">${readingMarkup(q.q,l.id+'-'+skill+'-question-'+i)}${q.options.map((o,j)=>btn(o,`grade('${skill}',${i},${j})`,true)).join('')}<p>${s.scores?.[l.id+'-'+skill+'-'+i]===undefined?'':s.scores[l.id+'-'+skill+'-'+i]?'✓ Correct':'Review and try again'}</p></div>`).join('')}if(skill==='writing')h+=`<details><summary>Grammar checklist / 语法检查</summary>Check subject–verb agreement, articles, plural nouns, prepositions and comparative forms. Rewrite one sentence using a useful chunk.</details>`;h+=`<details><summary>Weekend extension / 周末拓展</summary>${readingMarkup(l.extension||'',l.id+'-extension')}</details>`;}const key=l.id+'-'+skill;h+=`<label>${tr('答案 / 学习笔记','Answer / notes')}<textarea oninput="note('${esc(key)}',this.value)">${esc(s.notes[key]||'')}</textarea></label>${btn(tr('记录学习分钟','Log minutes'),"log(Number(prompt('Minutes / 分钟'))) ")}${btn(tr('完成本日主课','Complete day'),'finish()')}${btn(tr('下一课','Next lesson'),'choose(Math.min(s.day+1,all().length-1))')}</section><section><h3>Useful chunks</h3>${l.words.map((w,i)=>`<p>${esc(w.en)} — ${esc(w.cn)} ${btn('＋',`word(${i})`)} ${btn('▶',`speak(activeWords()[${i}].en)`,true)}</p>`).join('')}</section>`}
if(page==='words'){const due=Object.values(s.words).filter(w=>w.due<=Date.now());h=`<section><h2>${tr('间隔复习','Spaced review')} · ${due.length}</h2>${due.map(w=>`<details><summary>${esc(w.en)}</summary><p>${esc(w.cn)}</p>${btn('▶',`speak(${esc(JSON.stringify(w.en))})`)}${btn('Remembered',`review(${esc(JSON.stringify(w.en))},true)`)}${btn('Again',`review(${esc(JSON.stringify(w.en))},false)`)}</details>`).join('')||tr('暂无到期词块','No words due')}<p>${tr('收藏总数','Saved')}: ${Object.keys(s.words).length}</p></section>`}
if(page==='tests'){h=`<section><h2>阶段检验 · Assessment</h2><p>Independent practice; open answers are self-rated, not CEFR certification.</p>${assessments.map((t,i)=>`<details><summary>Day ${t.day} · ${esc(t.title)} ${count>=t.day?'✓':''}</summary><h3>Listening</h3>${btn('Play',`speak(assessments[${i}].audio)`)}${readingMarkup(t.lq,'test-'+t.day+'-listening')}<h3>Reading</h3>${readingMarkup(t.reading,'test-'+t.day+'-reading')}${readingMarkup(t.rq,'test-'+t.day+'-reading-question')}<h3>Speaking</h3>${readingMarkup(t.speaking,'test-'+t.day+'-speaking')}<h3>Writing</h3>${readingMarkup(t.writing,'test-'+t.day+'-writing')}<textarea placeholder="Answers and self-rating / 答案与自评" onchange="s.tests[${t.day}]=this.value;save()">${esc(s.tests[t.day]||'')}</textarea><details><summary>Reference answers / 参考答案</summary>${readingMarkup(t.answer,'test-'+t.day+'-answer')}</details></details>`).join('')}</section>`}
if(page==='progress'){h=`<section><h2>${tr('成长档案','My journey')}</h2><div class="grid"><div class="tile">${count} / 180 days</div><div class="tile">${s.logs.reduce((a,b)=>a+b.minutes,0)} min</div><div class="tile">${Object.keys(s.words).length} words</div></div>${s.logs.slice(-20).reverse().map(x=>`<p>${esc(x.date)} · ${esc(x.skill)} · ${x.minutes} min</p>`).join('')}<h3>Difficulty recommendations / 难度建议</h3><p>Listening: ${recommend('listening')}</p><p>Reading: ${recommend('reading')}</p><h3>Writing & notes</h3>${Object.entries(s.notes).map(([k,v])=>`<details><summary>${esc(k)}</summary><p>${esc(v)}</p></details>`).join('')}</section>`}
if(page==='update'){h=`<section><h2>${tr('每周更新中心','Weekly update')}</h2><p>${tr('导出报告交给 ChatGPT，导入 schema 1 课程 JSON。相同 ID 更新课程，不删除历史记录。','Export report for ChatGPT; import schema 1 lesson JSON. Matching IDs update content without deleting history.')}</p>${btn(tr('导出学习报告','Export report'),'report()')}${btn(tr('完整备份','Backup'),'backup()')}<label>${tr('导入课程或备份','Import update or backup')}<input type="file" accept=".json,application/json" onchange="if(this.files[0])importFile(this.files[0])"></label><textarea placeholder="Weekly feedback / 本周感受" onchange="s.feedback=this.value;save()">${esc(s.feedback)}</textarea><p class="notice">${tr('录音请单独保存；报告不包含音频。','Save recordings separately; reports do not include audio.')}</p></section>`}
if(page==='recitation')h=renderRecitation();
if(page==='recitations')h=recitationLibraryMarkup();
if(page==='settings'){h=`<section><h2>Settings</h2>${[['lang','Language',[['zh','中文'],['en','English']]]].map(([k,n,opts])=>`<label>${n} <select onchange="set('${k}',this.value)">${opts.map(([v,t])=>`<option value="${v}" ${String(s[k])===v?'selected':''}>${t}</option>`).join('')}</select></label>`).join('')}${coreTimeMarkup()}${recitationTimeMarkup()}<p><a href="voice.html">语音工作室 · Voice Studio</a></p></section>`}$('app').innerHTML=h;mountReading();if($('audio')&&currentAudio){$('audio').src=currentAudio;$('audioDownload').href=currentAudio;$('audioDownload').download=recordingName}const player=document.querySelector('[data-course-player]');if(page==='recitation'||page==='recitations')mountRecitation($('app'));else if(player)VoiceStudio.installPlayer(player,expandedCore[s.day])}
window.addEventListener('pagehide',stopVoice);
window.addEventListener('storage',event=>{if(event.key!=='efm2'||!event.newValue)return;try{s.words={...s.words,...JSON.parse(event.newValue).words}}catch{}});
render();if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
