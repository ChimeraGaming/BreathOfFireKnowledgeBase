import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import Ajv from 'ajv';
import {root,readJSON} from './lib.mjs';

const validate=new Ajv({allErrors:true,strict:true}).compile(await readJSON('data/schemas/other-games.schema.json'));
export function validateOtherGames(records){
  const errors=[];
  if(!validate(records))errors.push(...validate.errors.map(error=>`other-games${error.instancePath}: ${error.message}`));
  const ids=new Set();
  for(const game of Array.isArray(records)?records:[]){
    if(!game||typeof game!=='object')continue;
    if(ids.has(game.id))errors.push(`other-games: duplicate identifier ${game.id}`);
    ids.add(game.id);
    for(const source of Array.isArray(game.sources)?game.sources:[]){
      try{
        const url=new URL(source.url);
        if(!['http:','https:'].includes(url.protocol)||url.username||url.password||/\s/.test(source.url))throw Error();
      }catch{errors.push(`other-games/${game.id}: invalid source URL`);}
    }
  }
  return errors;
}
export async function otherGames(){
  const records=await readJSON('data/other-games.json'),errors=validateOtherGames(records);
  if(errors.length)throw Error(errors.join('\n'));
  return records;
}
export async function syncOtherGames({check=false}={}){
  const file=path.join(root,'README.md'),source=await fs.readFile(file,'utf8');
  const start='<!-- other-games:start -->',end='<!-- other-games:end -->';
  const first=source.indexOf(start),last=source.indexOf(end);
  if(first<0||last<first||source.indexOf(start,first+1)>=0||source.indexOf(end,last+1)>=0)throw Error('README needs one other-games:start / other-games:end block.');
  const text=value=>value.replaceAll('[','\\[').replaceAll(']','\\]');
  const list=(await otherGames()).map(game=>`- [${text(game.name)}](docs/other-games.md) - ${game.description}`).join('\n');
  const next=source.slice(0,first+start.length)+'\n'+list+'\n'+source.slice(last);
  if(source===next)return true;
  if(check)return false;
  await fs.writeFile(file,next);return true;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
  await syncOtherGames();console.log('Updated the README list of other official games.');
}
