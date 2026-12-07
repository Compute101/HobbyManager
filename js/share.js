// share.js — shareable link for overall progress
//
// The app has no server: everything lives in localStorage (and optionally the
// owner's own Google Drive). So a share link carries its own data — a small
// snapshot of the Overall Progress figures, encoded into the URL hash. Opening
// the link shows that snapshot read-only over the top of the app; it never
// reads or writes the visitor's own collection.
//
// The hash never leaves the browser (it isn't sent to the web server), and the
// snapshot holds only totals — no model names, photos, notes or prices.

import { appData, globalStats, getActiveModels, modelPoints, modelThresholdBreakdown, resolveGameSystemId, GAME_SYSTEMS } from './data.js';
import { progressBar, toast, showModal, closeModal, formatDate, localDateStr } from './ui.js';

const HASH_KEY = 'progress';
const SNAPSHOT_VERSION = 1;
const MAX_SYSTEMS = 12;

// --- Snapshot ---

// Short keys keep the link short enough to paste into any messenger.
//   v  version         d  date taken (YYYY-MM-DD)
//   p  [donePts, totalPts]
//   m  [models, tableReady, painted, finished]
//   h  total minutes logged across sessions
//   s  per game system: [label, donePts, totalPts, models, finished]
export function buildProgressSnapshot() {
  const stats = globalStats();
  const minutes = (appData.sessions || []).reduce((a, s) => a + (s.duration || 0), 0);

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

  const systems = Object.entries(bySystem)
    .filter(([, r]) => r.total > 0)
    .sort((a, b) => b[1].total - a[1].total)
    .slice(0, MAX_SYSTEMS)
    .map(([id, r]) => [GAME_SYSTEMS[id]?.shortLabel || 'Unassigned', r.done, r.total, r.models, r.finished]);

  return {
    v: SNAPSHOT_VERSION,
    d: localDateStr(),
    p: [stats.donePts, stats.totalPts],
    m: [stats.total, stats.tableReady, stats.painted, stats.finished],
    h: minutes,
    s: systems,
  };
}

function encodeSnapshot(snapshot) {
  const bytes = new TextEncoder().encode(JSON.stringify(snapshot));
  let bin = '';
  bytes.forEach(b => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

// Anyone can hand-craft a link, so everything decoded here is untrusted:
// numbers are coerced and clamped, strings are length-capped (and escaped
// again at render time). Returns null for anything that doesn't parse.
function decodeSnapshot(encoded) {
  try {
    const b64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
    const bin = atob(b64 + '='.repeat((4 - b64.length % 4) % 4));
    const raw = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0))));
    if (!raw || typeof raw !== 'object' || raw.v !== SNAPSHOT_VERSION) return null;

    const num = x => {
      const n = Math.floor(Number(x));
      return Number.isFinite(n) && n > 0 ? Math.min(n, 1e9) : 0;
    };
    const arr = (x, len) => Array.from({ length: len }, (_, i) => num(Array.isArray(x) ? x[i] : 0));
    const date = typeof raw.d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(raw.d) ? raw.d : null;

    const [donePts, totalPts] = arr(raw.p, 2);
    const [models, tableReady, painted, finished] = arr(raw.m, 4);
    const systems = (Array.isArray(raw.s) ? raw.s : []).slice(0, MAX_SYSTEMS)
      .filter(Array.isArray)
      .map(r => ({
        label: String(r[0] ?? '').slice(0, 40) || 'Unassigned',
        donePts: num(r[1]),
        totalPts: num(r[2]),
        models: num(r[3]),
        finished: num(r[4]),
      }));

    return { date, donePts: Math.min(donePts, totalPts), totalPts, models, tableReady, painted, finished, minutes: num(raw.h), systems };
  } catch {
    return null;
  }
}

function pct(done, total) {
  return total ? Math.min(100, Math.round(done / total * 100)) : 0;
}

// --- Creating a link ---

export function progressShareUrl() {
  const base = location.href.split('#')[0];
  return `${base}#${HASH_KEY}=${encodeSnapshot(buildProgressSnapshot())}`;
}

export function shareProgressLink() {
  const url = progressShareUrl();
  const stats = globalStats();
  const text = `⚔️ My hobby progress: ${stats.pct}% done — ${stats.finished} of ${stats.total} models finished.`;

  if (location.protocol === 'file:') {
    // A file:// link only opens on this machine — still hand it over, but say so.
    toast('Heads up: this page is opened from a local file, so the link only works on this device.', 'warning', 5000);
  }

  if (navigator.share) {
    navigator.share({ title: 'My Hobby Progress', text, url }).catch(() => {});
  } else if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(url)
      .then(() => toast('Progress link copied to clipboard!', 'success'))
      .catch(() => showLinkFallback(url));
  } else {
    showLinkFallback(url);
  }
}

