import {defineConfig} from '@playwright/test';
import fs from 'node:fs';

const site = JSON.parse(fs.readFileSync(new URL('./data/site.json', import.meta.url),'utf8'));
const base = process.env.BASE_PATH ?? site.basePath;
const address = `http://127.0.0.1:4174${base}bof3/`;

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*browser.spec.mjs',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: 2,
  timeout: 45000,
  expect: {timeout:8000},
  reporter: [['list'],['html',{open:'never'}],['json',{outputFile:'.cache/browser-results.json'}]],
  use: {baseURL:address, trace:'retain-on-failure', screenshot:'only-on-failure'},
  projects: [
    {name:'chromium',use:{browserName:'chromium',viewport:{width:1280,height:900}}},
    {name:'mobile-chromium',use:{browserName:'chromium',viewport:{width:320,height:740},isMobile:true,hasTouch:true}},
    {name:'firefox',use:{browserName:'firefox',viewport:{width:1280,height:900}}},
    {name:'webkit',use:{browserName:'webkit',viewport:{width:1280,height:900}}},
    {name:'mobile-webkit',use:{browserName:'webkit',viewport:{width:390,height:844},isMobile:true,hasTouch:true}}
  ],
  webServer: {
    command: `"${process.execPath}" scripts/serve.mjs`,
    url: address+'index.html',
    env: {PORT:'4174',BASE_PATH:base},
    reuseExistingServer:false,
    timeout:30000
  }
});
