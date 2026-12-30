import {test,expect} from '@playwright/test';
import fs from 'node:fs/promises';
import path from 'node:path';
import {createRequire} from 'node:module';

const require = createRequire(import.meta.url);
const axePath = require.resolve('axe-core/axe.min.js');
const pageErrors = new WeakMap();
test.beforeEach(async({page})=>{
  const errors=[];
  pageErrors.set(page,errors);
  page.on('pageerror',error=>errors.push(error.message));
});
test.afterEach(async({page})=>expect(pageErrors.get(page)).toEqual([]));

test('series index lists five games and publishes a guide only for III',async({page,baseURL},testInfo)=>{
  const seriesURL=new URL('../index.html',baseURL).href;
  await page.goto(seriesURL);
  await expect(page.locator('main h1')).toHaveText('Five-game index');
  const rows=page.locator('#game-index tbody tr');
  await expect(rows).toHaveCount(5);
  const names=['Breath of Fire I','Breath of Fire II','Breath of Fire III','Breath of Fire IV','Breath of Fire V: Dragon Quarter'];
  for(let i=0;i<names.length;i++) {
    await expect(rows.nth(i).locator('td').first()).toHaveText(names[i]);
    await expect(rows.nth(i).getByRole('link')).toHaveCount(i===2?1:0);
    if(i!==2) await expect(rows.nth(i)).toContainText('No guide published');
  }
  const guide=page.locator('#game-index a');
  await expect(guide).toHaveAttribute('href',new URL('index.html',baseURL).pathname);
  await guide.click();
  await expect(page.locator('main h1')).toContainText('[0000]');
  await page.locator('.utility-bar').getByRole('link',{name:'Five-game index',exact:true}).click();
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

test('local EMI inspector reads synthetic files, clears invalid results and makes no upload requests',async({page})=>{
  const nonReadRequests=[];
  page.on('request',request=>{if(!['GET','HEAD'].includes(request.method()))nonReadRequests.push({method:request.method(),url:request.url()});});
  await page.goto('tools/local-inspector.html');
  await expect(page.locator('#emi-status')).toHaveText('Choose a local file. Nothing is uploaded.');
  const bytes=Buffer.alloc(2052,0x2e);
  bytes.writeUInt32LE(1,0);bytes.writeUInt32LE(1,4);bytes.write('MATH_TBL',8,'ascii');
  bytes.writeUInt32LE(4,16);bytes.writeUInt32LE(0x80104000,20);bytes.writeUInt32LE(0x12345678,24);
  bytes.writeUInt16LE(0,28);bytes.writeUInt16LE(0x2e2e,30);bytes.writeUInt32LE(0x12345678,2048);
  const source=Buffer.from(bytes);
  const choose=async(buffer,name='synthetic.emi')=>page.locator('#emi-file').setInputFiles({name,mimeType:'application/octet-stream',buffer});
  const inspect=()=>page.locator('#emi-inspector').getByRole('button',{name:'Inspect locally'}).click();
  await choose(bytes);
  await page.locator('#emi-version').selectOption('psx-us-slus-00422');
  await inspect();
  await expect(page.locator('#emi-results')).toBeVisible();
  await expect(page.locator('#emi-entries tr')).toHaveCount(1);
  await expect(page.locator('#emi-entries tr')).toContainText('0x00000800');
  await expect(page.locator('#emi-entries tr')).toContainText('CPU destination');
  const report=JSON.parse(await page.locator('#emi-json').inputValue());
  expect(report.entryCount).toBe(1);expect(report.gameVersion).toBe('psx-us-slus-00422');
  expect(report.warnings).toEqual([]);
  await expect(page.locator('#emi-json')).toHaveJSProperty('readOnly',true);
  expect(bytes.equals(source)).toBe(true);

  const warning=Buffer.from(bytes);warning.writeUInt16LE(0,30);
  await choose(warning,'padding.emi');await inspect();
  await expect(page.locator('#emi-warnings')).toContainText('ROW_PADDING');
  await page.locator('#emi-strict').check();await inspect();
  await expect(page.locator('#emi-status')).toContainText('PROFILE_MISMATCH');
  await expect(page.locator('#emi-results')).toBeHidden();
  await expect(page.locator('#emi-entries tr')).toHaveCount(0);
  await expect(page.locator('#emi-json')).toHaveValue('');

  await page.locator('#emi-strict').uncheck();
  const invalid=Buffer.from(bytes);invalid[8]=0;
  await choose(invalid,'invalid.emi');await inspect();
  await expect(page.locator('#emi-status')).toContainText('BAD_MAGIC');
  await expect(page.locator('#emi-results')).toBeHidden();
  await page.locator('#emi-inspector').getByRole('button',{name:'Clear',exact:true}).click();
  await expect(page.locator('#emi-status')).toHaveText('Choose a local file. Nothing is uploaded.');
  await expect(page.locator('#emi-warnings li')).toHaveCount(0);
  expect(await page.locator('#emi-file').evaluate(element=>element.files.length)).toBe(0);
  await inspect();
  await expect(page.locator('#emi-status')).toContainText('Choose an EMI archive');
  await choose(bytes);await inspect();
  await expect(page.locator('#emi-results')).toBeVisible();

  await page.addScriptTag({path:axePath});
  const violations=await page.evaluate(async()=>{
    const result=await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}});
    return result.violations.map(item=>({id:item.id,nodes:item.nodes.map(node=>node.target)}));
  });
  expect(violations).toEqual([]);
  expect(nonReadRequests).toEqual([]);
});
