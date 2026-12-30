import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {fileURLToPath} from 'node:url';
import {inspectLocalVillageFile} from '../games/bof3/apps/village-inspector/app.mjs';
import {VILLAGE_RELEASE} from '../games/bof3/tools/village-state.mjs';

const execute=promisify(execFile);
const root=fileURLToPath(new URL('../',import.meta.url));
const cli=path.join(root,'scripts/inspect-village.mjs');
const settings={format:'payload',release:VILLAGE_RELEASE};

function payloadFixture() {
  // Synthetic values sum to 80 when the checksum halfword is excluded.
  const bytes=Buffer.alloc(0x10B0);
  bytes.writeUInt32LE(45,0x754);
  bytes.set([20,1,2],0xCEA);
  bytes[0xCF0]=1;bytes[0xCF1]=9;
  bytes[0xCF0+8]=1;bytes[0xCF0+16]=1;
  bytes.writeUInt16LE(80,0x70);
  return bytes;
}
function localFile(bytes,{size=bytes.byteLength,error}={}) {
  let reads=0;
  return {
    get reads(){return reads;},
    file:{size,arrayBuffer:async()=>{
      reads++;
      if(error)throw error;
      return bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength);
    }},
  };
}
async function workDirectory(t) {
  const cache=path.join(root,'.cache');
  await fs.mkdir(cache,{recursive:true});
  const directory=await fs.mkdtemp(path.join(cache,'village-cli-'));
  t.after(async()=>{
    const relative=path.relative(cache,path.resolve(directory));
    assert.ok(relative.startsWith('village-cli-')&&!relative.includes(path.sep));
    await fs.rm(directory,{recursive:true,force:true});
  });
  return directory;
}
async function run(args,options={}) {
  try {
    const result=await execute(process.execPath,[cli,...args],{windowsHide:true,maxBuffer:1024*1024,...options});
    return {code:0,...result};
  } catch(error) {
    if(typeof error.code!=='number')throw error;
    return {code:error.code,stdout:error.stdout,stderr:error.stderr};
  }
}
const declarations=['--format','payload','--release',VILLAGE_RELEASE];

test('local file wrapper reads a supported synthetic payload once and preserves supplied bytes',async()=>{
  const bytes=payloadFixture(),original=Buffer.from(bytes),file=localFile(bytes);
  const result=await inspectLocalVillageFile(file.file,settings);
  assert.equal(file.reads,1);
  assert.equal(result.population,3);
  assert.equal(result.foodStock,20);
  assert.equal(result.culture,2);
  assert.equal(result.battleCount,45);
  assert.equal(result.checksum.valid,true);
  assert.deepEqual(result.warnings,[]);
  assert.deepEqual(bytes,original);
});

test('local file wrapper rejects missing declarations and mismatched size before arrayBuffer is read',async()=>{
  for(const options of [undefined,null,{}, {release:VILLAGE_RELEASE},{format:'auto',release:VILLAGE_RELEASE},{format:'payload'},{format:'payload',release:'psp'}]) {
    const file=localFile(payloadFixture());
    await assert.rejects(inspectLocalVillageFile(file.file,options),/format|source layout/);
    assert.equal(file.reads,0,JSON.stringify(options));
  }
  for(const size of [undefined,null,-1,0,0x10AF,0x10B1,0x2000,0x20000,Infinity,'4272']) {
    const file=localFile(payloadFixture());
    file.file.size=size;
    await assert.rejects(inspectLocalVillageFile(file.file,settings),/requires exactly 4272 bytes/);
    assert.equal(file.reads,0,String(size));
  }
  for(const file of [undefined,null,{}, {size:0x10B0}])await assert.rejects(inspectLocalVillageFile(file,settings),/Choose a payload/);
});

test('local file wrapper checks returned data, frame signatures, read errors and checksum warnings',async()=>{
  const short=localFile(Buffer.alloc(4),{size:0x10B0});
  await assert.rejects(inspectLocalVillageFile(short.file,settings),error=>error.code==='invalid-size');
  assert.equal(short.reads,1);
  const frame=localFile(Buffer.alloc(0x12B0));
  await assert.rejects(inspectLocalVillageFile(frame.file,{...settings,format:'save-frame'}),error=>error.code==='invalid-header');
  const ioError=new Error('Synthetic read failure');
  const failed=localFile(payloadFixture(),{error:ioError});
  await assert.rejects(inspectLocalVillageFile(failed.file,settings),error=>error===ioError);
  const corrupt=payloadFixture();corrupt[0x70]++;
  const original=Buffer.from(corrupt);
  const result=await inspectLocalVillageFile(localFile(corrupt).file,settings);
  assert.equal(result.checksum.valid,false);
  assert.ok(result.warnings.some(warning=>warning.includes('checksum')));
  assert.deepEqual(corrupt,original);
});

