import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {inspectEmi,EMI_LIMITS} from '../games/bof3/tools/emi.mjs';

export async function inspectFile(filename,options={}){
  const stat=await fs.stat(filename);
  if(!stat.isFile())throw Error('Input must be a regular file.');
  if(stat.size>EMI_LIMITS.maxBytes)throw Error('Archive exceeds the 128 MiB inspector limit.');
  return inspectEmi(await fs.readFile(filename),options);
}
export async function main(args=process.argv.slice(2)){
  if(!args.length||args.includes('--help')){
    console.log('Read-only EMI inspector\nUsage: node scripts/inspect-emi.mjs INPUT.EMI [--json NEW-REPORT.json] [--game-version psx-us-slus-00422] [--strict-profile]\nWithout --json, metadata is printed. Existing output files are never overwritten. No payloads are extracted.');
    return args.length?0:1;
  }
  const filename=args.shift(),options={};let output;
  while(args.length){
    const flag=args.shift();
    if(flag==='--strict-profile')options.strictProfile=true;
    else if(['--json','--game-version'].includes(flag)){
      const value=args.shift();if(!value||value.startsWith('--'))throw Error(`Missing value for ${flag}.`);
      if(flag==='--json')output=value;else options.gameVersion=value;
    }else throw Error(`Unknown option: ${flag}`);
  }
  if(output&&path.resolve(output)===path.resolve(filename))throw Error('Report output must differ from the original input.');
  const report=await inspectFile(filename,options),json=JSON.stringify(report,null,2)+'\n';
  if(output){await fs.writeFile(output,json,{flag:'wx'});console.log(`Wrote metadata report: ${output}`);}else console.log(json);
  return 0;
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{process.exitCode=await main();}catch(error){console.error(`${error.code??'ERROR'}: ${error.message}`);process.exitCode=1;}
}
