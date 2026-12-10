// charts.js — all Chart.js rendering

import { appData, GAME_SYSTEMS, modelPoints, modelThresholdBreakdown, stageCap, saveData, unstartedCount, getActiveModels } from './data.js';
import { localDateStr } from './ui.js';

// Track chart instances so we can destroy before re-creating
const _charts = {};

function destroyChart(key) {
  if (_charts[key]) { _charts[key].destroy(); delete _charts[key]; }
}

function accent() {
  return getComputedStyle(document.body).getPropertyValue('--accent').trim() || '#4a9d6f';
}

function gridColor() { return '#2a2a3a'; }
function tickColor() { return '#888'; }

// ----------------------------------------------------------------
// Pie chart weighting mode — by model count or by hobby points.
// A single global, persisted setting shared by all pool/army pies.
// ----------------------------------------------------------------
export function getPieChartMode() {
  return appData.config.pieChartMode === 'points' ? 'points' : 'count';
}

export function pieModeToggleHtml() {
  const mode = getPieChartMode();
  return `
    <div class="pie-mode-toggle">
      <button class="btn btn-xs pie-mode-btn ${mode === 'count' ? 'active' : ''}" data-pie-mode="count">📦 Models</button>
      <button class="btn btn-xs pie-mode-btn ${mode === 'points' ? 'active' : ''}" data-pie-mode="points">⭐ Points</button>
    </div>
  `;
}

export function wirePieModeToggle(container, onChange) {
  container.querySelectorAll('[data-pie-mode]').forEach(btn => {
    btn.addEventListener('click', () => {
      const newMode = btn.dataset.pieMode;
      if (getPieChartMode() === newMode) return;
      appData.config.pieChartMode = newMode;
      saveData();
      onChange();
    });
  });
}

// Weight of a model entry for these pies: head count, or its total hobby points.
function modelWeight(model, mode) {
  return mode === 'points' ? modelPoints(model).total : model.quantity;
}

// Weight of `count` models out of a unit, for these pies: head count, or their share of hobby points.
function tierWeight(model, count, mode) {
  if (mode !== 'points') return count;
  if (!model.quantity) return 0;
  return count * (modelPoints(model).total / model.quantity);
}

// ----------------------------------------------------------------
// PIE: Collection composition by game system
// ----------------------------------------------------------------
export function renderCompositionPie(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  destroyChart(canvasId);

  const mode = getPieChartMode();
  const unit = mode === 'points' ? 'pts' : 'models';
  const systemCounts = {};
  let unassigned = 0;

  // Build map: modelId -> set of gameSystemIds it belongs to via lists
  const modelSystems = {};
  Object.values(appData.lists).forEach(list => {
    const col = appData.collections[list.collectionId];
    if (!col) return;
    const sysId = col.gameSystemId;
    (list.modelIds || []).forEach(mid => {
      if (!modelSystems[mid]) modelSystems[mid] = new Set();
      modelSystems[mid].add(sysId);
    });
  });

  // Weight (model count or hobby points) per system it belongs to.
  // Mothballed models are out of the picture entirely.
  getActiveModels().forEach(m => {
    const systems = modelSystems[m.id];
    const weight = modelWeight(m, mode);
    if (!systems || systems.size === 0) {
      unassigned += weight;
    } else {
      systems.forEach(sysId => {
        systemCounts[sysId] = (systemCounts[sysId] || 0) + weight;
      });
    }
  });

  const labels = [];
  const data = [];
  const colors = ['#c8962a', '#c0180c', '#4a9d6f', '#6a5acd', '#e67e22', '#2980b9', '#8e44ad'];
  let colorIdx = 0;
  const bgColors = [];

  Object.entries(systemCounts).forEach(([sysId, count]) => {
    const sys = GAME_SYSTEMS[sysId];
    labels.push(sys ? sys.shortLabel : sysId);
    data.push(count);
    bgColors.push(colors[colorIdx++ % colors.length]);
  });

  if (unassigned > 0) {
    labels.push('Unassigned');
    data.push(unassigned);
    bgColors.push('#444');
  }

  if (!data.length) {
    canvas.parentElement.innerHTML = '<p class="empty-text">Add models to army lists to see composition.</p>';
    return;
  }

  _charts[canvasId] = new Chart(canvas.getContext('2d'), {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{ data, backgroundColor: bgColors, borderColor: '#1a1a2e', borderWidth: 2 }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { color: '#ccc', padding: 10, font: { size: 11 } } },
        tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ${ctx.parsed} ${unit}` } }
      }
    }
  });
}

// ----------------------------------------------------------------
// PIE: Completion status across whole collection
// ----------------------------------------------------------------
export function renderCompletionPie(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  destroyChart(canvasId);

  const mode = getPieChartMode();
  const unit = mode === 'points' ? 'pts' : 'models';
  let finished = 0, painted = 0, tableReady = 0, inProgress = 0, notStarted = 0;

  getActiveModels().forEach(m => {
    const b = modelThresholdBreakdown(m);
    finished   += tierWeight(m, b.finished, mode);
    painted    += tierWeight(m, b.painted, mode);
    tableReady += tierWeight(m, b.tableReady, mode);
    inProgress += tierWeight(m, b.inProgress, mode);
    notStarted += tierWeight(m, b.notStarted, mode);
  });

  const total = finished + painted + tableReady + inProgress + notStarted;
  if (!total) {
    canvas.parentElement.innerHTML = '<p class="empty-text">No models in your pool yet.</p>';
    return;
  }

  _charts[canvasId] = new Chart(canvas.getContext('2d'), {
    type: 'doughnut',
    data: {
      labels: ['🏆 Finished', '🎨 Painted', '⚔️ Table Ready', '🔧 In Progress', '💀 Not Started'],
      datasets: [{
        data: [finished, painted, tableReady, inProgress, notStarted],
        backgroundColor: ['#c5a028', '#4a9d6f', '#8b7355', '#555570', '#1a1a2e'],
        borderColor: '#1a1a2e',
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { color: '#ccc', padding: 10, font: { size: 11 } } },
        tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ${ctx.parsed} ${unit} (${Math.round(ctx.parsed/total*100)}%)` } }
      }
    }
  });
}

