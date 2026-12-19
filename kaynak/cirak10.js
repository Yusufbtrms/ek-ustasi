// Çırak 10: Nazım'ın Sınavı. Çıraklığın bitirme sınavı: yön, saat, şifre ve mantık çizelgesi istasyonları;
// iki camlı mektup, iki soruluk Pano ve istasyonlardan toplanan rakamlarla açılan kilit.
// Hikâye: sınav günü okulun sandığından muhtarın tapu defteri kayboldu. Kim aldı, nereye sakladı? (koda göre)
(()=>{
const E=EK,SFX=E.SFX,K=E.kit,CR=E.cirak,rng=K.rng;
const S=()=>E.S,P=()=>E.P;
const INK='#2a2440',CREAM='#fffaf0',GOLD='#ffcf6b',RED='#c8503a',GREEN='#3a8a5a';
const sky=`<rect width="600" height="800" fill="url(#sky)"/>`;
const tile=(x,y,w,h,ch,o={})=>K.tile(x,y,w,h,ch,{st:'#6a5a8a',c:INK,bg:CREAM,...o});
const V=['cemal','kerem','rifat'],VN=['Hademe Cemal','Kerem (muhtarın yeğeni)','Sobacı Rıfat'],VS=['Cemal','Kerem','Rıfat'],VA=["Cemal'i","Kerem'i","Rıfat'ı"];
const TRACE=['süpürge samanı','mor mürekkep','soba isi'];
const SAK=[['odunluk','Odunluk'],['cati','Çatı arası'],['kuyu','Kuyu başı']];
const SXY={odunluk:[110,250],cati:[300,190],kuyu:[490,250]};
const YR=['arka','meydan','firin'],YN=['Okulun arka kapısı','Meydan','Fırın'],YA=['okulun arka kapısında','meydanda','fırında'];
const sakN=k=>SAK.find(m=>m[0]===k)[1],sakL=k=>({odunluk:'odunlukta',cati:'çatı arasında',kuyu:'kuyu başında'})[k];
const PL=[['yon','Yön istasyonu',120,470],['saat','Saat istasyonu',480,470],['sifre','Şifre istasyonu',120,690],['cizelge','Çizelge istasyonu',480,690]];
const done=k=>!!S().done[k];
const DN=['kuzey','doğu','güney','batı'];
const ABC=[...'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ'],N=ABC.length;
const shift=(w,k)=>[...w].map(c=>{const i=ABC.indexOf(c);return i<0?c:ABC[(i+k+N*3)%N]}).join('');
const tStr=(h,m)=>`${h}:${String(m).padStart(2,'0')}`;
const clock=(x,y,r,h,m)=>{const ma=m/60*Math.PI*2,ha=((h%12)+m/60)/12*Math.PI*2;return `<g transform="translate(${x},${y})"><circle r="${r}" fill="${CREAM}" stroke="${INK}" stroke-width="${Math.max(2,r/18)}"/>${rng(0,12).map(i=>{const a=i/12*Math.PI*2;return `<path d="M${Math.sin(a)*r*.82} ${-Math.cos(a)*r*.82} L${Math.sin(a)*r*.93} ${-Math.cos(a)*r*.93}" stroke="${INK}" stroke-width="${i%3?r/40:r/18}"/>${i%3===0?`<text x="${Math.sin(a)*r*.68}" y="${-Math.cos(a)*r*.68+r*.08}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="${r*.2}" fill="${INK}">${i||12}</text>`:''}`}).join('')}<path d="M0 0 L${Math.sin(ha)*r*.5} ${-Math.cos(ha)*r*.5}" stroke="${INK}" stroke-width="${r/12}" stroke-linecap="round"/><path d="M0 0 L${Math.sin(ma)*r*.8} ${-Math.cos(ma)*r*.8}" stroke="${RED}" stroke-width="${r/22}" stroke-linecap="round"/><circle r="${r/14}" fill="${INK}"/></g>`};
function station(k,f,i,msg){const s=S();s.done[k]=1;E.pts(100,300,300);if(f)E.gain([f],msg+` Kâğıdın köşesinde bir rakam: ${P().code[i]}.`);else{E.toast(msg+` Köşede bir rakam: ${P().code[i]}.`);SFX.good()}E.render()}
const bad=t=>{SFX.bad();E.pts(-10,300,600);E.toast(t);E.renderUI()};
// ---------- yön ----------
const GX=120,GY=250,CS=90;
function yTap(i){const s=S(),o=P().ta,st=s.st;if(done('yon'))return;const Q=o[st.yq];if(+i!==Q.end)return bad('Kurbağadan başla; kuzey yukarı, doğu sağ.');SFX.good();st.yq++;if(st.yq>=o.length)return station('yon','s1',0,'Yön istasyonu tamam!');E.renderUI()}
// ---------- saat ----------
function cTap(i){const s=S(),o=P().ok,st=s.st;if(done('saat'))return;const Q=o[st.cq];if(+i!==Q.a)return bad('Kısa ibre saat, uzun kırmızı ibre dakika.');SFX.good();st.cq++;if(st.cq>=o.length)return station('saat','s2',1,'Saat istasyonu tamam!');E.renderUI()}
// ---------- şifre ----------
function sTap(i){const s=S(),o=P().sf,st=s.st;if(done('sifre'))return;const Q=o[st.sq];if(+i!==Q.a)return bad(`Her harfi ${Q.k} harf geri götür.`);SFX.good();st.sq++;if(st.sq>=o.length)return station('sifre','s3',2,'Şifre istasyonu tamam!');E.renderUI()}
const wheel=(k,y)=>{const w=37.3,blk=(from,to,yy)=>ABC.slice(from,to).map((c,j)=>{const i=from+j,x=20+j*w;return `<rect x="${x}" y="${yy}" width="${w-2}" height="30" rx="4" fill="${CREAM}"/><text x="${x+w/2-1}" y="${yy+22}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="17" fill="${INK}">${c}</text><rect x="${x}" y="${yy+32}" width="${w-2}" height="30" rx="4" fill="#e8e0f8"/><text x="${x+w/2-1}" y="${yy+54}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="17" fill="#6a3a8a">${ABC[(i+k)%N]}</text>`}).join('');
 return `<g><rect x="10" y="${y-30}" width="580" height="186" rx="12" fill="#00000066"/><text x="22" y="${y-10}" font-family="Inter" font-weight="700" font-size="14" fill="${CREAM}">Üst: asıl harf · Alt (mor): şifreli harf · ${k} kaydırma</text>${blk(0,15,y)}${blk(15,29,y+80)}</g>`};
// ---------- çizelge ----------
function gTap(i){const st=S().st;if(done('cizelge'))return;i=+i;st.gr[i]=(st.gr[i]+1)%3;SFX.tone(st.gr[i]===1?660:st.gr[i]===2?330:480,.06,'triangle',.04);E.renderUI()}
function gChk(){const s=S(),st=s.st,o=P();if(done('cizelge'))return;const ok=rng(0,3).every(r=>rng(0,3).every(c=>(st.gr[r*3+c]===1)===(o.perm[r]===c)));
 if(ok){E.card('cizelge',1);return station('cizelge',null,3,'Çizelge tamam!')}bad(st.gr.filter(v=>v===1).length<3?'Her satırda bir ✓ olmalı. Önce olamayanlara ✗ koy.':'Bir ipucuyla çelişen bir ✓ var.')}
// ---------- kilit ----------
function kTap(d){const s=S(),st=s.st,o=P();if(done('kilit'))return;if(d==='del'){st.kc=st.kc.slice(0,-1);return E.renderUI()}if(st.kc.length>=4)return;st.kc+=d;SFX.tone(500+(+d)*40,.06,'square',.03);
 if(st.kc.length===4){if(st.kc===o.code.join('')){s.done.kilit=1;E.pts(100,300,300);SFX.good();E.toast('Kilit açıldı! Tapu defteri içeride.');return E.render()}st.kc='';return bad('Kilit açılmadı. Rakamları istasyon sırasıyla gir: yön, saat, şifre, çizelge.')}E.renderUI()}
// ---------- konuşmalar ----------
function TT(){const o=P(),c=o.c;return {TP:VS,TPF:VN,TALK:VN.map((n,i)=>{const r=(i-c+3)%3,oth=(c+2)%3;return [
 {id:'gece',q:'Dün gece neredeydin?',a:r===0?`Evdeydim! Asıl ${VA[oth]} sorun, gece okulun etrafında dolanıyordu.`:r===1?'Evdeydim, ama gece okulun bahçesinden bir kapı gıcırtısı duydum.':['Okulu süpürdüm, sonra eve gittim.','Amcamın evinde ders çalıştım.','Sobaları yaktım, sonra yattım.'][i],card:r===0?'yalan':null},
 {id:'isik',q:'Gece bir ışık gördün mü?',a:r===2?`Gece yarısı ${sakN(o.sak).toLocaleLowerCase('tr')} tarafında bir fener yanıp söndü.`:'Hayır, hiçbir şey görmedim.',card:r===2?'isik':null}].map(t=>t.card?t:{id:t.id,q:t.q,a:t.a})})}}

const scenes={
 map:{dark:.25,sky:['#4a3a6a','#7a5a8a','#c88a7a'],
  sound:()=>({drone:[196,246.9,293.7],ev:[['bell',6,10],['owl',5,9]]}),
  hid:()=>{const [x,y]=P().izp;return [{id:'iz',card:'iz',x,y,kind:'card',art:`<g transform="translate(${x},${y})" fill="${['#d8c070','#7a3aa0','#2a2a2a'][P().c]}">${rng(0,4).map(i=>`<ellipse cx="${i*11-16}" cy="${(i%2)*6}" rx="4" ry="6"/>`).join('')}</g>`},
   {id:'baykus10',x:540,y:330,kind:'secret',art:`<g transform="translate(540,330)" fill="#8a7a6a"><ellipse rx="14" ry="18"/><circle cx="-5" cy="-6" r="4" fill="#ffe08a"/><circle cx="5" cy="-6" r="4" fill="#ffe08a"/></g>`},
   {id:'yag10',x:300,y:770,kind:'oil',art:K.oil(300,770)}]},
  art:()=>sky+`<path d="M0 800 V600 H600 V800Z" fill="#5a4a5a"/>`+CR.school(300,600,1.3,INK,'#ffe08a'),
  ui:()=>{const s=S();let u='';PL.forEach(([k,n,x,y])=>u+=CR.mark(k,n,x,y,{done:done(k),hot:!done(k),ink:INK}));if(s.done.q1&&s.done.q2)u+=CR.mark('kilit',sakN(P().sak),...SXY[P().sak],{done:done('kilit'),hot:!done('kilit'),ink:'#6a2a3a'});return u},
  panel:()=>{const s=S(),o=P(),nd=['yon','saat','sifre','cizelge'].filter(done).length,nc=Object.keys(s.cards).length;
   if(done('kilit'))return `<h2>Sınav günü</h2><p>Tapu defteri bulundu!</p><div class="row"><button class="btn pri" data-k="go:son">Nazım'a götür</button></div>`;
   if(s.done.q1&&s.done.q2)return `<h2>Sınav günü</h2><p>Defter <b>${sakL(o.sak)}</b>, kilitli bir sandıkta. Haritada oraya dokun; kilidi istasyon rakamlarıyla aç.</p><p class="muted">Rakamlar: ${['yon','saat','sifre','cizelge'].map((k,i)=>done(k)?o.code[i]:'?').join(' ')}</p>`;
   const tip=nd<4?'Dört istasyonu bitir; her biri bir rakam verir. Mektup parçaları Defter\'ine girer.':!s.ltr.ok?'<b>Defter</b>\'de mektubu birleştir.':!s.ltr.ink?'Mektubun altında görünmez yazı var. Hangi renkte? İki camı da dene.':'<b>Pano</b>\'da kim aldı, nereye sakladı, çıkar.';
   return `<h2>Sınav günü</h2><p>Bugün çıraklık sınavın. Ama sabah kötü bir haber: okulun sandığından <b>muhtarın tapu defteri</b> kaybolmuş! Öğretmen Nazım: "Sınavın gerçek olsun o zaman. Bildiğin her şeyi kullan."</p><p class="muted">İstasyon: ${nd}/4 · Rakamlar: ${['yon','saat','sifre','cizelge'].map((k,i)=>done(k)?o.code[i]:'?').join(' ')} · Kanıt kartı: ${nc}</p>${CR.tip(tip)}<div class="row">${K.talkRow(TT())}</div>`}},
 yon:{dark:.1,sky:['#b8c8d8','#d0dce4','#ecf0f0'],
  sound:()=>({water:[900,.05]}),
  art:()=>sky+`<rect x="0" y="200" width="600" height="460" fill="#7ab0d0"/><rect x="0" y="660" width="600" height="140" fill="#7aa07a"/>`,
  ui:()=>{const s=S(),o=P().ta,st=s.st;if(done('yon'))return '';const Q=o[st.yq];let u='';
   for(let i=0;i<16;i++){const x=GX+(i%4)*CS+CS/2,y=GY+Math.floor(i/4)*CS+CS/2;u+=`<g data-k="yt:${i}" style="cursor:pointer"><ellipse cx="${x}" cy="${y}" rx="38" ry="30" fill="#9a9a8a" stroke="${INK}" stroke-width="2"/>${i===Q.st?`<g transform="translate(${x},${y-4})" fill="#4a8a3a"><ellipse rx="16" ry="11"/><circle cx="-7" cy="-10" r="5"/><circle cx="7" cy="-10" r="5"/></g>`:''}</g>`}
   return u+`<rect x="40" y="620" width="520" height="56" rx="12" fill="${CREAM}" stroke="${INK}" stroke-width="2"/><text x="300" y="656" text-anchor="middle" font-family="Inter" font-weight="800" font-size="18" fill="${INK}">Kurbağadan: ${Q.m.map(([d,n])=>`${n} ${DN[d]}`).join(', ')}</text><text x="300" y="720" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${INK}">${st.yq+1}/${o.length}</text>`},
  panel:()=>done('yon')?`<h2>Yön istasyonu</h2><p>Tamam. Rakam: <b>${P().code[0]}</b>.</p><div class="row">${CR.back}</div>`:`<h2>Yön istasyonu</h2><p>Kurbağadan başla, adımları say, varacağın taşa dokun. Bu sefer adımlar daha uzun.</p><div class="row">${E.hintBtn('yon')}${CR.back}</div>`},
 saat:{dark:.1,sky:['#c8c0d8','#dcd4e4','#f0ecf0'],
  sound:()=>({ev:[['tick',1,1]]}),
  art:()=>sky+`<rect x="80" y="120" width="440" height="560" rx="16" fill="#6a6a80"/>`,
  ui:()=>{const s=S(),o=P().ok,st=s.st;if(done('saat'))return '';const Q=o[st.cq];let u=clock(300,300,130,Q.h,Q.m);Q.opt.forEach(([h,m],i)=>u+=tile(55+i*125,470,110,66,tStr(h,m),{k:'cs:'+i,fs:24,ff:'Inter'}));return u+`<text x="300" y="580" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${CREAM}">${st.cq+1}/${o.length}</text>`},
  panel:()=>done('saat')?`<h2>Saat istasyonu</h2><p>Tamam. Rakam: <b>${P().code[1]}</b>.</p><div class="row">${CR.back}</div>`:`<h2>Saat istasyonu</h2><p>Saatleri oku. Dikkat: bazı seçenekler ibreleri karıştıranları yanıltmak için konmuş.</p><div class="row">${E.hintBtn('saat')}${CR.back}</div>`},
 sifre:{dark:.1,sky:['#c0b0d8','#d8cce4','#f0ecf4'],
  sound:()=>({ev:[['coo',3,6]]}),
  art:()=>sky,
  ui:()=>{const s=S(),o=P().sf,st=s.st;if(done('sifre'))return '';const Q=o[st.sq];
   let u=wheel(Q.k,300)+`<rect x="90" y="150" width="420" height="90" rx="14" fill="${CREAM}" stroke="${INK}" stroke-width="2"/><text x="300" y="178" text-anchor="middle" font-family="Inter" font-weight="600" font-size="15" fill="${INK}">Şifreli kelime (${Q.k} kaydırılmış):</text><text x="300" y="222" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="34" fill="#6a3a8a" letter-spacing="4">${Q.enc}</text>`;
   Q.opt.forEach((w,i)=>u+=tile(60+(i%2)*250,490+Math.floor(i/2)*84,230,68,w,{k:'ss:'+i,fs:24}));return u+`<text x="300" y="680" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${INK}">${st.sq+1}/${o.length}</text>`},
  panel:()=>done('sifre')?`<h2>Şifre istasyonu</h2><p>Tamam. Rakam: <b>${P().code[2]}</b>.</p><div class="row">${CR.back}</div>`:`<h2>Şifre istasyonu</h2><p>Şifreli kelimeyi çöz: alt sıradaki harfi bul, üstündekini oku.</p><div class="row">${E.hintBtn('sifre')}${CR.back}</div>`},
 cizelge:{dark:0,sky:['#e8dcc8','#f4ecd8','#fff8ec'],
  sound:()=>({ev:[['tick',1.5,2]]}),
  art:()=>sky+`<rect x="30" y="90" width="540" height="680" rx="10" fill="#f4e8d0" stroke="#8a6a4a" stroke-width="4"/>`,
  ui:()=>{const s=S(),o=P(),st=s.st,ok=done('cizelge');const X=190,Y=370,CW=120,RH=76;
   let u=o.clues.map((c,i)=>`<foreignObject x="50" y="${130+i*62}" width="500" height="58"><div xmlns="http://www.w3.org/1999/xhtml" style="font:600 18px/1.3 Inter,sans-serif;color:${INK}">${i+1}. ${c}</div></foreignObject>`).join('');
   YN.forEach((t,c)=>u+=`<text x="${X+c*CW+CW/2}" y="${Y-14}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="14" fill="${INK}">${['Arka kapı','Meydan','Fırın'][c]}</text>`);
   VS.forEach((m,r)=>{u+=`<text x="${X-12}" y="${Y+r*RH+RH/2+6}" text-anchor="end" font-family="Inter" font-weight="800" font-size="18" fill="${INK}">${m}</text>`;
    YN.forEach((t,c)=>{const i=r*3+c,v=ok?(o.perm[r]===c?1:2):st.gr[i];u+=`<g ${ok?'':`data-k="gc:${i}" style="cursor:pointer"`}><rect x="${X+c*CW+3}" y="${Y+r*RH+3}" width="${CW-6}" height="${RH-6}" rx="8" fill="${v===1?'#d8f0d8':v===2?'#f8dcd4':'#fff'}" stroke="#8a6a4a" stroke-width="2"/><text x="${X+c*CW+CW/2}" y="${Y+r*RH+RH/2+14}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="${v===1?GREEN:RED}">${v===1?'✓':v===2?'✗':''}</text></g>`})});
   if(!ok)u+=tile(200,620,200,66,'Kontrol et',{k:'gchk',fs:22,ff:'Inter',bg:'#ffe9c8'});return u},
  panel:()=>done('cizelge')?`<h2>Çizelge istasyonu</h2><p>Tamam. Rakam: <b>${P().code[3]}</b>. Kart Pano'na eklendi.</p><div class="row">${CR.back}</div>`:
   `<h2>Çizelge istasyonu</h2><p>Dün gece yarısı üç kişi üç ayrı yerdeydi. İpuçlarıyla kim nerede, bul.</p><div class="row">${E.hintBtn('cizelge')}${CR.back}</div>`},
 kilit:{dark:.55,sky:['#2a2040','#3a2a50','#4a3a60'],
  sound:()=>({drone:[98,146.8],ev:[['drip',3,7]]}),
  art:()=>sky+`<path d="M0 800 V600 H600 V800Z" fill="#2a2030"/><rect x="140" y="200" width="320" height="400" rx="14" fill="#6a4a2a" stroke="${INK}" stroke-width="5"/>`,
  ui:()=>{const s=S(),st=s.st;if(st.kc==null)st.kc='';if(done('kilit'))return `<g transform="translate(300,420)"><rect x="-70" y="-50" width="140" height="100" fill="#8a2a2a" stroke="${GOLD}" stroke-width="3"/><text y="8" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="16" fill="${GOLD}">TAPU DEFTERİ</text></g>`;
   let u=`<rect x="190" y="230" width="220" height="70" rx="10" fill="#1a1020" stroke="${GOLD}" stroke-width="2"/><text x="300" y="278" text-anchor="middle" font-family="Inter" font-weight="800" font-size="34" fill="${GOLD}" letter-spacing="10">${(st.kc+'____').slice(0,4)}</text>`;
   rng(0,10).forEach(d=>u+=tile(165+(d%5)*56,330+Math.floor(d/5)*66,50,56,String(d),{k:'kk:'+d,fs:22,ff:'Inter'}));u+=tile(250,470,100,50,'Sil',{k:'kk:del',fs:18,ff:'Inter'});return u},
  panel:()=>done('kilit')?`<h2>${sakN(P().sak)}</h2><p>Tapu defteri bulundu!</p><div class="row"><button class="btn pri" data-k="go:son">Nazım'a götür</button></div>`:
   `<h2>${sakN(P().sak)}</h2><p>Burada dört rakamlı kilidi olan bir sandık var. İstasyonlardan topladığın rakamları <b>istasyon sırasıyla</b> gir: yön, saat, şifre, çizelge.</p><div class="row">${E.hintBtn('kilit')}${CR.back}</div>`},
 son:{noDark:1,sky:['#4a3a7a','#9a6a8a','#f0b080'],
  sound:()=>({drone:[261.6,329.6,392],ev:[['bell',2,4]]}),
  art:()=>sky+`<path d="M0 800 V600 H600 V800Z" fill="#5a4a5a"/>`+CR.school(300,600,1,INK,'#ffe08a')+CR.person('x',110,800,1.05,'#3a3050',GOLD)+CR.person('cirak',260,800,1,INK,GOLD)+CR.person('nazim',420,800,1,INK,GOLD)+`<g transform="translate(520,700)"><rect x="-34" y="-24" width="68" height="48" fill="${CREAM}" stroke="${GOLD}" stroke-width="3"/><circle cx="20" cy="12" r="8" fill="${RED}"/></g>`,
  ui:()=>'',
  panel:()=>{const o=P();return `<h2>Çıraklık bitti!</h2><p><b>${VN[o.c]}</b> itiraf ediyor: "Defteri saklarsam bana bir tarla tapusu yazılacaktı. Not kapıma bırakılmıştı… <b>— U.</b>" Muhtar tapu defterini göğsüne bastırıyor.</p><p>Öğretmen Nazım sana bir <b>Kalfa belgesi</b> uzatıyor: "Artık kendi vakalarını çözebilirsin." Belgenin altındaki imzaya bakıyorsun: Nazım'ın N'si, tıpkı notlardaki U gibi kıvrılarak bitiyor. Gözlerini kırpıyorsun; belki de yorgunluktandır.</p>${CR.tip('Çıraklığın bitti! Kalfa vakalarında bütün bu araçları kendi başına kullanacaksın. Ben hep yakınında olacağım.')}<div class="row"><button class="btn pri" data-k="end">Çıraklığı bitir</button></div>`}}
};

const CARDS_={
 iz:{t:'Sandığın yanındaki iz',x:o=>`Okul sandığının yanında ${TRACE[o.c]} var.`,src:'Okul bahçesi (fener)',sup:{q1:o=>V[o.c]}},
 cizelge:{t:'Gece yarısı çizelgesi',x:o=>VS.map((m,r)=>`${m} → ${['arka kapı','meydan','fırın'][o.perm[r]]}`).join(' · '),src:'Çizelge istasyonu',sup:{q1:o=>V[o.c]}},
 yalan:{t:'Parmakla gösterme',x:o=>`"Asıl ${VA[(o.c+2)%3]} sorun, gece okulun etrafında dolanıyordu."`,src:'Bir kuşkulu',sup:{q1:o=>V[(o.c+2)%3]}},
 isik:{t:'Yanıp sönen fener',x:o=>`"Gece yarısı ${sakN(o.sak).toLocaleLowerCase('tr')} tarafında bir fener yanıp söndü."`,src:'Bir kuşkulu',sup:{q2:o=>o.sak}},
 murekkep:{t:'Görünmez yazı',x:o=>`Mektubun altındaki kırmızı yazı: "Defteri ${sakL(o.sak)} sakla."`,src:'Defter (kırmızı cam)',sup:{q2:o=>o.sak}}};
const QUESTIONS=[
 {id:'q1',q:'Tapu defterini kim aldı?',need:2,opts:()=>V.map((k,i)=>[k,VN[i]]),answer:o=>V[o.c],ok:'Doğru! Gece arka kapıda olan ve sandıktaki iz aynı kişiyi gösteriyor.',wrong:()=>'Gece yarısı okulun arka kapısında kim vardı? Sandığın yanındaki iz kimin işinden?'},
 {id:'q2',q:'Defteri nereye sakladı?',need:2,opts:()=>SAK.map(m=>[m[0],m[1]]),answer:o=>o.sak,ok:'Doğru! Görünmez yazı ve tanık aynı yeri söylüyor.',wrong:()=>'Mektubun altındaki görünmez yazıyı okudun mu? Hangi cam gerekiyordu?'}];

EK.add({...CR.base,
 id:'cirak10',title:'Çırak 10 · Nazım\'ın Sınavı',start:'map',scenes,requires:'cirak9',
 thumb:`<rect width="80" height="80" fill="#7a5a8a"/>${CR.school(40,74,.28,'#2a2440','#ffe08a')}<rect x="48" y="44" width="26" height="20" fill="#fffaf0" stroke="#ffcf6b" stroke-width="2"/><circle cx="68" cy="58" r="4" fill="#c8503a"/>`,
 blurb:'Çıraklık sınavı günü muhtarın tapu defteri kayboldu. Dört istasyon, bütün araçlar, son sınav.',region:'Köy okulu, sınav günü',color:'#8a6aa0',dark:.25,
 badges:[{id:'kalfabelgesi',n:'Kalfa Belgesi',d:'Nazım\'ın Sınavı\'nı hiç ipucu almadan bitir.',g:'crown',t:s=>!s.hints}],
 opening:[{art:`<rect width="300" height="170" fill="#c88a7a"/>${CR.school(150,168,.6,INK,'#ffe08a')}`,t:'Bugün <b>çıraklık sınavın</b>. Okulun bahçesine dört istasyon kurulmuş.'},
  {art:`<rect width="300" height="170" fill="#3a2a50"/><rect x="100" y="60" width="100" height="70" fill="#6a4a2a" stroke="#000" stroke-width="3"/><path d="M100 60 L120 40 H220 L200 60Z" fill="#8a6a4a"/>`,t:'Ama sabah muhtar koşa koşa geldi: okulun sandığındaki <b>tapu defteri</b> kaybolmuş!'},
  {art:`<rect width="300" height="170" fill="#e8d8e8"/>${CR.person('nazim',110,168,.7,INK,GOLD)}${CR.person('cirak',190,168,.62,INK,GOLD)}`,t:'Öğretmen Nazım: "Öyleyse sınavın gerçek olsun. Yön, saat, şifre, çizelge: hepsini kullan."'}],
 fragments:['s1','s2','s3'],puzzles:['yon','saat','sifre','cizelge','q1','q2','kilit'],letterFr:['s1','s2','s3'],letterTitle:'Kapıya bırakılan not',
 startLenses:['mavi','kirmizi'],lenses:{mavi:{name:'Mavi cam',desc:'Mavi ışık mavi mürekkebi gösterir.'},kirmizi:{name:'Kırmızı cam',desc:'Kırmızı ışık kırmızı mürekkebi gösterir.'}},inkLens:'kirmizi',
 onInk:()=>E.card('murekkep'),
 cards:CARDS_,questions:QUESTIONS,
 fixState:s=>{s.st.asked=s.st.asked||{};s.st.gr=s.st.gr||Array(9).fill(0)},
 secrets:{baykus10:{name:'Okul baykuşu',msg:'Okulun çatısında her sınavı izleyen yaşlı baykuş.'}},
 ranks:[[1000,'Kalfa Adayı'],[700,'Usta Çırak'],[-1e9,'Çalışkan Çırak']],
 endText:'Çıraklığını bitirdin: yön, saat, şifre ve çizelgeyi bir arada kullandın.',
 teaser:'Nazım\'ın masasında kırmızı mürekkep, tebeşir tozu ve köşesi yırtık bir yoklama defteri… Kalfa vakaları seni bekliyor.',
 generate(R){const o={};o.c=R.int(3);o.sak=R.pick(SAK)[0];o.code=rng(0,4).map(()=>R.int(10));
  o.ta=rng(0,2).map(()=>{for(;;){const st=R.int(16);let x=st%4,y=Math.floor(st/4);const m=[];let last=-1,ok=true;
   for(let s=0;s<3;s++){let d;do d=R.int(4);while(d===last||d===(last+2)%4);const n=1+R.int(2);const nx=x+(d===1?n:d===3?-n:0),ny=y+(d===2?n:d===0?-n:0);if(nx<0||nx>3||ny<0||ny>3){ok=false;break}x=nx;y=ny;m.push([d,n]);last=d}
   const end=y*4+x;if(ok&&end!==st)return {st,m,end}}});
  o.ok=rng(0,2).map(()=>{const h=1+R.int(12),m=5*(1+R.int(11));const key=([a,b])=>a+':'+b;const opts=[[h,m]];const add=t=>{t=[((t[0]-1+12)%12)+1,(t[1]+60)%60];if(!opts.some(x=>key(x)===key(t)))opts.push(t)};
   if(m/5<=12&&h*5<60)add([m/5,h*5]);add([h,(m+30)%60]);add([h%12+1,m]);add([(h+10)%12+1,m]);add([h,(m+15)%60]);const sh=R.shuffle(opts.slice(0,4));return {h,m,opt:sh,a:sh.findIndex(t=>key(t)===key([h,m]))}});
  {const W=R.shuffle(['TAPU','DEFTER','SANDIK','MUHTAR','OKUL','FENER','KALFA','ÇIRAK']);o.sf=[3,4].map((k,j)=>{const w=W[j],enc=shift(w,k);const opts=[w];const add=x=>{if(!opts.includes(x))opts.push(x)};add(shift(enc,k));add(shift(w,1));add(shift(w,-1));add(W[j+4]);const sh=R.shuffle(opts.slice(0,4));return {w,k,enc,opt:sh,a:sh.indexOf(w)}})}
  for(;;){const pm=R.shuffle([0,1,2]);if(pm[o.c]!==0)continue;o.perm=pm;const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
   const pool=[];rng(0,3).forEach(r=>rng(0,3).forEach(c=>pool.push({r,c,y:pm[r]===c?1:0})));const cl=R.shuffle(pool).slice(0,3);const fits=p=>cl.every(x=>(p[x.r]===x.c)===!!x.y);
   if(perms.filter(fits).length===1&&cl.filter(x=>x.y).length<=1&&!cl.some(x=>x.y&&x.c===0)){o.cl=cl;break}}
  o.clues=o.cl.map(x=>`${VN[x.r]} gece yarısı ${YA[x.c]} ${x.y?'idi':'<b>değildi</b>'}.`);
  o.izp=R.pick([[200,640],[400,640],[300,700],[150,700]]);
  return CR.ltr(R,o)},
 freshState:()=>({coach:{},yq:0,cq:0,sq:0,gr:Array(9).fill(0),kc:'',asked:{}}),
 letter:()=>['"Yarın sınav var; okul kalabalık olacak."','"Sandıktaki tapu defterini al, kimse fark etmez."','"Tarlan hazır. — U."'],
 ink:o=>`Defteri ${sakL(o.sak)} sakla.`,
 evidence:()=>'',
 hints:{yon:o=>{const Q=o.ta[Math.min(S().st.yq,1)];return `${Math.floor(Q.end/4)+1}. sıra, soldan ${Q.end%4+1}. taş.`},saat:o=>{const Q=o.ok[Math.min(S().st.cq,1)];return `Saat ${tStr(Q.h,Q.m)}.`},
  sifre:o=>{const Q=o.sf[Math.min(S().st.sq,1)];return `${Q.enc} → ${Q.w}.`},cizelge:o=>`Doğru eşleşme: ${VS.map((m,r)=>`${m} → ${['arka kapı','meydan','fırın'][o.perm[r]]}`).join(', ')}.`,
  kilit:o=>`Kod: ${o.code.join('')}.`,
  pano:'Kim için: gece yarısı okulun arka kapısında kim vardı (çizelge) ve sandığın yanındaki iz. Nereye için: kırmızı mürekkep ve yanıp sönen feneri gören.'},
 actions:{yt:yTap,cs:cTap,ss:sTap,gc:gTap,gchk:gChk,kk:kTap,talk:b=>K.talk(+b,TT()),ask:b=>K.ask(b,TT())}
});
})();
