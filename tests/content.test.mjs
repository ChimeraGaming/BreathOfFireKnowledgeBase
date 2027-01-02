import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import MarkdownIt from 'markdown-it';
import {root, gameRoot, readJSON, readGameJSON, walk, resources, findings, markdown,allResources} from '../scripts/lib.mjs';
import {isCalendarDate, isHTTPURL, validateData, validateDocumentation, validateReferences, validateSourceLinks, validateAggregateSearch, hasHTMLTags, validateRepository} from '../scripts/validate.mjs';
import {otherGames,validateOtherGames,syncOtherGames,otherGameSearch} from '../scripts/other-games.mjs';
import {artwork,validateArtwork,imageSource} from '../scripts/artwork.mjs';
import {illustrations} from '../scripts/illustrations.mjs';

const candidateFiles = (await walk(path.join(gameRoot, 'data/research'), '.json')).filter(file => path.basename(file).startsWith('candidates-'));
const baseline = {
  site:await readJSON('data/site.json'),
  games:await readJSON('data/games.json'),
  chapters:await readGameJSON('data/chapters.json'),
  resources:await resources(),
  releases:await readGameJSON('data/releases/releases.json'),
  findings:await findings(),
  candidates:(await Promise.all(candidateFiles.map(async file => JSON.parse((await fs.readFile(file, 'utf8')).replace(/^\uFEFF/, ''))))).flat(),
};
const clone = () => structuredClone(baseline);
const sectionNumber=(gameId,local)=>String(Number(gameId.slice(3))*10000+local);

test('artwork validation keeps release identity, usage states and mobile image scope',async()=>{
  const records=await artwork(baseline.games),other=await otherGames();
  assert.deepEqual(validateArtwork(records,baseline.games,other),[]);
  for(const mutate of [rows=>rows.push(structuredClone(rows[0])),rows=>{rows[0].sourcePage='https://user:secret@example.test/';},rows=>{rows[0].localPath='assets/images/boxart/bof1/japanese.webp';rows[0].usage='link-only';},rows=>{rows.find(row=>row.gameId==='bof6').kind='box-front';},rows=>{rows.find(row=>row.gameId===other[0].id).kind='box-front';},rows=>{rows.find(row=>row.gameId===other[0].id).region='north-american';},rows=>rows.splice(rows.findIndex(row=>row.gameId===other[0].id),1)]){
    const rows=structuredClone(records);mutate(rows);assert.ok(validateArtwork(rows,baseline.games,other).length>0);
  }
  const reference={usage:'link-only',imageUrl:'https://example.test/cover.jpg',localPath:null};
  assert.equal(imageSource(reference,'/guide/'),null);
  assert.equal(imageSource({...reference,usage:'source-permitted'},'/guide/'),reference.imageUrl);
  assert.equal(imageSource({...reference,usage:'remote-reference'},'/guide/'),reference.imageUrl);
  assert.equal(imageSource({...reference,usage:'source-permitted',localPath:'assets/images/boxart/bof1/japanese.webp'},'/guide/'),'/guide/assets/images/boxart/bof1/japanese.webp');
});

