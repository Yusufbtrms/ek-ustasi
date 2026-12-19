// Rehber: Öğretmen Nazım'ın gösterici öğreticisi. Ekran kararır, yalnız ilgili düğme ışıkta kalır; yanında ok ve konuşma balonu.
// Oyuncu çoğu adımda düğmeye kendisi dokunarak ilerler. Her tur bir kez gösterilir (SET.tours); Ayarlar'dan yeniden açılır.
// Ayrıca: görev listesi (HUD'daki Görevler), "Takıldın mı?" yardımı, HUD kutularının açıklamaları, bölüm sayfasında
// "öğreneceklerin" kutusu ve Çırak 4 sonunda Fenerci Adayı belgesi.
(()=>{
const E=EK,X=E.XA;
const $=i=>document.getElementById(i);
const SET=()=>E.SET,S=()=>E.S,C=()=>E.C;
const FACE=`<svg viewBox="-20 -20 40 40" aria-hidden="true"><circle r="19" fill="#2a2440" stroke="#ffcf6b" stroke-width="1.5"/><circle cy="-2" r="9" fill="#e8d8c0"/><path d="M-9 -6 Q0 -16 9 -6 Q6 -12 0 -12 Q-6 -12 -9 -6Z" fill="#7a6a5a"/><circle cx="-4" cy="-2" r="3" fill="none" stroke="#2a2440" stroke-width="1.2"/><circle cx="4" cy="-2" r="3" fill="none" stroke="#2a2440" stroke-width="1.2"/><path d="M-1 -2 H1" stroke="#2a2440" stroke-width="1"/><path d="M-3 4 Q0 6 3 4" stroke="#2a2440" stroke-width="1" fill="none"/><path d="M-14 19 Q-12 8 0 8 Q12 8 14 19" fill="#4a5a7a"/></svg>`;

// ---------------- tur motoru ----------------
const lay=document.createElement('div');lay.id='tour';lay.hidden=true;
lay.innerHTML='<div class="hole"></div><div class="ring"></div><div class="arr"></div><div class="bub" role="dialog" aria-live="polite"></div>';
document.body.appendChild(lay);
const hole=lay.querySelector('.hole'),ring=lay.querySelector('.ring'),arr=lay.querySelector('.arr'),bub=lay.querySelector('.bub');
const Q=[];let cur=null,moves=0,lastAct=Date.now(),lastIdle=0;
const T={};Object.defineProperty(T,'now',{get:()=>cur?cur.id+':'+cur.i:''});
const done=id=>!!(SET().tours||{})[id];
const markDone=id=>{const t=SET().tours=SET().tours||{};t[id]=1;E.save()};
const ovOpen=()=>!$('ov').hidden;
T.run=(id,steps,o={})=>{if(o.persist!==false&&done(id))return;if((cur&&cur.id===id)||Q.some(q=>q.id===id))return;Q.push({id,steps,i:0,cid:C()&&C().id,...o});if(!cur)setTimeout(nextTour,o.delay??350)};
function nextTour(){if(cur)return;cur=Q.shift()||null;if(!cur)return hide();cur.i=-1;adv()}
function end(){if(!cur)return;if(cur.persist!==false)markDone(cur.id);cur=null;hide();if(Q.length)setTimeout(nextTour,500)}
function adv(){if(!cur)return;cur.i++;while(cur.i<cur.steps.length&&cur.steps[cur.i].if&&!cur.steps[cur.i].if())cur.i++;if(cur.i>=cur.steps.length)return end();
 const st=cur.steps[cur.i];cur.m0=moves;cur.f0=found();cur.scrolled=0;cur.miss=0;st.start&&st.start();draw()}
const step=()=>cur&&cur.steps[cur.i];
function hide(){lay.hidden=true;document.body.classList.remove('touring')}
function draw(){const st=step();if(!st)return;const n=cur.steps.filter(s=>!s.if||s.if()).length,k=cur.steps.slice(0,cur.i+1).filter(s=>!s.if||s.if()).length;
 const waits=!!(st.wait||st.until);
 bub.innerHTML=`<div class="who">${FACE}<div>${st.h?`<h4>${st.h}</h4>`:''}<p>${typeof st.t==='function'?st.t():st.t}</p>${st.do?`<p class="do">▸ ${st.do}</p>`:''}</div></div><div class="brow">${cur.persist===false?'':`<button class="sk" data-t="skip">Öğreticiyi atla</button>`}${n>1?`<span class="stp">${k}/${n}</span>`:''}<button class="btn pri" data-t="ok" ${waits?'hidden':''}>${st.btn||(k>=n?'Anladım':'İleri')}</button></div>`;
 place()}
bub.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;e.stopPropagation();E.SFX.click();if(b.dataset.t==='skip'){Q.length=0;return end()}adv()});
// Hedef: CSS seçici, işlev ya da dikdörtgen. Görünen ilk eşleşme.
function target(st){let a=typeof st.at==='function'?st.at():st.at;if(!a)return null;
 if(typeof a==='string'){for(const e of document.querySelectorAll(a)){const inO=!!e.closest('#ov');if(inO!==!!st.inOv)continue;const r=e.getBoundingClientRect();if(r.width>0&&r.height>0)return {e,r}}return null}
 if(a.getBoundingClientRect){const r=a.getBoundingClientRect();return r.width>0&&r.height>0?{e:a,r}:null}return {r:a}}
