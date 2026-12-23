{
const $ = s => document.querySelector(s), main = $('#main');
const KEY = 'invest-map-done';
const ids = LESSONS.map(l => l.id);
const BASIC = LESSONS.filter(l => !l.line), MAP = LINES.filter(l => !l.far);
const course = b => LESSONS.filter(l => l.line === b.id);
// 有課程的路線用課程當站點，沒有的用預定大綱
const stops = b => course(b).length ? course(b).map(l => ({id: l.id, name: l.name, sub: l.lead, ready: true})) : b.stops.map(([name, sub]) => ({id: b.id, name, sub}));
const status = b => course(b).length ? course(b).length + ' 站' : '規劃中';
// done: {課程 id: 最佳答對題數}
const clean = o => Object.fromEntries(ids.filter(i => Number.isInteger(o?.[i]) && o[i] >= 0 && o[i] <= 3).map(i => [i, o[i]]));
let done = {}, S = {calc: {}, ans: {}}, mapObs = null;
try { done = clean(JSON.parse(localStorage.getItem(KEY))); } catch {}

const merge = o => { let ch = false; for (const [k, v] of Object.entries(clean(o))) if (!(done[k] >= v)) { done[k] = v; ch = true; } return ch; };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(done)); } catch {} };

const esc = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const next = () => LESSONS.find(l => !(l.id in done));
const view = () => { const h = location.hash.slice(1); return ids.includes(h) || LINES.some(l => l.id === h) || h === 'numbers' ? h : 'home'; };