test('sitemap and resource shortcuts cover generated pages and keep the README text-based',async()=>{
  const groups=await readJSON('data/resource-groups.json');
  const directory=await fs.readFile(path.join(root,'dist/resources.html'),'utf8');
  for(const record of await allResources()){
    assert.ok(groups.some(group=>new RegExp(group.categories,'i').test(record.category)),'No resource group for '+record.id);
    assert.ok(directory.includes('#resource-'+record.id),'Grouped directory omitted '+record.id);
  }
  const manifest=await readJSON('dist/build-manifest.json');
  const sitemap=await fs.readFile(path.join(root,'dist/sitemap.xml'),'utf8');
  for(const page of manifest.pages)assert.ok(sitemap.includes(`<loc>${baseline.site.origin}${baseline.site.basePath}${page}</loc>`),page);
  assert.equal((sitemap.match(/<loc>/g)??[]).length,manifest.pages.length);
  for(const file of ['index.html','search.html','series.html','other-games.html','resources.html','artwork.html'])assert.ok((await fs.readFile(path.join(root,'dist',file),'utf8')).includes(`<link rel="canonical" href="${baseline.site.origin}${baseline.site.basePath}${file}">`));
  const readme=await fs.readFile(path.join(root,'README.md'),'utf8');assert.doesNotMatch(readme,/<img|!\[|artwork-region|game-grid/);
});

test('other official game records require attributed sources and distinct identifiers',async()=>{
  const records=await otherGames();
  assert.deepEqual(validateOtherGames(records),[]);
  for(const mutate of [rows=>delete rows[0].sources[0].credit,rows=>{rows[0].sources[0].credit='   ';},rows=>{rows[0].sources[0].title='\t';},rows=>{rows[0].sources=[];},rows=>{rows[0].sources[0].url='javascript:alert(1)';},rows=>rows.push(structuredClone(rows[0]))]){
    const rows=structuredClone(records);mutate(rows);assert.ok(validateOtherGames(rows).length>0);
  }
  assert.equal(await syncOtherGames({check:true}),true);
});

test('VI follows V and other official titles are searchable with their source credits',async()=>{
  assert.deepEqual(baseline.games.map(game=>game.id),['bof1','bof2','bof3','bof4','bof5','bof6']);
  const index=await readJSON('dist/search-index.json');
  const home=await fs.readFile(path.join(root,'dist/index.html'),'utf8');
  const details=await fs.readFile(path.join(root,'dist/other-games.html'),'utf8');
  const readme=await fs.readFile(path.join(root,'README.md'),'utf8');
  assert.ok(home.indexOf('bof6/index.html')<home.indexOf('<hr><section aria-labelledby="other-games">'));
  for(const game of await otherGames()){
    assert.ok(home.includes(`id="official-${game.id}"`));
    const entry=index.find(entry=>entry.url.endsWith(`#official-${game.id}`));
    assert.equal(entry?.title,game.name);
    for(const source of game.sources){assert.ok(entry.text.includes(source.credit));assert.ok(readme.includes(source.url));assert.ok(details.includes(source.url.replaceAll('&','&amp;')));}
  }
  assert.match(readme,/Breath of Fire VI[^\n]+\n\n---\n\n## Other official Breath of Fire games/);
});

test('wide code examples provide keyboard focus and distinct accessible names',()=>{
  const html=markdown('/guide/','https://github.com/example/guide').render('```text\ncommand <input>\n```\n\n    another command\n',{});
  const blocks=[...html.matchAll(/<pre([^>]*)>/g)].map(match=>match[1]);
  assert.equal(blocks.length,2);
  for(const block of blocks){assert.match(block,/tabindex="0"/);assert.match(block,/role="region"/);}
  assert.match(blocks[0],/aria-label="Code example 1"/);assert.match(blocks[1],/aria-label="Code example 2"/);
  assert.match(html,/command &lt;input&gt;/);
});

test('calendar and URL validation rejects impossible dates and unsafe source URLs', () => {
  for (const value of ['2024-02-29', '2000-02-29', '2026-12-30']) assert.equal(isCalendarDate(value), true, value);
  for (const value of ['2026-02-29', '1900-02-29', '2026-04-31', '2026-13-01', '0000-01-01', '2026-1-01', null]) assert.equal(isCalendarDate(value), false, String(value));
  assert.equal(isHTTPURL('https://example.test/docs?q=one#two'), true);
  for (const value of ['javascript:alert(1)', 'file:///tmp/game.bin', 'https://user:secret@example.test/', 'https://example.test/a b', 'relative.md']) assert.equal(isHTTPURL(value), false, value);
});

test('schema accepts the current attributed research records and explicit release unknowns', () => {
  assert.deepEqual(validateData(baseline), []);
  const data = clone();
  const release = data.releases[0];
  for (const field of ['releaseDate','publisher','developer','serial','revision','language','executable','fileStructure','gameplayDifferences','technicalDifferences','toolCompatibility','modCompatibility','portCompatibility','decompCompatibility','notes']) release[field] = null;
  assert.deepEqual(validateData(data), []);
});

test('resource schema rejects missing attribution, false verification, invalid sources and malformed arrays', () => {
  const cases = [
    [record => delete record.license, /license/],
    [record => { record.verification = 'unverified'; }, /allowed values/],
    [record => { record.evidence = []; }, /fewer than 1/],
    [record => { record.originalUrl = 'javascript:alert(1)'; }, /http-url|pattern/],
    [record => { record.versions = 'all'; }, /must be array/],
    [record => { record.author = ''; }, /fewer than 1/],
    [record => { record.licence = 'MIT'; }, /additional properties/],
  ];
  for (const [mutate, expected] of cases) {
    const data = clone(); mutate(data.resources[0]);
    assert.match(validateData(data).join('\n'), expected);
  }
  const malformed = clone(); malformed.resources = [null, false, 'not a record'];
  assert.ok(validateData(malformed).some(error => error.includes('must be object')));
});

test('duplicate identifiers and dangling resource references fail validation', () => {
  for (const name of ['resources','releases','findings','chapters','games']) {
    const data = clone(); data[name].push(structuredClone(data[name][0]));
    assert.ok(validateData(data).some(error => error.includes(`${name}: duplicate identifier`)), name);
  }
  const data = clone(); data.resources[0].related.push('missing-project');
  assert.ok(validateData(data).some(error => error.includes('unresolved related resource missing-project')));
  data.resources[0].related = ['https://example.test/research'];
  assert.deepEqual(validateData(data), []);
  data.candidates[0].resourceId = 'missing-project';
  assert.ok(validateData(data).some(error => error.includes('unresolved resourceId')));
});

test('game registry keeps unresearched entries unpublished and paths in their own namespace', () => {
  const data = clone();
  const unresearched = data.games[0];
  unresearched.status = 'not-started';
  unresearched.guide = `${unresearched.id}/index.html`;
  assert.ok(validateData(data).some(error => error.startsWith('games/') && error.includes('must be null')));
  const wrongDirectory = clone(); wrongDirectory.games[0].directory = 'games/another-game';
  assert.ok(validateData(wrongDirectory).some(error => error.includes('directory differs from its namespace')));
  const wrongGuide = clone(); wrongGuide.games.find(game => game.guide).guide = 'another-game/index.html';
  assert.ok(validateData(wrongGuide).some(error => error.includes('guide differs from its namespace')));
});

test('schema checks real calendar dates in every dated record and requires release fields', () => {
  for (const [name, field] of [['resources','verifiedOn'], ['resources','lastUpdate'], ['releases','releaseDate'], ['findings','verifiedOn'], ['candidates','checkedOn']]) {
    const data = clone(); data[name][0][field] = '2026-02-30';
    assert.ok(validateData(data).some(error => error.includes('calendar-date')), `${name}.${field}`);
  }
  const data = clone(); data.site.updated = '2026-06-31';
  assert.ok(validateData(data).some(error => error.includes('calendar-date')));
  delete data.releases[0].notes;
  assert.ok(validateData(data).some(error => error.includes('(notes)')));
});

test('documentation validation catches section collisions, missing sources and reserved scope', () => {
  const chapters = [{id:'30000',title:'Introduction',status:'published',path:'index.md'}, {id:'30100',title:'Game Information',status:'reserved'}];
  const pages = [{file:'index.md',source:'# [30000] Introduction\n\n## [30001] Contents\n'}];
  assert.deepEqual(validateDocumentation(pages, chapters), []);
  assert.ok(validateDocumentation([...pages, {file:'other.md',source:'# [30002] Notes\n\n## [30001] Collision\n'}], chapters).some(error => error.includes('duplicate section 30001')));
  assert.ok(validateDocumentation([], chapters).some(error => error.includes('missing source')));
  assert.ok(validateDocumentation([...pages, {file:'game.md',source:'# [30101] Unregistered chapter\n'}], chapters).some(error => error.includes('reserved chapter')));
  assert.ok(validateDocumentation([{file:'index.md',source:'# [30000] Wrong title\n'}], chapters).some(error => error.includes('title differs')));
  assert.ok(validateDocumentation([{file:'index.md',source:'# [30000] Introduction\n\ntext \u2014 text\n'}], chapters).some(error => error.includes('em dash')));
});

test('source links resolve from each Markdown file and ignore code examples and website-only anchors', async () => {
  const files = new Set(['games/bof3/README.md', 'games/bof3/docs/index.md', 'LICENSE']);
  const sources = [{file:'README.md', source:'[Game](games/bof3/README.md)\n\n[License](LICENSE)\n\n```md\n[example](missing-example.md)\n```'}, {file:'games/bof3/README.md',source:'[Chapter](docs/index.md#30000)\n\n[Section](#local-section)'}];
  const check = input => validateSourceLinks(input, async file => files.has(file));
  assert.deepEqual((await check(sources)).errors, []);
  assert.ok((await check([{file:'games/bof3/README.md',source:'[Bad](docs/missing.md)'}])).errors.some(error => error.includes('missing source link')));
  assert.ok((await check([{file:'README.md',source:'[Outside](../outside.md)'}])).errors.some(error => error.includes('escapes repository')));
  assert.ok((await check([{file:'README.md',source:'![image](missing.png)'}])).errors.some(error => error.includes('missing source link')));
});

test('plain-guide HTML detection preserves comparisons and plain URL notation', () => {
  assert.equal(hasHTMLTags('BoFR_<seed>_<flags>.smc; BOF4-<NN>.DAT; geometry/<area>.bin'),false);
  assert.equal(hasHTMLTags('count < limit; value > 0; <https://example.test/>'), false);
  assert.equal(hasHTMLTags('<table><tr><td>raw</td></tr></table>'), true);
  assert.equal(hasHTMLTags('<form action="search.html">'), true);
});

test('reference validation checks anchors, media paths, Pages scope and search targets', () => {
  const base = baseline.site.basePath, origin = baseline.site.origin;
  const htmlPages = new Map([
    ['index.html', `<h1 id="30000">Intro</h1><a href="${base}master-index.html#30700">Reserved</a><img src="${base}assets/test.png" alt="test"><a href="${origin}/">Portfolio</a><code>&lt;a href="/example-code-only"&gt;</code><i data-id="30000"></i>`],
    ['master-index.html', '<h1 id="index">Index</h1><li id="30000">Intro</li><li id="30700">Reserved</li>'],
  ]);
  const files = new Set([...htmlPages.keys(), 'assets/test.png']);
  const entry = {title:'Intro',context:'Guide',text:'Scope',url:`${base}index.html#30000`};
  const inspect = (pages = htmlPages, entries = [entry]) => validateReferences({htmlPages:pages, files, entries, base, origin, chapters:[{id:'30000'}, {id:'30700'}]});
  assert.deepEqual(inspect().errors, []);
  for (const [link, expected] of [[`${base}index.html#missing`, 'missing anchor'], [`${base}missing.png`, 'missing local target'], ['/outside.html', 'escapes Pages base']]) {
    const bad = new Map(htmlPages); bad.set('index.html', `<h1 id="30000">Intro</h1><a href="${link}">bad</a>`);
    assert.ok(inspect(bad).errors.some(error => error.includes(expected)), link);
  }
  const duplicated = new Map(htmlPages); duplicated.set('index.html', '<h1 id="30000">Intro</h1><div id="30000">Duplicate</div>');
  assert.ok(inspect(duplicated).errors.some(error => error.includes('duplicate HTML id')));
  assert.ok(inspect(htmlPages, [{...entry,url:'https://example.test/'}]).errors.some(error => error.includes('search target must be local')));
  assert.ok(inspect(htmlPages, [{...entry,url:`${base}index.html#missing`}]).errors.some(error => error.includes('missing anchor')));
});

test('generated output has valid chapter navigation, search targets and a fully expanded plain guide', async () => {
  const result = await validateRepository();
  assert.deepEqual(result.errors, []);
  assert.ok(result.checked > 0);
  const guide = await fs.readFile(path.join(root, 'dist/bof3/guide.txt'), 'utf8');
  assert.doesNotMatch(guide, /<!--\s*[\w-]+\s*-->/);
  assert.equal(hasHTMLTags(guide), false);
  assert.match(guide, /Fairy Village/);
  assert.match(guide, /TECH-001/);
  assert.match(guide, /https:\/\//);
});

test('search scope is checked after dot segments are normalized',()=>{
  const base='/guide/',origin='https://example.test';
  const htmlPages=new Map([['bof1/index.html','<h1 id="10000">I</h1>'],['bof3/index.html','<h1 id="30000">III</h1>']]);
  const files=new Set(htmlPages.keys());
  const inspect=url=>validateReferences({htmlPages,files,base,origin,searchBase:base+'bof1/',searchPage:'bof1/search.html',checkPageLinks:false,entries:[{title:'Intro',context:'I',text:'Scope',url}]}).errors;
  assert.deepEqual(inspect('/guide/bof1/index.html#10000'),[]);
  for(const url of ['/guide/bof1/../bof3/index.html#30000','/guide/bof1/%2e%2e/bof3/index.html#30000'])assert.ok(inspect(url).some(error=>error.includes('escapes game search scope')));
});

test('published search data covers section numbers, filenames, projects, findings and release IDs', async () => {
  const index = JSON.parse(await fs.readFile(path.join(root, 'dist/bof3/search-index.json'), 'utf8'));
  const search = query => index.filter(entry => query.toLowerCase().split(/\s+/).every(word => `${entry.title} ${entry.text}`.toLowerCase().includes(word)));
  for (const query of ['31800', 'fairy.h', 'PixelNavigator', 'TECH-001', 'SLUS']) assert.ok(search(query).length > 0, `No indexed result for ${query}`);
  const village = search('31800').find(entry => entry.title.startsWith('[31800]'));
  assert.ok(village?.url.endsWith('fairy-village/index.html#31800'));
  const finding = search('TECH-001').find(entry => entry.context === 'Research evidence');
  assert.ok(finding?.url.endsWith('research/index.html#TECH-001'));
  for (const entry of index) assert.ok(entry.url.startsWith(`${baseline.site.basePath}bof3/`), entry.url);
});

function aggregateFixture(){
  const base='/guide/',origin='https://example.test';
  const games=[{id:'bof1',name:'Breath of Fire I',guide:'bof1/index.html'},{id:'bof3',name:'Breath of Fire III',guide:'bof3/index.html'}];
  const gameIndexes=new Map(games.map(game=>[game.id,[{title:`[${sectionNumber(game.id,600)}] Technical Specifications`,context:'Technical Specifications',url:`${base}${game.id}/technical/index.html#${sectionNumber(game.id,600)}`,text:'Memory and formats',summary:'Version-specific source observations'}]]));
  const entries=games.map(game=>({...gameIndexes.get(game.id)[0],gameId:game.id,gameName:game.name,context:`${game.name} / Technical Specifications`,keywords:game.id}));
  entries.push({title:'Website',context:'Website',url:base+'index.html',text:'The series index'},{title:'MIT license',context:'Licenses',url:base+'licenses/MIT.txt',text:'Complete terms'});
  const manifest={searchEntries:entries.length,games:games.map(game=>({id:game.id,searchEntries:1}))};
  const htmlPages=new Map([['index.html','<h1>Series</h1>'],['search.html','<h1>Search</h1>'],...games.map(game=>[`${game.id}/technical/index.html`,`<h1 id="${sectionNumber(game.id,600)}">Technical specifications</h1>`])]);
  const files=new Set([...htmlPages.keys(),'licenses/MIT.txt']);
  return {entries,games,base,origin,gameIndexes,manifest,htmlPages,files};
}

test('aggregate search validates game identity, labels, aliases and normalized namespaces',()=>{
  assert.deepEqual(validateAggregateSearch(aggregateFixture()),[]);
  const cases=[
    [entry=>{entry.gameId='bof9';},/unknown or unpublished gameId/],
    [entry=>{delete entry.gameId;},/game target is missing gameId/],
    [entry=>{entry.gameName='Breath of Fire III';},/gameName differs/],
    [entry=>{entry.context='Technical Specifications';},/context must identify its game/],
    [entry=>{entry.keywords='';},/missing game search keywords/],
    [entry=>{entry.url='/guide/bof3/technical/index.html#30600';},/escapes its game namespace/],
    [entry=>{entry.url='/guide/bof1/../bof3/technical/index.html#30600';},/escapes its game namespace/],
    [entry=>{entry.url='/guide/bof1/%2e%2e/bof3/technical/index.html#30600';},/escapes its game namespace/],
    [entry=>{entry.url='https://elsewhere.test/guide/bof1/technical/index.html#30600';},/within the website/],
  ];
  for(const [mutate,expected] of cases){
    const fixture=aggregateFixture();mutate(fixture.entries[0]);
    assert.match(validateAggregateSearch(fixture).join('\n'),expected);
  }
  const rootEntry=aggregateFixture();rootEntry.entries[2].gameName='Breath of Fire I';
  assert.match(validateAggregateSearch(rootEntry).join('\n'),/gameName requires gameId/);
  assert.match(validateAggregateSearch({...aggregateFixture(),entries:{}}).join('\n'),/must be an array/);
});

test('aggregate search rejects dropped, duplicate or stale game content and manifest counts',()=>{
  for(const mutate of [
    fixture=>fixture.entries.splice(0,1),
    fixture=>{fixture.entries[1]={...fixture.entries[0]};},
    fixture=>{fixture.entries[0].text='Stale content';},
  ]){
    const fixture=aggregateFixture();mutate(fixture);
    assert.match(validateAggregateSearch(fixture).join('\n'),/differs from game search index/);
  }
  const total=aggregateFixture();total.manifest.searchEntries--;
  assert.match(validateAggregateSearch(total).join('\n'),/stale aggregate searchEntries count/);
  const game=aggregateFixture();game.manifest.games[0].searchEntries=0;
  assert.match(validateAggregateSearch(game).join('\n'),/bof1: stale manifest searchEntries count/);
});

test('aggregate targets include valid root licenses and reject missing pages and anchors',()=>{
  const fixture=aggregateFixture();
  const inspect=entries=>validateReferences({...fixture,entries,checkPageLinks:false}).errors;
  assert.deepEqual(inspect(fixture.entries),[]);
  for(const [url,expected] of [
    ['/guide/bof1/technical/index.html#missing',/missing anchor/],
    ['/guide/bof1/missing.html',/missing local target/],
    ['/guide/licenses/missing.txt',/missing local target/],
    ['https://elsewhere.test/guide/index.html',/search target must be local/],
    ['/outside/index.html',/escapes Pages base/],
  ])assert.match(inspect([{...fixture.entries[0],url}]).join('\n'),expected);
});

test('site search preserves all game indexes, repeated chapter numbers and game aliases',async()=>{
  const index=JSON.parse(await fs.readFile(path.join(root,'dist/search-index.json'),'utf8'));
  const manifest=JSON.parse(await fs.readFile(path.join(root,'dist/build-manifest.json'),'utf8'));
  const games=baseline.games.filter(game=>game.guide);
  const gameIndexes=new Map(await Promise.all(games.map(async game=>[game.id,JSON.parse(await fs.readFile(path.join(root,'dist',game.id,'search-index.json'),'utf8'))])));
  const officialGames=await otherGames(),officialSource=await fs.readFile(path.join(root,'docs/other-games.md'),'utf8');
  const officialEntries=otherGameSearch(officialSource,officialGames,baseline.site.basePath,await illustrations());
  assert.deepEqual(validateAggregateSearch({entries:index,games,base:baseline.site.basePath,origin:baseline.site.origin,gameIndexes,officialGames,officialEntries,manifest}),[]);
  assert.ok(manifest.pages.includes('search.html'));
  const chapters=index.filter(entry=>/^\[[1-6]0600\]/.test(entry.title));
  assert.equal(chapters.length,games.length);
  assert.equal(new Set(chapters.map(entry=>entry.title.match(/^\[(\d{5})\]/)[1])).size,games.length);
  assert.deepEqual(chapters.map(entry=>entry.gameId).sort(),games.map(game=>game.id).sort());
  const search=query=>index.filter(entry=>query.toLowerCase().split(/\s+/).every(word=>[entry.title,entry.context,entry.text,entry.keywords??''].join(' ').toLowerCase().includes(word)));
  const aliases={bof1:['BoF1','BoFI','Breath of Fire 1'],bof2:['BoF2','BoFII','Breath of Fire 2'],bof3:['BoF3','BoFIII','Breath of Fire 3'],bof4:['BoF4','BoFIV','Breath of Fire 4'],bof5:['BoF5','BoFV','Breath of Fire 5'],bof6:['BoF6','BoFVI','Breath of Fire 6']};
  for(const game of games){
    const id=sectionNumber(game.id,600);
    const exact=chapters.filter(entry=>entry.title.startsWith(`[${id}]`));
    assert.equal(exact.length,1,'Missing unique section '+id);
    assert.equal(exact[0].gameId,game.id);
    assert.equal(new URL(exact[0].url,baseline.site.origin).hash,'#'+id);
    for(const alias of aliases[game.id])assert.ok(search(alias+' '+id).some(entry=>entry.gameId===game.id&&entry.title.startsWith(`[${id}]`)),'Missing alias '+alias);
  }
});

test('site search includes complete credits, changelog content and both full license texts',async()=>{
  const index=JSON.parse(await fs.readFile(path.join(root,'dist/search-index.json'),'utf8'));
  const normalize=text=>text.replace(/\s+/g,' ').trim();
  const pageText=(gameId,file)=>normalize(index.filter(entry=>entry.gameId===gameId&&new URL(entry.url,baseline.site.origin).pathname===`${baseline.site.basePath}${gameId}/${file}`).map(entry=>entry.text).join(' '));
  for(const game of baseline.games.filter(game=>game.guide)){
    const chapters=await readGameJSON('data/chapters.json',game.id);
    const credits=chapters.find(chapter=>chapter.id===sectionNumber(game.id,2900)).path.replace(/\.md$/,'.html');
    const text=pageText(game.id,credits);
    for(const record of await resources(game.id)){
      assert.ok(text.includes(normalize(record.author)),game.id+' credits omit '+record.author);
      assert.ok(text.includes(normalize(record.name)),game.id+' credits omit '+record.name);
    }
  }
  const chapters=await readGameJSON('data/chapters.json','bof3');
  const revision=chapters.find(chapter=>chapter.id==='33000').path.replace(/\.md$/,'.html');
  const history=pageText('bof3',revision);
  const changes=await fs.readFile(path.join(root,'CHANGELOG.md'),'utf8');
  for(const token of new MarkdownIt().parse(changes,{}).filter(token=>token.type==='inline')){
    const expected=normalize((token.children??[]).filter(child=>['text','code_inline'].includes(child.type)).map(child=>child.content).join(''));
    if(expected)assert.ok(history.includes(expected),'Changelog search omits '+expected);
  }
  for(const file of ['MIT.txt','CC-BY-4.0.txt']){
    const entry=index.find(entry=>entry.url===`${baseline.site.basePath}licenses/${file}`);
    assert.ok(entry,'Missing full license '+file);
    assert.equal(entry.gameId,undefined);
    assert.equal(entry.text,await fs.readFile(path.join(root,'LICENSES',file),'utf8'));
  }
});
