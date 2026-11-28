'use strict';

const lessons = window.HANDBOOK_LESSONS;
const categories = {
  all: { name: 'Tất cả', icon: 'grid' },
  basics: { name: 'Nền tảng', icon: 'book' },
  workflows: { name: 'Workflows', icon: 'workflow' },
  context: { name: 'Context & review', icon: 'layers' },
  advanced: { name: 'Nâng cao', icon: 'terminal' }
};
const paths = {
  terminal:'<path d="m4 6 6 6-6 6m9-1h7"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.6 4.6"/>',
  book:'<path d="M12 6.2C9.3 4.3 5.2 4.2 2.7 5v14c3-.9 6.5-.8 9.3 1 2.8-1.8 6.3-1.9 9.3-1V5c-2.5-.8-6.6-.7-9.3 1.2Zm0 0V20"/>',
  bookmark:'<path d="M6 3.5h12v17l-6-3.9-6 3.9z"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.3"/><rect x="14" y="14" width="7" height="7" rx="1.3"/>',
  workflow:'<rect x="2.5" y="8.5" width="6" height="6" rx="1.3"/><rect x="15.5" y="2" width="6" height="6" rx="1.3"/><rect x="15.5" y="16" width="6" height="6" rx="1.3"/><path d="M8.5 11.5H12V5h3.5M12 11.5V19h3.5"/>',
  layers:'<path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3"/>',
  cycle:'<path d="M4 10a8 8 0 0 1 13-5l3 3m0-5v5h-5M20 14a8 8 0 0 1-13 5l-3-3m0 5v-5h5"/>',
  check:'<path d="m4 12 5 5L20 6"/>',chevronRight:'<path d="m9 5 7 7-7 7"/>',chevronLeft:'<path d="m15 5-7 7 7 7"/>',
  down:'<path d="m6 9 6 6 6-6"/>',x:'<path d="m5 5 14 14M19 5 5 19"/>',
  levels:'<path d="M4 20v-4m7 4V10m7 10V4" stroke-width="2.6"/>',
  code:'<path d="m7 7-5 5 5 5m10-10 5 5-5 5m-4-14-3 18"/>',
  external:'<path d="M14 4h6v6m0-6-9 9m7-1v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6"/>',
  file:'<path d="M5 3h9l5 5v13H5zM13 3v6h6M8 13h8m-8 4h6"/>',
  branch:'<circle cx="6" cy="5" r="2.5"/><circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M6 7.5v9M18 8.5c0 6-12 3-12 8"/>',
  list:'<path d="M9 6h11M9 12h11M9 18h11m-17-12 1 1.2L6 4.5M3 12l1 1.2L6 10.5M3 18l1 1.2L6 16.5"/>',
  leaf:'<path d="M4 17C3 9 9 5 20 4c0 12-5 16-12 15m-5 2 11-11"/>'
};
const $ = selector => document.querySelector(selector);
const icon = name => `<svg class="icon ${name}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${paths[name] || ''}</svg>`;
const esc = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const normalize = value => value.toLocaleLowerCase('vi').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const byId = new Map(lessons.map(lesson => [lesson.id, lesson]));
const searchIndex = new Map(lessons.map(lesson => [lesson.id, normalize([
  lesson.title, lesson.summary, lesson.intro, lesson.benefit, lesson.level, categories[lesson.category].name,
  ...(lesson.when || []), ...lesson.steps, ...(lesson.tips || []),
  ...lesson.examples.map(example => example.code), ...lesson.sources.map(source => source.label)
].join(' '))]));

