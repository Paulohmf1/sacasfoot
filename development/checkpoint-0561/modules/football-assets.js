/* Official squad/profile data, only exact stable ESPN identity, no fabricated secondary positions. */
const FOOT057=__FOOT057__;
const oldValidPhoto057=validRemote54;validRemote54=function(u){if(oldValidPhoto057(u))return true;try{let x=new URL(u);return x.protocol==='https:'&&!x.username&&!x.password&&x.hostname==='www.palmeiras.com.br'&&x.pathname.startsWith('/wp-content/uploads/')&&/\.png$/i.test(x.pathname)}catch{return false}};
const oldFootballPhoto057=footballPhoto54;footballPhoto54=function(p){let r=FOOT057[String(p?.espn14??'')];if(r?.photo&&validRemote54(r.photo)&&norm(r.name)===norm(p.name))return r.photo;return oldFootballPhoto057(p)};
const oldPosition057=positionList056;positionList056=function(p){let r=FOOT057[String(p?.espn14??'')];if(r&&p&&!p.custom8&&!p.positions056?.length&&!p.positions?.length&&norm(r.name)===norm(p.name))return r.positions.slice();return oldPosition057(p)};
playerPositions541=positionList056;