test('CLI help succeeds without opening a file and absent arguments report usage',async()=>{
  const help=await run(['--help']);
  assert.equal(help.code,0);
  assert.match(help.stdout,/Usage: node scripts\/inspect-village\.mjs/);
  assert.equal(help.stderr,'');
  const missing=await run([]);
  assert.equal(missing.code,1);
  assert.match(missing.stdout,/format and release must be declared/);
});

test('CLI prints metadata from a spaced input path without modifying the input',async t=>{
  const directory=await workDirectory(t);
  const filename=path.join(directory,'original payload.dat');
  const original=payloadFixture();
  await fs.writeFile(filename,original);
  const result=await run([filename,...declarations]);
  assert.equal(result.code,0,result.stderr);
  const report=JSON.parse(result.stdout);
  assert.equal(report.population,3);
  assert.equal(report.foodStock,20);
  assert.equal(report.checksum.valid,true);
  assert.deepEqual(await fs.readFile(filename),original);
  assert.deepEqual((await fs.readdir(directory)).sort(),['original payload.dat']);
});

test('CLI creates a new JSON report and refuses to overwrite either existing output or input',async t=>{
  const directory=await workDirectory(t);
  const filename=path.join(directory,'original.dat'),output=path.join(directory,'new report.json');
  const original=payloadFixture();
  await fs.writeFile(filename,original);
  const first=await run([filename,...declarations,'--json',output]);
  assert.equal(first.code,0,first.stderr);
  assert.match(first.stdout,/Wrote metadata report:/);
  const reportBytes=await fs.readFile(output);
  assert.equal(JSON.parse(reportBytes).foodStock,20);
  const existing=await run([filename,...declarations,'--json',output]);
  assert.equal(existing.code,1);
  assert.match(existing.stderr,/EEXIST/);
  assert.deepEqual(await fs.readFile(output),reportBytes);
  const same=await run([filename,...declarations,'--json',filename]);
  assert.equal(same.code,1);
  assert.match(same.stderr,/output must differ/);
  assert.deepEqual(await fs.readFile(filename),original);
});

test('CLI rejects declarations before file access and rejects unknown or incomplete options',async t=>{
  const directory=await workDirectory(t);
  const nonexistent=path.join(directory,'does-not-exist.dat');
  const cases=[
    [[nonexistent,'--format','payload'],/unsupported-release: Declare --release/],
    [[nonexistent,'--format','payload','--release','psp'],/unsupported-release/],
    [[nonexistent,'--release',VILLAGE_RELEASE],/Declare --format/],
    [[nonexistent,'--format','mcr','--release',VILLAGE_RELEASE],/Declare --format/],
    [[nonexistent,'--write'],/Unknown option/],
    [[nonexistent,'--format'],/Missing value for --format/],
    [[nonexistent,'--format','--release',VILLAGE_RELEASE],/Missing value for --format/],
  ];
  for(const [args,pattern]of cases) {
    const result=await run(args);
    assert.equal(result.code,1);
    assert.match(result.stderr,pattern);
    assert.doesNotMatch(result.stderr,/ENOENT/);
  }
  assert.deepEqual(await fs.readdir(directory),[]);
});

test('CLI refuses directories, truncated files and memory-card-sized inputs without creating a report',async t=>{
  const directory=await workDirectory(t),output=path.join(directory,'report.json');
  const folder=await run([directory,...declarations,'--json',output]);
  assert.equal(folder.code,1);assert.match(folder.stderr,/regular file/);
  for(const length of [0,0x10AF,0x10B1,0x20000]) {
    const filename=path.join(directory,`wrong-${length}.dat`);
    const bytes=Buffer.alloc(length,0xA5);
    await fs.writeFile(filename,bytes);
    const result=await run([filename,...declarations,'--json',output]);
    assert.equal(result.code,1);
    assert.match(result.stderr,/size does not match/);
    assert.deepEqual(await fs.readFile(filename),bytes);
  }
  await assert.rejects(fs.access(output),error=>error.code==='ENOENT');
});

test('CLI rejects a bad frame but reports checksum disagreement without repair',async t=>{
  const directory=await workDirectory(t);
  const frameName=path.join(directory,'bad-frame.dat');
  const frame=Buffer.alloc(0x12B0);
  await fs.writeFile(frameName,frame);
  const rejected=await run([frameName,'--format','save-frame','--release',VILLAGE_RELEASE]);
  assert.equal(rejected.code,1);assert.match(rejected.stderr,/invalid-header/);
  assert.deepEqual(await fs.readFile(frameName),frame);
  const filename=path.join(directory,'checksum.dat'),bytes=payloadFixture();bytes[0x70]++;
  await fs.writeFile(filename,bytes);
  const accepted=await run([filename,...declarations]);
  assert.equal(accepted.code,0,accepted.stderr);
  const report=JSON.parse(accepted.stdout);
  assert.equal(report.checksum.valid,false);
  assert.ok(report.warnings.some(warning=>warning.includes('checksum')));
  assert.deepEqual(await fs.readFile(filename),bytes);
});
