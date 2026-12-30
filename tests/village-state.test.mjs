import test from 'node:test';
import assert from 'node:assert/strict';
import {inspectVillageState,VillageStateError,VILLAGE_FORMATS,VILLAGE_RELEASE} from '../games/bof3/tools/village-state.mjs';

const options={format:'payload',release:VILLAGE_RELEASE};
function fixture() {
  const bytes=new Uint8Array(0x10B0);
  const view=new DataView(bytes.buffer);
  view.setUint32(0x754,0x12345678,true);
  view.setUint32(0xCD0,17,true);
  view.setUint32(0xCE4,0xFFFFFFFF,true);
  view.setUint16(0xCE8,185,true);
  bytes.set([42,10,7,6,9,1],0xCEA);
  bytes.set([1,9,2,0x21],0xCF0);
  view.setUint32(0xCF4,0xAABBCCDD,true);
  bytes.set([2,8,3,0x43],0xCF0+59*8);
  view.setUint32(0xCF0+59*8+4,0x01020304,true);
  bytes.set([13,2,1,4],0xED0+7*8);
  view.setUint32(0xED0+7*8+4,0x10203040,true);
  bytes.set([0x41,0x42,0xFF,0xFF,0xFF],0xF10+59*5);
  let total=0;
  for(let i=0;i<bytes.length;i++) if(i!==0x70&&i!==0x71) total+=bytes[i];
  view.setUint16(0x70,total&0xFFFF,true);
  return bytes;
}
function failure(input,settings,code) {
  assert.throws(()=>inspectVillageState(input,settings),error=>error instanceof VillageStateError&&error.code===code);
}

test('reads declared fields, last records, little-endian anchors and raw name bytes',()=>{
  const parsed=inspectVillageState(fixture(),options);
  assert.equal(parsed.battleCount,0x12345678);
  assert.equal(parsed.foodStock,42);
  assert.equal(parsed.population,2);
  assert.equal(parsed.jobProgress,10);
  assert.equal(parsed.culture,7);
  assert.equal(parsed.clearPower,6);
  assert.equal(parsed.buildPower,9);
  assert.equal(parsed.returnArmed,1);
  assert.equal(parsed.visitedAreaId,185);
  assert.equal(parsed.jobs.length,60);
  assert.equal(parsed.jobs[0].assignmentName,'Hunt');
  assert.equal(parsed.jobs[0].progressAnchor,0xAABBCCDD);
  assert.equal(parsed.jobs[59].activeFlag,2);
  assert.equal(parsed.jobs[59].assignmentName,'Room 8');
  assert.equal(parsed.jobs[59].progressAnchor,0x01020304);
  assert.equal(parsed.jobs[59].copyStateNibble,4);
  assert.equal(parsed.jobs[59].copyCategoryNibble,3);
  assert.equal(parsed.rooms.length,8);
  assert.equal(parsed.rooms[7].typeName,'Copy');
  assert.equal(parsed.rooms[7].progressAnchor,0x10203040);
  assert.deepEqual(parsed.savedNames[59],[0x41,0x42,0xFF,0xFF,0xFF]);
  assert.equal(parsed.timers[0].name,'construction');
  assert.equal(parsed.timers[0].value,17);
  assert.equal(parsed.timers[5].value,0xFFFFFFFF);
  assert.equal(parsed.checksum.valid,true);
});

test('a single save-file frame uses SC header and its payload offset rather than card offsets',()=>{
  const payload=fixture();
  const frame=new Uint8Array(0x12B0);
  frame.set([0x53,0x43],0);
  frame.fill(0xCC,2,0x200);
  frame.set(payload,0x200);
  const fromFrame=inspectVillageState(frame,{format:'save-frame',release:VILLAGE_RELEASE});
  const direct=inspectVillageState(payload,options);
  for(const key of ['battleCount','foodStock','population','timers','jobs','rooms','savedNames','checksum'])assert.deepEqual(fromFrame[key],direct[key],key);
  assert.equal(fromFrame.payloadOffset,0x200);
  assert.equal(fromFrame.byteLength,0x12B0);
});

test('checksum excludes its own two bytes and does not include frame header bytes',()=>{
  const payload=new Uint8Array(0x10B0);
  payload[0x10]=0xFF;
  payload[0x40]=0x10;
  payload[0x70]=0x0F;
  payload[0x71]=0x01;
  const parsed=inspectVillageState(payload,options);
  assert.equal(parsed.checksum.stored,271);
  assert.equal(parsed.checksum.computed,271);
  assert.equal(parsed.checksum.valid,true);
  payload[0x70]=0xAB;payload[0x71]=0xCD;
  const corrupt=inspectVillageState(payload,options);
  assert.equal(corrupt.checksum.computed,271);
  assert.equal(corrupt.checksum.valid,false);
  assert.ok(corrupt.warnings.some(warning=>warning.includes('checksum')));
  assert.deepEqual([payload[0x70],payload[0x71]],[0xAB,0xCD]);
});

