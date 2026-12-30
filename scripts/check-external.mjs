import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {root, readJSON, walk, allResources} from './lib.mjs';

const pause = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds));
const decodeHTML = value => value.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'").replace(/&#(\d+);/g, (_, number) => String.fromCodePoint(Number(number)));
export function classifyHTTP(status) {
  if (status >= 200 && status < 300) return 'verified';
  if ([404,410].includes(status)) return 'missing';
  if ([401,403,407,429,451].includes(status)) return 'access-blocked';
  if ([408,425].includes(status) || status >= 500) return 'transient';
  return 'review-needed';
}

export async function discoverLinks() {
  const destinations = new Map();
  const site = await readJSON('data/site.json');
  const add = (value, source) => {
    try {
      const url = new URL(decodeHTML(value));
      if (!['http:','https:'].includes(url.protocol)) return;
      // Pages canonical/deployment targets are local build outputs, not external resources.
      if (url.origin === site.origin && url.pathname.startsWith(site.basePath)) return;
      url.hash = '';
      const key = url.href;
      if (!destinations.has(key)) destinations.set(key, new Set());
      destinations.get(key).add(source);
    } catch {}
  };
  for (const file of await walk(path.join(root, 'dist'), '.html')) {
    const html = await fs.readFile(file, 'utf8');
    for (const match of html.matchAll(/\bhref\s*=\s*["'](https?:\/\/[^"']+)["']/gi)) add(match[1], path.relative(root, file).replaceAll('\\','/'));
  }
  for (const record of await allResources()) {
    for (const field of ['canonicalUrl','originalUrl','evidence']) {
      for (const value of [record[field]].flat()) if (typeof value === 'string') add(value, `resource:${record.id}:${field}`);
    }
  }
  const sourcePrefix = `${site.repository}/blob/main/`;
  const links = await Promise.all([...destinations].map(async ([url,sources]) => {
    // Current-branch source links are checked against the workspace before publication.
    // New source files need not exist on GitHub until the authorized push completes.
    if(url.startsWith(sourcePrefix)) {
      try {
        const target = path.resolve(root,decodeURIComponent(url.slice(sourcePrefix.length).split('?')[0]));
        if(target.startsWith(root+path.sep)&&(await fs.stat(target)).isFile())return null;
      } catch { /* Missing local sources still receive an external availability check. */ }
    }
    return {url,sources:[...sources].sort()};
  }));
  return links.filter(Boolean).sort((a,b)=>a.url.localeCompare(b.url));
}

export async function checkURL(url, {timeout = 12000, retries = 1, delay = 700, fetchImpl = fetch} = {}) {
  if (/\.(?:mp3|ogg|oga|opus|wav|flac|m4a|aac|mid|midi)(?:$|\?)/i.test(url)) return {url,result:'skipped-media',status:null,attempts:0,reason:'Audio payloads are not retrieved by the documentation link checker.'};
  let outcome;
  for (let attempt = 1; attempt <= retries + 1; attempt++) {
    let current = url;
    const redirects = [];
    const controller = new AbortController();
    const timer = setTimeout(()=>controller.abort(), timeout);
    try {
      let response;
      for (let redirect = 0; redirect <= 5; redirect++) {
        response = await fetchImpl(current, {method:'GET',redirect:'manual',signal:controller.signal,headers:{'User-Agent':'BreathOfFireKnowledgeBase-link-check/0.1 (+https://github.com/ChimeraGaming/BreathOfFireKnowledgeBase)','Accept':'text/html, text/plain, application/json;q=0.9, */*;q=0.1'}});
        await response.body?.cancel();
        if ([301,302,303,307,308].includes(response.status)) {
          const location = response.headers.get('location');
          if (!location) break;
          if (redirect === 5) throw new Error('More than five redirects');
          const next = new URL(location, current);
          if (!['http:','https:'].includes(next.protocol)) throw new Error('Unsupported redirect protocol');
          if (/\.(?:mp3|ogg|oga|opus|wav|flac|m4a|aac|mid|midi)(?:$|\?)/i.test(next.href)) return {url,canonicalUrl:next.href,result:'skipped-media',status:response.status,attempts:attempt,redirects,reason:'Redirect points to an audio payload; payload was not requested.'};
          redirects.push({status:response.status,from:current,to:next.href});
          current = next.href;
        } else break;
      }
      const result = classifyHTTP(response.status);
      outcome = {url,canonicalUrl:current,result,status:response.status,attempts:attempt,redirects,reason:result === 'verified' ? 'HTTP availability check only; page content, fragments, downloads and technical claims require separate review.' : result === 'missing' ? 'Endpoint returned 404/410; retry confirms only this dated observation.' : result === 'access-blocked' ? 'Authentication, access policy or rate limit prevents automated verification.' : 'Server response requires review.'};
    } catch (error) {
      outcome = {url,canonicalUrl:current,result:'transient',status:null,attempts:attempt,redirects,reason:error.name === 'AbortError' ? `Request exceeded ${timeout} ms` : String(error.message)};
    } finally { clearTimeout(timer); }
    if (!['missing','transient'].includes(outcome.result) || attempt > retries) return outcome;
    await pause(delay);
  }
  return outcome;
}

