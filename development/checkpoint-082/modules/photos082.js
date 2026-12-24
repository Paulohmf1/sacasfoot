/* 0.82 — fotos da Wikimedia Commons (licenças livres) para atletas sem foto; busca feita pelo PC do Paulo, com conferência de nome e clube */
(function(){const W=WIKI082;
 const url=f=>{let base='https://commons.wikimedia.org/wiki/Special:FilePath/';if(f.startsWith('pt:')){base='https://pt.wikipedia.org/wiki/Special:FilePath/';f=f.slice(3)}return base+encodeURIComponent(f)+'?width=330'};
 for(const k in W){if(!PHOTO075.photo[k])PHOTO075.photo[k]=url(W[k]);BAD075.delete(k)}
try{ASSET_SOURCES["fotos:Wikimedia Commons — fotos de atletas (licenças livres; autor e licença na página de cada arquivo)"]="https://commons.wikimedia.org/";ASSET_SOURCES["fotos:TheSportsDB — recortes de atletas"]="https://www.thesportsdb.com/"}catch(e){}
})();
