import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {inspectEmi,EMI_LIMITS} from '../games/bof3/tools/emi.mjs';

function fixture(sizes=[4,5]){
  const offsets=[];let end=2048;
  for(const size of sizes){offsets.push(end);end=Math.ceil((end+size)/2048)*2048;}
  const length=sizes.length?offsets.at(-1)+sizes.at(-1):16;
  const bytes=new Uint8Array(length).fill(0x5f),view=new DataView(bytes.buffer);
  bytes.fill(0x2e,0,Math.min(2048,length));view.setUint32(0,sizes.length,true);view.setUint32(4,1,true);bytes.set(new TextEncoder().encode('MATH_TBL'),8);
  sizes.forEach((size,i)=>{const row=16+i*16;view.setUint32(row,size,true);view.setUint32(row+4,0x80104000+i*4,true);view.setUint32(row+8,size>=4?0x12345678:0,true);view.setUint16(row+12,3,true);view.setUint16(row+14,0x2e2e,true);if(size>=4)view.setUint32(offsets[i],0x12345678,true);});
  return bytes;
}
const rejects=(bytes,code,options)=>assert.throws(()=>inspectEmi(bytes,options),error=>error.code===code);
test('EMI reads little-endian words and sector-aligned payloads without mutating input',()=>{
  const input=fixture(),before=input.slice(),report=inspectEmi(input,{strictProfile:true});
  assert.equal(report.entryCount,2);assert.equal(report.entries[0].offset,2048);assert.equal(report.entries[1].offset,4096);assert.equal(report.entries[1].size,5);assert.equal(report.entries[0].loadArgument,0x80104000);assert.deepEqual(report.warnings,[]);assert.deepEqual(input,before);
  assert.deepEqual(inspectEmi(input),inspectEmi(input));
  const wrapped=new Uint8Array(input.length+12);wrapped.set(input,7);assert.deepEqual(inspectEmi(wrapped.subarray(7,7+input.length)),inspectEmi(input));
});
test('EMI rejects malformed, truncated and unsupported inputs',()=>{
  for(let length=0;length<16;length++)rejects(new Uint8Array(length),'TRUNCATED_HEADER');
  const magic=fixture();magic[8]=0;rejects(magic,'BAD_MAGIC');
  const version=fixture();new DataView(version.buffer).setUint32(4,2,true);rejects(version,'UNSUPPORTED_FORMAT_VERSION');
  const count=fixture();new DataView(count.buffer).setUint32(0,128,true);rejects(count,'TABLE_OVERFLOW');
  rejects(fixture().slice(0,25),'TRUNCATED_DIRECTORY');rejects(fixture().slice(0,-1),'TRUNCATED_PAYLOAD');
  const huge=fixture();new DataView(huge.buffer).setUint32(16,0xffffffff,true);rejects(huge,'TRUNCATED_PAYLOAD');
  rejects(fixture(),'UNSUPPORTED_GAME_VERSION',{gameVersion:'psp-europe'});rejects('MATH_TBL','INPUT_TYPE');
});
test('US profile deviations stay warnings unless strict mode is requested',()=>{
  const bytes=fixture();bytes[46]=0;bytes[50]=0;bytes[2060]=0;bytes[24]=0;
  const codes=inspectEmi(bytes).warnings.map(w=>w.code);
  for(const code of ['ROW_PADDING','DIRECTORY_FILL','PAYLOAD_PADDING','CACHED_WORD'])assert.ok(codes.includes(code),code);
  rejects(bytes,'PROFILE_MISMATCH',{strictProfile:true});
  const trailing=new Uint8Array(fixture().length+1);trailing.set(fixture());assert.ok(inspectEmi(trailing).warnings.some(w=>w.code==='TRAILING_BYTES'));
  assert.ok(inspectEmi(fixture([])).warnings.some(w=>w.code==='EMPTY_ARCHIVE'));
});
test('EMI directory boundary accepts 127 rows and bounded zero-length entries',()=>{
  assert.equal(inspectEmi(fixture(Array(127).fill(4)),{strictProfile:true}).entryCount,127);
  assert.ok(inspectEmi(fixture([0,4])).warnings.some(w=>w.code==='EMPTY_ENTRY'));
  rejects(new Uint8Array(EMI_LIMITS.maxBytes+1),'SIZE_LIMIT');
});

test('EMI alignment handles exact boundaries and short cached-word payloads',()=>{
  for(const size of [0,1,3,4,2047,2048,2049,4096]){
    const input=fixture([size,3]),report=inspectEmi(input);
    assert.equal(report.entries[1].offset,Math.ceil((2048+size)/2048)*2048,`size ${size}`);
    assert.equal(report.entries[0].firstWordMatches,size>=4?true:null);
    assert.equal(report.entries[1].firstWordMatches,null);
    assert.equal(report.lastPayloadEnd,input.length);
  }
});

test('EMI accepts ArrayBuffer, DataView and nonzero-offset Buffer views consistently',()=>{
  const input=fixture(),expected=inspectEmi(input);
  assert.deepEqual(inspectEmi(input.buffer),expected);
  const wrapped=new Uint8Array(input.length+32).fill(0xa5);wrapped.set(input,13);
  const before=wrapped.slice();
  assert.deepEqual(inspectEmi(new DataView(wrapped.buffer,13,input.length)),expected);
  assert.deepEqual(inspectEmi(Buffer.from(wrapped.buffer,13,input.length)),expected);
  assert.deepEqual(wrapped,before);
  for(const value of [null,undefined,{},[],17])rejects(value,'INPUT_TYPE');
});

