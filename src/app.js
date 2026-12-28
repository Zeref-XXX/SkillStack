import { paths, topicVideo, topicResources } from './paths.js';
import { progressKey, pendingKeyFor, summarizeActivity } from './activity.js';

const $ = (selector) => document.querySelector(selector);
const requestedPath = new URLSearchParams(location.search).get('track');
const isProfile = new URLSearchParams(location.search).get('view') === 'profile';
const hasPath = !isProfile && Object.hasOwn(paths, requestedPath);
const path = hasPath ? paths[requestedPath] : paths.dsa;
const { problems, stages } = path;
const storageKey = progressKey(path.id);
const validIds = new Set(problems.map((problem) => problem.id));
let solved = new Set();
let user = null;
let busy = false;
let syncFailed = false;
let guestToMerge = new Set();
let flushPromise = null;
let topicFilter = '';
let toastTimer;
let cloudConfigured = false;
let cloudProfile = null;
let cloudRows = null;
let profileNameEdited = false;

$('#home-screen').hidden = hasPath || isProfile;
$('#workspace').hidden = !hasPath;
$('#profile-screen').hidden = !isProfile;
$('#track-name').textContent = path.name;
$('#hero-eyebrow').textContent = `✦ YOUR ${path.name.toUpperCase()} JOURNEY STARTS HERE`;
document.title = isProfile ? 'Your dashboard — SkillStack' : hasPath ? `${path.name} — SkillStack` : 'SkillStack — Choose your path';
$('#resource-grid').innerHTML = path.resources.map(([title, description, source, url]) =>
  `<a href="${url}" target="_blank" rel="noopener noreferrer"><span class="resource-icon">✦</span><strong>${title}</strong><p>${description}</p><small>${source} ↗</small></a>`
).join('');

function notify(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 6000);
}

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    console.error(error);
    notify('Could not read browser storage. Your saved progress may be unavailable.');
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error(error);
    notify('Could not save to browser storage. Check your browser storage settings.');
    return false;
  }
}

function applyTheme(theme) {
  const dark = theme === 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  for (const button of document.querySelectorAll('[data-theme-toggle]')) {
    button.setAttribute('aria-pressed', String(dark));
    button.innerHTML = dark ? '☀ <span>Light mode</span>' : '☾ <span>Dark mode</span>';
  }
}

applyTheme(readStorage('dsa-compass-theme', 'light'));
for (const button of document.querySelectorAll('[data-theme-toggle]')) button.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(theme);
  writeStorage('dsa-compass-theme', theme);
});

function saveLocal() {
  return writeStorage(user ? `${storageKey}:${user.id}` : storageKey, [...solved]);
}

function loadSaved(key) {
  const saved = readStorage(key, []);
  if (Array.isArray(saved)) return new Set(saved.filter((id) => validIds.has(id)));
  notify('Saved progress has an unexpected format.');
  return new Set();
}

solved = loadSaved(storageKey);

function enterAccount(account) {
  const guest = loadSaved(storageKey);
  guestToMerge = guest;
  user = account;
  const accountSaved = loadSaved(`${storageKey}:${user.id}`);
  solved = new Set([...accountSaved, ...guest]);
}

function totals(items) {
  return { done: items.filter((problem) => solved.has(problem.id)).length, total: items.length };
}

function renderStats() {
  const { done, total } = totals(problems);
  const topics = stages.flatMap((stage) => stage.topics);
  const covered = topics.filter((topic) => problems.some((p) => p.topic === topic && solved.has(p.id))).length;
  const percent = total ? Math.round(done / total * 100) : 0;
  $('#solved-stat').innerHTML = `${done} <small>/ ${total}</small>`;
  $('#topics-stat').innerHTML = `${covered} <small>/ ${topics.length}</small>`;
  $('#percentage-stat').innerHTML = `${percent}<small>%</small>`;
  $('#overall-bar').style.width = `${percent}%`;
  $('#sync-label').textContent = busy ? 'Syncing your progress…' : user ? (syncFailed ? 'Sync pending — reload to retry' : `Synced as ${user.email}`) : 'Saved on this browser';
  $('#account-button').textContent = user ? 'Sign out ↗' : cloudConfigured ? 'Sign in ↗' : 'Cloud sync not configured';
  $('#profile-status').textContent = user ? `Signed in as ${user.email}` : 'Local profile on this browser. Sign in to sync when configured.';
}

