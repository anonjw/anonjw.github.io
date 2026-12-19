/**
 * Onglet « Modèle vs réalité » : ce que le modèle annonçait pour les années publiées après 2025, comparé aux chiffres réels.
 * Une courbe (réel officiel, projection du modèle et fourchette, point réel), un graphique des écarts et un tableau par année.
 * Dépendances : model/check.js, data/actuals.js, i18n/core.js, ui/format.js, ui/theme.js, ui/widgets.js.
 */

let ckCh;
let ckGap;
let ckI = 'avg';
const CK_START = 2019;
const CK_END = 2030;
const CK_RED = '#e34948';

const ckLast = () => ACT_YEARS[ACT_YEARS.length - 1];
const ckName = id => tr('ckInd')[id];
const ckN = v => n0(v * 1000);          // milliers → personnes (valeur réelle exacte)
const ckM = v => n0(Math.round(v) * 1000);  // valeur du modèle, arrondie au millier

function ckLine(c) {
  const rg = (a, b, f) => {
    const o = [];
    for (let t = a; t <= b; t++)
      o.push({ x: t, y: f(t) });
    return o;
  };
  const real = [{ x: 2025, y: ckReal(c, 2025) }];
  ACT_YEARS.forEach(t => real.push({ x: t, y: ckReal(c, t) }));
  const band = d => ({
    data: rg(2025, CK_END, t => +c.model(t, d).toFixed(1)),
    borderColor: P9[1],
    borderWidth: 1,
    borderDash: [2, 3],
    pointRadius: 0,
    _band: 1
  });
  return [
    {
      label: tr('ckOff'),
      data: rg(CK_START, 2025, t => ckReal(c, t)),
      borderColor: P9[0],
      backgroundColor: P9[0],
      borderWidth: 2,
      pointRadius: 0,
      tension: .15
    },
    {
      label: tr('ckModel'),
      data: rg(2025, CK_END, t => +c.model(t, 0).toFixed(1)),
      borderColor: P9[1],
      backgroundColor: P9[1],
      borderWidth: 2,
      borderDash: [7, 4],
      pointRadius: 0,
      tension: .15
    },
    { ...band(-.01), label: tr('ckModel') + ' (−)' },
    { ...band(.01), label: tr('ckModel') + ' (+)' },
    {
      label: tr('ckReal'),
      data: real,
      borderColor: CK_RED,
      backgroundColor: CK_RED,
      borderWidth: 2,
      borderDash: [2, 2],
      pointStyle: 'rectRot',
      pointRadius: real.map((_, i) => i ? 7 : 0),
      pointHoverRadius: 9,
      tension: 0
    }
  ];
}

function ckTable(t) {
  const th = tr('ckTh');
  const rows = ckYear(t).map(r => {
    const range = r.flat ? tr('ckNoRange') : ckM(r.lo) + ' – ' + ckM(r.hi);
    const gap = (r.gap > 0 ? '+' : r.gap < 0 ? '−' : '') + n0(Math.abs(Math.round(r.gap)) * 1000);
    const col = r.v === 'in' ? '' : ` style="color:${CK_RED};font-weight:600"`;
    return `<tr><td>${ckName(r.c.id)}</td><td>${ckN(r.real)}${r.prov ? ' *' : ''}</td><td>${ckM(r.mid)}</td><td>${range}</td><td>${gap}<br>${sgn(r.pct)}</td><td${col}>${tr('ckV')[r.v]}</td></tr>`;
  }).join('');
  return `<h3>${t}</h3><div style="overflow-x:auto"><table><tr>${th.map(h => `<th>${h}</th>`).join('')}</tr>${rows}</table></div>`;
}

function buildCk() {
  const c = CK.find(x => x.id === ckI);
  const t = ckLast();
  const rows = ckYear(t);
  const pg = n => dc(n.toFixed(1));
  segmented($('cki'), CK.map(x => [x.id, ckName(x.id)]), ckI, id => {
    ckI = id;
    buildCk();
  });
  if (ckCh)
    ckCh.destroy();
  ckCh = new Chart($('ckc'), {
    type: 'line',
    data: { datasets: ckLine(c) },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      parsing: false,
      animation: false,
      interaction: { mode: 'nearest', axis: 'x', intersect: false },
      plugins: {
        legend: {
          display: true,
          labels: {
            color: tc,
            boxWidth: 12,
            font: { size: 12 },
            filter: i => !i.text.endsWith('(−)') && !i.text.endsWith('(+)')
          }
        },
        tooltip: {
          filter: i => !i.dataset._band,
          callbacks: {
            title: i => Math.round(i[0].parsed.x),
            label: i => i.dataset.label + ' : ' + ckN(i.parsed.y)
          }
        }
      },
      scales: {
        x: { type: 'linear', min: CK_START, max: CK_END, grid: { display: false }, ticks: { color: tc, stepSize: 1, callback: v => v } },
        y: { grid: { color: gc }, ticks: { color: tc, maxTicksLimit: 7, callback: v => fk(v) } }
      }
    }
  });
  // Écarts du réel par rapport au modèle (dernière année publiée).
  if (ckGap)
    ckGap.destroy();
  ckGap = new Chart($('ckg'), {
    type: 'bar',
    data: {
      labels: rows.map(r => ckName(r.c.id)),
      datasets: [{
        data: rows.map(r => +r.pct.toFixed(1)),
        backgroundColor: rows.map(r => r.v === 'in' ? 'rgba(136,135,129,.55)' : CK_RED)
      }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      animation: false,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: i => tr('ckGapTip').replace('{p}', sgn(i.parsed.x)) } }
      },
      scales: {
        x: { grid: { color: gc }, ticks: { color: tc, callback: v => v + ' %' } },
        y: { grid: { display: false }, ticks: { color: tc, font: { size: 11 } } }
      }
    }
  });
  $('ckgt').textContent = tr('ckGapTitle').replace('{y}', t);
  const inside = rows.filter(r => r.v === 'in').length;
  const mae = rows.reduce((s, r) => s + Math.abs(r.pct), 0) / rows.length;
  $('cksum').innerHTML = `<p style="font-size:14px">${tr('ckSum').replace('{y}', t).replace('{k}', inside).replace('{n}', rows.length).replace('{m}', pg(mae))}</p>`;
  $('ckwarn').hidden = !rows.some(r => r.prov);
  $('cktab').innerHTML = ACT_YEARS.map(ckTable).join('') + `<p class="hint">${tr('ckFoot')}</p>`;
  writeHash();
}
