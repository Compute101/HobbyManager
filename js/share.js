// share.js — share Overall Progress as text
//
// Works the same way as the army list share: build a plain-text summary,
// hand it to the OS share sheet where there is one, otherwise copy it to the
// clipboard, and fall back to a copyable text box if even that fails.

import { appData, globalStats, getActiveModels, modelPoints, modelThresholdBreakdown, resolveGameSystemId, GAME_SYSTEMS } from './data.js';
import { toast, showModal, closeModal, formatDate, localDateStr } from './ui.js';

const MAX_SYSTEMS = 12;

function pct(done, total) {
  return total ? Math.min(100, Math.round(done / total * 100)) : 0;
}

function bar(p) {
  const filled = Math.round(p / 10);
  return '█'.repeat(filled) + '░'.repeat(10 - filled) + ` ${p}%`;
}

function timeStr(minutes) {
  const h = Math.floor(minutes / 60), m = minutes % 60;
  return h ? `${h}h ${m}m` : `${m}m`;
}

function systemBreakdown() {
  const bySystem = {};
  getActiveModels().forEach(m => {
    const key = resolveGameSystemId(m) || 'none';
    const row = bySystem[key] || (bySystem[key] = { done: 0, total: 0, models: 0, finished: 0 });
    const pts = modelPoints(m);
    row.done += pts.done;
    row.total += pts.total;
    row.models += m.quantity;
    row.finished += modelThresholdBreakdown(m).finished;
  });

  return Object.entries(bySystem)
    .filter(([, r]) => r.total > 0)
    .sort((a, b) => b[1].total - a[1].total)
    .slice(0, MAX_SYSTEMS)
    .map(([id, r]) => ({ label: GAME_SYSTEMS[id]?.shortLabel || 'Unassigned', ...r }));
}

export function buildProgressShareText() {
  const stats = globalStats();
  const minutes = (appData.sessions || []).reduce((a, s) => a + (s.duration || 0), 0);
  const systems = systemBreakdown();
  const title = '⚔️ My Hobby Progress';
  const date = formatDate(localDateStr(), { day: 'numeric', month: 'short', year: 'numeric' });

  const systemLines = systems.length > 1 || (systems.length === 1 && systems[0].label !== 'Unassigned')
    ? [
        ``,
        `🗺️ By game system:`,
        ...systems.map(s => `• ${s.label}: ${pct(s.done, s.total)}% — ${s.finished}/${s.models} finished · ${s.done}/${s.total} pts`),
      ]
    : [];

  return [
    title,
    '━'.repeat(title.length),
    `📅 ${date}`,
    ``,
    `📊 Progress: ${bar(stats.pct)}`,
    `   ${stats.donePts}/${stats.totalPts} hobby points`,
    ``,
    `⚔️ Table Ready: ${stats.tableReady}/${stats.total}`,
    `🎨 Painted:     ${stats.painted}/${stats.total}`,
    `🏆 Finished:    ${stats.finished}/${stats.total}`,
    ...(minutes ? [``, `⏱️ ${timeStr(minutes)} at the painting desk`] : []),
    ...systemLines,
  ].join('\n').trim();
}

export function shareProgress() {
  const text = buildProgressShareText();

  if (navigator.share) {
    navigator.share({ title: 'My Hobby Progress', text }).catch(() => {});
  } else if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => toast('Copied to clipboard!', 'success'))
      .catch(() => showShareFallback(text));
  } else {
    showShareFallback(text);
  }
}

function showShareFallback(text) {
  const content = document.createElement('div');
  content.innerHTML = `
    <p style="font-size:0.85em;color:var(--text-muted);margin-bottom:0.75em">
      Copy the text below and paste it into WhatsApp or any messenger:
    </p>
    <textarea class="form-input share-text-area" readonly rows="16"></textarea>
    <div class="modal-actions">
      <button class="btn btn-primary" id="shareCopyBtn">📋 Copy</button>
      <button class="btn" id="shareCloseBtn">Close</button>
    </div>
  `;
  const area = content.querySelector('.share-text-area');
  area.value = text;
  content.querySelector('#shareCopyBtn').addEventListener('click', () => {
    area.select();
    document.execCommand('copy');
    toast('Copied!', 'success');
  });
  content.querySelector('#shareCloseBtn').addEventListener('click', () => closeModal());
  showModal({ title: '📤 Share Progress', content, wide: true });
}