export async function checkAll({incremental = false} = {}) {
  const links = await discoverLinks();
  const checks = new Array(links.length);
  let previous;
  if (incremental) {
    try { previous = JSON.parse(await fs.readFile(path.join(root,'.cache/external-links.json'),'utf8')); } catch {}
  }
  const cached = new Map((previous?.checks ?? []).map(check=>[check.url,check]));
  let requested = 0;
  let cursor = 0;
  const requestedConcurrency = Number(process.env.LINK_CONCURRENCY ?? 4);
  if (!Number.isInteger(requestedConcurrency) || requestedConcurrency < 1) throw new Error('LINK_CONCURRENCY must be a positive integer.');
  const concurrency = Math.min(4, requestedConcurrency);
  await Promise.all(Array.from({length:concurrency}, async () => {
    while (cursor < links.length) {
      const position = cursor++;
      const link = links[position];
      const existing = cached.get(link.url);
      if (existing && ['verified','access-blocked','skipped-media'].includes(existing.result)) {
        checks[position] = {...existing,sources:link.sources,checkedAt:existing.checkedAt ?? previous.checkedAt,reused:true};
      } else {
        requested++;
        checks[position] = {...await checkURL(link.url),sources:link.sources,checkedAt:new Date().toISOString(),reused:false};
      }
      if ((position + 1) % 25 === 0) console.log(`Checked ${position + 1}/${links.length} external destinations`);
    }
  }));
  const counts = Object.fromEntries(['verified','missing','access-blocked','transient','review-needed','skipped-media'].map(label => [label,checks.filter(check=>check.result===label).length]));
  const report = {checkedAt:new Date().toISOString(),method:'GET with redirects, 12-second whole-attempt timeout, one retry for 404/410 and transient failures, concurrency up to four. Response bodies are cancelled. URL fragments are not fetched. Internal deployment/canonical targets, existing workspace files linked through this repository main branch, and unverified candidate ledgers are excluded. Source links are validated locally. Incremental mode preserves earlier verified/blocked/media observations with their original dates; missing/transient/review-needed and new destinations are requested again.',incremental,requested,reused:links.length-requested,counts,total:links.length,checks};
  await fs.mkdir(path.join(root,'.cache'),{recursive:true});
  await fs.writeFile(path.join(root,'.cache/external-links.json'),JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({report:'.cache/external-links.json',total:links.length,requested,reused:links.length-requested,...counts}));
  if (counts.missing) process.exitCode = 1;
  return report;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) await checkAll({incremental:process.argv.includes('--incremental')});
