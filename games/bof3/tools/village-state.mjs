// Original read-only inspector. Layout facts are attributed in SOURCE.
// No upstream implementation code or original game data is included.
export const VILLAGE_RELEASE = 'psx-us-slus-00422';
export const VILLAGE_SOURCE_COMMIT = 'b88c9bbf37e6a9b7b4f52f0306a350bf9a1af99b';
export const VILLAGE_FORMATS = Object.freeze({
  payload: Object.freeze({byteLength:0x10B0, payloadOffset:0}),
  'save-frame': Object.freeze({byteLength:0x12B0, payloadOffset:0x200}),
});

const SOURCE_BASE = `https://github.com/raulcorreia7/bof3-decomp/blob/${VILLAGE_SOURCE_COMMIT}/`;
const SOURCE = Object.freeze({
  commit:VILLAGE_SOURCE_COMMIT,
  layout:SOURCE_BASE+'include/menu/save_data.h',
  jobs:SOURCE_BASE+'include/game/fairy.h',
  checksum:SOURCE_BASE+'src/overlays/menu/shop/00/menu_save_slots.c',
  checksumValidation:SOURCE_BASE+'src/overlays/menu/start/08/menu_load_game.c',
  frameHeader:SOURCE_BASE+'src/overlays/menu/start/09/save_card.c',
  scope:'US PlayStation source layout. The selected release is not detected or authenticated from input bytes; exact retail revision equivalence remains unverified.',
});
const JOB_CAPACITY = 60;
const POPULATION_LIMIT = 20;
const ROOM_COUNT = 8;
const CHECKSUM_OFFSET = 0x70;
const TIMER_NAMES = Object.freeze(['construction','population-join','starvation-loss','food','culture-research','job-research']);
const ROOM_NAMES = Object.freeze({0:'Empty',4:'Scholar',5:'Merchant',6:'Inn',7:'Gift',8:'Fortune',9:'Explorer',10:'Antiques',11:'Music',12:'Casino',13:'Copy'});

export class VillageStateError extends Error {
  constructor(code,message) {
    super(message);
    this.name='VillageStateError';
    this.code=code;
  }
}

function byteView(input) {
  try {
    if(input instanceof ArrayBuffer) return new Uint8Array(input);
    if(ArrayBuffer.isView(input) && input.buffer instanceof ArrayBuffer) return new Uint8Array(input.buffer,input.byteOffset,input.byteLength);
  } catch {
    throw new VillageStateError('invalid-input','The input buffer is detached or unavailable.');
  }
  throw new VillageStateError('invalid-input','Input must be an ArrayBuffer or a byte-addressable view backed by an ArrayBuffer.');
}

function assignmentName(value) {
  if(value===0) return 'Idle';
  if(value>=1 && value<=ROOM_COUNT) return `Room ${value}`;
  return ({9:'Hunt',10:'Clear',11:'Build'})[value] ?? 'Unknown';
}

/**
 * Inspect a declared US PlayStation SaveData payload or single save-file frame.
 * Reads a private snapshot and never writes the supplied bytes.
 * Whole cards, wrappers, padded block exports and other releases are unsupported.
 */
