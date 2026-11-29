'use strict';

globalThis.VoiceStudio = (() => {
  const preferenceKey = 'efm-voice-preferences';
  const cacheName = 'efm-audio-neural-v1';
  const defaults = {accent: 'en-US', voice: '', roles: ['', '', ''], source: 'neural',
    speed: 1, pause: 300, repeats: 2};
  const preferences = () => {
    try {
      const legacy = JSON.parse(localStorage.getItem('efm2') || '{}');
      const oldSpeed = Number(legacy.rate);
      const fallback = {...defaults, accent: legacy.accent || defaults.accent,
        speed: oldSpeed >= .5 && oldSpeed <= 2 ? oldSpeed : defaults.speed};
      return {...fallback, ...JSON.parse(localStorage.getItem(preferenceKey) || '{}')};
    }
    catch { return {...defaults}; }
  };
  function configure(next) {
    localStorage.setItem(preferenceKey, JSON.stringify({...preferences(), ...next}));
  }

  const speech = window.speechSynthesis;
  const voices = () => (speech?.getVoices() || []).filter(voice => /^en\b/i.test(voice.lang));
  function chooseVoice(settings, role) {
    const installed = voices();
    const preferred = settings.roles?.[role] || settings.voice;
    const usable = voice => navigator.onLine || voice.localService;
    const rank = voice => Number(voice.localService) * 4 + Number(/enhanced|premium|natural/i.test(voice.name)) * 3;
    const ranked = installed.filter(usable).sort((a, b) => rank(b) - rank(a));
    const exact = ranked.filter(voice => voice.lang.toLowerCase() === settings.accent.toLowerCase());
    const pool = exact.length ? exact : ranked;
    return ranked.find(voice => voice.voiceURI === preferred) || pool[(role || 0) % (pool.length || 1)];
  }

  let playing = null;
  let speechId = 0;
  function stop() {
    speechId++;
    speech?.cancel();
    playing?.stop();
    playing = null;
  }

  function utter(text, settings, role, end, fail) {
    if (!speech) { fail('此浏览器未提供系统朗读。'); return; }
    const voice = chooseVoice(settings, role);
    if (!navigator.onLine && !voice) { fail('离线系统语音不可用。请联网下载课程音频。'); return; }
    const line = new SpeechSynthesisUtterance(text);
    line.voice = voice || null;
    line.lang = voice?.lang || settings.accent;
    line.rate = settings.speed;
    line.onend = end;
    line.onerror = () => fail('系统语音播放失败。请检查设备语音或改用课程音频。');
    speech.speak(line);
  }

  function speak(text, options = {}) {
    stop();
    const id = speechId;
    const settings = {...preferences(), ...options};
    const chunks = text.match(/[^.!?\n]+[.!?]*|[^.!?\n]+$/g) || [text];
    let position = 0;
    const next = () => {
      if (id !== speechId) return;
      if (position === chunks.length) {
        if (!options.repeat) return;
        position = 0;
      }
      utter(chunks[position++], settings, undefined, next, options.onError || (message => alert(message)));
    };
    next();
  }

  const catalog = () => globalThis.courseAudio || [];
  const absolute = pack => new URL(pack.path, document.baseURI).href;
  async function audioCache() {
    if (!window.caches) throw new Error('浏览器未提供离线缓存。');
    return caches.open(cacheName);
  }
  async function isDownloaded(pack) {
    try { return !!await (await audioCache()).match(absolute(pack)); }
    catch { return false; }
  }
  async function download(pack) {
    const cache = await audioCache();
    if (await cache.match(absolute(pack))) return;
    const response = await fetch(absolute(pack), {cache: 'no-store'});
    if (!response.ok) throw new Error('下载失败（HTTP ' + response.status + '）');
    const blob = await response.blob();
    if (blob.size !== pack.bytes) throw new Error('下载大小与课程音频索引不符。');
    await cache.put(absolute(pack), new Response(blob, {headers: {'Content-Type': 'audio/mpeg'}}));
  }
  async function remove(pack) {
    await (await audioCache()).delete(absolute(pack));
  }
  async function audioBlob(pack) {
    const cached = window.caches ? await (await audioCache()).match(absolute(pack)).catch(() => null) : null;
    if (cached) return cached.blob();
    if (!navigator.onLine) throw new Error('这组音频尚未下载。');
    const response = await fetch(absolute(pack));
    if (!response.ok) throw new Error('课程音频暂时无法访问。');
    const blob = await response.blob();
    if (blob.size !== pack.bytes) throw new Error('课程音频与索引暂时不匹配。');
    return blob;
  }

  function installPlayer(host, lesson, options = {}) {
    const pack = Object.hasOwn(options, 'pack') ? options.pack : catalog()[lesson.group];
    const timing = pack?.timing[lesson.id];
    const status = host.querySelector('[data-player-status]');
    const from = host.querySelector('[data-loop-from]');
    const to = host.querySelector('[data-loop-to]');
    const speed = host.querySelector('[data-speed]');
    const gap = host.querySelector('[data-gap]');
    const repeats = host.querySelector('[data-repeats]');
    const transcript = host.querySelector('[data-transcript]');
    const marks = Array.from(host.parentElement.querySelectorAll('[data-segment-mark]'));
    const media = new Audio();
    media.preload = 'auto';
    media.preservesPitch = true;
    let sourceUrl = '';
    let blobPromise;
    let id = 0;
    let active = false;
    let paused = false;
    let pending = false;
    let scheduled = false;
    let system = false;
    let frame, timer;
    let positioned = false;
    let start = 0, last = 0, current = 0, remaining = 1;
    let failure = '';
    const count = lesson.segments.length;
    const p = preferences();
    speed.value = p.speed;
    gap.value = p.pause;
    repeats.value = p.repeats;
    const settings = () => ({...preferences(), ...(options.accent ? {accent: options.accent, voice: '', roles: []} : {}),
      speed: Number(speed.value), pause: Number(gap.value)});
    [speed, gap, repeats].forEach(control => control.onchange = () => {
      if (!control.reportValidity()) return;
      configure({speed: Number(speed.value), pause: Number(gap.value), repeats: Number(repeats.value)});
      media.playbackRate = Number(speed.value);
    });

    function highlight(index) {
      for (const mark of marks) {
        const selected = Number(mark.dataset.segmentMark) === index;
        mark.classList.toggle('is-playing', selected);
        if (selected) mark.setAttribute('aria-current', 'true');
        else mark.removeAttribute('aria-current');
      }
    }

    function halt() {
      id++;
      active = paused = pending = scheduled = false;
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      media.pause();
      if (system) speech?.cancel();
      highlight(-1);
      if (sourceUrl && !host.isConnected) {
        URL.revokeObjectURL(sourceUrl);
        sourceUrl = '';
      }
    }
    function dispose() {
      halt();
      if (sourceUrl) URL.revokeObjectURL(sourceUrl);
      sourceUrl = '';
      media.removeAttribute('src');
    }
    const controller = {stop: halt};
    host.addEventListener('course-player-dispose', dispose, {once: true});
    function ending() {
      active = false;
      media.pause();
      status.textContent = '播放完成。';
      highlight(-1);
    }

    function advance(ticket) {
      if (!active || ticket !== id) return;
      if (current === last) {
        if (--remaining === 0) { ending(); return; }
        current = start;
      } else {
        current++;
      }
      positioned = false;
      scheduled = true;
      timer = setTimeout(() => {
        scheduled = false;
        if (ticket === id && !paused) playSegment(ticket);
      }, Number(gap.value));
    }

    function watch(ticket) {
      if (!active || paused || scheduled || !positioned || ticket !== id) return;
      if (media.currentTime >= timing[current][1] - .025 || media.ended) {
        media.pause();
        advance(ticket);
        return;
      }
      frame = requestAnimationFrame(() => watch(ticket));
    }

    media.addEventListener('timeupdate', () => {
      if (active && !paused && !scheduled && !system && positioned
          && media.currentTime >= timing[current][1] - .025) {
        cancelAnimationFrame(frame);
        media.pause();
        advance(id);
      }
    });
    media.addEventListener('ended', () => {
      if (active && !paused && !scheduled && !system && positioned) {
        cancelAnimationFrame(frame);
        advance(id);
      }
    });

    function playMedia(ticket) {
      media.playbackRate = Number(speed.value);
      media.play().then(() => {
        if (ticket !== id || paused) return;
        status.textContent = 'Kokoro · ' + lesson.segments[current].role;
        watch(ticket);
      }).catch(() => {
        if (ticket !== id || paused) return;
        paused = true;
        status.textContent = '音频已就绪。请点「继续」启动播放。';
      });
    }

    async function playSegment(ticket) {
      if (ticket !== id || paused || !active) return;
      highlight(current);
      const segment = lesson.segments[current];
      if (!system && !sourceUrl) {
        try {
          pending = true;
          status.textContent = '正在加载课程音频…';
          blobPromise ??= audioBlob(pack);
          const blob = await blobPromise;
          if (ticket !== id) return;
          sourceUrl = URL.createObjectURL(blob);
          media.src = sourceUrl;
          await new Promise((resolve, reject) => {
            if (media.readyState >= 1) { resolve(); return; }
            media.addEventListener('loadedmetadata', resolve, {once: true});
            media.addEventListener('error', reject, {once: true});
          });
        } catch (error) {
          if (ticket !== id) return;
          if (sourceUrl) URL.revokeObjectURL(sourceUrl);
          sourceUrl = '';
          media.removeAttribute('src');
          blobPromise = null;
          system = true;
          failure = error.message || '课程音频无法解码。';
        } finally {
          if (ticket === id) pending = false;
        }
      }
      if (ticket !== id || paused) return;
      if (system) {
        status.textContent = (failure ? failure + ' ' : '') + '系统语音 · ' + segment.role;
        utter(segment.text, settings(), segment.voice, () => advance(ticket), message => {
          if (ticket !== id) return;
          halt();
          status.textContent = (failure ? failure + ' ' : '') + message;
        });
      } else {
        media.currentTime = timing[current][0];
        positioned = true;
        playMedia(ticket);
      }
    }

    function begin(first, end, cycles) {
      if (![first, end, cycles].every(Number.isInteger) || first < 0 || end < first
          || end >= count || cycles < 1 || cycles > 50 || !speed.reportValidity() || !gap.reportValidity()) {
        status.textContent = '请检查句号范围、循环次数、语速及停顿。';
        return;
      }
      stop();
      playing = controller;
      start = current = first;
      last = end;
      remaining = cycles;
      active = true;
      positioned = false;
      failure = '';
      system = (!options.forceNeural && settings().source === 'device') || !timing;
      if (!timing && settings().source !== 'device') failure = '此课暂无预生成音频。';
      playSegment(id);
    }

    host.onclick = event => {
      const control = event.target.closest('[data-audio-action]');
      if (!control) return;
      switch (control.dataset.audioAction) {
        case 'all': begin(0, count - 1, 1); break;
        case 'sentence': begin(Number(control.dataset.segment), Number(control.dataset.segment), 1); break;
        case 'loop': begin(Number(from.value) - 1, Number(to.value) - 1, Number(repeats.value)); break;
        case 'pause':
          if (!active || paused) break;
          paused = true;
          if (system) speech?.pause();
          media.pause();
          cancelAnimationFrame(frame);
          if (scheduled) clearTimeout(timer);
          status.textContent = '已暂停。';
          break;
        case 'resume':
          if (!active || !paused) break;
          paused = false;
          if (scheduled) { scheduled = false; playSegment(id); }
          else if (pending) break;
          else if (!system && sourceUrl && positioned) playMedia(id);
          else if (system && speech?.paused && speech?.speaking) speech.resume();
          else playSegment(id);
          break;
        case 'stop': halt(); status.textContent = '已停止。'; break;
        case 'transcript': transcript.hidden = !transcript.hidden; break;
      }
    };
    if (pack) isDownloaded(pack).then(saved => {
      if (active || !host.isConnected || status.textContent) return;
      status.textContent = saved ? '本组音频已下载，可以离线播放。' : '本组音频尚未下载。';
    });
  }

  return {preferences, configure, voices, speak, stop, installPlayer, catalog, download,
    remove, isDownloaded, cacheName};
})();
