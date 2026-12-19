// Usta 2 · Lonca Arşivi, Dosya 2: Çalmayan Çan. Maden kasabası, kasım ikindisi.
// Otuz yıl önce ocağın tavanı çöktü; uyarı çanı çalmadı. Dün gece tokmağı olmayan çan kendiliğinden bir kez çaldı.
// Bulmacalar: dişli çarklar, ses olayları, yalancıyı bulma, takvim hesabı; final: çanları kancalar arasında taşıma.
(()=>{
const E=EK,SFX=E.SFX,K=E.kit,rng=K.rng,U=EK.usta;
const S=()=>E.S,P=()=>E.P;
const {INK,PARCH,GOLD,OX,TEAL}=U,COAL='#2a2a30',RUST='#a0603a';
const sky=`<rect width="600" height="800" fill="url(#sky)"/>`,tile=U.tile,back=U.back,bad=U.bad;
const V=['kazim','saadet','tahsin','leman'],VN=['Madenci başı Kâzım','Çan bekçisi Saadet','Ocak sahibi Tahsin Bey','Muhasebeci Leman'],VS=['Kâzım','Saadet','Tahsin Bey','Leman'],VA=["Kâzım'ı","Saadet'i","Tahsin Bey'i","Leman'ı"];
const TRACE=['kömür tozlu çizme izi','çan ipinin kenevir lifi','ocak mührünün mum damlası','mürekkepli bir bordro köşesi'];
const CONF=['Vardiyayı ben topladım; çan çalarsa herkes öğrenirdi','Tokmağı ben söktüm; bana para verdiler','Yasak vardiyayı ben istedim; tokmağı söktürdüm','Bordroyu ben düzelttim, tokmağı da ben sakladım'];
const HIDES=['galeri','kantar','baca','kuyu'],HN={galeri:'Eski galeri',kantar:'Kantar evi',baca:'Havalandırma bacası',kuyu:'Su kuyusu'};
const HL={galeri:'eski galeride',kantar:'kantar evinde',baca:'havalandırma bacasında',kuyu:'su kuyusunda'},HP={galeri:'eski galeri',kantar:'kantar evi',baca:'havalandırma bacası',kuyu:'su kuyusu'};
const head=['<path d="M-18 -110 H18 L14 -124 H-14Z" fill="#1c2430"/><circle cx="0" cy="-118" r="4" fill="#ffe08a"/>','<path d="M-17 -100 Q0 -122 17 -100 L20 -84 L-20 -84Z" fill="#1c2430"/>','<path d="M-20 -112 H20 V-116 H-20Z M-12 -116 V-130 H12 V-116" fill="#1c2430"/>','<circle cx="0" cy="-118" r="9" fill="#1c2430"/>'];

// ---------- dişliler ----------
const TEETH=[8,10,12,15,16,20,24,30,40];
function dTap(i){const s=S(),o=P().dl,st=s.st;if(s.done.disli)return;const Q=o[st.dq];if(+i!==Q.a)return bad('Birbirine geçen çarklar ters yöne döner. Aradaki çarklar oranı değiştirir mi? Diş sayılarına bak.'),E.renderUI();
 SFX.good();st.dq++;if(st.dq>=o.length){s.done.disli=1;E.pts(100,300,300);E.gain(['p1'],'Çarklar sağlam. Çan, gece vardiyasının bittiği saate kurulmuş: o gece ocakta çalışan vardı!');E.card('disli',1);return E.render()}E.renderUI()}
function gearArt(x,y,r,t,col,rot){const pts=[];for(let k=0;k<t*2;k++){const a=k/(t*2)*Math.PI*2+rot,rr=k%2?r:r+Math.max(4,r*.14);pts.push(`${(x+Math.cos(a)*rr).toFixed(1)},${(y+Math.sin(a)*rr).toFixed(1)}`)}
 return `<polygon points="${pts.join(' ')}" fill="${col}" stroke="${INK}" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="${r*.35}" fill="${PARCH}" stroke="${INK}"/><text x="${x}" y="${y+5}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="${Math.max(14,r*.32)}" fill="${INK}">${t}</text>`}

// ---------- ses olayları ----------
const SO=[['yumusama','Yumuşama'],['dusme','Ünlü düşmesi'],['tureme','Ünsüz türemesi'],['daralma','Ünlü daralması'],['benzesme','Ünsüz benzeşmesi'],['kaynastirma','Kaynaştırma']];
const SOP=[['kitap + ı','kitabı','yumusama'],['ağaç + a','ağaca','yumusama'],['renk + i','rengi','yumusama'],['dolap + ı','dolabı','yumusama'],
 ['ağız + ı','ağzı','dusme'],['burun + u','burnu','dusme'],['oğul + u','oğlu','dusme'],['gönül + ü','gönlü','dusme'],
 ['hak + ı','hakkı','tureme'],['his + i','hissi','tureme'],['zan + ı','zannı','tureme'],['şık + ı','şıkkı','tureme'],
 ['başla + yor','başlıyor','daralma'],['ara + yor','arıyor','daralma'],['bekle + yor','bekliyor','daralma'],['oyna + yor','oynuyor','daralma'],
 ['taş + cı','taşçı','benzesme'],['kitap + da','kitapta','benzesme'],['yap + dı','yaptı','benzesme'],['süt + cü','sütçü','benzesme'],
 ['oku + an','okuyan','kaynastirma'],['kapı + ı','kapıyı','kaynastirma'],['su + u','suyu','kaynastirma'],['iki + er','ikişer','kaynastirma']];
function sTap(k){const s=S(),o=P().so,st=s.st;if(s.done.ses)return;const Q=o[st.sq];if(k!==Q[2])return bad(`${Q[1]}: bu ses olayı değil. Kelimede ne değişti: harf mi yumuşadı, düştü mü, çiftlendi mi, ünlü mü daraldı?`),E.renderUI();
 SFX.good();st.sq++;if(st.sq>=o.length){s.done.ses=1;E.pts(100,300,300);E.gain(['p2'],'Defter düzeldi. Satır aralarında silinmiş bir kayıt belirdi.');E.card('defter',1);return E.render()}E.renderUI()}

// ---------- yalancı ----------
const MN=['Cemşit','Davut','Efe','Faruk'];
const stTxt=(x,i)=>({in:()=>`"Tokmak ${HL[x[1]]}."`,notin:()=>`"Tokmak ${HL[x[1]]} değil."`,liar:()=>`"${MN[x[1]]} yalan söylüyor."`,truth:()=>`"${MN[x[1]]} doğru söylüyor."`})[x[0]]();
const stTrue=(x,p,l)=>x[0]==='in'?p===x[1]:x[0]==='notin'?p!==x[1]:x[0]==='liar'?l===x[1]:l!==x[1];
function yTap(i){const s=S(),o=P().yl,st=s.st;if(s.done.yalan)return;i=+i;if(i!==o.l){st.ybad.push(i);return bad(`${MN[i]} yalancıysa öbür üç söz birlikte doğru olamaz. Her birini yalancı sayıp dene.`),E.renderUI()}
 s.done.yalan=1;E.pts(100,300,300);E.gain(['p3'],`Yalancı ${MN[o.l]}! Doğru söyleyen üçüne göre tokmak ${HL[P().hide]}.`);E.card('yalanci',1);E.render()}

// ---------- takvim ----------
const GUN=['Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi','Pazar'];
function tTap(i){const s=S(),o=P().tk,st=s.st;if(s.done.takvim)return;const Q=o.q[st.tq];if(+i!==Q.a)return bad('Haftada 7 gün var: gün farkını 7\'ye böl, kalanı say.'),E.renderUI();
 SFX.good();st.tq++;if(st.tq>=o.q.length){s.done.takvim=1;E.pts(100,300,300);E.card('takvim');SFX.good();return E.render()}E.renderUI()}

// ---------- final: çanlar (Hanoi) ----------
const NB=5,HX=[130,300,470];
const hkey=a=>a.join('');
function hSolve(start){const goal='2'.repeat(NB),prev=new Map([[hkey(start),null]]);let q=[start];if(hkey(start)===goal)return [];
 while(q.length){const nq=[];for(const a of q){const top=[0,1,2].map(h=>{for(let d=0;d<NB;d++)if(a[d]===h)return d;return 99});
  for(let f=0;f<3;f++)for(let t=0;t<3;t++){if(f===t||top[f]===99||top[f]>top[t])continue;const n=[...a];n[top[f]]=t;const k=hkey(n);if(prev.has(k))continue;prev.set(k,[hkey(a),f,t]);
   if(k===goal){const path=[];let z=k;while(prev.get(z)){const [pk,ff,tt]=prev.get(z);path.unshift([ff,tt]);z=pk}return path}nq.push(n)}}q=nq}return null}
function hTap(h){const s=S(),st=s.st;if(s.done.final)return;h=+h;const top=x=>{for(let d=0;d<NB;d++)if(st.hb[d]===x)return d;return 99};
 if(st.hs==null){if(top(h)===99)return;st.hs=h;SFX.click();return E.renderUI()}
 const f=st.hs;st.hs=null;if(f===h)return E.renderUI();if(top(f)>top(h)){SFX.bad();E.toast('Büyük çan küçüğün üstüne asılamaz.');return E.renderUI()}
 st.hb[top(f)]=h;st.hm++;SFX.tone(220+top(h)*60,.25,'sine',.05);if(st.hb.every(x=>x===2)){s.done.final=1;E.pts(100,300,400);SFX.good();E.render();setTimeout(()=>E.go('son'),1600);return}E.renderUI();E.panel()}

const PL=[['disli','Çan kulesi',150,300],['ses','Maden defteri',450,300],['yalan','Madenciler',150,520],['takvim','Muhasebe odası',450,520]];
const T=U.talk(VS,VN,VA,['Ocağın ağzındaydım, kazadan sonra yardım taşıdım.','Kulübemdeydim; ipi çektim, ses çıkmadı.','Konaktaydım, haberi sabah aldım.','Hesapları kapatıp eve gittim.'],
 [{id:'kaza',q:'Kaza nasıl oldu?',a:'Tavan çöktü. Çan çalsaydı yarım saat önce çıkardık. Çan bekçisi uyuyordu diyorlar.',card:'uyku'},{id:'ip',q:'Çan neden çalmadı?',a:'İpi çektim, ses çıkmadı! Tokmak yerinde yoktu. Ben uyumuyordum.'},
  {id:'sigorta',q:'Ocak sigortalı mıydı?',a:'Elbette. Kazadan sonra sigorta her şeyi ödedi, kimse zarar görmedi.',card:'sigorta'},{id:'bordro',q:'O ayın bordrosunda ne vardı?',a:'Hatırlamıyorum… Bordrolar çoktan yakıldı.'}],k=>HP[k],'çan kulesinin dibinde tartışıyordu');

const ZONES=[
 {t:'Kasaba meydanı',art:()=>`${rng(0,7).map(i=>`<path d="M${i*90} 800 V${520+(i%3)*30} L${i*90+40} ${490+(i%3)*30} L${i*90+80} ${520+(i%3)*30} V800Z" fill="#1c1a1c"/><rect x="${i*90+50}" y="${470+(i%3)*30}" width="12" height="40" fill="#1c1a1c"/><rect x="${i*90+28}" y="${560+(i%3)*30}" width="16" height="18" fill="#ffd27a" opacity=".5"/>`).join('')}<g transform="translate(300,300)"><path d="M-36 200 V-60 H36 V200" fill="#2a2426"/><path d="M-46 -60 L0 -120 L46 -60Z" fill="#1c1a1c"/><path d="M-16 -40 Q-16 -62 0 -64 Q16 -62 16 -40Z" fill="${GOLD}"/></g>`},
 {t:'Ocak ağzı',art:()=>`<path d="M0 300 L150 200 L330 260 L470 190 L600 250 V800 H0Z" fill="#2a2a30"/><path d="M200 800 V520 Q300 400 400 520 V800Z" fill="#050506" stroke="#6a4a2a" stroke-width="14"/><path d="M230 800 L290 560 M370 800 L310 560" stroke="#8a8a90" stroke-width="5"/>${rng(0,6).map(i=>`<path d="M${240+i*4} ${780-i*40} H${360-i*4}" stroke="#5a4a3a" stroke-width="4"/>`).join('')}<g transform="translate(110,700)"><path d="M-40 0 L-34 -40 H34 L40 0Z" fill="#3a3030"/><circle cx="-22" cy="6" r="9" fill="#1a1a1a"/><circle cx="22" cy="6" r="9" fill="#1a1a1a"/></g>`},
 {t:'Yeraltı galerisi',art:()=>`<rect width="600" height="800" fill="#0c0a08"/>${rng(0,5).map(i=>{const s=1-i*.17,w=520*s,h=560*s;return `<path d="M${300-w/2} ${800-(800-300)*(1-s)} V${800-h} H${300+w/2} V${800-(800-300)*(1-s)}" fill="none" stroke="#6a4a2a" stroke-width="${18*s}"/>`}).join('')}<circle cx="300" cy="480" r="10" fill="#ffe08a" opacity=".5"/>`}];
const scenes={
 map:{dark:.14,sky:['#d89060','#ecb888','#f8dcb0'],
  sound:()=>({drone:[82.4,123.5],ev:[['drip',3,7],['creak',6,11],['bell',12,20]]}),
  hid:()=>[U.iz(),{id:'kanarya',x:540,y:150,kind:'secret',art:`<g transform="translate(540,150)"><rect x="-16" y="-20" width="32" height="34" rx="4" fill="none" stroke="${GOLD}" stroke-width="2"/><ellipse cx="0" cy="2" rx="8" ry="6" fill="#ffd84a"/></g>`},{id:'yagu3',x:60,y:760,kind:'oil',art:K.oil(60,760)}],
  art:()=>sky+`<path d="M0 260 L120 150 L240 230 L380 120 L520 210 L600 170 V640 H0Z" fill="${COAL}"/><g transform="translate(520,250)"><path d="M-30 0 V-90 H30 V0" fill="#3a3030"/><path d="M-20 -90 Q0 -120 20 -90" fill="${RUST}"/></g><rect x="0" y="640" width="600" height="160" fill="#1c1a1c"/>`,
  ui:U.mapUI(PL,HN),
  panel:U.mapPanel('Maden kasabası',PL,T,'Otuz yıl önce bir kasım gecesi ocağın tavanı çöktü. Uyarı çanı <b>çalmadı</b>; madenciler son anda çıktı. Dün gece yarısı, tokmağı olmayan çan kendiliğinden bir kez çaldı.',HL)},
 disli:{dark:.1,sky:['#b88060','#d0a07c','#e8c4a0'],sound:()=>({ev:[['tick',.8,1]]}),
  hid:()=>[{id:'lamba',x:560,y:110,kind:'secret',art:`<g transform="translate(560,110)"><rect x="-8" y="-14" width="16" height="22" rx="3" fill="#ffd27a" stroke="${INK}"/><path d="M-6 -14 Q0 -24 6 -14" stroke="${INK}" fill="none"/></g>`}],
  art:()=>sky+`<rect x="30" y="140" width="540" height="420" rx="10" fill="#2a2420" stroke="#5a4a3a" stroke-width="4"/>`,
  ui:()=>{const s=S(),o=P().dl,st=s.st;if(s.done.disli)return `<text x="300" y="340" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="22" fill="${PARCH}">Çan çarkı gece vardiyası saatine kurulu</text>`;
   const Q=o[st.dq];let u='';const R_=g=>16+g.t*1.45,tot=Q.g.reduce((a,g)=>a+2*R_(g)+6,0)-6,sc=Math.min(1,500/tot);let x=300-tot*sc/2;
   Q.g.forEach((g,i)=>{const r=R_(g)*sc;x+=r;u+=gearArt(x,330,r,g.t,i===0?GOLD:i===Q.g.length-1?'#c88a6a':'#8a7a6a',i*.25);x+=r+6*sc});
   u+=`<foreignObject x="50" y="430" width="500" height="120"><div xmlns="http://www.w3.org/1999/xhtml" style="font:600 17px/1.35 Inter,sans-serif;color:${PARCH};text-align:center">${Q.txt}</div></foreignObject>`;
   Q.opt.forEach((t,i)=>u+=tile(40+(i%2)*270,580+Math.floor(i/2)*80,250,66,t,{k:'dt:'+i,fs:18,ff:'Inter'}));return u+`<text x="300" y="770" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${PARCH}">${st.dq+1}/${o.length}</text>`},
  panel:()=>S().done.disli?`<h2>Çan kulesi</h2><p>Çarklar sağlam; biri yalnızca tokmağı sökmüş. Saat çarkı ise gece vardiyasının bittiği saate kurulu: o gece ocakta çalışan vardı.</p><div class="row">${back}</div>`:
   `<h2>Çan kulesi</h2><p>Çanın saat düzeneği. Soldaki altın çark verilen yönde döner. Birbirine geçen çarklar <b>ters yöne</b> döner; çarkın üstündeki sayı diş sayısıdır. Son çark kaç tur, hangi yöne döner?</p><div class="row">${E.hintBtn('disli')}${back}</div>`},
 ses:{dark:.1,sky:['#a88468','#c4a080','#e0c4a0'],sound:()=>({drone:[110,164.8],ev:[['tick',5,9]]}),
  hid:()=>[{id:'kask',x:520,y:200,kind:'secret',lens:'mavi',art:`<g transform="translate(520,200)"><path d="M-18 6 Q-18 -16 0 -16 Q18 -16 18 6Z" fill="#7ab0ff"/><circle cx="0" cy="-8" r="4" fill="#fff"/></g>`}],
  art:()=>sky+`<rect x="40" y="140" width="520" height="300" rx="8" fill="${PARCH}" stroke="#8a6a4a" stroke-width="3"/>`,
  ui:()=>{const s=S(),o=P().so,st=s.st;if(s.done.ses)return `<text x="300" y="260" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="19" fill="${INK}">"14 Kasım gecesi: 12 kişi, ikinci vardiya."</text><text x="300" y="300" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="16" fill="${OX}">(silinmiş, deftere yazılmamış)</text>`;
   const Q=o[st.sq];let u=`<text x="300" y="230" text-anchor="middle" font-family="Georgia,serif" font-size="34" fill="${INK}">${Q[0]}</text><text x="300" y="300" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="40" fill="${TEAL}">→ ${Q[1]}</text><text x="300" y="400" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${INK}">${st.sq+1}/${o.length} · Hangi ses olayı?</text>`;
   SO.forEach(([k,n],i)=>u+=tile(40+(i%2)*270,470+Math.floor(i/2)*84,250,68,n,{k:'so:'+k,fs:19,ff:'Inter'}));return u},
  panel:()=>S().done.ses?`<h2>Maden defteri</h2><p>Islanıp bozulan kayıtlar düzeldi. Satır aralarında silinmiş bir kayıt: <i>"14 Kasım gecesi: 12 kişi, ikinci vardiya."</i> Resmî defterde o gece ocak kapalı görünüyor.</p><div class="row">${back}</div>`:
   `<h2>Maden defteri</h2><p>Kâtip kelimeleri hep eksik yazmış. Her satırda bir kelimeye ek gelince ne oluyor? <b>Ses olayını</b> seç. Usta dosyası: yanlış −${U.PEN}.</p><div class="row">${E.hintBtn('ses')}${back}</div>`},
 yalan:{dark:.18,sky:['#7a5a44','#9a7656','#b8946c'],sound:()=>({drone:[98,146.8],ev:[['drip',2,5]]}),
  hid:()=>[{id:'yagu4',x:540,y:760,kind:'oil',art:K.oil(540,760)}],
  art:()=>sky+`<rect x="0" y="600" width="600" height="200" fill="#1c1814"/>`,
  ui:()=>{const s=S(),o=P().yl,st=s.st,ok=s.done.yalan;let u='';
   o.st.forEach((x,i)=>{const y=215+i*104,b=st.ybad.includes(i),L=ok&&i===o.l;u+=`<g ${ok?'':`data-k="yl:${i}" style="cursor:pointer"`} opacity="${b?.4:1}">${U.person(80,y+96,.62,L?OX:'#c8b898',`<path d="M-18 -110 H18 L14 -124 H-14Z" fill="${INK}"/><circle cx="0" cy="-118" r="4" fill="#ffe08a"/>`)}<rect x="130" y="${y}" width="430" height="88" rx="10" fill="${L?'#f8dcd4':PARCH}" stroke="${L?OX:'#8a6a4a'}" stroke-width="${L?3:1.5}"/><text x="146" y="${y+26}" font-family="Inter" font-weight="800" font-size="16" fill="${TEAL}">${MN[i]}${L?' · YALANCI':''}</text><foreignObject x="146" y="${y+32}" width="406" height="54"><div xmlns="http://www.w3.org/1999/xhtml" style="font:italic 18px/1.3 Georgia,serif;color:${INK}">${stTxt(x,i)}</div></foreignObject></g>`});
   return u},
  panel:()=>S().done.yalan?`<h2>Madenciler</h2><p>Yalancı ${MN[P().yl.l]}. Doğru söyleyen üçüne göre tokmak <b>${HL[P().hide]}</b>.</p><div class="row">${back}</div>`:
   `<h2>Madenciler</h2><p>O gece ocakta çalışan dört madenci tokmağın nerede olduğunu biliyor. Ama <b>tam biri yalan söylüyor</b>. Yalancıya dokun.</p><div class="row">${E.hintBtn('yalan')}${back}</div>`},
 takvim:{dark:.1,sky:['#c09470','#d8b08c','#ecd0ac'],sound:()=>({ev:[['tick',1,1]]}),
  hid:()=>[{id:'cuzdan',x:70,y:200,kind:'secret',art:`<g transform="translate(70,200)"><rect x="-16" y="-10" width="32" height="20" rx="3" fill="#6a3a2a"/><circle cx="10" cy="0" r="3" fill="${GOLD}"/></g>`,}],
  art:()=>sky+`<rect x="90" y="200" width="420" height="230" rx="6" fill="${PARCH}" stroke="#8a6a4a" stroke-width="3"/><rect x="90" y="200" width="420" height="50" fill="${OX}"/>`,
  ui:()=>{const s=S(),o=P().tk,st=s.st;if(s.done.takvim)return `<text x="300" y="234" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="22" fill="${PARCH}">KASIM</text><foreignObject x="110" y="270" width="380" height="150"><div xmlns="http://www.w3.org/1999/xhtml" style="font:600 18px/1.35 Inter,sans-serif;color:${INK};text-align:center">Kulenin anahtar defterine kaza gecesi son imzayı atan: <b>${VN[P().c]}</b></div></foreignObject>`;
   const Q=o.q[st.tq];let u=`<text x="300" y="234" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="22" fill="${PARCH}">Kaza: ${o.d0} ${o.m0} ${GUN[o.w0]}</text><foreignObject x="110" y="266" width="380" height="160"><div xmlns="http://www.w3.org/1999/xhtml" style="font:600 19px/1.35 Inter,sans-serif;color:${INK};text-align:center">${Q.txt}</div></foreignObject>`;
   GUN.forEach((g,i)=>u+=tile(30+(i%4)*137,470+Math.floor(i/4)*84,127,66,g,{k:'tg:'+i,fs:17,ff:'Inter'}));return u+`<text x="300" y="660" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${PARCH}">${st.tq+1}/${o.q.length}</text>`},
  panel:()=>S().done.takvim?`<h2>Muhasebe odası</h2><p>Defterler gün gün tutmuyor; ama kulenin anahtar defteri tutuyor: kaza gecesi çan kulesine son giren <b>${VN[P().c]}</b>.</p><div class="row">${back}</div>`:
   `<h2>Muhasebe odası</h2><p>Duvardaki takvim kaza gününde açık kalmış. Defterlerdeki kayıtların hangi güne düştüğünü bul; anahtar defterinin doğru sayfası ancak öyle açılır.</p><div class="row">${E.hintBtn('takvim')}${back}</div>`},
 raf:{dark:.28,sky:['#4a3a2e','#64503e','#806450'],sound:()=>({drone:[82.4,110],ev:[['drip',3,6]]}),
  art:()=>sky+`<rect x="40" y="200" width="520" height="16" fill="#5a4a3a"/>${HX.map(x=>`<rect x="${x-6}" y="210" width="12" height="40" fill="#5a4a3a"/>`).join('')}<rect x="0" y="640" width="600" height="160" fill="#1c1814"/>`,
  ui:()=>{const s=S(),st=s.st;let u='';HX.forEach((x,h)=>{const sel=st.hs===h,ds=rng(0,NB).filter(d=>st.hb[d]===h).sort((a,b)=>b-a);
   u+=`<g data-k="hn:${h}" style="cursor:pointer"><rect x="${x-80}" y="230" width="160" height="380" fill="${sel?'#ffffff14':'transparent'}" rx="10"/><path d="M${x} 250 V${600}" stroke="#8a7a6a" stroke-width="5"/>`;
   ds.forEach((d,j)=>{const w=44+d*18,y=580-j*58;u+=`<path d="M${x-w/2} ${y} Q${x-w/2} ${y-46} ${x} ${y-50} Q${x+w/2} ${y-46} ${x+w/2} ${y}Z" fill="${['#e8c060','#d8a840','#c08a30','#a06a2a','#80502a'][d]}" stroke="${INK}" stroke-width="2"/><circle cx="${x}" cy="${y+4}" r="5" fill="${INK}"/>`});
   u+=`<text x="${x}" y="640" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="18" fill="${PARCH}">${['A','B','C'][h]}</text></g>`});return u},
  panel:()=>{const s=S();return `<h2>${HN[P().hide]}</h2><p>Tokmak burada, ama kulenin beş çanı yere indirilip kancalara karışık asılmış. Hepsini <b>C kancasına</b> taşı: bir kancaya, sonra ötekine dokun. Büyük çan küçüğün üstüne asılamaz.</p><p class="muted">Hamle: ${s.st.hm}</p><div class="row">${E.hintBtn('final')}</div>`}},
 son:{noDark:1,sky:['#3a3434','#8a6a5a','#e0a878'],sound:()=>({drone:[130.8,164.8,196],ev:[['bell',2,4]]}),
  art:()=>sky+`<path d="M0 420 L140 300 L300 380 L460 280 L600 360 V800 H0Z" fill="${COAL}"/>`+U.person(140,800,.95,OX,head[P().c])+rng(0,4).filter(i=>i!==P().c).map((i,j)=>U.person(300+j*90,800,.8,'#8a7a6a',head[i])).join(''),ui:()=>'',
  panel:()=>{const o=P();return `<h2>Çan yeniden çaldı</h2><p>Tokmak yerine takıldı. <b>${VN[o.c]}</b> otuz yıl sonra konuşuyor: "${CONF[o.c]}. O gece ikinci vardiya yasaktı; çan çalsaydı herkes öğrenecekti."</p><p>Çanın içinde katlanmış bir kâğıt: <i>"Otuz yıl sustu, artık konuşsun."</i> Dün gece çanı çalan, o gece ocaktan son çıkan madencinin torunuymuş.</p><div class="row"><button class="btn pri" data-k="end">Dosyayı kapat</button></div>`}}
};

const CARDS_={...U.cards(V,VS,VA,k=>HP[k],'çan kulesinin dibinde tartışıyordu'),
 iz:{t:'Kule kapısındaki iz',x:o=>`Kule kapısının eşiğinde, kırmızı ışıkta: ${TRACE[o.c]}.`,src:'Harita (kırmızı cam)',sup:{q1:o=>V[o.c]}},
 takvim:{t:'Anahtar defteri',x:o=>`Kaza gecesi çan kulesine son giren: ${VN[o.c]}.`,src:'Muhasebe odası',sup:{q1:o=>V[o.c]}},
 disli:{t:'Kurulmuş çark',x:'Çan, gece vardiyasının bittiği saate kurulmuş: o gece ocakta çalışan vardı.',src:'Çan kulesi',sup:{q2:'yasak'}},
 defter:{t:'Silinmiş kayıt',x:'"14 Kasım gecesi: 12 kişi, ikinci vardiya." Resmî defterde ocak kapalı.',src:'Maden defteri',sup:{q2:'yasak'}},
 mektup:{t:'Kulübedeki not',x:'"Çan susarsa kimse bilmez. Gece vardiyası deftere yazılmayacak."',src:'Defter',sup:{q2:'yasak'}},
 yalanci:{t:'Madencilerin sözü',x:o=>`Yalancıyı ayırınca: tokmak ${HL[o.hide]}.`,src:'Madenciler',sup:{q3:o=>o.hide}},
 murekkep:{t:'Görünmez satır',x:o=>`Notun altında mavi ışıkta: "Tokmak ${HL[o.hide]}."`,src:'Defter (mavi cam)',sup:{q3:o=>o.hide}},
 uyku:{t:'"Bekçi uyuyordu"',x:'Kâzım: "Çan bekçisi uyuyordu diyorlar."',src:'Madenci başı Kâzım',sup:{q1:'saadet'}},
 sigorta:{t:'Sigorta',x:'Tahsin Bey: "Kazadan sonra sigorta her şeyi ödedi."',src:'Ocak sahibi Tahsin Bey',sup:{q2:'para'}}};
const QUESTIONS=[
 {id:'q1',q:'Çanın tokmağını kim söktürdü ya da söktü?',need:3,opts:()=>V.map((k,i)=>[k,VN[i]]),answer:o=>V[o.c],ok:'Doğru. Üç kanıt aynı kişiyi gösteriyor.',wrong:()=>'Kuleye son kim girdi, eşikte kimin izi var, tanık kimi duydu?'},
 {id:'q2',q:'Neden?',need:2,opts:()=>[['yasak','Yasak gece vardiyasını gizlemek'],['para','Sigorta parası almak'],['intikam','Çan bekçisinden intikam almak'],['kaza','Tokmak kendiliğinden düştü']],answer:()=>'yasak',ok:'Doğru. Çan çalsaydı yasak vardiya ortaya çıkacaktı.',
  wrong:a=>({para:'Sigortayı anlatan kim, neden anlatıyor?',intikam:'"Bekçi uyuyordu" lafı bir dedikodu.',kaza:'Çarklar sağlam; tokmak sökülmüş.'})[a]},
 {id:'q3',q:'Tokmak nerede?',need:2,opts:()=>HIDES.map(k=>[k,HN[k]]),answer:o=>o.hide,ok:'Yer belli. Atlasın son sayfasındaki kapıya dokun.',wrong:()=>'Gece görülen ışık mı, madencilerin sözü ve görünmez satır mı?'}];

EK.add(U.make({ground:'#2a1a12',...U.base,PL,HN,zones:ZONES,gate:'gocuk',mark:'can',crea:'ruh',
 id:'usta2',title:'Usta 2 · Çalmayan Çan',scenes,requires:'usta1',
 thumb:`<rect width="80" height="80" fill="#e8a870"/><path d="M0 50 L20 34 L40 46 L60 30 L80 42 V80 H0Z" fill="#2a1a12"/><path d="M28 40 Q28 18 40 16 Q52 18 52 40Z" fill="${GOLD}" stroke="#1c2430"/><circle cx="40" cy="44" r="4" fill="${OX}"/>`,
 blurb:'Lonca Arşivi, ikinci dosya. Otuz yıl önce maden ocağı çöktüğünde uyarı çanı çalmadı. Dün gece tokmağı olmayan çan kendiliğinden çaldı.',
 region:'Maden kasabası, kasım ikindisi',color:'#a0603a',dark:.14,
 badges:[{id:'canci',n:'Çancı',d:'Çalmayan Çan\'da çanları en az hamleyle taşı.',g:'three',t:s=>s.st.hm<=P().hn.min}],
 opening:[{art:`<rect width="300" height="170" fill="#141418"/><path d="M0 120 L80 60 L160 100 L240 50 L300 80 V170 H0Z" fill="#2a2a30"/><path d="M200 70 Q200 40 220 38 Q240 40 240 70Z" fill="${GOLD}"/>`,t:'Lonca Arşivi\'nin ikinci dosyası bir maden kasabasından. Otuz yıl önce bir kasım gecesi ocağın tavanı çöktü; <b>uyarı çanı çalmadı</b>.'},
  {art:`<rect width="300" height="170" fill="#24242c"/><path d="M130 50 Q130 20 150 18 Q170 20 170 50Z" fill="${GOLD}" stroke="#000"/><text x="150" y="110" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="22" fill="${PARCH}">DONG</text>`,t:'Madenciler son anda çıktı; kimse ölmedi. Ama çanın <b>tokmağı</b> sökülmüştü. Dün gece yarısı, tokmağı olmayan çan kendiliğinden bir kez çaldı.'},
  {art:`<rect width="300" height="170" fill="#24242c"/>${rng(0,4).map(i=>U.person(60+i*60,168,.55,'#e8dcc0',head[i])).join('')}`,t:'O geceyi bilen dört kişi hâlâ kasabada. Ama kasabada herkes bir şey saklıyor.'}],
 puzzles:['disli','ses','yalan','takvim','q1','q2','q3','final'],letterTitle:'Kulübedeki not',
 cards:CARDS_,questions:QUESTIONS,
 secrets:{kanarya:{name:'Maden kanaryası',msg:'Eski bir kafeste madencilerin kanaryası.'},kask:{name:'Eski kask',msg:'Mavi ışıkta defterin yanında bir madenci kaskı.'},lamba:{name:'Karbür lambası',msg:'Kulenin kirişinde asılı eski bir madenci lambası.'},cuzdan:{name:'Unutulmuş cüzdan',msg:'İçinde otuz yıllık bir maaş pusulası: +1 ateş böceği.',reward:s=>s.ff+=1}},
 ranks:[[1400,'Lonca Ustası'],[950,'Usta Fenerci'],[-1e9,'Arşiv Kalfası']],
 choices:{q:o=>`Çan yeniden çaldı ve kasaba uyandı. <b>${VN[o.c]}</b> otuz yıllık suskunluğun bedelini senin kararına bırakıyor.`,
  opts:[{k:'ilan',n:'Meydanda açıkla',d:'Bütün kasaba o gecenin gerçeğini duysun.',h:'Çan üç kez çaldı',t:o=>`Çan üç kez çaldı, kasaba meydanda toplandı. ${VN[o.c]} herkesin önünde konuştu. O gece ocaktan çıkan madencilerin adları kulenin duvarına kazındı.`},
   {k:'torun',n:'Torun anlatsın',d:'Gerçeği çanı çalan torunun ağzından duysunlar.',h:'Torunun sesi',t:o=>`Çanı çalan genç kulenin merdiveninde dedesinin hikâyesini anlattı. Kimse sözünü kesmedi. ${VN[o.c]} en arkada durdu ve ilk kez başını eğdi.`},
   {k:'sus',n:'Çanı sustur',d:'Tokmak yerinde kalsın, hikâye kapansın.',h:'Sessiz kasaba',t:o=>`Tokmağı yerine taktın ama ipini çözdün. Kasaba otuz yıllık barışını korudu. Kâğıttaki satır yine de aklından çıkmıyor: "Artık konuşsun."`}]},
 endText:'Otuz yıllık dosya kapandı: o gece ocakta yasak bir vardiya vardı ve çan bilerek susturulmuştu.',
 teaser:'Arşivde üçüncü dosyanın üstünde mühür mumu var. Kapağında: "Hiç açılmamış mektuplar."',
 generate(R){const o={};o.c=R.int(4);o.hide=R.pick(HIDES);o.yan=R.pick(HIDES.filter(h=>h!==o.hide));o.izp=R.pick(U.IZP);
  // dişliler
  o.dl=rng(0,3).map(j=>{for(;;){const n=3+j+R.int(2),g=rng(0,n).map(()=>({t:R.pick(TEETH)})),turns=R.pick([2,3,4,6]);const num=turns*g[0].t,den=g[n-1].t;if(num%den)continue;const tr=num/den;if(tr<1||tr>30||tr===turns)continue;
   const d0=R.int(2)?1:-1,dd=d0*((n-1)%2?-1:1),dn=x=>x>0?'saat yönünde':'saatin tersine',inv=turns*g[n-1].t/g[0].t,w2=Number.isInteger(inv)&&inv!==tr?inv:tr+turns;
   const good=`${tr} tur, ${dn(dd)}`,sh=R.shuffle([good,`${tr} tur, ${dn(-dd)}`,`${w2} tur, ${dn(dd)}`,`${w2} tur, ${dn(-dd)}`]);
   return {g,txt:`Altın çark <b>${turns} tur ${dn(d0)}</b> dönüyor. En sağdaki çark ne yapar?`,opt:sh,a:sh.indexOf(good)}}});
  // ses olayları: her türden en az biri, 6 kelime
  {const by=SO.map(([k])=>R.pick(SOP.filter(x=>x[2]===k)));o.so=R.shuffle(by)}
  // yalancı
  for(let t=0;t<2000&&!o.yl;t++){const st=rng(0,4).map(i=>{const k=R.int(4);return k===0?['in',R.pick(HIDES)]:k===1?['notin',R.pick(HIDES)]:k===2?['liar',R.pick(rng(0,4).filter(j=>j!==i))]:['truth',R.pick(rng(0,4).filter(j=>j!==i))]});
   const sol=[];for(const p of HIDES)for(let l=0;l<4;l++)if(st.every((x,i)=>stTrue(x,p,l)===(i!==l)))sol.push([p,l]);if(sol.length===1&&sol[0][0]===o.hide&&st.filter(x=>x[0]==='in'||x[0]==='notin').length>=2)o.yl={st,l:sol[0][1]}}
  // takvim
  {const w0=R.int(7),d0=10+R.int(18),m0='Kasım';const q=rng(0,3).map(j=>{let n=[R.int(50)+8,R.int(80)+15,R.int(120)+30][j];if(n%7===0)n+=1+R.int(5);const before=R.int(2)===0,wk=Math.floor(n/7),rd=n%7;const a=((w0+(before?-n:n))%7+7)%7;
   const txt=j===2?`Bakım kaydı kazadan <b>${wk} hafta ${rd} gün ${before?'önce':'sonra'}</b>. O gün hangi gündü?`:`Bekçinin defterindeki kayıt kazadan <b>${n} gün ${before?'önce':'sonra'}</b>. O gün hangi gündü?`;return {txt,a}});o.tk={w0,d0,m0,q}}
  // çanlar
  for(let t=0;t<200&&!o.hn;t++){const b=rng(0,NB).map(()=>R.int(2));const p=hSolve(b);if(p&&p.length>=14&&p.length<=26)o.hn={b,min:p.length}}
  return U.ltr(R,o)},
 freshState:o=>({dq:0,sq:0,ybad:[],tq:0,hb:[...o.hn.b],hs:null,hm:0,asked:{}}),
 letter:()=>['"Çan susarsa kimse bilmez."','"Gece vardiyası deftere yazılmayacak."','"Tokmağı ben saklayacağım; kimse bulamaz."'],
 ink:o=>`Tokmak ${HL[o.hide]}.`,
 evidence:(o,s)=>`<h3>Madenciler</h3><p>${s.done.yalan?`Yalancı: ${MN[o.yl.l]}.`:'<span class="muted">Henüz çözülmedi.</span>'}</p>`,
 hints:{disli:o=>{const Q=o.dl[Math.min(S().st.dq,2)];return `Cevap: ${Q.opt[Q.a]}. Birbirine geçen her çark yönü çevirir; aradaki çarklar yalnız yönü değiştirir; tur sayısı ilk ve son çarkın diş oranıdır.`},
  ses:o=>{const Q=o.so[Math.min(S().st.sq,5)];return `${Q[0]} → ${Q[1]}: ${SO.find(x=>x[0]===Q[2])[1]}.`},
  yalan:o=>`Yalancı ${MN[o.yl.l]}. Onu yalancı sayınca öbür üç söz birlikte doğru oluyor.`,
  takvim:o=>{const Q=o.tk.q[Math.min(S().st.tq,2)];return `Cevap: ${GUN[Q.a]}. Gün sayısını 7'ye böl; kalan kadar ileri ya da geri say.`},
  final:o=>{const p=hSolve(S().st.hb);if(!p||!p.length)return 'Bitti.';const [f,t]=p[0];return `Sıradaki hamle: ${'ABC'[f]} kancasından ${'ABC'[t]} kancasına. En kısa çözüm ${p.length} hamle.`},
  pano:'Kim için üç kanıt: kule kapısındaki iz (kırmızı cam), anahtar defteri ve tanığın duyduğu tartışma. Neden için çark, silinmiş kayıt ve not. Nerede için madencilerin sözü ve görünmez satır. "Bekçi uyuyordu", sigorta ve gece ışığı yanıltabilir.'},
 actions:{dt:dTap,so:sTap,yl:yTap,tg:tTap,hn:hTap,
  hideout:()=>{if(!U.qs())return;E.go('raf');setTimeout(()=>E.toast(`${HN[P().hide]}… Çanlar burada!`),700)},
  talk:b=>K.talk(+b,T),ask:b=>K.ask(b,T)}
}));
})();
