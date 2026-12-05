// Serves the Virtual Lab from this folder on your own computer. Run `node start.mjs` here, then open the address it
// prints. The page cannot run from a double-clicked index.html: browsers will not start its simulator from a file.
// Needs Node 18 or later and nothing else. Options: --port <number> (default 8080), --host <address> (default 127.0.0.1).
import { createServer } from 'node:http';
import { promises as fs } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// The path the site was built to live under (scripts/publish.ts writes it here). Every page and file is below it.
const BASE = '/virtual-lab/';
const ROOT = resolve(fileURLToPath(new URL('.', import.meta.url)));

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.wasm': 'application/wasm',
};

function option(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  return i > 1 && i + 1 < process.argv.length ? process.argv[i + 1] : fallback;
}
const host = option('host', '127.0.0.1');
const port = Number(option('port', '8080'));
if (!Number.isInteger(port) || port < 0 || port > 65535) {
  console.error('--port needs a whole number from 0 to 65535.');
  process.exit(1);
}

/** The file in this folder for a request path under BASE, or null for anything else (a `..` out of the folder too). */
function fileFor(urlPath) {
  let path;
  try {
    path = decodeURIComponent(urlPath);
  } catch {
    return null;
  }
  if (!path.startsWith(BASE) || path.includes('\0')) return null;
  const file = resolve(ROOT, `./${path.slice(BASE.length)}`);
  return file === ROOT || file.startsWith(join(ROOT, '/')) ? file : null;
}

async function read(file) {
  try {
    if ((await fs.stat(file)).isDirectory()) file = join(file, 'index.html');
    return { file, body: await fs.readFile(file) };
  } catch {
    return null;
  }
}

const server = createServer(async (req, res) => {
  const path = (req.url ?? '/').split('?')[0];
  if (BASE !== '/' && (path === '/' || path === BASE.slice(0, -1))) {
    res.writeHead(302, { Location: BASE });
    res.end();
    return;
  }
  const file = fileFor(path);
  const found = file ? await read(file) : null;
  if (!found) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found\n');
    return;
  }
  const type = TYPES[extname(found.file).toLowerCase()] ?? 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': type, 'Content-Length': found.body.length });
  res.end(found.body);
});

server.on('error', (err) => {
  console.error(`Could not start the server: ${err.message}`);
  process.exit(1);
});
server.listen(port, host, () => {
  console.log(`Open http://localhost:${server.address().port}${BASE} in Chrome, Edge, Firefox or Safari.`);
});
