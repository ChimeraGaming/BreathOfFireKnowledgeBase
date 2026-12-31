import test from 'node:test';
import assert from 'node:assert/strict';
import {illustrationSearch,validateIllustrationSearch,mainGameSearchKeywords} from '../scripts/illustration-search.mjs';
import {illustrationMarkdown,renderIllustrations} from '../scripts/illustrations.mjs';
import {markdown} from '../scripts/lib.mjs';
import {otherGameSearch} from '../scripts/other-games.mjs';
import {validateAggregateSearch,validateReferences} from '../scripts/validate.mjs';

const main={id:'bof4',name:'Breath of Fire IV',guide:'bof4/index.html'};
const mobile={id:'daifugo',name:'Breath of Daifugō',description:'A card game.',platforms:['i-mode'],sources:[{title:'Original report',credit:'Example writer',url:'https://example.test/report'}]};
const secondMobile={...mobile,id:'dragon-fisher',name:'Dragon Fisher'};
const figure={id:'bof4-lure',gameId:main.id,file:'games/bof4/docs/fishing/index.md',section:'41702',title:'[41702] Casting gauge',topics:['fishing','menus'],subjects:['Topper','Depth gauge'],caption:'Choose a casting distance beside the depth gauge.',alt:'A lure and gauge.',credit:'Capcom (game); Example writer (report).',sourcePage:'https://example.test/source-report',imageUrl:'https://example.test/lure-screen.jpg',version:'PAL PlayStation',rights:'Original owner retains rights.',width:320,height:240};
const mobileFigure={...figure,id:'mobile-cards',gameId:mobile.id,file:'docs/other-games.md',section:mobile.name,title:'Card exchange',topics:['minigames'],subjects:['Ryu','Card exchange']};
const officialSource=`# Other official games\n\nIntroduction.\n\n## ${mobile.name}\n\nCards.\n\n${illustrationMarkdown(mobileFigure)}\n\n## ${secondMobile.name}\n\nFishing.\n`;

function aggregateFixture(base='/guide/'){
  const local=illustrationSearch([figure],[main],base);
  const officialGames=[mobile,secondMobile];
  const officialEntries=otherGameSearch(officialSource,officialGames,base,[figure,mobileFigure]);
  const entries=local.map(entry=>({...entry,context:`${main.name} / ${entry.context}`,keywords:mainGameSearchKeywords(entry,main)})).concat(structuredClone(officialEntries));
  return {entries,games:[main],gameIndexes:new Map([[main.id,local]]),officialGames,officialEntries,base,origin:'https://example.test',manifest:{searchEntries:entries.length,games:[{id:main.id,searchEntries:local.length}]}};
}

test('image subjects, topics, captions and credits are plain searchable text with direct targets',()=>{
  for(const base of ['/guide/','/']){
    const [entry]=illustrationSearch([figure],[main],base);
    assert.equal(entry.url,`${base}bof4/fishing/index.html#figure-bof4-lure`);
    assert.equal(entry.title,'Image: [41702] Casting gauge');
    assert.doesNotMatch(entry.title,/^\[\d{5}\]/);
    assert.equal(entry.context,'Illustration / Fishing, Menus');
    assert.equal(entry.gameId,main.id);
    assert.equal(entry.gameName,main.name);
    assert.ok(!Object.hasOwn(entry,'gameType'));
    const searchable=[entry.title,entry.context,entry.keywords,entry.text].join(' ');
    for(const term of ['Topper','Depth gauge','Casting gauge','Fishing','Menus','Example writer','source-report','lure-screen.jpg','PAL PlayStation','bof4-lure','figure-bof4-lure','41702','games/bof4/docs/fishing/index.md'])assert.ok(searchable.includes(term),term);
    assert.equal(entry.summary,figure.caption);
    assert.doesNotMatch(entry.text,/"(?:subjects|caption|credit)"\s*:/);
  }
  const [plain]=illustrationSearch([{...figure,title:'**Lure** <b>menu</b>',credit:'<em>Owner</em> and `Writer`'}],[main],'/');
  assert.equal(plain.title,'Image: Lure menu');
  assert.ok(plain.text.includes('Owner and Writer'));
  assert.doesNotMatch(plain.text,/<\/?(?:b|em)>|\*\*/);
});

