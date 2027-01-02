import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import Ajv from 'ajv';
import MarkdownIt from 'markdown-it';
import {root, gameDirectory, readJSON, readGameJSON, walk, resources as loadResources, findings as loadFindings, basePath} from './lib.mjs';
import {syncReadmeCredits} from './credits.mjs';
import {syncMapEditors} from './maps.mjs';
import {syncOtherGames,otherGames,otherGameSearch} from './other-games.mjs';
import {artwork} from './artwork.mjs';
import {syncIllustrations,illustrations} from './illustrations.mjs';
import {illustrationSearch,validateIllustrationSearch,mainGameSearchKeywords} from './illustration-search.mjs';
import {SECTION_ID_PATTERN,sectionId,sectionBase,chapterId,gameSectionBase} from './sections.mjs';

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
  let expectedGameBase;
  if(data.gameId!==undefined){
    try{expectedGameBase=gameSectionBase(data.gameId);}catch{errors.push('gameId: unknown section namespace');}
  }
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
    if (expectedGameBase!==undefined && SECTION_ID_PATTERN.test(chapter.id) && sectionBase(chapter.id)!==expectedGameBase) errors.push(`chapters/${chapter.id}: identifier is outside ${data.gameId}'s section range`);
  }
  if(new Set(rows('chapters').filter(chapter=>SECTION_ID_PATTERN.test(chapter.id)).map(chapter=>sectionBase(chapter.id))).size>1)errors.push('chapters: identifiers mix game section ranges');
  for (const game of rows('games')) {
    if (game.directory !== `games/${game.id}`) errors.push(`games/${game.id}: directory differs from its namespace`);
    if (game.guide !== null && game.guide !== `${game.id}/index.html`) errors.push(`games/${game.id}: guide differs from its namespace`);
  }
  return errors;
}