function showLinkFallback(url) {
  const content = document.createElement('div');
  content.innerHTML = `
    <p style="font-size:0.85em;color:var(--text-muted);margin-bottom:0.75em">
      Copy this link and send it to anyone — it opens a read-only snapshot of your overall progress as it stands today:
    </p>
    <textarea class="form-input share-text-area" readonly rows="4" style="white-space:pre-wrap;word-break:break-all"></textarea>
    <div class="modal-actions">
      <button class="btn btn-primary" id="shareLinkCopyBtn">📋 Copy</button>
      <button class="btn" id="shareLinkCloseBtn">Close</button>
    </div>
  `;
  const area = content.querySelector('.share-text-area');
  area.value = url;
  content.querySelector('#shareLinkCopyBtn').addEventListener('click', () => {
    area.select();
    document.execCommand('copy');
    toast('Copied!', 'success');
  });
  content.querySelector('#shareLinkCloseBtn').addEventListener('click', () => closeModal());
  showModal({ title: '🔗 Share Progress Link', content, wide: true });
}

// --- Viewing a link ---

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function readSnapshotFromHash() {
  const prefix = `#${HASH_KEY}=`;
  if (!location.hash.startsWith(prefix)) return undefined;
  return decodeSnapshot(location.hash.slice(prefix.length));
}

function timeStr(minutes) {
  const h = Math.floor(minutes / 60), m = minutes % 60;
  return h ? `${h}h ${m}m` : `${m}m`;
}

function renderSharedProgress(snap) {
  if (!snap) {
    return `
      <div class="dash-card">
        <h3>Shared Progress</h3>
        <p class="empty-text">This progress link is incomplete or damaged — ask for it to be sent again.</p>
      </div>`;
  }
  const overall = pct(snap.donePts, snap.totalPts);
  return `
    <div class="dash-card dash-summary">
      <h3>Overall Progress</h3>
      ${snap.date ? `<p class="shared-progress-date">Snapshot taken ${esc(formatDate(snap.date, { day: 'numeric', month: 'long', year: 'numeric' }))}</p>` : ''}
      ${progressBar(overall)}
      <div class="dash-pct">${overall}%</div>
      <div class="dash-pts">${snap.donePts} / ${snap.totalPts} hobby points</div>
      <div class="thresh-row">
        <div class="thresh-stat"><span class="thresh-icon">⚔️</span><span class="thresh-val">${snap.tableReady}</span><span class="thresh-lbl">Table Ready</span></div>
        <div class="thresh-stat"><span class="thresh-icon">🎨</span><span class="thresh-val">${snap.painted}</span><span class="thresh-lbl">Painted</span></div>
        <div class="thresh-stat"><span class="thresh-icon">🏆</span><span class="thresh-val">${snap.finished}</span><span class="thresh-lbl">Finished</span></div>
      </div>
      <div class="thresh-total">of ${snap.models} total models${snap.minutes ? ` · ⏱️ ${timeStr(snap.minutes)} at the painting desk` : ''}</div>
    </div>
    ${snap.systems.length ? `
      <div class="dash-card">
        <h3>By Game System</h3>
        <div class="shared-progress-systems">
          ${snap.systems.map(s => {
            const p = pct(s.donePts, s.totalPts);
            return `
              <div class="shared-progress-system">
                <div class="shared-progress-system-head">
                  <span class="shared-progress-system-name">${esc(s.label)}</span>
                  <span class="shared-progress-system-pct">${p}%</span>
                </div>
                ${progressBar(p)}
                <div class="shared-progress-system-meta">${s.finished} of ${s.models} model${s.models !== 1 ? 's' : ''} finished · ${s.donePts} / ${s.totalPts} pts</div>
              </div>`;
          }).join('')}
        </div>
      </div>` : ''}`;
}

function closeSharedView() {
  document.getElementById('sharedProgressView')?.remove();
  document.body.classList.remove('shared-progress-open');
  history.replaceState(null, '', location.href.split('#')[0]);
}

// Shows the shared snapshot if the URL carries one. Safe to call at any time;
// does nothing for an ordinary URL.
export function showSharedProgressIfLinked() {
  const snap = readSnapshotFromHash();
  if (snap === undefined) return;

  document.getElementById('sharedProgressView')?.remove();
  const view = document.createElement('div');
  view.id = 'sharedProgressView';
  view.className = 'shared-progress-view';
  view.setAttribute('role', 'dialog');
  view.setAttribute('aria-label', 'Shared hobby progress');
  view.innerHTML = `
    <div class="shared-progress-inner">
      <div class="shared-progress-header">
        <h2>📜 Shared Hobby Progress</h2>
        <p>A read-only snapshot someone sent you from their Hobby Manager.</p>
      </div>
      ${renderSharedProgress(snap)}
      <div class="shared-progress-actions">
        <button class="btn btn-primary" id="sharedProgressCloseBtn">Open my own Hobby Manager</button>
      </div>
    </div>`;
  document.body.appendChild(view);
  document.body.classList.add('shared-progress-open');
  view.querySelector('#sharedProgressCloseBtn').addEventListener('click', closeSharedView);
}

// A link pasted into a tab that already has the app open only changes the
// hash, which doesn't reload the page — so listen for that too.
export function initSharedProgressLinks() {
  showSharedProgressIfLinked();
  window.addEventListener('hashchange', showSharedProgressIfLinked);
}
