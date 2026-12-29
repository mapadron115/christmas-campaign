'use strict';
const $ = x => document.getElementById(x);
const shapes = {
  qr:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM21 14v3m-7 4h3m4 0h-.2M6 6h1v1H6zM6 17h1v1H6zM17 6h1v1h-1z',
  key:'M14 14a6 6 0 1 0-4-4L2 18v4h4v-3h3v-3h3z M17 6l1 1',
  mail:'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2ZM2 6l10 7L22 6',
  arrow:'M3 12h17m-6-6 6 6-6 6',out:'M6 18 19 5H7m12 0v12',
  group:'M2 21v-2c0-6 14-6 14 0v2M18 14q5 1 4 7M13 7a4 4 0 1 0-8 0 4 4 0 1 0 8 0ZM16 3q6 4 0 8',
  book:'M12 6C8 3 6 3 2 4v15q5-2 10 1 5-3 10-1V4q-5-2-10 2Zm0 0v14',
  clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2',
  level:'M12 2 2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5',
  screen:'M2 3h20v14H2zM8 21h8m-4-4v4',
  search:'M17 10a7 7 0 1 0-14 0 7 7 0 1 0 14 0Zm-2 5 6 6',
  copy:'M9 9h12v12H9zM15 6V3H3v12h3',down:'M5 9l7 7 7-7',
  download:'M12 2v14m-6-6 6 6 6-6M3 16v5h18v-5',
  star:'M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3zM4 5h2m-1-1v2M18 19h2m-1-1v2',
  compass:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM17 7l-3 7-7 3 3-7zM10 10l4 4',
  map:'M2 5 9 2l6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6-14v17',
  sound:'M3 10v4m4-9v14m5-17v20m5-16v12m4-9v6',
  doc:'M5 2h9l5 5v15H5zM14 2v6h5M9 13h6m-6 4h6',
  box:'M3 9v12h18V9m-20 0h22V5H1zM12 5v16M7 5c-3-6 4-5 5 0 1-5 8-6 5 0'
};
function icon(n){return `<svg class="i" aria-hidden="true" viewBox="0 0 24 24"><path d="${shapes[n]}"/></svg>`}
document.querySelectorAll('[data-icon]').forEach(x=>x.outerHTML=icon(x.dataset.icon));
const external='target="_blank" rel="noopener"';
const gm='The-Forty-Eighth-Hour-GM-Screen.html?edition=18';
const castBook='pdf/Cast-at-the-table.pdf';
const night='characters/Night-Shift-Builder.html?edition=18';
const pdf='pdf/The-Forty-Eighth-Hour-';
const archive='https://github.com/mapadron115/christmas-campaign/releases/latest/download/The-Forty-Eighth-Hour.zip';
const hints=[
 ['Frost compass','At the council, let one person track the hours.','compass'],
 ['Spirit sheet','One per player. Keep your gift and wish here.','star'],
 ['Your letter','Ask your GM which of the six letters belongs to you.','Letter'],
 ['Calls for help','Answer the calls at the council.','Call'],
 ['The frozen pond','Open when the bell rings.'],
 ['Passenger list','Open at the platform. Use one shared board for the train.'],
 ['The drawers','Wait until the drawers come into view.'],
 ['Witness strips','Read the numbered pair your GM gives you.','Witness'],
 ['Dream watch','Share this sheet between the two crews.'],
 ['Private pictures','Dreamers only. Reveal one picture at a time.','Picture'],
 ['Night shift','Open on entering the hall.'],
 ['The workshop','Open at the final door.'],
 ['Incoming mail','Read one delivery at a time, when your GM gives the word.','Delivery']
];
const letters=hints.map(([name,hint,label],i)=>{
 const code='P'+String(i+1).padStart(2,'0'),files=window.mailFiles.filter(f=>f.startsWith(code));
 return {code,name,hint,label,files:files.map((f,j)=>({url:'player-handouts/'+encodeURIComponent(f),title:files.length>1?label+' '+(j+1):name,number:code+(files.length>1?'-'+(j+1):'')}))};
});
function copyBtn(f){return `<button class="tiny" data-copy="${f.url}" title="Copy link to ${f.title}" aria-label="Copy link to ${f.title}">${icon('copy')}<span class="copyLabel">Copy link</span></button>`}
function detail(item,share){
 const {code,name,files,hint}=item;
 return `<details data-index="${code}"><summary><span class="no">${code}</span><span class="name">${name}</span><span class="qty">${files.length===1?'1 sheet':files.length+' cards'}</span>${icon('down')}</summary>
 <div class="items"><p class="soft">${hint}</p>${files.map(f=>`<div class="send" data-num="${f.number}"><a ${external} href="${f.url}">${icon('mail')} ${f.title} ${icon('out')}</a><div class="copytools">${share?'<button class="tool" data-qr="'+f.url+'" data-title="'+f.number+'" aria-label="Show QR for '+f.number+'">'+icon('qr')+' QR</button>':''}${copyBtn(f)}</div></div>`).join('')}</div></details>`;
}
$('quick').innerHTML=letters.slice(0,2).map(l=>`<article><div class="letterIcon">${icon(l.label)}</div><div><div class="no">${l.code} &nbsp; / &nbsp; ${l.code==='P02'?'Personal':'Shared'}</div><h3><a href="${l.files[0].url}" ${external}>${l.name}</a></h3></div>${copyBtn(l.files[0])}</article>`).join('');
function mailList(share){
 const parent=$(share?'sharing':'letters'),input=$(share?'gmsearch':'lookup');
 parent.innerHTML=letters.map(l=>detail(l,share)).join('');
 const run=()=>{
  let term=input.value.trim().toLowerCase().replace(/^p?0?(\d{1,2})([-.]\d)?$/,'p$1$2').replace(/^p(\d)(?=[-.]|$)/,'p0$1').replace(/(\d)\.(\d)/,'$1-$2');
  let count=0;
  Array.from(parent.children).forEach((row,i)=>{
   const m=letters[i],match=term===''||[m.name,m.hint,m.code,...m.files.map(f=>f.title+' '+f.number),...window.mailFiles.filter(f=>f.startsWith(m.code))].join(' ').toLowerCase().includes(term);
   row.hidden=!match||(!share&&!term&&i<2);
   if(!row.hidden)count++;
   row.open=!!term&&match;
   row.querySelectorAll('[data-num]').forEach(el=>el.hidden=/^p\d\d-\d$/.test(term)&&el.dataset.num.toLowerCase()!==term);
  });
  $(share?'gmempty':'empty').hidden=count>0;
 };
 input.oninput=run;run();
}
mailList(false);
const playerUrl=target=>new URL(target,'https://mapadron115.github.io/christmas-campaign/').href;
function showQR(el){
 const k=el.dataset.qr,link=window.tableLinks?.[k];if(!link){toast('This card is unavailable. Use Copy link.');return}
 const [size,pattern]=link;
 $('scanTitle').textContent=el.dataset.title==='Table'?'Player entrance':'Handout '+el.dataset.title;
 $('scanHelp').textContent=k==='#handouts'?'Scan to open the player handouts.':'Scan to open this handout on your own device.';
 $('matrix').innerHTML='<svg role="img" aria-label="QR code for '+el.dataset.title+'" viewBox="0 0 '+size+' '+size+'" shape-rendering="crispEdges"><rect width="'+size+'" height="'+size+'" fill="white"/><path fill="#0a2523" d="'+pattern+'"/></svg>';
 $('scanCopy').dataset.copy=k;$('scanCopy').title='Copy link to '+el.dataset.title;$('scan').showModal();
}
let lastToast;
function toast(msg){clearTimeout(lastToast);$('toast').textContent=msg;lastToast=setTimeout(()=>$('toast').textContent='',2200)}
document.addEventListener('click',async e=>{
 const qr=e.target.closest('[data-qr]');if(qr){showQR(qr);return}
 const el=e.target.closest('button[data-copy]');if(!el)return;
 const url=playerUrl(el.dataset.copy);
 try{await navigator.clipboard.writeText(url);if(el===$('scanCopy')){el.textContent='Copied';setTimeout(()=>el.textContent='Copy link',1800)}else toast('Link copied · '+el.title.slice(13))}
 catch{$('copyText').value=url;$('copyBox').showModal();$('copyText').select()}
});
function link(href,text,more='',cl='tool',sym='out'){return `<a class="${cl}" href="${encodeURI(href)}" ${more||external}>${text} ${icon(sym)}</a>`}
function fileLink(url,t='Save'){return link(url,t,'download','tool','download')}
function title(label,name,desc,act=''){return `<div class="intro"><div><div class="label">${label}</div><h2>${name}</h2><p>${desc}</p></div>${act}</div>`}
function book(symbol,name,detail,links){return `<div class="book"><div class="desc">${icon(symbol)}<div><h3>${name}</h3><p>${detail}</p></div></div><div class="book-actions">${links}</div></div>`}
function books(){
 const gmbook=pdf+'GM-04.pdf', players=pdf+'Player-Kit-04.pdf',mapbook='Artist-Maps/GM Map Guide.pdf';
 return title('Before play','Session kit','Start with the GM screen for the adventure, the hour ledger and encounter controls.',link(archive,'Offline kit · ZIP','download','button','download'))+
 '<div class="books">'+
 book('book','The adventure <span>26 pages</span>','Read the promise on page 2. Keep pages 24–26 open for the finale.',link(gm+'#g2','Read in browser','','lead')+link(gmbook,'PDF')+fileLink(gmbook))+
 book('mail','Player kit <span>13 pages</span>','Print six copies of P02. This file includes later clues. Share single cards during play.',link('#share','Send a card','data-nav','lead','arrow')+link(players,'PDF')+fileLink(players))+
 book('map','GM map guide <span>2 pages</span>','Scene keys on the front, room connections on the back. Print double-sided.',link('#atlas','Map atlas','data-nav','lead','arrow')+link(mapbook,'PDF')+fileLink(mapbook))+
 book('group','Character sheets <span>18 builds</span>','Open the cast for live trackers, individual JSON files and one printable page per character.',link('#cast','View cast','data-nav','lead','arrow')+link(castBook,'Print book'))+
 book('sound','Soundboard','Play individual cues from a separate tab while the map stays on the projector.',link('soundboard.html','Open board','','lead'))+
 book('doc','Table setup','Printing, setup, handout timing and rules for the night shift.',link('START HERE.txt','Read notes')+link(gm+'#g24','Ledger'))+
 '</div><div class="note"><strong>Projecting with minis</strong> &nbsp; Use Win + P and choose Extend. In the projector, open GM controls and move the player window to the second display. Press C and match the ruler to five bases. Press Enter to send a scene. The GM ledger and player boards are separate, and each browser keeps its own changes.</div>';
}
function characters(){
 const groups=[...new Set(window.cast.map(s=>s.group))];
 return title('Behind the screen','Character sheets','All 18 builds use Ritual Archive rules. Pick a full sheet or the printed encounter role for each character. The four Penguins share one radio assist.',link(night,'Campaign builder','','button'))+
 '<div class="books">'+book('group','Cast at the table <span>18 pages</span>','Each page has stats, an opening turn, resource costs and the encounter rules. Quick page jumps straight to a character. Kirai’s PDF, local campaign builder preset and GM screen still show the previous technique; download his updated JSON and import it into the main Archive builder.',link(castBook,'Open PDF')+fileLink(castBook))+book('book','North &amp; Pitch <span>Level 20</span>','Original boss rules for the workshop. Use the GM ledger for current HP, CE and the bell count.',link(gm+'#g20','Boss sheets')+link(gm+'#g21','Domain')+link(gm+'#g25','Quick reference'))+'</div>'+
 '<div class="sub"><h3>Level 18 roster</h3><label class="search"><i></i>'+icon('search')+'<input id="crewFilter" aria-label="Search characters" type="search" placeholder="Search name, class, technique"></label></div>'+
 groups.map(group=>`<section class="roster-group"><div class="rubric">${group}</div><div class="roster">${window.cast.filter(x=>x.group===group).map(x=>`<article class="sheet"><div class="detail"><h3>${x.name}<span>${x.cls}</span></h3><p class="soft"><strong>${x.power}.</strong> ${x.role}</p></div><div class="book-actions">${x.id==='c48h04kirairenshi'?link('https://mapadron115.github.io/JJK-D-D-Library/builder.html','Open Archive builder','','lead'):link(night+'&sheet='+x.id,'Open sheet','','lead')}${x.id==='c48h04kirairenshi'?'':link(castBook+'#page='+(window.cast.indexOf(x)+1),'Quick page','','tool','doc')}${fileLink(x.link,'JSON')}</div></article>`).join('')}</div></section>`).join('')+
 '<p class="note" id="nobody" hidden>No characters match that search.</p><p class="note">The guest cast uses the human sorcerer option for builder stats. Their appearance stays as written. Edits stay in this browser. Export a backup before changing devices. To add a sheet to your <a href="https://mapadron115.github.io/JJK-D-D-Library/builder.html" target="_blank" rel="noopener">Ritual Archive builder</a>, download its JSON and choose <strong>Import backup</strong>.</p>';
}
function mapCard(s){
 return `<article class="map" data-map="${s.i}"><a class="preview" ${external} aria-label="Full view of ${s.title}"><img alt="${s.title}" loading="lazy"></a><h3><span class="no">${s.i}</span>${s.title}</h3><p>GM ${s.pg} · ${s.size|| (s.i==='10A'?'20 x 11':'Reference')}</p>${s.views.length>1?`<select aria-label="${s.title} view">${s.views.map((v,i)=>`<option value="${i}">${v[0]}</option>`).join('')}</select>`:''}<div class="actions"></div><details><summary>Setup ${icon('down')}</summary><p class="tip">${s.tip}</p></details></article>`;
}
function maps(){
 return title('12 scenes · 3 details · 32 views','Map atlas','Choose a state, then open the view you need. Each grid square covers five feet. Press D in the projector on 5, 9 or 0 for a room detail.',link('Artist-Maps/GM Map Guide.pdf','GM map guide','','button'))+
 `<div class="maps">${window.atlas.slice(0,12).map(mapCard).join('')}</div><div class="sub"><h3>Room details</h3>${link('Artist-Maps/Atlas.jpg','All scenes at a glance','','textlink')}</div><div class="maps">${window.atlas.slice(12).map(mapCard).join('')}</div>`+
 '<div class="note">The clock, carriage tray and roof plan have no movement grid. Use the separate room maps for miniatures. <a href="Artist-Maps/GM%20map%20key%20and%20credits.txt" target="_blank" rel="noopener">Map key and credits</a></div>';
}
function initializeMaps(){
 document.querySelectorAll('[data-map]').forEach((el,i)=>{
  const scene=window.atlas[i],select=el.querySelector('select');
  if(select&&scene.i==='05A')select.value='2';
  function change(){
   const [state,clean,grid,thumb]=scene.views[Number(select?.value||0)],preview=el.querySelector('.preview');
   preview.href=clean;preview.querySelector('img').src=thumb||clean;
   preview.querySelector('img').alt=scene.title+' · '+state;
   el.querySelector('.actions').innerHTML=link(clean,grid?'Clean':'Open','','maplink')+(grid?link(grid,'Gridded','','maplink'):'')+fileLink(clean,'Save');
  }
  change();if(select)select.onchange=change;
 });
}
function sharing(){
 return title('Single deliveries','Send a handout','Copy one link at a time. Each QR code opens just that card or sheet. Interactive boards keep their own state on each device.','<button class="button" data-qr="#handouts" data-title="Table">'+icon('qr')+' Player entrance QR</button>')+
 '<div class="sub"><h3>31 handouts</h3><label class="search">'+icon('search')+'<input type="search" id="gmsearch" placeholder="Find P03-2, pond, mail…" aria-label="Find a handout"></label></div><div id="sharing"></div><p id="gmempty" hidden>No matching handouts.</p>';
}
const pages={gm:books,cast:characters,atlas:maps,share:sharing};
let allowed=false,previous='home',cur='';
try{allowed=sessionStorage.getItem('forty8-gm')==='yes'}catch{}
function go(){
 const key=location.hash.slice(1)||'home',isGM=Object.hasOwn(pages,key);
 if(isGM&&!allowed){
  if(!$('gate').open){$('gate').returnValue='back';$('gate').showModal()}
  return;
 }
 if($('gate').open)$('gate').close('ignore');
 if(!isGM&&Object.hasOwn(pages,cur)){allowed=false;try{sessionStorage.removeItem('forty8-gm')}catch{}}
 $('player').hidden=isGM;$('master').hidden=!isGM;
 document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+key)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 const prevGM=Object.hasOwn(pages,cur);cur=key;
 if(isGM){
  $('panel').innerHTML=pages[key]();
  if(key==='atlas')initializeMaps();
  if(key==='share')mailList(true);
  if(key==='cast')$('crewFilter').oninput=function(){
   const value=this.value.trim().toLowerCase();
   let total=0;
   document.querySelectorAll('.roster-group').forEach(group=>{
    let n=0;
    group.querySelectorAll('.sheet').forEach(r=>{r.hidden=!(r.textContent+' '+group.firstElementChild.textContent).toLowerCase().includes(value);if(!r.hidden)n++});
    group.hidden=n===0;total+=n;
   });$('nobody').hidden=total>0;
  };
  document.title=$('panel').querySelector('h2').textContent+' · The Forty-Eighth Hour';
  window.scrollTo(0,0);if(prevGM)$('panel').focus({preventScroll:true});
 }else{
  $('panel').replaceChildren();document.title='The Forty-Eighth Hour · A very cursed Christmas';
  previous=key==='handouts'?'handouts':'home';
  if(key==='handouts'){$('handouts').focus({preventScroll:true});$('handouts').scrollIntoView()}
  else window.scrollTo(0,0);
 }
}
$('gate').addEventListener('close',()=>{
 if($('gate').returnValue==='ignore')return;
 if($('gate').returnValue==='enter'){allowed=true;try{sessionStorage.setItem('forty8-gm','yes')}catch{}go()}
 else{history.replaceState(null,'','#'+previous);go()}
});
window.addEventListener('hashchange',go);
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash&&!e.metaKey&&!e.ctrlKey){e.preventDefault();go()}});
go();

