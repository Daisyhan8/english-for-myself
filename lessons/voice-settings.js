'use strict';

const $ = id => document.getElementById(id);
const form = $('voices');
const sample = "I thought we'd missed the last train. Then someone called to say it was still at the platform.";
const initial = VoiceStudio.preferences();
form.elements.source.value = initial.source;
form.elements.accent.value = initial.accent;
for (let i = 0; i < 3; i++) {
  const label = document.createElement('label');
  label.textContent = '角色 ' + (i + 1) + ' ';
  const select = document.createElement('select');
  select.name = 'role' + i;
  label.append(select);
  const preview = document.createElement('button');
  preview.type = 'button';
  preview.dataset.preview = select.name;
  preview.textContent = '试听';
  const row = document.createElement('div');
  row.append(label, preview);
  $('roles').append(row);
}

function refreshVoices(prefs) {
  const options = VoiceStudio.voices();
  const accent = form.elements.accent.value.toLowerCase();
  options.sort((a, b) => (Number(b.lang.toLowerCase() === accent) - Number(a.lang.toLowerCase() === accent))
    || Number(b.localService) - Number(a.localService) || a.name.localeCompare(b.name));
  const names = ['voice', 'role0', 'role1', 'role2'];
  names.forEach((name, i) => {
    const select = form.elements[name];
    const current = prefs ? (i ? prefs.roles?.[i - 1] : prefs.voice) : select.value;
    select.replaceChildren(new Option('自动分配', ''));
    for (const voice of options) {
      select.add(new Option(voice.name + ' · ' + voice.lang + (voice.localService ? ' · 本地' : ' · 可能需联网'), voice.voiceURI));
    }
    if (current && !options.some(voice => voice.voiceURI === current)) {
      select.add(new Option('保存的发音人（目前不可用）', current));
    }
    select.value = current || '';
  });
  const match = options.filter(voice => voice.lang.toLowerCase() === accent).length;
  $('voiceStatus').textContent = '检测到 ' + options.length + ' 个英语声音，当前口音 ' + match + ' 个。'
    + (match ? '' : ' 自动选择时将尝试其他可用的英语语音。');
}
refreshVoices(initial);
form.elements.accent.onchange = () => refreshVoices();
window.speechSynthesis?.addEventListener('voiceschanged', () => refreshVoices());
$('refresh').onclick = () => refreshVoices();

form.onclick = event => {
  const preview = event.target.closest('[data-preview]');
  if (!preview) return;
  VoiceStudio.speak(sample, {accent: form.elements.accent.value, roles: [],
    voice: form.elements[preview.dataset.preview].value,
    onError: error => { $('voiceStatus').textContent = error; }});
};
form.onsubmit = event => {
  event.preventDefault();
  VoiceStudio.configure({
    source: form.elements.source.value, accent: form.elements.accent.value, voice: form.elements.voice.value,
    roles: [0, 1, 2].map(i => form.elements['role' + i].value)
  });
  $('voiceStatus').textContent = '语音偏好已保存。';
};

const scopes = {day: [1, 180], week: [7, 26], phase: [30, 6], all: [180, 1]};
let busy = false;
let revision = 0;
const humanSize = bytes => new Intl.NumberFormat('zh-CN', {
  style: 'unit', unit: 'megabyte', maximumFractionDigits: 2
}).format(bytes / 1000000);

function selection() {
  const [size, maximum] = scopes[$('scope').value];
  const input = $('number');
  const value = Math.min(maximum, Math.max(1, Math.floor(Number(input.value)) || 1));
  const low = (value - 1) * size;
  const high = Math.min(180, low + size);
  return VoiceStudio.catalog().slice(Math.floor(low / 6), Math.ceil(high / 6));
}

async function refreshStorage() {
  if (!navigator.storage?.estimate) {
    $('storage').textContent = '设备未提供网站存储空间估算。';
    return;
  }
  try {
    const {quota, usage} = await navigator.storage.estimate();
    $('storage').textContent = Number.isFinite(quota) && Number.isFinite(usage)
      ? '浏览器估计可用空间约 ' + humanSize(Math.max(0, quota - usage)) + '。'
      : '设备未提供网站存储空间估算。';
  } catch {
    $('storage').textContent = '设备未提供网站存储空间估算。';
  }
}
async function refreshPacks() {
  const token = ++revision;
  const packs = selection();
  const states = await Promise.all(packs.map(VoiceStudio.isDownloaded));
  if (token !== revision) return;
  const totalSize = packs.reduce((sum, pack) => sum + pack.bytes, 0);
  const missingSize = packs.reduce((sum, pack, i) => sum + (states[i] ? 0 : pack.bytes), 0);
  const [first, last] = [packs[0], packs[packs.length - 1]];
  const range = first ? ' · 第 ' + Object.keys(first.timing)[0].slice(1) + '–'
    + Object.keys(last.timing).at(-1).slice(1) + ' 天' : '';
  $('packStatus').textContent = packs.length
    ? states.filter(Boolean).length + '/' + packs.length + ' 组已下载' + range
      + ' · 总大小 ' + humanSize(totalSize) + ' · 待下载 ' + humanSize(missingSize)
    : '暂时没有可用的课程音频。';
  $('download').disabled = busy || !missingSize;
  $('delete').disabled = busy || !states.some(Boolean);
  refreshStorage();
}

function changeScope() {
  const [, max] = scopes[$('scope').value];
  $('scopeNumber').hidden = max === 1;
  $('number').max = max;
  $('number').value = 1;
  refreshPacks();
}
$('scope').onchange = changeScope;
$('number').oninput = refreshPacks;

async function run(operation) {
  if (busy) return;
  const packs = selection();
  if (!packs.length) return;
  busy = true;
  $('download').disabled = $('delete').disabled = $('scope').disabled = $('number').disabled = true;
  const progress = $('downloadProgress');
  progress.hidden = false;
  progress.max = packs.length;
  progress.value = 0;
  try {
    for (const pack of packs) {
      await VoiceStudio[operation](pack);
      progress.value++;
      $('operation').textContent = progress.value + ' / ' + packs.length;
    }
    $('operation').textContent = operation === 'download' ? '所选音频已下载。' : '已删除所选音频。';
  } catch (error) {
    $('operation').textContent = '处理了 ' + progress.value + ' 组。' + error.message + ' 已成功处理的组会保留修改。';
  } finally {
    busy = false;
    $('scope').disabled = $('number').disabled = false;
    refreshPacks();
  }
}
$('download').onclick = () => run('download');
$('delete').onclick = () => {
  if (confirm('删除所选离线音频？以后可以重新下载。')) run('remove');
};
refreshPacks();
