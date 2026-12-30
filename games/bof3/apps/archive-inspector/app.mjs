import {inspectEmi,EMI_LIMITS} from '../../tools/emi.mjs';

export async function inspectLocalFile(file,options={}){
  if(!file||typeof file.arrayBuffer!=='function')throw Error('Choose an EMI archive from your own game files.');
  if(file.size>EMI_LIMITS.maxBytes)throw Error('This inspector accepts files up to 128 MiB.');
  return inspectEmi(await file.arrayBuffer(),options);
}
export function mountInspector(document){
  const form=document.querySelector('#emi-inspector');if(!form)return;
  const input=document.querySelector('#emi-file'),status=document.querySelector('#emi-status'),results=document.querySelector('#emi-results'),rows=document.querySelector('#emi-entries'),warnings=document.querySelector('#emi-warnings'),json=document.querySelector('#emi-json');
  let generation=0;
  const hex=number=>'0x'+number.toString(16).toUpperCase().padStart(8,'0');
  form.addEventListener('submit',async event=>{
    event.preventDefault();const current=++generation;results.hidden=true;rows.replaceChildren();warnings.replaceChildren();json.value='';status.textContent='Reading the selected local file...';
    try{
      const report=await inspectLocalFile(input.files[0],{gameVersion:document.querySelector('#emi-version').value,strictProfile:document.querySelector('#emi-strict').checked});
      if(current!==generation)return;
      for(const entry of report.entries){
        const row=document.createElement('tr');
        for(const field of [entry.index,hex(entry.offset),entry.size,`${entry.type}: ${entry.typeName}`,hex(entry.loadArgument),entry.loadArgumentMeaning]){const cell=document.createElement('td');cell.textContent=String(field);row.append(cell);}rows.append(row);
      }
      for(const warning of report.warnings){const item=document.createElement('li');item.textContent=`${warning.code}${warning.offset===null?'':` at ${hex(warning.offset)}`}: ${warning.message}`;warnings.append(item);}
      json.value=JSON.stringify(report,null,2);status.textContent=`${report.entryCount} entries in ${report.bytes.toLocaleString()} bytes. ${report.warnings.length} profile warnings. Release: ${report.gameVersion}.`;results.hidden=false;
    }catch(error){if(current===generation)status.textContent=`${error.code??'ERROR'}: ${error.message}`;}
  });
  form.addEventListener('reset',()=>{generation++;results.hidden=true;rows.replaceChildren();warnings.replaceChildren();json.value='';status.textContent='Choose a local file. Nothing is uploaded.';});
  status.textContent='Choose a local file. Nothing is uploaded.';
}
if(typeof document!=='undefined')mountInspector(document);
