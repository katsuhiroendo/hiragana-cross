export function topScores(saved, candidate) {
  const best = new Map();
  const entries = Array.isArray(saved) ? saved : [];
  for (const row of candidate ? [...entries, candidate] : entries) {
    if (typeof row?.uid !== 'string' || !row.uid || typeof row.name !== 'string'
        || !Number.isSafeInteger(row.score)) continue;
    const existing = best.get(row.uid);
    if (!existing || row.score > existing.score) {
      best.set(row.uid, { uid: row.uid, name: row.name.trim().slice(0, 80) || 'Player', score: row.score });
    }
  }
  return [...best.values()].sort((a, b) => b.score - a.score).slice(0, 3);
}
