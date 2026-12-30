import {test,expect} from '@playwright/test';
import fs from 'node:fs/promises';
import path from 'node:path';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const axePath = require.resolve('axe-core/axe.min.js');
const games=JSON.parse(await fs.readFile(new URL('../data/games.json',import.meta.url),'utf8'));
const otherGames=JSON.parse(await fs.readFile(new URL('../data/other-games.json',import.meta.url),'utf8'));
const artwork=JSON.parse(await fs.readFile(new URL('../data/artwork.json',import.meta.url),'utf8'));
const pageErrors = new WeakMap();
test('other official games follow the main series and are available in site search',async({page,baseURL})=>{
  const seriesURL=new URL('../',baseURL);
  await page.goto(new URL('index.html',seriesURL).href);
  await expect(page.locator('#game-index > li').last()).toContainText('Breath of Fire VI');
  await expect(page.locator('#other-game-index > li')).toHaveCount(otherGames.length);
  expect(await page.locator('#other-games').evaluate(heading=>heading.parentElement.previousElementSibling.tagName)).toBe('HR');
  await page.locator('#other-game-index a').first().click();
  await expect(page).toHaveURL(new URL('other-games.html',seriesURL).href);
  await expect(page.locator('main h1')).toHaveText('Other official Breath of Fire games');
  for(const game of otherGames){
    const url=new URL('search.html',seriesURL);url.searchParams.set('q',game.name);
    await page.goto(url.href);
    const result=page.locator(`#search-results a[href$="#official-${game.id}"]`);
    await expect(result).toHaveText(game.name);
    await result.click();
    await expect(page.locator(`#official-${game.id}`)).toBeInViewport();
  }
});
test.beforeEach(async({page})=>{
  const errors=[];
  pageErrors.set(page,errors);
  page.on('pageerror',error=>errors.push(error.message));
});
test.afterEach(async({page})=>expect(pageErrors.get(page)).toEqual([]));

test('artwork selector preserves real regional references and falls back to Japanese',async({page,baseURL})=>{
  await page.goto(new URL('../index.html',baseURL).href);
  const selector=page.getByLabel('Artwork',{exact:true});
  await expect(selector).toHaveValue('japanese');
  for(const region of ['north-american','european','japanese']){
    await selector.selectOption(region);
    for(const game of games){
      const record=artwork.find(record=>record.gameId===game.id&&record.region===region)??artwork.find(record=>record.gameId===game.id&&record.region==='japanese');
      const card=page.locator(`[data-game-card="${game.id}"]`);
      await expect(card.locator('[data-art-source]')).toHaveAttribute('href',record.sourcePage);
      await expect(card.locator('[data-art-caption]')).toContainText(record.platform+' / '+record.year);
      if(record.usage==='link-only')await expect(card.locator('[data-art-frame] img')).toHaveCount(0);
      else {const img=card.locator('[data-art-frame] img');await expect(img).toHaveAttribute('alt',new RegExp(game.name));}
    }
  }
  await selector.selectOption('north-american');
  const frame=page.locator('[data-art-frame]').first();
  await frame.locator('img').evaluate(img=>img.dispatchEvent(new Event('error')));
  await expect(frame.locator('img')).toHaveAttribute('data-artwork-region','japanese');
  await expect(page.locator('[data-art-caption]').first()).toContainText('Showing Japanese');
  await frame.evaluate(element=>{const img=document.createElement('img');img.dataset.artworkRegion='japanese';element.replaceChildren(img);img.dispatchEvent(new Event('error'));});
  await expect(frame).toContainText('Image unavailable');
  for(const link of await page.getByRole('navigation',{name:'Research and resources'}).getByRole('link').all()){
    const href=await link.getAttribute('href');
    const response=await page.request.get(new URL(href,page.url()).href);expect(response.ok()).toBe(true);
  }
});

