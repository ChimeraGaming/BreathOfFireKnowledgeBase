import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {root,walk} from '../scripts/lib.mjs';
import {pageDescription} from '../scripts/head.mjs';

test('page descriptions use the opening text and stay within the length limit',()=>{
  const html='<h1>Fishing</h1><p>Short.</p><p>Rods &amp; lures differ between the <a href="#x">first two</a> releases of the game.</p>';
  assert.equal(pageDescription('[31900] Fishing',html,'Breath of Fire III'),'Fishing - Breath of Fire III. Rods & lures differ between the first two releases of the game.');
  const long=pageDescription('Fishing',`<p>${'word '.repeat(80)}</p>`,'Breath of Fire III');
  assert.ok(long.length<=156&&long.endsWith('word...'));
  assert.equal(pageDescription('Fishing','','Breath of Fire III'),'Fishing - Breath of Fire III.');
});

test('every published page has its own description, link preview and site icon',async()=>{
  const files=(await walk(path.join(root,'dist'))).filter(file=>file.endsWith('.html')&&!file.endsWith('404.html'));
  const seen=new Map();
  for(const file of files){
    const html=await fs.readFile(file,'utf8');
    const description=html.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(description,`No description in ${file}`);
    assert.ok(!seen.has(description),`${file} repeats the description of ${seen.get(description)}`);
    seen.set(description,file);
    for(const property of ['og:title','og:description','og:url'])assert.match(html,new RegExp(`<meta property="${property}" content="[^"]+"`),file);
    assert.match(html,/<link rel="icon" href="[^"]*assets\/icon\.svg/,file);
    assert.doesNotMatch(html,/<aside class="sidebar">/,file);
  }
  await fs.access(path.join(root,'dist/assets/icon.svg'));
});
