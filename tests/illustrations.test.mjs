import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {illustrations,validateIllustrations,illustrationMarkdown,renderIllustrations,syncIllustrationSource,syncIllustrations,renderSeriesPictures} from '../scripts/illustrations.mjs';
import {root,readJSON} from '../scripts/lib.mjs';
import {renderPlainGuide} from '../scripts/guide.mjs';
import path from 'node:path';

const games=[{id:'bof4',name:'Breath of Fire IV'},{id:'daifugo',name:'Breath of Daifugō'}];
const record={id:'bof4-fishing',gameId:'bof4',file:'games/bof4/docs/fishing/index.md',section:'41702',title:'Fishing controls',kind:'screenshot',imageUrl:'https://example.test/fishing.jpg',sourcePage:'https://example.test/guide',width:320,height:240,alt:'A lure beside the depth gauge.',caption:'The depth gauge is next to the lure.',credit:'Capcom (game image); Example (source).',version:'PAL PlayStation',rights:'Image retains its original rights.',usage:'remote-reference',verifiedOn:'2026-12-31',language:'english',topics:['fishing'],subjects:['Casting gauge']};

test('image records reject unsafe links, missing provenance and cross-game placements',()=>{
  assert.deepEqual(validateIllustrations([record],games),[]);
  for(const update of [{imageUrl:'javascript:alert(1)'},{imageUrl:'https:example.test/image.jpg'},{imageUrl:'https:/example.test/image.jpg'},{imageUrl:new URL(record.imageUrl)},{sourcePage:'https://user:secret@example.test/'},{credit:''},{alt:''},{width:0},{section:'31702'},{file:'games/bof3/docs/fishing/index.md'},{file:'games/bof4/docs/../secret.md'},{usage:'source-permitted'},{verifiedOn:'yesterday'},{topics:[]},{topics:['unknown']},{topics:['fishing','fishing']},{subjects:[]},{subjects:['fish','fish']},{subjects:['<script>']},{kind:'tool-screenshot',topics:['combat']},{language:undefined},{language:'klingon'},{scene:'Bad Scene'}])assert.ok(validateIllustrations([{...record,...update}],games).length,JSON.stringify(update));
  assert.ok(validateIllustrations([record,record],games).some(error=>error.includes('unique identifier')));
  assert.ok(validateIllustrations([{...record,gameId:'unknown'}],games).some(error=>error.includes('unknown game')));
});

test('a scene needs one Japanese and one English picture in the same place',()=>{
  const japanese={...record,id:'fishing-ja',language:'japanese',scene:'fishing'},english={...record,id:'fishing-en',scene:'fishing'};
  assert.deepEqual(validateIllustrations([japanese,english],games),[]);
  for(const rows of [[japanese],[japanese,{...english,language:'none'}],[japanese,{...english,language:'japanese'}],[japanese,{...english,section:'41703'}]])assert.ok(validateIllustrations(rows,games).some(error=>error.startsWith('scene/fishing')));
  const paired=renderIllustrations(illustrationMarkdown(japanese),[japanese]),single=renderIllustrations(illustrationMarkdown(record),[record]);
  assert.match(paired,/data-language="japanese" data-scene="fishing"/);
  assert.match(paired,/Japanese picture\.<\/span>/);
  assert.match(single,/English picture\. <span class="figure-language-missing">No Japanese picture of this yet\.<\/span>/);
  assert.doesNotMatch(renderIllustrations(illustrationMarkdown(record),[{...record,language:'none'}]),/figure-language/);
});

test('portrait artwork keeps its proportions without becoming a page-sized poster',()=>{
  const portrait={...record,id:'portrait',kind:'official-artwork',width:1200,height:2400,topics:['characters'],subjects:['Example character']};
  assert.deepEqual(validateIllustrations([portrait],games),[]);
  assert.match(renderIllustrations(illustrationMarkdown(portrait),[portrait]),/max-width:320px/);
  assert.match(renderIllustrations(illustrationMarkdown(portrait),[portrait]),/aspect-ratio:1200\/2400/);
});

test('image rendering preserves accessible descriptions, source links and native proportions',()=>{
  const html=renderIllustrations(illustrationMarkdown(record),[record],record.file);
  assert.match(html,/<figure class="guide-figure"/);
  assert.match(html,/<figcaption>/);
  assert.match(html,/width="320" height="240"/);
  assert.match(html,/style="aspect-ratio:320\/240"/);
  assert.match(html,/loading="lazy" decoding="async"/);
  assert.ok(html.includes(`alt="${record.alt}"`));
  assert.ok(html.includes(`title="${record.alt}"`));
  assert.ok(html.includes(`href="${record.sourcePage}"`));
  assert.ok(html.includes(record.credit));
  assert.doesNotMatch(html,/<!-- illustration:/);
  assert.throws(()=>renderIllustrations(illustrationMarkdown(record),[],record.file),/Unknown illustration/);
  assert.throws(()=>renderIllustrations(illustrationMarkdown(record),[record],'games/bof3/docs/index.md'),/belongs to/);
  assert.throws(()=>renderIllustrations(illustrationMarkdown(record).repeat(2),[record],record.file),/Repeated illustration/);
  assert.throws(()=>renderIllustrations('<!-- illustration:unfinished -->',[record]),/Unbalanced/);
});

