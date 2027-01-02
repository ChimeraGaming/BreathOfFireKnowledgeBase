import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {root,readJSON,walk,escapeHTML as e} from './lib.mjs';
import {PICTURE_LANGUAGES} from './picture-language.mjs';

const blockPattern=/<!-- illustration:([a-z0-9-]+) -->[\s\S]*?<!-- \/illustration:\1 -->/g;
const escapePattern=value=>value.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const markdownText=value=>value.replace(/[\\[\]*_`<>|]/g,'\\$&').replace(/\r?\n/g,' ');
const markdownURL=value=>value.replaceAll('(','%28').replaceAll(')','%29');
const url=value=>{try{if(typeof value!=='string'||!/^https:\/\//i.test(value)||/[\\\s]/.test(value))return false;const parsed=new URL(value);return parsed.protocol==='https:'&&!parsed.username&&!parsed.password;}catch{return false;}};

export const ILLUSTRATION_TOPICS={characters:'Characters',enemies:'Enemies',bosses:'Bosses',items:'Items',equipment:'Equipment',abilities:'Skills and magic',transformations:'Transformations',locations:'Towns and dungeons','world-maps':'World maps',combat:'Combat',menus:'Menus',shops:'Shops',masters:'Masters',fishing:'Fishing',settlements:'Town and colony management',minigames:'Minigames',story:'Story scenes','community-tools':'Community tools',technical:'Technical diagrams'};

export function validateIllustrations(records,games){
  if(!Array.isArray(records))return ['Illustrations must be an array.'];
  const errors=[],ids=new Set(),known=new Map(games.map(game=>[game.id,game]));
  for(const record of records){
    if(!record||typeof record!=='object'){errors.push('Illustration record required.');continue;}
    const label=`illustration/${record.id??'unknown'}`,game=known.get(record.gameId);
    if(typeof record.id!=='string'||!/^[a-z][a-z0-9-]+$/.test(record.id)||ids.has(record.id))errors.push(`${label}: unique identifier required`);
    ids.add(record.id);
    if(!game)errors.push(`${label}: unknown game`);
    for(const field of ['title','section','alt','caption','credit','version','rights','verifiedOn'])if(typeof record[field]!=='string'||!record[field].trim()||/[\r\n]/.test(record[field]))errors.push(`${label}: ${field} required on one line`);
    if(!url(record.sourcePage)||!url(record.imageUrl))errors.push(`${label}: HTTPS source and image URLs required`);
    if(!Number.isInteger(record.width)||record.width<1||record.width>12000||!Number.isInteger(record.height)||record.height<1||record.height>12000)errors.push(`${label}: native pixel dimensions required`);
    if(record.usage!=='remote-reference')errors.push(`${label}: use the source-hosted image`);
    if(!['screenshot','tool-screenshot','diagram','official-artwork','guide-map','photograph'].includes(record.kind))errors.push(`${label}: unknown image kind`);
    if(!Object.hasOwn(PICTURE_LANGUAGES,record.language??''))errors.push(`${label}: language must be japanese, english or none`);
    if(record.scene!==undefined&&(typeof record.scene!=='string'||!/^[a-z][a-z0-9-]+$/.test(record.scene)))errors.push(`${label}: invalid scene name`);
    if(!Array.isArray(record.topics)||!record.topics.length||new Set(record.topics).size!==record.topics.length||record.topics.some(topic=>!Object.hasOwn(ILLUSTRATION_TOPICS,topic)))errors.push(`${label}: known, distinct image topics required`);
    if(!Array.isArray(record.subjects)||!record.subjects.length||new Set(record.subjects).size!==record.subjects.length||record.subjects.some(subject=>typeof subject!=='string'||!subject.trim()||/[\r\n<>]/.test(subject)))errors.push(`${label}: distinct pictured subjects required`);
    if(record.kind==='tool-screenshot'&&(!Array.isArray(record.topics)||record.topics.length!==1||record.topics[0]!=='community-tools'))errors.push(`${label}: community interfaces must stay separate from original-game coverage`);
    if(typeof record.verifiedOn==='string'&&!/^\d{4}-\d{2}-\d{2}$/.test(record.verifiedOn))errors.push(`${label}: verification date required`);
    const main=/^bof[1-6]$/.test(record.gameId??'');
    if(typeof record.file!=='string'||record.file.includes('..')||record.file.includes('\\')||!(main?record.file.startsWith(`games/${record.gameId}/docs/`)&&record.file.endsWith('.md'):record.file==='docs/other-games.md'))errors.push(`${label}: source file must belong to its game`);
    if(main&&!(new RegExp(`^${record.gameId.slice(-1)}[0-9]{4}$`)).test(record.section??''))errors.push(`${label}: section belongs to another game`);
    if(!main&&game&&record.section!==game.name)errors.push(`${label}: mobile section must identify its game`);
    if(record.subsection!==undefined&&(main||typeof record.subsection!=='string'||!record.subsection.trim()||/[\r\n<>]/.test(record.subsection)))errors.push(`${label}: a mobile subsection must be a single heading within its game`);
  }
  for(const [alt,rows] of Map.groupBy(records.filter(record=>typeof record?.alt==='string'),record=>record.alt))if(new Set(rows.map(row=>row.caption)).size>1)errors.push(`illustrations ${rows.slice(0,3).map(row=>row.id).join(', ')}: the same hover text on pictures with different captions: ${alt.slice(0,60)}`);
  const scenes=Map.groupBy(records.filter(record=>record?.scene!==undefined),record=>record.scene);
  for(const [scene,rows] of scenes){
    if(rows.length!==2||!rows.some(row=>row.language==='japanese')||!rows.some(row=>row.language==='english'))errors.push(`scene/${scene}: one Japanese and one English picture required`);
    if(new Set(rows.map(row=>JSON.stringify([row.gameId,row.file,row.section,row.subsection]))).size!==1)errors.push(`scene/${scene}: both pictures must be in the same place`);
  }
  return errors;
}

export async function illustrations(){
  const records=await readJSON('data/illustrations.json');
  const errors=validateIllustrations(records,[...await readJSON('data/games.json'),...await readJSON('data/other-games.json')]);
  if(errors.length)throw Error(errors.join('\n'));
  return records;
}

export function illustrationMarkdown(record){
  return `<!-- illustration:${record.id} -->\n![${markdownText(record.alt)}](${markdownURL(record.imageUrl)})\n\n*${markdownText(record.caption)}*\n\n${markdownText(record.version)}. ${markdownText(record.credit)} [Source](${markdownURL(record.sourcePage)}).\n<!-- /illustration:${record.id} -->`;
}

export function renderIllustrations(source,records,file){
  const byId=new Map(records.map(record=>[record.id,record]));
  const seen=new Set();
  const result=source.replace(blockPattern,(_,id)=>{
    const record=byId.get(id);
    if(!record)throw Error(`Unknown illustration ${id}`);
    if(seen.has(id))throw Error(`Repeated illustration ${id}`);
    if(file&&record.file!==file)throw Error(`Illustration ${id} belongs to ${record.file}`);
    seen.add(id);
    const width=Math.min(record.width*(record.width<400?2:1),720,640*record.width/record.height);
    const language=PICTURE_LANGUAGES[record.language],other=record.language==='japanese'?'English':'Japanese';
    const languageNote=language?`<span class="figure-language">${language} picture.${record.scene?'':` <span class="figure-language-missing">No ${other} picture of this yet.</span>`}</span> `:'';
    return `<figure class="guide-figure" id="figure-${e(id)}"${language?` data-language="${e(record.language)}"`:''}${record.scene?` data-scene="${e(record.scene)}"`:''}><a class="guide-image" href="${e(record.imageUrl)}" style="max-width:${width}px" aria-label="Enlarge image: ${e(record.title)}"><img src="${e(record.imageUrl)}" width="${record.width}" height="${record.height}" style="aspect-ratio:${record.width}/${record.height}" alt="${e(record.alt)}" title="${e(record.alt)}" loading="lazy" decoding="async" referrerpolicy="no-referrer"></a><figcaption><span class="figure-caption">${e(record.caption)}</span><span class="figure-credit">${languageNote}${e(record.version)}. ${e(record.credit)} <a href="${e(record.sourcePage)}">Source</a>.</span></figcaption></figure>`;
  });
  if(/<!--\s*\/?illustration:/.test(result))throw Error('Unbalanced illustration markers.');
  return result;
}

// The series page shows pictures that already belong to a game page. It names the game in each caption.
export function renderSeriesPictures(source,records,games,base){
  const shown=new Set([...source.matchAll(/<!-- picture:([a-z0-9-]+) -->/g)].map(match=>match[1]));
  const linked=source.replace(/\]\(\.\.\/games\/(bof[1-6])\/docs\/([a-z0-9/-]+)\.md(?:#(\d{5}))?\)/g,(_,game,page,section)=>`](${base}${game}/${page}.html${section?'#'+section:''})`);
  return linked.replace(/<!-- picture:([a-z0-9-]+) -->/g,(_,id)=>{
    const record=records.find(row=>row.id===id);
    if(!record)throw Error(`Unknown series picture ${id}`);
    const game=games.find(row=>row.id===record.gameId).name;
    const row={...record,alt:`${game}. ${record.alt}`,caption:`${game}. ${record.caption}`};
    if(record.scene&&!records.some(other=>other.scene===record.scene&&other.id!==id&&shown.has(other.id)))delete row.scene;
    return renderIllustrations(illustrationMarkdown(row),[row]);
  });
}

export function syncIllustrationSource(source,records){
  let result=source.replace(/\r\n/g,'\n').replace(/\n*<!-- illustration:([a-z0-9-]+) -->[\s\S]*?<!-- \/illustration:\1 -->\n*/g,'\n\n');
  if(/<!--\s*\/?illustration:/.test(result))throw Error('Unbalanced illustration markers.');
  const sections=new Map();
  for(const record of records){
    const key=JSON.stringify([record.section,record.subsection??null]);
    if(!sections.has(key))sections.set(key,[]);
    sections.get(key).push(record);
  }
  for(const [key,rows] of sections){
    const [section,subsection]=JSON.parse(key);
    const pattern=/^[1-6][0-9]{4}$/.test(section)?new RegExp(`^#{1,4} \\[${section}\\][^\\n]*(?:\\n|$)`,'gm'):new RegExp(`^## ${escapePattern(section)}(?:\\n|$)`,'gm');
    const matches=[...result.matchAll(pattern)];
    if(matches.length!==1)throw Error(`Illustration section ${section} must occur once`);
    let heading=matches[0];
    if(subsection){
      const start=heading.index+heading[0].length,tail=result.slice(start),next=tail.search(/^#{1,2} /m);
      const block=next<0?tail:tail.slice(0,next);
      const children=[...block.matchAll(new RegExp(`^### ${escapePattern(subsection)}(?:\\n|$)`,'gm'))];
      if(children.length!==1)throw Error(`Illustration subsection ${subsection} must occur once within ${section}`);
      heading={0:children[0][0],index:start+children[0].index};
    }
    let insert=heading.index+heading[0].length;
    const paragraph=offset=>result.slice(offset).match(/^\n*([^\n]+(?:\n(?!\n)[^\n]+)*)(?:\n\n|$)/);
    let first=paragraph(insert);
    while(first&&/^\*\*(?:Japanese title|English gloss):/.test(first[1])){insert+=first[0].length;first=paragraph(insert);}
    // Keep a normal introductory paragraph before the image, but never split a list, table or code block.
    if(first&&!/^(?:#|\||`|~|>|<|[-*+] |\d+\. )/.test(first[1]))insert+=first[0].length;
    result=result.slice(0,insert).trimEnd()+'\n\n'+rows.map(illustrationMarkdown).join('\n\n')+'\n\n'+result.slice(insert).trimStart();
  }
  return result.replace(/\n+$/,'')+'\n';
}

export function illustrationCredits(records){
  return records.map(record=>({id:`illustration-${record.id}`,name:record.title,author:record.credit,canonicalUrl:record.sourcePage}));
}

export function illustrationIndex(records,games){
  return ['| Game / subject | Pictured version | Image and source credits |','| --- | --- | --- |',...records.map(record=>`| ${markdownText(games.find(game=>game.id===record.gameId).name)}: ${markdownText(record.title)} | ${markdownText(record.version)} | ${markdownText(record.credit)} [Source](${markdownURL(record.sourcePage)}) |`)].join('\n');
}

export async function syncIllustrations({check=false}={}){
  const records=await illustrations(),byFile=new Map();
  for(const record of records){if(!byFile.has(record.file))byFile.set(record.file,[]);byFile.get(record.file).push(record);}
  const main=await readJSON('data/games.json');
  const files=[...(await Promise.all(main.map(game=>walk(path.join(root,game.directory,'docs'),'.md')))).flat(),path.join(root,'docs/other-games.md')];
  const sources=new Map(await Promise.all(files.map(async filename=>[path.relative(root,filename).replaceAll('\\','/'),await fs.readFile(filename,'utf8')])));
  for(const [file,source] of sources)if(/<!--\s*\/?illustration:/.test(source)&&!byFile.has(file))byFile.set(file,[]);
  let current=true;
  for(const [file,rows] of byFile){
    const filename=path.join(root,file),source=sources.get(file)??await fs.readFile(filename,'utf8'),expected=syncIllustrationSource(source,rows);
    if(source.replace(/\r\n/g,'\n')!==expected){current=false;if(!check)await fs.writeFile(filename,expected);}
  }
  const filename=path.join(root,'docs/artwork.md'),source=await fs.readFile(filename,'utf8');
  const games=[...await readJSON('data/games.json'),...await readJSON('data/other-games.json')];
  const index='<!-- illustrations:start -->\n'+illustrationIndex(records,games)+'\n<!-- illustrations:end -->';
  const pattern=/<!-- illustrations:start -->[\s\S]*?<!-- illustrations:end -->/;
  if(!pattern.test(source))throw Error('Artwork sources need one illustrations index block.');
  const expected=source.replace(pattern,index);
  if(source!==expected){current=false;if(!check)await fs.writeFile(filename,expected);}
  return check?current:true;
}

if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  if(!await syncIllustrations({check:process.argv.includes('--check')})){console.error('Guide images or credits are out of date. Run npm run illustrations.');process.exitCode=1;}
}
