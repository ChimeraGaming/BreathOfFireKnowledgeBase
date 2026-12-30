import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import Ajv from 'ajv';
import MarkdownIt from 'markdown-it';
import {root, gameRoot, readJSON, readGameJSON, walk, resources as loadResources, findings as loadFindings, basePath} from './lib.mjs';
import {syncReadmeCredits} from './credits.mjs';

export function isCalendarDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  if (year < 1 || month < 1 || month > 12 || day < 1) return false;
  const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  return day <= [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1];
}

export function isHTTPURL(value) {
  if (typeof value !== 'string' || /\s/.test(value)) return false;
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) && Boolean(url.hostname) && !url.username && !url.password;
  } catch { return false; }
}

const ajv = new Ajv({allErrors:true, strict:true});
ajv.addFormat('calendar-date', {type:'string', validate:isCalendarDate});
ajv.addFormat('http-url', {type:'string', validate:isHTTPURL});
const schemaNames = ['resources', 'releases', 'findings', 'candidates', 'chapters', 'site', 'games'];
const validators = Object.fromEntries(await Promise.all(schemaNames.map(async name => [name, ajv.compile(await readJSON(`data/schemas/${name}.schema.json`))])));

export function validateData(data) {
  const errors = [];
  if (!data || typeof data !== 'object') return ['Structured content must be an object'];
  const rows = name => Array.isArray(data[name]) ? data[name].filter(row => row && typeof row === 'object' && !Array.isArray(row)) : [];
  for (const name of schemaNames) {
    if (!validators[name](data[name])) {
      for (const error of validators[name].errors ?? []) errors.push(`${name}${error.instancePath}: ${error.message}${error.params.missingProperty ? ` (${error.params.missingProperty})` : ''}`);
    }
  }
  for (const name of ['resources', 'releases', 'findings', 'chapters', 'games']) {
    const ids = new Set();
    for (const row of rows(name)) {
      if (ids.has(row.id)) errors.push(`${name}: duplicate identifier ${row.id}`);
      ids.add(row.id);
    }
  }
  const resourceIds = new Set(rows('resources').map(row => row.id));
  for (const row of rows('resources')) {
    for (const related of Array.isArray(row.related) ? row.related : []) {
      if (!resourceIds.has(related) && !isHTTPURL(related)) errors.push(`resources/${row.id}: unresolved related resource ${related}`);
    }
    for (const key of ['sourceCode', 'documentation']) {
      if (typeof row[key] === 'string' && /^https?:/i.test(row[key]) && !isHTTPURL(row[key])) errors.push(`resources/${row.id}: invalid ${key} URL`);
    }
    if (isCalendarDate(row.lastUpdate) && isCalendarDate(row.verifiedOn) && row.lastUpdate > row.verifiedOn) errors.push(`resources/${row.id}: last update follows verification date`);
  }
  for (const row of rows('candidates')) {
    if (row.resourceId && !resourceIds.has(row.resourceId)) errors.push(`candidates: unresolved resourceId ${row.resourceId}`);
  }
  for (const chapter of rows('chapters')) {
    if (Number(chapter.id) % 100 !== 0) errors.push(`chapters/${chapter.id}: major chapters must use a hundred boundary`);
  }
  for (const game of rows('games')) {
    if (game.directory !== `games/${game.id}`) errors.push(`games/${game.id}: directory differs from its namespace`);
    if (game.guide !== null && game.guide !== `${game.id}/index.html`) errors.push(`games/${game.id}: guide differs from its namespace`);
  }
  return errors;
}