test('image synchronization keeps section text and lists intact and is repeatable',()=>{
  const source='# [41700] Fishing\n\nIntroduction.\n\n## [41702] Casting\n\nA useful explanation.\n\n- One\n- Two\n\n## [41703] Fish\n\nData.\n';
  const output=syncIllustrationSource(source,[record]);
  assert.ok(output.indexOf('A useful explanation.')<output.indexOf('<!-- illustration:'));
  assert.ok(output.indexOf('<!-- /illustration:')<output.indexOf('- One\n- Two'));
  assert.equal(syncIllustrationSource(output,[record]),output);
  assert.equal(syncIllustrationSource(output,[]),source);
  assert.ok(output.endsWith('## [41703] Fish\n\nData.\n'));
  assert.throws(()=>syncIllustrationSource(source,[{...record,section:'41999'}]),/must occur once/);
  const mobile={...record,id:'mobile-test',gameId:'daifugo',file:'docs/other-games.md',section:'Breath of Daifugō'};
  assert.deepEqual(validateIllustrations([mobile],games),[]);
  assert.match(syncIllustrationSource('# Games\n\n## Breath of Daifugō\n\nCards.\n',[mobile]),/illustration:mobile-test/);
  const child={...mobile,subsection:'Controls'};
  const grouped='# Games\n\n## Breath of Daifugō\n\nCards.\n\n### Controls\n\nThe cards.\n\n## Another game\n\n### Controls\n\nOther controls.\n';
  const nested=syncIllustrationSource(grouped,[child]);
  assert.ok(nested.indexOf('<!-- illustration:mobile-test -->')<nested.indexOf('## Another game'));
  assert.equal(syncIllustrationSource(nested,[child]),nested);
  assert.throws(()=>syncIllustrationSource('# Games\n\n## Breath of Daifugō\n\nCards.\n\n## Another game\n\n### Controls\n\nOther controls.\n',[child]),/within Breath of Daifugō/);
});

test('plain-text guides retain the image description and each destination once',()=>{
  const source='# [41700] Fishing\n\n'+illustrationMarkdown(record);
  const text=renderPlainGuide({game:{id:'bof4',name:'Breath of Fire IV',directory:'games/bof4'},site:{version:'test',updated:'2026-12-31',maintainer:'ChimeraGaming',origin:'https://example.test',repository:'https://github.com/example/guide'},pages:[{file:'fishing.md',title:'[41700] Fishing',source}],chapters:[{id:'41700',title:'Fishing',path:'fishing.md',status:'published'}],base:'/guide/bof4/',expandPage:page=>page.source});
  assert.equal(text.split(record.imageUrl).length-1,1);
  assert.equal(text.split(record.sourcePage).length-1,1);
  assert.ok(text.includes(record.caption));
  assert.ok(text.includes(record.alt));
  assert.doesNotMatch(text,/<!--/);
});

test('image descriptions and credits cannot introduce markup through record text',()=>{
  const edited={...record,title:'<script>Title</script>',caption:'<script>Caption</script>',alt:'" onerror="bad',credit:'<b>Owner</b>'};
  const html=renderIllustrations(illustrationMarkdown(edited),[edited]);
  assert.doesNotMatch(html,/<script>|<b>|alt="" onerror=/);
  assert.match(html,/&lt;script&gt;Caption/);
  assert.match(html,/alt="&quot; onerror=&quot;bad"/);
});

test('published images cover the series and stay synchronized with their captions',async()=>{
  const records=await illustrations(),games=[...await readJSON('data/games.json'),...await readJSON('data/other-games.json')];
  for(const game of games)assert.ok(records.some(record=>record.gameId===game.id),`Image reference missing for ${game.name}`);
  assert.equal(await syncIllustrations({check:true}),true);
  for(const record of records){
    const source=await fs.readFile(path.join(root,record.file),'utf8');
    assert.ok(source.includes(illustrationMarkdown(record)),`${record.id}: stale caption or source`);
  }
});

test('the series page reuses game pictures, names the game and links to the site',()=>{
  const games=[{id:'bof1',name:'Breath of Fire I'}],row={id:'one',gameId:'bof1',file:'games/bof1/docs/a.md',section:'10001',title:'One',kind:'screenshot',imageUrl:'https://example.test/one.png',sourcePage:'https://example.test/',width:400,height:300,alt:'Ryu.',caption:'Ryu.',version:'V',credit:'C.',language:'japanese',scene:'s'};
  const html=renderSeriesPictures('[a](../games/bof1/docs/story/a.md#10001)\n\n<!-- picture:one -->',[row],games,'/base/');
  assert.match(html,/\]\(\/base\/bof1\/story\/a\.html#10001\)/);
  assert.match(html,/alt="Breath of Fire I\. Ryu\."/);
  assert.doesNotMatch(html,/data-scene/);
  assert.throws(()=>renderSeriesPictures('<!-- picture:two -->',[row],games,'/base/'),/Unknown series picture/);
});