export function validateDocumentation(pages, chapters, gameId) {
  const errors = [], numbered = new Map(), parser = new MarkdownIt();
  let expectedBase=sectionBase(chapters.find(chapter=>SECTION_ID_PATTERN.test(chapter.id))?.id);
  if(gameId!==undefined){
    try{expectedBase=gameSectionBase(gameId);}catch{errors.push('gameId: unknown section namespace');}
  }
  const registered = new Map(chapters.map(chapter => [chapter.id, chapter]));
  const byPath = new Map(pages.map(page => [page.file, page]));
  for (const page of pages) {
    if (/[\u2014\u2190-\u21ff\u27a0-\u27bf]/u.test(page.source)) errors.push(`${page.file}: em dash or decorative arrow is disallowed`);
    const tokens = parser.parse(page.source, {});
    const headings = tokens.flatMap((token, index) => token.type === 'heading_open' ? [{level:Number(token.tag.slice(1)), text:tokens[index + 1].content}] : []);
    if (headings.filter(heading => heading.level === 1).length !== 1) errors.push(`${page.file}: exactly one primary heading is required`);
    const firstNumber = sectionId(headings.find(heading => heading.level === 1)?.text);
    for (const heading of headings) {
      const id = sectionId(heading.text);
      if(/^\[\d+\]/.test(heading.text)&&!id)errors.push(`${page.file}: numbered headings require a five-digit section identifier from 10000 through 69999`);
      if (!id) continue;
      if(Number.isFinite(expectedBase)&&sectionBase(id)!==expectedBase)errors.push(`${page.file}: section ${id} is outside this game's section range`);
      if (numbered.has(id)) errors.push(`${page.file}: duplicate section ${id} also in ${numbered.get(id)}`);
      else numbered.set(id, page.file);
      const majorId = chapterId(id);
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

export const hasHTMLTags = value => /<\/?[a-z][a-z0-9]*(?:\s+[^<>]*|\/?)>/i.test(value.replace(/(?<=[/._-])<[a-z][a-z0-9_-]*>(?=[/._-])/gi,''));

const decodeAttribute = value => value.replace(/&(?:amp|quot|apos|lt|gt|#39|#x[0-9a-f]+|#\d+);/gi, entity => {
  const named = {'&amp;':'&', '&quot;':'"', '&apos;':"'", '&lt;':'<', '&gt;':'>', '&#39;':"'"};
  if (named[entity.toLowerCase()]) return named[entity.toLowerCase()];
  const code = entity.toLowerCase().startsWith('&#x') ? parseInt(entity.slice(3, -1), 16) : parseInt(entity.slice(2, -1), 10);
  return Number.isFinite(code) && code <= 0x10ffff ? String.fromCodePoint(code) : entity;
});

export function validateReferences({htmlPages, files, entries = [], base, origin, chapters = [], masterPage = 'master-index.html', searchBase = base, searchPage = 'search.html', checkPageLinks = true}) {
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
  if(checkPageLinks) for (const [file, html] of htmlPages) {
    for (const tag of html.matchAll(/<[a-z][^>]*>/gi)) for (const match of tag[0].matchAll(/(?:^|\s)(?:href|src)\s*=\s*(["'])(.*?)\1/gi)) check(match[2], file, `${file}: ${match[2]}`);
  }
  for (const [index, entry] of entries.entries()) {
    if (!entry || ['title','context','url','text'].some(key => typeof entry[key] !== 'string' || !entry[key].trim())) errors.push(`search-index/${index}: missing text fields`);
    else {
      try {
        const normalized = new URL(decodeAttribute(entry.url), `${localOrigin}${base}${searchPage}`);
        if (!normalized.pathname.startsWith(searchBase)) errors.push(`search-index/${index}: target escapes game search scope`);
      } catch { /* The reference check below reports malformed URLs. */ }
      check(entry.url, searchPage, `search-index/${index}`, true);
    }
  }
  const masterIds = idsByPage.get(masterPage);
  for (const chapter of chapters) if (!masterIds?.has(chapter.id)) errors.push(`${masterPage}: missing registered chapter ${chapter.id}`);
  return {errors, checked};
}

export function validateAggregateSearch({entries,games,base,origin,gameIndexes=new Map(),officialGames=[],officialEntries=[],manifest}) {
  if(!Array.isArray(entries))return ['site search-index: must be an array'];
  const errors=[],published=games.filter(game=>game.guide),byId=new Map(published.map(game=>[game.id,game]));
  const officialById=new Map(officialGames.map(game=>[game.id,game]));
  const localOrigin=new URL(origin).origin;
  const targetOf=entry=>{
    const target=new URL(decodeAttribute(entry.url),`${localOrigin}${base}search.html`);
    const pathname=path.posix.normalize(decodeURIComponent(target.pathname));
    return {target,pathname,key:pathname+decodeURIComponent(target.hash)};
  };
  const officialOwners=new Map();
  for(const entry of officialEntries){
    try{if(entry.gameId)officialOwners.set(targetOf(entry).key,entry.gameId);}
    catch{errors.push('site search-index: malformed expected official-game target');}
  }
  for(const game of officialGames)if(games.some(main=>main.id===game.id))errors.push(`site search-index/${game.id}: official game ID collides with main game registry`);
  for(const [index,entry] of entries.entries()){
    const label=`site search-index/${index}`;
    if(!entry||['title','context','url','text'].some(key=>typeof entry[key]!=='string'||!entry[key].trim())){
      errors.push(`${label}: missing text fields`);continue;
    }
    let target,pathname,key;
    try{
      ({target,pathname,key}=targetOf(entry));
    }catch{errors.push(`${label}: malformed target`);continue;}
    if(target.origin!==localOrigin||!pathname.startsWith(base))errors.push(`${label}: target must stay within the website`);
    if(Object.hasOwn(entry,'gameId')){
      const game=byId.get(entry.gameId)??officialById.get(entry.gameId);
      if(!game){errors.push(`${label}: unknown or unpublished gameId`);continue;}
      if(entry.gameName!==game.name)errors.push(`${label}: gameName differs from the game registry`);
      if(!entry.context.startsWith(game.name+' / '))errors.push(`${label}: context must identify its game`);
      if(typeof entry.keywords!=='string'||!entry.keywords.trim())errors.push(`${label}: missing game search keywords`);
      if(byId.has(game.id)){
        if(Object.hasOwn(entry,'gameType'))errors.push(`${label}: main guide entry must not use gameType`);
        if(!pathname.startsWith(`${base}${game.id}/`))errors.push(`${label}: target escapes its game namespace`);
      }else{
        if(entry.gameType!=='official-spinoff')errors.push(`${label}: official game requires official-spinoff gameType`);
        const owner=officialOwners.get(key);
        if(owner!==game.id)errors.push(`${label}: target is outside this official game's source entries`);
      }
    }else{
      if(Object.hasOwn(entry,'gameName'))errors.push(`${label}: gameName requires gameId`);
      if(Object.hasOwn(entry,'gameType'))errors.push(`${label}: gameType requires gameId`);
      if(officialOwners.has(key)||games.some(game=>pathname.startsWith(`${base}${game.id}/`)))errors.push(`${label}: game target is missing gameId`);
    }
  }
  const signature=entry=>JSON.stringify([entry.title,entry.context,entry.url,entry.text,entry.summary??null,entry.illustrationId??null,entry.illustrationId?entry.keywords??null:null]);
  for(const game of published){
    const local=gameIndexes.get(game.id);
    if(!Array.isArray(local))continue;
    const aggregate=entries.filter(entry=>entry?.gameId===game.id);
    if(aggregate.length!==local.length)errors.push(`site search-index/${game.id}: entry count differs from game search index`);
    const expected=local.map(entry=>signature({...entry,context:`${game.name} / ${entry.context}`,...(entry.illustrationId?{keywords:mainGameSearchKeywords(entry,game)}:{})})).sort();
    const actual=aggregate.map(signature).sort();
    if(JSON.stringify(expected)!==JSON.stringify(actual))errors.push(`site search-index/${game.id}: content differs from game search index`);
    if(manifest&&manifest.games?.find(row=>row.id===game.id)?.searchEntries!==local.length)errors.push(`${game.id}: stale manifest searchEntries count`);
  }
  const officialSignature=entry=>JSON.stringify([entry.gameId??null,entry.gameName??null,entry.gameType??null,entry.keywords??null,signature(entry)]);
  for(const game of officialGames){
    const expected=officialEntries.filter(entry=>entry.gameId===game.id),actual=entries.filter(entry=>entry?.gameId===game.id);
    if(!expected.length)errors.push(`site search-index/${game.id}: official source has no expected entries`);
    if(actual.length!==expected.length)errors.push(`site search-index/${game.id}: entry count differs from official game source`);
    if(JSON.stringify(expected.map(officialSignature).sort())!==JSON.stringify(actual.map(officialSignature).sort()))errors.push(`site search-index/${game.id}: content differs from official game source`);
  }
  if(officialEntries.length){
    const expected=officialEntries.filter(entry=>!Object.hasOwn(entry,'gameId'));
    const actual=entries.filter(entry=>{
      if(!entry||Object.hasOwn(entry,'gameId'))return false;
      try{return targetOf(entry).pathname===`${base}other-games.html`;}catch{return false;}
    });
    if(JSON.stringify(expected.map(officialSignature).sort())!==JSON.stringify(actual.map(officialSignature).sort()))errors.push('site search-index: unscoped official-game content differs from source');
  }
  if(manifest&&manifest.searchEntries!==entries.length)errors.push('build-manifest: stale aggregate searchEntries count');
  return errors;
}

export async function validateRepository({outputDirectory = path.join(root, 'dist'), expectedBase} = {}) {
  const site=await readJSON('data/site.json'),games=await readJSON('data/games.json');
  const errors=validateData({site,games,chapters:[],resources:[],releases:[],findings:[],candidates:[]});
  const datasets=[],sources=[];
  let officialGames=[],figures=[];
  try{officialGames=await otherGames();}catch(error){errors.push(`Other official game records: ${error.message}`);}
  try{await artwork(games);}catch(error){errors.push(`Artwork: ${error.message}`);}
  try{figures=await illustrations();}catch(error){errors.push(`Illustration search records: ${error.message}`);}
  try{if(!await syncIllustrations({check:true}))errors.push('Guide images or image credits are out of date. Run npm run illustrations.');}
  catch(error){errors.push(`Guide images: ${error.message}`);}
  try{if(!await syncMapEditors({check:true}))errors.push('README map editors are out of date. Run npm run maps.');}
  catch(error){errors.push(`Map editor index: ${error.message}`);}
  try{if(!await syncOtherGames({check:true}))errors.push('README other official games are out of date. Run npm run other-games.');}
  catch(error){errors.push(`Other official games: ${error.message}`);}
  try{if(!await syncReadmeCredits({check:true}))errors.push('README credits are out of date. Run npm run credits.');}
  catch(error){errors.push(`README credits: ${error.message}`);}
  for(const game of games){
    let directory;
    try{
      directory=gameDirectory(game.id);
      const readme=await fs.readFile(path.join(directory,'README.md'),'utf8');
      if(!readme.includes(game.name))errors.push(`games/${game.id}: README does not identify the registered game`);
      sources.push({file:`${game.directory}/README.md`,source:readme});
    }catch(error){errors.push(`games/${game.id}: missing or unsafe source directory/README`);continue;}
    if(!game.guide)continue;
    try{
      const researchFiles=await walk(path.join(directory,'data/research'),'.json');
      const candidates=(await Promise.all(researchFiles.filter(file=>path.basename(file).startsWith('candidates-')).map(async file=>JSON.parse((await fs.readFile(file,'utf8')).replace(/^\uFEFF/,''))))).flat();
      const data={site,games,gameId:game.id,chapters:await readGameJSON('data/chapters.json',game.id),resources:await loadResources(game.id),releases:await readGameJSON('data/releases/releases.json',game.id),findings:await loadFindings(game.id),candidates};
      errors.push(...validateData(data).map(error=>`${game.id}: ${error}`));
      const pages=await Promise.all((await walk(path.join(directory,'docs'),'.md')).map(async file=>({file:path.relative(path.join(directory,'docs'),file).replaceAll('\\','/'),source:(await fs.readFile(file,'utf8')).replace(/^\uFEFF/,'')})));
      errors.push(...validateDocumentation(pages,data.chapters,game.id).map(error=>`${game.id}: ${error}`));
      sources.push(...pages.map(page=>({...page,file:`${game.directory}/docs/${page.file}`})));
      datasets.push({game,data,pages});
    }catch(error){errors.push(`${game.id}: cannot read published guide data: ${error.message}`);}
  }
  for(const file of ['README.md','RESEARCH.md','CONTRIBUTING.md','SECURITY.md','docs/series.md','docs/other-games.md','docs/artwork.md']){
    try{sources.push({file,source:await fs.readFile(path.join(root,file),'utf8')});}
    catch{errors.push(`${file}: required repository documentation is missing`);}
  }
  const sourceLinks=await validateSourceLinks(sources);
  errors.push(...sourceLinks.errors);
  const base=basePath(expectedBase??process.env.BASE_PATH??site.basePath);
  let officialEntries=[];
  try{officialEntries=otherGameSearch(sources.find(source=>source.file==='docs/other-games.md')?.source??'',officialGames,base,figures);}
  catch(error){errors.push(`Other official game search: ${error.message}`);}
  let manifest,allOutput;
  try{
    manifest=JSON.parse(await fs.readFile(path.join(outputDirectory,'build-manifest.json'),'utf8'));
    allOutput=await walk(outputDirectory,'');
  }catch(error){return {errors:[...errors,`Generated output unavailable: ${error.message}. Run npm run build first.`],checked:0};}
  if(manifest.base!==base)errors.push(`build-manifest: base ${manifest.base} differs from expected ${base}`);
  if(manifest.version!==site.version)errors.push('build-manifest: version differs from source');
  const totals=Object.fromEntries(['resources','releases','findings','candidates'].map(field=>[field,datasets.reduce((count,{data})=>count+data[field].length,0)]));
  for(const field of ['resources','releases','findings'])if(manifest[field]!==totals[field])errors.push(`build-manifest: stale ${field} count`);
  const sourceRoutes=new Set(['index.html','search.html','series.html','other-games.html','resources.html','artwork.html',...datasets.flatMap(({game,pages})=>[`${game.id}/guide.html`,...pages.map(page=>`${game.id}/${page.file.replace(/\.md$/,'.html')}`)])]);
  for(const route of manifest.pages??[])if(!sourceRoutes.has(route))errors.push(`build-manifest: page without source ${route}`);
  for(const route of sourceRoutes)if(!manifest.pages?.includes(route))errors.push(`build-manifest: missing source page ${route}`);
  const expectedIds=datasets.map(({game})=>game.id).sort(),actualIds=(manifest.games??[]).map(game=>game.id).sort();
  if(JSON.stringify(expectedIds)!==JSON.stringify(actualIds))errors.push('build-manifest: published game list differs from source');
  const files=new Set(allOutput.map(file=>path.relative(outputDirectory,file).replaceAll('\\','/')));
  for(const file of ['index.html','search.html','series.html','other-games.html','resources.html','artwork.html','sitemap.xml'])if(!files.has(file))errors.push(`Website is missing ${file}`);
  for(const game of games)if(game.guide&&!files.has(game.guide))errors.push(`games/${game.id}: registered guide has no generated output`);
  const htmlPages=new Map(await Promise.all(allOutput.filter(file=>file.endsWith('.html')).map(async file=>[path.relative(outputDirectory,file).replaceAll('\\','/'),await fs.readFile(file,'utf8')])));
  const references=validateReferences({htmlPages,files,base,origin:site.origin});
  errors.push(...references.errors);
  let checked=references.checked;
  const gameIndexes=new Map();
  for(const {game,data,pages} of datasets){
    const gameBase=`${base}${game.id}/`,summary=manifest.games?.find(row=>row.id===game.id);
    if(summary?.base!==gameBase)errors.push(`${game.id}: manifest game base differs from source`);
    for(const field of ['resources','releases','findings'])if(summary?.[field]!==data[field].length)errors.push(`${game.id}: stale manifest ${field} count`);
    const expectedPages=[`${game.id}/guide.html`,...pages.map(page=>`${game.id}/${page.file.replace(/\.md$/,'.html')}`)].sort();
    if(JSON.stringify([...(summary?.pages??[])].sort())!==JSON.stringify(expectedPages))errors.push(`${game.id}: manifest page list differs from source`);
    try{
      const entries=JSON.parse(await fs.readFile(path.join(outputDirectory,game.id,'search-index.json'),'utf8'));
      if(!Array.isArray(entries))throw Error('search index must be an array');
      errors.push(...validateIllustrationSearch(entries,illustrationSearch(figures.filter(record=>record.gameId===game.id),[game],base)).map(error=>`${game.id}: ${error}`));
      gameIndexes.set(game.id,entries);
      const scoped=validateReferences({htmlPages,files,entries,base,origin:site.origin,chapters:data.chapters,masterPage:`${game.id}/master-index.html`,searchBase:gameBase,searchPage:`${game.id}/search.html`,checkPageLinks:false});
      errors.push(...scoped.errors.map(error=>`${game.id}: ${error}`));checked+=scoped.checked;
      const guide=await fs.readFile(path.join(outputDirectory,game.id,'guide.txt'),'utf8');
      if(/<!--\s*[\w-]+\s*-->/.test(guide))errors.push(`${game.id}/guide.txt: unresolved build directive`);
      if(hasHTMLTags(guide))errors.push(`${game.id}/guide.txt: raw HTML remains in the plain-text guide`);
    }catch(error){errors.push(`${game.id}: missing search index or plain-text guide: ${error.message}`);}
  }
  try{
    const entries=JSON.parse(await fs.readFile(path.join(outputDirectory,'search-index.json'),'utf8'));
    errors.push(...validateAggregateSearch({entries,games,base,origin:site.origin,gameIndexes,officialGames,officialEntries,manifest}));
    if(Array.isArray(entries)){
      const aggregate=validateReferences({htmlPages,files,entries,base,origin:site.origin,searchPage:'search.html',checkPageLinks:false});
      errors.push(...aggregate.errors.map(error=>`site: ${error}`));checked+=aggregate.checked;
    }
  }catch(error){errors.push(`Website search index unavailable: ${error.message}`);}
  if(!files.has('.nojekyll'))errors.push('GitHub Pages output is missing .nojekyll');
  return {errors:[...new Set(errors)],checked,sourceLinks:sourceLinks.checked,pages:htmlPages.size,...totals,games:datasets.map(({game,data,pages})=>({id:game.id,pages:pages.length,resources:data.resources.length,findings:data.findings.length}))};
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const result = await validateRepository();
  if (result.errors.length) {
    console.error(result.errors.map(error => `- ${error}`).join('\n'));
    console.error(`Validation failed: ${result.errors.length} issue(s).`);
    process.exitCode = 1;
  } else console.log(`Validated ${result.resources} resources, ${result.releases} releases, ${result.findings} findings, ${result.candidates} candidate checks, ${result.sourceLinks} source links and ${result.checked} local/output references across ${result.pages} HTML pages.`);
}