function place(){if(!cur)return;const st=step();if(!st)return;
 if(cur.cid&&C().id!==cur.cid&&!cur.global)return end();
 if(cur.ctx&&!cur.ctx())return end();
 if(st.inOv?!ovOpen():ovOpen()){hide();return}
 let t=target(st);
 if(t&&t.e&&!cur.scrolled){const vh=innerHeight;if(t.r.top<56||t.r.bottom>vh-40){cur.scrolled=1;t.e.scrollIntoView({block:'center',behavior:'instant'});t=target(st)}}
 const okb=bub.querySelector('[data-t="ok"]');
 if(!t&&st.at){cur.miss++;if(cur.miss>6&&okb&&okb.hidden){okb.hidden=false;okb.textContent='Tamam'}}
 lay.hidden=false;document.body.classList.add('touring');
 const vw=innerWidth,vh=innerHeight,bw=bub.offsetWidth,bh=bub.offsetHeight,pad=6;
 if(!t){hole.classList.add('none');hole.style.cssText=`left:${vw/2}px;top:${vh/2}px`;ring.style.display='none';arr.style.display='none';
  bub.style.left=((vw-bw)/2)+'px';bub.style.top=(st.pos==='top'?70:vh-bh-16)+'px';return}
 const r=t.r,x=r.left-pad,y=r.top-pad,w=r.width+pad*2,h=r.height+pad*2;
 hole.classList.remove('none');hole.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`;ring.style.display='';ring.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
 const big=h>vh*.42;let by,dn=false;
 if(big){by=Math.min(vh-bh-12,Math.max(y+h-bh-12,12));arr.style.display='none'}
 else if(y+h+bh+22<vh){by=y+h+14;arr.style.display=''}else if(y-bh-14>8){by=y-bh-14;dn=true;arr.style.display=''}else{by=vh-bh-12;arr.style.display='none'}
 const bx=Math.min(vw-bw-8,Math.max(8,x+w/2-bw/2));bub.style.left=bx+'px';bub.style.top=by+'px';
 const ax=Math.min(bx+bw-28,Math.max(bx+10,x+w/2-9));arr.className='arr'+(dn?' dn':'');arr.style.left=ax+'px';arr.style.top=(dn?by+bh-9:by-9)+'px'}
const loop=()=>{if(cur)place();requestAnimationFrame(loop)};requestAnimationFrame(loop);
// Olaylar: bekleyen adım şartı tutunca ilerler.
['act','go','card','gain','secret','close','ov','menu','pick','sheet','start','hud'].forEach(n=>E.on(n,a=>{if(n==='act')lastAct=Date.now();const st=step();if(st&&st.wait&&st.wait(n,a)){const i=cur.i,me=cur;setTimeout(()=>{if(cur===me&&cur.i===i)adv()},st.delay??300)}}));
setInterval(()=>{const st=step();if(st&&st.until&&st.until()){const i=cur.i,me=cur;setTimeout(()=>{if(cur===me&&cur.i===i)adv()},250)}},250);
$('svg').addEventListener('pointermove',()=>moves++);
addEventListener('pointerdown',()=>lastAct=Date.now(),true);addEventListener('keydown',()=>lastAct=Date.now(),true);
const found=()=>{const s=S();return s?Object.keys(s.cards||{}).length+Object.keys(s.sec||{}).length+Object.keys(s.got||{}).length:0};
const W=(k,re)=>(n,a)=>n==='act'&&(re?re.test(a):a===k);
const chip=id=>()=>{const e=$(id);return e&&e.closest('.chip')};
const cid=()=>C()&&C().id;
const playing=()=>{const s=S();return s&&s.started&&!s.final};
T.svgRect=(x,y,w,h)=>{const m=$('svg').getScreenCTM();return {left:m.e+x*m.a,top:m.f+y*m.d,width:w*m.a,height:h*m.d,right:m.e+(x+w)*m.a,bottom:m.f+(y+h)*m.d}};
E.tour=T;

// ---------------- menü, bölüm listesi, bölüm sayfası ----------------
const fresh=()=>!Object.keys(SET().solved||{}).length;
E.on('menu',()=>{if(!fresh()||(S()&&S().started&&!S().final))return;T.run('menu',[
 {inOv:1,at:'#ov .modec[data-k="play"]',h:'Hoş geldin!',t:'Ben Öğretmen Nazım. Sana kısaca yolu göstereyim. <b>Tekli mod</b>\'da bütün bölümler var: Çırak\'tan başlar, Kalfa ve Usta\'ya ilerlersin.'},
 {inOv:1,at:'#ov .modec[data-k="multi"]',t:'<b>Çok oyunculu mod</b> yakında açılacak: arkadaşınla aynı vakada düello ya da birlikte ortak vaka.'},
 {inOv:1,at:'#ov .rank',t:'Bu senin <b>rütben</b>. Puan topladıkça Kıvılcım\'dan Mum\'a, Kandil\'e, Fener\'e ve Deniz Feneri\'ne yükselirsin.'},
 {inOv:1,at:'#ov [data-k="muze"]',t:'<b>Lonca Müzesi</b>: çözdüğün her vaka buraya bir vitrin olarak gelir. Bulduğun gizli eşyalar ve verdiğin kararlar da burada saklanır.'},
 {inOv:1,at:'#ov .hrow',t:'Puan tablosu, rütbeni gösteren <b>Harita</b>, kazandığın <b>Rozetler</b> ve <b>Ayarlar</b> (ses, yazı boyutu, renk körü desteği) burada.'},
 {inOv:1,at:'#ov [data-k="guide"]',t:'Bir şeyi unutursan <b>Nasıl oynanır?</b> sayfası resimlerle anlatır.'},
 {inOv:1,at:'#ov .nextc',t:'Sıradaki vakan hep burada durur. Hazırsan ilk vakanla başlayalım.',do:'Oyna\'ya dokun',wait:W('play')}],{ctx:()=>!!document.querySelector('#ov:not([hidden]) .title'),delay:700})});
E.on('pick',tab=>{if(!fresh()||tab!=='cirak')return;T.run('liste',[
 {inOv:1,at:'#ov .tiers',h:'Üç seviye',t:'<b>Çırak</b> oyunu öğretir, <b>Kalfa</b> gerçek vakalardır, <b>Usta</b> en zor dosyalardır. Kalfa, Çırak\'ın 5. bölümünden sonra açılır.'},
 {inOv:1,at:'#ov .chap',t:'Her bölümün resmi, yeri ve durumu burada. İlk bölümle başla.',do:'İlk Fener\'e dokun',wait:W(0,/^case:/)}],{ctx:()=>!!document.querySelector('#ov:not([hidden]) .tiers')})});
E.on('sheet',id=>{if(!fresh()||E.tierOf(id)!=='cirak')return;T.run('sheet',[
 {inOv:1,at:'#ov .learn',if:()=>!!document.querySelector('#ov .learn'),h:'Bölüm sayfası',t:'Bu bölümde neler öğreneceğin burada yazar.'},
 {inOv:1,at:'#ov .sline',t:'Puan çarpanı ve <b>hedef süre</b>: hızlı bitirirsen ek puan alırsın.'},
 {inOv:1,at:'#ov details.code',t:'Arkadaşının <b>vaka kodu</b> varsa buraya yazarsın. Aynı kodla herkes aynı bulmacaları çözer.'},
 {inOv:1,at:'#ov [data-k="new"]',t:'Haydi başlayalım!',do:'Başla\'ya dokun',wait:W('new')}],{ctx:()=>!!document.querySelector('#ov:not([hidden]) .sh')})});

// ---------------- Çırak 1–4: adım adım ----------------
// Eski tek seferlik yazılı pencerelerin yerini gösterici adımlar alır.
const SKIPC=new Set(['kart','fener','parca','bulmaca','defter','ink','pano']);
if(EK.cirak){const old=EK.cirak.coach;EK.cirak.coach=(id,...a)=>{if(SKIPC.has(id)&&SET().rehber!==0)return;return old(id,...a)}}
const goMark='#svg [data-k^="go:"]:not([data-k="go:map"])';
E.on('close',()=>{if(cid()!=='cirak1'||!playing()||S().scene!=='map')return;T.run('c1harita',[
 {at:'#hud',h:'Durum çubuğu',t:'Burası senin durum çubuğun. Kutulardan birine dokunursan ne olduğunu söylerim.'},
 {at:chip('hScore'),t:'<b>Puanın.</b> Bulduğun her ipucu, çözdüğün her bulmaca puan getirir.'},
 {at:chip('hOil'),t:'Bu <b>fenerinin yağı</b>. Zamanla azalır ve ışık küçülür. Etrafta yağ kandilleri var; bulursan dolar.'},
 {at:chip('hTime'),t:'Bu <b>süre</b>. Bir pencere açıkken durur. Hızlı bitirirsen yanında yazan süre puanını kazanırsın.'},
 {at:'#cGorev',t:'<b>Görevler</b>: ne yapacağını unutursan buraya dokun. Yapılacakları ve sıradaki adımı gösterir.'},
 {at:'#panel',t:'Aşağıdaki panel nerede olduğunu ve ne yapacağını anlatır. Her yeni yerde önce buraya bak.'},
 {at:goMark,t:'Haritadaki <b>fenerli direkler</b> gidebileceğin yerler. Birine dokun.',do:'Bir yere dokun',wait:(n,a)=>n==='go'&&a!=='map'}])});
E.on('go',n=>{const c=cid();if(!playing())return;
 if(c==='cirak1'&&n!=='map')T.run('c1fener',[
  {at:'#stage',h:'Fenerle ara',t:'Burası karanlık. Parmağını ekranda <b>sürükle</b> (bilgisayarda fareyi gezdir): fenerin ışığı onu izler.',do:'Feneri biraz gezdir',until:()=>moves-cur.m0>=25},
  {at:'#stage',t:'Saklı şeyler ışık <b>tam üstlerine</b> gelince belirir. Belirince üstüne dokun.',do:'Saklı bir şey bul ve dokun',until:()=>found()>cur.f0},
  {at:'#panel',t:'Bulduğun her ipucu cebine girer; hepsini toplayınca olanların resmi ortaya çıkar. Panel neyi bulduğunu anlatır.'},
  {at:'#panel [data-k="go:map"]',t:'Burada işin bitince <b>Haritaya dön</b> ve öbür yerlere bak.'}]);
 if(c==='cirak2'&&['etiket','saksi','yuva'].includes(n))T.run('c2bulmaca',[
  {at:'#panel',h:'Bulmaca',t:'Her yerde bir bulmaca var. <b>Kuralı</b> bu panelde okursun.'},
  {at:'#ui',t:'Bulmacanın kendisi burada: parçalara dokunarak çözersin. Yanlış hamle biraz puan götürür ama denemek serbest.'},
  {at:'#panel [data-k^="hint:"]',t:'Takılırsan <b>İpucu</b>\'na bas. Bir ateş böceği harcar.'},
  {at:chip('hFf'),t:'Ateş böceklerin burada. İpucuna ya da fenerin yağını tazelemeye harcarsın; idareli kullan.'}]);
 if(c==='cirak4')setTimeout(c4talk,400)});
E.on('close',()=>{if(cid()==='cirak4')setTimeout(c4talk,400)});
function c4talk(){if(!playing()||ovOpen()||!document.querySelector('#panel [data-k^="talk:"]'))return;T.run('c4konus',[
 {at:'#panel [data-k^="talk:"]',h:'Konuşmak',t:'İnsanlarla konuşarak ipucu toplarsın. Birinin adına dokun.',do:'Birine dokun',wait:W(0,/^talk:/)},
 {inOv:1,at:'#box [data-k^="ask:"]',t:'Ne sormak istediğini seç.',do:'Bir soruya dokun',wait:W(0,/^ask:/)},
 {inOv:1,at:'#box .talkq',t:'Cevap burada. Önemli sözler <b>kanıt kartı</b> olur. Ama dikkat: herkes doğruyu söylemez!'}])}
E.on('secret',()=>{if(E.tierOf(cid())!=='cirak')return;T.run('gizli',[{at:chip('hSe'),h:'Gizli nokta!',t:'Gizli noktalar <b>+150</b> puan getirir. Her bölümde birkaç tane saklı; kaçını bulduğun burada yazar.'}])});
E.on('gain',()=>{const c=cid(),s=S();if(!playing())return;
 if(c==='cirak2')T.run('c2parca',[{at:chip('hFr'),h:'Parça',t:'Bulmacaları çözünce <b>parça</b> kazanırsın; sayacı burada. Bu bölümde her parçanın üstünde bir rakam var: bahçe kulübesinin kilidi onlarla açılacak.'}]);
 if(c==='cirak3'){const lf=C().letterFr||[],n=lf.filter(k=>s.fr[k]).length;
  if(n>=1&&n<lf.length)T.run('c3defter',[
   {at:'#bBook',h:'Defter',t:'Bir <b>mektup parçası</b> buldun! Parçalar Defter\'ine girer.',do:'Defter\'e dokun',wait:W('book')},
   {inOv:1,at:'#box .strip',t:'Parçalar burada birikir. Hepsini bulunca burada birleştireceksin.'},
   {inOv:1,at:'#box [data-k="close"]',t:'Şimdi kapat ve aramaya devam et.',do:'Kapat\'a dokun',wait:W('close')}]);
  if(n===lf.length&&!s.ltr.ok)T.run('c3birles',[
   {at:'#bBook',h:'Mektubu birleştir',t:'Bütün parçalar tamam! Mektubu birleştirme zamanı.',do:'Defter\'e dokun',wait:W('book')},
   {inOv:1,at:'#box .strip',t:'Parçaya dokunursan döner: ters duran yazıyı düzelt.'},
   {inOv:1,at:'#box .mv:not([disabled])',t:'▲ parçayı bir üste taşır. Cümleler okunur sırada olsun.',do:'Mektubu birleştir',until:()=>S().ltr.ok}])}});
E.on('ov',()=>{if(cid()!=='cirak3'||!playing())return;const s=S();if(!s.ltr||!s.ltr.ok||s.ltr.ink||!document.querySelector('#box #ink'))return;T.run('c3ink',[
 {inOv:1,at:'#box #ink',h:'Görünmez mürekkep',t:'Mektubun altındaki boş görünen şerit <b>görünmez mürekkep</b>. Doğru ışıkta belirir.'},
 {inOv:1,at:'#box [data-k="lens:mavi:book"]',if:()=>!!document.querySelector('#box [data-k="lens:mavi:book"]'),t:'Mavi camın var: feneri maviye çevir.',do:'Düğmeye dokun',wait:W('lens:mavi:book')},
 {inOv:1,at:'#box #letter',if:()=>!!S().lenses.mavi,t:'Şimdi parmağını şeridin üstünde gezdir.',do:'Şeridi ov',until:()=>S().ltr.ink},
 {inOv:1,at:'#box #ink',if:()=>!S().lenses.mavi,t:'Mavi camı henüz bulmadın. Karanlık yerlerde fenerinle parlayan bir şey ara.'}])});
E.on('card',()=>{if(cid()!=='cirak4'||!playing())return;const n=Object.keys(S().cards).length;
 T.run('c4kart',[{at:'#bBoard',h:'Kanıt kartı',t:'Yeni bir <b>kanıt kartı</b>! Kartlar Pano\'da toplanır; kaç tane olduğu düğmenin üstünde yazar.'}]);
 if(n>=3)T.run('c4pano',[
  {at:'#bBoard',h:'Çıkarım Panosu',t:'Kanıt kartların birikti. Şimdi düşünme zamanı: <b>Pano</b>\'yu aç.',do:'Pano\'ya dokun',wait:W('board')},
  {inOv:1,at:'#box [data-k^="bq:"]',t:'Panoda cevaplaman gereken sorular var. Birine dokun.',do:'Bir soruya dokun',wait:W(0,/^bq:/)},
  {inOv:1,at:()=>{const e=document.querySelector('#box [data-k^="bans:"]');return e&&e.parentNode},t:'Doğru olduğunu düşündüğün cevabı seç.',do:'Bir cevap seç',wait:W(0,/^bans:/)},
  {inOv:1,at:'#box .cork',t:'Şimdi o cevabı <b>kanıtlayan</b> kartlara dokun. Bazı kartlar yanıltıcı olabilir!',do:'Kartları seç',until:()=>{const B=S().bd,q=(C().questions||[]).find(x=>x.id===B.q);return !!q&&(B.ev[B.q]||[]).length>=q.need}},
  {inOv:1,at:'#box [data-k^="bsub:"]',t:'Hazırsan <b>Çıkarımı sabitle</b>. Yanlışsa biraz puan gider; yeniden denersin.',do:'Sabitle',wait:W(0,/^bsub:/)}])});

// ---------------- görev listesi ----------------
const isQ=k=>/^q\d/.test(k);
function pnames(){const c=C(),m={};if(c.PL)c.PL.forEach(([k,n])=>m[k]=n);
 else{try{const sc=c.scenes[c.start];const h=(sc.art?sc.art():'')+(sc.ui?sc.ui():'');const re=/data-k="go:(\w+)"[\s\S]*?<text[^>]*>([^<]+)<\/text>/g;let x;while((x=re.exec(h)))if(!m[x[1]])m[x[1]]=x[2].replace(/\s*✓$/,'').trim()}catch(e){}}
 return m}
function nextHint(){const c=C(),s=S(),pn=pnames(),lf=c.letterFr||[],hl=lf.filter(k=>s.fr[k]).length;
 if(lf.length&&hl===lf.length&&!s.ltr.ok)return {t:'Mektubun bütün parçaları elinde. <b>Defter</b>\'i aç ve parçaları sıraya diz.',at:'#bBook'};
 const pz=c.puzzles.filter(k=>!isQ(k)&&k!=='final'),open=pz.filter(k=>!s.done[k]);
 if(open.length){const k=open.includes(s.scene)?s.scene:open[0];
  if(s.scene===k)return {t:'Paneldeki kuralı yeniden oku. Takılırsan <b>İpucu</b> bir ateş böceği karşılığında yol gösterir.',at:'#panel [data-k^="hint:"]'};
  return {t:`Henüz çözmediğin bir yer var${pn[k]?`: <b>${pn[k]}</b>`:''}. Haritaya dönüp oraya git.`,at:s.scene===c.start?`#svg [data-k="go:${k}"]`:'#panel [data-k="go:map"]'}}
 const qs=(c.questions||[]).filter(q=>!s.done[q.id]);
 if(qs.length)return {t:Object.keys(s.cards||{}).length?`Pano\'da çözülmemiş ${qs.length} soru var. <b>Pano</b>\'yu aç: cevabı seç, onu kanıtlayan kartları işaretle.`:'Kanıt kartı topla: fenerle ara, kişilerle konuş.',at:'#bBoard'};
 if(c.puzzles.includes('final')&&!s.done.final)return {t:'Bütün sorular çözüldü: son yer açıldı. Haritada parlayan yere git.',at:null};
 if(lf.length&&s.ltr.ok&&c.ink&&!s.ltr.ink)return {t:'Mektuptaki <b>görünmez mürekkebi</b> henüz okumadın. Defter\'i aç; doğru cam gerekebilir.',at:'#bBook'};
 const ns=Object.keys(c.secrets||{}).length-Object.keys(s.sec||{}).length;
 if(ns>0)return {t:`Daha ${ns} gizli nokta var. Fenerinle köşeleri, çatıları, kapı diplerini tara.`,at:null};
 return {t:'Her şey tamam! Son yere git ya da vakayı kapat.',at:null}}
