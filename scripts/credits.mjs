import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {root,allResources,readJSON} from './lib.mjs';
import {otherGames} from './other-games.mjs';
import {artwork} from './artwork.mjs';
import {illustrations,illustrationCredits} from './illustrations.mjs';

export const CREDIT_START='<!-- credits:start -->';
export const CREDIT_END='<!-- credits:end -->';
const text=value=>String(value).replace(/\r?\n/g,' ').replace(/[\\|<>\[\]]/g,character=>'\\'+character);
const compare=(a,b)=>a<b?-1:a>b?1:0;
export function creditsMarkdown(records){
  const authors=new Map();
  const seen=new Set();
  for(const record of [...records].sort((a,b)=>compare(a.id,b.id))){
    const key=record.author+'\n'+record.canonicalUrl+'\n'+record.name;
    if(seen.has(key))continue;
    seen.add(key);
    if(!authors.has(record.author))authors.set(record.author,[]);
    authors.get(record.author).push(record);
  }
  const rows=[...authors].sort(([a],[b])=>compare(a,b)).map(([author,projects])=>`| ${text(author)} | ${projects.map(project=>`[${text(project.name)}](${project.canonicalUrl.replaceAll('(','%28').replaceAll(')','%29')})`).join(', ')} |`);
  return ['| Author or credited group | Work referenced |','| --- | --- |',...rows].join('\n');
}
export function replaceCredits(readme,records){
  const start=readme.indexOf(CREDIT_START),end=readme.indexOf(CREDIT_END);
  if(start<0||end<start||readme.indexOf(CREDIT_START,start+1)>=0||readme.indexOf(CREDIT_END,end+1)>=0)throw Error('README needs one credits:start / credits:end block.');
  return readme.slice(0,start+CREDIT_START.length)+'\n'+creditsMarkdown(records)+'\n'+readme.slice(end);
}
export async function syncReadmeCredits({check=false}={}){
  const other=await otherGames();
  const extra=other.flatMap(game=>game.sources.map((source,index)=>({id:`other-${game.id}-${index}`,name:source.title,author:source.credit,canonicalUrl:source.url})));
  const games=await readJSON('data/games.json'),regions={japanese:'Japanese','north-american':'North American',european:'European'};
  extra.push(...(await artwork(games)).map(record=>({id:`art-${record.gameId}-${record.region}`,name:`${[...games,...other].find(game=>game.id===record.gameId).name}: ${regions[record.region]} artwork reference`,author:record.credit,canonicalUrl:record.sourcePage})));
  extra.push(...illustrationCredits(await illustrations()));
  const filename=path.join(root,'README.md'),current=await fs.readFile(filename,'utf8'),expected=replaceCredits(current,[...await allResources(),...extra]);
  if(current===expected)return true;
  if(check)return false;
  await fs.writeFile(filename,expected);return true;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  if(!await syncReadmeCredits({check:process.argv.includes('--check')})){console.error('README credits are out of date. Run npm run credits.');process.exitCode=1;}
}
