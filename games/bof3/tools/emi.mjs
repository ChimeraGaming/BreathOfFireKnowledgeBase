// Original read-only implementation of the documented EMI layout.
// Format evidence: bof3-decomp b88c9bb, include/sys/emi.h. No payload decoding.
export const EMI_LIMITS=Object.freeze({headerBytes:16,entryBytes:16,sectorBytes:2048,maxEntries:127,maxBytes:128*1024*1024});
export class EmiError extends Error {
  constructor(code,message,offset=null){super(message);this.name='EmiError';this.code=code;this.offset=offset;}
}
const alignSector=value=>Math.ceil(value/2048)*2048;
const kinds={0:['Raw RAM copy','CPU destination'],1:['Compressed RAM copy','CPU destination'],2:['Compressed queued handler','Handler-specific'],3:['Raw graphics upload','Packed VRAM descriptor'],6:['VAB header','Bank selector'],7:['VAB body','Bank selector'],8:['Sound cue table','Bank selector'],9:['Sequence copy','Handler-specific'],10:['Sequence package','Handler-specific']};
function byteView(input){
  if(input instanceof ArrayBuffer)return new Uint8Array(input);
  if(ArrayBuffer.isView(input))return new Uint8Array(input.buffer,input.byteOffset,input.byteLength);
  throw new EmiError('INPUT_TYPE','Expected an ArrayBuffer or typed array.');
}
function different(bytes,start,end,expected){for(let i=start;i<end;i++)if(bytes[i]!==expected)return i;return null;}
export function inspectEmi(input,{gameVersion='unknown',strictProfile=false}={}){
  if(!['unknown','psx-us-slus-00422'].includes(gameVersion))throw new EmiError('UNSUPPORTED_GAME_VERSION','Only the US PlayStation layout reference is currently supported.');
  const bytes=byteView(input);
  if(bytes.length>EMI_LIMITS.maxBytes)throw new EmiError('SIZE_LIMIT','Archive exceeds the 128 MiB inspector limit.');
  if(bytes.length<16)throw new EmiError('TRUNCATED_HEADER','EMI header requires 16 bytes.',bytes.length);
  const data=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),count=data.getUint32(0,true),version=data.getUint32(4,true);
  if(String.fromCharCode(...bytes.subarray(8,16))!=='MATH_TBL')throw new EmiError('BAD_MAGIC','Expected MATH_TBL at offset 0x08.',8);
  if(version!==1)throw new EmiError('UNSUPPORTED_FORMAT_VERSION',`EMI format version ${version} is unsupported.`,4);
  if(count>127)throw new EmiError('TABLE_OVERFLOW','Directory extends beyond the first 0x800-byte sector.',0);
  const tableEnd=16+count*16;
  if(tableEnd>bytes.length)throw new EmiError('TRUNCATED_DIRECTORY','The declared EMI directory is truncated.',bytes.length);
  const warnings=[],entries=[];
  const warn=(code,message,offset=null)=>warnings.push({code,message,offset});
  let offset=2048,lastPayloadEnd=tableEnd;
  for(let index=0;index<count;index++){
    const row=16+index*16,size=data.getUint32(row,true),loadArgument=data.getUint32(row+4,true),cachedFirstWord=data.getUint32(row+8,true),type=data.getUint16(row+12,true),padding=data.getUint16(row+14,true),end=offset+size;
    if(offset>bytes.length||end>bytes.length)throw new EmiError('TRUNCATED_PAYLOAD',`Entry ${index} extends beyond the input file.`,row);
    const firstWordMatches=size>=4?data.getUint32(offset,true)===cachedFirstWord:null;
    entries.push({index,directoryOffset:row,offset,size,end,loadArgument,loadArgumentMeaning:kinds[type]?.[1]??'Unknown',cachedFirstWord,firstWordMatches,type,typeName:kinds[type]?.[0]??'Unknown',padding});
    if(padding!==0x2e2e)warn('ROW_PADDING',`Entry ${index} differs from US profile 0x2E2E directory padding.`,row+14);
    if(firstWordMatches===false)warn('CACHED_WORD',`Entry ${index} cached word differs from its first payload word.`,row+8);
    if(size===0)warn('EMPTY_ENTRY',`Entry ${index} has zero bytes; retail compatibility is unverified.`,row);
    if(!kinds[type])warn('UNKNOWN_TYPE',`Entry ${index} has an undocumented directory type ${type}.`,row+12);
    const next=alignSector(end);
    if(index<count-1){const bad=different(bytes,end,Math.min(next,bytes.length),0x5f);if(bad!==null)warn('PAYLOAD_PADDING','Inter-entry padding differs from US profile underscore fill.',bad);}
    lastPayloadEnd=end;offset=next;
  }
  if(count){
    const bad=different(bytes,tableEnd,Math.min(2048,bytes.length),0x2e);
    if(bad!==null)warn('DIRECTORY_FILL','First-sector fill differs from US profile dots.',bad);
    if(lastPayloadEnd!==bytes.length)warn('TRAILING_BYTES','Bytes remain after the final payload.',lastPayloadEnd);
  }else warn('EMPTY_ARCHIVE','Empty directory; retail compatibility is unverified.',0);
  const report={format:'Breath of Fire III EMI',formatVersion:version,gameVersion,layoutReference:'PlayStation USA SLUS-00422; game identity is not inferred from this header',bytes:bytes.length,entryCount:count,tableEnd,lastPayloadEnd,entries,warnings};
  if(strictProfile&&warnings.length)throw new EmiError('PROFILE_MISMATCH',`${warnings.length} profile warning(s); first: ${warnings[0].message}`,warnings[0].offset);
  return report;
}
