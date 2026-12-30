import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import MarkdownIt from 'markdown-it';
import {root, readJSON, readGameJSON, gameDirectory, walk, findings, resources} from '../scripts/lib.mjs';

const games=(await readJSON('data/games.json')).filter(game=>game.guide);
const escapePattern=value=>value.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const parser=new MarkdownIt({html:true});

test('canonical section numbers are five digits and unique across all six games',async()=>{
  const seen=new Map(),registered=new Set();
  assert.equal(games.length,6);
  for(const game of games){
    const prefix=game.id.slice(3),sourceRoot=path.join(gameDirectory(game.id),'docs');
    let count=0;
    for(const file of await walk(sourceRoot,'.md')){
      const tokens=parser.parse(await fs.readFile(file,'utf8'),{});
      for(let index=0;index<tokens.length;index++){
        if(tokens[index].type!=='heading_open')continue;
        const id=tokens[index+1]?.content.match(/^\[(\d+)\]/)?.[1];
        if(!id)continue;
        assert.match(id,/^[1-6]\d{4}$/,file+' has an invalid canonical section');
        assert.equal(id[0],prefix,file+' section belongs to another game');
        assert.ok(!seen.has(id),`${id} collides between ${seen.get(id)} and ${file}`);
        seen.set(id,file);count++;
      }
    }
    assert.ok(count>0,game.id+' has no canonical sections');
    for(const chapter of await readGameJSON('data/chapters.json',game.id)){
      assert.match(chapter.id,new RegExp('^'+prefix+'\\d{4}$'),game.id+' chapter prefix');
      assert.ok(!registered.has(chapter.id),'Duplicate registered chapter '+chapter.id);
      registered.add(chapter.id);
      if(chapter.path)assert.equal(seen.get(chapter.id),path.join(sourceRoot,...chapter.path.split('/')),game.id+' chapter target');
    }
  }
});

test('each complete guide contains its numbered source sections once with unique HTML anchors',async()=>{
  for(const game of games){
    const html=await fs.readFile(path.join(root,'dist',game.id,'guide.html'),'utf8');
    const sourceRoot=path.join(gameDirectory(game.id),'docs');
    const files=(await walk(sourceRoot,'.md')).filter(file=>!['master-index.md','search.md'].includes(path.relative(sourceRoot,file).replaceAll('\\','/')));
    const expected=(await Promise.all(files.map(async file=>{
      const tokens=parser.parse(await fs.readFile(file,'utf8'),{});
      return tokens.flatMap((token,index)=>token.type==='heading_open'&&tokens[index+1]?.content.match(/^\[(\d{5})\]/)?.[1]?[tokens[index+1].content.match(/^\[(\d{5})\]/)[1]]:[]);
    }))).flat();
    assert.ok(expected.length>0,game.id+' has no numbered content');
    const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(match=>match[1]);
    assert.equal(new Set(ids).size,ids.length,game.id+' duplicates an HTML id');
    for(const id of expected)assert.equal(ids.filter(value=>value===id).length,1,`${game.id}:${id}`);
    assert.match(html,new RegExp('<title>[^<]*'+escapePattern(game.name),'i'),game.id+' title must identify its game');
    const technicalId=String(Number(game.id.slice(3))*10000+600);
    assert.ok(ids.includes(technicalId),game.id+' omitted its own Technical Specifications anchor');
    for(const [,href]of html.matchAll(/\bhref="(#[^"]+)"/g))assert.ok(ids.includes(decodeURIComponent(href.slice(1))),`${game.id} missing complete-guide anchor ${href}`);
  }
});

test('plain guides identify all six games and provide searchable contents and chapters',async()=>{
  for(const game of games){
    const text=await fs.readFile(path.join(root,'dist',game.id,'guide.txt'),'utf8');
    const chapters=(await readGameJSON('data/chapters.json',game.id)).filter(chapter=>chapter.path);
    assert.ok(text.toUpperCase().includes(game.name.toUpperCase()),game.id+' plain guide identity');
    assert.match(text,/\bcontents\b/i,game.id+' lacks contents');
    assert.doesNotMatch(text,/<!--\s*[\w-]+\s*-->/,game.id+' has unresolved content placeholders');
    for(const chapter of chapters){
      assert.ok(text.includes(chapter.id),`${game.id} plain guide omitted ${chapter.id}`);
      assert.ok(text.includes(chapter.title),`${game.id} plain guide omitted ${chapter.title}`);
    }
    assert.match(text,/https:\/\//,game.id+' lacks source references');
  }
});

test('plain guides retain every source record, complete finding observations, URLs and resource credits',async()=>{
  const normalize=value=>value.replace(/\s+/gu,' ').trim();
  for(const game of games){
    const [text,evidence,references,releases]=await Promise.all([
      fs.readFile(path.join(root,'dist',game.id,'guide.txt'),'utf8'),
      findings(game.id),
      resources(game.id),
      readGameJSON('data/releases/releases.json',game.id),
    ]);
    const normalized=normalize(text);
    for(const record of [...evidence,...references,...releases]){
      assert.ok(normalized.includes(record.id),`${game.id} plain guide omitted record ${record.id}`);
    }
    for(const finding of evidence){
      assert.ok(normalized.includes(normalize(finding.observation)),`${game.id} plain guide changed or truncated ${finding.id} observation`);
      for(const url of Array.isArray(finding.source)?finding.source:[finding.source]){
        assert.ok(normalized.includes(url),`${game.id} plain guide omitted ${finding.id} source ${url}`);
      }
    }
    for(const resource of references){
      assert.ok(normalized.includes(normalize(resource.author)),`${game.id} plain guide omitted ${resource.id} credit`);
    }
  }
});