test('game grid adapts from six to three, two and one column without page overflow',async({page,baseURL})=>{
  for(const [width,columns] of [[1560,6],[1024,3],[768,3],[390,2],[320,1]]){
    await page.setViewportSize({width,height:900});await page.goto(new URL('../index.html',baseURL).href);
    const actual=await page.locator('#game-index').evaluate(grid=>getComputedStyle(grid).gridTemplateColumns.split(' ').length);expect(actual).toBe(columns);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  }
});

test('series index links each researched game to its own guide',async({page,baseURL},testInfo)=>{
  const seriesURL=new URL('../index.html',baseURL).href;
  await page.goto(seriesURL);
  await expect(page.locator('main h1')).toHaveText('Breath of Fire Knowledge Base');
  await expect(page.getByRole('heading',{level:2,name:'Browse the games',exact:true})).toBeVisible();
  const entries=page.locator('ul#game-index > li');
  await expect(entries).toHaveCount(games.length);
  const covers=entries.locator('.art-frame img');
  await expect(covers).toHaveCount(games.length);
  // Live image checks run locally; CI avoids depending on external image hosts.
  for(const cover of process.env.CI?[]:await covers.all()){
    await cover.scrollIntoViewIfNeeded();
    await expect.poll(()=>cover.evaluate(img=>img.complete&&img.naturalWidth>0),{timeout:20000}).toBe(true);
  }
  await page.evaluate(()=>scrollTo(0,0));
  const mapTable=page.getByRole('table',{name:'Map editors by game'});
  await expect(mapTable.getByRole('columnheader')).toHaveText(['Game','Map editor','Description']);
  await expect(mapTable.getByRole('row')).toHaveCount(games.length+1);
  await expect(mapTable.getByRole('link',{name:'BOF3 Tools / Studio',exact:true})).toHaveAttribute('href','https://github.com/raulcorreia7/bof3-tools');
  await expect(mapTable.getByRole('row').filter({hasText:'bof4-recomp field editor'})).toContainText('inside the native port');
  for(let i=0;i<games.length;i++) {
    const entry=entries.nth(i);
    await expect(entry.locator('.game-card-title')).toHaveText(games[i].name);
    await expect(entry.locator('p').first()).toHaveText(/\S/);
    await expect(entry.getByRole('link',{name:games[i].name,exact:true})).toHaveCount(games[i].guide?1:0);
    if(games[i].guide) await expect(entry.getByRole('link',{name:games[i].name,exact:true})).toHaveAttribute('href',new URL('../'+games[i].guide,baseURL).pathname);
    else await expect(entry).toContainText('No guide published');
  }
  const guide=entries.nth(2).getByRole('link',{name:games[2].name,exact:true});
  await expect(guide).toHaveAttribute('href',new URL('index.html',baseURL).pathname);
  await guide.click();
  await expect(page.locator('main h1')).toContainText('[0000]');
  await page.locator('.utility-bar').getByRole('link',{name:'Series index',exact:true}).click();
  await expect(page.locator('#game-index')).toBeVisible();
  await page.addScriptTag({path:axePath});
  const violations=await page.evaluate(async()=>{
    const result=await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}});
    return result.violations.map(item=>({id:item.id,nodes:item.nodes.map(node=>node.target)}));
  });
  expect(violations).toEqual([]);
  await fs.mkdir(path.resolve('.cache/previews'),{recursive:true});
  await page.screenshot({path:path.resolve(`.cache/previews/${testInfo.project.name}-series.png`)});
});