for (const node of document.querySelectorAll('[data-icon]')) node.outerHTML = icon(node.dataset.icon);
const reader = $('#reader');
const sources = $('#sources');
const palette = $('#quick-search');
const storageKey = 'claude-handbook:saved:v1';
function readSaved() {
  try {
    const value = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return new Set(Array.isArray(value) ? value.filter(id => byId.has(id)) : []);
  } catch { return new Set(); }
}
let saved = readSaved();
let shelf = 'all';
let category = 'all';
let visibleLimit = 6;
let returnHash = '';
let paletteIds = [];
let palettePosition = 0;
let toastTimer;
const heroCommands = [
  {code:'claude --continue', id:'resume-session'},
  {code:'/init', id:'claude-md'},
  {code:'/plan', id:'plan-mode'},
  {code:'/code-review', id:'independent-review'},
  {code:'/rewind', id:'checkpoint-rewind'},
  {code:'/context', id:'context-window'},
  {code:'/simplify', id:'simplify-security'},
  {code:'/ship', id:'ship-pr'}
];
let commandIndex = 0;

function notice(message) {
  const toast = $('#toast');
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 1900);
}
function searchMatches(lesson, text) {
  const terms = normalize(text.trim()).split(/\s+/);
  return terms.every(term => searchIndex.get(lesson.id).includes(term));
}
function bookmarkLabel(lesson) {
  return saved.has(lesson.id) ? `Bỏ lưu bài “${lesson.title}”` : `Lưu bài “${lesson.title}”`;
}
function reflectBookmarks() {
  $('#saved-count').textContent = saved.size ? `(${saved.size})` : '';
  for (const button of document.querySelectorAll('[data-save]')) {
    const lesson = byId.get(button.dataset.save);
    button.setAttribute('aria-pressed', String(saved.has(lesson.id)));
    button.setAttribute('aria-label', bookmarkLabel(lesson));
    button.title = bookmarkLabel(lesson);
    const label = button.querySelector('.save-text');
    if (label) label.textContent = saved.has(lesson.id) ? 'Đã lưu' : 'Lưu bài';
  }
}
function toggleSaved(id) {
  if (!byId.has(id)) return;
  if (saved.has(id)) saved.delete(id); else saved.add(id);
  let persistent = true;
  try { localStorage.setItem(storageKey, JSON.stringify([...saved])); } catch { persistent = false; }
  if (shelf === 'saved') renderShelf();
  reflectBookmarks();
  notice(persistent ? (saved.has(id) ? 'Đã lưu bài học' : 'Đã bỏ lưu bài học') : 'Danh sách lưu hiện chỉ dùng được trong phiên này.');
}

