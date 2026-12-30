import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {createStaticServer} from '../scripts/serve.mjs';
import {checkURL, classifyHTTP} from '../scripts/check-external.mjs';

test('static preview honors project base, HEAD, missing paths and traversal boundaries', async t => {
  const cache = path.resolve(import.meta.dirname,'../.cache');
  await fs.mkdir(cache,{recursive:true});
  const fixture = await fs.mkdtemp(path.join(cache,'server-fixture-'));
  await fs.mkdir(path.join(fixture,'chapter'));
  await fs.writeFile(path.join(fixture,'index.html'),'<h1>Guide</h1>');
  await fs.writeFile(path.join(fixture,'chapter/index.html'),'<h1>Chapter</h1>');
  const server = await createStaticServer({directory:fixture,base:'/guide/'});
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  t.after(async()=>{
    await new Promise(resolve=>server.close(resolve));
    const relative = path.relative(cache,path.resolve(fixture));
    assert.ok(relative.startsWith('server-fixture-') && !relative.includes(path.sep));
    await fs.rm(fixture,{recursive:true});
  });
  const address = `http://127.0.0.1:${server.address().port}`;
  const redirect = await fetch(address+'/',{redirect:'manual'});
  assert.equal(redirect.status,302);
  assert.equal(redirect.headers.get('location'),'/guide/');
  assert.equal(await (await fetch(address+'/guide/')).text(),'<h1>Guide</h1>');
  const head = await fetch(address+'/guide/index.html',{method:'HEAD'});
  assert.equal(head.status,200);
  assert.equal(head.headers.get('content-type'),'text/html; charset=utf-8');
  assert.equal(await head.text(),'');
  assert.equal((await fetch(address+'/guide/chapter/')).status,200);
  assert.equal((await fetch(address+'/guide/missing.html')).status,404);
  assert.equal((await fetch(address+'/README.md')).status,404);
  assert.equal((await fetch(address+'/guide/%2e%2e%2fREADME.md')).status,400);
  assert.equal((await fetch(address+'/guide/%5cREADME.md')).status,400);
  assert.equal((await fetch(address+'/guide/%00')).status,400);
  assert.equal((await fetch(address+'/guide/',{method:'POST'})).status,405);
  for (const base of ['//evil/','//','/guide//chapter/','/guide//']) {
    await assert.rejects(createStaticServer({directory:fixture,base}),/base path/);
  }
});

test('link result classes distinguish missing resources from blocked or transient servers',()=>{
  assert.equal(classifyHTTP(200),'verified');
  assert.equal(classifyHTTP(404),'missing');
  assert.equal(classifyHTTP(410),'missing');
  assert.equal(classifyHTTP(403),'access-blocked');
  assert.equal(classifyHTTP(429),'access-blocked');
  assert.equal(classifyHTTP(503),'transient');
  assert.equal(classifyHTTP(400),'review-needed');
});

test('link checker follows redirects, retries missing responses, and bounds redirect loops',async()=>{
  const requested=[];
  const followed=await checkURL('https://example.test/old',{delay:0,fetchImpl:async url=>{
    requested.push(url);
    return url.endsWith('/old') ? new Response(null,{status:302,headers:{location:'/new'}}) : new Response('ok',{status:200});
  }});
  assert.equal(followed.result,'verified');
  assert.equal(followed.canonicalUrl,'https://example.test/new');
  assert.equal(followed.redirects.length,1);
  assert.deepEqual(requested,['https://example.test/old','https://example.test/new']);
  let attempts=0;
  const missing=await checkURL('https://example.test/missing',{delay:0,fetchImpl:async()=>{attempts++;return new Response(null,{status:404});}});
  assert.equal(missing.result,'missing');
  assert.equal(attempts,2);
  const loop=await checkURL('https://example.test/loop',{delay:0,retries:0,fetchImpl:async()=>new Response(null,{status:302,headers:{location:'/loop'}})});
  assert.equal(loop.result,'transient');
  assert.match(loop.reason,/five redirects/);
});

test('link checker skips audio payloads and does not retry access blocks',async()=>{
  let attempts=0;
  const fetchImpl=async()=>{attempts++;return new Response(null,{status:403});};
  const blocked=await checkURL('https://example.test/guide',{delay:0,fetchImpl});
  assert.equal(blocked.result,'access-blocked');
  assert.equal(attempts,1);
  const audio=await checkURL('https://example.test/song.mp3',{fetchImpl});
  assert.equal(audio.result,'skipped-media');
  assert.equal(attempts,1);
});
