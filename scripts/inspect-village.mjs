import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {inspectVillageState,VILLAGE_FORMATS,VILLAGE_RELEASE,VillageStateError} from '../games/bof3/tools/village-state.mjs';

export async function main(args=process.argv.slice(2)){
  if(!args.length||args.includes('--help')){
    console.log('Read-only Fairy Village state inspector\nUsage: node scripts/inspect-village.mjs INPUT --format payload|save-frame --release psx-us-slus-00422 [--json NEW-REPORT.json]\nThe format and release must be declared. Whole memory cards and emulator wrappers are unsupported. Input and existing output files are never overwritten.');
    return args.length?0:1;
  }
  const filename=args.shift(),options={};let output;
  while(args.length){
    const flag=args.shift();
    if(!['--format','--release','--json'].includes(flag))throw Error(`Unknown option: ${flag}`);
    const value=args.shift();if(!value||value.startsWith('--'))throw Error(`Missing value for ${flag}.`);
    if(flag==='--json')output=value;else options[flag.slice(2)]=value;
  }
  if(!Object.hasOwn(VILLAGE_FORMATS,options.format))throw Error('Declare --format payload or --format save-frame. Whole memory-card images are unsupported.');
  if(options.release!==VILLAGE_RELEASE)throw new VillageStateError('unsupported-release',`Declare --release ${VILLAGE_RELEASE}. Other source layouts are unsupported.`);
  if(output&&path.resolve(output)===path.resolve(filename))throw Error('Report output must differ from the original input.');
  const stat=await fs.stat(filename);
  if(!stat.isFile())throw Error('Input must be a regular file.');
  if(stat.size!==VILLAGE_FORMATS[options.format].byteLength)throw Error('File size does not match the declared format. No wrapper or whole-card detection is performed.');
  const report=inspectVillageState(await fs.readFile(filename),options),json=JSON.stringify(report,null,2)+'\n';
  if(output){await fs.writeFile(output,json,{flag:'wx'});console.log(`Wrote metadata report: ${output}`);}else console.log(json);
  return 0;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{process.exitCode=await main();}catch(error){console.error(`${error.code??'ERROR'}: ${error.message}`);process.exitCode=1;}
}
