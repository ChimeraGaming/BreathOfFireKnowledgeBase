import test from 'node:test';
import assert from 'node:assert/strict';
import {creditsMarkdown,replaceCredits,CREDIT_START,CREDIT_END,syncReadmeCredits} from '../scripts/credits.mjs';

test('credits retain the recorded author and link each referenced project',()=>{
  const records=[{id:'b',name:'Second project',author:'Researcher A',canonicalUrl:'https://example.test/second'},{id:'a',name:'First project',author:'Researcher A',canonicalUrl:'https://example.test/first'},{id:'c',name:'Notes | details',author:'Researcher B',canonicalUrl:'https://example.test/notes'}];
  const output=creditsMarkdown(records);
  assert.equal(output.split('Researcher A').length-1,1);
  for(const record of records)assert.ok(output.includes(record.canonicalUrl));
  assert.ok(output.indexOf('First project')<output.indexOf('Second project'));
  assert.ok(output.includes('Notes \\| details'));
  assert.equal(output,creditsMarkdown([...records].reverse()));
});
test('updating credits preserves the rest of the handwritten README',()=>{
  const readme=`# Guide\n\nMy introduction.\n${CREDIT_START}\nOld credits\n${CREDIT_END}\nMy ending.\n`;
  const output=replaceCredits(readme,[]);
  assert.ok(output.startsWith('# Guide\n\nMy introduction.\n'));
  assert.ok(output.endsWith('\nMy ending.\n'));
  assert.ok(!output.includes('Old credits'));
  assert.throws(()=>replaceCredits('# Guide',[]),/one credits/);
  assert.throws(()=>replaceCredits(`${readme}${CREDIT_START}`,[]),/one credits/);
});
test('shared source pages retain distinct credited works across games',()=>{
  const first={id:'one',name:'First game editor',author:'Original author',canonicalUrl:'https://example.test/editors'};
  const second={...first,id:'two',name:'Second game editor'};
  const duplicate={...first,id:'three'};
  const output=creditsMarkdown([second,first,duplicate]);
  assert.ok(output.includes('[First game editor]'));
  assert.ok(output.includes('[Second game editor]'));
  assert.equal(output.split('[First game editor]').length-1,1);
});
test('README credits match the current resource records',async()=>assert.equal(await syncReadmeCredits({check:true}),true));
