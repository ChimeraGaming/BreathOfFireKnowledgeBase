import path from 'node:path';
import MarkdownIt from 'markdown-it';
import {escapeHTML as e, route} from './lib.mjs';
import {SECTION_ID_PATTERN,sectionId,localSectionNumber,sectionBase,chapterId} from './sections.mjs';

export const CHAPTER_GROUPS = [
  {id:'start', title:'Start here', first:0, last:399},
  {id:'technical', title:'Technical', first:400, last:1099},
  {id:'systems', title:'Game systems', first:1100, last:1899},
  {id:'saves', title:'Saves and scripts', first:1900, last:2099},
  {id:'tools', title:'Tools and guides', first:2100, last:2499},
  {id:'reference', title:'Research and reference', first:2500, last:3099},
];

export function groupChapters(chapters) {
  return CHAPTER_GROUPS.map(group=>({...group,chapters:chapters.filter(chapter=>chapter.group?chapter.group===group.id:localSectionNumber(chapter.id)>=group.first&&localSectionNumber(chapter.id)<=group.last)})).filter(group=>group.chapters.length);
}

const chapterSpans = (chapter, navigation=false) => `<span class="${navigation?'nav-number ':''}section-id">[${e(chapter.id)}]</span><span class="${navigation?'nav-title ':''}chapter-title">${e(chapter.title)}</span>`;
const available = chapter => chapter.status==='published' && chapter.path;
const guideSectionBase=(pages,chapters=[])=>sectionBase(chapters.find(chapter=>SECTION_ID_PATTERN.test(chapter.id))?.id??pages.map(page=>sectionId(page.title)).find(Boolean)??0);
const pageChapterId=(page,prefix)=>page.file==='licensing.md'?String(prefix+2900):chapterId(sectionId(page.title))||String(prefix+2900);

export function currentChapterId(chapters,page) {
  const exact=chapters.find(chapter=>available(chapter)&&chapter.path===page.file);
  if(exact)return exact.id;
  const parent=page.file==='licensing.md'?String(guideSectionBase([],chapters)+2900):chapterId(sectionId(page.title));
  return chapters.some(chapter=>available(chapter)&&chapter.id===parent)?parent:'';
}

export function chapterIndexHTML({chapters, gameName, base}) {
  return `<p class="guide-identity">${e(gameName)} contents</p><p class="guide-options"><a href="${base}guide.html#contents">Read the complete guide</a><a href="${base}guide.txt">Plain-text guide</a></p>${groupChapters(chapters).map(group=>`<section class="index-group" aria-labelledby="index-group-${group.id}"><h2 class="index-group-title" id="index-group-${group.id}">${group.title}</h2><ol class="master-index">${group.chapters.map(chapter=>`<li id="${e(chapter.id)}">${available(chapter)?`<a class="chapter-link" href="${base}${route(chapter.path)}#${chapter.id}">${chapterSpans(chapter)}</a>`:`<span class="chapter-link">${chapterSpans(chapter)}</span><span class="index-status">Not yet started</span>`}</li>`).join('')}</ol></section>`).join('')}`;
}

export function sidebarChaptersHTML({chapters, base, currentFile='', currentChapterId='', complete=false}) {
  return `<nav aria-label="Chapters">${groupChapters(chapters.filter(available)).map(group=>`<section class="chapter-group" aria-labelledby="nav-group-${group.id}"><h2 class="chapter-group-title" id="nav-group-${group.id}">${group.title}</h2><ul>${group.chapters.map(chapter=>`<li><a${!complete&&(currentChapterId?chapter.id===currentChapterId:chapter.path===currentFile)?' aria-current="page"':''} href="${complete?'':base+route(chapter.path)}#${chapter.id}">${chapterSpans(chapter,true)}</a></li>`).join('')}</ul></section>`).join('')}</nav>`;
}

export function guidePages(pages) {
  const prefix=guideSectionBase(pages);
  return pages.filter(page=>!['master-index.md','search.md'].includes(page.file)).sort((a,b)=>{
    const number=page=>Number(sectionId(page.title)??(prefix+(page.file==='licensing.md'?2999:9999)));
    return number(a)-number(b)||a.file.localeCompare(b.file);
  });
}

