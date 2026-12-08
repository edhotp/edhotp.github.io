S.push({t:T('Decision guide','Panduan keputusan'), h:function(){return '<div class="kicker">'+L(T('Decision guide','Panduan keputusan'))+'</div><h2>'+L(T('Which one should I choose?','Mana yang sebaiknya saya pilih?'))+'</h2>'+
'<div class="grid g2">'+
'<div class="card" style="border-color:#3aa0ff"><h3>'+L(T('Choose PostgreSQL Flexible Server when…','Pilih PostgreSQL Flexible Server jika…'))+'</h3>'+ul([
T('You need broad, proven feature coverage: VNet injection, custom maintenance windows, in-place major upgrades, built-in PgBouncer','Anda butuh cakupan fitur yang luas dan matang: VNet injection, jendela pemeliharaan kustom, upgrade mayor in-place, PgBouncer bawaan'),
T('Cost flexibility matters: Burstable, stop/start, Arm (Cobalt 200) or V6 SKUs','Fleksibilitas biaya penting: Burstable, stop/start, SKU Arm (Cobalt 200) atau V6'),
T('You need cross-region read replicas, or write scale-out via elastic clusters','Anda butuh read replica lintas region, atau skala tulis melalui elastic cluster'),
T('Dev/test, departmental apps, lift-and-shift from on-prem PostgreSQL','Dev/test, aplikasi departemen, lift-and-shift dari PostgreSQL on-prem')
],'small')+'</div>'+
'<div class="card" style="border-color:#a78bfa"><h3>'+L(T('Choose Azure HorizonDB when…','Pilih Azure HorizonDB jika…'))+'</h3>'+ul([
T('Mission-critical OLTP needs predictable write latency regardless of database size','OLTP mission-critical butuh latensi tulis yang stabil berapa pun ukuran database'),
T('Massive read scale-out: up to 15 readers added quickly without copying data','Skala baca masif: hingga 15 reader ditambahkan cepat tanpa menyalin data'),
T('You want storage that grows automatically and faster failover with readable standbys','Anda ingin storage yang tumbuh otomatis dan failover lebih cepat dengan standby yang bisa dibaca'),
T('AI-native apps: AI functions in SQL, ai.search hybrid retrieval, DiskANN with filtering, Fabric mirroring','Aplikasi AI-native: AI functions di SQL, hybrid retrieval ai.search, DiskANN dengan filter, mirroring Fabric')
],'small')+'</div></div>'+
'<p style="margin-top:16px;font-size:15px;color:var(--muted)">'+L(T('Both run PostgreSQL and keep application compatibility. Validate region availability (both are in Indonesia Central) and current limitations in the release notes before committing.','Keduanya menjalankan PostgreSQL dan menjaga kompatibilitas aplikasi. Validasi ketersediaan region (keduanya ada di Indonesia Central) dan batasan terkini di release notes sebelum memutuskan.'))+'</p>'+
src([['Flexible Server overview',U.pgov],['HorizonDB overview',U.hzov]]);}});
/* References */
S.push({t:T('References','Referensi'), h:function(){
var refs=[['Understand data models – Azure Architecture Center',U.dm],['What is Azure Database for PostgreSQL flexible server?',U.pgov],['High availability in Azure Database for PostgreSQL',U.pgha],['Storage options',U.pgst],['Supported versions of PostgreSQL',U.pgver],['Read replicas',U.pgrr],['Elastic clusters',U.pgec],['Generative AI with Azure Database for PostgreSQL',U.pgai],['What is Azure HorizonDB?',U.hzov],['Secure your Azure HorizonDB',U.hzsec],['AI functions in the azure_ai extension (HorizonDB)',U.hzai],['DiskANN vector indexing (HorizonDB)',U.hzdk],['Azure HorizonDB documentation',U.hzdoc]];
return '<div class="kicker">'+L(T('References','Referensi'))+'</div><h2>'+L(T('Microsoft Learn sources','Sumber Microsoft Learn'))+'</h2><div class="grid g2">'+
'<div class="card"><ul class="xs">'+refs.slice(0,7).map(function(r){return '<li><a style="color:#9fd0ff" href="'+r[1]+'" target="_blank" rel="noopener">'+r[0]+'</a></li>';}).join('')+'</ul></div>'+
'<div class="card"><ul class="xs">'+refs.slice(7).map(function(r){return '<li><a style="color:#9fd0ff" href="'+r[1]+'" target="_blank" rel="noopener">'+r[0]+'</a></li>';}).join('')+'</ul></div></div>'+
'<p style="margin-top:16px;font-size:14px;color:var(--muted)">'+L(T('Content reflects Microsoft Learn as of December 2026. Features, limits and regions change often; always check the latest docs and release notes.','Konten mencerminkan Microsoft Learn per Desember 2026. Fitur, batasan, dan region sering berubah; selalu periksa dokumentasi dan release notes terbaru.'))+'</p>';}});
/* Thanks */
S.push({t:T('Thank you','Terima kasih'), cls:'title-slide', h:function(){return '<div class="kicker">Q&amp;A</div><h1>'+L(T('Thank you','Terima kasih'))+'</h1><p class="lead">'+L(T('Questions and discussion: let\'s map your workloads to Flexible Server or HorizonDB.','Pertanyaan dan diskusi: mari petakan beban kerja Anda ke Flexible Server atau HorizonDB.'))+'</p><div style="margin-top:22px"><span class="badge">Edhot Purwoko · Microsoft Indonesia</span><span class="badge">edhotp.github.io</span></div>';}});
/* ---------- engine ---------- */
var stage=document.getElementById('stage'), cur=0, els=[];
function build(){
stage.innerHTML='';
els=S.map(function(s,i){var d=document.createElement('section');d.className='slide '+(s.cls||'');d.setAttribute('aria-label',L(s.t));d.innerHTML=s.h();stage.appendChild(d);return d;});
document.documentElement.lang = LANG==='id'?'id':'en';
document.getElementById('bEN').classList.toggle('on',LANG==='en');
document.getElementById('bID').classList.toggle('on',LANG==='id');
document.getElementById('help').textContent = LANG==='id' ? '← → navigasi · L bahasa · O ikhtisar · F layar penuh' : '← → navigate · L language · O overview · F fullscreen';
document.getElementById('ovTitle').textContent = LANG==='id' ? 'Ikhtisar slide' : 'Slide overview';
var g=document.getElementById('ovgrid'); g.innerHTML='';
S.forEach(function(s,i){var b=document.createElement('button');b.type='button';b.innerHTML='<span>'+(i+1)+'</span>'+L(s.t);b.addEventListener('click',function(){toggleOv(false);go(i);});g.appendChild(b);});
show();
}
function show(){
els.forEach(function(e,i){e.classList.toggle('active',i===cur);e.classList.toggle('prev',i<cur);});
document.getElementById('count').textContent=(cur+1)+' / '+S.length;
document.querySelector('#bar i').style.width=((cur+1)/S.length*100)+'%';
var h='#'+(cur+1); if(location.hash!==h){ history.replaceState(null,'',h+(LANG==='id'?'?id':'')); }
}
function go(i){ cur=Math.max(0,Math.min(S.length-1,i)); show(); }
function setLang(l){ LANG=l; try{localStorage.setItem('deckLang',l);}catch(e){} build(); history.replaceState(null,'','#'+(cur+1)); }
function toggleOv(v){ var o=document.getElementById('overview'); o.classList.toggle('show', v===undefined? !o.classList.contains('show') : v); }
function fit(){ var s=Math.min(window.innerWidth/1280, window.innerHeight/720)*0.97; stage.style.transform='scale('+s+')'; }
function fs(){ if(!document.fullscreenElement){ document.documentElement.requestFullscreen && document.documentElement.requestFullscreen(); } else { document.exitFullscreen && document.exitFullscreen(); } }
document.getElementById('bPrev').addEventListener('click',function(){go(cur-1);});
document.getElementById('bNext').addEventListener('click',function(){go(cur+1);});
document.getElementById('bEN').addEventListener('click',function(){setLang('en');});
document.getElementById('bID').addEventListener('click',function(){setLang('id');});
document.getElementById('bOv').addEventListener('click',function(){toggleOv();});
document.getElementById('bFs').addEventListener('click',fs);
document.addEventListener('keydown',function(e){
var k=e.key;
if(k==='ArrowRight'||k==='PageDown'||k===' '){e.preventDefault();go(cur+1);}
else if(k==='ArrowLeft'||k==='PageUp'){e.preventDefault();go(cur-1);}
else if(k==='Home'){go(0);} else if(k==='End'){go(S.length-1);}
else if(k==='l'||k==='L'){setLang(LANG==='en'?'id':'en');}
else if(k==='o'||k==='O'){toggleOv();} else if(k==='Escape'){toggleOv(false);}
else if(k==='f'||k==='F'){fs();}
});
var tx=null; document.addEventListener('touchstart',function(e){tx=e.touches[0].clientX;},{passive:true});
document.addEventListener('touchend',function(e){ if(tx===null) return; var dx=e.changedTouches[0].clientX-tx; if(Math.abs(dx)>50){go(cur+(dx<0?1:-1));} tx=null; });
window.addEventListener('resize',fit);
var m=/^#(\d+)/.exec(location.hash); if(m){cur=Math.max(0,Math.min(S.length-1,parseInt(m[1],10)-1));}
if(/[?&]id\b/.test(location.hash+location.search)) LANG='id'; else { try{ var sl=localStorage.getItem('deckLang'); if(sl) LANG=sl; }catch(e){} }
fit(); build();
