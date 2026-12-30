import test from 'node:test';
import assert from 'node:assert/strict';
import {inspectLocalFile} from '../games/bof3/apps/archive-inspector/app.mjs';
import {EMI_LIMITS} from '../games/bof3/tools/emi.mjs';

function archive(){
  const bytes=new Uint8Array(2052).fill(0x2e),view=new DataView(bytes.buffer);
  view.setUint32(0,1,true);view.setUint32(4,1,true);
  bytes.set(new TextEncoder().encode('MATH_TBL'),8);
  view.setUint32(16,4,true);view.setUint32(20,0x80104000,true);
  view.setUint32(24,0x12345678,true);view.setUint16(28,0,true);view.setUint16(30,0x2e2e,true);
  view.setUint32(2048,0x12345678,true);
  return bytes;
}

test('local inspector reads an in-memory File without changing its source bytes',async()=>{
  const bytes=archive(),before=bytes.slice(),file=new File([bytes],'synthetic.emi',{type:'application/octet-stream'});
  const fileBefore=new Uint8Array(await file.arrayBuffer());
  const report=await inspectLocalFile(file);
  assert.equal(report.entryCount,1);assert.equal(report.gameVersion,'unknown');
  assert.equal(report.entries[0].offset,2048);assert.equal(report.entries[0].loadArgument,0x80104000);
  assert.deepEqual(report.warnings,[]);
  assert.deepEqual(bytes,before);
  assert.deepEqual(new Uint8Array(await file.arrayBuffer()),fileBefore);
  assert.deepEqual(await inspectLocalFile(file),report);
});

test('local inspector rejects missing files, malformed files and unsupported versions',async()=>{
  for(const input of [undefined,null,{},new Uint8Array(4)])await assert.rejects(inspectLocalFile(input),/Choose an EMI archive/);
  await assert.rejects(inspectLocalFile(new File([],'empty.emi')),error=>error.code==='TRUNCATED_HEADER');
  const bad=archive();bad[8]=0;
  await assert.rejects(inspectLocalFile(new File([bad],'bad.emi')),error=>error.code==='BAD_MAGIC');
  const version=archive();new DataView(version.buffer).setUint32(4,2,true);
  await assert.rejects(inspectLocalFile(new File([version],'version2.emi')),error=>error.code==='UNSUPPORTED_FORMAT_VERSION');
  await assert.rejects(inspectLocalFile(new File([archive()],'synthetic.emi'),{gameVersion:'psp-europe'}),error=>error.code==='UNSUPPORTED_GAME_VERSION');
});

test('oversized local input is rejected before reading or allocating its bytes',async()=>{
  let reads=0;
  const oversized={size:EMI_LIMITS.maxBytes+1,arrayBuffer:async()=>{reads++;throw Error('must not read');}};
  await assert.rejects(inspectLocalFile(oversized),/up to 128 MiB/);
  assert.equal(reads,0);
});

test('local inspector preserves caller version and strict profile behavior',async()=>{
  const bytes=archive(),file=new File([bytes],'synthetic.emi');
  assert.equal((await inspectLocalFile(file,{gameVersion:'psx-us-slus-00422'})).gameVersion,'psx-us-slus-00422');
  new DataView(bytes.buffer).setUint16(30,0,true);
  const deviation=new File([bytes],'padding.emi');
  const report=await inspectLocalFile(deviation);
  assert.ok(report.warnings.some(warning=>warning.code==='ROW_PADDING'));
  await assert.rejects(inspectLocalFile(deviation,{strictProfile:true}),error=>error.code==='PROFILE_MISMATCH');
});

test('local file read failures are surfaced without fabricating a report',async()=>{
  const failure=new Error('synthetic read failure');
  await assert.rejects(inspectLocalFile({size:4,arrayBuffer:async()=>{throw failure;}}),error=>error===failure);
});
