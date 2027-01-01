const script = document.querySelector('script[data-base]');
const base = script.dataset.base;
let failedImages=[];
function illustrationFailed(img){
  // Failures often arrive together, so replace them in one pass and measure the page once.
  if(failedImages.push(img)===1)setTimeout(replaceFailedImages,20);
}
function replaceFailedImages(){
  const links=failedImages.map(img=>img.closest('.guide-image')).filter(Boolean);
  failedImages=[];
  let target;
  try{target=document.getElementById(decodeURIComponent(location.hash.slice(1)));}catch{ /* An invalid fragment has no reading position to preserve. */ }
  const before=target?.getBoundingClientRect();
  for(const link of links){
    const note=document.createElement('p');
    note.className='figure-unavailable';
    note.textContent='Image unavailable. Open the source below.';
    link.replaceWith(note);
  }
  if(before&&before.bottom>0&&before.top<innerHeight){
    const shift=target.getBoundingClientRect().top-before.top;
    if(shift)scrollBy(0,shift);
  }
}
document.addEventListener('error',event=>{if(event.target.tagName==='IMG'&&event.target.closest('.guide-figure'))illustrationFailed(event.target);},true);
for(const img of document.querySelectorAll('.guide-figure img'))if(img.complete&&!img.naturalWidth)illustrationFailed(img);
let imageZoom=null;
function createImageZoom(){
  const dialog=document.createElement('dialog');
  dialog.className='image-zoom';
  const close=document.createElement('button');close.type='button';close.className='image-zoom-close';close.textContent='Close';
  const picture=document.createElement('div');picture.className='image-zoom-picture';
  const caption=document.createElement('p');caption.className='image-zoom-caption';caption.id='image-zoom-caption';
  dialog.setAttribute('aria-labelledby',caption.id);
  dialog.append(close,picture,caption);
  dialog.addEventListener('click',event=>{if(event.target!==caption)dialog.close();});
  dialog.addEventListener('close',()=>picture.replaceChildren());
  document.body.append(dialog);
  return {dialog,picture,caption};
}
document.addEventListener('click',event=>{
  const link=event.target.closest('.guide-image');
  // Modified clicks keep the ordinary link behavior, such as opening a new tab.
  if(!link||event.button||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||!window.HTMLDialogElement)return;
  const source=link.querySelector('img');
  if(!source)return;
  event.preventDefault();
  imageZoom??=createImageZoom();
  const img=document.createElement('img');
  img.referrerPolicy='no-referrer';
  img.alt=source.alt;img.title=source.alt;
  img.width=source.getAttribute('width');img.height=source.getAttribute('height');
  img.style.setProperty('--image-ratio',img.getAttribute('width')/img.getAttribute('height'));
  img.src=source.src;
  imageZoom.picture.replaceChildren(img);
  imageZoom.caption.textContent=link.closest('.guide-figure').querySelector('.figure-caption').textContent;
  imageZoom.dialog.showModal();
});
function revealAnchorDetails(){
  let target;
  try{
    const id=decodeURIComponent(location.hash.slice(1)),game=document.body.dataset.game?.match(/^bof([1-6])$/)?.[1];
    target=document.getElementById(id);
    if(!target&&game&&/^\d{4}$/.test(id)){
      const updated=String(Number(game)*10000+Number(id));
      target=document.getElementById(updated);
      if(target){
        const url=new URL(location.href);url.hash=updated;history.replaceState(null,'',url);
        const destination=target;requestAnimationFrame(()=>destination.scrollIntoView());
      }
    }
  }catch{return;}
  if(target?.tagName==='DETAILS')target.open=true;
  const parent=target?.closest('details');if(parent)parent.open=true;
}
window.addEventListener('hashchange',revealAnchorDetails);
revealAnchorDetails();
const themeButton = document.querySelector('#theme-toggle');
function themeLabel() {
  const dark = document.documentElement.dataset.theme === 'dark';
  const label = `Switch to ${dark ? 'light' : 'dark'} theme`;
  themeButton.setAttribute('aria-label',label);
  themeButton.setAttribute('title',label);
  themeButton.setAttribute('aria-pressed',String(dark));
}
themeLabel();
themeButton.addEventListener('click',()=>{
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('bof3-theme',theme); } catch { /* Theme works without storage. */ }
  themeLabel();
});
const navigation = document.querySelector('#navigation');
const pictureChoice=document.querySelector('#picture-language');
const pictureRegions=[...pictureChoice.options].map(option=>option.value);
function showPictureLanguage(region){
  if(!pictureRegions.includes(region))region='japanese';
  const root=document.documentElement,changed=root.dataset.pictureRegion!==region;
  root.dataset.pictureRegion=region;
  root.dataset.pictureLanguage=region==='japanese'?'japanese':'english';
  pictureChoice.value=region;
  if(changed)document.dispatchEvent(new Event('picturelanguagechange'));
}
function savedPictureLanguage(){try{return localStorage.getItem('bof3-picture-language');}catch{return document.documentElement.dataset.pictureRegion;}}
// A link can lead to a picture in the other language. Show that one alone until the reader picks a language.
function showLinkedPicture(){
  document.querySelectorAll('.linked-twin,.link-done').forEach(figure=>figure.classList.remove('linked-twin','link-done'));
  const linked=document.querySelector('.guide-figure[data-scene]:target');
  if(linked)for(const figure of document.querySelectorAll('.guide-figure[data-scene]'))if(figure!==linked&&figure.dataset.scene===linked.dataset.scene)figure.classList.add('linked-twin');
}
showLinkedPicture();
addEventListener('hashchange',showLinkedPicture);
addEventListener('pageshow',showLinkedPicture);
document.addEventListener('picturelanguagechange',()=>{
  const linked=document.querySelector('.guide-figure[data-scene]:target');
  document.querySelectorAll('.linked-twin').forEach(figure=>figure.classList.remove('linked-twin'));
  if(linked)linked.classList.toggle('link-done',linked.dataset.language!==document.documentElement.dataset.pictureLanguage);
});
pictureChoice.disabled=false;
showPictureLanguage(document.documentElement.dataset.pictureRegion);
pictureChoice.addEventListener('change',()=>{
  try{localStorage.setItem('bof3-picture-language',pictureChoice.value);}catch{ /* The choice still works on this page without storage. */ }
  showPictureLanguage(pictureChoice.value);
});
// Keep other tabs and pages reopened with the Back button on the same choice.
addEventListener('storage',event=>{if(event.key==='bof3-picture-language'||event.key===null)showPictureLanguage(savedPictureLanguage());});
addEventListener('pageshow',event=>{if(event.persisted)showPictureLanguage(savedPictureLanguage());});
const artworkData=document.querySelector('#artwork-data');
if(artworkData){
  const records=JSON.parse(artworkData.textContent);
  const names={japanese:'Japanese','north-american':'North American',european:'European'};
  const kinds={'box-front':'cover',promotional:'promotional artwork','title-screen':'title screen',screenshot:'screenshot'};
  const sourceFor=record=>record?.usage==='remote-reference'?(record.previewUrl??record.imageUrl):record?.usage==='source-permitted'?(record.localPath?base+record.localPath:record.imageUrl):null;
  function showArtwork(card,record,fallback=false){
    const frame=card.querySelector('[data-art-frame]');
    const caption=`${names[record.region]} ${kinds[record.kind]} / ${record.platform} / ${record.year}`;
    const src=sourceFor(record);
    frame.replaceChildren();
    if(src){
      const img=document.createElement('img');img.src=src;img.alt=card.querySelector('.game-card-title').textContent+' - '+caption;img.title=img.alt;img.width=record.width;img.height=record.height;img.loading='lazy';img.decoding='async';img.referrerPolicy='no-referrer';img.dataset.artworkRegion=record.region;frame.append(img);
    }else{
      const note=document.createElement('span');note.className='art-placeholder';note.textContent='Artwork source below.';frame.append(note);
    }
    card.querySelector('[data-art-caption]').textContent=(fallback?names[pictureChoice.value]+' artwork unavailable. Showing ':'')+caption;
    card.querySelector('[data-art-source]').href=record.sourcePage;
  }
  function updateArtwork(){
    const region=pictureChoice.value;
    for(const card of document.querySelectorAll('[data-game-card]')){
      const selected=records.find(record=>record.gameId===card.dataset.gameCard&&record.region===region);
      const available=Boolean(sourceFor(selected));
      const record=available?selected:records.find(record=>record.gameId===card.dataset.gameCard&&record.region==='japanese');
      showArtwork(card,record,!available);
    }
    document.querySelector('[data-art-status]').textContent=names[region]+' covers. Missing ones use the Japanese cover. Change them with Picture language at the top.';
  }
  document.addEventListener('picturelanguagechange',updateArtwork);
  if(pictureChoice.value!=='japanese')updateArtwork();
  function artworkFailed(img){
    const card=img.closest('[data-game-card]');
    if(!card)return;
    const japanese=records.find(record=>record.gameId===card.dataset.gameCard&&record.region==='japanese');
    if(img.dataset.artworkRegion!=='japanese'&&sourceFor(japanese)){showArtwork(card,japanese,true);return;}
    const note=document.createElement('span');note.className='art-placeholder';note.textContent='Image unavailable. Artwork source below.';img.closest('[data-art-frame]').replaceChildren(note);
  }
  document.addEventListener('error',event=>{if(event.target.tagName==='IMG'&&event.target.closest('[data-game-card]'))artworkFailed(event.target);},true);
  for(const img of document.querySelectorAll('[data-game-card] img'))if(img.complete&&!img.naturalWidth)artworkFailed(img);
}
function revealCurrentNavigation(link){
  if(!link||!navigation?.open||matchMedia('(max-width: 760px)').matches)return;
  const bounds=navigation.getBoundingClientRect(),row=link.getBoundingClientRect();
  const heading=navigation.querySelector(':scope > summary').getBoundingClientRect().height;
  if(row.top<bounds.top+heading+8)navigation.scrollTop+=row.top-(bounds.top+heading+8);
  else if(row.bottom>bounds.bottom-8)navigation.scrollTop+=row.bottom-(bounds.bottom-8);
}
if (navigation) {
  document.body.classList.add('has-guide-navigation');
  const narrowNavigation = matchMedia('(max-width: 760px)');
  navigation.open = !narrowNavigation.matches;
  narrowNavigation.addEventListener('change', event => {navigation.open = !event.matches;});
  navigation.addEventListener('click', event => {
    const link=event.target.closest('nav a');
    if(!link||!narrowNavigation.matches)return;
    navigation.open=false;
    const targetURL=new URL(link.href,location.href);
    if(targetURL.pathname===location.pathname&&targetURL.hash)setTimeout(()=>{
      const target=document.getElementById(decodeURIComponent(targetURL.hash.slice(1)));
      if(target){target.tabIndex=-1;target.focus({preventScroll:true});}
    },0);
  });
  requestAnimationFrame(()=>revealCurrentNavigation(navigation.querySelector('[aria-current]')));
}
if(document.body.classList.contains('complete-guide')){
  const sections=[...document.querySelectorAll('.guide-chapter[data-chapter]')];
  const links=[...document.querySelectorAll('.sidebar nav[aria-label="Chapters"] a')];
  let scrollRequest=0;
  let previousChapter=null;
  function updateGuidePosition(){
    scrollRequest=0;
    let current=null;
    for(const section of sections){
      if(section.getBoundingClientRect().top>Math.min(180,innerHeight*.25))break;
      current=section.dataset.chapter;
    }
    for(const link of links){
      if(new URL(link.href,location.href).hash===`#${current}`)link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
    if(current!==previousChapter){
      revealCurrentNavigation(links.find(link=>link.hasAttribute('aria-current')));
      previousChapter=current;
    }
  }
  function scheduleGuidePosition(){if(!scrollRequest)scrollRequest=requestAnimationFrame(updateGuidePosition);}
  addEventListener('scroll',scheduleGuidePosition,{passive:true});
  addEventListener('resize',scheduleGuidePosition);
  addEventListener('hashchange',scheduleGuidePosition);
  document.addEventListener('toggle',scheduleGuidePosition,true);
  scheduleGuidePosition();
}
let printDetails=[];
window.addEventListener('beforeprint',()=>{printDetails=[...document.querySelectorAll('details')].map(element=>({element,open:element.open}));printDetails.forEach(({element})=>{element.open=true;});});
window.addEventListener('afterprint',()=>{printDetails.forEach(({element,open})=>{element.open=open;});printDetails=[];});
document.addEventListener('keydown',event=>{
  if (event.key==='/'&&!document.querySelector('dialog[open]')&&!event.ctrlKey&&!event.metaKey&&!event.altKey&&!document.activeElement.isContentEditable&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
    const search=document.querySelector('#nav-search')??document.querySelector('#search-query');
    if(search){event.preventDefault();if(navigation)navigation.open=true;search.focus();}
  }
});
const resourceForm = document.querySelector('.resource-filters');
if (resourceForm) {
  const query = document.querySelector('#resource-query');
  const category = document.querySelector('#resource-category');
  const verification = document.querySelector('#resource-verification');
  const records = [...document.querySelectorAll('.resource-record')];
  const rows = [...document.querySelectorAll('[data-resource-row]')];
  const params = new URLSearchParams(location.search);
  if ([...category.options].some(o=>o.value===params.get('category'))) category.value=params.get('category');
  function filter() {
    const words=query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let count=0;
    for (const record of records) {
      const visible=(!category.value||record.dataset.category===category.value)&&(!verification.value||record.dataset.verification===verification.value)&&words.every(word=>record.textContent.toLowerCase().includes(word));
      record.hidden=!visible;
      const row=rows.find(row=>row.querySelector('a').getAttribute('href')===`#${record.id}`);
      if(row) row.hidden=!visible;
      if(visible) count++;
    }
    document.querySelector('#resource-count').textContent=`${count} of ${records.length} reviewed resources`;
  }
  resourceForm.addEventListener('submit',event=>event.preventDefault());
  resourceForm.addEventListener('input',filter);
  resourceForm.addEventListener('reset',()=>setTimeout(filter,0));
  filter();
  function revealResource() {
    const target=document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target?.classList.contains('resource-record')) {query.value='';category.value='';verification.value='';filter(); target.querySelector('details').open=true;target.scrollIntoView();}
  }
  window.addEventListener('hashchange',revealResource);
  revealResource();
}
const searchForm = document.querySelector('#search-form');
if(searchForm) {
  const input=document.querySelector('#search-query');
  const results=document.querySelector('#search-results');
  const status=document.querySelector('#search-status');
  const gameFilter=document.querySelector('#search-game');
  const more=document.createElement('button');
  more.id='search-more';more.type='button';more.textContent='Show more results';more.hidden=true;
  more.setAttribute('aria-controls','search-results');results.after(more);
  let indexPromise;
  let generation=0;
  let matches=[],shown=0,query='';
  function showBatch(){
    const end=Math.min(shown+50,matches.length);
    const fragment=document.createDocumentFragment();
    for(const entry of matches.slice(shown,end)){
      const item=document.createElement('li'),link=document.createElement('a'),context=document.createElement('div'),excerpt=document.createElement('p');
      link.href=entry.url;link.textContent=entry.title;context.className='search-context';context.textContent=entry.context;
      excerpt.textContent=(entry.summary??entry.text).replace(/https?:\/\/\S+/g,'').slice(0,230);
      item.append(link,context,excerpt);fragment.append(item);
    }
    results.append(fragment);shown=end;more.hidden=shown>=matches.length;
    status.textContent=`${matches.length} result${matches.length===1?'':'s'} for "${query}"${matches.length>50?` (showing ${shown})`:''}`;
  }
  async function runSearch() {
    const current=++generation;
    const q=input.value.trim();
    const game=gameFilter?.value??'';
    const words=q.toLowerCase().replace(/[\[\]]/g,'').split(/\s+/).filter(Boolean);
    const url=new URL(location.href),params=new URLSearchParams();
    if(q)params.set('q',q);if(game)params.set('game',game);
    url.search=params.toString();history.replaceState(null,'',url);
    results.replaceChildren();more.hidden=true;matches=[];shown=0;query=q;
    if(!words.length) {status.textContent='Enter a section number, name, file or technical term.';return;}
    status.textContent='Searching...';
    try {
      indexPromise ??= fetch(`${base}search-index.json`,{cache:'no-store'}).then(response=>{if(!response.ok)throw Error('index');return response.json();});
      const index=await indexPromise;
      if(current!==generation)return;
      matches=index.filter(entry=>!game||entry.gameId===game).map(entry=>{
        const title=entry.title.toLowerCase(),context=entry.context.toLowerCase(),keywords=(entry.keywords??'').toLowerCase(),text=entry.text.toLowerCase();
        const haystack=`${title} ${context} ${keywords} ${text}`;
        if(!words.every(word=>haystack.includes(word)))return null;
        return {...entry,score:words.reduce((score,word)=>score+(title.includes(word)?12:0)+(context.includes(word)?4:0)+(keywords.includes(word)?2:0)+(text.includes(word)?1:0),0)};
      }).filter(Boolean).sort((a,b)=>b.score-a.score||a.title.localeCompare(b.title)||a.url.localeCompare(b.url));
      showBatch();
    } catch {if(current!==generation)return;indexPromise=undefined;status.textContent='Search index could not be loaded. Retry, or use the master index.';}
  }
  let debounce;
  function restoreQuery(){
    const params=new URLSearchParams(location.search);input.value=params.get('q')??'';
    if(gameFilter)gameFilter.value=[...gameFilter.options].some(option=>option.value===params.get('game'))?params.get('game'):'';
    clearTimeout(debounce);runSearch();
  }
  searchForm.addEventListener('submit',event=>{event.preventDefault();clearTimeout(debounce);runSearch();});
  input.addEventListener('input',()=>{clearTimeout(debounce);debounce=setTimeout(runSearch,160);});
  gameFilter?.addEventListener('change',()=>{clearTimeout(debounce);runSearch();});
  more.addEventListener('click',showBatch);
  window.addEventListener('popstate',restoreQuery);
  restoreQuery();
}