test('requires an explicit supported release and format',()=>{
  const bytes=fixture();
  for(const release of [undefined,null,'psp','psx-jp','psx-pal','auto',''])failure(bytes,{format:'payload',release},'unsupported-release');
  for(const format of [undefined,null,'auto','mcr','psv','vmp','__proto__'])failure(bytes,{format,release:VILLAGE_RELEASE},'unsupported-format');
  for(const settings of [null,[],3,'payload'])failure(bytes,settings,'invalid-options');
});

test('rejects truncated, padded, memory-card-sized and wrong-format buffers before reading fields',()=>{
  for(const length of [0,1,0x10AF,0x10B1,0x12B0,0x2000,0x20000])failure(new Uint8Array(length),options,'invalid-size');
  for(const length of [0x10B0,0x12AF,0x12B1,0x2000,0x20000])failure(new Uint8Array(length),{format:'save-frame',release:VILLAGE_RELEASE},'invalid-size');
  failure(new Uint8Array(0x12B0),{format:'save-frame',release:VILLAGE_RELEASE},'invalid-header');
  const reversed=new Uint8Array(0x12B0);reversed.set([0x43,0x53]);
  failure(reversed,{format:'save-frame',release:VILLAGE_RELEASE},'invalid-header');
});

test('ArrayBuffer and subviews honor their byte offsets without changing surrounding bytes',()=>{
  const bytes=fixture();
  const padded=new Uint8Array(bytes.length+32).fill(0xA5);
  padded.set(bytes,16);
  const original=padded.slice();
  const view=new Uint8Array(padded.buffer,16,bytes.length);
  const dataView=new DataView(padded.buffer,16,bytes.length);
  const direct=inspectVillageState(bytes.buffer,options);
  assert.deepEqual(inspectVillageState(view,options),direct);
  assert.deepEqual(inspectVillageState(dataView,options),direct);
  assert.deepEqual(inspectVillageState(Buffer.from(padded.buffer,16,bytes.length),options),direct);
  assert.deepEqual(padded,original);
});

test('rejects strings, number arrays, objects and shared-memory input',()=>{
  for(const input of [null,undefined,'SC',[0x53,0x43],{},42])failure(input,options,'invalid-input');
  if(typeof SharedArrayBuffer!=='undefined') {
    failure(new SharedArrayBuffer(0x10B0),options,'invalid-input');
    failure(new Uint8Array(new SharedArrayBuffer(0x10B0)),options,'invalid-input');
  }
  const detached=new ArrayBuffer(0x10B0);
  const detachedView=new DataView(detached);
  structuredClone(detached,{transfer:[detached]});
  failure(detached,options,'invalid-input');
  failure(detachedView,options,'invalid-input');
});

test('preserves unusual raw states and warns rather than imposing normal population as file capacity',()=>{
  const bytes=fixture();
  for(let index=0;index<60;index++)bytes[0xCF0+index*8]=1;
  bytes[0xCEA]=0xFF;bytes[0xCEB]=11;bytes[0xCEC]=8;
  bytes[0xCF1]=12;bytes[0xED0]=255;
  const before=bytes.slice();
  const parsed=inspectVillageState(bytes,options);
  assert.equal(parsed.population,60);
  assert.equal(parsed.jobCapacity,60);
  assert.equal(parsed.populationLimit,20);
  assert.equal(parsed.foodStock,-1);
  assert.equal(parsed.rawFoodByte,255);
  assert.equal(parsed.jobs[0].assignment,12);
  assert.equal(parsed.rooms[0].type,255);
  for(const phrase of ['normal upkeep limit','Food stock','Culture','Job progress','unrecognized assignment','unrecognized type'])assert.ok(parsed.warnings.some(warning=>warning.includes(phrase)),phrase);
  assert.deepEqual(bytes,before);
});

test('parsing is deterministic and returned arrays cannot mutate the original input',()=>{
  const bytes=fixture();const original=bytes.slice();
  const first=inspectVillageState(bytes,options);
  assert.deepEqual(inspectVillageState(bytes,options),first);
  first.savedNames[0][0]=99;
  first.jobs[0].activeFlag=0;
  first.source.commit='changed';
  assert.deepEqual(bytes,original);
  const next=inspectVillageState(bytes,options);
  assert.equal(next.savedNames[0][0],0);
  assert.equal(next.jobs[0].activeFlag,1);
  assert.notEqual(next.source.commit,'changed');
  assert.equal(VILLAGE_FORMATS.payload.byteLength,0x10B0);
});
