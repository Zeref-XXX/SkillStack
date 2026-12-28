export function progressKey(track) {
  return track === 'dsa' ? 'dsa-compass-progress-v1' : `learning-compass-progress-v1:${track}`;
}

export function pendingKeyFor(track, userId) {
  return track === 'dsa'
    ? `dsa-compass-pending-v1:${userId}`
    : `learning-compass-pending-v1:${track}:${userId}`;
}

export function summarizeActivity(paths, saved, pending, remoteRows, activeTrack, activeSolved, localTimes) {
  const remote = new Map((remoteRows || []).map((row) => [row.problemId, row]));
  const sections = [];
  const recent = [];
  for (const track of Object.values(paths)) {
    const stored = new Set(Array.isArray(saved[track.id]) ? saved[track.id] : []);
    let completed = 0;
    for (const item of track.problems) {
      const row = remote.get(item.id);
      let done = row ? row.solved === true : stored.has(item.id);
      if (typeof pending[track.id]?.[item.id] === 'boolean') done = pending[track.id][item.id];
      if (track.id === activeTrack) done = activeSolved.has(item.id);
      if (!done) continue;
      completed++;
      const localTime = Date.parse(localTimes[item.id]);
      const remoteTime = row?.solved ? Date.parse(row.updatedAt) : NaN;
      const time = Math.max(Number.isFinite(localTime) ? localTime : 0, Number.isFinite(remoteTime) ? remoteTime : 0);
      if (time) recent.push({ id: item.id, title: item.title, path: track.name, time });
    }
    sections.push({ id: track.id, name: track.name, completed, total: track.problems.length });
  }
  recent.sort((a, b) => b.time - a.time);
  return { sections, recent: recent.slice(0, 5) };
}