test('EMI rejects every truncated prefix of a nonempty synthetic archive',()=>{
  const full=fixture([7,11]);
  for(let length=0;length<full.length;length++){
    assert.throws(()=>inspectEmi(full.subarray(0,length)),error=>
      error.name==='EmiError'&&['TRUNCATED_HEADER','TRUNCATED_DIRECTORY','TRUNCATED_PAYLOAD'].includes(error.code),`prefix ${length}`);
  }
  assert.equal(inspectEmi(full).entryCount,2);
});

test('EMI mutation fuzzing remains deterministic, bounded and read-only',()=>{
  let seed=0x6d2b79f5;
  const random=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0;};
  for(let sample=0;sample<400;sample++){
    const bytes=fixture([4,8]),edits=1+random()%8;
    for(let edit=0;edit<edits;edit++)bytes[random()%bytes.length]=random()&255;
    const before=bytes.slice();
    const run=()=>{try{return {report:inspectEmi(bytes)};}catch(error){assert.equal(error.name,'EmiError');return {code:error.code,offset:error.offset,message:error.message};}};
    assert.deepEqual(run(),run(),`sample ${sample}`);
    assert.deepEqual(bytes,before,`mutation ${sample}`);
  }
});

test('entry types are metadata and unknown types are reported without executing payloads',()=>{
  const bytes=fixture([4]),view=new DataView(bytes.buffer);
  for(const [type,name,argument] of [[0,'Raw RAM copy','CPU destination'],[1,'Compressed RAM copy','CPU destination'],[3,'Raw graphics upload','Packed VRAM descriptor'],[6,'VAB header','Bank selector'],[7,'VAB body','Bank selector'],[8,'Sound cue table','Bank selector']]){
    view.setUint16(28,type,true);
    const entry=inspectEmi(bytes).entries[0];
    assert.equal(entry.typeName,name);assert.equal(entry.loadArgumentMeaning,argument);
  }
  view.setUint16(28,0xfedc,true);
  const report=inspectEmi(bytes);
  assert.equal(report.entries[0].type,0xfedc);assert.equal(report.entries[0].typeName,'Unknown');
  assert.ok(report.warnings.some(warning=>warning.code==='UNKNOWN_TYPE'));
  rejects(bytes,'PROFILE_MISMATCH',{strictProfile:true});
});

const execute=promisify(execFile);
const workspace=path.resolve(import.meta.dirname,'..');
async function cli(args){
  try{
    const result=await execute(process.execPath,[path.join(workspace,'scripts/inspect-emi.mjs'),...args],{cwd:workspace,windowsHide:true});
    return {...result,code:0};
  }catch(error){
    if(typeof error.code!=='number')throw error;
    return {stdout:error.stdout,stderr:error.stderr,code:error.code};
  }
}

test('CLI reads a synthetic file and writes metadata without changing the input',async t=>{
  const cache=path.join(workspace,'.cache');
  await fs.mkdir(cache,{recursive:true});
  const directory=await fs.mkdtemp(path.join(cache,'emi-cli-fixture-'));
  t.after(async()=>{
    const relative=path.relative(cache,path.resolve(directory));
    assert.ok(relative.startsWith('emi-cli-fixture-')&&!relative.includes(path.sep),'cleanup stays inside its allocated cache fixture');
    await fs.rm(directory,{recursive:true});
  });
  const filename=path.join(directory,'synthetic.emi'),output=path.join(directory,'report.json');
  const input=fixture([4,9]);
  await fs.writeFile(filename,input);
  const before=await fs.stat(filename);
  const printed=await cli([filename]);
  assert.equal(printed.code,0,printed.stderr);
  assert.equal(JSON.parse(printed.stdout).gameVersion,'unknown');
  const written=await cli([filename,'--json',output,'--game-version','psx-us-slus-00422','--strict-profile']);
  assert.equal(written.code,0,written.stderr);
  const report=JSON.parse(await fs.readFile(output,'utf8'));
  assert.equal(report.gameVersion,'psx-us-slus-00422');assert.equal(report.entryCount,2);
  assert.deepEqual(await fs.readFile(filename),Buffer.from(input));
  const after=await fs.stat(filename);
  assert.equal(after.size,before.size);assert.equal(after.mtimeMs,before.mtimeMs);
  const expectedReport=await fs.readFile(output);
  const again=await cli([filename,'--json',output]);
  assert.equal(again.code,1);assert.match(again.stderr,/EEXIST/);
  assert.deepEqual(await fs.readFile(output),expectedReport);
  const overwrite=await cli([filename,'--json',filename]);
  assert.equal(overwrite.code,1);assert.match(overwrite.stderr,/differ from the original input/);
  assert.deepEqual(await fs.readFile(filename),Buffer.from(input));
  const directoryInput=await cli([directory]);
  assert.equal(directoryInput.code,1);assert.match(directoryInput.stderr,/regular file/);
  for(const args of [[filename,'--json'],[filename,'--game-version','psp-europe'],[filename,'--unknown-option']]){
    assert.equal((await cli(args)).code,1);
    assert.deepEqual(await fs.readFile(filename),Buffer.from(input));
  }
});

test('CLI help describes its read-only outputs and exits predictably',async()=>{
  const help=await cli(['--help']);assert.equal(help.code,0);assert.match(help.stdout,/No payloads are extracted/);
  const noInput=await cli([]);assert.equal(noInput.code,1);assert.match(noInput.stdout,/Usage:/);
});