test('master and chapter navigation reach stable section anchors',async({page})=>{
  await page.goto('index.html');
  await page.locator('.utility-bar').getByRole('link',{name:'Master index',exact:true}).click();
  await page.locator('main .master-index li[id="1800"] a').click();
  await expect(page.locator('main h1')).toContainText('[1800]');
  await expect(page).toHaveURL(/fairy-village\/index\.html#1800$/);
  const contents=page.getByRole('navigation',{name:'Chapter contents'});
  const href=await contents.getByRole('link').first().getAttribute('href');
  await contents.getByRole('link').first().click();
  expect(new URL(page.url()).hash).toBe(href);
  expect(await page.evaluate(hash=>Boolean(document.getElementById(hash.slice(1))),href)).toBe(true);
  await page.getByRole('navigation',{name:'Page navigation'}).getByRole('link',{name:'Back to master index'}).click();
  await expect(page.locator('main .master-index')).toBeVisible();
});

test('search resolves bracketed section numbers, subject names, and empty results',async({page})=>{
  await page.goto('search.html?q=%5B1800%5D');
  await expect(page.locator('#search-status')).toContainText(/\d+ results? for/);
  const result=page.locator('#search-results a').filter({hasText:'[1800]'}).first();
  await expect(result).toBeVisible();
  await result.click();
  await expect(page).toHaveURL(/fairy-village\/index\.html#1800$/);
  await page.goto('search.html?q=Fairy%20Village');
  await expect(page.locator('#search-results a').first()).toContainText(/Fairy Village/i);
  await page.locator('#search-query').fill('zz-no-matching-bof3-resource-91827');
  await expect(page.locator('#search-status')).toContainText('0 results');
  await expect(page.locator('#search-results li')).toHaveCount(0);
  await page.locator('#search-query').fill('');
  await expect(page.locator('#search-status')).toContainText('Enter a section number');
});

test('search index failure gives a usable retry and index message',async({page})=>{
  await page.route('**/search-index.json',route=>route.abort());
  await page.goto('search.html?q=1800');
  await expect(page.locator('#search-status')).toContainText('Search index could not be loaded');
  await page.unroute('**/search-index.json');
  await page.locator('#search-form').getByRole('button').click();
  await expect(page.locator('#search-results a').first()).toBeVisible();
});

test('resource filters, reset and direct details keep directory scope consistent',async({page})=>{
  await page.goto('resources/index.html');
  const records=page.locator('.resource-record');
  const total=await records.count();
  expect(total).toBeGreaterThan(0);
  const category=await page.locator('#resource-category option').nth(1).getAttribute('value') ?? await page.locator('#resource-category option').nth(1).textContent();
  await page.locator('#resource-category').selectOption(category);
  const visible=page.locator('.resource-record:visible');
  expect(await visible.count()).toBeGreaterThan(0);
  expect(await visible.count()).toBeLessThan(total);
  expect(await visible.evaluateAll(nodes=>nodes.every(node=>node.dataset.category===nodes[0].dataset.category))).toBe(true);
  await page.locator('#resource-query').fill('zz-no-matching-resource-91827');
  await expect(page.locator('#resource-count')).toContainText(`0 of ${total}`);
  await expect(visible).toHaveCount(0);
  await page.locator('.resource-filters').getByRole('button',{name:'Reset'}).click();
  await expect(visible).toHaveCount(total);
  const partial=page.locator('.resource-record[data-verification="partial"]');
  const partialCount=await partial.count();
  await page.locator('#resource-verification').selectOption('partial');
  await expect(visible).toHaveCount(partialCount);
  await page.locator('.resource-filters').getByRole('button',{name:'Reset'}).click();
  await expect(visible).toHaveCount(total);
  const direct=page.locator('[data-resource-row] a').first();
  const target=await direct.getAttribute('href');
  await direct.click();
  await expect(page.locator(`${target} details`)).toHaveAttribute('open','');
});

test('theme choice persists and keyboard search reaches results',async({page})=>{
  await page.goto('index.html');
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await page.getByRole('button',{name:'Switch to light theme'}).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme','light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme','light');
  await page.getByRole('button',{name:'Switch to dark theme'}).click();
  await page.keyboard.press('/');
  await expect(page.locator('#nav-search')).toBeFocused();
  await page.locator('#nav-search').fill('1800');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/search\.html\?q=1800/);
  await expect(page.locator('#search-results a').first()).toBeVisible();
});

test('320px layout keeps navigation and tables available to touch or keyboard',async({page},testInfo)=>{
  await page.setViewportSize({width:320,height:740});
  await page.goto('resources/index.html');
  const summary=page.locator('#navigation > summary');
  if(testInfo.project.use.hasTouch) await summary.tap();
  else {await summary.focus();await page.keyboard.press('Enter');}
  await expect(page.getByRole('navigation',{name:'Chapters'})).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
  const table=page.locator('.table-scroll').first();
  await expect(table).toBeVisible();
  expect(await table.evaluate(element=>element.scrollWidth>element.clientWidth)).toBe(true);
  await table.focus();
  await expect(table).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect.poll(()=>table.evaluate(element=>element.scrollLeft)).toBeGreaterThan(0);
  const screenshots=path.resolve('.cache/previews');
  await fs.mkdir(screenshots,{recursive:true});
  await page.screenshot({path:path.join(screenshots,`${testInfo.project.name}-resources-320.png`)});
  await page.setViewportSize(testInfo.project.use.viewport);
  await page.goto('index.html');
  await page.screenshot({path:path.join(screenshots,`${testInfo.project.name}-home.png`)});
});

test('documents and chapter links remain readable without JavaScript',async({browser,baseURL})=>{
  const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
  const page=await context.newPage();
  try {
    await page.goto(new URL('fairy-village/index.html',baseURL).href);
    await expect(page.locator('main h1')).toContainText('[1800]');
    await expect(page.getByRole('navigation',{name:'Chapters'})).toBeVisible();
    const contents=page.getByRole('navigation',{name:'Chapter contents'});
    expect(await contents.getByRole('link').count()).toBeGreaterThan(0);
    await contents.getByRole('link').first().click();
    expect(new URL(page.url()).hash).not.toBe('');
    await page.getByRole('navigation',{name:'Page navigation'}).getByRole('link',{name:'Back to master index'}).click();
    await expect(page.locator('main .master-index')).toBeVisible();
  } finally {await context.close();}
});

test('representative pages pass automated WCAG A and AA checks in both themes',async({page})=>{
  for (const route of ['index.html','resources/index.html','search.html?q=1800']) {
    await page.goto(route);
    if(route.startsWith('search')) await expect(page.locator('#search-results a').first()).toBeVisible();
    await page.addScriptTag({path:axePath});
    const inspect=()=>page.evaluate(async()=>{
      const result=await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}});
      return result.violations.map(item=>({id:item.id,impact:item.impact,help:item.help,nodes:item.nodes.map(node=>node.target)}));
    });
    expect(await inspect(),route+' dark').toEqual([]);
    await page.getByRole('button',{name:'Switch to light theme'}).click();
    expect(await inspect(),route+' light').toEqual([]);
    await page.getByRole('button',{name:'Switch to dark theme'}).click();
  }
});

