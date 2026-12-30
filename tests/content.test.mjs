import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {root, gameRoot, readJSON, readGameJSON, walk, resources, findings, markdown} from '../scripts/lib.mjs';
import {isCalendarDate, isHTTPURL, validateData, validateDocumentation, validateReferences, validateSourceLinks, hasHTMLTags, validateRepository} from '../scripts/validate.mjs';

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
  const unresearched = data.games.find(game => game.status === 'not-started');
  assert.ok(unresearched, 'Expected an explicitly unresearched game in the current foundation');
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
  const chapters = [{id:'0000',title:'Introduction',status:'published',path:'index.md'}, {id:'0100',title:'Game Information',status:'reserved'}];
  const pages = [{file:'index.md',source:'# [0000] Introduction\n\n## [0001] Contents\n'}];
  assert.deepEqual(validateDocumentation(pages, chapters), []);
  assert.ok(validateDocumentation([...pages, {file:'other.md',source:'# [0002] Notes\n\n## [0001] Collision\n'}], chapters).some(error => error.includes('duplicate section 0001')));
  assert.ok(validateDocumentation([], chapters).some(error => error.includes('missing source')));
  assert.ok(validateDocumentation([...pages, {file:'game.md',source:'# [0101] Unregistered chapter\n'}], chapters).some(error => error.includes('reserved chapter')));
  assert.ok(validateDocumentation([{file:'index.md',source:'# [0000] Wrong title\n'}], chapters).some(error => error.includes('title differs')));
  assert.ok(validateDocumentation([{file:'index.md',source:'# [0000] Introduction\n\ntext \u2014 text\n'}], chapters).some(error => error.includes('em dash')));
});

test('source links resolve from each Markdown file and ignore code examples and website-only anchors', async () => {
  const files = new Set(['games/bof3/README.md', 'games/bof3/docs/index.md', 'LICENSE']);
  const sources = [{file:'README.md', source:'[Game](games/bof3/README.md)\n\n[License](LICENSE)\n\n```md\n[example](missing-example.md)\n```'}, {file:'games/bof3/README.md',source:'[Chapter](docs/index.md#0000)\n\n[Section](#local-section)'}];
  const check = input => validateSourceLinks(input, async file => files.has(file));
  assert.deepEqual((await check(sources)).errors, []);
  assert.ok((await check([{file:'games/bof3/README.md',source:'[Bad](docs/missing.md)'}])).errors.some(error => error.includes('missing source link')));
  assert.ok((await check([{file:'README.md',source:'[Outside](../outside.md)'}])).errors.some(error => error.includes('escapes repository')));
  assert.ok((await check([{file:'README.md',source:'![image](missing.png)'}])).errors.some(error => error.includes('missing source link')));
});

test('plain-guide HTML detection preserves comparisons and plain URL notation', () => {
  assert.equal(hasHTMLTags('count < limit; value > 0; <https://example.test/>'), false);
  assert.equal(hasHTMLTags('<table><tr><td>raw</td></tr></table>'), true);
  assert.equal(hasHTMLTags('<form action="search.html">'), true);
});

test('reference validation checks anchors, media paths, Pages scope and search targets', () => {
  const base = baseline.site.basePath, origin = baseline.site.origin;
  const htmlPages = new Map([
    ['index.html', `<h1 id="0000">Intro</h1><a href="${base}master-index.html#0700">Reserved</a><img src="${base}assets/test.png" alt="test"><a href="${origin}/">Portfolio</a><code>&lt;a href="/example-code-only"&gt;</code><i data-id="0000"></i>`],
    ['master-index.html', '<h1 id="index">Index</h1><li id="0000">Intro</li><li id="0700">Reserved</li>'],
  ]);
  const files = new Set([...htmlPages.keys(), 'assets/test.png']);
  const entry = {title:'Intro',context:'Guide',text:'Scope',url:`${base}index.html#0000`};
  const inspect = (pages = htmlPages, entries = [entry]) => validateReferences({htmlPages:pages, files, entries, base, origin, chapters:[{id:'0000'}, {id:'0700'}]});
  assert.deepEqual(inspect().errors, []);
  for (const [link, expected] of [[`${base}index.html#missing`, 'missing anchor'], [`${base}missing.png`, 'missing local target'], ['/outside.html', 'escapes Pages base']]) {
    const bad = new Map(htmlPages); bad.set('index.html', `<h1 id="0000">Intro</h1><a href="${link}">bad</a>`);
    assert.ok(inspect(bad).errors.some(error => error.includes(expected)), link);
  }
  const duplicated = new Map(htmlPages); duplicated.set('index.html', '<h1 id="0000">Intro</h1><div id="0000">Duplicate</div>');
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

test('published search data covers section numbers, filenames, projects, findings and release IDs', async () => {
  const index = JSON.parse(await fs.readFile(path.join(root, 'dist/bof3/search-index.json'), 'utf8'));
  const search = query => index.filter(entry => query.toLowerCase().split(/\s+/).every(word => `${entry.title} ${entry.text}`.toLowerCase().includes(word)));
  for (const query of ['1800', 'fairy.h', 'PixelNavigator', 'TECH-001', 'SLUS']) assert.ok(search(query).length > 0, `No indexed result for ${query}`);
  const village = search('1800').find(entry => entry.title.startsWith('[1800]'));
  assert.ok(village?.url.endsWith('fairy-village/index.html#1800'));
  const finding = search('TECH-001').find(entry => entry.context === 'Research evidence');
  assert.ok(finding?.url.endsWith('research/index.html#TECH-001'));
  for (const entry of index) assert.ok(entry.url.startsWith(`${baseline.site.basePath}bof3/`), entry.url);
});