function renderStages() {
  $('#stages').innerHTML = stages.map((stage, index) => {
    const stageProblems = problems.filter((p) => stage.topics.includes(p.topic));
    const { done, total } = totals(stageProblems);
    const percent = total ? Math.round(done / total * 100) : 0;
    return `<article class="stage-card ${stage.color}">
      <div class="stage-head"><span class="stage-icon">${stage.icon}</span><span class="stage-number">0${index + 1} / 03</span></div>
      <div class="stage-subtitle">${stage.subtitle.toUpperCase()}</div><h3>${stage.name}</h3><p>${stage.description}</p>
      <div class="stage-progress"><span>YOUR PROGRESS</span><strong>${done} / ${total}</strong></div><div class="track"><i style="width:${percent}%"></i></div>
      <div class="topic-pills">${stage.topics.map((topic) => `<button type="button" class="topic-pill${topicFilter === topic ? ' selected' : ''}" data-topic="${topic}">${topic}</button>`).join('')}</div>
    </article>`;
  }).join('');
}

function renderProblems() {
  const search = $('#search').value.trim().toLowerCase();
  const difficulty = $('#difficulty').value;
  const status = $('#status').value;
  const filtered = problems.filter((p) =>
    (!topicFilter || p.topic === topicFilter) &&
    (!search || `${p.title} ${p.topic}`.toLowerCase().includes(search)) &&
    (difficulty === 'all' || p.difficulty === difficulty) &&
    (status === 'all' || (status === 'solved') === solved.has(p.id))
  );
  $('#problem-count').textContent = `${filtered.length} ${path.id === 'dsa' ? 'PROBLEMS' : 'ACTIVITIES'}`;
  const notice = $('#topic-filter');
  notice.hidden = !topicFilter;
  notice.innerHTML = topicFilter ? `Showing <strong>${topicFilter}</strong> <button type="button" id="clear-topic">Clear filter ×</button>` : '';
  if (!filtered.length) {
    $('#problem-list').innerHTML = '<div class="empty-state">No items found. Try adjusting your filters.</div>';
    return;
  }
  const grouped = Map.groupBy(filtered, (p) => p.topic);
  $('#problem-list').innerHTML = [...grouped].map(([topic, items]) => {
    const allForTopic = problems.filter((p) => p.topic === topic);
    const { done, total } = totals(allForTopic);
    return `<details class="topic-group" open><summary><span class="topic-name"><span class="topic-bullet">✦</span><span>${topic}<small>${done} of ${total} completed</small></span></span><span class="topic-summary-right"><span>${Math.round(done / total * 100)}%</span><span class="chevron">⌄</span></span></summary>
      <div class="video-links"><span>LEARN:</span>${path.educators.map((educator) => `<a href="${topicVideo(path, topic, educator)}" target="_blank" rel="noopener noreferrer" aria-label="Search ${educator} videos for ${topic}">${educator} ↗</a>`).join('')}</div>
      ${topicResources(path, topic).length ? `<div class="video-links"><span>MORE:</span>${topicResources(path, topic).map((resource) => `<a href="${resource.url}" target="_blank" rel="noopener noreferrer">${resource.name} ↗</a>`).join('')}</div>` : ''}
      <div class="problem-rows">${items.map((p) => {
        const source = p.source || (p.platform === 'gfg' ? 'GFG' : 'LeetCode');
        return `<div class="problem-row"><label class="problem-name"><input type="checkbox" data-id="${p.id}" ${solved.has(p.id) ? 'checked' : ''} ${busy ? 'disabled' : ''}><span>${p.title}</span></label><span class="difficulty ${p.difficulty.toLowerCase()}">${p.difficulty}</span><a class="platform-link platform-tag ${p.platform}" href="${p.url}" target="_blank" rel="noopener noreferrer" aria-label="Open ${p.title} resource on ${source}">${source} <span>↗</span></a></div>`;
      }).join('')}</div>
    </details>`;
  }).join('');
}

