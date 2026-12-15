
const search = document.querySelector('#chapter-search');
const groups = [...document.querySelectorAll('.part-nav')];
const status = document.querySelector('#search-status');
search.addEventListener('input', () => {
  const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  let count = 0;
  for (const group of groups) {
    let matches = 0;
    for (const item of group.querySelectorAll('li')) {
      const text = item.textContent.toLowerCase();
      item.hidden = !terms.every(term => text.includes(term));
      if (!item.hidden) matches++;
    }
    group.hidden = matches === 0;
    count += matches;
  }
  status.textContent = terms.length ? (count ? count + ' matching sections' : 'No matching sections') : '';
});
document.querySelectorAll('pre').forEach(block => {
  if (block.scrollWidth > block.clientWidth) block.tabIndex = 0;
});

const chapterMenu = document.querySelector('.chapter-menu');
if (matchMedia('(min-width: 741px)').matches) chapterMenu.open = true;
const currentChapter = chapterMenu.querySelector('[aria-current="page"]');
if (chapterMenu.open && currentChapter) {
  const sidebar = chapterMenu.closest('aside');
  sidebar.scrollTop = Math.max(0, currentChapter.offsetTop - sidebar.clientHeight / 2);
}
const DPR = window.devicePixelRatio || 1;
const visualData = JSON.parse(document.querySelector('#visual-data').textContent);
const themePicker = document.querySelector('#theme-choice');
const themeMedia = window.matchMedia('(prefers-color-scheme: dark)');
let themeChoice = document.documentElement.dataset.themeChoice;
const pageLinks = [...document.querySelectorAll('a[href]')].filter(a =>
  /^[a-z0-9-]+\.html(?:#|$)/.test(a.getAttribute('href'))
);
function applyTheme() {
  const resolved = themeChoice === 'system' ? (themeMedia.matches ? 'dark' : 'light') : themeChoice;
  document.documentElement.dataset.theme = resolved;
  for (const link of pageLinks) {
    const url = new URL(link.getAttribute('href'), location.href);
    url.searchParams.set('theme', themeChoice);
    link.href = url.href;
  }
  window.dispatchEvent(new Event('handbook-theme'));
}
themePicker.value = themeChoice;
themePicker.addEventListener('change', () => {
  themeChoice = themePicker.value;
  try { localStorage.setItem('handbook-theme', themeChoice); } catch {}
  const current = new URL(location.href);
  current.searchParams.set('theme', themeChoice);
  try { history.replaceState(null, '', current.href); } catch {}
  applyTheme();
});
themeMedia.addEventListener('change', () => { if (themeChoice === 'system') applyTheme(); });
applyTheme();
let ink = '#33362f', activeInk = '#315370', activePaper = '#e3edf4', paper = '#fffefa', rule = '#dad9d2';
for (const figure of document.querySelectorAll('[data-diagram]')) {
  const model = visualData[figure.dataset.diagram];
  const canvas = figure.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const previous = figure.querySelector('[data-prev]');
  const next = figure.querySelector('[data-next]');
  const counter = figure.querySelector('output');
  const caption = figure.querySelector('[data-caption]');
  const descriptions = [...figure.querySelectorAll('[data-frame]')].map(element => element.textContent);
  let step = 0;
  function line(x1, y1, x2, y2, color = ink, width = 2) {
    ctx.strokeStyle = color; ctx.lineWidth = width;
    ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
  }
  function label(text,x,y,color = ink,size = 15) {
    ctx.fillStyle = color; ctx.font = 'bold ' + size + 'px Georgia';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text,x,y);
  }
  function drawArray() {
    const [highlight, labels] = model.states[step];
    const width = Math.min(75, 420/model.values.length);
    const start = (520 - model.values.length*width)/2;
    model.values.forEach((item,i) => {
      const x = start+i*width;
      const marked = highlight.includes(i);
      ctx.fillStyle = marked ? activePaper : paper;
      ctx.strokeStyle = marked ? activeInk : ink; ctx.lineWidth = marked ? 3 : 1.5;
      ctx.fillRect(x+2,57,width-4,49); ctx.strokeRect(x+2,57,width-4,49);
      const shown = !model.reveal || i < model.reveal[step];
      label(shown ? item : '·',x+width/2,82,ink,22);
      label(i,x+width/2,125,ink,13);
      if (labels[i]) label(labels[i],x+width/2,38,activeInk,14);
    });
  }
  function drawNetwork() {
    const [highlight, stepEdges, omitted = []] = model.states[step];
    const positions = new Map(model.nodes.map(([name,x,y]) => [name,[x,y]]));
    for (const [a,b] of stepEdges || model.edges) {
      if (omitted.includes(a) || omitted.includes(b)) continue;
      const [ax,ay] = positions.get(a), [bx,by] = positions.get(b);
      const color = highlight.includes(a) && highlight.includes(b) ? activeInk : ink;
      line(ax,ay,bx,by,color);
      if (model.directed) {
        const t = Math.atan2(by-ay,bx-ax);
        const ex = bx-23*Math.cos(t), ey = by-23*Math.sin(t);
        for (const angle of [t-.48,t+.48]) line(ex,ey,ex-11*Math.cos(angle),ey-11*Math.sin(angle),color);
      }
    }
    for (const [name,x,y] of model.nodes) {
      if (omitted.includes(name)) continue;
      const marked = highlight.includes(name);
      ctx.beginPath(); ctx.arc(x,y,21,0,2*Math.PI);
      ctx.fillStyle = marked ? activePaper : paper;
      ctx.strokeStyle = marked ? activeInk : ink; ctx.lineWidth = marked ? 3 : 1.5;
      ctx.fill(); ctx.stroke();
      label(name,x,y,ink,name.length > 2 ? 10 : 16);
      const annotation = model.notes?.[step]?.[name];
      if (annotation) label(annotation,x+31,y,activeInk,17);
    }
  }
  function drawIntervals() {
    const [selected] = model.states[step];
    const x = value => 65 + (value-1)*92;
    for (let i=1;i<=5;i++) {
      line(x(i),30,x(i),128,rule,1);
      label(i,x(i),143);
    }
    model.intervals.forEach(([a,b],i) => {
      const marked = selected.includes(i);
      const y = 36 + i*38;
      line(x(a),y,x(b),y,marked ? activeInk : ink,8);
      label('['+a+', '+b+']',(x(a)+x(b))/2,y-14,marked ? activeInk : ink,13);
    });
  }
  function render() {
    const colors = getComputedStyle(document.documentElement);
    ink = colors.getPropertyValue('--ink').trim();
    activeInk = colors.getPropertyValue('--accent').trim();
    activePaper = colors.getPropertyValue('--diagram-active').trim();
    paper = colors.getPropertyValue('--paper').trim();
    rule = colors.getPropertyValue('--rule').trim();
    canvas.width = Math.round(520*DPR); canvas.height = Math.round(160*DPR);
    ctx.setTransform(DPR,0,0,DPR,0,0);
    if (model.values) drawArray();
    else if (model.nodes) drawNetwork();
    else drawIntervals();
    caption.textContent = descriptions[step];
    counter.textContent = 'Step ' + (step+1) + ' / ' + descriptions.length;
    previous.disabled = step === 0;
    next.disabled = step === descriptions.length-1;
  }
  window.addEventListener('handbook-theme', render);
  previous.addEventListener('click', () => { if (step > 0) { step--; render(); } });
  next.addEventListener('click', () => { if (step < descriptions.length-1) { step++; render(); } });
  figure.classList.add('ready');
  figure.querySelector('.diagram').hidden = false;
  render();
}