test('figure routing rejects cross-game files, unknown games, unsafe bases and duplicate identities',()=>{
  for(const update of [{gameId:'bof3'},{file:'games/bof3/docs/fishing/index.md'},{file:'games/bof4/docs/../secret.md'},{id:'bad#fragment'},{topics:['unknown']}])assert.throws(()=>illustrationSearch([{...figure,...update}],[main],'/guide/'));
  assert.throws(()=>illustrationSearch([figure,figure],[main],'/guide/'),/distinct/);
  assert.throws(()=>illustrationSearch([figure],[main],'https://elsewhere.test/'),/BASE_PATH/);
  assert.throws(()=>illustrationSearch([{...mobileFigure,file:'games/bof4/docs/fishing/index.md'}],[mobile],'/'),/belong/);
});

test('main and mobile search destinations resolve to rendered figure IDs rather than nearby headings',()=>{
  const base='/guide/';
  const mainSource=`# [41700] Fishing\n\n## [41702] Casting\n\n${illustrationMarkdown(figure)}`;
  const htmlPages=new Map([
    ['bof4/fishing/index.html',markdown(`${base}bof4/`,'https://example.test/repo','games/bof4/docs').render(renderIllustrations(mainSource,[figure],figure.file),{file:'fishing/index.md'})],
    ['other-games.html',markdown(base,'https://example.test/repo','docs').render(renderIllustrations(officialSource,[mobileFigure],mobileFigure.file),{file:'other-games.md'})],
  ]);
  const entries=illustrationSearch([figure,mobileFigure],[main,mobile],base);
  const input={htmlPages,files:new Set(htmlPages.keys()),entries,base,origin:'https://example.test',checkPageLinks:false};
  assert.deepEqual(validateReferences(input).errors,[]);
  const missing=new Map(htmlPages);
  missing.set('bof4/fishing/index.html',missing.get('bof4/fishing/index.html').replace('id="figure-bof4-lure"','id="different-figure"'));
  assert.match(validateReferences({...input,htmlPages:missing}).errors.join('\n'),/missing anchor.*#figure-bof4-lure/);
});

test('official images retain their own game identity and join the existing source expectation',()=>{
  for(const base of ['/guide/','/']){
    const previous=otherGameSearch(officialSource,[mobile,secondMobile],base);
    const withImages=otherGameSearch(officialSource,[mobile,secondMobile],base,[figure,mobileFigure]);
    assert.deepEqual(withImages.slice(0,previous.length),previous);
    assert.equal(withImages.length,previous.length+1);
    const entry=withImages.at(-1);
    assert.equal(entry.gameId,mobile.id);
    assert.equal(entry.gameType,'official-spinoff');
    assert.equal(entry.url,`${base}other-games.html#figure-mobile-cards`);
    assert.equal(entry.context,`${mobile.name} / Illustration / Minigames`);
    assert.deepEqual(validateAggregateSearch(aggregateFixture(base)),[]);
  }
});

test('source comparisons reject missing, duplicated, stale and unregistered main image results',()=>{
  const expected=illustrationSearch([figure],[main],'/guide/');
  assert.deepEqual(validateIllustrationSearch(expected,expected),[]);
  for(const mutate of [
    rows=>rows.pop(),
    rows=>rows.push(structuredClone(rows[0])),
    rows=>{rows[0].text='Old source credit';},
    rows=>{rows[0].keywords='unrelated';},
    rows=>{rows[0].url='/guide/bof3/index.html#figure-bof4-lure';},
    rows=>{delete rows[0].illustrationId;},
    rows=>{const copy=structuredClone(rows[0]);delete copy.illustrationId;rows.push(copy);},
    rows=>rows.push({...rows[0],illustrationId:'unknown',url:'/guide/bof4/fishing/index.html#figure-unknown'}),
  ]){
    const actual=structuredClone(expected);mutate(actual);
    assert.ok(validateIllustrationSearch(actual,expected).length);
  }
});

test('aggregate comparison catches lost main image keywords and incorrect official figure ownership',()=>{
  for(const mutate of [
    data=>{data.entries.find(entry=>entry.illustrationId===figure.id).keywords='bof4 only';},
    data=>{data.entries.find(entry=>entry.illustrationId===figure.id).illustrationId='another-image';},
    data=>{data.entries=data.entries.filter(entry=>entry.illustrationId!==mobileFigure.id);},
    data=>{data.entries.find(entry=>entry.illustrationId===mobileFigure.id).text='Stale caption and credit';},
    data=>{data.entries.find(entry=>entry.illustrationId===mobileFigure.id).gameId=secondMobile.id;},
    data=>{delete data.entries.find(entry=>entry.illustrationId===mobileFigure.id).gameType;},
    data=>{data.entries.find(entry=>entry.illustrationId===mobileFigure.id).url='/guide/other-games.html#figure-another-image';},
  ]){
    const data=aggregateFixture();mutate(data);data.manifest.searchEntries=data.entries.length;
    assert.ok(validateAggregateSearch(data).length);
  }
});
