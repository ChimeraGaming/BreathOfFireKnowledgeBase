import {readJSON} from './lib.mjs';
import {otherGames} from './other-games.mjs';

const regions=new Set(['japanese','north-american','european']);
export function validateArtwork(records,games,other=[]){
  const errors=[],keys=new Set(),gameIds=new Set([...games,...other].map(game=>game.id)),otherIds=new Set(other.map(game=>game.id));
  const url=value=>{try{const parsed=new URL(value);return ['http:','https:'].includes(parsed.protocol)&&!parsed.username&&!parsed.password&&!/\s/.test(value);}catch{return false;}};
  for(const [index,record] of (Array.isArray(records)?records:[]).entries()){
    if(!record||typeof record!=='object'){errors.push(`artwork/${index}: record required`);continue;}
    const key=record.gameId+'/'+record.region;
    if(keys.has(key))errors.push(`artwork: duplicate ${key}`);keys.add(key);
    if(!gameIds.has(record.gameId)||!regions.has(record.region))errors.push(`artwork/${key}: unknown game or region`);
    for(const field of ['platform','credit','rights','verifiedOn'])if(typeof record[field]!=='string'||!record[field].trim())errors.push(`artwork/${key}: ${field} required`);
    if(!url(record.sourcePage))errors.push(`artwork/${key}: invalid source page`);
    if(!['box-front','promotional','title-screen','screenshot'].includes(record.kind))errors.push(`artwork/${key}: invalid kind`);
    if(otherIds.has(record.gameId)&&(record.region!=='japanese'||record.kind==='box-front'))errors.push(`artwork/${key}: use verified Japanese mobile screenshots or promotional art`);
    if(record.gameId==='bof6'&&(record.kind!=='promotional'||record.region!=='japanese'))errors.push(`artwork/${key}: VI needs Japanese promotional art`);
    if(!Number.isInteger(record.year)||record.year<1993||record.year>2100)errors.push(`artwork/${key}: invalid year`);
    if(!['link-only','source-permitted','remote-reference'].includes(record.usage))errors.push(`artwork/${key}: usage basis required`);
    if(record.imageUrl!==null&&!url(record.imageUrl))errors.push(`artwork/${key}: invalid image URL`);
    if(record.previewUrl!==undefined&&record.previewUrl!==null&&!url(record.previewUrl))errors.push(`artwork/${key}: invalid preview URL`);
    const localPrefix=`assets/images/boxart/${record.gameId}/`;
    if(record.localPath!==null&&(typeof record.localPath!=='string'||!record.localPath.startsWith(localPrefix)||!/^[a-z-]+\.(?:webp|png|jpe?g)$/.test(record.localPath.slice(localPrefix.length))||record.usage!=='source-permitted'))errors.push(`artwork/${key}: local image requires a permitted path and usage basis`);
    if(record.usage!=='link-only'&&(!Number.isInteger(record.width)||record.width<1||!Number.isInteger(record.height)||record.height<1||!(record.localPath||record.imageUrl)))errors.push(`artwork/${key}: display image and dimensions required`);
  }
  if(!Array.isArray(records))errors.push('artwork: must be an array');
  for(const game of [...games,...other])if(!keys.has(game.id+'/japanese'))errors.push(`artwork/${game.id}: Japanese reference required`);
  return errors;
}
export async function artwork(games){const records=await readJSON('data/artwork.json'),errors=validateArtwork(records,games,await otherGames());if(errors.length)throw Error(errors.join('\n'));return records;}
export function imageSource(record,base){return record?.usage==='remote-reference'?(record.previewUrl??record.imageUrl):record?.usage==='source-permitted'?(record.localPath?base+record.localPath:record.imageUrl):null;}