export function validateDocumentation(pages, chapters) {
  const errors = [], numbered = new Map(), parser = new MarkdownIt();
  const registered = new Map(chapters.map(chapter => [chapter.id, chapter]));
  const byPath = new Map(pages.map(page => [page.file, page]));
  for (const page of pages) {
    if (/[\u2014\u2190-\u21ff\u27a0-\u27bf]/u.test(page.source)) errors.push(`${page.file}: em dash or decorative arrow is disallowed`);
    const tokens = parser.parse(page.source, {});
    const headings = tokens.flatMap((token, index) => token.type === 'heading_open' ? [{level:Number(token.tag.slice(1)), text:tokens[index + 1].content}] : []);
    if (headings.filter(heading => heading.level === 1).length !== 1) errors.push(`${page.file}: exactly one primary heading is required`);
    const firstNumber = headings.find(heading => heading.level === 1)?.text.match(/^\[(\d{4})\]/)?.[1];
    for (const heading of headings) {
      const id = heading.text.match(/^\[(\d{4})\]/)?.[1];
      if (!id) continue;
      if (numbered.has(id)) errors.push(`${page.file}: duplicate section ${id} also in ${numbered.get(id)}`);
      else numbered.set(id, page.file);
      const majorId = String(Math.floor(Number(id) / 100) * 100).padStart(4, '0');
      if (!registered.has(majorId)) errors.push(`${page.file}: section ${id} has no registered chapter ${majorId}`);
      else if (registered.get(majorId).status !== 'published') errors.push(`${page.file}: section ${id} belongs to reserved chapter ${majorId}`);
      if (firstNumber && Math.floor(Number(firstNumber) / 100) !== Math.floor(Number(id) / 100)) errors.push(`${page.file}: section ${id} leaves its chapter block`);
    }
  }
  for (const chapter of chapters) {
    if (chapter.status === 'reserved') {
      if (numbered.has(chapter.id)) errors.push(`chapters/${chapter.id}: reserved chapter already has a published heading`);
      continue;
    }
    const page = byPath.get(chapter.path);
    if (!page) errors.push(`chapters/${chapter.id}: missing source ${chapter.path}`);
    else {
      const primary = parser.parse(page.source, {}).findIndex(token => token.type === 'heading_open' && token.tag === 'h1');
      const title = parser.parse(page.source, {})[primary + 1]?.content;
      if (title !== `[${chapter.id}] ${chapter.title}`) errors.push(`chapters/${chapter.id}: source title differs from chapter registration`);
    }
  }
  return errors;
}