const li=(ok,t,sm)=>`<li class="${ok?'ok':''}"><span class="ck">${ok?'✓':''}</span><span>${t}${sm?`<small>${sm}</small>`:''}</span></li>`;
X.gorev=()=>{const c=C(),s=S();if(!s||!s.started)return;E.SFX.page();const pn=pnames(),pz=c.puzzles.filter(k=>!isQ(k)&&k!=='final'),lf=c.letterFr||[],hl=lf.filter(k=>s.fr[k]).length,sec=Object.keys(c.secrets||{}),nh=nextHint();
 E.overlay(`<h2>Görevler</h2><div class="gnext"><b>Şimdi:</b> ${nh.t}</div>
<h3>Yerler ve bulmacalar</h3><ul class="gl">${pz.map((k,i)=>li(s.done[k],pn[k]||(s.done[k]||document.querySelector(`#svg [data-k="go:${k}"]`)?`${i+1}. bulmaca`:"<i style=\"opacity:.7\">Henüz açılmamış bir yer</i>"))).join('')}</ul>
${(c.questions||[]).length?`<h3>Pano soruları</h3><ul class="gl">${c.questions.map(q=>li(s.done[q.id],q.q,s.done[q.id]?'':`${q.need} kanıt kartı gerek`)).join('')}</ul>`:''}
${lf.length?`<h3>${c.letterTitle||'Mektup'}</h3><ul class="gl">${li(hl===lf.length,`Parçaları bul (${hl}/${lf.length})`)}${li(s.ltr.ok,'Defter\'de birleştir')}${c.ink?li(s.ltr.ink,'Görünmez mürekkebi oku'):''}</ul>`:''}
${c.puzzles.includes('final')?`<h3>Son</h3><ul class="gl">${li(s.done.final,'Son yeri bul ve kilidi aç')}</ul>`:''}
${sec.length?`<h3>Gizli noktalar · ${Object.keys(s.sec).length}/${sec.length}</h3><p class="muted">${Object.keys(s.sec).map(k=>c.secrets[k].name).join(' · ')||'Fenerinin ışığı bazı şeyleri ancak tam üstlerine gelince gösterir.'}</p>`:''}
<button class="btn pri" data-k="close">Kapat</button>`)};
E.on('hud',()=>{const g=$('cGorev'),s=S(),c=C();if(!g||!s||!c)return;g.hidden=!s.started||!!s.final;const n=c.puzzles.length,d=c.puzzles.filter(k=>s.done[k]).length;$('hTask').textContent=d+'/'+n});

// ---------------- HUD kutuları: dokununca açıklama ----------------
const HC={puan:'<b>Puan:</b> bulmaca +100, gizli nokta +150, birleşen mektup +50. Hatalar ve ipuçları puan düşürür.',
 ff:'<b>Ateş böceği:</b> ipucu almak için harcanır. Fenerin yağı azalınca da ışığı tazeler.',
 parca:'<b>Parça:</b> bulmacaları çözünce kazanılır; mektubu ya da son kilidi tamamlar.',
 gizli:'<b>Gizli noktalar:</b> fenerin ışığı tam üstlerine gelince belirir. Her biri +150 puan.',
 yag:'<b>Fenerin yağı:</b> zamanla azalır, ışık küçülür. Yağ kandili bul ya da ateş böceği kullan.',
 sure:'<b>Süre:</b> bir pencere açıkken durur. Hızlı bitirirsen yanındaki süre puanını alırsın.'};
X.hc=b=>{const s=S();if(!s||!s.started||!HC[b])return;E.SFX.click();
 if(b==='yag'&&s.oil<60&&s.ff>0)return E.overlay(`<p>${HC[b]}</p><div class="row"><button class="btn amb" data-k="refill">Ateş böceğiyle tazele</button><button class="btn" data-k="close">Kapat</button></div>`);E.toast(HC[b].replace(/<[^>]+>/g,''))};

// ---------------- Takıldın mı? ----------------
setInterval(()=>{const s=S(),c=C();if(!s||!c||!playing()||SET().idle===0||cur||ovOpen()||E.paused())return;const t=E.tierOf(c.id);if(t==='usta'||s.diff==='usta')return;
 const lim=t==='cirak'?45e3:80e3,now=Date.now();if(now-lastAct<lim||now-lastIdle<150e3)return;lastIdle=now;const nh=nextHint();
 T.run('idle',[{h:'Takıldın mı?',at:nh.at,t:nh.t,btn:'Sağ ol'}],{persist:false,delay:0})},5000);

// ---------------- Ayarlar ----------------
X.setsExtra=()=>`<h3>Öğretici</h3><div class="menu"><button class="btn" data-k="idle">"Takıldın mı?" yardımı: ${SET().idle===0?'kapalı':'açık'}<small>Bir süre hiçbir şey yapmazsan Öğretmen Nazım sıradaki adımı hatırlatır (Usta'da yok)</small></button><button class="btn" data-k="tres">Öğreticileri yeniden göster<small>Gösterici adımlar ve "Nasıl oynanır?" baştan çıkar</small></button></div>`;
X.idle=()=>{SET().idle=SET().idle===0?1:0;E.save();E.SFX.click();E.act('sets')};
X.tres=()=>{SET().tours={};SET().tut=0;E.save();E.SFX.good();E.toast('Öğreticiler yeniden gösterilecek.');E.act('sets')};

// ---------------- bölüm sayfası: öğreneceklerin ----------------
const LEARN={cirak1:['Haritada dolaşmak','Fenerle saklı şeyleri bulmak','Durum çubuğu ve görev listesi'],cirak2:['Bulmaca çözmek','İpucu düğmesi ve ateş böcekleri','Parçalardan şifre çıkarmak'],
 cirak3:['Defter','Mektup parçalarını birleştirmek','Mavi cam ve görünmez mürekkep'],cirak4:['Konuşmak ve soru sormak','Kanıt kartları','Çıkarım Panosu; yanıltıcı sözler'],
 cirak5:['Öğrendiklerinin hepsi bir arada','Kırmızı cam','Fener kilidi'],cirak6:['Yön bulmak','-de/-da/-te/-ta','Kanıtla yer çıkarmak'],cirak7:['Saat okumak','Olayları sıraya koymak','-den/-dan; iki soruluk Pano'],
 cirak8:['Kaydırma şifresi','Ayna yazısı ve heceler','Kırmızı camı kendin bulmak'],cirak9:['Mantık çizelgesi','Terazi','-lı/-li/-lu/-lü'],cirak10:['Bitirme sınavı: hepsi bir arada']};
X.sheetExtra=id=>LEARN[id]?`<div class="learn"><b>Bu bölümde öğreneceklerin</b><ul>${LEARN[id].map(x=>`<li>${x}</li>`).join('')}</ul></div>`:'';

// ---------------- Çırak 4 sonu: Fenerci Adayı belgesi ----------------
const ADAY=['cirak1','cirak2','cirak3','cirak4'];
if(E.CASES.cirak4){const c=E.CASES.cirak4;c.badges=c.badges||[];c.badges.push({id:'aday',n:'Fenerci Adayı',d:'Çırak 1–4 ile temel eğitimi bitir.',g:'crown',t:()=>ADAY.every(E.isSolved)})}
const SEAL=`<svg class="seal" viewBox="-30 -30 60 60" aria-hidden="true"><circle r="26" fill="#a8322a"/><circle r="20" fill="none" stroke="#e8b0a0" stroke-width="1.5" stroke-dasharray="3 2"/><path d="M0 -12 V-8 M-6 -8 H6 L8 10 H-8Z" fill="#f6e0c0"/></svg>`;
X.endExtra=(c,s)=>{if(c.id!=='cirak4'||!ADAY.every(E.isSolved))return '';const p=(SET().prof||{}).name;
 return `<div class="cert"><p style="margin:0;font:700 11px Inter;letter-spacing:2px;color:#8a5a2a">FENERCİLER LONCASI</p><h3>Fenerci Adayı Belgesi</h3><p>${p?`<b>${p.replace(/[<>&"]/g,'')}</b>`:'Bu belgenin sahibi'}, çıraklığın ilk dört dersini başarıyla bitirdi:</p>
<ul><li>Haritada dolaşmak, fenerle aramak</li><li>Bulmaca çözmek, ipucu kullanmak</li><li>Defter, mektup ve renkli camlar</li><li>Konuşmak, kanıt toplamak, Pano'da çıkarım</li></ul><p class="sig">Öğretmen Nazım</p>${SEAL}</div>`};
})();
