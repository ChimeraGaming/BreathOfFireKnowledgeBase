import {escapeHTML as e} from './lib.mjs';

const decode=text=>text.replace(/&(amp|lt|gt|quot|#39);/g,(all,name)=>({amp:'&',lt:'<',gt:'>',quot:'"','#39':"'"})[name]);
const plain=html=>decode(html.replace(/<[^>]+>/g,'')).replace(/\s+/g,' ').trim();

// Use the page's own opening sentence so descriptions say nothing the page does not.
export function pageDescription(title,html,gameName,limit=155) {
  const lead=`${title.replace(/^\[\d+\] /,"")} - ${gameName}`;
  const opening=[...html.matchAll(/<p>([\s\S]*?)<\/p>/g)].map(match=>plain(match[1])).find(text=>text.length>=40&&!/\bSource\.$/.test(text));
  const full=opening?`${lead}. ${opening}`:`${lead}.`;
  return full.length<=limit?full:full.slice(0,limit-2).replace(/\s+\S*$/,'').replace(/[,;:.]$/,'')+'...';
}

export function headMetadata({title,description,url,siteName,base,version}) {
  return `<meta name="description" content="${e(description)}"><meta property="og:type" content="website"><meta property="og:site_name" content="${e(siteName)}"><meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(description)}"><meta property="og:url" content="${e(url)}"><meta name="twitter:card" content="summary"><link rel="icon" href="${base}assets/icon.svg?v=${version}" type="image/svg+xml">`;
}
