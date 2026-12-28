import { readFile, writeFile, copyFile } from 'node:fs/promises';
import { randomBytes } from 'node:crypto';

const file = new URL('../.env.local', import.meta.url);
try {
  await readFile(file);
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
  await copyFile(new URL('../.env.example', import.meta.url), file);
}
let content = await readFile(file, 'utf8');
const secretLine = /^BETTER_AUTH_SECRET=.*$/m;
if (!/^BETTER_AUTH_SECRET=.+$/m.test(content)) {
  const line = `BETTER_AUTH_SECRET=${randomBytes(48).toString('base64url')}`;
  content = secretLine.test(content) ? content.replace(secretLine, line) : `${content.trimEnd()}\n\n${line}\n`;
}
if (!/^BETTER_AUTH_URL=.+$/m.test(content)) {
  const line = 'BETTER_AUTH_URL=http://127.0.0.1:4173';
  content = /^BETTER_AUTH_URL=.*$/m.test(content) ? content.replace(/^BETTER_AUTH_URL=.*$/m, line) : `${content.trimEnd()}\n${line}\n`;
}
content = content.replace(/^# Add these when you are ready for account sign-in and cloud sync\..*$/m, '# MongoDB-backed account authentication settings.');
await writeFile(file, content);
console.log('Local authentication settings prepared. Existing MongoDB settings were preserved; no credentials displayed.');