function artwork(lesson) {
  const options = { 'claude-md':'CLAUDE.md','trace-a-request':'request → API','file-references':'@ ! [Image]','resume-session':'--continue',
    'specific-prompt':'prompt → test','steer-session':'Esc · /clear','stop-old-habits':'ALL CAPS ✗','effort-model':'/effort high',
    'context-window':'/context','auto-memory':'MEMORY.md','research-subagent':'Explore','spec-review':'git diff',
    'independent-review':'/code-review','extension-map':'skill · hook','scoped-rules':'rules/*.md',
    'git-worktree':'worktree','project-skill':'SKILL.md','permission-rules':'/permissions','diff-pipeline':'claude -p',
    'checkpoint-rewind':'/rewind','post-edit-locale-hook':'PostToolUse','structured-release-notes':'--json-schema',
    'connect-tools':'claude mcp add','enforce-rules':'exit 2','debug-config':'/doctor','batch-migration':'/batch',
    'unattended-runs':'/loop 15m','command-map':'/help','terminal-setup':'/statusline','parallel-commands':'/subtask',
    'simplify-security':'/simplify','insights-retro':'/insights','plugin-marketplace':'/plugin'};
  const label = esc(options[lesson.id] || categories[lesson.category].name);
  if (lesson.category === 'basics') return `<div class="thumb-terminal"><div class="window-bar"><b></b><b></b><b></b></div><strong>${label}</strong><i class="code-line"></i><i class="code-line"></i></div>`;
  if (lesson.category === 'workflows') {
    const middle = { 'plan-mode':'list','red-green-tdd':'check','small-changes':'branch','browser-verification':'search',
      'interview-spec':'list','verify-loop':'check','commit-split':'branch','characterization-tests':'check',
      'ci-first-failure':'search','ef-query-baseline':'levels','run-verify':'check','ship-pr':'branch' }[lesson.id] || 'list';
    return `<div class="thumb-flow"><i class="flow-track"></i><b class="flow-node a">${icon('file')}</b><b class="flow-node b">${icon(middle)}</b><b class="flow-node c">${icon('code')}</b></div>`;
  }
  if (lesson.category === 'context') return `<div class="thumb-stack"><i class="stack-sheet sheet-back"></i><i class="stack-sheet sheet-mid"></i><span class="stack-sheet sheet-front"><strong>${label}</strong><i class="code-line"></i><i class="code-line"></i></span></div>`;
  return `<div class="thumb-git">${icon('branch')}<strong>${label}</strong></div>`;
}
function lessonCard(lesson) {
  return `<article class="lesson-card ${lesson.category}">
    <a class="card-link" href="#bai/${lesson.id}" aria-label="${esc(lesson.title)}">
      <div class="artwork" aria-hidden="true">${artwork(lesson)}</div>
      <div class="card-body"><span class="topic">${categories[lesson.category].name}</span><h3>${esc(lesson.title)}</h3><p>${esc(lesson.summary)}</p>
        <div class="card-meta"><span>${icon('levels')}${esc(lesson.level)}</span><span>${icon('code')}${lesson.examples.length} ví dụ</span></div>
      </div>
    </a>
    <button type="button" class="card-save" data-save="${lesson.id}">${icon('bookmark')}</button>
  </article>`;
}
function renderShelf() {
  const query = $('#filter-search').value;
  const level = $('#filter-level').value;
  const results = lessons.filter(lesson => (shelf !== 'saved' || saved.has(lesson.id)) &&
    (!level || lesson.level === level) &&
    (category === 'all' || category === lesson.category) && searchMatches(lesson, query));
  $('#total').textContent = `${results.length} bài`;
  $('#result-status').textContent = `Tìm thấy ${results.length} bài học.`;
  $('#library-heading').textContent = shelf === 'saved' ? 'Bài học đã lưu' : 'Thư viện bài học';
  for (const btn of $('#filters').children) btn.setAttribute('aria-pressed', String(category === btn.dataset.category));
  const noSaved = shelf === 'saved' && !saved.size;
  $('#lesson-grid').innerHTML = results.length ? results.slice(0, visibleLimit).map(lessonCard).join('') :
    `<div class="empty">${icon(noSaved ? 'bookmark' : 'search')}<h3>${noSaved ? 'Chưa có bài học đã lưu' : 'Chưa tìm thấy bài phù hợp'}</h3><p>${noSaved ? 'Nhấn biểu tượng bookmark trên một bài học để đọc lại ở đây.' : 'Thử từ khóa ngắn hơn hoặc xem lại tất cả chủ đề.'}</p><button class="button secondary" id="reset-results">${noSaved ? 'Khám phá thư viện' : 'Xóa bộ lọc'}</button></div>`;
  $('#list-tail').innerHTML = results.length > visibleLimit ? `<button class="button secondary" id="show-more">Xem thêm ${Math.min(6, results.length - visibleLimit)} bài học ${icon('down')}</button>` : '';
  reflectBookmarks();
}
$('#filters').innerHTML = Object.entries(categories).map(([key, cat]) => `<button class="filter" type="button" data-category="${key}">${icon(cat.icon)}${esc(cat.name)}</button>`).join('');