test('every published game keeps navigation and search in its own namespace',async({page,baseURL})=>{
  const seriesURL=new URL('../',baseURL);
  for(const game of games.filter(game=>game.guide)){
    const gameURL=new URL(game.id+'/',seriesURL);
    await page.goto(new URL('index.html',gameURL).href);
    await expect(page.locator('.masthead-title')).toContainText(game.name.toUpperCase());
    await expect(page.locator('main h1')).toContainText('[0000]');
    const links=page.getByRole('navigation',{name:'Chapters'}).getByRole('link');
    for(const href of await links.evaluateAll(elements=>elements.map(element=>element.getAttribute('href'))))expect(href).toContain(gameURL.pathname);
    await page.goto(new URL('search.html?q=0600',gameURL).href);
    const result=page.locator('#search-results a').filter({hasText:'[0600]'}).first();
    await expect(result).toBeVisible();
    expect(await result.getAttribute('href')).toContain(gameURL.pathname);
    await result.click();
    await expect(page.locator('main h1')).toContainText('[0600]');
    await page.locator('.utility-bar').getByRole('link',{name:'Series index',exact:true}).click();
    await expect(page.locator('#game-index')).toBeVisible();
  }
});

test('home search distinguishes the same chapter number across all published games',async({page,baseURL})=>{
  const seriesURL=new URL('../',baseURL);
  const published=games.filter(game=>game.guide);
  expect(published.some(game=>game.id==='bof6')).toBe(true);
  await page.goto(new URL('index.html',seriesURL).href);
  const input=page.locator('#search-query');
  await expect(input).toBeVisible();
  await expect(input).toHaveAccessibleName(/.+/);
  await input.fill('0600');
  await input.press('Enter');
  await expect(page.locator('#search-status')).toContainText(/\d+ results? for/);
  const chapterLinks=page.locator('#search-results a').filter({hasText:/^\[0600\]/});
  await expect(chapterLinks).toHaveCount(games.filter(game=>game.guide).length);
  for(const game of published){
    const gamePath=new URL(game.id+'/',seriesURL).pathname;
    const result=page.locator('#search-results > li').filter({has:page.locator('a[href^="'+gamePath+'"]').filter({hasText:/^\[0600\]/})});
    await expect(result).toHaveCount(1);
    await expect(result.locator('.search-context')).toHaveText(new RegExp('^'+game.name+'\\b.*'));
    const target=new URL(await result.locator('a').getAttribute('href'),page.url());
    expect(target.pathname.startsWith(gamePath)).toBe(true);
    expect(target.hash).toBe('#0600');
  }
  const selected=page.locator('#search-results a[href^="'+new URL('bof4/',seriesURL).pathname+'"]').filter({hasText:/^\[0600\]/});
  const target=new URL(await selected.getAttribute('href'),page.url()).href;
  await selected.click();
  await expect(page).toHaveURL(target);
  await expect(page.locator('main h1')).toContainText('[0600]');
  await expect(page.locator('.masthead-title')).toContainText('BREATH OF FIRE IV');
});

