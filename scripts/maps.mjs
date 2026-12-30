import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {root,readJSON} from './lib.mjs';

export async function mapEditors(){
  const games=await readJSON('data/games.json'),rows=await readJSON('data/map-editors.json');
  if(rows.length!==games.length||new Set(rows.map(row=>row.gameId)).size!==games.length)throw Error('Map editor index must cover each game once.');
  return games.map(game=>{
    const row=rows.find(row=>row.gameId===game.id);
    if(!row||typeof row.description!=='string'||!row.description.trim())throw Error(`Missing map editor description for ${game.id}.`);
    if(row.name&&(!row.url?.startsWith('https://')||!row.evidence?.startsWith('https://')||!row.guide?.startsWith(game.id+'/')))throw Error(`Incomplete map editor reference for ${game.id}.`);
    return {...row,gameName:game.name};
  });
}

export function mapEditorsMarkdown(rows){
  const text=value=>value.replaceAll('|','\\|');
  return '| Game | Map editor | Description |\n| --- | --- | --- |\n'+rows.map(row=>`| ${text(row.gameName)} | ${row.name?`[${text(row.name)}](${row.url})`:'Still looking'} | ${text(row.description)} |`).join('\n');
}

export async function syncMapEditors({check=false}={}){
  const file=path.join(root,'README.md'),source=await fs.readFile(file,'utf8');
  const start='<!-- map-editors:start -->',end='<!-- map-editors:end -->';
  const first=source.indexOf(start),last=source.indexOf(end);
  if(first<0||last<first)throw Error('README map editor markers are missing.');
  const next=source.slice(0,first+start.length)+'\n'+mapEditorsMarkdown(await mapEditors())+'\n'+source.slice(last);
  if(source===next)return true;
  if(check)return false;
  await fs.writeFile(file,next);return true;
}

if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
  await syncMapEditors();console.log('Updated the README map editor index.');
}