function notes(heading, items) {
  return items?.length ? `<h3>${heading}</h3><ul class="notes">${items.map(item => `<li>${esc(item)}</li>`).join('')}</ul>` : '';
}
function showLesson(lesson) {
  const index = lessons.indexOf(lesson);
  const prev = lessons[index - 1], next = lessons[index + 1];
  $('#reader-content').innerHTML = `<div class="reader-bar"><span>${icon('book')}Claude Handbook</span><button type="button" class="icon-btn close-dialog" aria-label="Đóng bài học">${icon('x')}</button></div>
    <article class="reader-body"><span class="topic ${lesson.category}">${categories[lesson.category].name}</span><h2 id="reader-title">${esc(lesson.title)}</h2><p class="reader-lead">${esc(lesson.intro || lesson.summary)}</p>
    <div class="reader-meta"><span>${icon('levels')}${esc(lesson.level)}</span><button type="button" class="button save-lesson" data-save="${lesson.id}">${icon('bookmark')}<span class="save-text">Lưu bài</span></button></div>
    <div class="benefit"><b>Lợi ích thực tế</b><p>${esc(lesson.benefit)}</p></div>${notes('Khi nào nên dùng', lesson.when)}<h3>Cách thực hiện</h3><ol>${lesson.steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol>
    <h3>Ví dụ áp dụng</h3>${lesson.examples.map((ex, i) => `<div class="example"><div class="example-head"><span>${esc(ex.label)}</span><button type="button" class="copy-example" data-example="${i}" data-lesson="${lesson.id}">${icon('copy')}<span>Sao chép</span></button></div><pre><code>${esc(ex.code)}</code></pre></div>`).join('')}
    ${notes('Kinh nghiệm thực tế', lesson.tips)}<h3>Nguồn tham khảo</h3><ul class="source-links">${lesson.sources.map(s => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)} ${icon('external')}</a></li>`).join('')}</ul></article>
    <div class="reader-bottom">${prev ? `<a href="#bai/${prev.id}" title="${esc(prev.title)}">${icon('chevronLeft')}Bài trước</a>` : '<span></span>'}${next ? `<a href="#bai/${next.id}" title="${esc(next.title)}">Bài tiếp theo${icon('chevronRight')}</a>` : '<a href="#thu-vien">Về thư viện</a>'}</div>`;
  if (!reader.open) reader.showModal();
  reader.scrollTop = 0;
  reader.querySelector('.close-dialog').focus({preventScroll:true});
  reflectBookmarks();
  document.title = `${lesson.title} · Claude Code Handbook`;
}
const sourceGroups = [
  ['Anthropic', 'Tài liệu chính thức về cú pháp, cấu hình và hành vi của Claude Code.', 'code.claude.com'],
  ['Anthropic Blog', 'Bài viết của Anthropic về cách chọn giữa CLAUDE.md, skill, hook, subagent và về review bảo mật tự động.', 'claude.com'],
  ['Anthropic trên GitHub', 'README của plugin và command chính thức: cách cài language server, cách tùy biến /security-review.', 'github.com'],
  ['Addy Osmani', 'Kinh nghiệm chia nhỏ feature khi làm việc cùng coding agent.', 'addyosmani.com'],
  ['Simon Willison', 'Kinh nghiệm làm việc với coding agent: test trước, kiểm thử thủ công, dùng Git và những điều nên tránh.', 'simonwillison.net'],
  ['SSW Rules', 'Quy tắc thực hành của SSW: định kỳ dùng /insights để rà lại cách làm việc với coding agent.', 'www.ssw.com.au'],
  ['Michael Feathers', 'Cách dùng characterization test để ghi lại hành vi của legacy code.', 'michaelfeathers.silvrback.com'],
  ['Microsoft', 'Tài liệu về .NET, Azure Pipelines, Azure DevOps CLI và cách đo truy vấn EF Core.', 'learn.microsoft.com'],
  ['Git', 'Tài liệu về index, stage từng phần và cách chọn phạm vi diff cho code review.', 'git-scm.com']
];
$('#sources-body').innerHTML = sourceGroups.map(([name, intro, host]) => {
  const unique = new Map();
  for (const lesson of lessons) for (const source of lesson.sources) {
    if (new URL(source.url).hostname === host) unique.set(source.url, source.label.split(' · ').pop());
  }
  return `<section><h3>${name}</h3><p>${intro}</p><ul>${[...unique].map(([url,label]) => `<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ${icon('external')}</a></li>`).join('')}</ul></section>`;
}).join('');

function route({initial = false, scroll = true} = {}) {
  const hash = location.hash;
  const lesson = hash.startsWith('#bai/') ? byId.get(hash.slice(5)) : null;
  const hadDialog = reader.open || sources.open;
  if (palette.open) palette.close();
  if (!lesson && reader.open) reader.close();
  if (hash !== '#nguon' && sources.open) sources.close();
  document.title = 'Claude Code Handbook · Sổ tay thực hành';
  const navName = hash === '#nguon' ? 'sources' : hash === '#da-luu' || (lesson && shelf === 'saved') ? 'saved' : 'all';
  for (const link of document.querySelectorAll('[data-view]')) {
    const selected = link.dataset.view === navName;
    link.classList.toggle('current', selected);
    if (selected) link.setAttribute('aria-current','page'); else link.removeAttribute('aria-current');
  }
  if (lesson) { showLesson(lesson); return; }
  if (hash === '#nguon') { if (!sources.open) sources.showModal(); return; }
  returnHash = hash === '#da-luu' || hash === '#thu-vien' ? hash : '';
  const nextShelf = hash === '#da-luu' ? 'saved' : 'all';
  if (nextShelf !== shelf) {
    shelf = nextShelf; category = 'all'; visibleLimit = 6;
    $('#filter-search').value = ''; $('#filter-level').value = ''; renderShelf();
  }
  if (scroll && (!hadDialog || !initial && hash === '#thu-vien' && nextShelf === 'all' && history.state?.forceShelf)) {
    if (returnHash) $('#thu-vien').scrollIntoView({block:'start'});
    else if (!initial) window.scrollTo({top:0});
  }
}
function navigate(hash) {
  const modalTarget = hash.startsWith('#bai/') || hash === '#nguon';
  const currentModal = reader.open || sources.open;
  if (modalTarget) {
    if (!currentModal) returnHash = location.hash;
    const method = currentModal ? 'replaceState' : 'pushState';
    history[method]({handbookModal:true}, '', hash);
  } else if (location.hash !== hash) {
    history.pushState({forceShelf:true}, '', hash || location.pathname + location.search);
  }
  route();
}
function closeRoute() {
  if (history.state?.handbookModal) history.back();
  else {
    history.replaceState(null, '', returnHash || location.pathname + location.search);
    route({scroll:false});
  }
}
function closeTop() {
  if (palette.open) palette.close(); else closeRoute();
}
for (const modal of [reader, sources, palette]) {
  modal.addEventListener('cancel', e => { e.preventDefault(); closeTop(); });
  modal.addEventListener('click', e => {
    if (e.target !== modal) return;
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeTop();
  });
}
async function copyText(value, button) {
  try {
    if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(value);
    else {
      const field = document.createElement('textarea');
      field.value = value;
      field.style.position = 'fixed'; field.style.opacity = '0';
      (button.closest('dialog') || document.body).append(field);
      field.select();
      const ok = document.execCommand('copy');
      field.remove();
      button.focus({preventScroll:true});
      if (!ok) throw new Error('clipboard');
    }
    const withText = !!button.querySelector('span');
    button.innerHTML = icon('check') + (withText ? '<span>Đã sao chép</span>' : '');
    button.setAttribute('aria-label','Đã sao chép');
    setTimeout(() => {
      button.innerHTML = icon('copy') + (withText ? '<span>Sao chép</span>' : '');
      button.setAttribute('aria-label','Sao chép');
    }, 1500);
  } catch {
    const range = document.createRange();
    const block = button.closest('.example')?.querySelector('code') || $('#hero-command code');
    range.selectNodeContents(block);
    const selection = window.getSelection();
    selection.removeAllRanges(); selection.addRange(range);
    button.setAttribute('aria-label','Đã chọn nội dung để sao chép');
    if (button.querySelector('span')) button.querySelector('span').textContent = 'Dùng phím Copy';
    notice('Đã chọn nội dung. Dùng phím Copy để sao chép.');
  }
}
function selectPalette(index) {
  if (!paletteIds.length) return;
  palettePosition = (index + paletteIds.length) % paletteIds.length;
  for (const [i, node] of [...$('#palette-results').children].entries()) node.classList.toggle('selected', i === palettePosition);
  $('#palette-results').children[palettePosition]?.scrollIntoView({block:'nearest'});
}
function renderPalette() {
  const query = $('#palette-input').value;
  const results = lessons.filter(lesson => searchMatches(lesson, query));
  paletteIds = results.map(lesson => lesson.id);
  palettePosition = 0;
  $('#palette-results').innerHTML = results.length ? results.map((lesson,i) => `<a class="palette-item ${i === 0 ? 'selected' : ''}" href="#bai/${lesson.id}">${icon(categories[lesson.category].icon)}<span><strong>${esc(lesson.title)}</strong><small>${categories[lesson.category].name} · ${esc(lesson.level)}</small></span></a>`).join('') : '<p class="palette-message">Không tìm thấy bài học. Hãy thử tên lệnh hoặc chủ đề khác.</p>';
  $('#palette-results').scrollTop = 0;
}
function openSearch() {
  if (!palette.open) palette.showModal();
  $('#palette-input').value = ''; renderPalette(); $('#palette-input').focus();
}
document.addEventListener('click', e => {
  const item = e.target.closest('button,a');
  if (!item) return;
  if (item.matches('a[href^="#"]')) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); navigate(item.hash); return;
  }
  if (item.matches('[data-save]')) { toggleSaved(item.dataset.save); return; }
  if (item.matches('[data-search]')) { openSearch(); return; }
  if (item.matches('.close-dialog')) { closeTop(); return; }
  if (item.matches('[data-category]')) { category = item.dataset.category; visibleLimit = 6; renderShelf(); return; }
  if (item.matches('[data-example]')) {
    const example = byId.get(item.dataset.lesson).examples[Number(item.dataset.example)];
    copyText(example.code, item); return;
  }
  switch (item.id) {
    case 'start-reading': navigate('#bai/claude-md'); break;
    case 'hero-command': navigate('#bai/' + heroCommands[commandIndex].id); break;
    case 'hero-copy': copyText(heroCommands[commandIndex].code, item); break;
    case 'hero-next':
      commandIndex = (commandIndex + 1) % heroCommands.length;
      $('#hero-command code').textContent = heroCommands[commandIndex].code;
      $('#hero-command').setAttribute('aria-label', 'Mở bài giải thích ' + heroCommands[commandIndex].code);
      break;
    case 'show-more': {
      const firstNew = visibleLimit; visibleLimit += 6; renderShelf();
      $('#lesson-grid').children[firstNew]?.querySelector('a').focus({preventScroll:true});
      break;
    }
    case 'reset-results':
      if (shelf === 'saved' && !saved.size) navigate('#thu-vien');
      else { category = 'all'; $('#filter-search').value = ''; $('#filter-level').value = ''; visibleLimit = 6; renderShelf(); $('#filter-search').focus(); }
      break;
  }
});
$('#filter-search').addEventListener('input', () => {visibleLimit = 6; renderShelf();});
$('#filter-level').addEventListener('change', () => {visibleLimit = 6; renderShelf();});
$('#palette-input').addEventListener('input', renderPalette);
$('#palette-input').addEventListener('keydown', e => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault(); selectPalette(palettePosition + (e.key === 'ArrowDown' ? 1 : -1));
  } else if (e.key === 'Enter' && paletteIds.length) {
    e.preventDefault(); navigate('#bai/' + paletteIds[palettePosition]);
  }
});
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault(); if (palette.open) palette.close(); else openSearch();
  }
});
window.addEventListener('hashchange', () => route());
window.addEventListener('storage', e => {
  if (e.key === storageKey || !e.key) {saved = readSaved(); renderShelf();}
});
if (/Mac|iPhone|iPad/.test(navigator.platform)) $('#shortcut').textContent = '⌘ K';
renderShelf();
route({initial:true});
window.ScrollCraft?.mount(document);

