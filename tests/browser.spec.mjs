import {test,expect} from '@playwright/test';
import fs from 'node:fs/promises';
import path from 'node:path';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const axePath = require.resolve('axe-core/axe.min.js');
const games=JSON.parse(await fs.readFile(new URL('../data/games.json',import.meta.url),'utf8'));
const gameChapters=new Map(await Promise.all(games.map(async game=>[game.id,JSON.parse(await fs.readFile(new URL(`../${game.directory}/data/chapters.json`,import.meta.url),'utf8'))])));
const otherGames=JSON.parse(await fs.readFile(new URL('../data/other-games.json',import.meta.url),'utf8'));
const artwork=JSON.parse(await fs.readFile(new URL('../data/artwork.json',import.meta.url),'utf8'));
const illustrations=JSON.parse(await fs.readFile(new URL('../data/illustrations.json',import.meta.url),'utf8'));
// An English picture with a Japanese partner is hidden until the visitor picks English.
const shownByDefault=record=>!(record.scene&&record.language==='english');
const illustrationRoute=record=>record.file==='docs/other-games.md'?'../other-games.html':'../'+record.file.replace(/^games\//,'').replace('/docs/','/').replace(/\.md$/,'.html');
const pageErrors = new WeakMap();
const imageFailures = new WeakMap();
const imageFixture='<svg xmlns="http://www.w3.org/2000/svg" width="12" height="18"><path fill="#788692" d="M0 0h12v18H0z"/></svg>';
const imageURL=record=>record.previewUrl??record.imageUrl;
const cardName=name=>new RegExp(name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
const sectionNumber=(gameId,local)=>String(Number(gameId.slice(3))*10000+local);
async function failReferenceImage(page,image,reason){
  const url=new URL(await image.getAttribute('src'),page.url());
  url.searchParams.set('artwork-test-failure',reason);
  imageFailures.get(page).add(url.href);
  await image.evaluate((element,src)=>{element.src=src;},url.href);
}
test('guide images keep captions, source credits and proportions at narrow widths',async({page,baseURL})=>{
  test.setTimeout(60000);
  const examples=games.map(game=>illustrations.find(record=>record.gameId===game.id&&shownByDefault(record)));
  examples.push(illustrations.find(record=>record.file==='docs/other-games.md'));
  for(const record of examples){
    expect(record).toBeTruthy();
    await page.goto(new URL(illustrationRoute(record),baseURL).href);
    const figure=page.locator(`#figure-${record.id}`),image=figure.locator('img');
    await figure.scrollIntoViewIfNeeded();
    await expect(image).toHaveAttribute('alt',record.alt);
    await expect(image).toHaveAttribute('width',String(record.width));
    await expect(image).toHaveAttribute('height',String(record.height));
    await expect(figure.locator('figcaption')).toContainText(record.caption);
    await expect(figure.locator('figcaption')).toContainText(record.credit);
    await expect(figure.getByRole('link',{name:'Source',exact:true})).toHaveAttribute('href',record.sourcePage);
    for(const width of [1280,320]){
      await page.setViewportSize({width,height:800});
      for(const theme of ['dark','light']){
        await page.evaluate(theme=>document.documentElement.dataset.theme=theme,theme);
        await image.scrollIntoViewIfNeeded();
        await expect.poll(()=>image.evaluate(img=>img.complete&&img.naturalWidth>0)).toBe(true);
        const dimensions=await image.evaluate(img=>{const box=img.getBoundingClientRect();return {width:box.width,height:box.height,naturalWidth:img.naturalWidth,naturalHeight:img.naturalHeight,right:box.right,bg:getComputedStyle(img).backgroundColor};});
        expect(dimensions.width).toBeGreaterThan(0);
        expect(dimensions.right).toBeLessThanOrEqual(width+1);
        expect(Math.abs(dimensions.height-dimensions.width*dimensions.naturalHeight/dimensions.naturalWidth)).toBeLessThan(1);
        expect(dimensions.bg).toBe('rgba(0, 0, 0, 0)');
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
      }
    }
  }
});

test('guide images describe themselves on hover and enlarge without leaving the page',async({page,baseURL,isMobile})=>{
  const record=illustrations.find(record=>record.gameId==='bof3'&&shownByDefault(record));
  await page.goto(new URL(illustrationRoute(record),baseURL).href);
  const address=page.url(),figure=page.locator(`#figure-${record.id}`),link=figure.locator('.guide-image'),dialog=page.locator('.image-zoom');
  await link.scrollIntoViewIfNeeded();
  await expect(link.locator('img')).toHaveAttribute('title',record.alt);
  const open=()=>isMobile?link.tap():link.click();
  await open();
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText(record.caption);
  const zoomed=dialog.locator('img');
  await expect(zoomed).toHaveAttribute('alt',record.alt);
  await expect(zoomed).toHaveAttribute('referrerpolicy','no-referrer');
  const size=await zoomed.evaluate(img=>{const box=img.getBoundingClientRect();return {width:box.width/innerWidth,height:box.height/innerHeight,ratio:box.width/box.height};});
  expect(Math.abs(Math.max(size.width/(isMobile?.96:.8),size.height/.8)-1)).toBeLessThan(.02);
  expect(Math.abs(size.ratio-record.width/record.height)).toBeLessThan(.02);
  await page.addScriptTag({path:axePath});
  expect(await page.evaluate(async()=>(await axe.run('.image-zoom')).violations.map(item=>item.id))).toEqual([]);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await open();
  await dialog.getByRole('button',{name:'Close'}).click();
  await expect(dialog).toBeHidden();
  await open();
  await page.mouse.click(4,4);
  await expect(dialog).toBeHidden();
  await link.focus();
  await page.keyboard.press('Enter');
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(link).toBeFocused();
  expect(page.url()).toBe(address);
  expect(page.context().pages()).toHaveLength(1);
});

test('unavailable guide images retain their explanation and working source link',async({page,baseURL})=>{
  const record=illustrations.find(record=>record.gameId==='bof3'&&shownByDefault(record));
  await page.goto(new URL(illustrationRoute(record),baseURL).href);
  const figure=page.locator(`#figure-${record.id}`);
  await figure.scrollIntoViewIfNeeded();
  await failReferenceImage(page,figure.locator('img'),'guide-image');
  await expect(figure.locator('.figure-unavailable')).toHaveText('Image unavailable. Open the source below.');
  await expect(figure.locator('img')).toHaveCount(0);
  await expect(figure.locator('figcaption')).toContainText(record.caption);
  await expect(figure.getByRole('link',{name:'Source',exact:true})).toHaveAttribute('href',record.sourcePage);
});

test('late image failures keep complete-guide bookmarks in view',async({page,baseURL})=>{
  test.setTimeout(150000);
  let releaseImages=()=>{},imageGate=Promise.resolve();
  await page.route('**/*',async route=>{
    if(route.request().resourceType()==='image'){
      await imageGate;
      await route.abort();
    }else await route.continue();
  });
  try{
    for(const gameId of ['bof1','bof4']){
      const target=String(Number(gameId.slice(-1))*10000+600);
      for(const hash of ['0600',target]){
        await page.goto('about:blank');
        imageGate=new Promise(resolve=>{releaseImages=resolve;});
        await page.goto(new URL(`../${gameId}/guide.html#${hash}`,baseURL).href,{waitUntil:'domcontentloaded'});
        const count=await page.locator('.guide-figure img').count();
        expect(count).toBeGreaterThan(0);
        await expect.poll(()=>new URL(page.url()).hash).toBe('#'+target);
        await expect(page.locator(`[id="${target}"]`)).toBeInViewport();
        await page.evaluate(()=>document.querySelectorAll('.guide-figure img').forEach(img=>{img.loading='eager';}));
        releaseImages();
        await expect(page.locator('.figure-unavailable')).toHaveCount(count,{timeout:30000});
        await page.waitForLoadState('networkidle');
        await expect(page.locator(`[id="${target}"]`)).toBeInViewport();
      }
    }
  }finally{releaseImages();}
});

test('other official games follow the main series and are available in site search',async({page,baseURL})=>{
  const seriesURL=new URL('../',baseURL);
  await page.goto(new URL('index.html',seriesURL).href);
  await expect(page.locator('#game-index > li').last()).toContainText('Breath of Fire VI');
  await expect(page.locator('#other-game-index > li')).toHaveCount(otherGames.length);
  expect(await page.locator('#other-games').evaluate(heading=>heading.parentElement.previousElementSibling.tagName)).toBe('HR');
  for(const game of otherGames){
    const card=page.locator(`#other-game-index [data-game-card="${game.id}"]`);
    const record=artwork.find(record=>record.gameId===game.id&&record.region==='japanese');
    expect(record,game.id+' has a Japanese image reference').toBeTruthy();
    await expect(card.locator('.game-card-title')).toHaveText(game.name);
    await expect(card.locator('[data-art-frame] img')).toHaveAttribute('data-artwork-region','japanese');
    await expect(card.locator('[data-art-frame] img')).toHaveAttribute('alt',new RegExp(game.name));
    await expect(card.locator('[data-art-caption]')).toContainText(record.platform+' / '+record.year);
    await expect(card.locator('[data-art-source]')).toHaveAttribute('href',record.sourcePage);
    await expect(card.getByRole('link',{name:cardName(game.name)})).toHaveCount(1);
  }
  await page.locator('#other-game-index .game-card').first().click();
  expect(new URL(page.url()).pathname).toBe(new URL('other-games.html',seriesURL).pathname);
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
test.beforeEach(async({page,baseURL})=>{
  const errors=[];
  const failures=new Set();
  pageErrors.set(page,errors);
  imageFailures.set(page,failures);
  page.on('pageerror',error=>errors.push(error.message));
  const localOrigin=new URL(baseURL).origin;
  // Image loading and error paths stay deterministic without contacting artwork hosts.
  await page.route('**/*',async route=>{
    const request=route.request();
    if(request.resourceType()==='image'&&new URL(request.url()).origin!==localOrigin){
      if(failures.has(request.url()))await route.abort();
      else{
        const figure=illustrations.find(record=>record.imageUrl===request.url());
        const fixture=figure?`<svg xmlns="http://www.w3.org/2000/svg" width="${figure.width}" height="${figure.height}"><path fill="#788692" d="M0 0h${figure.width}v${figure.height}H0z"/></svg>`:imageFixture;
        await route.fulfill({status:200,contentType:'image/svg+xml',body:fixture});
      }
    }else await route.continue();
  });
});
test.afterEach(async({page})=>expect(pageErrors.get(page)).toEqual([]));

test('artwork selector preserves real regional references and falls back to Japanese',async({page,baseURL})=>{
  await page.goto(new URL('../index.html',baseURL).href);
  const selector=page.getByLabel('Picture language',{exact:true});
  await expect(selector).toHaveValue('japanese');
  for(const region of ['north-american','european','japanese']){
    await selector.selectOption(region);
    for(const game of [...games,...otherGames]){
      const record=artwork.find(record=>record.gameId===game.id&&record.region===region)??artwork.find(record=>record.gameId===game.id&&record.region==='japanese');
      const card=page.locator(`[data-game-card="${game.id}"]`);
      await expect(card.locator('[data-art-source]')).toHaveAttribute('href',record.sourcePage);
      await expect(card.locator('[data-art-caption]')).toContainText(record.platform+' / '+record.year);
      if(record.usage==='link-only')await expect(card.locator('[data-art-frame] img')).toHaveCount(0);
      else {const img=card.locator('[data-art-frame] img');await expect(img).toHaveAttribute('alt',new RegExp(game.name));await expect(img).toHaveAttribute('data-artwork-region',record.region);if(record.usage==='remote-reference')await expect(img).toHaveAttribute('src',imageURL(record));}
      if(region!=='japanese'&&record.region==='japanese')await expect(card.locator('[data-art-caption]')).toContainText('Showing Japanese');
    }
  }
  const first=games[0];
  const japanese=artwork.find(record=>record.gameId===first.id&&record.region==='japanese');
  await selector.selectOption('north-american');
  const card=page.locator(`[data-game-card="${first.id}"]`);
  const frame=card.locator('[data-art-frame]');
  await frame.scrollIntoViewIfNeeded();
  await failReferenceImage(page,frame.locator('img'),'main-regional');
  await expect(frame.locator('img')).toHaveAttribute('data-artwork-region','japanese');
  await expect(card.locator('[data-art-caption]')).toContainText('Showing Japanese');
  await expect(card.locator('[data-art-source]')).toHaveAttribute('href',japanese.sourcePage);
  await expect.poll(()=>frame.locator('img').evaluate(img=>img.complete&&img.naturalWidth>0)).toBe(true);
  await failReferenceImage(page,frame.locator('img'),'main-japanese');
  await expect(frame).toContainText('Image unavailable');
  const spinoff=otherGames[0];
  const spinoffArt=artwork.find(record=>record.gameId===spinoff.id&&record.region==='japanese');
  await selector.selectOption('european');
  const spinoffCard=page.locator(`[data-game-card="${spinoff.id}"]`);
  await spinoffCard.scrollIntoViewIfNeeded();
  await failReferenceImage(page,spinoffCard.locator('[data-art-frame] img'),'spinoff-japanese');
  await expect(spinoffCard.locator('[data-art-frame]')).toContainText('Image unavailable');
  await expect(spinoffCard.locator('[data-art-source]')).toHaveAttribute('href',spinoffArt.sourcePage);
  await expect(spinoffCard.locator('[data-art-caption]')).toContainText(spinoffArt.platform+' / '+spinoffArt.year);
  for(const link of await page.getByRole('navigation',{name:'Research and resources'}).getByRole('link').all()){
    const href=await link.getAttribute('href');
    const response=await page.request.get(new URL(href,page.url()).href);expect(response.ok()).toBe(true);
  }
});

test('picture language swaps paired pictures, persists across the site and keeps linked pictures visible',async({page,context,baseURL})=>{
  const pair=scene=>illustrations.filter(record=>record.scene===scene),figure=record=>page.locator('#figure-'+record.id);
  const [first,second]=pair('bof2-title-screen'),japanese=first.language==='japanese'?first:second,english=first===japanese?second:first;
  const open=path=>page.goto(new URL('../'+path,baseURL).href,{waitUntil:'domcontentloaded'});
  const choice=page.getByLabel('Picture language',{exact:true});
  await open('bof2/index.html');
  await expect(choice).toHaveValue('japanese');
  await expect(figure(japanese)).toBeVisible();await expect(figure(english)).toBeHidden();
  const box=await choice.boundingBox();expect(box.y).toBeLessThan(200);expect(box.height).toBeGreaterThanOrEqual(44);
  await choice.selectOption('north-american');
  await expect(figure(english)).toBeVisible();await expect(figure(japanese)).toBeHidden();
  const single=illustrations.find(record=>record.gameId==='bof6'&&record.language==='japanese'&&!record.scene);
  await open(single.file.replace(/^games\/([^/]+)\/docs\//,'$1/').replace(/\.md$/,'.html'));
  await expect(figure(single)).toBeVisible();
  await expect(figure(single).locator('.figure-language-missing')).toBeVisible();
  for(const path of ['bof2/guide.html','bof4/masters/index.html','search.html','index.html']){await open(path);await expect(choice).toHaveValue('north-american');expect(await page.evaluate(()=>document.documentElement.dataset.pictureLanguage)).toBe('english');}
  await expect(page.locator('[data-game-card=bof1] [data-art-frame] img')).toHaveAttribute('data-artwork-region','north-american');
  const other=await context.newPage();await other.goto(new URL('../bof3/index.html',baseURL).href,{waitUntil:'domcontentloaded'});
  await other.getByLabel('Picture language',{exact:true}).selectOption('european');
  await expect(choice).toHaveValue('european');await other.close();
  await expect(page.locator('[data-game-card=bof1] [data-art-frame] img')).toHaveAttribute('data-artwork-region','european');
  await open('bof2/index.html#figure-'+japanese.id);
  await expect(figure(japanese)).toBeVisible();await expect(figure(english)).toBeHidden();
  await choice.selectOption('japanese');
  await expect(figure(japanese)).toBeVisible();await expect(figure(english)).toBeHidden();
  await choice.selectOption('north-american');
  await expect(figure(english)).toBeVisible();await expect(figure(japanese)).toBeHidden();
  await page.setViewportSize({width:320,height:700});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});

test('main and spinoff card grids adapt without page overflow',async({page,baseURL})=>{
  for(const [width,columns] of [[1560,6],[1024,3],[768,3],[390,2],[320,1]]){
    await page.setViewportSize({width,height:900});await page.goto(new URL('../index.html',baseURL).href);
    const actual=await page.locator('#game-index').evaluate(grid=>getComputedStyle(grid).gridTemplateColumns.split(' ').length);expect(actual).toBe(columns);
    await expect(page.locator('#other-game-index')).toHaveClass(/\bgame-grid\b/);
    const otherColumns=await page.locator('#other-game-index').evaluate(grid=>getComputedStyle(grid).gridTemplateColumns.split(' ').length);
    expect([...new Set([columns,Math.min(columns,otherGames.length)])]).toContain(otherColumns);
    for(const selector of ['#game-index','#other-game-index']){
      const sizes=await page.locator(selector+' > li').evaluateAll(cards=>cards.map(card=>({left:card.getBoundingClientRect().left,right:card.getBoundingClientRect().right,width:card.getBoundingClientRect().width})));
      expect(sizes.length).toBe(selector==='#game-index'?games.length:otherGames.length);
      for(const size of sizes){expect(size.width).toBeGreaterThan(0);expect(size.left).toBeGreaterThanOrEqual(0);expect(size.right).toBeLessThanOrEqual(width+1);}
    }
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
  // External images use local fixtures; this checks the site's loading path, not host availability.
  for(const cover of await covers.all()){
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
    await expect(entry.getByRole('link',{name:cardName(games[i].name)})).toHaveCount(games[i].guide?1:0);
    if(games[i].guide) await expect(entry.getByRole('link',{name:cardName(games[i].name)})).toHaveAttribute('href',new URL('../'+games[i].guide,baseURL).pathname);
    else await expect(entry).toContainText('No guide published');
  }
  const guide=entries.nth(2).getByRole('link',{name:cardName(games[2].name)});
  await expect(guide).toHaveAttribute('href',new URL('index.html',baseURL).pathname);
  await guide.click();
  await expect(page.locator('main h1')).toContainText('[30000]');
  await page.locator('.utility-bar').getByRole('link',{name:'Series index',exact:true}).click();
  await expect(page.locator('#game-index')).toBeVisible();
  await page.addScriptTag({path:axePath});
  const violations=await page.evaluate(async()=>{
    const result=await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});
    return result.violations.map(item=>({id:item.id,nodes:item.nodes.map(node=>node.target)}));
  });
  expect(violations).toEqual([]);
  await fs.mkdir(path.resolve('.cache/previews'),{recursive:true});
  await page.screenshot({path:path.resolve(`.cache/previews/${testInfo.project.name}-series.png`)});
});

test('master and chapter navigation reach stable section anchors',async({page})=>{
  await page.goto('index.html');
  await page.locator('.utility-bar').getByRole('link',{name:'Chapter index',exact:true}).click();
  await page.locator('main .master-index li[id="31800"] a').click();
  await expect(page.locator('main h1')).toContainText('[31800]');
  await expect(page).toHaveURL(/fairy-village\/index\.html#31800$/);
  const contents=page.getByRole('navigation',{name:'Chapter contents'});
  const href=await contents.getByRole('link').first().getAttribute('href');
  await contents.getByRole('link').first().click();
  expect(new URL(page.url()).hash).toBe(href);
  expect(await page.evaluate(hash=>Boolean(document.getElementById(hash.slice(1))),href)).toBe(true);
  await page.getByRole('navigation',{name:'Page navigation'}).getByRole('link',{name:'Back to master index'}).click();
  await expect(page.locator('main .master-index').first()).toBeVisible();
  await expect(page.locator('main .master-index > li')).toHaveCount(gameChapters.get('bof3').length);
});

test('search resolves bracketed section numbers, subject names, and empty results',async({page})=>{
  await page.goto('search.html?q=%5B31800%5D');
  await expect(page.locator('#search-status')).toContainText(/\d+ results? for/);
  const result=page.locator('#search-results a').filter({hasText:'[31800]'}).first();
  await expect(result).toBeVisible();
  await result.click();
  await expect(page).toHaveURL(/fairy-village\/index\.html#31800$/);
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
  await page.goto('search.html?q=31800');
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
  const toggle=page.locator('#theme-toggle');
  await expect(toggle).toHaveAccessibleName('Switch to light theme');
  await expect(toggle).toHaveAttribute('aria-pressed','true');
  await expect(toggle).toHaveAttribute('type','button');
  await toggle.focus();
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Space');
  await expect(page.locator('html')).toHaveAttribute('data-theme','light');
  await expect(toggle).toHaveAccessibleName('Switch to dark theme');
  await expect(toggle).toHaveAttribute('aria-pressed','false');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme','light');
  await expect(toggle).toHaveAttribute('aria-pressed','false');
  await expect(toggle).toHaveAccessibleName('Switch to dark theme');
  await toggle.focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-theme','dark');
  await expect(toggle).toHaveAttribute('aria-pressed','true');
  await expect(toggle).toHaveAccessibleName('Switch to light theme');
  const focus=await toggle.evaluate(element=>{const style=getComputedStyle(element);return{style:style.outlineStyle,width:parseFloat(style.outlineWidth)};});
  expect(focus.style).not.toBe('none');
  expect(focus.width).toBeGreaterThan(0);
  await page.keyboard.press('/');
  await expect(page.locator('#nav-search')).toBeFocused();
  await page.locator('#nav-search').fill('31800');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/search\.html\?q=31800/);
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

test('guide navigation remains usable when the viewport changes',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto('index.html');
  const navigation=page.locator('#navigation');
  await expect(navigation).not.toHaveAttribute('open','');
  await page.setViewportSize({width:1280,height:900});
  await expect(navigation).toHaveAttribute('open','');
  const summary=navigation.locator(':scope > summary');
  await summary.click();
  await expect(navigation).not.toHaveAttribute('open','');
  await summary.click();
  await expect(page.getByRole('navigation',{name:'Chapters'})).toBeVisible();
  await page.setViewportSize({width:390,height:844});
  await expect(navigation).not.toHaveAttribute('open','');
  await summary.focus();
  await summary.press('Enter');
  await expect(page.getByRole('navigation',{name:'Chapters'})).toBeVisible();
});

test('documents and chapter links remain readable without JavaScript',async({browser,baseURL})=>{
  test.setTimeout(180_000);
  const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
  const page=await context.newPage();
  try {
    await page.goto(new URL('fairy-village/index.html',baseURL).href);
    await expect(page.locator('main h1')).toContainText('[31800]');
    await expect(page.getByRole('navigation',{name:'Chapters'})).toBeVisible();
    const contents=page.getByRole('navigation',{name:'Chapter contents'});
    expect(await contents.getByRole('link').count()).toBeGreaterThan(0);
    await contents.getByRole('link').first().click();
    expect(new URL(page.url()).hash).not.toBe('');
    await page.getByRole('navigation',{name:'Page navigation'}).getByRole('link',{name:'Back to master index'}).click();
    await expect(page.locator('main .master-index').first()).toBeVisible();
    await expect(page.locator('main .master-index > li')).toHaveCount(gameChapters.get('bof3').length);
    await page.goto(new URL('guide.html',baseURL).href,{waitUntil:'domcontentloaded'});
    await expect(page.locator('body')).toHaveClass(/complete-guide/);
    const completeContents=page.locator('nav#contents');
    const technical=completeContents.locator('a[href="#30600"]');
    await expect(technical).toHaveCount(1);
    await technical.focus();
    await technical.press('Enter');
    await expect(page).toHaveURL(/guide\.html#30600$/);
    await expect(page.locator('[id="30600"]')).toContainText(gameChapters.get('bof3').find(chapter=>chapter.id==='30600').title);
    await expect(page.locator('[id="30600"]')).toBeVisible();
  } finally {await context.close();}
});

test('representative pages pass automated WCAG A and AA checks in both themes',async({page})=>{
  test.setTimeout(180000);
  for (const route of ['index.html','resources/index.html','search.html?q=31800','guide.html']) {
    await page.goto(route);
    if(route.startsWith('search')) await expect(page.locator('#search-results a').first()).toBeVisible();
    await page.addScriptTag({path:axePath});
    const inspect=()=>page.evaluate(async()=>{
      const result=await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});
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
    await expect(page.locator('main h1')).toContainText(`[${sectionNumber(game.id,0)}]`);
    const navigation=page.locator('#navigation');
    if(await navigation.evaluate(element=>!element.open))await navigation.locator(':scope > summary').click();
    await expect(navigation.locator(':scope > summary .nav-game')).toHaveText(game.name);
    const chapterNavigation=page.getByRole('navigation',{name:'Chapters'});
    const links=chapterNavigation.getByRole('link');
    const expected=gameChapters.get(game.id).filter(chapter=>chapter.path);
    await expect(links).toHaveCount(expected.length);
    expect((await links.locator('.nav-number').allTextContents()).map(text=>text.replace(/\D/g,''))).toEqual(expected.map(chapter=>chapter.id));
    expect(await links.locator('.nav-title').allTextContents()).toEqual(expected.map(chapter=>chapter.title));
    await expect(chapterNavigation.locator('[aria-current="page"]')).toHaveCount(1);
    await expect(chapterNavigation.locator('[aria-current="page"] .nav-number')).toContainText(sectionNumber(game.id,0));
    const groups=chapterNavigation.locator('.chapter-group');
    expect(await groups.count()).toBeGreaterThan(0);
    for(const group of await groups.all()){
      await expect(group.getByRole('heading',{level:2})).toHaveText(/\S/);
      expect(await group.getByRole('link').count()).toBeGreaterThan(0);
    }
    for(const href of await links.evaluateAll(elements=>elements.map(element=>element.getAttribute('href'))))expect(href).toContain(gameURL.pathname);
    const technicalId=sectionNumber(game.id,600);
    await page.goto(new URL(`search.html?q=${technicalId}`,gameURL).href);
    const result=page.locator('#search-results a').filter({hasText:`[${technicalId}]`}).first();
    await expect(result).toBeVisible();
    expect(await result.getAttribute('href')).toContain(gameURL.pathname);
    await result.click();
    await expect(page.locator('main h1')).toContainText(`[${technicalId}]`);
    await page.locator('.utility-bar').getByRole('link',{name:'Series index',exact:true}).click();
    await expect(page.locator('#game-index')).toBeVisible();
  }
});

test('legacy four-digit bookmarks reach the correct global section in every game',async({page,baseURL})=>{
  const seriesURL=new URL('../',baseURL);
  for(const game of games.filter(game=>game.guide)){
    const id=sectionNumber(game.id,600);
    const chapter=gameChapters.get(game.id).find(chapter=>chapter.id===id);
    const legacy=new URL(`${game.id}/${chapter.path.replace(/\.md$/,'.html')}`,seriesURL);
    legacy.hash='0600';
    const canonical=new URL(legacy);canonical.hash=id;
    await page.goto(legacy.href);
    await expect(page).toHaveURL(canonical.href);
    await expect(page.locator('body')).toHaveAttribute('data-game',game.id);
    await expect(page.locator(`[id="${id}"]`)).toContainText(chapter.title);
    await expect(page.locator(`[id="${id}"]`)).toBeInViewport();
    // A legacy in-page link follows the same migration after the initial load.
    await page.evaluate(()=>{location.hash='0600';});
    await expect(page).toHaveURL(canonical.href);
    await expect(page.locator(`[id="${id}"]`)).toBeInViewport();
  }
  await page.goto(new URL('guide.html#1800',baseURL).href);
  await expect(page).toHaveURL(new URL('guide.html#31800',baseURL).href);
  await expect(page.locator('[id="31800"]')).toBeInViewport();
});

test('complete guides keep all six games and their local contents distinct',async({page,baseURL})=>{
  test.setTimeout(180000);
  const seriesURL=new URL('../',baseURL);
  for(const game of games.filter(game=>game.guide)){
    const guideURL=new URL(`${game.id}/guide.html`,seriesURL);
    await page.goto(guideURL.href);
    await expect(page.locator('body')).toHaveClass(/complete-guide/);
    await expect(page.locator('.masthead-title')).toContainText(game.name.toUpperCase());
    const contents=page.locator('nav#contents');
    await expect(contents).toBeVisible();
    for(const chapter of gameChapters.get(game.id).filter(chapter=>chapter.path)){
      const link=contents.locator(`a[href="#${chapter.id}"]`);
      await expect(link).toHaveCount(1);
      await expect(link).toContainText(chapter.title);
      await expect(page.locator(`.guide-chapter[data-chapter="${chapter.id}"]`)).toHaveCount(1);
    }
    // Inventory the actual section containers, independently of navigation grouping.
    const sources=await page.locator('.guide-page').evaluateAll(pages=>pages.map(section=>section.dataset.source));
    expect(sources.length).toBeGreaterThan(0);
    expect(sources).not.toContain('master-index.md');
    expect(sources).not.toContain('search.md');
    expect(new Set(sources).size).toBe(sources.length);
    const sourceRoutes=new Set(sources.map(source=>source.replace(/\.md$/,'.html')));
    const localPrefix=new URL(`${game.id}/`,seriesURL).pathname;
    for(const href of await page.locator('.guide-page a[href]').evaluateAll(links=>links.map(link=>link.getAttribute('href')))){
      const target=new URL(href,guideURL);
      if(target.origin===guideURL.origin&&target.pathname.startsWith(localPrefix)){
        const route=target.pathname.slice(localPrefix.length);
        expect(sourceRoutes.has(route),`${game.id}: ${href} should resolve inside the complete guide`).toBe(false);
      }
    }
    const technicalId=sectionNumber(game.id,600);
    const technical=contents.locator(`a[href="#${technicalId}"]`);
    await technical.focus();
    await technical.press('Enter');
    await expect(page).toHaveURL(guideURL.href+'#'+technicalId);
    await expect(page.locator(`[id="${technicalId}"]`)).toContainText(gameChapters.get(game.id).find(chapter=>chapter.id===technicalId).title);
    await expect(page.locator(`[id="${technicalId}"]`)).toBeVisible();
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
    const back=page.locator(`.guide-chapter[data-chapter="${technicalId}"] .guide-section-links a[href="#contents"]`).first();
    await back.focus();
    await back.press('Enter');
    await expect(page).toHaveURL(guideURL.href+'#contents');
    await expect(contents).toBeVisible();
  }
});

test('subpages select their parent chapter and utility pages do not select Introduction',async({page,baseURL})=>{
  const seriesURL=new URL('../',baseURL);
  const fixtures=[
    ['bof1','combat/warp.html','11200'],
    ['bof2','combat/escape.html','21200'],
    ['bof3','maps/transitions.html','30900'],
    ['bof4','maps/movement.html','40900'],
    ['bof5','maps/tracking.html','50900'],
    ['bof6','technical/distribution-and-accounts.html','60600'],
  ];
  for(const [game,route,id]of fixtures){
    await page.goto(new URL(`${game}/${route}`,seriesURL).href);
    const navigation=page.locator('#navigation');
    if(await navigation.evaluate(element=>!element.open))await navigation.locator(':scope > summary').click();
    const current=page.getByRole('navigation',{name:'Chapters'}).locator('[aria-current="page"]');
    await expect(current).toHaveCount(1);
    await expect(current.locator('.nav-number')).toContainText(id);
    expect(new URL(await current.getAttribute('href'),page.url()).pathname).toContain(`/${game}/`);
  }
  for(const route of ['master-index.html','search.html']){
    await page.goto(new URL(route,baseURL).href);
    await expect(page.locator('#navigation [aria-current="page"]')).toHaveCount(0);
  }
  await page.goto(new URL('licensing.html',baseURL).href);
  const licenseChapter=page.locator('#navigation [aria-current="page"]');
  await expect(licenseChapter).toHaveCount(1);
  await expect(licenseChapter.locator('.nav-number')).toContainText('32900');
});

test('home search resolves each globally unique chapter number to its own game',async({page,baseURL})=>{
  const seriesURL=new URL('../',baseURL);
  const published=games.filter(game=>game.guide);
  expect(published.some(game=>game.id==='bof6')).toBe(true);
  await page.goto(new URL('index.html',seriesURL).href);
  const input=page.locator('#search-query');
  await expect(input).toBeVisible();
  await expect(input).toHaveAccessibleName(/.+/);
  const ids=published.map(game=>sectionNumber(game.id,600));
  expect(new Set(ids).size).toBe(published.length);
  for(const game of published){
    const id=sectionNumber(game.id,600);
    await input.fill(id);
    await input.press('Enter');
    await expect(page.locator('#search-status')).toContainText(/\d+ results? for/);
    const chapterLinks=page.locator('#search-results a').filter({hasText:new RegExp(`^\\[${id}\\]`)});
    await expect(chapterLinks).toHaveCount(1);
    const gamePath=new URL(game.id+'/',seriesURL).pathname;
    const result=page.locator('#search-results > li').filter({has:page.locator('a').filter({hasText:new RegExp(`^\\[${id}\\]`)})});
    await expect(result).toHaveCount(1);
    await expect(result.locator('.search-context')).toHaveText(new RegExp('^'+game.name+'\\b.*'));
    const target=new URL(await result.locator('a').getAttribute('href'),page.url());
    expect(target.pathname.startsWith(gamePath)).toBe(true);
    expect(target.hash).toBe('#'+id);
    await chapterLinks.click();
    await expect(page).toHaveURL(target.href);
    await expect(page.locator('main h1')).toContainText(`[${id}]`);
    await expect(page.locator('.masthead-title')).toContainText(game.name.toUpperCase());
    await page.goBack();
    await expect(input).toHaveValue(id);
  }
});

test('series search URLs restore the query and provide clear empty states',async({page,baseURL})=>{
  const searchURL=new URL('../search.html',baseURL);
  searchURL.searchParams.set('q','[30600]');
  await page.goto(searchURL.href);
  await expect(page.locator('#search-query')).toHaveValue('[30600]');
  await expect(page.locator('#search-results a').filter({hasText:/^\[30600\]/})).toHaveCount(1);
  await page.reload();
  await expect(page.locator('#search-query')).toHaveValue('[30600]');
  await expect(page.locator('#search-results a').filter({hasText:/^\[30600\]/})).toHaveCount(1);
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
  await page.goto(new URL('search.html?q=30600',seriesURL).href);
  await expect(page.locator('#search-status')).toContainText('Search index could not be loaded');
  await expect(page.locator('#search-results li')).toHaveCount(0);
  await expect(page.locator('#search-query')).toHaveValue('30600');
  await page.unroute(indexURL);
  await page.locator('#search-form').getByRole('button').click();
  await expect(page.locator('#search-results a').filter({hasText:/^\[30600\]/})).toHaveCount(1);
  await expect(page.locator('#search-status')).not.toContainText('could not be loaded');
});

test('320px home search supports keyboard use and labeled readable results',async({page,baseURL})=>{
  await page.setViewportSize({width:320,height:740});
  await page.goto(new URL('../index.html',baseURL).href);
  const input=page.locator('#search-query');
  await input.focus();
  await expect(input).toBeFocused();
  await page.keyboard.type('30600');
  await page.keyboard.press('Enter');
  const links=page.locator('#search-results a').filter({hasText:/^\[30600\]/});
  await expect(links).toHaveCount(1);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth)).toBe(true);
  const labels=page.locator('#search-results .search-context');
  await expect(labels.first()).toBeVisible();
  await page.addScriptTag({path:axePath});
  const violations=await page.evaluate(async()=>{
    const result=await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});
    return result.violations.map(item=>({id:item.id,nodes:item.nodes.map(node=>node.target)}));
  });
  expect(violations).toEqual([]);
  const target=new URL(await links.first().getAttribute('href'),page.url()).href;
  await links.first().focus();
  await expect(links.first()).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(target);
  await expect(page.locator('main h1')).toContainText('[30600]');
});

test('series game filter isolates results and restores all published games',async({page,baseURL})=>{
  const seriesURL=new URL('../',baseURL);
  await page.goto(new URL('search.html?q=Technical',seriesURL).href);
  const filter=page.locator('#search-game');
  await expect(filter).toBeVisible();
  await expect(filter).toHaveAccessibleName(/.+/);
  const chapterLinks=page.locator('#search-results a').filter({hasText:/^\[[1-6]0600\]/});
  await expect(chapterLinks).toHaveCount(games.filter(game=>game.guide).length);
  for(const game of games.filter(game=>game.guide)){
    await filter.selectOption(game.id);
    await expect(chapterLinks).toHaveCount(1);
    await expect(chapterLinks).toContainText(`[${sectionNumber(game.id,600)}]`);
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
  await expect(page.locator('#search-query')).toHaveValue('Technical');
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
  await page.locator('#search-query').fill('30600');
  await expect(page.locator('#search-results a').filter({hasText:/^\[30600\]/})).toHaveCount(1);
  await expect(more).not.toBeVisible();
  const narrowedStatus=await page.locator('#search-status').textContent();
  const narrowedTotal=Number(narrowedStatus.match(/(\d+)\s+results?/)[1]);
  expect(narrowedTotal).toBeLessThan(50);
  await expect(results).toHaveCount(narrowedTotal);
});

test('artwork frames and search panels remain unboxed in both themes and narrow layouts',async({page,baseURL})=>{
  for(const width of [1280,320]){
    await page.setViewportSize({width,height:900});
    for(const file of ['../index.html','../search.html']){
      await page.goto(new URL(file,baseURL).href);
      for(const theme of ['dark','light']){
        if(await page.locator('html').getAttribute('data-theme')!==theme)await page.locator('#theme-toggle').click();
        await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
        const panels=page.locator('.home-search');
        await expect(panels).toHaveCount(1);
        const targets=page.locator('[data-art-frame],.home-search');
        const expected=file.includes('index.html')?games.length+otherGames.length+1:1;
        await expect(targets).toHaveCount(expected);
        const styles=await targets.evaluateAll(elements=>elements.map(element=>{const style=getComputedStyle(element);return{background:style.backgroundColor,image:style.backgroundImage,borders:['Top','Right','Bottom','Left'].map(side=>parseFloat(style['border'+side+'Width']))};}));
        for(const style of styles){expect(style.background).toMatch(/^rgba\(0,\s*0,\s*0,\s*0\)$/);expect(style.image).toBe('none');expect(style.borders).toEqual([0,0,0,0]);}
        expect(await panels.evaluate(element=>['Top','Right','Bottom','Left'].map(side=>parseFloat(getComputedStyle(element)['padding'+side])))).toEqual([0,0,0,0]);
        await expect(page.locator('#search-query')).toHaveAccessibleName(/.+/);
        expect(await page.locator('#search-query').evaluate(element=>parseFloat(getComputedStyle(element).borderTopWidth))).toBeGreaterThan(0);
        expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
      }
    }
  }
});

test('theme animation respects reduced motion while keyboard state remains accessible',async({page})=>{
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('index.html');
  const toggle=page.locator('#theme-toggle');
  await expect(toggle).toHaveClass(/\btheme-toggle\b/);
  await expect(toggle.locator('.theme-toggle__track')).toHaveCount(1);
  await expect(toggle.locator('.theme-toggle__moon')).toHaveCount(1);
  await expect(toggle.locator('.theme-toggle__sun')).toHaveCount(1);
  const animated=await toggle.evaluate(element=>[element,...element.querySelectorAll('*')].some(node=>{const style=getComputedStyle(node);return style.transitionDuration.split(',').some(duration=>parseFloat(duration)>0)||style.animationDuration.split(',').some(duration=>parseFloat(duration)>0);}));
  expect(animated).toBe(true);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.reload();
  expect(await page.evaluate(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(true);
  for(const theme of ['light','dark']){
    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('html')).toHaveAttribute('data-theme',theme);
    await expect(toggle).toHaveAttribute('aria-pressed',String(theme==='dark'));
    await expect(toggle).toHaveAccessibleName('Switch to '+(theme==='dark'?'light':'dark')+' theme');
    const moving=await toggle.evaluate(element=>[element,...element.querySelectorAll('*')].filter(node=>{const style=getComputedStyle(node);return style.animationName.split(',').some(name=>name.trim()!=='none')||style.transitionDuration.split(',').some(duration=>parseFloat(duration)>0);}).length);
    expect(moving).toBe(0);
  }
});

test('series filter groups main games and individual spinoffs and restores their URLs',async({page,baseURL})=>{
  const seriesURL=new URL('../',baseURL);
  const filter=page.locator('#search-game');
  for(const file of ['index.html','search.html']){
    await page.goto(new URL(file,seriesURL).href);
    await expect(filter.locator('optgroup')).toHaveCount(2);
    await expect(filter.locator('optgroup[label="Main series"] option')).toHaveCount(games.filter(game=>game.guide).length);
    await expect(filter.locator('optgroup[label="Official Spinoffs"] option')).toHaveCount(otherGames.length);
    expect(await filter.locator('optgroup[label="Main series"] option').evaluateAll(options=>options.map(option=>option.value))).toEqual(games.filter(game=>game.guide).map(game=>game.id));
    expect(await filter.locator('optgroup[label="Official Spinoffs"] option').evaluateAll(options=>options.map(option=>option.value))).toEqual(otherGames.map(game=>game.id));
    const separator=filter.locator(':scope > hr');
    await expect(separator).toHaveCount(1);
    expect(await separator.evaluate(element=>[element.previousElementSibling.label,element.nextElementSibling.label])).toEqual(['Main series','Official Spinoffs']);
  }
  await page.locator('#search-query').fill('Breath');
  await page.locator('#search-query').press('Enter');
  for(const game of otherGames){
    await filter.selectOption(game.id);
    const canonical=page.locator(`#search-results a[href$="#official-${game.id}"]`);
    await expect(canonical).toHaveText(game.name);
    await expect.poll(()=>new URL(page.url()).searchParams.get('game')).toBe(game.id);
    expect(new URL(page.url()).searchParams.get('q')).toBe('Breath');
    for(const other of otherGames.filter(other=>other.id!==game.id))await expect(page.locator(`#search-results a[href$="#official-${other.id}"]`)).toHaveCount(0);
    const contexts=page.locator('#search-results .search-context');
    expect(await contexts.count()).toBeGreaterThan(0);
    for(const context of await contexts.all())await expect(context).toContainText(game.name);
    const targets=await page.locator('#search-results a').evaluateAll(links=>links.map(link=>link.href));
    for(const href of targets){
      const target=new URL(href);
      expect(target.origin).toBe(seriesURL.origin);
      expect([new URL('index.html',seriesURL).pathname,new URL('other-games.html',seriesURL).pathname]).toContain(target.pathname);
    }
    await page.reload();
    await expect(filter).toHaveValue(game.id);
    await expect(page.locator('#search-query')).toHaveValue('Breath');
    await expect(canonical).toHaveText(game.name);
  }
  await filter.selectOption('');
  await page.locator('#search-query').fill('30600');
  await expect(page.locator('#search-results a').filter({hasText:/^\[30600\]/})).toHaveCount(1);
  await expect.poll(()=>new URL(page.url()).searchParams.has('game')).toBe(false);
  const invalid=new URL(page.url());invalid.searchParams.set('game','not-a-published-game');
  await page.goto(invalid.href);
  await expect(filter).toHaveValue('');
  await expect(page.locator('#search-query')).toHaveValue('30600');
  await expect(page.locator('#search-results a').filter({hasText:/^\[30600\]/})).toHaveCount(1);
  await expect.poll(()=>new URL(page.url()).searchParams.has('game')).toBe(false);
});