// ----------------------------------------------------------------
// PIE: Completion status for a specific army list
// ----------------------------------------------------------------
export function renderListCompletionPie(canvasId, models) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  destroyChart(canvasId);

  const mode = getPieChartMode();
  const unit = mode === 'points' ? 'pts' : 'models';
  let finished = 0, painted = 0, tableReady = 0, inProgress = 0, notStarted = 0;
  models.forEach(m => {
    const b = modelThresholdBreakdown(m);
    finished   += tierWeight(m, b.finished, mode);
    painted    += tierWeight(m, b.painted, mode);
    tableReady += tierWeight(m, b.tableReady, mode);
    inProgress += tierWeight(m, b.inProgress, mode);
    notStarted += tierWeight(m, b.notStarted, mode);
  });

  const total = finished + painted + tableReady + inProgress + notStarted;
  if (!total) {
    canvas.parentElement.innerHTML = '<p class="empty-text">No models in this list.</p>';
    return;
  }

  _charts[canvasId] = new Chart(canvas.getContext('2d'), {
    type: 'doughnut',
    data: {
      labels: ['🏆 Finished', '🎨 Painted', '⚔️ Table Ready', '🔧 In Progress', '💀 Not Started'],
      datasets: [{
        data: [finished, painted, tableReady, inProgress, notStarted],
        backgroundColor: ['#c5a028', '#4a9d6f', '#8b7355', '#555570', '#1a1a2e'],
        borderColor: '#1a1a2e',
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom', labels: { color: '#ccc', padding: 10, font: { size: 11 } } },
        tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ${ctx.parsed} ${unit} (${Math.round(ctx.parsed/total*100)}%)` } }
      }
    }
  });
}

// ----------------------------------------------------------------
// BAR: Stage breakdown for a list (shown in burndown modal)
// ----------------------------------------------------------------
export function renderStageBar(canvasId, models) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  destroyChart(canvasId);

  const stageMap = {};
  models.forEach(m => {
    (m.stages || appData.config.stages).forEach(s => {
      if (!(m.skippedStages || []).includes(s.id) && !stageMap[s.id]) {
        stageMap[s.id] = { name: s.name, done: 0, total: 0 };
      }
    });
  });

  models.forEach(m => {
    (m.stages || appData.config.stages).forEach(s => {
      if ((m.skippedStages || []).includes(s.id) || !stageMap[s.id]) return;
      const cap = stageCap(s, m);
      stageMap[s.id].total += (s.points || 1) * cap;
      const prog = m.progress[s.id] || { done: 0 };
      stageMap[s.id].done += Math.min(prog.done, cap) * (s.points || 1);
    });
  });

  const labels = Object.values(stageMap).map(s => s.name);
  const doneData = Object.values(stageMap).map(s => s.done);
  const remainData = Object.values(stageMap).map(s => Math.max(0, s.total - s.done));

  _charts[canvasId] = new Chart(canvas.getContext('2d'), {
    type: 'bar',
    data: {
      labels,
      datasets: [
        { label: 'Complete', data: doneData, backgroundColor: accent(), borderRadius: 3 },
        { label: 'Remaining', data: remainData, backgroundColor: '#2a2a40', borderRadius: 3 }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { labels: { color: '#ccc' } } },
      scales: {
        x: { stacked: true, ticks: { color: tickColor() }, grid: { color: gridColor() } },
        y: { stacked: true, ticks: { color: tickColor() }, grid: { color: gridColor() },
             title: { display: true, text: 'Points', color: tickColor() } }
      }
    }
  });
}

// ----------------------------------------------------------------
// LINE: Burndown for a specific list (deadline optional)
// ----------------------------------------------------------------
export function renderBurndown(canvasId, models, deadline) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  destroyChart(canvasId);

  const todayStr = localDateStr(new Date());
  const byDay = {};
  let totalPts = 0;

  models.forEach(m => {
    const stages = m.stages || appData.config.stages;
    const skipped = m.skippedStages || [];
    stages.forEach(s => {
      if (skipped.includes(s.id)) return;
      const cap = stageCap(s, m);
      totalPts += cap * (s.points || 1);
      const prog = m.progress[s.id];
      if (prog?.lastDate && prog.done > 0) {
        const pts = Math.min(prog.done, cap) * (s.points || 1);
        byDay[prog.lastDate] = (byDay[prog.lastDate] || 0) + pts;
      }
    });
  });

  const sortedDates = Object.keys(byDay).sort();
  let cum = 0;
  const cumulativeDates = sortedDates.map(d => { cum += byDay[d]; return { d, cum }; });

  const allDates = new Set([...sortedDates, todayStr]);
  if (deadline) allDates.add(deadline);
  const dateRange = [...allDates].sort();

  let cumSoFar = 0;
  const actualData = [];
  dateRange.forEach(d => {
    const entry = cumulativeDates.find(e => e.d === d);
    if (entry) cumSoFar = entry.cum;
    if (d <= todayStr) actualData.push({ x: d, y: cumSoFar });
  });

  const datasets = [{
    label: 'Points Done',
    data: actualData,
    borderColor: accent(),
    backgroundColor: accent() + '26',
    pointRadius: 4,
    tension: 0.3,
    fill: true
  }];

  if (deadline) {
    datasets.push({
      label: 'Ideal',
      data: [
        { x: dateRange[0], y: 0 },
        { x: deadline, y: totalPts }
      ],
      borderColor: '#666',
      borderDash: [6, 4],
      pointRadius: 0,
      tension: 0,
      fill: false
    });
  }

  _charts[canvasId] = new Chart(canvas.getContext('2d'), {
    type: 'line',
    data: { datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: '#ccc' } },
        tooltip: { mode: 'index', intersect: false }
      },
      scales: {
        x: {
          type: 'time',
          time: {
            tooltipFormat: 'yyyy-MM-dd',
            displayFormats: { day: 'MMM d', week: 'MMM d', month: 'MMM yyyy' }
          },
          ticks: { color: tickColor(), maxTicksLimit: 8 },
          grid: { color: gridColor() }
        },
        y: {
          min: 0, max: totalPts || 10,
          ticks: { color: tickColor() }, grid: { color: gridColor() },
          title: { display: true, text: 'Points', color: tickColor() }
        }
      }
    }
  });
}

// ----------------------------------------------------------------
// LINE: Global pile burndown — historical painting velocity (across all
// models) projected forward to estimate when the current pile of unstarted
// models would clear at the current rate.
// ----------------------------------------------------------------

// How far back the pile burndown measures pace. A month away from the desk
// drags a 30-day window to zero and takes the projected clear date with it,
// so the window is selectable and persisted alongside the other chart prefs.
export const BURNDOWN_WINDOWS = [
  { days: 30, label: '30 days', shortLabel: 'last 30 days' },
  { days: 90, label: '3 months', shortLabel: 'last 3 months' }
];

export function getBurndownWindow() {
  const days = appData.config.burndownWindowDays;
  return BURNDOWN_WINDOWS.some(w => w.days === days) ? days : 30;
}

export function burndownWindowLabel(days = getBurndownWindow()) {
  return (BURNDOWN_WINDOWS.find(w => w.days === days) || BURNDOWN_WINDOWS[0]).shortLabel;
}

export function burndownWindowToggleHtml() {
  const current = getBurndownWindow();
  return `
    <div class="chart-opt-toggle">
      ${BURNDOWN_WINDOWS.map(w => `
        <button class="btn btn-xs chart-opt-btn ${w.days === current ? 'active' : ''}" data-burndown-window="${w.days}">${w.label}</button>
      `).join('')}
    </div>
  `;
}

export function wireBurndownWindowToggle(container, onChange) {
  container.querySelectorAll('[data-burndown-window]').forEach(btn => {
    btn.addEventListener('click', () => {
      const days = parseInt(btn.dataset.burndownWindow, 10);
      if (getBurndownWindow() === days) return;
      appData.config.burndownWindowDays = days;
      saveData();
      onChange();
    });
  });
}

// Trailing-window velocity + projected clear date, computed once and shared
// by the chart and its text summary so they never disagree.
//
// byDay is built from logged sessions (qty logged per stage that day × the
// stage's hobby points), same convention as renderWeeklySummary/the activity
// calendar — NOT from model.progress[stageId].done/lastDate, which is a
// cumulative snapshot attributed entirely to whichever date a stage was last
// touched (so partial progress logged earlier gets silently swallowed into
// the most recent date, badly distorting day-to-day velocity).
//
// Historical entries (logged with no session time) are backfilled records of
// work finished at some unknown point in the past — their date is only the day
// they were typed into the app, not when the painting happened. They count as
// a starting baseline of work already done, never as activity on that date, so
// a big backfill can't masquerade as a burst of recent painting and inflate
// the trailing-30-day velocity. Same rule the activity calendar already uses.
export function pileBurndownStats(windowDays = getBurndownWindow()) {
  const sessionPoints = s => (s.modelEntries || []).reduce((acc, e) => {
    const model = appData.models[e.modelId];
    if (!model) return acc;
    const stage = (model.stages || appData.config.stages).find(st => st.id === e.stageId);
    return acc + (stage?.points || 1) * (e.qty || 0);
  }, 0);

  const byDay = {};
  let baselinePoints = 0;
  let historicalSessions = 0;
  (appData.sessions || []).forEach(s => {
    if (!s.duration) {
      baselinePoints += sessionPoints(s);
      historicalSessions++;
      return;
    }
    if (!s.date) return;
    byDay[s.date] = (byDay[s.date] || 0) + sessionPoints(s);
  });

  const pileRemainingPoints = Object.values(appData.models)
    .filter(m => unstartedCount(m) > 0)
    .reduce((sum, m) => {
      const pts = modelPoints(m);
      return sum + Math.max(0, pts.total - pts.done);
    }, 0);

  const sortedDates = Object.keys(byDay).sort();
  const todayStr = localDateStr(new Date());
  const windowStart = localDateStr(new Date(Date.now() - windowDays * 86400000));
  const recentPts = sortedDates.filter(d => d >= windowStart).reduce((sum, d) => sum + byDay[d], 0);

  // Never average over more history than exists: a 3-month window on three
  // weeks of logs would report a third of the real pace. Floored at a week so
  // a single day at the desk can't extrapolate into a fantasy rate.
  const trackedDays = sortedDates.length
    ? Math.floor((Date.parse(todayStr) - Date.parse(sortedDates[0])) / 86400000) + 1
    : 0;
  const effectiveDays = Math.min(windowDays, Math.max(7, trackedDays));
  const velocity = recentPts / effectiveDays;

  let daysToClear = null, clearDate = null;
  if (velocity > 0 && pileRemainingPoints > 0) {
    daysToClear = Math.ceil(pileRemainingPoints / velocity);
    clearDate = localDateStr(new Date(Date.now() + daysToClear * 86400000));
  }

  return { byDay, sortedDates, todayStr, pileRemainingPoints, velocity, daysToClear, clearDate, baselinePoints, historicalSessions, windowDays, effectiveDays };
}

// Shared "how fast am I painting" rate (pts/day), used by both Sprint capacity
// checks and Roadmap finish-date projections: your weekly goal if you've set
// one, otherwise the trailing-window pace pileBurndownStats() already computes
// (over whichever window the pile burndown is currently set to).
// Pool-wide, not scoped per sprint/campaign — juggling several active sprints
// or campaigns at once will double-count against this one shared rate.
export function paceRate() {
  const weeklyGoal = appData.config.weeklyGoal || 0;
  if (weeklyGoal > 0) return weeklyGoal / 7;
  return pileBurndownStats().velocity || 0;
}

// Projects a finish date for a chunk of remaining work at the current pace.
// date is null when there's nothing left, or no pace data yet to project from.
export function projectedFinishDate(remainingPts) {
  if (remainingPts <= 0) return { date: null, rate: 0, days: 0 };
  const rate = paceRate();
  if (rate <= 0) return { date: null, rate: 0, days: null };
  const days = Math.ceil(remainingPts / rate);
  const date = localDateStr(new Date(Date.now() + days * 86400000));
  return { date, rate, days };
}

export function renderPileBurndown(canvasId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  destroyChart(canvasId);

  const { byDay, sortedDates, todayStr, pileRemainingPoints, daysToClear, clearDate, baselinePoints } = pileBurndownStats();

  // Historical (undated) work is where the line starts, not a step on the day
  // it was entered — so the cumulative total opens at the baseline.
  let cum = baselinePoints;
  const cumulativeDates = sortedDates.map(d => { cum += byDay[d]; return { d, cum }; });
  const totalDone = cum;

  const allDates = new Set([...sortedDates, todayStr]);
  const dateRange = [...allDates].sort();

  let cumSoFar = baselinePoints;
  const actualData = [];
  // Anchor the baseline the day before the first real session so it reads as
  // the starting level rather than being folded into that day's jump.
  if (baselinePoints > 0 && dateRange.length) {
    const anchor = new Date(dateRange[0] + 'T00:00:00');
    anchor.setDate(anchor.getDate() - 1);
    actualData.push({ x: localDateStr(anchor), y: baselinePoints });
  }
  dateRange.forEach(d => {
    const entry = cumulativeDates.find(e => e.d === d);
    if (entry) cumSoFar = entry.cum;
    if (d <= todayStr) actualData.push({ x: d, y: cumSoFar });
  });

  const datasets = [{
    label: 'Points Done',
    data: actualData,
    borderColor: accent(),
    backgroundColor: accent() + '26',
    pointRadius: 3,
    tension: 0.3,
    fill: true
  }];

  if (daysToClear && clearDate) {
    datasets.push({
      label: 'Projected pile clear',
      data: [
        { x: todayStr, y: totalDone },
        { x: clearDate, y: totalDone + pileRemainingPoints }
      ],
      borderColor: '#c8962a',
      borderDash: [6, 4],
      pointRadius: 0,
      tension: 0,
      fill: false
    });
  }

  _charts[canvasId] = new Chart(canvas.getContext('2d'), {
    type: 'line',
    data: { datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: '#ccc' } },
        tooltip: { mode: 'index', intersect: false }
      },
      scales: {
        x: {
          type: 'time',
          time: {
            tooltipFormat: 'yyyy-MM-dd',
            displayFormats: { day: 'MMM d', week: 'MMM d', month: 'MMM yyyy' }
          },
          ticks: { color: tickColor(), maxTicksLimit: 8 },
          grid: { color: gridColor() }
        },
        y: {
          min: 0,
          ticks: { color: tickColor() }, grid: { color: gridColor() },
          title: { display: true, text: 'Points', color: tickColor() }
        }
      }
    }
  });
}

// ----------------------------------------------------------------
// Acquisition growth — what came into the collection, month by month.
// Only models with a purchase date count: the day a model was typed into
// the app says nothing about when it was bought (a first big data entry
// would otherwise show up as one enormous fake spike, and legacy armies
// bought years ago would land in this year). Mothballed models count:
// they were still bought.

const ACQ_METRICS = [
  { id: 'points', label: 'Points' },
  { id: 'models', label: 'Models' },
  { id: 'worth', label: '£' },
];
const ACQ_VIEWS = [
  { id: 'timeline', label: 'Timeline' },
  { id: 'seasonal', label: 'By month' },
];
const MONTH_NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
// Fixed-order categorical slots (validated set) for the per-year bars.
const YEAR_COLORS = ['#338ced', '#e76624', '#00a888'];
const PAINTED_COLOR = '#e76624';
const SEASONAL_YEARS = 3;

let _acqMetric = 'points';
let _acqView = 'timeline';

function monthKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export function sessionPointsByMonth() {
  const byMonth = {};
  (appData.sessions || []).forEach(s => {
    if (!s.duration || !s.date) return; // historical backfills have no real date
    const pts = (s.modelEntries || []).reduce((acc, e) => {
      const model = appData.models[e.modelId];
      if (!model) return acc;
      const stage = (model.stages || appData.config.stages).find(st => st.id === e.stageId);
      return acc + (stage?.points || 1) * (e.qty || 0);
    }, 0);
    const k = s.date.slice(0, 7);
    byMonth[k] = (byMonth[k] || 0) + pts;
  });
  return byMonth;
}

export function acquisitionStats() {
  const byMonth = {};
  let undated = 0;
  Object.values(appData.models).forEach(m => {
    if (!m.purchaseDate) { undated++; return; }
    const k = m.purchaseDate.slice(0, 7);
    const e = byMonth[k] || (byMonth[k] = { points: 0, models: 0, worth: 0, modelIds: [] });
    e.points += modelPoints(m).total;
    e.models += m.quantity || 0;
    e.worth += m.worth || 0;
    e.modelIds.push(m.id);
  });
  const keys = Object.keys(byMonth).sort();
  // Continuous month range from the first purchase to this month
  const months = [];
  if (keys.length) {
    const now = monthKey(new Date());
    let [y, mo] = keys[0].split('-').map(Number);
    for (;;) {
      const k = `${y}-${String(mo).padStart(2, '0')}`;
      months.push(k);
      if (k >= now && k >= keys[keys.length - 1]) break;
      if (++mo > 12) { mo = 1; y++; }
    }
  }
  return { byMonth, months, undated };
}

export function monthLabel(key) {
  const [y, m] = key.split('-').map(Number);
  return `${['January','February','March','April','May','June','July','August','September','October','November','December'][m - 1]} ${y}`;
}

function acqValue(entry, metric) {
  return entry ? entry[metric] : 0;
}

function fmtAcq(v, metric) {
  if (metric === 'worth') return `£${v.toFixed(v % 1 ? 2 : 0)}`;
  return `${Math.round(v)} ${metric === 'points' ? 'pts' : (v === 1 ? 'model' : 'models')}`;
}

export function acquisitionSummaryHtml() {
  const { byMonth, months, undated } = acquisitionStats();
  if (!months.length) {
    return `<p class="empty-text">No purchase dates yet. Set one on a model, or select models in the pool and use 📦 Box price — only dated purchases are charted.</p>`;
  }
  const metric = _acqMetric;
  const peak = months.reduce((best, k) => acqValue(byMonth[k], metric) > acqValue(byMonth[best], metric) ? k : best, months[0]);
  // Busiest calendar month, averaged over the years that month has occurred in range
  const totals = Array(12).fill(0), counts = Array(12).fill(0);
  months.forEach(k => { const i = Number(k.slice(5)) - 1; totals[i] += acqValue(byMonth[k], metric); counts[i]++; });
  const avgs = totals.map((t, i) => counts[i] ? t / counts[i] : 0);
  const busiest = avgs.indexOf(Math.max(...avgs));
  const [py, pm] = peak.split('-').map(Number);
  const lines = [`<div class="pile-total">Biggest month: <b>${MONTH_NAMES[pm - 1]} ${py}</b> (${fmtAcq(acqValue(byMonth[peak], metric), metric)})${months.length >= 12 ? ` · on average you buy most in <b>${MONTH_NAMES[busiest]}</b>` : ''}</div>`];
  lines.push(`<div class="form-hint">Tap a month for what you bought.${undated ? ` ${undated} model entr${undated === 1 ? 'y' : 'ies'} without a purchase date ${undated === 1 ? 'isn\'t' : 'aren\'t'} charted.` : ''}</div>`);
  return lines.join('');
}

export function acquisitionToggleHtml() {
  const btn = (attr, opt, cur) => `<button class="btn btn-xs chart-opt-btn ${opt.id === cur ? 'active' : ''}" ${attr}="${opt.id}">${opt.label}</button>`;
  return `
    <div class="chart-opt-toggle">${ACQ_VIEWS.map(v => btn('data-acq-view', v, _acqView)).join('')}</div>
    <div class="chart-opt-toggle">${ACQ_METRICS.map(m => btn('data-acq-metric', m, _acqMetric)).join('')}</div>`;
}

export function wireAcquisitionToggle(container, onChange) {
  container.querySelectorAll('[data-acq-view]').forEach(b => b.addEventListener('click', () => {
    if (_acqView === b.dataset.acqView) return;
    _acqView = b.dataset.acqView; onChange();
  }));
  container.querySelectorAll('[data-acq-metric]').forEach(b => b.addEventListener('click', () => {
    if (_acqMetric === b.dataset.acqMetric) return;
    _acqMetric = b.dataset.acqMetric; onChange();
  }));
}

// onMonthClick(monthKey) fires when a bar (or painted point) is tapped.
export function renderAcquisitionChart(canvasId, onMonthClick = null) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  destroyChart(canvasId);
  const { byMonth, months } = acquisitionStats();
  if (!months.length) return;
  const metric = _acqMetric;
  const yTitle = metric === 'worth' ? '£' : metric === 'points' ? 'Hobby points' : 'Models';
  const barStyle = { borderRadius: { topLeft: 4, topRight: 4 }, borderSkipped: 'bottom', maxBarThickness: 28 };
  let labels, datasets, keyAt;

  if (_acqView === 'seasonal') {
    // Jan–Dec, one bar per year (most recent few years), so seasonal peaks line up
    const years = [...new Set(months.map(k => k.slice(0, 4)))].slice(-SEASONAL_YEARS);
    labels = MONTH_NAMES;
    keyAt = (i, ds) => `${years[ds]}-${String(i + 1).padStart(2, '0')}`;
    datasets = years.map((yr, i) => ({
      label: yr,
      data: MONTH_NAMES.map((_, mi) => acqValue(byMonth[`${yr}-${String(mi + 1).padStart(2, '0')}`], metric)),
      backgroundColor: YEAR_COLORS[i],
      borderColor: 'transparent',
      ...barStyle,
    }));
  } else {
    labels = months.map(k => { const [y, m] = k.split('-').map(Number); return `${MONTH_NAMES[m - 1]} ${String(y).slice(2)}`; });
    keyAt = i => months[i];
    datasets = [{
      type: 'bar',
      label: 'Acquired',
      data: months.map(k => acqValue(byMonth[k], metric)),
      backgroundColor: accent(),
      order: 2,
      ...barStyle,
    }];
    // Same unit, same axis: what you painted that month, for points only
    if (metric === 'points') {
      const painted = sessionPointsByMonth();
      datasets.push({
        type: 'line',
        label: 'Painted',
        data: months.map(k => painted[k] || 0),
        borderColor: PAINTED_COLOR,
        backgroundColor: PAINTED_COLOR,
        borderWidth: 2,
        pointRadius: 3,
        pointHoverRadius: 6,
        tension: 0.3,
        order: 1,
      });
    }
  }

  _charts[canvasId] = new Chart(canvas.getContext('2d'), {
    type: 'bar',
    data: { labels, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      onClick: (evt, elements) => {
        if (!onMonthClick || !elements.length) return;
        const el = elements.find(e => datasets[e.datasetIndex].type !== 'line') || elements[0];
        onMonthClick(keyAt(el.index, el.datasetIndex));
      },
      onHover: (evt, elements) => {
        if (evt.native?.target) evt.native.target.style.cursor = elements.length ? 'pointer' : 'default';
      },
      plugins: {
        legend: { display: datasets.length > 1, labels: { color: '#ccc' } },
        tooltip: { callbacks: {
          label: ctx => `${ctx.dataset.label}: ${fmtAcq(ctx.parsed.y, ctx.dataset.label === 'Painted' ? 'points' : metric)}`,
          footer: () => onMonthClick ? 'Tap for details' : ''
        } }
      },
      scales: {
        x: { ticks: { color: tickColor(), maxTicksLimit: 12, autoSkip: true }, grid: { display: false } },
        y: {
          beginAtZero: true,
          ticks: { color: tickColor(), callback: v => metric === 'worth' ? `£${v}` : v },
          grid: { color: gridColor() },
          title: { display: true, text: yTitle, color: tickColor() }
        }
      }
    }
  });
}

export function destroyAllCharts() {
  Object.keys(_charts).forEach(k => { _charts[k].destroy(); delete _charts[k]; });
}
