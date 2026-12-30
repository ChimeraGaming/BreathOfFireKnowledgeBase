import test from 'node:test';
import assert from 'node:assert/strict';
import {readJSON} from '../scripts/lib.mjs';
import {otherGames,otherGameSearch} from '../scripts/other-games.mjs';
import {validateAggregateSearch} from '../scripts/validate.mjs';

const mainGames=(await readJSON('data/games.json')).filter(game=>game.guide);
const spinoffs=await otherGames();
const sectionNumber=(gameId,local)=>String(Number(gameId.slice(3))*10000+local);

function fixture(base='/guide/'){
  const origin='https://example.test',games=structuredClone(mainGames),officialGames=structuredClone(spinoffs);
  const gameIndexes=new Map(games.map(game=>[game.id,[{title:`[${sectionNumber(game.id,600)}] Technical Specifications`,context:'Technical Specifications',url:`${base}${game.id}/technical/index.html#${sectionNumber(game.id,600)}`,text:`${game.name} memory and formats`,summary:'A separate main-game reference'}]]));
  const source=['# Other official Breath of Fire games','Series introduction.',...officialGames.flatMap(game=>[`## ${game.name}`,game.description,'### Controls and systems',`${game.id} has its own documented systems.`]),'## Source boundaries','Announcements and gameplay tests are different evidence.'].join('\n\n');
  const officialEntries=otherGameSearch(source,officialGames,base);
  const entries=games.flatMap(game=>gameIndexes.get(game.id).map(entry=>({...entry,gameId:game.id,gameName:game.name,context:`${game.name} / ${entry.context}`,keywords:game.id}))).concat(structuredClone(officialEntries),{title:'Website',context:'Website',url:base+'index.html',text:'Series index'});
  const manifest={searchEntries:entries.length,games:games.map(game=>({id:game.id,searchEntries:gameIndexes.get(game.id).length}))};
  return {entries,games,base,origin,gameIndexes,officialGames,officialEntries,manifest};
}
const officialEntry=data=>data.entries.find(entry=>entry.gameId===data.officialGames[0].id);
const errors=data=>validateAggregateSearch(data).join('\n');

test('aggregate search keeps all six main guides and five official spinoffs under project and root bases',()=>{
  assert.equal(mainGames.length,6);
  assert.equal(spinoffs.length,5);
  for(const base of ['/guide/','/']){
    const data=fixture(base);
    assert.deepEqual(validateAggregateSearch(data),[]);
    const chapters=data.entries.filter(entry=>/^\[[1-6]0600\]/.test(entry.title));
    assert.equal(chapters.length,6);
    assert.equal(new Set(chapters.map(entry=>entry.title.match(/^\[(\d{5})\]/)[1])).size,6);
    for(const game of data.officialGames){
      const entries=data.entries.filter(entry=>entry.gameId===game.id);
      assert.equal(entries.length,3);
      assert.ok(entries.some(entry=>entry.url===`${base}index.html#official-${game.id}`));
      assert.ok(entries.some(entry=>entry.url.startsWith(`${base}other-games.html#`)));
      assert.ok(entries.every(entry=>entry.gameType==='official-spinoff'));
    }
  }
});

test('official source comparison rejects missing, duplicate and stale entries even with a corrected manifest count',()=>{
  const mutations=[
    data=>{data.entries=data.entries.filter(entry=>entry.gameId!==data.officialGames[0].id);},
    data=>{data.entries.push(structuredClone(officialEntry(data)));},
    data=>{officialEntry(data).text='Stale systems and source credits';},
    data=>{officialEntry(data).summary='Outdated summary';},
    data=>{officialEntry(data).keywords='unrelated-keywords';},
    data=>{officialEntry(data).title='Another game title';},
  ];
  for(const mutate of mutations){
    const data=fixture();mutate(data);data.manifest.searchEntries=data.entries.length;
    assert.match(errors(data),/differs from official game source/);
  }
});

test('official results reject wrong identity, type, context and cross-game targets',()=>{
  const mutations=[
    [data=>{officialEntry(data).gameName='Wrong game';},/gameName differs/],
    [data=>{delete officialEntry(data).gameType;},/requires official-spinoff gameType/],
    [data=>{officialEntry(data).gameType='main';},/requires official-spinoff gameType/],
    [data=>{officialEntry(data).context='Unscoped systems';},/context must identify its game/],
    [data=>{officialEntry(data).gameId='unknown-official-game';},/unknown or unpublished gameId/],
    [data=>{officialEntry(data).url=`${data.base}index.html#official-${data.officialGames[1].id}`;},/outside this official game's source entries/],
    [data=>{officialEntry(data).url=data.officialEntries.find(entry=>entry.gameId===data.officialGames[1].id&&entry.url.includes('other-games.html')).url;},/outside this official game's source entries/],
    [data=>{officialEntry(data).url=`${data.base}bof3/technical/index.html#30600`;},/outside this official game's source entries/],
    [data=>{officialEntry(data).url=`${data.base}bof3/../other-games.html#unknown`;},/outside this official game's source entries/],
    [data=>{officialEntry(data).url='https://elsewhere.test/guide/other-games.html';},/within the website/],
  ];
  for(const [mutate,expected] of mutations){const data=fixture();mutate(data);assert.match(errors(data),expected);}
});

test('official anchors cannot lose their identity or masquerade as main-guide content',()=>{
  const data=fixture(),entry=officialEntry(data);
  delete entry.gameId;delete entry.gameName;delete entry.gameType;
  assert.match(errors(data),/game target is missing gameId/);
  const main=fixture();main.entries[0].gameType='official-spinoff';
  assert.match(errors(main),/main guide entry must not use gameType/);
  const collision=fixture();collision.officialGames[0].id=collision.games[0].id;
  assert.match(errors(collision),/official game ID collides/);
});

test('unscoped official introduction and source-boundary sections stay complete',()=>{
  for(const mutate of [
    data=>{data.entries=data.entries.filter(entry=>entry.gameId||!entry.url.includes('other-games.html'));},
    data=>{data.entries.find(entry=>!entry.gameId&&entry.url.includes('other-games.html')).text='Old introduction';},
  ]){
    const data=fixture();mutate(data);data.manifest.searchEntries=data.entries.length;
    assert.match(errors(data),/unscoped official-game content differs from source/);
  }
});

test('official IDs require the expected source entries and retain aggregate count validation',()=>{
  const data=fixture();data.officialEntries=[];
  assert.match(errors(data),/official source has no expected entries/);
  const count=fixture();count.manifest.searchEntries--;
  assert.match(errors(count),/stale aggregate searchEntries count/);
});