test('series search URLs restore the query and provide clear empty states',async({page,baseURL})=>{
  const searchURL=new URL('../search.html',baseURL);
  searchURL.searchParams.set('q','[0600]');
  await page.goto(searchURL.href);
  await expect(page.locator('#search-query')).toHaveValue('[0600]');
  await expect(page.locator('#search-results a').filter({hasText:/^\[0600\]/})).toHaveCount(games.filter(game=>game.guide).length);
  await page.reload();
  await expect(page.locator('#search-query')).toHaveValue('[0600]');
  await expect(page.locator('#search-results a').filter({hasText:/^\[0600\]/})).toHaveCount(games.filter(game=>game.guide).length);
  await page.locator('#search-query').fill('zz-no-matching-series-resource-91827');
  await expect(page.locator('#search-status')).toContainText('0 results');
  await expect(page.locator('#search-results li')).toHaveCount(0);
  expect(new URL(page.url()).searchParams.get('q')).toBe('zz-no-matching-series-resource-91827');
  await page.locator('#search-query').fill('');
  await expect(page.locator('#search-status')).toContainText(/Enter|Type/);
  await expect(page.locator('#search-results li')).toHaveCount(0);
  await expect.poll(()=>new URL(page.url()).searchParams.has('q')).toBe(false);
});

test('series search retries the aggregate index after a failed request',async({page,baseURL})=>{
  const seriesURL=new URL('../',baseURL);
  const indexURL=new URL('search-index.json',seriesURL).href;
  await page.route(indexURL,route=>route.abort());
  await page.goto(new URL('search.html?q=0600',seriesURL).href);
  await expect(page.locator('#search-status')).toContainText('Search index could not be loaded');
  await expect(page.locator('#search-results li')).toHaveCount(0);
  await expect(page.locator('#search-query')).toHaveValue('0600');
  await page.unroute(indexURL);
  await page.locator('#search-form').getByRole('button').click();
  await expect(page.locator('#search-results a').filter({hasText:/^\[0600\]/})).toHaveCount(games.filter(game=>game.guide).length);
  await expect(page.locator('#search-status')).not.toContainText('could not be loaded');
});