export function inspectVillageState(input,options={}) {
  if(options===null || typeof options!=='object' || Array.isArray(options)) throw new VillageStateError('invalid-options','Options must explicitly name the input format and release.');
  const {format,release}=options;
  if(release!==VILLAGE_RELEASE) throw new VillageStateError('unsupported-release',`Declare release "${VILLAGE_RELEASE}". Only this source layout is supported; the inspector does not detect or authenticate a retail revision.`);
  if(!Object.hasOwn(VILLAGE_FORMATS,format)) throw new VillageStateError('unsupported-format','Declare format "payload" or "save-frame". Container autodetection is not performed.');
  const spec=VILLAGE_FORMATS[format];
  const original=byteView(input);
  if(original.byteLength!==spec.byteLength) throw new VillageStateError('invalid-size',`Format "${format}" requires exactly ${spec.byteLength} bytes (0x${spec.byteLength.toString(16).toUpperCase()}); received ${original.byteLength}. Whole cards and padded or wrapped exports are unsupported.`);
  const bytes=original.slice();
  if(format==='save-frame' && (bytes[0]!==0x53 || bytes[1]!==0x43)) throw new VillageStateError('invalid-header','A declared save-file frame must begin with the source-defined SC header. This does not identify its game or revision.');
  const payload=bytes.subarray(spec.payloadOffset,spec.payloadOffset+VILLAGE_FORMATS.payload.byteLength);
  const view=new DataView(payload.buffer,payload.byteOffset,payload.byteLength);
  const warnings=[];
  const stored=view.getUint16(CHECKSUM_OFFSET,true);
  let sum=0;
  for(let i=0;i<payload.byteLength;i++) if(i!==CHECKSUM_OFFSET && i!==CHECKSUM_OFFSET+1) sum=(sum+payload[i])>>>0;
  const computed=sum&0xFFFF;
  const checksum={stored,computed,valid:stored===computed,payloadOffset:CHECKSUM_OFFSET,method:'Unsigned byte sum across the 0x10B0-byte payload with its checksum halfword treated as zero; low 16 bits.'};
  if(!checksum.valid) warnings.push('The stored checksum differs from the source-defined byte sum. The bytes were inspected without repairing or changing them.');

  const jobs=[];
  let population=0;
  for(let index=0;index<JOB_CAPACITY;index++) {
    const offset=0xCF0+index*8;
    const activeFlag=view.getUint8(offset);
    const assignment=view.getUint8(offset+1);
    const copySlotState=view.getUint8(offset+3);
    if(activeFlag!==0) {
      population++;
      if(assignment>11) warnings.push(`Active job ${index} has an unrecognized assignment ${assignment}.`);
    }
    jobs.push({index,payloadOffset:offset,activeFlag,active:activeFlag!==0,assignment,assignmentName:assignmentName(assignment),recordState:view.getUint8(offset+2),copySlotState,copyStateNibble:copySlotState>>>4,copyCategoryNibble:copySlotState&0xF,progressAnchor:view.getUint32(offset+4,true)});
  }
  const rooms=[];
  for(let index=0;index<ROOM_COUNT;index++) {
    const offset=0xED0+index*8;
    const type=view.getUint8(offset);
    const typeName=ROOM_NAMES[type]??'Unknown';
    if(typeName==='Unknown') warnings.push(`Room ${index+1} has an unrecognized type ${type}; its raw record is preserved.`);
    rooms.push({index,payloadOffset:offset,type,typeName,subtype:view.getUint8(offset+1),style:view.getUint8(offset+2),level:view.getUint8(offset+3),progressAnchor:view.getUint32(offset+4,true)});
  }
  const timers=TIMER_NAMES.map((name,index)=>({index,name,payloadOffset:0xCD0+index*4,value:view.getUint32(0xCD0+index*4,true)}));
  const savedNames=Array.from({length:JOB_CAPACITY},(_,index)=>Array.from(payload.subarray(0xF10+index*5,0xF10+(index+1)*5)));
  const foodStock=view.getInt8(0xCEA);
  const culture=view.getUint8(0xCEC);
  const jobProgress=view.getUint8(0xCEB);
  if(foodStock<0 || foodStock>99) warnings.push(`Food stock is outside the source update's 0..99 range: ${foodStock}. The raw byte is ${view.getUint8(0xCEA)}.`);
  if(population>POPULATION_LIMIT) warnings.push(`There are ${population} active records, above the normal upkeep limit of ${POPULATION_LIMIT}. Record capacity remains ${JOB_CAPACITY}; no entries were discarded.`);
  if(culture>7) warnings.push(`Culture ${culture} is above the source progression limit of 7.`);
  if(jobProgress>10) warnings.push(`Job progress ${jobProgress} is above the source progression limit of 10.`);
  return {
    format,release,byteLength:bytes.byteLength,payloadOffset:spec.payloadOffset,payloadByteLength:payload.byteLength,
    battleCount:view.getUint32(0x754,true),foodStock,rawFoodByte:view.getUint8(0xCEA),population,populationLimit:POPULATION_LIMIT,jobCapacity:JOB_CAPACITY,
    visitedAreaId:view.getUint16(0xCE8,true),jobProgress,culture,clearPower:view.getUint8(0xCED),buildPower:view.getUint8(0xCEE),returnArmed:view.getUint8(0xCEF),
    timers,jobs,rooms,savedNames,checksum,warnings,source:{...SOURCE},
  };
}
