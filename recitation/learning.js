'use strict';

globalThis.RecitationLearning = (() => {
  const wordPattern = /[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu;
  const words = text => [...String(text || '').matchAll(wordPattern)].map(match => match[0]);
  const normalize = word => word.toLowerCase().replaceAll('’', "'");
  const count = text => words(text).length;
  const mask = token => '＿'.repeat(Math.min(6, Math.max(2, token.length)));
  const modes = {
    full: '完整原文', keywords: '隐藏关键词', half: '隐藏约一半单词',
    initials: '每词首字母', starts: '仅显示句子首词', chinese: '中文提示', blank: '完全脱稿'
  };
  function cue(text, mode, chunks = []) {
    if (mode === 'blank' || mode === 'chinese') return '';
    if (mode === 'full') return text;
    if (mode === 'starts') {
      return splitSentences(text).map(sentence => (words(sentence)[0] || '') + ' …').join('\n');
    }
    const important = new Set(chunks.flatMap(chunk => words(chunk).filter(word => word.length >= 4).map(normalize)));
    let index = 0;
    return text.replace(wordPattern, token => {
      index++;
      if (mode === 'initials') return token[0] + '…';
      if (mode === 'half') return index % 2 === 0 ? mask(token) : token;
      return important.has(normalize(token)) ? mask(token) : token;
    });
  }

  const irregular = new Map(Object.entries({
    went:'go', gone:'go', was:'be', were:'be', is:'be', are:'be', been:'be',
    did:'do', done:'do', made:'make', took:'take', taken:'take', stood:'stand',
    brought:'bring', bought:'buy', read:'read', written:'write', wrote:'write',
    saw:'see', seen:'see', gave:'give', given:'give', found:'find', kept:'keep',
    thought:'think', left:'leave', got:'get', had:'have', has:'have', ran:'run',
    sent:'send', paid:'pay', spent:'spend', built:'build', chose:'choose', chosen:'choose',
    fell:'fall', fallen:'fall', met:'meet', held:'hold', came:'come'
  }));
  function variants(word) {
    const stems = new Set([irregular.get(word) || word]);
    const suffixes = ['ing','ed','es','s'];
    for (const suffix of suffixes) {
      if (word.length <= suffix.length + 2 || !word.endsWith(suffix)) continue;
      const stem = word.slice(0, -suffix.length);
      stems.add(stem);
      if (suffix === 'ing' || suffix === 'ed') {
        stems.add(stem + 'e');
        if (/(.)\1$/.test(stem)) stems.add(stem.slice(0, -1));
      }
      if (stem.endsWith('i') && (suffix === 'es' || suffix === 'ed')) stems.add(stem.slice(0, -1) + 'y');
    }
    return stems;
  }

  function characterDistance(a, b) {
    if (a.length === b.length && [...a].some((_, i) => i < a.length - 1
      && a.slice(0, i) + a[i+1] + a[i] + a.slice(i+2) === b)) return 1;
    let previous = Array.from({length: b.length + 1}, (_, i) => i);
    for (let i = 0; i < a.length; i++) {
      const row = [i + 1];
      for (let j = 0; j < b.length; j++) {
        row.push(Math.min(row[j] + 1, previous[j+1] + 1, previous[j] + Number(a[i] !== b[j])));
      }
      previous = row;
    }
    return previous.at(-1);
  }

  function replacement(a, b) {
    if ([...variants(a)].some(form => variants(b).has(form))) return 'form';
    const size = Math.max(a.length, b.length);
    if (size >= 4 && characterDistance(a, b) <= (size >= 9 ? 2 : 1)) return 'spelling';
    return 'different';
  }

  function compare(expected, actual) {
    const source = words(expected).slice(0, 600);
    const attempt = words(actual).slice(0, 600);
    const a = source.map(normalize), b = attempt.map(normalize);
    const grid = Array.from({length: a.length + 1}, () => new Uint16Array(b.length + 1));
    for (let i = 0; i <= a.length; i++) grid[i][0] = i;
    for (let j = 0; j <= b.length; j++) grid[0][j] = j;
    const reversed = (i, j) => i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1];
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        const edit = Math.min(grid[i-1][j]+1, grid[i][j-1]+1, grid[i-1][j-1]+Number(a[i-1] !== b[j-1]));
        grid[i][j] = reversed(i,j) ? Math.min(edit, grid[i-2][j-2] + 1) : edit;
      }
    }
    const parts = [];
    let i = a.length, j = b.length, correct = 0;
    while (i || j) {
      const current = grid[i][j];
      if (i && j && a[i-1] === b[j-1] && current === grid[i-1][j-1]) {
        parts.push({type:'match', expected:source[--i], actual:attempt[--j]});
        correct++;
      } else if (reversed(i,j) && current === grid[i-2][j-2] + 1) {
        parts.push({type:'order', expected:source.slice(i-2,i).join(' '), actual:attempt.slice(j-2,j).join(' ')});
        i-=2; j-=2;
      } else if (i && j && current === grid[i-1][j-1] + 1) {
        parts.push({type:replacement(a[i-1], b[j-1]), expected:source[--i], actual:attempt[--j]});
      } else if (i && current === grid[i-1][j] + 1) {
        parts.push({type:'missing', expected:source[--i]});
      } else {
        parts.push({type:'extra', actual:attempt[--j]});
      }
    }
    return {accuracy: Math.round(100 * correct / Math.max(a.length, b.length, 1)), parts:parts.reverse()};
  }

  function allocation(minutes, parts, today = new Date()) {
    const weekend = [0,6].includes(today.getDay());
    const paragraphs = minutes < 12 ? 1 : (minutes >= 28 || (weekend && minutes >= 24) ? parts.length : 2);
    return {paragraphs, chunks: minutes < 12 ? 3 : minutes < 28 ? 5 : 6,
      replacements: minutes < 12 ? 2 : minutes < 28 ? 5 : 8,
      speaking: Math.min(5, Math.max(2, Math.floor(minutes/7)))};
  }
  return {words, count, cue, compare, allocation, modes};
})();
