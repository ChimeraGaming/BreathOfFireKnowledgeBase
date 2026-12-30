import fs from 'node:fs/promises';
import path from 'node:path';
import {root, gameRoot, readJSON, readGameJSON, escapeHTML as e, slug, route, basePath, walk, resources, findings as loadFindings, markdown, searchIndex} from './lib.mjs';

const site = await readJSON('data/site.json');
const seriesBase = basePath(process.env.BASE_PATH ?? site.basePath);
const base = `${seriesBase}bof3/`;
const games = await readJSON('data/games.json');
const game = games.find(g=>g.id==='bof3');
const chapters = await readGameJSON('data/chapters.json');
const records = await resources();
const releases = await readGameJSON('data/releases/releases.json');
const findings = await loadFindings();
const md = markdown(base,site.repository);
const out = path.join(root,'dist');
if(path.resolve(out)!==path.resolve(root,'dist')||path.dirname(out)!==root) throw Error('Output must stay within the repository dist directory.');
await fs.rm(out,{recursive:true,force:true});
await fs.mkdir(out,{recursive:true});
const gameOut = path.join(out,'bof3');
await fs.mkdir(gameOut,{recursive:true});
const files = await walk(path.join(gameRoot,'docs'),'.md');
const pages = await Promise.all(files.map(async file => {
  const source = (await fs.readFile(file,'utf8')).replace(/^\uFEFF/,'');
  return {file:path.relative(path.join(gameRoot,'docs'),file).replaceAll('\\','/'),source,title:source.match(/^# (.+)$/m)?.[1] ?? path.basename(file,'.md')};
}));
const pageOrder = page => page.file==='master-index.md' ? -1 : Number(page.title.match(/^\[(\d{4})\]/)?.[1] ?? (page.file==='licensing.md'?2999:9999));
pages.sort((a,b)=>pageOrder(a)-pageOrder(b)||a.file.localeCompare(b.file));
function guideText(source) {
  let fence=null;
  return source.split('\n').map(line=>{
    const marker=line.match(/^\s*(`{3,}|~{3,})/);
    if(marker) {if(!fence)fence=marker[1][0];else if(marker[1][0]===fence)fence=null;return line;}
    return fence ? line : line.replace(/<!--.*?-->/g,'').replace(/<\/?[a-z][^>]*>/gi,'');
  }).join('\n');
}
const link = (file, text, hash='') => `<a href="${base}${route(file)}${hash?'#'+hash:''}">${e(text)}</a>`;
const show = value => Array.isArray(value) ? value.length ? value.map(show).join('; ') : 'Not established' : value === null || value === undefined || value === '' ? 'Unknown' : /^https:\/\/\S+$/.test(String(value)) ? `<a href="${e(value)}">${e(value)}</a>` : records.some(r=>r.id===value) ? `<a href="${base}resources/index.html#resource-${e(value)}">${e(records.find(r=>r.id===value).name)}</a>` : e(value);
const table = (caption,headers,rows) => `<div class="table-scroll" tabindex="0" role="region" aria-label="${e(caption)}"><table><caption>${e(caption)}</caption><thead><tr>${headers.map(h=>`<th scope="col">${e(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(cell=>`<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
function chapterIndex() {
  return `<p class="key">Published chapters contain scoped, sourced material. Reserved numbers preserve the index as research expands.</p><ol class="master-index">${chapters.map(c=>`<li id="${c.id}"><span class="section-id">[${c.id}]</span> ${c.path?link(c.path,c.title,c.id):`<span>${e(c.title)}</span>`}<span class="index-status">${c.status==='published'?'Chapter available':'Reserved - see research priorities'}</span></li>`).join('')}</ol>`;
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
let guide = `${'='.repeat(68)}\n${game.name.toUpperCase()} KNOWLEDGE BASE\nVersion ${site.version} | ${site.updated} UTC | ${site.maintainer}\n${'='.repeat(68)}\n\n`;
const search = searchIndex(pages,records,chapters,base);
// Include all structured release fields and finding identifiers in site search.
for (const r of releases) search.push({title:r.name,context:'Game version',url:`${base}releases/index.html#release-${r.id}`,text:JSON.stringify(r),summary:`${r.platform} / ${r.region} / ${r.serial??'Serial unknown'}. ${r.notes??''}`});
for (const f of findings) search.push({title:`${f.id}: ${f.subject}`,context:'Research evidence',url:`${base}research/index.html#${f.id}`,text:JSON.stringify(f),summary:f.observation});
for (const page of pages) {
  const tokens = md.parse(page.source,{file:page.file});
  const headings = tokens.flatMap((t,i)=>t.type==='heading_open'&&['h2','h3'].includes(t.tag)?[{title:tokens[i+1].content,id:t.attrGet('id')}]:[]);
  const chapter = chapters.find(c=>c.path===page.file);
  const published = chapters.filter(c=>c.path);
  const chapterPosition = published.indexOf(chapter);
  let content = page.source.replace('<!-- chapters -->',chapterIndex()).replace('<!-- resources -->',resourceDirectory()).replace('<!-- releases -->',releaseDirectory()).replace('<!-- findings -->',findingDirectory()).replace('<!-- changelog -->',changes.replace(/^# /,'## ')).replace('<!-- license-scope -->',`\n\`\`\`text\n${license}\n\`\`\`\n`).replace('<!-- license-links -->',licenseLinks);
  const localIndex = headings.length ? `<nav class="chapter-contents" aria-label="Chapter contents"><strong>In this chapter</strong><ul>${headings.map(h=>`<li><a href="#${e(h.id)}">${e(h.title)}</a></li>`).join('')}</ul></nav>` : '';
  const html = `<!doctype html>
<html lang="en" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="dark light"><meta name="description" content="Numbered, source-linked Breath of Fire III player and technical documentation."><title>${e(page.title)} | ${e(game.name)}</title><link rel="canonical" href="${site.origin}${base}${route(page.file)}"><link rel="stylesheet" href="${seriesBase}assets/style.css"><script src="${seriesBase}assets/theme.js"></script><script src="${seriesBase}assets/site.js" defer data-base="${base}"></script></head>
<body><a class="skip-link" href="#main">Skip to content</a><header class="masthead"><div class="masthead-title">${link('index.md','BREATH OF FIRE III')}<span>KNOWLEDGE BASE</span></div><div class="masthead-meta">v${site.version} / ${site.maintainer}<br>Updated ${site.updated} UTC</div><button id="theme-toggle" type="button" aria-label="Switch to light theme">Light theme</button></header>
<div class="utility-bar"><a href="${seriesBase}index.html">Five-game index</a><span>/</span>${link('master-index.md','Master index')}<span>/</span>${link('resources/index.md','Resources')}<span>/</span>${link('research/index.md','Research log')}<span>/</span><a href="${base}guide.txt">Plain-text guide</a><span class="utility-end"><a href="${site.repository}">Repository</a></span></div>
<div class="layout"><aside class="sidebar"><details id="navigation" open><summary>Guide navigation</summary><form action="${base}search.html" method="get" role="search" aria-label="Site search"><label for="nav-search">Search the guide</label><div class="search-row"><input id="nav-search" name="q" type="search" placeholder="1800, fairy.h, maps..."><button type="submit">Go</button></div></form><nav aria-label="Chapters"><ul>${published.map(c=>`<li>${`<a${c.path===page.file?' aria-current="page"':''} href="${base}${route(c.path)}#${c.id}"><span>[${c.id}]</span> ${e(c.title)}</a>`}</li>`).join('')}</ul></nav></details><p class="sidebar-note">Evidence before implementation.<br>Scope and versions travel with every claim.</p></aside>
<main id="main" tabindex="-1"><div class="breadcrumb">${link('master-index.md','Index')} / ${e(chapter?`[${chapter.id}] ${chapter.title}`:page.title)}</div>${md.render(content,{file:page.file}).replace(/(<\/h1>)/,`$1${localIndex}`)}<nav class="page-navigation" aria-label="Page navigation">${chapterPosition>0?link(published[chapterPosition-1].path,'< Previous chapter'):''}${link('master-index.md','Back to master index')}${chapterPosition>=0&&chapterPosition<published.length-1?link(published[chapterPosition+1].path,'Next chapter >'):''}<a href="#main">Back to top</a></nav></main></div>
<footer>Original code: MIT. Original documentation: CC BY 4.0. Third-party work retains its own terms. ${link('credits/index.md','Credits and license boundaries')}.</footer></body></html>`;
  const target = path.join(gameOut,route(page.file));
  await fs.mkdir(path.dirname(target),{recursive:true});
  await fs.writeFile(target,html);
  if(page.file!=='search.md') guide += guideText(page.source.replace('<!-- chapters -->',chapters.map(c=>`[${c.id}] ${c.title} (${c.status})`).join('\n')).replace('<!-- resources -->',records.map(r=>Object.entries(r).map(([key,val])=>`${key}: ${Array.isArray(val)?val.join('; '):val??'Unknown'}`).join('\n')).join('\n\n')).replace('<!-- releases -->',releases.map(r=>JSON.stringify(r,null,2)).join('\n\n')).replace('<!-- findings -->',findings.map(f=>JSON.stringify(f,null,2)).join('\n\n')).replace('<!-- changelog -->',changes).replace('<!-- license-scope -->',license).replace('<!-- license-links -->','Full texts: ../licenses/MIT.txt; ../licenses/CC-BY-4.0.txt'))+'\n\n'+'='.repeat(68)+'\n\n';
}
await fs.cp(path.join(root,'assets'),path.join(out,'assets'),{recursive:true});
await fs.cp(path.join(root,'LICENSES'),path.join(out,'licenses'),{recursive:true});
await fs.cp(path.join(gameRoot,'tools'),path.join(gameOut,'tools'),{recursive:true});
await fs.cp(path.join(gameRoot,'apps'),path.join(gameOut,'apps'),{recursive:true});
await fs.writeFile(path.join(gameOut,'search-index.json'),JSON.stringify(search));
await fs.writeFile(path.join(gameOut,'guide.txt'),guide);
await fs.writeFile(path.join(out,'.nojekyll'),'');
await fs.writeFile(path.join(out,'404.html'),`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Page not found</title><link rel="stylesheet" href="${seriesBase}assets/style.css"><main><h1>Page not found</h1><p>Open the <a href="${seriesBase}index.html">five-game index</a>, ${link('master-index.md','BoF III master index')} or ${link('search.md','search')}.</p></main></html>`);
const seriesHTML = `<!doctype html><html lang="en" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="dark light"><title>${e(site.name)}</title><link rel="canonical" href="${site.origin}${seriesBase}"><link rel="stylesheet" href="${seriesBase}assets/style.css"><script src="${seriesBase}assets/theme.js"></script><script src="${seriesBase}assets/site.js" data-base="${base}" defer></script></head><body><a class="skip-link" href="#main">Skip to content</a><header class="masthead"><div class="masthead-title">BREATH OF FIRE<span>KNOWLEDGE BASE</span></div><div class="masthead-meta">v${site.version} / ${site.maintainer}<br>Updated ${site.updated} UTC</div><button id="theme-toggle" aria-label="Switch to light theme" type="button">Light theme</button></header><main id="main" tabindex="-1"><h1>Five-game index</h1><p>Guides, technical research, tools, and community resources organized by game. Current work focuses on Breath of Fire III.</p><div id="game-index">${table('Game documentation',['Game','Current state','Guide'],games.map(g=>[e(g.name),g.status==='active-research'?'In progress':'Not yet started',g.guide?`<a href="${seriesBase}${g.guide}">Open ${e(g.name)} guide</a>`:'No guide published']))}</div><h2>Breath of Fire III</h2><p>${link('master-index.md','Master index')} | ${link('resources/index.md','Resource directory')} | ${link('technical/index.md','Technical research')} | ${link('walkthroughs/index.md','Player references')} | ${link('fairy-village/index.md','Fairy Village')} | ${link('research/index.md','Research status')}</p><form action="${base}search.html" method="get" role="search" aria-label="Search Breath of Fire III"><label for="series-search">Search the BoF III guide</label><div class="search-row"><input id="series-search" name="q" type="search" placeholder="Section number, file or subject"><button type="submit">Search</button></div></form><p><a href="${site.repository}">Repository</a> | ${link('credits/index.md','Credits and licenses')}</p></main><footer>Original code: MIT. Original documentation: CC BY 4.0. Third-party materials retain their own terms.</footer></body></html>`;
await fs.writeFile(path.join(out,'index.html'),seriesHTML);
await fs.writeFile(path.join(out,'build-manifest.json'),JSON.stringify({version:site.version,base:seriesBase,gameBase:base,pages:['index.html',...pages.map(p=>'bof3/'+route(p.file))],resources:records.length,releases:releases.length,findings:findings.length},null,2));
console.log(`Built five-game index and ${pages.length} BoF III pages, ${records.length} resources, ${releases.length} releases, ${search.length} search entries at ${base}`);
