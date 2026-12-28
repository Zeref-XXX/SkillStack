import { fromNodeHeaders } from 'better-auth/node';
import { authConfigured, getAuth } from '../lib/auth.js';
import { getDatabase } from '../lib/database.js';

export default async function handler(request, response) {
  response.setHeader('Cache-Control', 'no-store');
  if (!authConfigured()) {
    return response.status(503).json({ error: 'Cloud storage is not configured.' });
  }
  if (!['GET', 'POST'].includes(request.method)) {
    response.setHeader('Allow', 'GET, POST');
    return response.status(405).json({ error: 'Method not allowed.' });
  }
  if (request.method === 'POST' && request.headers.origin !== new URL(process.env.BETTER_AUTH_URL).origin) {
    return response.status(403).json({ error: 'Invalid request origin.' });
  }
  if (!request.headers.cookie) return response.status(401).json({ error: 'Sign-in required.' });
  try {
    const auth = await getAuth();
    const session = await auth.api.getSession({ headers: fromNodeHeaders(request.headers) });
    if (!session?.user) return response.status(401).json({ error: 'Invalid or expired session.' });
    const userId = session.user.id;
    const { database } = await getDatabase();
    const progress = database.collection('progress');
    if (request.method === 'GET') {
      const rows = await progress.find({ userId }, { projection: { _id: 0, problemId: 1, solved: 1, updatedAt: 1 } }).toArray();
      const profile = await database.collection('profiles').findOne({ _id: userId }, { projection: { _id: 0, displayName: 1 } });
      return response.status(200).json({ rows, profile });
    }
    if (request.body?.profile !== undefined) {
      const displayName = request.body.profile?.displayName;
      if (typeof displayName !== 'string' || displayName.length > 60) {
        return response.status(400).json({ error: 'Invalid profile data.' });
      }
      await database.collection('profiles').updateOne(
        { _id: userId }, { $set: { displayName } }, { upsert: true }
      );
      return response.status(200).json({ ok: true });
    }
    const rows = request.body?.rows;
    if (!Array.isArray(rows) || rows.length < 1 || rows.length > 1000 ||
      rows.some((row) => typeof row?.problemId !== 'string' || row.problemId.length < 1 || row.problemId.length > 200 || typeof row.solved !== 'boolean')) {
      return response.status(400).json({ error: 'Invalid progress data.' });
    }
    await progress.bulkWrite(rows.map((row) => ({
      updateOne: {
        filter: { userId, problemId: row.problemId },
        update: { $set: { solved: row.solved, updatedAt: new Date() } },
        upsert: true
      }
    })));
    return response.status(200).json({ ok: true });
  } catch (error) {
    console.error('Cloud progress request failed:', error.name);
    return response.status(503).json({ error: 'Could not access cloud progress. Please retry.' });
  }
}
