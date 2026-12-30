const script = document.querySelector('script[data-base]');
const base = script.dataset.base;
function revealAnchorDetails(){
  let target;try{target=document.getElementById(decodeURIComponent(location.hash.slice(1)));}catch{return;}
  if(target?.tagName==='DETAILS')target.open=true;
  const parent=target?.closest('details');if(parent)parent.open=true;
}
window.addEventListener('hashchange',revealAnchorDetails);
revealAnchorDetails();
const themeButton = document.querySelector('#theme-toggle');
function themeLabel() {
  const label = document.documentElement.dataset.theme === 'dark' ? 'Light theme' : 'Dark theme';
  themeButton.textContent = label;
  themeButton.setAttribute('aria-label',`Switch to ${label.toLowerCase()}`);
}
themeLabel();
themeButton.addEventListener('click',()=>{
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('bof3-theme',theme); } catch { /* Theme works without storage. */ }
  themeLabel();
});
const navigation = document.querySelector('#navigation');
if (navigation && matchMedia('(max-width: 760px)').matches) navigation.open = false;
let printDetails=[];
window.addEventListener('beforeprint',()=>{printDetails=[...document.querySelectorAll('details')].map(element=>({element,open:element.open}));printDetails.forEach(({element})=>{element.open=true;});});
window.addEventListener('afterprint',()=>{printDetails.forEach(({element,open})=>{element.open=open;});printDetails=[];});
document.addEventListener('keydown',event=>{
  if (event.key==='/'&&!event.ctrlKey&&!event.metaKey&&!event.altKey&&!document.activeElement.isContentEditable&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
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
      indexPromise ??= fetch(`${base}search-index.json`).then(response=>{if(!response.ok)throw Error('index');return response.json();});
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
