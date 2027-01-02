import fs from 'node:fs/promises';
import path from 'node:path';
import {root, gameDirectory, readJSON, readGameJSON, escapeHTML as e, route, basePath, walk, resources, findings as loadFindings, markdown, searchIndex} from './lib.mjs';
import {creditsMarkdown} from './credits.mjs';
import {mapEditors} from './maps.mjs';
import {otherGames,otherGameSearch} from './other-games.mjs';
import {artwork} from './artwork.mjs';
import {illustrations,renderIllustrations,renderSeriesPictures,illustrationCredits} from './illustrations.mjs';
import {illustrationSearch,mainGameSearchKeywords} from './illustration-search.mjs';
import {gameCards,otherGameCards,resourceNavigation,resourceOverview} from './homepage.mjs';
import {themeToggle} from './theme-toggle.mjs';
import {pictureLanguage} from './picture-language.mjs';
import {pageDescription,headMetadata} from './head.mjs';
import {chapterIndexHTML,sidebarChaptersHTML,compileGuide,renderPlainGuide,plainRecord,guidePages,currentChapterId} from './guide.mjs';
import {sectionId,localSectionNumber,gameSectionBase} from './sections.mjs';

const site = await readJSON('data/site.json');
const seriesBase = basePath(process.env.BASE_PATH ?? site.basePath);
const games = await readJSON('data/games.json');
const editors = await mapEditors();
const other = await otherGames();
const covers = await artwork(games);
const figures = await illustrations();
const cards = await readJSON('data/game-cards.json');
const otherCards = await readJSON('data/other-game-cards.json');
const groups = await readJSON('data/resource-groups.json');
const seriesResources = [];
const siteSearch = [];
const out = path.join(root,'dist');
if(path.resolve(out)!==path.resolve(root,'dist')||path.dirname(out)!==root) throw Error('Output must stay within the repository dist directory.');
await fs.rm(out,{recursive:true,force:true});
await fs.mkdir(out,{recursive:true});
const table = (caption,headers,rows) => `<div class="table-scroll" tabindex="0" role="region" aria-label="${e(caption)}"><table><caption>${e(caption)}</caption><thead><tr>${headers.map(h=>`<th scope="col">${e(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(cell=>`<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
async function buildGame(game) {
const base = `${seriesBase}${game.id}/`;
const gameRoot = gameDirectory(game.id);
const chapters = await readGameJSON('data/chapters.json',game.id);
const releasePath = chapters.find(chapter=>localSectionNumber(chapter.id)===300&&chapter.path)?.path ?? 'releases/index.md';
const records = await resources(game.id);
const creditedWorks = [...records,...illustrationCredits(figures.filter(record=>record.gameId===game.id))];
seriesResources.push(...records.map(record=>({...record,gameId:game.id,gameName:game.name})));
const releases = await readGameJSON('data/releases/releases.json',game.id);
const findings = await loadFindings(game.id);
const md = markdown(base,site.repository,`${game.directory}/docs`);
const gameOut = path.join(out,game.id);
await fs.mkdir(gameOut,{recursive:true});
const files = await walk(path.join(gameRoot,'docs'),'.md');
const pages = await Promise.all(files.map(async file => {
  const source = (await fs.readFile(file,'utf8')).replace(/^\uFEFF/,'');
  return {file:path.relative(path.join(gameRoot,'docs'),file).replaceAll('\\','/'),source,title:source.match(/^# (.+)$/m)?.[1] ?? path.basename(file,'.md')};
}));
const pageOrder = page => page.file==='master-index.md' ? -1 : Number(sectionId(page.title) ?? (gameSectionBase(game.id)+(page.file==='licensing.md'?2999:9999)));
pages.sort((a,b)=>pageOrder(a)-pageOrder(b)||a.file.localeCompare(b.file));
const link = (file, text, hash='') => `<a href="${base}${route(file)}${hash?'#'+hash:''}">${e(text)}</a>`;
const show = value => Array.isArray(value) ? value.length ? value.map(show).join('; ') : 'Not established' : value === null || value === undefined || value === '' ? 'Unknown' : /^https?:\/\/\S+$/.test(String(value)) ? `<a href="${e(value)}">${e(value)}</a>` : records.some(r=>r.id===value) ? `<a href="${base}resources/index.html#resource-${e(value)}">${e(records.find(r=>r.id===value).name)}</a>` : e(value);
function chapterIndex() {
  return chapterIndexHTML({chapters,gameName:game.name,base});
}
function resourceDirectory() {
  const categories = [...new Set(records.map(r=>r.category))].sort();
  const fields = {originalUrl:'Original URL',canonicalUrl:'Canonical URL',versions:'Game versions',platforms:'Platforms',verification:'Verification',status:'Development status',lastUpdate:'Last meaningful update',license:'License',downloads:'Downloads',sourceCode:'Source code',documentation:'Documentation',limitations:'Known limitations',related:'Related resources',verifiedOn:'Verified (UTC)',evidence:'Evidence'};
  return `<form class="resource-filters" role="search" aria-label="Filter resources"><label>Find resources<input id="resource-query" type="search" placeholder="Name, version, file, author..." autocomplete="off"></label><label>Category<select id="resource-category"><option value="">All categories</option>${categories.map(c=>`<option>${e(c)}</option>`).join('')}</select></label><label>Verification<select id="resource-verification"><option value="">All reviewed entries</option><option value="verified">Verified</option><option value="partial">Partially verified</option></select></label><button type="reset">Reset</button></form><p id="resource-count" role="status">${records.length} reviewed resources</p>${table('Resource comparison',['Project / resource','Author','Purpose / scope','Platform','Status'],records.map(r=>[`<a href="#resource-${e(r.id)}">${e(r.name)}</a><br><small>${e(r.category)}</small>`,e(r.author),e(r.description),show(r.platforms),`${e(r.status)}<br><small>${r.verification==='partial'?'Partially verified':'Verified'}</small>`])).replaceAll('<tr><td><a href="#resource-', '<tr data-resource-row><td><a href="#resource-')}<div id="resource-records">${records.map(r=>`<section class="resource-record" id="resource-${e(r.id)}" data-category="${e(r.category)}" data-verification="${e(r.verification)}"><h3><a href="${e(r.canonicalUrl)}">${e(r.name)}</a></h3><p>${e(r.description)}</p><details><summary>Scope, license and evidence</summary><dl class="record-fields"><dt>Author / organization</dt><dd>${e(r.author)}</dd><dt>Category</dt><dd>${e(r.category)}</dd>${Object.entries(fields).map(([key,label])=>`<dt>${label}</dt><dd>${show(r[key])}</dd>`).join('')}</dl></details></section>`).join('')}</div>`;
}
function releaseDirectory() {
  const fields={platform:'Platform',region:'Region',releaseDate:'Release date',publisher:'Publisher',developer:'Developer',serial:'Serial',revision:'Revision',language:'Language',executable:'Executable',fileStructure:'File structure',gameplayDifferences:'Gameplay differences',technicalDifferences:'Technical differences',toolCompatibility:'Tool compatibility',modCompatibility:'Mod compatibility',portCompatibility:'Port compatibility',decompCompatibility:'Decompilation compatibility',notes:'Scope and unresolved questions',verifiedOn:'Verified (UTC)',sources:'Sources'};
  return releases.map(r=>`<section id="release-${e(r.id)}"><h3>${e(r.name)}</h3><dl class="record-fields">${Object.entries(fields).map(([key,label])=>`<dt>${label}</dt><dd>${show(r[key])}</dd>`).join('')}</dl></section>`).join('');
}
function findingDirectory() {
  return findings.map(f=>`<details class="finding-record" id="${e(f.id)}"><summary><strong>${e(f.id)}: ${e(f.subject)}</strong></summary><dl class="record-fields">${Object.entries(f).filter(([key])=>!['id','subject'].includes(key)).map(([key,value])=>`<dt>${e(key.replace(/([A-Z])/g,' $1'))}</dt><dd>${show(value)}</dd>`).join('')}</dl></details>`).join('');
}
const changes = await fs.readFile(path.join(root,'CHANGELOG.md'),'utf8');
const license = await fs.readFile(path.join(root,'LICENSE'),'utf8');
const licenseLinks = `<ul><li><a href="${seriesBase}licenses/MIT.txt">MIT license - complete text</a></li><li><a href="${seriesBase}licenses/CC-BY-4.0.txt">CC BY 4.0 - complete legal text</a></li></ul>`;
const expandHTML=page=>renderIllustrations(page.source,figures,`${game.directory}/docs/${page.file}`).replace('<!-- chapters -->',chapterIndex()).replace('<!-- resources -->',resourceDirectory()).replace('<!-- releases -->',releaseDirectory()).replace('<!-- findings -->',findingDirectory()).replace('<!-- credits -->',creditsMarkdown(creditedWorks)).replace('<!-- changelog -->',changes.replace(/^# /,'## ')).replace('<!-- license-scope -->',`\n\`\`\`text\n${license}\n\`\`\`\n`).replace('<!-- license-links -->',licenseLinks);
const completeGuide=compileGuide({pages,chapters,base,origin:site.origin,renderPage:page=>md.render(expandHTML(page),{file:page.file})});
function gamePage({title,file,body,breadcrumb,currentFile=file,currentChapter='',complete=false,pageNavigation='',description=pageDescription(title,body,game.name)}) {
  const pageLink=(source,text,hash='')=>complete?`<a href="${completeGuide.hrefFor(source,hash)}">${e(text)}</a>`:link(source,text,hash);
  return `<!doctype html>
<html lang="en" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="dark light">${headMetadata({title:`${title} | ${game.name}`,description,url:`${site.origin}${base}${route(file)}`,siteName:site.name,base:seriesBase,version:site.version})}<title>${e(title)} | ${e(game.name)}</title><link rel="canonical" href="${site.origin}${base}${route(file)}"><link rel="stylesheet" href="${seriesBase}assets/style.css?v=${site.version}"><script src="${seriesBase}assets/theme.js?v=${site.version}"></script><script src="${seriesBase}assets/site.js?v=${site.version}" defer data-base="${base}"></script></head>
<body class="${complete?'complete-guide':'guide-document'}" data-game="${game.id}"><a class="skip-link" href="#main">Skip to content</a><header class="masthead"><div class="masthead-title">${pageLink('index.md',game.name.toUpperCase())}<span>KNOWLEDGE BASE</span></div><div class="masthead-meta">v${site.version} / ${site.maintainer}<br>Updated ${site.updated} UTC</div>${pictureLanguage}${themeToggle}</header>
<nav class="utility-bar" aria-label="Website"><a href="${seriesBase}index.html">Series index</a><span>/</span>${pageLink('master-index.md',complete?'Contents':'Chapter index')}<span>/</span><a href="${base}guide.html#contents"${complete?' aria-current="page"':''}>Complete guide</a><span>/</span>${pageLink('resources/index.md','Resources')}<span>/</span>${pageLink('research/index.md','Research log')}<span>/</span><a href="${seriesBase}search.html">Search all games</a><span>/</span><a href="${base}guide.txt">Plain-text guide</a><span class="utility-end"><a href="${site.repository}">Repository</a></span></nav>
<div class="layout"><aside class="sidebar" aria-label="Guide navigation"><details id="navigation" data-game="${game.id}" open><summary><strong class="nav-game">${e(game.name)}</strong><span class="nav-heading">Guide navigation</span></summary><form action="${base}search.html" method="get" role="search" aria-label="Site search"><label for="nav-search">Search the guide</label><div class="search-row"><input id="nav-search" name="q" type="search" placeholder="Section number, file or subject"><button type="submit">Go</button></div></form>${sidebarChaptersHTML({chapters,base,currentFile,currentChapterId:currentChapter,complete})}<p class="sidebar-note">Search by section number or filename.<br>Press / to focus search.</p></details></aside>
<main id="main" tabindex="-1"><div class="breadcrumb">${pageLink('master-index.md',game.name)} / ${e(breadcrumb)}</div>${body}${pageNavigation}</main></div>
<footer>Original code: MIT. Original documentation: CC BY 4.0. Third-party work retains its own terms. ${pageLink('credits/index.md','Credits and license boundaries')}.</footer></body></html>`;
}
const indexedPages = pages.map(page=>({...page,source:page.source.replace('<!-- credits -->',creditsMarkdown(creditedWorks)).replace('<!-- changelog -->',changes.replace(/^# /,'## ')).replace('<!-- license-scope -->',license).replace('<!-- license-links -->','Complete MIT and CC BY 4.0 license terms.')}));
const search = searchIndex(indexedPages,records,chapters,base);
search.push(...illustrationSearch(figures.filter(record=>record.gameId===game.id),[game],seriesBase));
search.push({title:`${game.name} Complete Guide`,context:'Complete guide',url:`${base}guide.html#contents`,gameId:game.id,gameName:game.name,text:`Complete numbered guide. Contents, all chapters and detailed pages in one document. ${guidePages(pages).map(page=>page.title).join(' ')}`,summary:'Read every chapter in one page, with numbered contents and links to individual pages.'});
// Include all structured release fields and finding identifiers in site search.
for (const r of releases) search.push({title:r.name,context:'Game version',url:`${base}${route(releasePath)}#release-${r.id}`,text:JSON.stringify(r),summary:`${r.platform} / ${r.region} / ${r.serial??'Serial unknown'}. ${r.notes??''}`});
for (const f of findings) search.push({title:`${f.id}: ${f.subject}`,context:'Research evidence',url:`${base}research/index.html#${f.id}`,text:JSON.stringify(f),summary:f.observation});
for(const entry of search)siteSearch.push({...entry,gameId:game.id,gameName:game.name,context:`${game.name} / ${entry.context}`,keywords:mainGameSearchKeywords(entry,game)});
for (const page of pages) {
  const tokens = md.parse(page.source,{file:page.file});
  const headings = tokens.flatMap((t,i)=>t.type==='heading_open'&&['h2','h3'].includes(t.tag)?[{title:tokens[i+1].content,id:t.attrGet('id')}]:[]);
  const chapter = chapters.find(c=>c.path===page.file);
  const published = chapters.filter(c=>c.path);
  const chapterPosition = published.indexOf(chapter);
  const content = expandHTML(page);
  const localIndex = headings.length ? `<nav class="chapter-contents" aria-label="Chapter contents"><strong>In this chapter</strong><ul>${headings.map(h=>`<li><a href="#${e(h.id)}">${e(h.title)}</a></li>`).join('')}</ul></nav>` : '';
  const pageNavigation=`<nav class="page-navigation" aria-label="Page navigation">${chapterPosition>0?link(published[chapterPosition-1].path,'< Previous chapter'):''}${link('master-index.md','Back to master index')}<a href="${base}guide.html#contents">Complete guide</a>${chapterPosition>=0&&chapterPosition<published.length-1?link(published[chapterPosition+1].path,'Next chapter >'):''}<a href="#main">Back to top</a></nav>`;
  const html=gamePage({title:page.title,file:page.file,currentChapter:currentChapterId(chapters,page),breadcrumb:chapter?`[${chapter.id}] ${chapter.title}`:page.title,body:md.render(content,{file:page.file}).replace(/(<\/h1>)/,`$1${localIndex}`),pageNavigation});
  const target = path.join(gameOut,route(page.file));
  await fs.mkdir(path.dirname(target),{recursive:true});
  await fs.writeFile(target,html);
}
const recordsText=rows=>rows.map(record=>`\n\`\`\`text\n${plainRecord(record)}\n\`\`\`\n`).join('\n');
const guide=renderPlainGuide({game,site,pages,chapters,base,expandPage:page=>page.source.replace('<!-- chapters -->','').replace('<!-- resources -->',recordsText(records)).replace('<!-- releases -->',recordsText(releases)).replace('<!-- findings -->',recordsText(findings)).replace('<!-- credits -->',creditsMarkdown(creditedWorks)).replace('<!-- changelog -->',changes).replace('<!-- license-scope -->',`\n\`\`\`text\n${license}\n\`\`\`\n`).replace('<!-- license-links -->',`Full license texts: ${site.origin}${seriesBase}licenses/MIT.txt; ${site.origin}${seriesBase}licenses/CC-BY-4.0.txt`)});
const fullBody=`<header class="guide-header"><h1 id="guide-title">${e(game.name)} Complete Guide</h1><p class="guide-meta">Version ${site.version} / Updated ${site.updated} UTC / ${e(site.maintainer)}</p><p class="guide-options">All chapters and detailed pages in one document. Use the contents or your browser's Find command to jump to a section number. <a href="${base}guide.txt">Plain-text guide</a></p></header>${completeGuide.contents}<aside class="guide-scope" aria-label="Guide scope and numbering">${completeGuide.context}</aside>${completeGuide.sections}`;
await fs.writeFile(path.join(gameOut,'guide.html'),gamePage({title:'Complete Guide',file:'guide.html',body:fullBody,breadcrumb:'Complete guide',complete:true,description:`${game.name} Complete Guide. All chapters and detailed pages in one document.`,pageNavigation:'<nav class="page-navigation" aria-label="Page navigation"><a href="#contents">Back to contents</a><a href="#guide-title">Back to top</a></nav>'}));
await fs.writeFile(path.join(gameOut,'search-index.json'),JSON.stringify(search));
await fs.writeFile(path.join(gameOut,'guide.txt'),guide);
const summary={id:game.id,base,pages:[...pages.map(page=>`${game.id}/${route(page.file)}`),`${game.id}/guide.html`],resources:records.length,releases:releases.length,findings:findings.length,searchEntries:search.length};
console.log(`Built ${game.name}: ${pages.length+1} pages, ${records.length} resources, ${findings.length} findings.`);
return summary;
}
const summaries=[];
for(const game of games.filter(game=>game.guide)) summaries.push(await buildGame(game));
await fs.cp(path.join(root,'assets'),path.join(out,'assets'),{recursive:true});
await fs.cp(path.join(root,'LICENSES'),path.join(out,'licenses'),{recursive:true});
await fs.writeFile(path.join(out,'.nojekyll'),'');
await fs.writeFile(path.join(out,'404.html'),`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Page not found</title><link rel="icon" href="${seriesBase}assets/icon.svg?v=${site.version}" type="image/svg+xml"><link rel="stylesheet" href="${seriesBase}assets/style.css?v=${site.version}"><main><h1>Page not found</h1><p>Open the <a href="${seriesBase}index.html">series index</a> to find a guide.</p></main></html>`);
function searchForm(){
  return `<div class="home-search"><form id="search-form" action="${seriesBase}search.html" method="get" role="search" aria-label="Search all games"><label for="search-query">Search the whole site</label><input id="search-query" name="q" type="search" placeholder="A game, topic, file, item or section number" autocomplete="off"><button type="submit">Search</button><label for="search-game">Game</label><select id="search-game" name="game"><option value="">All games</option><optgroup label="Main series">${games.filter(game=>game.guide).map(game=>`<option value="${game.id}">${e(game.name)}</option>`).join('')}</optgroup><hr><optgroup label="Official Spinoffs">${other.map(game=>`<option value="${e(game.id)}">${e(game.name)}</option>`).join('')}</optgroup></select></form><p id="search-status" role="status" aria-live="polite">Enter a section number, name, file or technical term.</p><ol id="search-results"></ol><noscript><p>Search needs JavaScript. Browse the game guides from the <a href="${seriesBase}index.html#games">game index</a>.</p></noscript></div>`;
}
function seriesPage(title,content,file='index.html',description=''){
  return `<!doctype html><html lang="en" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="dark light">${headMetadata({title:file==='index.html'?site.name:`${title} | ${site.name}`,description,url:site.origin+seriesBase+file,siteName:site.name,base:seriesBase,version:site.version})}<title>${e(title)} | ${e(site.name)}</title><link rel="canonical" href="${e(site.origin+seriesBase+file)}"><link rel="stylesheet" href="${seriesBase}assets/style.css?v=${site.version}"><script src="${seriesBase}assets/theme.js?v=${site.version}"></script><script src="${seriesBase}assets/site.js?v=${site.version}" data-base="${seriesBase}" defer></script></head><body class="series-page${file==='index.html'?' homepage':''}"><a class="skip-link" href="#main">Skip to content</a><header class="masthead"><div class="masthead-title"><a href="${seriesBase}index.html">BREATH OF FIRE<span>KNOWLEDGE BASE</span></a></div><div class="masthead-meta">v${site.version} / ${site.maintainer}<br>Updated ${site.updated} UTC</div>${pictureLanguage}${themeToggle}</header><nav class="utility-bar" aria-label="Website"><a href="${seriesBase}index.html#games">All games</a><a href="${seriesBase}search.html">Search all games</a><a href="${site.repository}">GitHub and credits</a></nav><main id="main" tabindex="-1">${content}</main><footer>Original site code: MIT. Original documentation: CC BY 4.0. <a href="${site.repository}">Source records and credits</a>.</footer></body></html>`;
}
const gameList=gameCards(games,cards,covers,seriesBase);
const seriesLink=`<p><a href="${seriesBase}series.html">What returns from game to game</a>: characters, places, magic, enemies and items side by side, in Japanese and English.</p>`;
const otherList=`${seriesLink}<hr><section aria-labelledby="other-games"><h2 id="other-games">Other official Breath of Fire games</h2>${otherGameCards(other,otherCards,covers,seriesBase)}<p><a href="${seriesBase}other-games.html">Release notes and sources</a></p></section>`;
const editorIndex=`<h2 id="map-editors">Map editors</h2>${table('Map editors by game',['Game','Map editor','Description'],editors.map(row=>[e(row.gameName),row.name?`<a href="${e(row.url)}">${e(row.name)}</a>`:'Still looking',`${e(row.description)}${row.guide?` <a href="${seriesBase}${e(row.guide)}">Details and sources</a>`:''}`]))}<p>Tool support depends on the game version. Check the linked guide before using an editor.</p>`;
await fs.writeFile(path.join(out,'index.html'),seriesPage(site.name,`<h1>${e(site.name)}</h1><p>Technical notes, community projects and source references for the Breath of Fire series.</p>${searchForm()}${gameList}${otherList}${resourceNavigation(groups,seriesBase)}${editorIndex}`,'index.html','Technical notes, community projects and source references for the Breath of Fire series.'));
await fs.writeFile(path.join(out,'resources.html'),seriesPage('Research and Resources',resourceOverview(groups,seriesResources,seriesBase,table),'resources.html','Guides, maps, tools, soundtracks and other resources for the Breath of Fire games, with credits and links.'));
for(const group of groups)siteSearch.push({title:group.title,context:'Research and Resources',url:`${seriesBase}resources.html#${group.id}`,text:seriesResources.filter(record=>new RegExp(group.categories,'i').test(record.category)).map(record=>`${record.gameName} ${record.name} ${record.author} ${record.description}`).join('\n')});
const artSource=await fs.readFile(path.join(root,'docs/artwork.md'),'utf8');
await fs.writeFile(path.join(out,'artwork.html'),seriesPage('Artwork Sources',markdown(seriesBase,site.repository,'docs').render(artSource,{file:'artwork.md'}),'artwork.html','Sources and credits for the box art, logos, screenshots and other pictures used on this site.'));
siteSearch.push(...searchIndex([{file:'artwork.md',source:artSource,title:'Artwork Sources'}],[],[],seriesBase).map(entry=>({...entry,context:'Artwork / '+entry.context})));
const seriesSource=await fs.readFile(path.join(root,'docs/series.md'),'utf8');
await fs.writeFile(path.join(out,'series.html'),seriesPage('What Returns from Game to Game',markdown(seriesBase,site.repository,'docs').render(renderSeriesPictures(seriesSource,figures,games,seriesBase),{file:'series.md'}),'series.html','Characters, places, magic, enemies and items that return across the Breath of Fire games, with their Japanese and English names side by side.'));
siteSearch.push(...searchIndex([{file:'series.md',source:seriesSource.replace(/<!-- picture:[a-z0-9-]+ -->/g,''),title:'What Returns from Game to Game'}],[],[],seriesBase).map(entry=>({...entry,context:'Series / '+entry.context})));
const otherSource=await fs.readFile(path.join(root,'docs/other-games.md'),'utf8');
await fs.writeFile(path.join(out,'other-games.html'),seriesPage('Other official Breath of Fire games',markdown(seriesBase,site.repository,'docs').render(renderIllustrations(otherSource,figures,'docs/other-games.md'),{file:'other-games.md'}),'other-games.html','Release notes and sources for the other official Breath of Fire games.'));
siteSearch.push(...otherGameSearch(otherSource,other,seriesBase,figures));
await fs.writeFile(path.join(out,'search.html'),seriesPage('Search',`<h1>Search the knowledge base</h1><p>Search all published guides, source records and research findings. Choose a game to narrow the results.</p>${searchForm()}<p><a href="${seriesBase}index.html#games">Browse the game guides</a></p>`,'search.html','Search all published guides, source records and research findings, or choose one game.'));
siteSearch.push({title:site.name,context:'Website',url:`${seriesBase}index.html`,text:'Technical notes, community projects, source references and credits for the Breath of Fire series.'});
siteSearch.push({title:'Map editors',context:'Website / Series index',url:`${seriesBase}index.html#map-editors`,text:editors.map(row=>`${row.gameName}: ${row.name??'Still looking'}. ${row.description}`).join('\n')});
for(const [file,title] of [['MIT.txt','MIT license'],['CC-BY-4.0.txt','CC BY 4.0 legal terms']])siteSearch.push({title,context:'Licenses',url:`${seriesBase}licenses/${file}`,text:await fs.readFile(path.join(root,'LICENSES',file),'utf8')});
await fs.writeFile(path.join(out,'search-index.json'),JSON.stringify(siteSearch));
const total=field=>summaries.reduce((count,game)=>count+game[field],0);
const sitePages=['index.html','search.html','series.html','other-games.html','resources.html','artwork.html',...summaries.flatMap(game=>game.pages)];
await fs.writeFile(path.join(out,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${sitePages.map(file=>`<url><loc>${e(site.origin+seriesBase+file)}</loc><lastmod>${site.updated}</lastmod></url>`).join('')}</urlset>`);
await fs.writeFile(path.join(out,'build-manifest.json'),JSON.stringify({version:site.version,base:seriesBase,games:summaries,pages:sitePages,searchEntries:siteSearch.length,resources:total('resources'),releases:total('releases'),findings:total('findings')},null,2));
console.log(`Built series index and ${summaries.length} game guide${summaries.length===1?'':'s'}.`);