function render() {
  renderStats();
  renderStages();
  renderProblems();
  if (isProfile) renderProfileActivity();
}

function pendingKey() {
  return pendingKeyFor(path.id, user.id);
}

function activityKey() {
  return user ? `learning-compass-activity-v1:${user.id}` : 'learning-compass-activity-v1:guest';
}

function activityTimes(key = activityKey()) {
  const value = readStorage(key, {});
  return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
}

function recordActivity(id, isCompleted) {
  const times = activityTimes();
  if (isCompleted) times[id] = new Date().toISOString();
  else delete times[id];
  writeStorage(activityKey(), times);
}

function renderProfileActivity() {
  const saved = {};
  const pending = {};
  for (const track of Object.values(paths)) {
    const key = progressKey(track.id);
    saved[track.id] = readStorage(user ? `${key}:${user.id}` : key, []);
    pending[track.id] = user ? readStorage(pendingKeyFor(track.id, user.id), {}) : {};
  }
  const summary = summarizeActivity(paths, saved, pending, user ? cloudRows : null, path.id, solved, activityTimes());
  const pendingAnywhere = Object.values(pending).some((changes) => changes && typeof changes === 'object' && Object.keys(changes).length);
  $('#profile-activity-status').textContent = user
    ? (busy ? 'Syncing your account…' : syncFailed || pendingAnywhere ? 'Sync pending · showing cached activity' : 'Account synced')
    : 'Saved on this browser';
  const completed = summary.sections.reduce((sum, section) => sum + section.completed, 0);
  const total = summary.sections.reduce((sum, section) => sum + section.total, 0);
  const covered = summary.sections.reduce((sum, section) => sum + section.topicsCovered, 0);
  const topics = summary.sections.reduce((sum, section) => sum + section.topicsTotal, 0);
  $('#profile-total-completed').textContent = completed;
  $('#profile-total-caption').textContent = `of ${total} total items`;
  $('#profile-topics').textContent = covered;
  $('#profile-topics-caption').textContent = `of ${topics} topics`;
  $('#profile-active-paths').textContent = `${summary.sections.filter((section) => section.completed > 0).length} / ${summary.sections.length}`;
  const overallPercentage = total ? Math.round(completed / total * 100) : 0;
  $('#profile-overall').textContent = `${overallPercentage}%`;
  $('#profile-ring-completed').textContent = completed;
  $('#profile-ring-total').textContent = `/ ${total} completed`;
  $('#profile-ring').style.setProperty('--completion', `${overallPercentage}%`);
  const displayName = user ? (cloudProfile?.displayName || user.name || 'Your profile') : (readStorage('learning-compass-profile-name', '') || 'Your profile');
  $('#profile-display-name').textContent = displayName;
  $('#profile-avatar').textContent = displayName === 'Your profile' ? '✦' : [...displayName][0].toLocaleUpperCase();
  const container = $('#profile-paths');
  container.replaceChildren();
  for (const section of summary.sections) {
    const card = document.createElement('a');
    card.className = 'profile-path';
    card.href = `/?track=${encodeURIComponent(section.id)}`;
    const heading = document.createElement('div');
    heading.className = 'profile-path-heading';
    const title = document.createElement('strong');
    title.textContent = section.name;
    const percent = document.createElement('span');
    const percentage = section.total ? Math.round(section.completed / section.total * 100) : 0;
    percent.textContent = `${percentage}%`;
    heading.append(title, percent);
    const counts = document.createElement('div');
    counts.className = 'profile-path-counts';
    counts.textContent = `${section.completed} / ${section.total} completed · ${section.topicsCovered} / ${section.topicsTotal} topics started`;
    const bar = document.createElement('div');
    bar.className = 'profile-progress-track';
    const fill = document.createElement('span');
    fill.style.width = `${percentage}%`;
    bar.append(fill);
    card.append(heading, counts, bar);
    container.append(card);
  }
  const difficulties = $('#profile-difficulties');
  difficulties.replaceChildren();
  for (const [name, counts] of Object.entries(summary.difficulties)) {
    const row = document.createElement('div');
    row.className = 'profile-difficulty-row';
    const label = document.createElement('span');
    label.className = `difficulty ${name.toLowerCase()}`;
    label.textContent = name;
    const count = document.createElement('strong');
    count.textContent = `${counts.completed} / ${counts.total}`;
    const header = document.createElement('div');
    header.className = 'profile-difficulty-heading';
    header.append(label, count);
    const bar = document.createElement('div');
    bar.className = `profile-difficulty-bar ${name.toLowerCase()}`;
    const fill = document.createElement('span');
    fill.style.width = `${counts.total ? Math.round(counts.completed / counts.total * 100) : 0}%`;
    bar.append(fill);
    row.append(header, bar);
    difficulties.append(row);
  }
  const list = $('#profile-recent');
  list.replaceChildren();
  if (!summary.recent.length) {
    const empty = document.createElement('li');
    empty.textContent = 'No recent activity with a recorded time yet.';
    list.append(empty);
  }
  for (const entry of summary.recent) {
    const item = document.createElement('li');
    item.textContent = entry.title;
    const detail = document.createElement('small');
    detail.textContent = `${entry.path} · ${new Date(entry.time).toLocaleDateString()}`;
    item.append(detail);
    list.append(item);
  }
}

