import {escapeHTML as e,slug} from './lib.mjs';
import {imageSource} from './artwork.mjs';

const kinds={'box-front':'cover',promotional:'promotional artwork','title-screen':'title screen',screenshot:'screenshot'};
function renderCards(games,cards,artwork,base,other=false){
  if(cards.length!==games.length||new Set(cards.map(card=>card.gameId)).size!==games.length)throw Error('Game cards must cover every game once.');
  const label=record=>`${record.region==='japanese'?'Japanese':record.region==='north-american'?'North American':'European'} ${kinds[record.kind]} / ${record.platform} / ${record.year}`;
  const entries=games.map(game=>{
    const card=cards.find(card=>card.gameId===game.id),art=artwork.find(record=>record.gameId===game.id&&record.region==='japanese');
    if(!card||!art)throw Error(`Missing card or artwork reference for ${game.id}.`);
    const src=imageSource(art,base);
    const picture=src?`<img src="${e(src)}" alt="${e(game.name+' - '+label(art))}" title="${e(game.name+' - '+label(art))}" width="${art.width}" height="${art.height}" data-artwork-region="japanese" loading="lazy" decoding="async" referrerpolicy="no-referrer">`:`<span class="art-placeholder">Artwork reference<br><span>Open the artwork source below</span></span>`;
    const href=other?`${base}other-games.html#${slug(game.name)}`:`${base}${game.guide}`;
    return `<li${other?` id="official-${e(game.id)}"`:''} data-game-card="${game.id}"><a class="game-card" href="${e(href)}"><span class="art-frame" data-art-frame>${picture}</span><span class="game-card-title">${e(game.name)}</span><span class="game-card-meta">${e(card.year)} / ${e(card.platforms.join(' / '))}</span><p>${e(card.description??game.description)}</p></a><small class="art-caption" data-art-caption>${e(label(art))}</small><a class="art-source" data-art-source href="${e(art.sourcePage)}">Artwork source</a></li>`;
  }).join('');
  return entries;
}
export function otherGameCards(games,cards,artwork,base){
  return `<ul id="other-game-index" class="game-grid">${renderCards(games,cards,artwork,base,true)}</ul>`;
}
export function gameCards(games,cards,artwork,base){
  const entries=renderCards(games,cards,artwork,base);
  return `<div class="game-selection-heading"><h2 id="games">Browse the games</h2><div class="artwork-control"><label for="artwork-region">Artwork</label><select id="artwork-region" disabled><option value="japanese">Japanese</option><option value="north-american">North American</option><option value="european">European</option></select></div></div><p id="artwork-status" class="key" role="status"><span data-art-status>Japanese artwork by default.</span> <a href="${base}artwork.html">Sources and credits</a>.</p><ul id="game-index" class="game-grid">${entries}</ul><script type="application/json" id="artwork-data">${JSON.stringify(artwork).replaceAll('<','\\u003c')}</script>`;
}

export function resourceNavigation(groups,base){
  return `<section aria-labelledby="research-resources"><h2 id="research-resources">Research &amp; Resources</h2><nav class="resource-navigation" aria-label="Research and resources"><a href="#map-editors">Map Editors</a>${groups.map(group=>`<a href="${base}resources.html#${e(group.id)}">${e(group.title)}</a>`).join('')}</nav></section>`;
}

export function resourceOverview(groups,records,base,table){
  return '<h1>Research and Resources</h1><p>Browse references across the series. Each link opens the game guide with its full source record and limitations.</p>'+groups.map(group=>{
    const pattern=new RegExp(group.categories,'i'),selected=records.filter(record=>pattern.test(record.category));
    return `<section><h2 id="${e(group.id)}">${e(group.title)}</h2>${table(group.title,['Game','Resource','Credit','Scope'],selected.map(record=>[e(record.gameName),`<a href="${base}${record.gameId}/resources/index.html#resource-${e(record.id)}">${e(record.name)}</a>`,e(record.author),e(record.description)]))}</section>`;
  }).join('');
}