function drawMap() {
  const box = $('#map'); if (!box) return;
  const W = box.clientWidth, wide = W >= 940;
  const stop = (x, y, href, name, col, o) => `<a href="#${href}" aria-label="${o.label}"><rect x="${o.hx}" y="${o.hy}" width="${o.hw}" height="${o.hh}" fill="transparent"/>
    <circle cx="${x}" cy="${y}" r="${o.r}" fill="${o.full ? `var(--${col})` : 'var(--bg)'}" stroke="var(--${col})" stroke-width="5"/>${o.full ? `<path d="M${x - 5} ${y}l4 4 7-8" fill="none" stroke="var(--on)" stroke-width="3"/>` : ''}
    <text class="n" x="${o.tx}" y="${o.ty}" text-anchor="${o.a}" font-size="${o.fs}" font-weight="700">${name}</text>${o.sub ? `<text x="${o.tx}" y="${o.ty + 20}" font-size="14" style="fill:var(--mute)">${o.sub}</text>` : ''}</a>`;
  const nx = next()?.id, lab = l => `${l.name}，${l.id in done ? '已完成' : '未完成'}`;
  const ring = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="var(--${c})" stroke-width="3"/>`;
  let s = '', H;
  if (wide) {
    H = 400; const y = 200, x0 = 44, xe = W * .52, gap = (xe - x0) / 7, X = xe + 36, bx = xe + 135, bg = (W - 48 - bx) / 4;
    MAP.forEach((b, j) => { const by = 70 + j * 130;
      s += `<path d="M${xe} ${y}H${X}${by === y ? '' : `L${X + 60} ${by}`}H${W - 48}" fill="none" stroke="var(--${b.c})" stroke-width="10" stroke-linejoin="round"/>
      <text x="${bx - 14}" y="${by - 26}" font-size="20" font-weight="900" style="fill:var(--${b.c})">${b.name}<tspan font-size="14" font-weight="400" dx="10" style="fill:var(--mute)">${status(b)}</tspan></text>`;
      stops(b).forEach((t, k) => { const x = bx + k * bg; if (t.id === nx) s += ring(x, by, 16, b.c); s += stop(x, by, t.id, t.name, b.c, {full: t.id in done, r: 8, tx: x, ty: by + 32, a: 'middle', fs: Math.min(15, bg / 6.4), hx: x - bg / 2, hy: by - 20, hw: bg, hh: 60, label: t.ready ? lab(t) : `${b.name}：${t.name}，規劃中`}); }); });
    s += `<path d="M${x0} ${y}H${X}" stroke="var(--basic)" stroke-width="14" stroke-linecap="round"/><text x="${x0 - 14}" y="70" font-size="24" font-weight="900" style="fill:var(--basic)">基本觀念線</text>`;
    BASIC.forEach((l, i) => { const x = x0 + i * gap, up = i % 2; 
      if (l.id === nx) s += `<circle cx="${x}" cy="${y}" r="22" fill="none" stroke="var(--basic)" stroke-width="3"/>`;
      s += stop(x, y, l.id, l.name, 'basic', {full: l.id in done, r: 13, tx: i ? x : x - 14, ty: up ? y - 36 : y + 50, a: i ? 'middle' : 'start', fs: 18, hx: x - gap / 2, hy: up ? y - 60 : y - 22, hw: gap, hh: 84, label: lab(l)}); });
  } else {
    const x = 26, y0 = 62, g = 58, ye = y0 + 7 * g, col = (W - 8) / 3, by = ye + 130, bg = 50; H = by + 4 * bg + 24;
    MAP.forEach((b, j) => { const bx = 14 + j * col;
      s += `<path d="M${x} ${ye}V${ye + 40}${j ? `H${bx - 12}Q${bx} ${ye + 40} ${bx} ${ye + 52}` : `L${bx} ${ye + 52}`}V${by + 4 * bg}" fill="none" stroke="var(--${b.c})" stroke-width="8" stroke-linejoin="round"/>
      <text x="${bx + 16}" y="${ye + 76}" font-size="17" font-weight="900" style="fill:var(--${b.c})">${b.name}</text><text x="${bx + 16}" y="${ye + 96}" font-size="13" style="fill:var(--mute)">${status(b)}</text>`;
      stops(b).forEach((t, k) => { const yy = by + k * bg; if (t.id === nx) s += ring(bx, yy, 13, b.c); s += stop(bx, yy, t.id, t.name, b.c, {full: t.id in done, r: 7, tx: bx + 16, ty: yy + 5, a: 'start', fs: Math.min(15, (col - 24) / 6.2), hx: bx - 12, hy: yy - 24, hw: col - 4, hh: 48, label: t.ready ? lab(t) : `${b.name}：${t.name}，規劃中`}); }); });
    s += `<path d="M${x} ${y0}V${ye + 38}" stroke="var(--basic)" stroke-width="12" stroke-linecap="round"/><text x="12" y="24" font-size="21" font-weight="900" style="fill:var(--basic)">基本觀念線</text>`;
    BASIC.forEach((l, i) => { const y = y0 + i * g;
      if (l.id === nx) s += `<circle cx="${x}" cy="${y}" r="20" fill="none" stroke="var(--basic)" stroke-width="3"/>`;
      s += stop(x, y, l.id, l.name, 'basic', {full: l.id in done, r: 12, tx: 60, ty: y + 6, a: 'start', fs: 18, hx: 0, hy: y - 27, hw: W, hh: 54, label: lab(l)});
      if (W > 560) s += `<text x="190" y="${y + 6}" font-size="15" style="fill:var(--mute);pointer-events:none">${l.lead.length > (W - 190) / 15.5 ? l.lead.split(/[，,]/)[0] : l.lead.replace(/。$/, '')}</text>`; });
  }
  box.innerHTML = `<svg height="${H}" role="group" aria-label="學習路線圖">${s}</svg>`;
}

function home() {
  const n = next(), c = Object.keys(done).length;
  main.innerHTML = `<div class="w"><div class="intro"><div><h1>從第一站開始學投資</h1><p>${c ? (n ? `你已完成 ${c} 站，下一站是「${n.name}」。` : `目前的 ${LESSONS.length} 站全部完成。`) : '每站讀幾段短文、動手試算、答三題。先走完基本觀念線，再轉乘 ETF、台股、美股，最後學程式交易。'}</p></div>
  <a class="btn" href="#${n ? n.id : 'numbers'}">${n ? (c ? '繼續：' : '開始：') + n.name : '看稅費速查'}</a></div><div id="map"></div></div>
  <div class="lines">${LINES.map(l => `<a href="#${l.id}"${l.far ? ' class="far"' : ''} style="--c:var(--${l.c})"><h3>${l.name}（${status(l)}）</h3><p>${l.lead}</p></a>`).join('')}</div>`;
  mapObs?.disconnect(); mapObs = new ResizeObserver(drawMap); mapObs.observe($('#map'));
  drawMap();
}

function lesson(l) {
  const i = LESSONS.indexOf(l), k = l.calc, nx = LESSONS[i + 1];
  const v = S.calc[l.id] ??= k.checks ? {on: [...k.on]} : Object.fromEntries([...k.in.map(a => [a[0], a[5]]), ...(k.pick ? [[k.pick[0], k.pick[2][0][1]]] : [])]);
  const ans = S.ans[l.id] ??= {};
  main.innerHTML = `<div class="top"><div class="w"><a href="#map-home">回路線圖</a><h1>${l.name}</h1><p>${l.lead}</p></div></div>
  <div class="w les"><article class="txt">${l.text.map(([h, p, code]) => `<h3>${h}</h3><p>${p}</p>${code ? `<div class="code"><button type="button" class="copy">複製</button><pre><code>${esc(code)}</code></pre></div>` : ''}`).join('')}</article>
  <section class="calc"><h2>${k.title}</h2>${k.checks ? k.checks.map((t, j) => `<label class="ck"><input type="checkbox" id="k-${l.id}-${j}" data-j="${j}" ${v.on.includes(j) ? 'checked' : ''}>${t}</label>`).join('') :
    (k.pick ? `<div class="lab">${k.pick[1]}</div><div class="seg">${k.pick[2].map(([t, x]) => `<button type="button" data-x="${x}">${t}</button>`).join('')}</div>` : '') +
    k.in.map(([id, t, a, b, st]) => `<label for="k-${l.id}-${id}"><span>${t}</span><output id="o-${id}"></output></label><input type="range" id="k-${l.id}-${id}" data-k="${id}" min="${a}" max="${b}" step="${st}" value="${v[id]}">`).join('')}
  <div class="res" aria-live="polite" id="res"></div></section></div>
  <section class="quiz"><div class="w"><h2>三題小測驗</h2><div class="qs">${l.quiz.map(([q, o], j) => `<fieldset data-q="${j}"><legend>${q}</legend>${o.map((t, m) => `<button type="button" class="opt" data-m="${m}">${t}</button>`).join('')}<p class="why" aria-live="polite"></p></fieldset>`).join('')}</div><div class="end" id="end" aria-live="polite"></div></div></section>`;

  $('.txt').addEventListener('click', async e => {
    if (!e.target.matches('.copy')) return;
    const b = e.target;
    try { await navigator.clipboard.writeText(b.nextElementSibling.textContent); b.textContent = '已複製'; }
    catch { getSelection().selectAllChildren(b.nextElementSibling); b.textContent = '已選取，請按複製鍵'; }
    setTimeout(() => b.textContent = '複製', 2000);
  });
  const calc = () => {
    if (!k.checks) k.in.forEach(a => $('#o-' + a[0]).textContent = a[6](v[a[0]]));
    if (k.pick) main.querySelectorAll('.seg button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.x === v[k.pick[0]]));
    const r = k.out(k.checks ? {n: v.on.length} : v);
    $('#res').innerHTML = `<div>${r.label}</div><div class="big">${r.big}</div>${r.say ? `<p>${r.say}</p>` : ''}${(r.bars || []).map(([t, w, x, g]) => `<div class="bar${g ? ' g' : ''}"><div><span>${t}</span><b>${x}</b></div><i style="width:${Math.max(0, Math.min(100, w))}%"></i></div>`).join('')}${r.note ? `<p class="note">${r.note}</p>` : ''}`;
  };
  $('.calc').addEventListener('input', e => {
    if (e.target.dataset.k) v[e.target.dataset.k] = +e.target.value;
    if (e.target.dataset.j) { const j = +e.target.dataset.j; v.on = e.target.checked ? [...v.on, j] : v.on.filter(x => x !== j); }
    calc();
  });
  $('.calc').addEventListener('click', e => { if (e.target.dataset.x) { v[k.pick[0]] = +e.target.dataset.x; calc(); } });

  const paint = () => {
    main.querySelectorAll('fieldset').forEach((f, j) => {
      const a = ans[j], [, , ok, why] = l.quiz[j], on = a !== undefined;
      f.querySelectorAll('.opt').forEach((b, m) => { b.disabled = on; b.classList.toggle('ok', on && m === ok); b.classList.toggle('no', on && m === a && a !== ok); });
      f.querySelector('.why').innerHTML = on ? `<b>${a === ok ? '答對了。' : `正確答案是「${l.quiz[j][1][ok]}」。`}</b>${why}` : '';
    });
    const n = Object.keys(ans).length, sc = l.quiz.filter((q, j) => ans[j] === q[2]).length;
    $('#end').innerHTML = n < 3 ? `<span>${n ? `還有 ${3 - n} 題` : '三題都作答，這一站就算完成。'}</span>` : `<b>答對 ${sc} 題，這一站完成。</b><a class="btn" href="#${nx ? nx.id : 'map-home'}">${nx ? '下一站：' + nx.name : '回路線圖'}</a><button type="button" class="btn plain" id="redo">重做測驗</button>`;
    return n === 3 ? sc : null;
  };
  $('.quiz').addEventListener('click', e => {
    if (e.target.id === 'redo') { for (const j in ans) delete ans[j]; paint(); $('.opt').focus(); return; }
    const b = e.target.closest('.opt'); if (!b || b.disabled) return;
    ans[b.parentElement.dataset.q] = +b.dataset.m;
    const sc = paint();
    if (sc !== null && merge({[l.id]: sc})) save();
  });
  calc(); paint();
}

const table = ks => `<table><thead><tr><th>項目</th><th>目前規定</th><th>來源</th></tr></thead><tbody>${ks.map(k => { const [a, b, [t, u]] = FACTS[k]; return `<tr><td>${a}</td><td>${b}</td><td><a href="${u}" target="_blank" rel="noopener">${t}</a></td></tr>`; }).join('')}</tbody></table>`;

function line(l) {
  main.innerHTML = `<div class="top"><div class="w"><a href="#map-home">回路線圖</a><h1>${l.name}</h1><p>${l.lead}</p></div></div>
  <div class="w sec"><h2>${course(l).length ? '這條線的課程' : `規劃中的 ${l.stops.length} 站`}</h2>${course(l).length ? '' : `<p>課程還沒寫好，以下是預定內容。${l.why || ''}</p>`}<ol class="plan${course(l).length ? ' live' : ''}">${stops(l).map(t => `<li><h3>${t.ready ? `<a href="#${t.id}">${t.name}</a>` : t.name}</h3><p>${t.sub}</p>${t.id in done ? '<p><b>已完成</b></p>' : ''}</li>`).join('')}</ol></div>
  ${l.facts.length ? `<div class="w sec"><h2>${course(l).length ? '相關規定' : '可以先知道的規定'}</h2>${table(l.facts)}</div>` : ''}`;
}
function numbers() {
  main.innerHTML = `<div class="top" style="--c:var(--ink)"><div class="w"><a href="#map-home">回路線圖</a><h1>稅費與規則速查</h1><p>這些數字會改。查核日是 2026 年 12 月 24 日，使用前請點來源確認。</p></div></div>
  ${[['台股', LINES.find(l => l.id === 'tw').facts], ['ETF', LINES[0].facts.filter(k => k !== 'odd' && k !== 'nhi')], ['美股', LINES.find(l => l.id === 'us').facts], ['程式交易', LINES.find(l => l.id === 'algo').facts], ['存款、物價與防詐', ['deposit', 'card', 'cpi', 'scam']]].map(([h, k]) => `<div class="w sec"><h2>${h}</h2>${table(k)}</div>`).join('')}`;
}

function show(first) {
  mapObs?.disconnect();
  const h = view(), le = LESSONS.find(l => l.id === h), li = LINES.find(l => l.id === h);
  main.style.setProperty('--c', `var(--${li ? li.c : le?.line ? LINES.find(l => l.id === le.line).c : 'basic'})`);
  le ? lesson(le) : li ? line(li) : h === 'numbers' ? numbers() : home();
  if (first !== true) { scrollTo(0, 0); main.focus({preventScroll: true}); }
}
addEventListener('hashchange', show);
show(true);
}
