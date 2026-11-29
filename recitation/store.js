'use strict';

globalThis.RecitationStore = (() => {
  const key = 'efm-recitation-v1';
  const intervals = [1, 2, 4, 7, 14, 30];
  const empty = () => ({plan: {weekday: 18, weekend: 35}, progress: {}, library: {}});
  function read() {
    try { return {...empty(), ...JSON.parse(localStorage.getItem(key) || '{}')}; }
    catch { return empty(); }
  }

  function update(change) {
    const data = read();
    change(data);
    localStorage.setItem(key, JSON.stringify(data));
    return data;
  }

  function restore(data) {
    if (!data || typeof data !== 'object' || !data.plan || !data.progress || !data.library) {
      throw new Error('背诵备份格式不正确。');
    }
    localStorage.setItem(key, JSON.stringify(data));
  }

  function dateKey(date = new Date(), days = 0) {
    const local = new Date(date);
    local.setDate(local.getDate() + days);
    return [local.getFullYear(), String(local.getMonth() + 1).padStart(2, '0'),
      String(local.getDate()).padStart(2, '0')].join('-');
  }

  function next(previous, rating, at, override) {
    const isDue = previous.next <= dateKey(at);
    const level = previous.level ?? -1;
    const misses = previous.pendingErrors || 0;
    const missesRepeated = misses > 0 && (previous.repeatedErrors || 0) >= 2;
    const initial = level < 0;
    let index;
    if (initial) index = 0;
    else if (rating === 'again') index = Math.max(0, level - 1);
    else if (!isDue) index = level;
    else index = Math.min(intervals.length - 1, level + 1);
    const weak = rating === 'again' || missesRepeated || (rating === 'learning' && misses >= 4);
    const stageGap = index === 0 || (index === level && isDue) ? intervals[index] : intervals[index] - intervals[index-1];
    const practiceGap = rating === 'learning' ? Math.max(1, Math.ceil(stageGap * .65)) : stageGap;
    const delay = override || (weak ? 1 : practiceGap);
    let due = dateKey(at, delay);
    if (!initial && !isDue && !weak && !override) due = previous.next;
    return {...previous, level: index, next: due, rating,
      repetitions: (previous.repetitions || 0) + 1, pendingErrors: 0, last: dateKey(at)};
  }

  function review(id, rating, override, at = new Date()) {
    if (!['again', 'learning', 'fluent'].includes(rating)) throw new Error('未知学习状态。');
    const interval = Number.isInteger(override) && override >= 1 && override <= 365 ? override : null;
    return update(store => {
      store.progress[id] = next(store.progress[id] || {}, rating, at, interval);
    });
  }

  function recordDictation(id, comparison) {
    return update(store => {
      const previous = store.progress[id] || {};
      const priorCounts = new Map(previous.errorCounts || []);
      let repeated = 0;
      const mistakes = new Set(comparison.parts.filter(part => part.type !== 'match')
        .map(part => part.type + ':' + (part.expected || part.actual)));
      for (const mistake of mistakes) {
        const times = (priorCounts.get(mistake) || 0) + 1;
        priorCounts.set(mistake, times);
        if (times >= 2) repeated++;
      }
      const earliest = dateKey(new Date(), 1);
      store.progress[id] = {...previous, attempts: (previous.attempts || 0) + 1,
        accuracy: comparison.accuracy, repeatedErrors: repeated, pendingErrors: mistakes.size,
        errorCounts: [...priorCounts].slice(-160), ...(repeated >= 2 && previous.next > earliest
          ? {next: earliest} : {})};
    });
  }

  function add(item) {
    const id = item.id || 'personal-' + (globalThis.crypto?.randomUUID?.() || Date.now());
    return update(store => {
      const previous = store.library[id];
      store.library[id] = {category: '日常英语', interval: 0, translation: '', ...previous, ...item, id};
    });
  }

  function due({progress, library}, at = new Date()) {
    const today = dateKey(at);
    return Object.entries(progress).filter(([id, data]) => data.next && data.next <= today
      && (!id.startsWith('personal-') || library[id]))
      .sort((a, b) => a[1].next.localeCompare(b[1].next));
  }

  return {key, intervals, read, update, restore, dateKey, next, review, recordDictation, add, due};
})();
