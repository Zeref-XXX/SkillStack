import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import config from './api/config.js';

const root = fileURLToPath(new URL('.', import.meta.url));
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml' };
const server = createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  if (url.pathname.startsWith('/api/auth/')) {
    const { default: authHandler } = await import('./api/auth/[...all].js');
    await authHandler(request, response);
    return;
  }
  if (url.pathname === '/api/config' || url.pathname === '/api/progress') {
    response.status = (status) => { response.statusCode = status; return response; };
    response.json = (value) => { response.setHeader('Content-Type', 'application/json'); response.end(JSON.stringify(value)); };
    if (url.pathname === '/api/config') { config(request, response); return; }
    try {
      if (request.method === 'POST') {
        let body = '';
        for await (const chunk of request) {
          body += chunk;
          if (body.length > 250000) { response.status(413).json({ error: 'Request too large.' }); return; }
        }
        try { request.body = JSON.parse(body); }
        catch { response.status(400).json({ error: 'Invalid JSON.' }); return; }
      }
      const { default: progress } = await import('./api/progress.js');
      await progress(request, response);
    } catch (error) {
      console.error('Unable to serve progress request:', error.name);
      response.status(500).json({ error: 'Unable to serve progress request.' });
    }
    return;
  }
  const pathname = url.pathname === '/' ? '/index.html' : url.pathname;
  if (!/^\/(?:index\.html|styles\.css|extra\.css|src\/[a-z-]+\.js)$/.test(pathname)) {
    response.writeHead(404).end('Not found');
    return;
  }
  const file = resolve(root, `.${pathname}`);
  if (!file.startsWith(`${root.replace(/[\\/]$/, '')}${sep}`)) {
    response.writeHead(403).end('Forbidden');
    return;
  }
  try {
    const content = await readFile(file);
    response.writeHead(200, { 'Content-Type': `${types[extname(file)]}; charset=utf-8` }).end(content);
  } catch (error) {
    if (error.code === 'ENOENT') response.writeHead(404).end('Not found');
    else {
      console.error(error);
      response.writeHead(500).end('Unable to read file');
    }
  }
});
server.listen(process.env.PORT || 4173, '127.0.0.1', () => {
  console.log(`SkillStack running at http://127.0.0.1:${server.address().port}`);
});
