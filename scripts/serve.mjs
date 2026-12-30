import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.txt':'text/plain; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.ico':'image/x-icon','.woff2':'font/woff2'};

export async function createStaticServer({directory = path.join(root, 'dist'), base} = {}) {
  const realDirectory = await fs.realpath(directory);
  if (base === undefined) {
    const site = JSON.parse(await fs.readFile(path.join(root, 'data/site.json'), 'utf8'));
    let manifest;
    try { manifest = JSON.parse(await fs.readFile(path.join(directory, 'build-manifest.json'), 'utf8')); } catch {}
    base = process.env.BASE_PATH ?? manifest?.base ?? site.basePath;
  }
  if (base !== '/' && !/^\/(?:[a-zA-Z0-9_-]+\/)+$/.test(base)) throw new Error('The server base path must contain nonempty URL directory segments and end with /.');
  return http.createServer(async (request, response) => {
    const headers = {'X-Content-Type-Options':'nosniff','Cache-Control':'no-store'};
    const send = (status, body, extra = {}) => {
      response.writeHead(status, {...headers, 'Content-Type':'text/plain; charset=utf-8', ...extra});
      response.end(request.method === 'HEAD' ? undefined : body);
    };
    if (!['GET','HEAD'].includes(request.method)) return send(405, 'Method not allowed', {Allow:'GET, HEAD'});
    try {
      const url = new URL(request.url, 'http://127.0.0.1');
      const decoded = decodeURIComponent(url.pathname);
      if (decoded.includes('\0') || decoded.includes('\\') || decoded.split('/').some(part => part === '..' || part === '.')) return send(400, 'Invalid path');
      if ((decoded === '/' && base !== '/') || decoded === base.slice(0,-1)) return send(302, 'Open the project base path', {Location:base});
      if (!decoded.startsWith(base)) return send(404, 'Page not found');
      const relative = decoded.slice(base.length) || 'index.html';
      let target = path.resolve(realDirectory, relative);
      if (!target.startsWith(realDirectory + path.sep)) return send(403, 'Forbidden');
      let stat = await fs.stat(target);
      if (stat.isDirectory()) {
        if (!decoded.endsWith('/')) return send(302, 'Directory URL', {Location:url.pathname + '/' + url.search});
        target = path.join(target, 'index.html');
        stat = await fs.stat(target);
      }
      const realTarget = await fs.realpath(target);
      if (!realTarget.startsWith(realDirectory + path.sep) || !stat.isFile()) return send(403, 'Forbidden');
      response.writeHead(200, {...headers, 'Content-Type':types[path.extname(target)] ?? 'application/octet-stream', 'Content-Length':stat.size});
      response.end(request.method === 'HEAD' ? undefined : await fs.readFile(realTarget));
    } catch (error) {
      if (response.headersSent) return response.destroy(error);
      send(error instanceof URIError ? 400 : ['ENOENT','ENOTDIR'].includes(error.code) ? 404 : 500, error instanceof URIError ? 'Invalid path' : 'Page not found');
    }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const port = Number(process.env.PORT ?? 4173);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT must be an integer between 1 and 65535.');
  const server = await createStaticServer();
  server.listen(port, '127.0.0.1', () => console.log(`Local preview: http://127.0.0.1:${port}/ (redirects to the built project base path)`));
}
