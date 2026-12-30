import {test,expect} from '@playwright/test';
import {createRequire} from 'node:module';

const require=createRequire(import.meta.url);
const axePath=require.resolve('axe-core/axe.min.js');

test('local village inspector handles synthetic inputs, warnings and reset without uploading data',async({page})=>{
  const errors=[],nonReadRequests=[];
  page.on('pageerror',error=>errors.push(error.message));
  page.on('request',request=>{if(!['GET','HEAD'].includes(request.method()))nonReadRequests.push({method:request.method(),url:request.url()});});
  await page.goto('tools/village-inspector.html');
  await expect(page.locator('#village-status')).toHaveText('Choose the format and a local file. Nothing is uploaded.');
  const bytes=Buffer.alloc(0x10B0);
  bytes.writeUInt32LE(45,0x754);bytes.set([20,1,2],0xCEA);
  bytes[0xCF0]=1;bytes[0xCF1]=9;bytes[0xCF8]=1;bytes[0xD00]=1;
  bytes.writeUInt16LE(80,0x70);
  const original=Buffer.from(bytes);
  const choose=(buffer,name='synthetic-payload.dat')=>page.locator('#village-file').setInputFiles({name,mimeType:'application/octet-stream',buffer});
  const inspect=()=>page.locator('#village-inspector').getByRole('button',{name:'Inspect village state',exact:true}).click();
  await choose(bytes);await page.locator('#village-format').selectOption('payload');await inspect();
  await expect(page.locator('#village-results')).toBeVisible();
  await expect(page.locator('#village-population')).toHaveText('3');
  await expect(page.locator('#village-foodStock')).toHaveText('20');
  await expect(page.locator('#village-culture')).toHaveText('2');
  await expect(page.locator('#village-battleCount')).toHaveText('45');
  await expect(page.locator('#village-checksum')).toHaveText('Matches stored checksum');
  await expect(page.locator('#village-jobs tr')).toHaveCount(60);
  await expect(page.locator('#village-rooms tr')).toHaveCount(8);
  await expect(page.locator('#village-warnings li')).toHaveCount(0);
  await expect(page.locator('#village-json')).toHaveJSProperty('readOnly',true);
  const report=JSON.parse(await page.locator('#village-json').inputValue());
  expect(report.population).toBe(3);expect(report.foodStock).toBe(20);expect(report.checksum.valid).toBe(true);
  expect(bytes.equals(original)).toBe(true);

  const corrupt=Buffer.from(bytes);corrupt[0x70]++;
  await choose(corrupt,'checksum-warning.dat');await inspect();
  await expect(page.locator('#village-results')).toBeVisible();
  await expect(page.locator('#village-warnings')).toContainText('checksum');
  await expect(page.locator('#village-checksum')).toHaveText('Does not match stored checksum');

  const badFrame=Buffer.alloc(0x12B0);
  await choose(badFrame,'bad-frame.dat');await page.locator('#village-format').selectOption('save-frame');await inspect();
  await expect(page.locator('#village-status')).toContainText('invalid-header');
  await expect(page.locator('#village-results')).toBeHidden();
  await expect(page.locator('#village-json')).toHaveValue('');
  await expect(page.locator('#village-jobs tr')).toHaveCount(0);
  await expect(page.locator('#village-rooms tr')).toHaveCount(0);

  await page.locator('#village-inspector').getByRole('button',{name:'Clear',exact:true}).click();
  await expect(page.locator('#village-status')).toHaveText('Choose the format and a local file. Nothing is uploaded.');
  await expect(page.locator('#village-format')).toHaveValue('');
  expect(await page.locator('#village-file').evaluate(element=>element.files.length)).toBe(0);
  await expect(page.locator('#village-warnings li')).toHaveCount(0);
  await inspect();
  await expect(page.locator('#village-status')).toContainText('Choose a payload');

  await choose(bytes);await page.locator('#village-format').selectOption('payload');await inspect();
  await expect(page.locator('#village-results')).toBeVisible();
  await page.addScriptTag({path:axePath});
  const violations=await page.evaluate(async()=>{
    const result=await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa']}});
    return result.violations.map(item=>({id:item.id,nodes:item.nodes.map(node=>node.target)}));
  });
  expect(violations).toEqual([]);
  expect(nonReadRequests).toEqual([]);
  expect(errors).toEqual([]);
});
