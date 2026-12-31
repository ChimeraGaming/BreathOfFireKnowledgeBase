import MarkdownIt from 'markdown-it';
import {basePath,route} from './lib.mjs';
import {ILLUSTRATION_TOPICS} from './illustrations.mjs';

const parser=new MarkdownIt({html:true});
const plain=value=>parser.parseInline(String(value??''),{}).flatMap(token=>(token.children??[]).filter(child=>['text','code_inline'].includes(child.type)).map(child=>child.content)).join('').replace(/\s+/g,' ').trim();

export const mainGameSearchKeywords=(entry,game)=>[entry.keywords,`${game.id} BoF${game.name.match(/Fire ([IV]+)/)?.[1]??''} Breath of Fire ${game.id.slice(-1)}`].filter(Boolean).join(' ');

export function illustrationSearch(records,games,base){
  basePath(base);
  const byGame=new Map(games.map(game=>[game.id,game])),seen=new Set();
  return records.map(record=>{
    const game=byGame.get(record.gameId),main=/^bof[1-6]$/.test(record.gameId??'');
    if(!game)throw Error(`Illustration ${record.id}: unknown search game ${record.gameId}`);
    if(!/^[a-z][a-z0-9-]+$/.test(record.id??'')||seen.has(record.id))throw Error('Illustration search requires distinct valid figure identifiers.');
    seen.add(record.id);
    const prefix=`games/${game.id}/docs/`;
    if(typeof record.file!=='string'||record.file.includes('..')||record.file.includes('\\')||!(main?record.file.startsWith(prefix)&&record.file.endsWith('.md'):record.file==='docs/other-games.md'))throw Error(`Illustration ${record.id}: search target must belong to its game`);
    const target=main?`${game.id}/${route(record.file.slice(prefix.length))}`:'other-games.html';
    const topics=record.topics.map(topic=>{
      if(!Object.hasOwn(ILLUSTRATION_TOPICS,topic))throw Error(`Illustration ${record.id}: unknown search topic ${topic}`);
      return ILLUSTRATION_TOPICS[topic];
    });
    const subjects=record.subjects.map(plain),title=plain(record.title),caption=plain(record.caption);
    const context=`Illustration / ${topics.join(', ')}`;
    return {
      illustrationId:record.id,
      title:`Image: ${title}`,
      context:main?context:`${game.name} / ${context}`,
      url:`${base}${target}#figure-${record.id}`,
      gameId:game.id,gameName:game.name,...(main?{}:{gameType:'official-spinoff'}),
      keywords:[game.id,game.name,record.id,`figure-${record.id}`,record.section,...record.topics,...topics,...subjects].map(plain).join(' '),
      text:[title,`Topics: ${topics.join(', ')}`,`Subjects: ${subjects.join(', ')}`,caption,plain(record.alt),plain(record.version),plain(record.credit),plain(record.sourcePage),plain(record.imageUrl),plain(record.rights),`Figure: ${record.id}`,`Section: ${plain(record.section)}`,record.file].filter(Boolean).join('\n'),
      summary:caption,
    };
  });
}

export function validateIllustrationSearch(entries,expected){
  const errors=[],known=new Set(expected.map(entry=>entry.illustrationId));
  const figures=entries.filter(entry=>entry&&(Object.hasOwn(entry,'illustrationId')||/#figure-/.test(entry.url??'')));
  const fields=['illustrationId','title','context','url','gameId','gameName','gameType','keywords','text','summary'];
  for(const entry of expected){
    const matches=figures.filter(actual=>actual.illustrationId===entry.illustrationId||actual.url===entry.url);
    if(matches.length!==1)errors.push(`illustration search/${entry.illustrationId}: expected one source entry`);
    else if(fields.some(field=>matches[0][field]!==entry[field]))errors.push(`illustration search/${entry.illustrationId}: content differs from source metadata`);
  }
  for(const entry of figures)if(!known.has(entry.illustrationId))errors.push(`illustration search/${entry.illustrationId??entry.url}: no registered source illustration`);
  return errors;
}
