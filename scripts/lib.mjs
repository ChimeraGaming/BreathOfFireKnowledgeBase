import fs from 'node:fs/promises';
import path from 'node:path';
import MarkdownIt from 'markdown-it';
import {sectionId} from './sections.mjs';

export const root = path.resolve(import.meta.dirname, '..');
export const gameRoot = path.join(root,'games','bof3');
export function gameDirectory(gameId='bof3') {
  if(!/^bof[1-6]$/.test(gameId))throw new Error('Unknown game namespace.');
  return path.join(root,'games',gameId);
}
export const readJSON = async file => JSON.parse((await fs.readFile(path.join(root, file), 'utf8')).replace(/^\uFEFF/, ''));
export const readGameJSON = (file,gameId='bof3') => readJSON(`${path.relative(root,gameDirectory(gameId))}/${file}`);
export const escapeHTML = value => String(value ?? 'Unknown').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
export const slug = text => sectionId(text) ?? text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const route = file => file.replace(/\.md$/, '.html').replaceAll('\\', '/');
export function basePath(value) {
  if ((value !== '/' && !/^\/[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*\/$/.test(value))) throw new Error('BASE_PATH must be an absolute directory URL with a trailing slash.');
  return value;
}
export async function walk(directory, extension) {
  const entries = await fs.readdir(directory, {withFileTypes:true});
  const nested = await Promise.all(entries.map(entry => entry.isDirectory() ? walk(path.join(directory, entry.name), extension) : entry.name.endsWith(extension) ? [path.join(directory, entry.name)] : []));
  return nested.flat().sort();
}
export async function resources(gameId='bof3') {
  const files = await walk(path.join(gameDirectory(gameId), 'data/resources'), '.json');
  return (await Promise.all(files.map(file => fs.readFile(file, 'utf8').then(text => JSON.parse(text.replace(/^\uFEFF/, '')))))).flat().sort((a,b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name));
}
export async function findings(gameId='bof3') {
  const files = (await walk(path.join(gameDirectory(gameId), 'data/research'), '.json')).filter(file=>path.basename(file).endsWith('-findings.json'));
  return (await Promise.all(files.map(file=>fs.readFile(file,'utf8').then(text=>JSON.parse(text.replace(/^\uFEFF/,'')))))).flat();
}
export async function allResources() {
  const games=await readJSON('data/games.json');
  return (await Promise.all(games.filter(game=>game.guide).map(game=>resources(game.id)))).flat();
}
export function markdown(base, repository, sourceRoot='games/bof3/docs') {
  const md = new MarkdownIt({html:true, linkify:false, typographer:false});
  for(const rule of ['fence','code_block']){
    const render=md.renderer.rules[rule];
    md.renderer.rules[rule]=(tokens,index,options,env,self)=>{
      env.codeExample=(env.codeExample??0)+1;
      return render(tokens,index,options,env,self).replace('<pre>',`<pre tabindex="0" role="region" aria-label="Code example ${env.codeExample}">`);
    };
  }
  md.renderer.rules.table_open = () => '<div class="table-scroll" tabindex="0" role="region" aria-label="Reference table"><table>\n';
  md.renderer.rules.table_close = () => '</table></div>\n';
  const defaultLink = md.renderer.rules.link_open ?? ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options));
  md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
    const token = tokens[idx];
    const href = token.attrGet('href');
    if (href && !/^(?:[a-z]+:|\/|#)/i.test(href)) {
      const [file, hash] = href.split('#');
      const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(env.file ?? 'index.md'), file));
      if (resolved.startsWith('../')) token.attrSet('href',`${repository}/blob/main/${path.posix.normalize(path.posix.join(sourceRoot,resolved))}${hash?'#'+hash:''}`);
      else if (file.endsWith('.md')) token.attrSet('href',`${base}${route(resolved)}${hash?'#'+hash:''}`);
    }
    return defaultLink(tokens, idx, options, env, self);
  };
  md.core.ruler.push('heading_ids', state => {
    const ids = new Set();
    for (let i=0;i<state.tokens.length;i++) {
      if (state.tokens[i].type !== 'heading_open') continue;
      const content = state.tokens[i+1].content;
      let id = slug(content), n = 2;
      const initial = id;
      while(ids.has(id)) id = `${initial}-${n++}`;
      ids.add(id);
      state.tokens[i].attrSet('id', id);
    }
  });
  return md;
}
export function searchIndex(pages, resourceRecords, chapters, base) {
  const entries = [];
  const parser=new MarkdownIt({html:true});
  const plain=source=>parser.parse(source.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,''),{}).flatMap(token=>{
    if(token.type==='inline')return [(token.children??[]).filter(child=>['text','code_inline'].includes(child.type)).map(child=>child.content).join('')];
    if(['fence','code_block'].includes(token.type))return [token.content];
    if(token.type==='html_block')return [token.content.replace(/<!--[^]*?-->/g,'').replace(/<[^>]+>/g,' ')];
    return [];
  }).join('\n').replace(/\n{3,}/g,'\n\n').trim();
  for (const page of pages) {
    const parts = page.source.split(/(?=^#{1,3} )/m).filter(Boolean);
    const used = new Map();
    for (const part of parts) {
      const heading = part.match(/^#{1,3} (.+)/)?.[1];
      if (!heading) continue;
      const original = slug(heading), count = (used.get(original) ?? 0)+1;
      used.set(original,count);
      const anchor = original+(count>1?`-${count}`:'');
      entries.push({title:heading, context:page.title, url:`${base}${route(page.file)}#${anchor}`, text:plain(part)});
    }
  }
  for (const resource of resourceRecords) entries.push({title:resource.name,context:`Resource / ${resource.category}`,url:`${base}resources/index.html#resource-${resource.id}`,text:JSON.stringify(resource),summary:resource.description});
  for (const chapter of chapters.filter(c=>c.status==='reserved')) entries.push({title:`[${chapter.id}] ${chapter.title}`,context:'Reserved chapter',url:`${base}master-index.html#${chapter.id}`,text:'Research scope reserved. No chapter published yet.'});
  return entries;
}
