import { toNodeHandler } from 'better-auth/node';
import { authConfigured, getAuth } from '../../lib/auth.js';

export const config = { api: { bodyParser: false } };

export default async function handler(request, response) {
  response.setHeader('Cache-Control', 'no-store');
  if (!authConfigured()) {
    response.writeHead(503, { 'Content-Type': 'application/json' }).end(JSON.stringify({ message: 'MongoDB authentication is not configured.' }));
    return;
  }
  if (request.method === 'GET' && request.url.split('?')[0] === '/api/auth/get-session' && !request.headers.cookie) {
    response.writeHead(200, { 'Content-Type': 'application/json' }).end('null');
    return;
  }
  if (!process.env.VERCEL) request.headers['x-compass-client-ip'] = request.socket?.remoteAddress || '127.0.0.1';
  try {
    const auth = await getAuth();
    await toNodeHandler(auth)(request, response);
  } catch (error) {
    console.error('Authentication request failed:', error.name);
    if (!response.headersSent) response.writeHead(503, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify({ message: 'Account service is unavailable. Check MongoDB network and DNS settings, then retry.' }));
  }
}
