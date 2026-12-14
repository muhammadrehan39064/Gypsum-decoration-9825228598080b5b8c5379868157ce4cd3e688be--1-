import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { createBrotliCompress, createGzip } from 'node:zlib';
import { pipeline } from 'node:stream';
import { extname, join, resolve, sep } from 'node:path';

const root = resolve(process.argv[2] || 'out');
const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || '0.0.0.0';

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
};

const compressible = new Set(['.css', '.html', '.js', '.json', '.mjs', '.svg', '.txt', '.xml']);

const securityHeaders = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy': "frame-ancestors 'self'",
};

if (!existsSync(root) || !statSync(root).isDirectory()) {
  console.error(`Static directory not found: ${root}`);
  console.error('Run "npm run build:static" first.');
  process.exit(1);
}

function safeResolve(requestPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(requestPath.split('?')[0].split('#')[0]);
  } catch {
    return null;
  }
  if (decoded.includes('\0')) return null;
  const target = resolve(root, `.${decoded.startsWith('/') ? decoded : `/${decoded}`}`);
  if (target !== root && !target.startsWith(`${root}${sep}`)) return null;
  return target;
}

function fileAt(file) {
  try {
    return statSync(file).isFile() ? file : null;
  } catch {
    return null;
  }
}

function redirect(res, location) {
  res.writeHead(301, { Location: location, ...securityHeaders });
  res.end();
}

function cacheControl(file, type) {
  if (file.includes(`${sep}_next${sep}static${sep}`)) return 'public, max-age=31536000, immutable';
  if (file.includes(`${sep}fonts${sep}`)) return 'public, max-age=31536000, immutable';
  if (file.includes(`${sep}images${sep}`)) return 'public, max-age=2592000, stale-while-revalidate=86400';
  if (type === 'html') return 'public, max-age=0, must-revalidate';
  return 'public, max-age=3600';
}

function sendFile(req, res, file, status = 200) {
  const ext = extname(file).toLowerCase();
  const type = ext === '.html' ? 'html' : ext.slice(1);
  const headers = {
    ...securityHeaders,
    'Content-Type': contentTypes[ext] || 'application/octet-stream',
    'Cache-Control': cacheControl(file, type),
    Vary: 'Accept-Encoding',
  };

  if (status >= 400) headers['Cache-Control'] = 'no-store';

  // Only text assets are compressed. Images, fonts and WebP are already compressed.
  const accepts = req.headers['accept-encoding'] || '';
  const compress = compressible.has(ext) && statSync(file).size > 1024;
  let encoder = null;
  if (compress && /\bbr\b/.test(accepts)) encoder = createBrotliCompress();
  else if (compress && /\bgzip\b/.test(accepts)) encoder = createGzip();

  if (compress && /\bbr\b/.test(accepts)) headers['Content-Encoding'] = 'br';
  else if (compress && /\bgzip\b/.test(accepts)) headers['Content-Encoding'] = 'gzip';

  res.writeHead(status, headers);
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  const stream = createReadStream(file);
  if (!encoder) {
    stream.pipe(res);
    return;
  }
  pipeline(stream, encoder, res, (error) => {
    if (error && error.code !== 'ERR_STREAM_PREMATURE_CLOSE') console.error(error);
  });
}

function notFound(req, res) {
  const pathname = (req.url || '/').split('?')[0];
  const english = pathname === '/en' || pathname.startsWith('/en/');
  const fallback = english ? join(root, 'en', '404', 'index.html') : join(root, '404.html');
  const file = fileAt(fallback);
  if (!file) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', ...securityHeaders });
    res.end('404 Not Found');
    return;
  }
  sendFile(req, res, file, 404);
}

const server = createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD', ...securityHeaders });
    res.end('Method Not Allowed');
    return;
  }

  const pathname = (req.url || '/').split('?')[0];
  const target = safeResolve(pathname);
  if (!target) {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8', ...securityHeaders });
    res.end('Bad Request');
    return;
  }

  // The export contains the 404 documents as real files for static hosts.
  // Requesting them directly should still return a 404 status, matching the
  // Node.js server. Unknown /en/* paths get the English document.
  if (pathname === '/404' || pathname === '/404/' || pathname === '/en/404' || pathname === '/en/404/') {
    return notFound(req, res);
  }

  if (pathname !== '/' && pathname.endsWith('/')) {
    const file = fileAt(join(target, 'index.html'));
    if (file) return sendFile(req, res, file);
    return notFound(req, res);
  }

  if (pathname !== '/') {
    const directoryIndex = fileAt(join(target, 'index.html'));
    if (directoryIndex) return redirect(res, `${pathname}/`);
  }

  const direct = fileAt(target);
  if (direct) return sendFile(req, res, direct);

  const htmlFile = fileAt(`${target}.html`);
  if (htmlFile) return sendFile(req, res, htmlFile);

  const slashIndex = fileAt(join(target, 'index.html'));
  if (slashIndex) return sendFile(req, res, slashIndex);

  return notFound(req, res);
});

server.listen(port, host, () => {
  console.log(`Static production preview: http://localhost:${port}`);
  console.log(`Serving: ${root}`);
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
