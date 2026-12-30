import {inspectVillageState,VILLAGE_FORMATS,VILLAGE_RELEASE,VillageStateError} from '../../tools/village-state.mjs';

export async function inspectLocalVillageFile(file,options){
  if(!file||typeof file.arrayBuffer!=='function')throw Error('Choose a payload or single save-file frame from your own files.');
  if(!Object.hasOwn(VILLAGE_FORMATS,options?.format))throw Error('Choose the exact input format. Whole memory-card images are unsupported.');
  if(options.release!==VILLAGE_RELEASE)throw new VillageStateError('unsupported-release',`Choose the declared source layout ${VILLAGE_RELEASE}. Other source layouts are unsupported.`);
  const expected=VILLAGE_FORMATS[options.format].byteLength;
  if(file.size!==expected)throw Error(`The declared format requires exactly ${expected} bytes. This file has ${file.size}.`);
  return inspectVillageState(await file.arrayBuffer(),options);
}
export function mountVillageInspector(document){
  const form=document.querySelector('#village-inspector');if(!form)return;
  const status=document.querySelector('#village-status'),results=document.querySelector('#village-results'),jobs=document.querySelector('#village-jobs'),rooms=document.querySelector('#village-rooms'),warnings=document.querySelector('#village-warnings'),json=document.querySelector('#village-json');
  let generation=0;
  const appendRow=(target,values)=>{const row=document.createElement('tr');for(const value of values){const cell=document.createElement('td');cell.textContent=String(value);row.append(cell);}target.append(row);};
  form.addEventListener('submit',async event=>{
    event.preventDefault();const current=++generation;results.hidden=true;jobs.replaceChildren();rooms.replaceChildren();warnings.replaceChildren();json.value='';status.textContent='Reading the selected local file...';
    try{
      const report=await inspectLocalVillageFile(document.querySelector('#village-file').files[0],{format:document.querySelector('#village-format').value,release:document.querySelector('#village-release').value});
      if(current!==generation)return;
      for(const field of ['population','foodStock','culture','battleCount'])document.querySelector(`#village-${field}`).textContent=String(report[field]);
      document.querySelector('#village-checksum').textContent=report.checksum.valid?'Matches stored checksum':'Does not match stored checksum';
      for(const entry of report.jobs)appendRow(jobs,[entry.index,entry.active?'Active':'Inactive',entry.assignmentName,entry.recordState,entry.copySlotState,entry.progressAnchor]);
      for(const room of report.rooms)appendRow(rooms,[room.index+1,room.typeName,room.subtype,room.style,room.level,room.progressAnchor]);
      for(const warning of report.warnings){const item=document.createElement('li');item.textContent=warning;warnings.append(item);}
      json.value=JSON.stringify(report,null,2);status.textContent=`Read ${report.byteLength} bytes using the declared US PlayStation ${report.format} layout. ${report.warnings.length} warnings.`;results.hidden=false;
    }catch(error){if(current===generation)status.textContent=`${error.code??'ERROR'}: ${error.message}`;}
  });
  form.addEventListener('reset',()=>{generation++;results.hidden=true;jobs.replaceChildren();rooms.replaceChildren();warnings.replaceChildren();json.value='';status.textContent='Choose the format and a local file. Nothing is uploaded.';});
  status.textContent='Choose the format and a local file. Nothing is uploaded.';
}
if(typeof document!=='undefined')mountVillageInspector(document);