test('320px home search supports keyboard use and labeled readable results',async({page,baseURL})=>{
  await page.setViewportSize({width:320,height:740});
  await page.goto(new URL('../index.html',baseURL).href);
  const input=page.locator('#search-query');
  await input.focus();
  await expect(input).toBeFocused();
  await page.keyboard.type('0600');
  await page.keyboard.press('Enter');
  const links=page.locator('#search-results a').filter({hasText:/^\[0600\]/});
  await expect(links).toHaveCount(games.filter(game=>game.guide).length);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
  const labels=page.locator('#search-results .search-context');
  await expect(labels.first()).toBeVisible();
  await page.addScriptTag({path:axePath});
  const violations=await page.evaluate(async()=>{
    const result=await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}});
    return result.violations.map(item=>({id:item.id,nodes:item.nodes.map(node=>node.target)}));
  });
  expect(violations).toEqual([]);
  const target=new URL(await links.first().getAttribute('href'),page.url()).href;
  await links.first().focus();
  await expect(links.first()).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(target);
  await expect(page.locator('main h1')).toContainText('[0600]');
});

test('series game filter isolates results and restores all published games',async({page,baseURL})=>{
  const seriesURL=new URL('../',baseURL);
  await page.goto(new URL('search.html?q=0600',seriesURL).href);
  const filter=page.locator('#search-game');
  await expect(filter).toBeVisible();
  await expect(filter).toHaveAccessibleName(/.+/);
  const chapterLinks=page.locator('#search-results a').filter({hasText:/^\[0600\]/});
  await expect(chapterLinks).toHaveCount(games.filter(game=>game.guide).length);
  for(const game of games.filter(game=>game.guide)){
    await filter.selectOption(game.id);
    await expect(chapterLinks).toHaveCount(1);
    await expect(page.locator('#search-results .search-context').first()).toHaveText(new RegExp('^'+game.name+'\\b.*'));
    const gamePath=new URL(game.id+'/',seriesURL).pathname;
    const targets=await page.locator('#search-results a').evaluateAll(links=>links.map(link=>link.href));
    expect(targets.length).toBeGreaterThan(0);
    for(const href of targets){
      const target=new URL(href);
      expect(target.origin).toBe(seriesURL.origin);
      expect(target.pathname.startsWith(gamePath)).toBe(true);
    }
  }
  await filter.selectOption('');
  await expect(chapterLinks).toHaveCount(games.filter(game=>game.guide).length);
  await expect(page.locator('#search-query')).toHaveValue('0600');
});

test('series search shows the next result batch without losing earlier results',async({page,baseURL})=>{
  await page.goto(new URL('../search.html?q=Breath',baseURL).href);
  const results=page.locator('#search-results > li');
  const more=page.locator('#search-more');
  await expect(results).toHaveCount(50);
  await expect(more).toBeVisible();
  const status=await page.locator('#search-status').textContent();
  expect(status).toMatch(/(\d+)\s+results?/);
  const total=Number(status.match(/(\d+)\s+results?/)[1]);
  expect(total).toBeGreaterThan(50);
  const first=await results.locator('a').evaluateAll(links=>links.map(link=>link.href));
  await more.focus();
  await expect(more).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(results).toHaveCount(Math.min(100,total));
  const expanded=await results.locator('a').evaluateAll(links=>links.map(link=>link.href));
  expect(expanded.slice(0,50)).toEqual(first);
  await page.locator('#search-query').fill('0600');
  await expect(page.locator('#search-results a').filter({hasText:/^\[0600\]/})).toHaveCount(games.filter(game=>game.guide).length);
  await expect(more).not.toBeVisible();
  const narrowedStatus=await page.locator('#search-status').textContent();
  const narrowedTotal=Number(narrowedStatus.match(/(\d+)\s+results?/)[1]);
  expect(narrowedTotal).toBeLessThan(50);
  await expect(results).toHaveCount(narrowedTotal);
});
