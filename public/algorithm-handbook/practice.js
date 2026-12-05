
(() => {
'use strict';
const rows = [...document.querySelectorAll('.problem')];
const topics = [...document.querySelectorAll('.practice-topic')];
const stages = [...document.querySelectorAll('.practice-stage')];
const catalogIds = new Set(rows.map(row => row.dataset.id));
const key = 'algorithm-handbook-solved-v1';
const search = document.querySelector('#problem-search');
const statusFilter = document.querySelector('#problem-status');
const progress = document.querySelector('#problem-progress');
const count = document.querySelector('#problem-count');
const message = document.querySelector('#practice-message');
let solved = new Set();
let storageAvailable = true;
let filtering = false;
let openBeforeFilter = new Map();
try {
  const saved = JSON.parse(localStorage.getItem(key) || '[]');
  if (Array.isArray(saved)) solved = new Set(saved.map(String).filter(id => catalogIds.has(id)));
} catch { storageAvailable = false; }

function feedback(text) {
  message.textContent = text || (storageAvailable ? '' : 'Browser storage is unavailable. Export progress to keep a backup.');
}
function save() {
  try { localStorage.setItem(key, JSON.stringify([...solved])); storageAvailable = true; }
  catch { storageAvailable = false; }
}
function updateBranch(branch) {
  const problems = [...branch.querySelectorAll('.problem')];
  const completed = problems.filter(row => solved.has(row.dataset.id)).length;
  branch.querySelector('summary .practice-count').textContent = completed + ' / ' + problems.length;
  branch.hidden = problems.every(row => row.hidden);
}
function render() {
  const query = search.value.trim().toLowerCase().replace(/^#/, '');
  const terms = query.split(/\s+/).filter(Boolean);
  const filter = statusFilter.value;
  const active = terms.length > 0 || filter !== 'all';
  let visible = 0;
  if (active && !filtering) openBeforeFilter = new Map([...stages, ...topics].map(branch => [branch, branch.open]));
  for (const row of rows) {
    const done = solved.has(row.dataset.id);
    const checkbox = row.querySelector('input');
    checkbox.checked = done;
    row.dataset.solved = done;
    const topic = row.closest('details').querySelector('summary').firstChild.textContent;
    const text = (row.dataset.id + ' ' + row.querySelector('a').textContent + ' ' + topic).toLowerCase();
    const matchesStatus = filter === 'all' || done === (filter === 'solved');
    row.hidden = !matchesStatus || !terms.every(term => text.includes(term));
    if (!row.hidden) visible++;
  }
  for (const branch of [...topics, ...stages]) {
    updateBranch(branch);
    if (active && !branch.hidden) branch.open = true;
    else if (!active && filtering) branch.open = openBeforeFilter.get(branch);
  }
  filtering = active;
  progress.value = solved.size;
  count.textContent = solved.size + ' / ' + rows.length + ' solved';
  feedback(active ? visible + ' matching problem' + (visible === 1 ? '' : 's') : '');
}
for (const row of rows) row.querySelector('input').disabled = false;
document.querySelector('.practice-tree').addEventListener('change', event => {
  const box = event.target;
  if (!box.matches('input[type=checkbox]')) return;
  const id = box.closest('.problem').dataset.id;
  if (box.checked) solved.add(id); else solved.delete(id);
  save();
  render();
});
search.addEventListener('input', render);
statusFilter.addEventListener('change', render);
document.querySelector('#next-problem').addEventListener('click', () => {
  const next = rows.find(row => !row.hidden && !solved.has(row.dataset.id));
  if (!next) { feedback('No unsolved problems in the current view.'); return; }
  const topic = next.closest('details');
  topic.open = true;
  topic.closest('.practice-stage').open = true;
  next.querySelector('a').focus();
});
document.querySelector('#export-progress').addEventListener('click', () => {
  const data = JSON.stringify({version: 1, solved: [...solved].map(Number).sort((a,b) => a-b)}, null, 2);
  const url = URL.createObjectURL(new Blob([data], {type: 'application/json'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'algorithm-handbook-progress.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
document.querySelector('#import-progress').addEventListener('change', async event => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    const backup = JSON.parse(await file.text());
    if (backup.version !== 1 || !Array.isArray(backup.solved)) throw new Error('Invalid backup');
    let added = 0;
    for (const id of backup.solved.map(String)) {
      if (catalogIds.has(id) && !solved.has(id)) { solved.add(id); added++; }
    }
    save();
    render();
    feedback('Imported ' + added + ' additional solved problem' + (added === 1 ? '.' : 's.'));
  } catch { feedback('Could not read this progress backup.'); }
  finally { event.target.value = ''; }
});
render();
})();