function pendingChanges() {
  const value = readStorage(pendingKey(), {});
  return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
}

async function flushPending() {
  if (!cloudConfigured || !user) return;
  if (flushPromise) return flushPromise;
  const key = pendingKey();
  flushPromise = (async () => {
    while (true) {
      const pending = readStorage(key, {});
      const rows = Object.entries(pending).filter(([id, value]) => validIds.has(id) && typeof value === 'boolean')
        .map(([id, value]) => ({ problemId: id, solved: value }));
      if (!rows.length) return;
      await cloudRequest('POST', { rows });
      const current = readStorage(key, {});
      for (const row of rows) if (current[row.problemId] === row.solved) delete current[row.problemId];
      if (!writeStorage(key, current)) throw new Error('Could not save sync queue');
    }
  })();
  try { await flushPromise; } finally { flushPromise = null; }
}

async function cloudRequest(method, body) {
  if (!user) throw new Error('Sign-in required');
  const response = await fetch('/api/progress', {
    method,
    credentials: 'same-origin',
    headers: body ? { 'Content-Type': 'application/json' } : {},
    ...(body ? { body: JSON.stringify(body) } : {})
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || 'Cloud request failed');
  return result;
}

async function synchronize() {
  if (!user || busy) return;
  busy = true;
  render();
  try {
    await flushPending();
    const { rows, profile } = await cloudRequest('GET');
    cloudProfile = profile;
    cloudRows = rows;
    const remote = new Map(rows.filter((row) => validIds.has(row.problemId)).map((row) => [row.problemId, row.solved]));
    const pending = pendingChanges();
    for (const id of solved) if (!remote.has(id)) pending[id] = true;
    for (const id of guestToMerge) pending[id] = true;
    solved = new Set([...remote].filter(([, value]) => value).map(([id]) => id));
    for (const [id, value] of Object.entries(pending)) {
      if (value) solved.add(id); else solved.delete(id);
    }
    if (!writeStorage(pendingKey(), pending) || !saveLocal()) throw new Error('Unable to persist local progress');
    await flushPending();
    if (guestToMerge.size) {
      const guestTimes = activityTimes('learning-compass-activity-v1:guest');
      const accountTimes = activityTimes();
      for (const id of guestToMerge) {
        if (guestTimes[id] && (!accountTimes[id] || guestTimes[id] > accountTimes[id])) accountTimes[id] = guestTimes[id];
      }
      if (!writeStorage(activityKey(), accountTimes)) throw new Error('Unable to save activity');
      const remainingGuest = loadSaved(storageKey);
      for (const id of guestToMerge) remainingGuest.delete(id);
      if (!writeStorage(storageKey, [...remainingGuest])) throw new Error('Unable to finish local progress migration');
      guestToMerge = new Set();
    }
    syncFailed = false;
  } catch (error) {
    console.error(error);
    syncFailed = true;
    notify('Sync failed. Progress remains on this browser; reload to retry.');
  } finally {
    busy = false;
    render();
    if (isProfile && !profileNameEdited) {
      $('#profile-name').value = user ? (cloudProfile?.displayName ?? user.name ?? '') : readStorage('learning-compass-profile-name', '');
    }
  }
}

async function initializeAuth() {
  try {
    const response = await fetch('/api/config', { cache: 'no-store' });
    if (!response.ok) throw new Error(`Configuration request failed: ${response.status}`);
    const config = await response.json();
    if (!config.authConfigured) return;
    cloudConfigured = true;
    const session = await authRequest('get-session');
    if (session?.user) {
      enterAccount(session.user);
      if (isProfile && !profileNameEdited) $('#profile-name').value = user.name || '';
    }
    render();
    if (user) await synchronize();
  } catch (error) {
    console.error(error);
    notify('Cloud sign-in is unavailable. Local progress still works.');
    render();
  }
}

async function authRequest(endpoint, body) {
  const response = await fetch(`/api/auth/${endpoint}`, {
    method: body ? 'POST' : 'GET',
    credentials: 'same-origin',
    cache: 'no-store',
    ...(body ? { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {})
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || 'Account request failed');
  return result;
}

$('#stages').addEventListener('click', (event) => {
  const button = event.target.closest('[data-topic]');
  if (!button) return;
  topicFilter = button.dataset.topic;
  render();
  location.hash = 'practice';
});
$('#topic-filter').addEventListener('click', (event) => {
  if (event.target.id === 'clear-topic') { topicFilter = ''; render(); }
});
for (const selector of ['#search', '#difficulty', '#status']) $(selector).addEventListener('input', renderProblems);
$('#problem-list').addEventListener('change', async (event) => {
  const input = event.target;
  if (!input.matches('input[data-id]') || !validIds.has(input.dataset.id)) return;
  const id = input.dataset.id;
  if (input.checked) solved.add(id); else solved.delete(id);
  saveLocal();
  recordActivity(id, input.checked);
  if (user) {
    const pending = pendingChanges();
    pending[id] = input.checked;
    writeStorage(pendingKey(), pending);
    try { await flushPending(); syncFailed = false; }
    catch (error) { console.error(error); syncFailed = true; notify('Sync failed. Progress remains on this browser; reload to retry.'); }
  }
  render();
});

$('#account-button').addEventListener('click', async () => {
  if (!cloudConfigured) {
    notify('Local mode is active. Configure MongoDB and authentication settings to enable accounts.');
  } else if (user) {
    if (busy) { notify('Please wait for progress to finish syncing.'); return; }
    try { await flushPending(); }
    catch (error) { console.error(error); notify('Cannot sign out until pending progress is synced. Check your connection and retry.'); return; }
    try {
      await authRequest('sign-out', {});
      user = null;
      cloudProfile = null;
      cloudRows = null;
      syncFailed = false;
      guestToMerge = new Set();
      solved = loadSaved(storageKey);
      profileNameEdited = false;
      $('#profile-name').value = readStorage('learning-compass-profile-name', '');
      render();
      notify('Signed out. The local guest profile is now active.');
    } catch (error) { console.error(error); notify(`Could not sign out: ${error.message}`); }
  } else {
    $('#auth-message').textContent = '';
    $('#auth-dialog').showModal();
  }
});
$('#close-dialog').addEventListener('click', () => $('#auth-dialog').close());
$('#profile-name').addEventListener('input', () => { profileNameEdited = true; });
$('#profile-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  if (user && (busy || syncFailed)) {
    $('#profile-message').textContent = 'Profile sync is unavailable. Reload and retry before saving.';
    return;
  }
  const name = $('#profile-name').value.trim();
  const submit = $('#profile-form button[type="submit"]');
  submit.disabled = true;
  try {
    if (user) {
      await cloudRequest('POST', { profile: { displayName: name } });
      cloudProfile = { displayName: name };
    } else if (!writeStorage('learning-compass-profile-name', name)) {
      throw new Error('Could not save your profile');
    }
    profileNameEdited = false;
    $('#profile-message').textContent = 'Profile saved.';
    renderProfileActivity();
  } catch (error) {
    console.error(error);
    $('#profile-message').textContent = `Could not save profile: ${error.message}`;
  } finally { submit.disabled = false; }
});
$('#auth-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  const submit = $('#auth-form button[type="submit"]');
  submit.disabled = true;
  $('#auth-message').textContent = 'Connecting…';
  try {
    const signUp = $('#auth-mode').value === 'sign-up';
    const result = await authRequest(signUp ? 'sign-up/email' : 'sign-in/email', {
      email: $('#email').value.trim(),
      password: $('#password').value,
      ...(signUp ? { name: $('#signup-name').value.trim() || 'Learner' } : {})
    });
    if (!result.user) throw new Error('No account returned. Please sign in again.');
    enterAccount(result.user);
    if (isProfile && !profileNameEdited) $('#profile-name').value = user.name || '';
    $('#password').value = '';
    $('#auth-dialog').close();
    await synchronize();
    notify(syncFailed ? 'Signed in, but progress sync needs a retry.' : 'Signed in. Your account is ready.');
  } catch (error) {
    console.error(error);
    $('#auth-message').textContent = `Could not sign in: ${error.message}`;
  } finally { submit.disabled = false; }
});
$('#auth-mode').addEventListener('change', () => {
  const signUp = $('#auth-mode').value === 'sign-up';
  $('#signup-name-field').hidden = !signUp;
  $('#password').autocomplete = signUp ? 'new-password' : 'current-password';
  $('#auth-submit').textContent = signUp ? 'Create account' : 'Sign in';
  $('#auth-message').textContent = '';
});