export async function validateSourceLinks(sources, exists = async file => {
  try { await fs.stat(path.join(root, file)); return true; } catch { return false; }
}) {
  const parser = new MarkdownIt(), errors = [], pending = [], checkedTargets = new Map();
  let checked = 0;
  function inspect(tokens, sourceFile) {
    for (const token of tokens) {
      const href = token.type === 'link_open' ? token.attrGet('href') : token.type === 'image' ? token.attrGet('src') : null;
      if (href && !/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(href)) {
        const filename = href.split(/[?#]/, 1)[0];
        if (filename) {
          checked++;
          try {
            const absolute = path.resolve(root, path.dirname(sourceFile), decodeURIComponent(filename));
            const relative = path.relative(root, absolute).replaceAll('\\', '/');
            if (relative === '..' || relative.startsWith('../') || path.isAbsolute(relative)) errors.push(`${sourceFile}: source link escapes repository ${href}`);
            else {
              if (!checkedTargets.has(relative)) checkedTargets.set(relative, Promise.resolve(exists(relative)));
              pending.push(checkedTargets.get(relative).then(present => { if (!present) errors.push(`${sourceFile}: missing source link ${href}`); }));
            }
          } catch { errors.push(`${sourceFile}: invalid source link ${href}`); }
        }
      }
      if (token.children) inspect(token.children, sourceFile);
    }
  }
  for (const source of sources) inspect(parser.parse(source.source, {}), source.file);
  await Promise.all(pending);
  return {errors, checked};
}

export const hasHTMLTags = value => /<\/?[a-z][a-z0-9]*(?:\s+[^<>]*|\/?)>/i.test(value);

const decodeAttribute = value => value.replace(/&(?:amp|quot|apos|lt|gt|#39|#x[0-9a-f]+|#\d+);/gi, entity => {
  const named = {'&amp;':'&', '&quot;':'"', '&apos;':"'", '&lt;':'<', '&gt;':'>', '&#39;':"'"};
  if (named[entity.toLowerCase()]) return named[entity.toLowerCase()];
  const code = entity.toLowerCase().startsWith('&#x') ? parseInt(entity.slice(3, -1), 16) : parseInt(entity.slice(2, -1), 10);
  return Number.isFinite(code) && code <= 0x10ffff ? String.fromCodePoint(code) : entity;
});

export function validateReferences({htmlPages, files, entries = [], base, origin, chapters = [], masterPage = 'master-index.html', searchBase = base}) {
  const errors = [], idsByPage = new Map();
  let checked = 0;
  for (const [file, html] of htmlPages) {
    const ids = new Set();
    for (const tag of html.matchAll(/<[a-z][^>]*>/gi)) for (const match of tag[0].matchAll(/(?:^|\s)id\s*=\s*(["'])(.*?)\1/gi)) {
        const id = decodeAttribute(match[2]);
        if (ids.has(id)) errors.push(`${file}: duplicate HTML id ${id}`);
        ids.add(id);
      }
    idsByPage.set(file, ids);
  }
  const localOrigin = new URL(origin).origin;
  function check(value, owner, label, requireLocal = false) {
    checked++;
    if (!value || /^(?:mailto:|tel:)/i.test(value)) return;
    let url;
    try { url = new URL(decodeAttribute(value), `${localOrigin}${base}${owner}`); }
    catch { errors.push(`${label}: malformed reference ${value}`); return; }
    if (!['http:', 'https:'].includes(url.protocol)) { errors.push(`${label}: unsupported reference scheme ${value}`); return; }
    if (url.origin !== localOrigin) {
      if (requireLocal) errors.push(`${label}: search target must be local`);
      return;
    }
    if (!url.pathname.startsWith(base)) {
      // A fully qualified link may intentionally visit the maintainer's portfolio
      // on the same GitHub Pages origin. Root-relative site links must stay scoped.
      if (!requireLocal && /^(?:https?:|\/\/)/i.test(value)) return;
      errors.push(`${label}: local reference escapes Pages base ${value}`); return;
    }
    let target, anchor;
    try { target = decodeURIComponent(url.pathname.slice(base.length)); anchor = decodeURIComponent(url.hash.slice(1)); }
    catch { errors.push(`${label}: invalid URL encoding ${value}`); return; }
    if (!target || target.endsWith('/')) target += 'index.html';
    if (target.includes('\\') || target.split('/').includes('..')) { errors.push(`${label}: unsafe local path ${value}`); return; }
    if (!files.has(target)) { errors.push(`${label}: missing local target ${target}`); return; }
    if (anchor && target.endsWith('.html') && !idsByPage.get(target)?.has(anchor)) errors.push(`${label}: missing anchor ${target}#${anchor}`);
  }
  for (const [file, html] of htmlPages) {
    for (const tag of html.matchAll(/<[a-z][^>]*>/gi)) for (const match of tag[0].matchAll(/(?:^|\s)(?:href|src)\s*=\s*(["'])(.*?)\1/gi)) check(match[2], file, `${file}: ${match[2]}`);
  }
  for (const [index, entry] of entries.entries()) {
    if (!entry || ['title','context','url','text'].some(key => typeof entry[key] !== 'string' || !entry[key].trim())) errors.push(`search-index/${index}: missing text fields`);
    else {
      if (!entry.url.startsWith(searchBase)) errors.push(`search-index/${index}: target escapes game search scope`);
      check(entry.url, 'bof3/search.html', `search-index/${index}`, true);
    }
  }
  const masterIds = idsByPage.get(masterPage);
  for (const chapter of chapters) if (!masterIds?.has(chapter.id)) errors.push(`${masterPage}: missing registered chapter ${chapter.id}`);
  return {errors, checked};
}

export async function validateRepository({outputDirectory = path.join(root, 'dist'), expectedBase} = {}) {
  const researchFiles = await walk(path.join(gameRoot, 'data/research'), '.json');
  const candidates = (await Promise.all(researchFiles.filter(file => path.basename(file).startsWith('candidates-')).map(async file => JSON.parse((await fs.readFile(file, 'utf8')).replace(/^\uFEFF/, ''))))).flat();
  const data = {site:await readJSON('data/site.json'), games:await readJSON('data/games.json'), chapters:await readGameJSON('data/chapters.json'), resources:await loadResources(), releases:await readGameJSON('data/releases/releases.json'), findings:await loadFindings(), candidates};
  const errors = validateData(data);
  try{if(!await syncReadmeCredits({check:true}))errors.push('README credits are out of date. Run npm run credits.');}
  catch(error){errors.push(`README credits: ${error.message}`);}
  for (const game of data.games) {
    try {
      const directory = path.resolve(root, game.directory);
      if (!directory.startsWith(path.join(root, 'games') + path.sep) || !(await fs.stat(directory)).isDirectory()) errors.push(`games/${game.id}: source directory is missing or unsafe`);
      const readme = await fs.readFile(path.join(directory, 'README.md'), 'utf8');
      if (!readme.includes(game.name)) errors.push(`games/${game.id}: README does not identify the registered game`);
    } catch { errors.push(`games/${game.id}: missing source directory or README`); }
  }
  const pages = await Promise.all((await walk(path.join(gameRoot, 'docs'), '.md')).map(async file => ({file:path.relative(path.join(gameRoot, 'docs'), file).replaceAll('\\', '/'), source:(await fs.readFile(file, 'utf8')).replace(/^\uFEFF/, '')})));
  errors.push(...validateDocumentation(pages, data.chapters));
  const repositoryMarkdown = ['README.md', 'AGENTS.md', 'CONTRIBUTING.md', 'SECURITY.md', ...data.games.map(game => `${game.directory}/README.md`)];
  const sources = pages.map(page => ({...page, file:`games/bof3/docs/${page.file}`}));
  for (const file of repositoryMarkdown) {
    try { sources.push({file, source:await fs.readFile(path.join(root, file), 'utf8')}); }
    catch { errors.push(`${file}: required repository documentation is missing`); }
  }
  const sourceLinks = await validateSourceLinks(sources);
  errors.push(...sourceLinks.errors);
  const base = basePath(expectedBase ?? process.env.BASE_PATH ?? data.site.basePath);
  const gameBase = `${base}bof3/`;
  let manifest, allOutput, entries;
  try {
    manifest = JSON.parse(await fs.readFile(path.join(outputDirectory, 'build-manifest.json'), 'utf8'));
    entries = JSON.parse(await fs.readFile(path.join(outputDirectory, 'bof3/search-index.json'), 'utf8'));
    allOutput = await walk(outputDirectory, '');
  } catch (error) { return {errors:[...errors, `Generated output unavailable: ${error.message}. Run npm run build first.`], checked:0}; }
  if (manifest.base !== base) errors.push(`build-manifest: base ${manifest.base} differs from expected ${base}`);
  if (manifest.gameBase !== gameBase) errors.push(`build-manifest: game base ${manifest.gameBase} differs from expected ${gameBase}`);
  if (manifest.version !== data.site.version) errors.push('build-manifest: version differs from source');
  for (const [field, values] of [['resources', data.resources], ['releases', data.releases], ['findings', data.findings]]) if (manifest[field] !== values.length) errors.push(`build-manifest: stale ${field} count`);
  const sourceRoutes = new Set(['index.html', ...pages.map(page => `bof3/${page.file.replace(/\.md$/, '.html')}`)]);
  for (const route of manifest.pages ?? []) if (route !== '404.html' && !sourceRoutes.has(route)) errors.push(`build-manifest: page without source ${route}`);
  for (const route of sourceRoutes) if (!manifest.pages?.includes(route)) errors.push(`build-manifest: missing source page ${route}`);
  const files = new Set(allOutput.map(file => path.relative(outputDirectory, file).replaceAll('\\', '/')));
  for (const game of data.games) if (game.guide && !files.has(game.guide)) errors.push(`games/${game.id}: registered guide has no generated output`);
  const htmlPages = new Map(await Promise.all(allOutput.filter(file => file.endsWith('.html')).map(async file => [path.relative(outputDirectory, file).replaceAll('\\', '/'), await fs.readFile(file, 'utf8')])));
  const references = validateReferences({htmlPages, files, entries, base, origin:data.site.origin, chapters:data.chapters, masterPage:'bof3/master-index.html', searchBase:gameBase});
  errors.push(...references.errors);
  if (!files.has('.nojekyll')) errors.push('GitHub Pages output is missing .nojekyll');
  const guide = await fs.readFile(path.join(outputDirectory, 'bof3/guide.txt'), 'utf8');
  if (/<!--\s*[\w-]+\s*-->/.test(guide)) errors.push('bof3/guide.txt: unresolved build directive');
  if (hasHTMLTags(guide)) errors.push('bof3/guide.txt: raw HTML remains in the plain-text guide');
  return {errors, checked:references.checked, sourceLinks:sourceLinks.checked, pages:htmlPages.size, resources:data.resources.length, releases:data.releases.length, findings:data.findings.length, candidates:candidates.length};
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const result = await validateRepository();
  if (result.errors.length) {
    console.error(result.errors.map(error => `- ${error}`).join('\n'));
    console.error(`Validation failed: ${result.errors.length} issue(s).`);
    process.exitCode = 1;
  } else console.log(`Validated ${result.resources} resources, ${result.releases} releases, ${result.findings} findings, ${result.candidates} candidate checks, ${result.sourceLinks} source links and ${result.checked} local/output references across ${result.pages} HTML pages.`);
}
