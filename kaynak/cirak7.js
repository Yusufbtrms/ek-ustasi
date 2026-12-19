// Çırak 7: Durmuş Saat. Öğrettiği: saat okumak, olayları zamana göre sıralamak, ayrılma eki (-den/-dan/-ten/-tan);
// Defter, mavi cam ve iki soruluk Pano tekrar.
// Hikâye: köy meydanındaki saat kulesi gece durdu; sabahki tapu toplantısına kimse yetişemedi. Kim, saat kaçta durdurdu? (koda göre)
(()=>{
const E=EK,SFX=E.SFX,K=E.kit,CR=E.cirak,rng=K.rng;
const S=()=>E.S,P=()=>E.P;
const INK='#23304a',CREAM='#fffaf0',GOLD='#ffcf6b',BRASS='#c8a050';
const sky=`<rect width="600" height="800" fill="url(#sky)"/>`;
const tile=(x,y,w,h,ch,o={})=>K.tile(x,y,w,h,ch,{st:'#6a7a9a',c:INK,bg:CREAM,...o});
const V=['bekci','firinci','ece'],VN=['Bekçi Hamdi','Fırıncı Nuri','Ece (kulecinin yeğeni)'],VS=['Hamdi','Nuri','Ece'],VA=["Hamdi'yi","Nuri'yi","Ece'yi"];
const TRACE=['çamurlu çizme','un','mavi boya'];
const PL=[['kule','Saat kulesi',300,470],['firin','Fırın',120,650],['postane','Postane',480,650]];
const done=k=>!!S().done[k];
const tStr=(h,m)=>`${h}:${String(m).padStart(2,'0')}`,tKey=t=>t[0]+'-'+t[1];
const clock=(x,y,r,h,m,o={})=>{const ma=m/60*Math.PI*2,ha=((h%12)+m/60)/12*Math.PI*2;return `<g transform="translate(${x},${y})"><circle r="${r}" fill="${o.bg||CREAM}" stroke="${o.st||INK}" stroke-width="${Math.max(2,r/18)}"/>${rng(0,12).map(i=>{const a=i/12*Math.PI*2;return `<path d="M${Math.sin(a)*r*.82} ${-Math.cos(a)*r*.82} L${Math.sin(a)*r*.93} ${-Math.cos(a)*r*.93}" stroke="${INK}" stroke-width="${i%3?r/40:r/18}"/>${o.num&&i%3===0?`<text x="${Math.sin(a)*r*.68}" y="${-Math.cos(a)*r*.68+r*.08}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="${r*.2}" fill="${INK}">${i||12}</text>`:''}`}).join('')}<path d="M0 0 L${Math.sin(ha)*r*.5} ${-Math.cos(ha)*r*.5}" stroke="${INK}" stroke-width="${r/12}" stroke-linecap="round"/><path d="M0 0 L${Math.sin(ma)*r*.8} ${-Math.cos(ma)*r*.8}" stroke="#c8503a" stroke-width="${r/22}" stroke-linecap="round"/><circle r="${r/14}" fill="${INK}"/></g>`};
function frag(k,f,msg,c){const s=S();s.done[k]=1;E.pts(100,300,300);E.gain([f],msg);if(c)E.card(c,1);E.render()}
// ---------- kule: saat okuma ----------
function kTap(i){const s=S(),o=P().ok,st=s.st;if(done('kule'))return;const Q=o[st.kq];
 if(+i===Q.a){SFX.good();st.kq++;if(st.kq>=o.length)return frag('kule','z1','Saat kulesinin kapısının altından bir mektup parçası!','kadran');return E.renderUI()}
 SFX.bad();E.pts(-10,300,600);E.toast('Kısa ibre (akrep) saati, uzun kırmızı ibre (yelkovan) dakikayı gösterir.');E.renderUI()}
// ---------- fırın: olayları sırala ----------
function fTap(i){const s=S(),o=P().sr,st=s.st;if(done('firin'))return;i=+i;if(st.fs.includes(i))return;
 const want=o.ord[st.fs.length];if(i===want){SFX.good();st.fs.push(i);if(st.fs.length>=o.ev.length)return frag('firin','z2','Sıra doğru! Fırının tezgâhında bir mektup parçası var.');return E.renderUI()}
 SFX.bad();E.pts(-10,300,600);E.toast('Saatlere bak: en erken olan önce gelir.');E.renderUI()}
// ---------- postane: ayrılma eki ----------
const WORDS=['OKUL','KÖY','FIRIN','POSTANE','ŞEHİR','PAZAR','DAĞ','SOKAK','KİTAP','DEFTER','ÇARŞI','KULE','MEKTUP','AĞAÇ','EV','BAHÇE'];
const sert=w=>'FSTKÇŞHP'.includes(w[w.length-1]);
const ince=w=>{const v=[...w].filter(c=>'AEIİOÖUÜ'.includes(c));return 'EİÖÜ'.includes(v[v.length-1])};
const ekOf=w=>(sert(w)?'T':'D')+(ince(w)?'EN':'AN');
function pTap(v){const s=S(),o=P().ek,st=s.st;if(done('postane'))return;const w=o[st.pq];
 if(v===ekOf(w)){SFX.good();st.pq++;if(st.pq>=o.length)return frag('postane','z3','Posta torbasının dibinde son mektup parçası!');return E.renderUI()}
 SFX.bad();E.pts(-10,300,600);E.toast(sert(w)&&v[0]==='D'?`${w} sert harfle bitiyor: -t gelir.`:`${w}: son ünlü ${ince(w)?'ince (-den)':'kalın (-dan)'}.`);E.renderUI()}
// ---------- son ayar: saati kur ----------
function aTap(v){const s=S(),st=s.st;if(done('ayar'))return;if(v==='h+')st.ah=st.ah%12+1;if(v==='h-')st.ah=(st.ah+10)%12+1;if(v==='m+')st.am=(st.am+5)%60;if(v==='m-')st.am=(st.am+55)%60;SFX.tone(600,.05,'square',.03);
 if(v==='ok'){if(st.ah===8&&st.am===0){s.done.ayar=1;E.pts(100,300,300);SFX.good();E.toast('Kule saati yeniden çalışıyor: tam 8:00!');return E.render()}SFX.bad();E.pts(-10,300,600);E.toast('Saat 8:00 olmalı: akrep 8\'de, yelkovan 12\'de.')}E.renderUI()}
// ---------- konuşmalar ----------
function TT(){const o=P(),c=o.c;return {TP:VS,TPF:VN,TALK:VN.map((n,i)=>{const r=(i-c+3)%3,oth=(c+1)%3;return [
 {id:'gece',q:'Gece neredeydin?',a:r===0?`Evimde uyuyordum! Ama gece ${VA[oth]} meydanda dolaşırken gördüm.`:r===1?`Pencereden baktım: gece ${VA[c]} elinde fenerle kuleye girerken gördüm.`:['Devriyedeydim ama kule tarafına hiç geçmedim.','Bütün gece fırında hamur yoğurdum.','Amcamın evinde uyuyordum, hiçbir şey duymadım.'][i],card:r===0?'yalan':r===1?'tanik':null},
 {id:'tapu',q:'Sabahki toplantı neyin toplantısıydı?',a:r===0?'Ne bileyim, beni ilgilendirmez.':'Tapu toplantısı! Muhtar sabah 8\'de köyün tapularını sayacaktı. Kimse yetişemeyince ertelendi.'}].map(t=>t.card?t:{id:t.id,q:t.q,a:t.a})})}}

const scenes={
 map:{dark:.18,sky:['#8aa8d0','#c0d0e0','#f0e8d8'],
  sound:()=>({drone:[196,246.9,293.7],ev:[['bird',3,6],['bell',8,12]]}),
  hid:()=>{const [x,y]=P().izp;return [{id:'iz',card:'iz',x,y,kind:'card',art:`<g transform="translate(${x},${y})" fill="${['#5a4030','#f4ecd8','#4a7ac8'][P().c]}">${rng(0,3).map(i=>`<ellipse cx="${i*16-16}" cy="${(i%2)*8}" rx="6" ry="9"/>`).join('')}</g>`},
   {id:'guvercin7',x:110,y:300,kind:'secret',art:`<g transform="translate(110,300)" fill="#8a8a9a"><ellipse rx="14" ry="9"/><circle cx="12" cy="-6" r="6"/></g>`},
   {id:'yag7',x:560,y:770,kind:'oil',art:K.oil(560,770)}]},
  art:()=>sky+`<path d="M0 800 V600 H600 V800Z" fill="#8a8070"/><g transform="translate(300,600)"><rect x="-60" y="-360" width="120" height="360" fill="#6a6a80"/><path d="M-70 -360 L0 -430 L70 -360Z" fill="#4a4a60"/></g>`+clock(300,330,44,S().done.ayar?8:P().dt[0],S().done.ayar?0:P().dt[1])+CR.house(110,600,.6,'#6a5a4a')+CR.house(490,600,.6,'#6a5a4a'),
  ui:()=>{const s=S();let u='';PL.forEach(([k,n,x,y])=>u+=CR.mark(k,n,x,y,{done:done(k),hot:!done(k),ink:INK}));if(s.done.q1&&s.done.q2)u+=CR.mark('ayar','Saati kur',300,180,{done:done('ayar'),hot:!done('ayar'),ink:'#6a3a2a'});return u},
  panel:()=>{const s=S(),nf=Object.keys(s.fr).length,nc=Object.keys(s.cards).length;
   if(done('ayar'))return `<h2>Saat kulesi</h2><p>Kule yeniden çalışıyor.</p><div class="row"><button class="btn pri" data-k="go:son">Muhtara haber ver</button></div>`;
   if(s.done.q1&&s.done.q2)return `<h2>Saat kulesi</h2><p>Kimin, saat kaçta durdurduğunu buldun. Şimdi kuleye çık ve <b>saati kur</b>.</p>`;
   const tip=nf<3?'Yerleri dolaş: her bulmacada bir mektup parçası var. Kuşkulularla da konuş.':!s.ltr.ok?'Üç parça tamam: <b>Defter</b>\'de mektubu birleştir.':!s.ltr.ink?'Mektubun altında görünmez yazı var. <b>Mavi camı</b> seç ve Defter\'de üstünü ov.':'Kanıtlar hazır: <b>Pano</b>\'da kim durdurdu, saat kaçta durdurdu, çıkar.';
   return `<h2>Durmuş saat</h2><p>Meydandaki saat kulesi gece durmuş. Sabah herkes geç kaldı; muhtarın <b>tapu toplantısı</b> ertelendi. Gece kulenin yakınında üç kişi vardı.</p><p class="muted">Mektup parçası: ${nf}/3 · Kanıt kartı: ${nc}</p>${CR.tip(tip)}<div class="row">${K.talkRow(TT())}</div>`}},
 kule:{dark:.35,sky:['#5a6080','#7a809a','#9aa0b0'],
  sound:()=>({ev:[['tick',1,1]]}),
  art:()=>sky+`<rect x="80" y="120" width="440" height="560" fill="#4a4a60"/>`+rng(0,5).map(i=>`<circle cx="${130+i*85}" cy="${640}" r="${30+(i%2)*14}" fill="none" stroke="${BRASS}" stroke-width="8" stroke-dasharray="6 6" opacity=".6"/>`).join(''),
  ui:()=>{const s=S(),o=P().ok,st=s.st;if(done('kule'))return clock(300,320,120,P().dt[0],P().dt[1],{num:1})+`<text x="300" y="500" text-anchor="middle" font-family="Inter" font-weight="800" font-size="22" fill="${CREAM}">Kule saati ${tStr(...P().dt)}'de durmuş</text>`;
   const Q=o[st.kq];let u=clock(300,280,120,Q.h,Q.m,{num:1});Q.opt.forEach(([h,m],i)=>u+=tile(55+i*125,450,110,66,tStr(h,m),{k:'ks:'+i,fs:24,ff:'Inter'}));return u+`<text x="300" y="560" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${CREAM}">${st.kq+1}/${o.length}</text>`},
  panel:()=>done('kule')?`<h2>Saat kulesi</h2><p>Kule saati <b>${tStr(...P().dt)}</b>'de durmuş. Mektup parçası Defter'inde.</p><div class="row">${CR.back}</div>`:
   `<h2>Saat kulesi</h2><p>Kulecinin eski saatleri duvarda. Her birinin gösterdiği saati oku.</p>${CR.tip('<b>Kısa</b> ibre saati, <b>uzun kırmızı</b> ibre dakikayı gösterir. Yelkovan 3\'te ise 15 geçe, 6\'da ise buçuk.')}<div class="row">${E.hintBtn('kule')}${CR.back}</div>`},
 firin:{dark:.1,sky:['#e0a870','#f0c890','#f8e8c8'],
  sound:()=>({drone:[174.6,220],ev:[['tick',2,3]]}),
  art:()=>sky+`<rect x="0" y="600" width="600" height="200" fill="#8a5a3a"/><path d="M120 600 Q300 360 480 600Z" fill="#6a3a2a"/><path d="M220 600 Q300 500 380 600Z" fill="#ff8a3a" opacity=".8"/>`,
  ui:()=>{const s=S(),o=P().sr,st=s.st;if(done('firin'))return '';let u='';
   o.ev.forEach((e,i)=>{const y=120+i*110,dn=st.fs.indexOf(i);u+=`<g data-k="fs:${i}" style="cursor:pointer"><rect x="40" y="${y}" width="520" height="92" rx="14" fill="${dn>=0?'#d8f0d8':CREAM}" stroke="${INK}" stroke-width="2"/>${clock(100,y+46,36,e.h,e.m)}<text x="160" y="${y+54}" font-family="Inter" font-weight="700" font-size="19" fill="${INK}">${e.t}</text>${dn>=0?`<text x="530" y="${y+58}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="28" fill="#2a7a4a">${dn+1}</text>`:''}</g>`});
   return u},
  panel:()=>done('firin')?`<h2>Fırın</h2><p>Nuri'nin gece defteri sıraya girdi. Mektup parçası Defter'inde.</p><div class="row">${CR.back}</div>`:
   `<h2>Fırın</h2><p>Fırıncı Nuri'nin gece notları karışmış. Saatlere bak ve olaylara <b>en erkenden en geçe</b> sırayla dokun.</p>${CR.tip('Hepsi aynı gece oldu: önce saati oku, sonra küçükten büyüğe sırala.')}<div class="row">${E.hintBtn('firin')}${CR.back}</div>`},
 postane:{dark:.08,sky:['#b0c0d8','#d0d8e4','#f0f0ec'],
  sound:()=>({ev:[['coo',3,6]]}),
  art:()=>sky+`<rect x="0" y="580" width="600" height="220" fill="#7a6a5a"/><rect x="80" y="160" width="440" height="420" fill="#c8b8a0"/>`+rng(0,6).map(i=>`<rect x="${110+(i%3)*135}" y="${190+Math.floor(i/3)*60}" width="110" height="44" fill="#a89878" stroke="#6a5a4a"/>`).join(''),
  ui:()=>{const s=S(),o=P().ek,st=s.st;if(done('postane'))return '';const w=o[st.pq];
   let u=`<rect x="70" y="340" width="460" height="100" rx="14" fill="${CREAM}" stroke="${INK}" stroke-width="2"/><text x="300" y="380" text-anchor="middle" font-family="Inter" font-weight="600" font-size="16" fill="${INK}">Bu mektup nereden geldi?</text><text x="300" y="422" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="32" fill="${INK}">${w} + ?</text>`;
   ['DEN','DAN','TEN','TAN'].forEach((v,i)=>u+=tile(55+i*125,480,110,70,'-'+v.toLocaleLowerCase('tr'),{k:'pe:'+v,fs:28}));return u+`<text x="300" y="590" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${CREAM}">${st.pq+1}/${o.length}</text>`},
  panel:()=>done('postane')?`<h2>Postane</h2><p>Mektuplar ayrıldı. Mektup parçası Defter'inde.</p><div class="row">${CR.back}</div>`:
   `<h2>Postane</h2><p>Postacı mektupları geldikleri yere göre ayırıyor. "Nereden?" sorusunun cevabı <b>ayrılma eki</b> alır.</p>${CR.tip('Bulunma ekindeki kural burada da geçerli: ince ünlü <b>-den</b>, kalın ünlü <b>-dan</b>; sert harften sonra <b>-ten/-tan</b>: kitap<b>tan</b>, köy<b>den</b>.')}<div class="row">${E.hintBtn('postane')}${CR.back}</div>`},
 ayar:{dark:.2,sky:['#5a6080','#7a809a','#9aa0b0'],
  sound:()=>({ev:[['tick',1,1]]}),
  art:()=>sky+`<rect x="80" y="100" width="440" height="600" fill="#4a4a60"/>`,
  ui:()=>{const s=S(),st=s.st;if(st.ah==null){st.ah=P().dt[0];st.am=P().dt[1]}const ok=done('ayar');let u=clock(300,290,140,ok?8:st.ah,ok?0:st.am,{num:1});if(ok)return u;
   u+=`<text x="300" y="480" text-anchor="middle" font-family="Inter" font-weight="800" font-size="20" fill="${CREAM}">Akrep</text><text x="300" y="580" text-anchor="middle" font-family="Inter" font-weight="800" font-size="20" fill="${CREAM}">Yelkovan</text>`;
   u+=tile(110,450,90,60,'−',{k:'ay:h-',fs:30})+tile(400,450,90,60,'+',{k:'ay:h+',fs:30})+tile(110,550,90,60,'−',{k:'ay:m-',fs:30})+tile(400,550,90,60,'+',{k:'ay:m+',fs:30})+tile(200,640,200,64,'Kur',{k:'ay:ok',fs:26,bg:'#d8f0d8'});return u},
  panel:()=>done('ayar')?`<h2>Saati kur</h2><p>Kule yeniden çalışıyor!</p><div class="row"><button class="btn pri" data-k="go:son">Muhtara haber ver</button></div>`:
   `<h2>Saati kur</h2><p>Muhtar tapu toplantısını bugün saat <b>8:00</b>'e aldı. Kule saatini 8:00'e ayarla, sonra <b>Kur</b>'a bas.</p><div class="row">${CR.back}</div>`},
 son:{noDark:1,sky:['#9ab8e0','#c8d8e8','#f8ecd8'],
  sound:()=>({drone:[261.6,329.6,392],ev:[['bell',2,4]]}),
  art:()=>sky+`<path d="M0 800 V620 H600 V800Z" fill="#8a8070"/>`+clock(300,200,60,8,0,{num:1})+CR.person('x',140,800,1.1,INK,GOLD)+CR.person(P().c===2?'cocuk1':'x',290,800,P().c===2?1.05:1.1,'#3a3050',GOLD)+CR.person('nazim',470,800,1,INK,GOLD),
  ui:()=>'',
  panel:()=>{const o=P();return `<h2>Kule çalışıyor!</h2><p>Saat 8'i vuruyor; muhtar tapuları saymaya başlıyor. <b>${VN[o.c]}</b> özür diliyor: "Mektubu kapıma biri bırakmıştı. Saati durdurursam bana bir tarla tapusu verecekti…" Mektubun altında yine o iki harf: <b>— U.</b></p><p>Öğretmen Nazım mektubu katlıyor: "Tapular… Bu işi ben araştırırım, sen dersine bak." Sesi biraz aceleci geliyor.</p>${CR.tip('Saat okumak ve olayları sıralamak, Kalfa vakalarındaki zaman bulmacalarında işine yarayacak.')}<div class="row"><button class="btn pri" data-k="end">Bölümü bitir</button></div>`}}
};

const CARDS_={
 iz:{t:'Kule merdivenindeki iz',x:o=>`Kulenin merdiveninde ${TRACE[o.c]} izi var.`,src:'Meydan (fener)',sup:{q1:o=>V[o.c]}},
 tanik:{t:'Pencereden gören',x:o=>`"Gece ${VA[o.c]} elinde fenerle kuleye girerken gördüm."`,src:'Bir komşu',sup:{q1:o=>V[o.c]}},
 yalan:{t:'Parmakla gösterme',x:o=>`"Gece ${VA[(o.c+1)%3]} meydanda dolaşırken gördüm."`,src:'Bir komşu',sup:{q1:o=>V[(o.c+1)%3]}},
 kadran:{t:'Durmuş kadran',x:o=>`Kule saati ${tStr(...o.dt)}'de durmuş.`,src:'Saat kulesi',sup:{q2:o=>tKey(o.dt)}},
 murekkep:{t:'Mavi mürekkep',x:o=>`Mektubun altındaki görünmez yazı: "Saati tam ${tStr(...o.dt)}'de durdur."`,src:'Defter (mavi cam)',sup:{q2:o=>tKey(o.dt)}}};
const QUESTIONS=[
 {id:'q1',q:'Saati kim durdurdu?',need:2,opts:()=>V.map((k,i)=>[k,VN[i]]),answer:o=>V[o.c],ok:'Doğru! İz ve tanık aynı kişiyi gösteriyor.',wrong:()=>'Merdivendeki ize bak: o iz kimin işinden gelir?'},
 {id:'q2',q:'Saat kaçta durduruldu?',need:2,opts:o=>o.dts.map(t=>[tKey(t),tStr(...t)]),answer:o=>tKey(o.dt),ok:'Doğru! Kadran ve görünmez yazı aynı saati söylüyor.',wrong:()=>'Kule saatinin durduğu yere ve mektubun altındaki görünmez yazıya bak.'}];

EK.add({...CR.base,
 id:'cirak7',title:'Çırak 7 · Durmuş Saat',start:'map',scenes,requires:'cirak6',
 thumb:`<rect width="80" height="80" fill="#8aa8d0"/><rect x="28" y="20" width="24" height="60" fill="#6a6a80"/>${clock(40,36,13,3,40)}`,
 blurb:'Saat kulesi gece durdu; sabahki tapu toplantısına kimse yetişemedi. Kim, saat kaçta?',region:'Köy meydanı, sabah',color:'#7a90c0',dark:.18,
 badges:[{id:'dakik',n:'Dakik',d:'Durmuş Saat\'i 5 dakikadan kısa sürede bitir.',g:'clock',t:s=>(s.final.ms||0)<300000}],
 opening:[{art:`<rect width="300" height="170" fill="#2a3050"/><rect x="130" y="30" width="40" height="140" fill="#4a4a60"/>${clock(150,60,16,2,15)}`,t:'Gece yarısını biraz geçe, meydandaki saat kulesi <b>sustu</b>.'},
  {art:`<rect width="300" height="170" fill="#c0d0e0"/>${CR.person('x',150,168,.7,INK,GOLD)}`,t:'Sabah herkes geç kaldı. Muhtarın sabah 8\'deki <b>tapu toplantısı</b> ertelendi.'},
  {art:`<rect width="300" height="170" fill="#e8e0d0"/>${CR.person('nazim',110,168,.7,INK,GOLD)}${CR.person('cirak',190,168,.62,INK,GOLD)}`,t:'Öğretmen Nazım: "Bugünkü ders: <b>zaman</b>. Saatleri oku, olayları sıraya koy."'}],
 fragments:['z1','z2','z3'],puzzles:['kule','firin','postane','q1','q2','ayar'],letterFr:['z1','z2','z3'],letterTitle:'Kapıya bırakılan mektup',
 startLenses:['mavi'],lenses:{mavi:{name:'Mavi cam',desc:'Mavi ışık görünmez mürekkebi gösterir.'}},inkLens:'mavi',
 onInk:()=>E.card('murekkep'),
 cards:CARDS_,questions:QUESTIONS,
 fixState:s=>{s.st.asked=s.st.asked||{};s.st.fs=s.st.fs||[]},
 secrets:{guvercin7:{name:'Güvercin',msg:'Kulenin saçağında uyuyan bir güvercin.'}},
 ranks:[[850,'Dakik Çırak'],[-1e9,'Çalışkan Çırak']],
 endText:'Saatleri okudun, olayları sıraladın ve kule saatini yeniden kurdun.',
 teaser:'Mektubun kâğıdında okulun damgası var: soluk bir mühür, "Köy Okulu".',
 next:'Güvercin Postası',
 generate(R){const o={};o.c=R.int(3);
  o.dts=R.shuffle([[1,15],[2,30],[3,45],[4,15],[2,45],[1,30]]).slice(0,3);o.dt=o.dts[R.int(3)];
  o.ok=rng(0,3).map(()=>{const h=1+R.int(12),m=5*R.int(12);const key=([a,b])=>a+':'+b;const opts=[[h,m]];const add=t=>{t=[((t[0]-1+12)%12)+1,(t[1]+60)%60];if(!opts.some(x=>key(x)===key(t)))opts.push(t)};
   if(m%5===0&&m/5>=1&&m/5<=12&&h*5<60)add([m/5,h*5]);add([h,(m+15)%60]);add([h%12+1,m]);add([h,(m+30)%60]);add([(h+10)%12+1,m]);const sh=R.shuffle(opts.slice(0,4));return {h,m,opt:sh,a:sh.findIndex(t=>key(t)===key([h,m]))}});
  {const EV=['Ekmekler fırına girdi','Bekçi meydanı dolaştı','Kedi fırına girdi','Un çuvalı açıldı','Kuledeki çan sustu','Yağmur başladı','Fırının bacası tüttü'];const ts=R.shuffle(rng(0,23)).slice(0,4).map(x=>[1+Math.floor(x/4),(x%4)*15]);const ev=R.shuffle(EV).slice(0,4).map((t,i)=>({t,h:ts[i][0],m:ts[i][1]}));
   const ord=rng(0,4).sort((a,b)=>(ev[a].h*60+ev[a].m)-(ev[b].h*60+ev[b].m));o.sr={ev,ord}}
  o.ek=R.shuffle(WORDS).slice(0,4);
  o.izp=R.pick([[230,560],[380,570],[200,520],[420,530]]);
  return CR.ltr(R,o)},
 freshState:()=>({coach:{},kq:0,fs:[],pq:0,asked:{}}),
 letter:()=>['"Bu gece kuleye çık; kapı açık olacak."','"Saati durdur, sabah kimse toplantıya yetişmesin."','"Karşılığında bir tarla tapusu senin. — U."'],
 ink:o=>`Saati tam ${tStr(...o.dt)}'de durdur.`,
 evidence:()=>'',
 hints:{kule:o=>{const Q=o.ok[Math.min(S().st.kq,2)];return `Saat ${tStr(Q.h,Q.m)}.`},firin:o=>`Sıra: ${o.sr.ord.map(i=>o.sr.ev[i].t).join(' → ')}.`,
  postane:o=>{const w=o.ek[Math.min(S().st.pq,3)];return `${w}${ekOf(w)}.`},
  pano:'Kim için merdivendeki iz ve pencereden gören komşu. Saat için durmuş kadran ve mavi mürekkep. Parmakla gösteren seni yanıltabilir.'},
 actions:{ks:kTap,fs:fTap,pe:pTap,ay:aTap,talk:b=>K.talk(+b,TT()),ask:b=>K.ask(b,TT())}
});
})();