$('#export-progress').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify({ version: 1, track: path.id, solved: [...solved] }, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${path.id}-compass-progress.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
$('#import-progress').addEventListener('click', () => $('#backup-file').click());
$('#backup-file').addEventListener('change', async (event) => {
  const file = event.target.files[0];
  if (!file) return;
  try {
    if (busy) throw new Error('Wait for sync to finish before importing');
    const backup = JSON.parse(await file.text());
    if (backup.version !== 1 || !Array.isArray(backup.solved) || !backup.solved.every((id) => typeof id === 'string')) {
      throw new Error('Invalid backup format');
    }
    if ((backup.track || 'dsa') !== path.id) throw new Error('This backup belongs to a different learning path');
    const unknown = backup.solved.filter((id) => !validIds.has(id));
    if (unknown.length) throw new Error(`${unknown.length} unknown problem IDs; no progress was changed`);
    const previous = solved;
    solved = new Set(backup.solved);
    if (!saveLocal()) throw new Error('Could not save imported progress');
    if (user) {
      const pending = pendingChanges();
      for (const id of validIds) if (previous.has(id) !== solved.has(id)) pending[id] = solved.has(id);
      if (!writeStorage(pendingKey(), pending)) throw new Error('Could not queue sync');
      try { await flushPending(); syncFailed = false; }
      catch (error) { console.error(error); syncFailed = true; notify('Imported locally, but sync failed. Reload to retry.'); render(); return; }
    }
    render();
    notify('Backup imported successfully.');
  } catch (error) {
    console.error(error);
    notify(`Import failed: ${error.message}`);
  } finally { event.target.value = ''; }
});

if (isProfile) $('#profile-name').value = readStorage('learning-compass-profile-name', '');
render();
initializeAuth();
