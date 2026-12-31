import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createDatabase } from '../database/providers.js';

const db = createDatabase();
const providers = db.prepare('SELECT * FROM providers ORDER BY id');
const assets = new Map([
  ['/', ['../frontend/index.html', 'text/html']],
  ['/app.js', ['../dist/app.js', 'text/javascript']],
  ['/app.css', ['../dist/app.css', 'text/css']],
  ['/town.svg', ['../frontend/town.svg', 'image/svg+xml']]
]);

export const server = createServer(async (req, res) => {
  function json(status, body) {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(body));
  }
  try {
    const { pathname } = new URL(req.url, 'http://localhost');
    if (req.method !== 'GET') {
      res.setHeader('Allow', 'GET');
      return json(405, { error: 'Only GET is supported' });
    }
    if (pathname === '/api/providers') return json(200, providers.all());
    if (!assets.has(pathname)) return json(404, { error: 'Not found' });

    const [file, type] = assets.get(pathname);
    const content = await readFile(new URL(file, import.meta.url));
    res.writeHead(200, { 'Content-Type': type });
    res.end(content);
  } catch (error) {
    console.error(error);
    json(500, { error: 'Server error' });
  }
});

if (import.meta.main) {
  server.listen(Number(process.env.PORT || 3000), '127.0.0.1', () => {
    console.log('Open http://127.0.0.1:' + server.address().port);
  });
}