const decodeHTML = value => value.replace(/&(?:amp|quot|apos|lt|gt|#39|#x[0-9a-f]+|#\d+);/gi, entity=>{
  const named={'&amp;':'&','&quot;':'"','&apos;':"'",'&lt;':'<','&gt;':'>','&#39;':"'"};
  if(named[entity.toLowerCase()])return named[entity.toLowerCase()];
  const code=entity.toLowerCase().startsWith('&#x')?parseInt(entity.slice(3,-1),16):parseInt(entity.slice(2,-1),10);
  return Number.isFinite(code)&&code<=0x10ffff?String.fromCodePoint(code):entity;
});
const tagPattern=/<\/?[a-z][a-z0-9-]*(?:"[^"]*"|'[^']*'|[^'">])*?>/gi;
function htmlIds(html) {
  return [...html.matchAll(tagPattern)].flatMap(tag=>[...tag[0].matchAll(/\sid\s*=\s*(["'])(.*?)\1/gi)].map(match=>decodeHTML(match[2])));
}
const headingParts = title => {
  const match=title.match(/^\[([1-6][0-9]{4})\]\s*(.*)$/);
  return match?{id:match[1],title:match[2]}:{id:null,title};
};
const pageKey = file => `page-${encodeURIComponent(file.replace(/\.md$/,''))}`;
const fragment = id => `#${encodeURIComponent(id)}`;

export function compileGuide({pages, chapters, base, origin, renderPage}) {
  const prefix=guideSectionBase(pages,chapters);
  const included=guidePages(pages).map(page=>({...page,html:renderPage(page)}));
  const master=pages.find(page=>page.file==='master-index.md');
  const context=master?{...master,source:master.source.replace(/^# .+\r?\n/,'').replace('<!-- chapters -->','')}:null;
  if(context)context.html=renderPage(context);
  const rendered=context?[...included,context]:included;
  const counts=new Map();
  for(const page of rendered){
    const ids=htmlIds(page.html);
    if(new Set(ids).size!==ids.length)throw new Error(`Complete guide: duplicate source HTML ID in ${page.file}`);
    page.ids=ids;
    for(const id of ids)counts.set(id,(counts.get(id)??0)+1);
  }
  const reserved=new Set(['contents','contents-title','guide-title','main','navigation','nav-search','theme-toggle']);
  for(const page of rendered){
    page.idMap=new Map(page.ids.map(id=>{
      if(SECTION_ID_PATTERN.test(id)&&counts.get(id)>1)throw new Error(`Complete guide: duplicate numbered section ${id}`);
      const qualify=counts.get(id)>1||reserved.has(id)||/^(?:toc-|nav-group-|contents-group-)/.test(id);
      return [id,qualify?`${pageKey(page.file)}--${id}`:id];
    }));
    const primary=page.html.match(/<h1\b[^>]*\bid\s*=\s*(["'])(.*?)\1/i)?.[2];
    page.anchor=primary?page.idMap.get(decodeHTML(primary)):pageKey(page.file);
    page.chapterId=pageChapterId(page,prefix);
  }
  const byFile=new Map(included.map(page=>[page.file,page]));
  const byRoute=new Map(included.map(page=>[`${base}${route(page.file)}`,page]));
  const masterHref=anchor=>anchor&&SECTION_ID_PATTERN.test(anchor)&&chapters.some(chapter=>chapter.id===anchor)?fragment(included.some(page=>page.idMap.has(anchor))?anchor:`toc-${anchor}`):'#contents';
  const hrefFor=(file,anchor='')=>{
    if(file==='master-index.md')return masterHref(anchor);
    const page=byFile.get(file);
    if(!page)return `${base}${route(file)}${anchor?fragment(anchor):''}`;
    return fragment(anchor?(page.idMap.get(anchor)??anchor):page.anchor);
  };
  function rewriteHref(href,page){
    let url;
    try{url=new URL(decodeHTML(href),`${origin}${base}${route(page.file)}`);}catch{return href;}
    if(url.origin!==new URL(origin).origin||url.search)return href;
    if(url.pathname===`${base}master-index.html`||url.pathname===`${base}master-index.md`){
      try{return masterHref(decodeURIComponent(url.hash.slice(1)));}catch{return '#contents';}
    }
    const target=byRoute.get(url.pathname.replace(/\.md$/,'.html'));
    if(!target)return href;
    let id;
    try{id=decodeURIComponent(url.hash.slice(1));}catch{return href;}
    if(id&&!target.idMap.has(id))return href;
    return fragment(id?target.idMap.get(id):target.anchor);
  }
  for(const page of rendered){
    page.html=page.html.replace(tagPattern,tag=>tag.replace(/(\s)(id|href|for|aria-labelledby|aria-describedby|aria-controls|headers|list)\s*=\s*(["'])(.*?)\3/gi,(all,space,attribute,quote,value)=>{
      let next=value;
      if(attribute.toLowerCase()==='id')next=e(page.idMap.get(decodeHTML(value))??decodeHTML(value));
      else if(attribute.toLowerCase()==='href')next=e(decodeHTML(rewriteHref(value,page)));
      else next=e(decodeHTML(value).split(/\s+/).map(id=>page.idMap.get(id)??id).join(' '));
      return `${space}${attribute}=${quote}${next}${quote}`;
    })).replace(/<(\/?)h([1-6])(?=[\s>])/gi,(all,close,level)=>`<${close}h${Math.min(6,Number(level)+1)}`);
    if(!page.ids.length)page.html=`<span id="${e(page.anchor)}"></span>${page.html}`;
  }
  const tocItem=page=>{
    const title=headingParts(page.title);
    return `<li id="toc-${e(page.anchor)}"><a class="chapter-link" href="${fragment(page.anchor)}">${title.id?`<span class="section-id">[${title.id}]</span>`:''}<span class="chapter-title">${e(title.title)}</span></a></li>`;
  };
  const contents=`<nav id="contents" class="guide-contents" aria-labelledby="contents-title"><h2 id="contents-title">Contents</h2>${groupChapters(chapters).map(group=>`<section class="contents-group" aria-labelledby="contents-group-${group.id}"><h3 id="contents-group-${group.id}">${group.title}</h3><ol class="guide-toc">${group.chapters.map(chapter=>{
    const chapterPages=included.filter(page=>page.chapterId===chapter.id),main=byFile.get(chapter.path);
    if(!chapterPages.length)return `<li id="toc-${chapter.id}"><span class="chapter-link">${chapterSpans(chapter)}</span><span class="index-status">Not yet started</span></li>`;
    const subpages=chapterPages.filter(page=>page!==main),primary=main??chapterPages[0];
    return `<li id="toc-${chapter.id}"><a class="chapter-link" href="${fragment(primary.anchor)}">${chapterSpans(chapter)}</a> <a class="chapter-page-link" href="${base}${route(primary.file)}#${e(headingParts(primary.title).id??'')}">Chapter page</a>${subpages.length?`<ol class="guide-subsections">${subpages.map(tocItem).join('')}</ol>`:''}</li>`;
  }).join('')}</ol></section>`).join('')}</nav>`;
  const sections=chapters.map(chapter=>{
    const chapterPages=included.filter(page=>page.chapterId===chapter.id);
    if(!chapterPages.length)return '';
    return `<section class="guide-section guide-chapter" data-chapter="${chapter.id}" aria-label="${e(`[${chapter.id}] ${chapter.title}`)}">${chapterPages.map(page=>`<article class="guide-page${page.file===chapter.path?' guide-main-page':' guide-subpage'}" data-source="${e(page.file)}">${page.html}</article>`).join('')}<nav class="guide-section-links" aria-label="${e(chapter.title)} navigation"><a href="#contents">Back to contents</a>${chapter.path?`<a href="${base}${route(chapter.path)}#${chapter.id}">Open chapter page</a>`:''}</nav></section>`;
  }).join('');
  return {contents,sections,context:context?.html??'',pages:included,hrefFor};
}

function wrapText(text,{width=88,prefix='',continuation='',atoms=[]}={}) {
  const restore=value=>value.replace(/\u0000(\d+)\u0000/g,(all,index)=>atoms[Number(index)]??all);
  return String(text).split('\n').flatMap(line=>{
    if(!line.trim())return [''];
    const result=[];let current=prefix;
    for(const word of line.match(/\S+/g)??[]){
      const space=current&&!/\s$/.test(current)?' ':'';
      if(current.trim()&&restore(current+space+word).length>width){result.push(current.trimEnd());current=continuation+word;}
      else current+=space+word;
    }
    if(current)result.push(current.trimEnd());
    return result;
  }).map(restore).join('\n');
}

export function plainRecord(record) {
  const labels={source:'Source',limitations:'Limits',verifiedOn:'Verified (UTC)',method:'Verification method',lastUpdate:'Last meaningful update',sourceCode:'Source code',originalUrl:'Original URL',canonicalUrl:'Canonical URL'};
  const label=key=>labels[key]??key.replace(/([A-Z])/g,' $1').replace(/^./,letter=>letter.toUpperCase());
  const valueText=(value,indent='')=>{
    if(value===null)return 'Unknown';
    if(Array.isArray(value))return value.length?value.map(item=>valueText(item,indent)).join('; '):'None recorded';
    if(typeof value==='object')return '\n'+Object.entries(value).map(([key,item])=>`${indent}  ${label(key)}: ${valueText(item,indent+'  ')}`).join('\n');
    return String(value);
  };
  const heading=record.subject?`[${record.id}] ${record.subject}`:record.name?`${record.name}${record.id?` [${record.id}]`:''}`:'';
  const omitted=new Set(heading?['id',record.subject?'subject':'name']:[]);
  return [wrapText(heading),...Object.entries(record).filter(([key])=>!omitted.has(key)).map(([key,value])=>wrapText(`${label(key)}: ${valueText(value)}`,{continuation:'  '}))].filter(Boolean).join('\n');
}

export function renderPlainGuide({game,site,pages,chapters,base,expandPage}) {
  const prefix=guideSectionBase(pages,chapters);
  const included=guidePages(pages),byFile=new Map(included.map(page=>[page.file,page]));
  const rule='='.repeat(72),parser=new MarkdownIt({html:true});
  function linkLabel(href,label,page){
    if(/^(?:https?:|mailto:|tel:)/i.test(href))return label===href?label:`${label} (${href})`;
    const [filename,hash]=href.split('#');
    const file=filename?path.posix.normalize(path.posix.join(path.posix.dirname(page.file),filename)):page.file;
    if(file==='master-index.md')return SECTION_ID_PATTERN.test(hash??'')?`${label}${label.includes(`[${hash}]`)?'':` [${hash}]`}`:/\bcontents\b/i.test(label)?label:`${label} (Contents)`;
    const target=byFile.get(file),id=SECTION_ID_PATTERN.test(hash??'')?hash:headingParts(target?.title??'').id;
    if(target)return id&&!label.includes(`[${id}]`)?`${label} [${id}]`:label;
    const url=file.startsWith('../')?`${site.repository}/blob/main/${path.posix.normalize(path.posix.join(game.directory,'docs',file))}`:`${site.origin}${base}${route(file)}`;
    return `${label} (${url}${hash?`#${hash}`:''})`;
  }
  function inline(tokens,page,atoms=null){
    let result='';
    for(let i=0;i<tokens.length;i++){
      const token=tokens[i];
      if(token.type==='link_open'){
        let end=i+1;
        while(end<tokens.length&&tokens[end].type!=='link_close')end++;
        result+=linkLabel(token.attrGet('href')??'',inline(tokens.slice(i+1,end),page,atoms),page);
        i=end;
      }else if(token.type==='code_inline'&&atoms){result+=`\u0000${atoms.length}\u0000`;atoms.push(token.content);}
      else if(['text','code_inline'].includes(token.type))result+=token.content;
      else if(['softbreak','hardbreak'].includes(token.type))result+='\n';
      else if(token.type==='image')result+=`${token.content} (${token.attrGet('src')??''})`;
      else if(token.type==='html_inline')result+=token.content.replace(/<br\s*\/?\s*>/gi,'\n').replace(/<[^>]+>/g,'');
    }
    return result;
  }
  function plainPage(page){
    const tokens=parser.parse(expandPage(page),{}),lines=[],lists=[];
    let prefix='';
    for(let i=0;i<tokens.length;i++){
      const token=tokens[i];
      if(token.type==='heading_open'){
        const title=inline(tokens[i+1].children??[],page);
        lines.push('',title,token.tag==='h1'?rule:'-'.repeat(Math.min(72,Math.max(8,title.length))));i+=2;
      }else if(token.type==='table_open'){
        const rows=[];let row=[];
        for(i++;i<tokens.length&&tokens[i].type!=='table_close';i++){
          if(tokens[i].type==='tr_open')row=[];
          else if(tokens[i].type==='inline')row.push(inline(tokens[i].children??[],page));
          else if(tokens[i].type==='tr_close')rows.push(row);
        }
        const widths=Array.from({length:Math.max(0,...rows.map(row=>row.length))},(_,column)=>Math.max(1,...rows.map(row=>(row[column]??'').length)));
        if(widths.reduce((sum,width)=>sum+width,0)+Math.max(0,widths.length-1)*3<=100)lines.push('',...rows.flatMap((row,index)=>[row.map((cell,column)=>cell.padEnd(widths[column])).join(' | ').trimEnd(),...(index===0?[widths.map(width=>'-'.repeat(width)).join('-+-')]:[])]),'');
        else lines.push('',...rows.slice(1).flatMap(row=>[...row.map((cell,column)=>wrapText(`${rows[0]?.[column]??`Column ${column+1}`}: ${cell}`,{continuation:'  '})), '']));
      }else if(token.type==='inline'){
        const atoms=[];
        lines.push(wrapText(inline(token.children??[],page,atoms),{prefix,continuation:' '.repeat(prefix.length),atoms}));prefix='';
      }
      else if(token.type==='fence'||token.type==='code_block')lines.push('',token.content.replace(/\n$/,''),'');
      else if(token.type==='bullet_list_open')lists.push({ordered:false,count:1});
      else if(token.type==='ordered_list_open')lists.push({ordered:true,count:Number(token.attrGet('start')??1)});
      else if(token.type==='list_item_open'){
        const list=lists.at(-1);prefix='  '.repeat(Math.max(0,lists.length-1))+(list?.ordered?`${list.count++}. `:'- ');
      }else if(token.type==='bullet_list_close'||token.type==='ordered_list_close'){lists.pop();lines.push('');}
      else if(token.type==='paragraph_close')lines.push('');
      else if(token.type==='hr')lines.push('',rule,'');
      else if(token.type==='html_block'){
        const text=decodeHTML(token.content.replace(/<!--[^]*?-->/g,'').replace(/<[^>]+>/g,'')).trim();
        if(text)lines.push(wrapText(text));
      }
    }
    return lines.join('\n').replace(/^\n+|\n+$/g,'');
  }
  const contents=groupChapters(chapters).map(group=>`${group.title.toUpperCase()}\n${group.chapters.map(chapter=>{
    const children=included.filter(page=>page.file!==chapter.path&&pageChapterId(page,prefix)===chapter.id);
    return `[${chapter.id}] ${chapter.title}${available(chapter)?'':' - Not yet started'}${children.length?'\n'+children.map(page=>`  ${page.title}`).join('\n'):''}`;
  }).join('\n')}`).join('\n\n');
  const master=pages.find(page=>page.file==='master-index.md');
  const context=master?plainPage({...master,source:master.source.replace(/^# .+\r?\n/,'').replace('<!-- chapters -->','')}):'';
  return `${rule}\n${game.name.toUpperCase()}\nKNOWLEDGE BASE - COMPLETE GUIDE\nVersion ${site.version} | Updated ${site.updated} UTC\n${site.maintainer}\n${rule}\n\nCONTENTS\n--------\n${contents}\n\nFind a section with your reader's Find command and its number, such as [${prefix+200}].\n\n${context?context+'\n\n':''}${rule}\n\n${included.map(plainPage).join('\n\n'+rule+'\n\n')}\n`;
}
