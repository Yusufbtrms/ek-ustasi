// Çırak 4: Kurabiye Kavanozu. Öğrettiği: konuşmak, kanıt kartı toplamak ve Pano'da kanıtla çıkarım yapmak.
// Hikâye: yağmurlu bir teneffüste öğretmenin kurabiye kavanozu boşaldı. Üç çocuktan biri aldı (koda göre değişir).
(()=>{
const E=EK,SFX=E.SFX,K=E.kit,CR=E.cirak,up=K.up,rng=K.rng;
const S=()=>E.S,P=()=>E.P;
const INK='#24303e',RAIN='#8aa0b8',CREAM='#fffaf0',GOLD='#ffcf6b',JAR='#c8e0f0';
const sky=`<rect width="600" height="800" fill="url(#sky)"/>`;
const tile=(x,y,w,h,ch,o={})=>K.tile(x,y,w,h,ch,{st:'#6a7a8a',c:INK,bg:CREAM,...o});
const KID=['ayse','can','efe'],KN=['Ayşe','Can','Efe'],KG=["Ayşe'nin","Can'ın","Efe'nin"],SH=['cocuk1','cocuk2','cocuk3'];
const WHY={dogum:['Öğretmene doğum günü sürprizi hazırlamak',"yarın öğretmenin doğum günü; kurabiyeler pastanın süsü olacakmış"],aclik:['Çok acıktığı için',"sabah kahvaltı etmeden gelmiş, karnı guruldayıp duruyormuş"],saka:['Arkadaşlarına şaka yapmak için',"kavanozu boşaltıp içine taş koymayı, herkesi şaşırtmayı planlamış"]};
const rain=n=>rng(0,n).map(i=>`<path d="M${(i*53)%600} ${(i*97)%800} l-6 18" stroke="#c8d8e8" stroke-width="1.5" opacity=".6"/>`).join('');
const PL=[['sinif','Sınıf',150,450],['koridor','Koridor',450,450],['dolap','Öğretmen dolabı',300,640]];
const done=k=>!!S().done[k];
const ncards=()=>Object.keys(S().cards).length;
function solve(k,c,msg){const s=S();s.done[k]=1;E.pts(100,300,300);E.card(c,1);E.toast(msg);SFX.good();E.render()}
// Konuşmalar koda göre: kim suçluysa ona göre cevaplar ve kartlar değişir.
function TT(){const o=P(),c=o.c;return {TP:KN,TPF:KN.map(n=>n+' (öğrenci)'),TALK:KN.map((n,i)=>{const r=(i-c+3)%3;return [
 {id:'nere',q:'Teneffüste neredeydin?',a:r===0?'Ben… sınıftaydım. Dışarıda yağmur vardı, çıkmadım.':`Koridorda ${KN[3-i-c]} ile seksek oynadık.`},
 {id:'garip',q:'Bugün garip davranan biri oldu mu?',a:r===0?'Ben bir şey bilmem! Ama Tarçın\'ı kavanozun yanında gördüm, kesin o yemiştir.':r===1?`${KN[c]} bugün bir tuhaftı. Bana fısıldadı: ${WHY[o.why][1]}.`:`${KN[c]} şakacıdır bilirsin, geçen hafta tebeşirleri saklamıştı.`,card:r===0?'kedi':r===1?'soz':'sakaci'}]})}}
// ---------- koridor: ayak izini ölç ----------
function iTap(v){const s=S(),o=P().iz;if(done('koridor'))return;if(+v===o.len)return solve('koridor','iz',`İz ${o.len} santim: ${KG[o.c]} çizmesiyle aynı!`);SFX.bad();E.pts(-10,300,600);E.toast('Cetvele yeniden bak: izin ucu hangi çizgide?');E.renderUI()}
// ---------- dolap: şekil dizisi ----------
const SHP=['●','▲','■','◆'];
function dTap(v){const s=S(),o=P().dz,st=s.st;if(done('dolap'))return;const Q=o[st.dq];if(+v===Q.a){SFX.good();st.dq++;if(st.dq>=o.length)return solve('dolap','not','Dolap açıldı: içinde katlanmış bir not var.');return E.renderUI()}SFX.bad();E.pts(-10,300,600);E.toast('Dizinin nasıl tekrar ettiğine bak.');E.renderUI()}

const scenes={
 map:{dark:.12,sky:['#7a90a8','#a8b8c8','#d8e0e8'],
  sound:()=>({water:[1200,.05],ev:[['drip',2,4]]}),
  hid:()=>[{id:'kurbaga4',x:80,y:740,kind:'secret',art:`<g transform="translate(80,740)" fill="#4a7a4a"><ellipse rx="16" ry="10"/><circle cx="-7" cy="-9" r="5"/><circle cx="7" cy="-9" r="5"/></g>`}],
  art:()=>sky+rain(40)+`<path d="M0 800 V500 H600 V800Z" fill="#5a6a7a"/>`+CR.school(300,500,1.1,INK,'#ffe8a0'),
  ui:()=>{const s=S();let u='';PL.forEach(([k,n,x,y])=>u+=CR.mark(k,n,x,y,{done:done(k),hot:!done(k),ink:INK}));if(s.done.q1&&s.done.q2)u+=CR.mark('yuz','Yüzleşme',300,250,{hot:1,ink:'#8a3a3a'});return u},
  panel:()=>{const s=S(),n=ncards();if(n>=3)CR.coach('pano','Çıkarım Panosu','Kanıt kartların birikti. Sağ üstteki <b>Pano</b> düğmesine bas: bir soruya dokun, cevabını seç, sonra o cevabı <b>kanıtlayan</b> kartları işaretle. Bazı kartlar yanıltıcı olabilir!',`<rect width="300" height="140" fill="#a87a4a"/>${[[30,20,'Kırıntı'],[120,14,'İz'],[210,24,'Söz']].map(([x,y,t])=>`<g transform="translate(${x},${y})"><rect width="70" height="44" fill="${CREAM}"/><text x="35" y="28" text-anchor="middle" font-family="Inter" font-size="12" fill="${INK}">${t}</text><circle cx="35" r="4" fill="#e04a3a"/></g>`).join('')}<path d="M65 20 L155 14" stroke="#e04a3a" stroke-width="2"/><text x="150" y="110" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="16" fill="#fff">Kim? → kanıt + kanıt</text>`);
   if(s.done.q1&&s.done.q2)return `<h2>Yağmurlu teneffüs</h2><p>Pano tamam: kim aldı, neden aldı, ikisi de kanıtlı. <b>Yüzleşme</b>'ye dokun.</p>`;
   return `<h2>Yağmurlu teneffüs</h2><p>Öğretmen Nazım'ın masasındaki <b>kurabiye kavanozu</b> teneffüste boşalmış. Sınıfta üç öğrenci kaldı: Ayşe, Can ve Efe. Nazım: "Kimseyi suçlamadan önce <b>kanıt</b> topla."</p><p class="muted">Kanıt kartı: ${n}</p>${CR.tip(n?'Kanıt kartları <b>Pano</b>\'da birikir. Konuştuğun kişiler de kart verir; ama herkes doğruyu söylemez.':'Çocuklarla konuşmak için aşağıdaki isimlere dokun. Yerleri de dolaş.')}<div class="row">${K.talkRow(TT())}</div>`}},
 sinif:{dark:.5,sky:['#5a6a80','#7a8aa0','#a8b8c8'],
  sound:()=>({water:[1200,.03],ev:[['tick',1,1.2]]}),
  hid:()=>{const [x,y]=P().kr;return [{id:'kirinti',card:'kirinti',x,y,kind:'card',art:`<g transform="translate(${x},${y})" fill="#c8904a">${rng(0,7).map(i=>`<circle cx="${i*14-42}" cy="${(i%2)*6}" r="${2+i%3}"/>`).join('')}</g>`}]},
  art:()=>sky+`<rect x="0" y="560" width="600" height="240" fill="#6a5a4a"/><rect x="60" y="140" width="480" height="200" fill="#2a4a3a" stroke="#8a6a4a" stroke-width="10"/><text x="300" y="250" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="26" fill="#e8f0e8" opacity=".8">ev + -de = evde</text>`+[0,1,2].map(i=>`<g transform="translate(${130+i*170},620)"><rect x="-60" y="-50" width="120" height="14" fill="#8a6a4a"/><rect x="-54" y="-36" width="8" height="70" fill="#8a6a4a"/><rect x="46" y="-36" width="8" height="70" fill="#8a6a4a"/><text y="-60" text-anchor="middle" font-family="Inter" font-weight="700" font-size="14" fill="#e8f0e8">${KN[i]}</text></g>`).join('')+`<g transform="translate(470,520)"><rect x="-26" y="-50" width="52" height="56" rx="10" fill="${JAR}" opacity=".7" stroke="${INK}" stroke-width="2"/><rect x="-28" y="-60" width="56" height="12" rx="4" fill="#c8704a"/></g>`,
  ui:()=>'',
  panel:()=>{const s=S();if(s.cards.kirinti&&!s.done.sinif){s.done.sinif=1;E.pts(100,300,300)}return s.cards.kirinti?`<h2>Sınıf</h2><p>Kavanozdan yere dökülmüş <b>kurabiye kırıntıları</b> ${KG[P().c]} sırasına doğru gidiyor.</p><div class="row">${CR.back}</div>`:
   `<h2>Sınıf</h2><p>Perdeler kapalı, sınıf loş. Kavanoz masada bomboş duruyor.</p>${CR.tip('Fenerini yerde gezdir: belki bir şey dökülmüştür.')}<div class="row">${CR.back}</div>`}},
 koridor:{dark:.1,sky:['#8a9ab0','#b8c4d0','#e0e6ec'],
  sound:()=>({water:[1200,.04],ev:[['drip',2,5]]}),
  art:()=>sky+`<rect x="0" y="520" width="600" height="280" fill="#8a8a8a"/>`+[0,1,2].map(i=>`<g transform="translate(${110+i*190},500)"><rect x="-30" y="-120" width="60" height="120" fill="${RAIN}"/><path d="M-30 -120 h60" stroke="${INK}" stroke-width="3"/><text y="-130" text-anchor="middle" font-family="Inter" font-weight="700" font-size="17" fill="${INK}">${KN[i]}: ${P().iz.sz[i]} cm</text><path d="M-14 -10 V-60 H10 V-10 H22 V0 H-14Z" fill="#3a5a8a"/></g>`).join(''),
  ui:()=>{const o=P().iz,ok=done('koridor'),L=(o.len-20)*20;let u=`<g transform="translate(100,590)"><rect width="400" height="56" fill="#f0d890" stroke="${INK}" stroke-width="2"/><path d="M0 4 C${L*.25} -10 ${L*.7} 0 ${L} 20 C${L*.8} 46 ${L*.3} 52 0 50Z" fill="#2a4a7a" opacity=".85"/><path d="M${L} -8 V64" stroke="#e04a3a" stroke-width="3"/>${rng(0,21).map(i=>`<path d="M${i*20} 56 V${i%5?44:34}" stroke="${INK}" stroke-width="${i%5?1.2:2.4}"/><text x="${i*20}" y="78" text-anchor="middle" font-family="Inter" font-weight="${i%5?400:800}" font-size="${i%5?11:15}" fill="#fff">${i+20}</text>`).join('')}</g>`;
   if(!ok)o.opt.forEach((v,i)=>u+=tile(110+i*100,700,84,60,String(v),{k:'iz:'+v,fs:24}));else u+=`<text x="300" y="720" text-anchor="middle" font-family="Inter" font-weight="800" font-size="20" fill="${INK}">${o.len} cm · ${KG[o.c]} çizmesi</text>`;return u},
  panel:()=>done('koridor')?`<h2>Koridor</h2><p>Islak ayak izi ${P().iz.len} santim: ${KG[P().c]} çizmesiyle aynı boyda.</p><div class="row">${CR.back}</div>`:
   `<h2>Koridor</h2><p>Kavanozun yanından koridora <b>ıslak bir ayak izi</b> gidiyor. İzin boyunu cetvelle ölç: iz kaç santim? Askılarda çocukların çizme boyları yazıyor.</p>${CR.tip('Cetvel 20\'den başlıyor. Kırmızı çizgi izin ucunu gösteriyor: hangi sayının üstünde?')}<div class="row">${E.hintBtn('koridor')}${CR.back}</div>`},
 dolap:{dark:.08,sky:['#8a9ab0','#b8c4d0','#e0e6ec'],
  sound:()=>({ev:[['tick',1,1.2]]}),
  art:()=>sky+`<rect x="120" y="140" width="360" height="560" rx="8" fill="#8a6a4a" stroke="${INK}" stroke-width="4"/><path d="M300 140 V700" stroke="${INK}" stroke-width="3"/>`,
  ui:()=>{const s=S(),o=P().dz,st=s.st,ok=done('dolap');if(ok)return `<rect x="180" y="300" width="240" height="140" fill="${CREAM}" transform="rotate(-4 300 370)"/><text x="300" y="370" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="16" fill="${INK}">Bir not…</text>`;
   const Q=o[st.dq];let u=`<rect x="140" y="200" width="320" height="90" rx="10" fill="${CREAM}" stroke="${INK}" stroke-width="2"/>`;Q.s.forEach((v,i)=>u+=`<text x="${170+i*45}" y="260" text-anchor="middle" font-family="Inter" font-size="30" fill="${INK}">${SHP[v]}</text>`);u+=`<text x="${170+Q.s.length*45}" y="260" text-anchor="middle" font-family="Inter" font-size="30" fill="#c8503a">?</text>`;
   SHP.forEach((c,i)=>u+=tile(150+i*78,360,66,66,c,{k:'dz:'+i,fs:30,ff:'Inter'}));u+=`<text x="300" y="470" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${CREAM}">${st.dq+1}/${o.length}</text>`;return u},
  panel:()=>done('dolap')?`<h2>Öğretmen dolabı</h2><p>Not: <i>"${KN[P().c]}: ${WHY[P().why][1]}."</i> Birinin defterinden düşmüş.</p><div class="row">${CR.back}</div>`:
   `<h2>Öğretmen dolabı</h2><p>Dolabın kilidi bir şekil dizisi istiyor: sırada hangi şekil var?</p><div class="row">${E.hintBtn('dolap')}${CR.back}</div>`},
 yuz:{noDark:1,sky:['#a8b8c8','#d0dce6','#f0f4f8'],
  sound:()=>({drone:[174.6,220,261.6],ev:[['bell',4,8]]}),
  art:()=>sky+`<rect x="0" y="620" width="600" height="180" fill="#6a5a4a"/>`+KN.map((n,i)=>CR.person(SH[i],150+i*150,800,1.05,i===P().c?'#6a4a5a':'#4a5a6a',i===P().c?GOLD:'#ffe8d0')).join('')+CR.person('nazim',540,800,1,'#4a5a6a',GOLD),
  ui:()=>'',
  panel:()=>{const o=P();return `<h2>Yüzleşme</h2><p><b>${KN[o.c]}</b> başını eğiyor: "Evet, ben aldım… ${WHY[o.why][1]}." Öğretmen Nazım gülümsüyor: "Kimseyi kanıtsız suçlamadın; yanıltıcı sözlere de kanmadın. İşte buna <b>çıkarım</b> denir."</p>${CR.tip('Son çırak dersinde hepsini bir arada kullanacaksın: fener, bulmaca, Defter ve Pano.')}<div class="row"><button class="btn pri" data-k="end">Bölümü bitir</button></div>`}}
};

const CARDS_={
 kirinti:{t:'Kurabiye kırıntıları',x:o=>`Kırıntılar kavanozdan ${KG[o.c]} sırasına gidiyor.`,src:'Sınıf (fener)',sup:{q1:o=>KID[o.c]}},
 iz:{t:'Islak ayak izi',x:o=>`İz ${o.iz.len} santim: ${KG[o.c]} çizmesiyle aynı.`,src:'Koridor',sup:{q1:o=>KID[o.c]}},
 not:{t:'Defterden düşen not',x:o=>`"${KN[o.c]}: ${WHY[o.why][1]}."`,src:'Öğretmen dolabı',sup:{q2:o=>o.why}},
 soz:{t:'Arkadaşının sözü',x:o=>`"${KN[o.c]} bana fısıldadı: ${WHY[o.why][1]}."`,src:'Sınıf arkadaşı',sup:{q2:o=>o.why}},
 kedi:{t:'"Tarçın yemiştir"',x:'"Tarçın\'ı kavanozun yanında gördüm, kesin o yemiştir."',src:'Bir öğrenci',sup:{q1:'kedi'}},
 sakaci:{t:'"Şakacıdır"',x:'"Şakacıdır bilirsin, geçen hafta tebeşirleri saklamıştı."',src:'Bir öğrenci',sup:{q2:'saka'}}};
const QUESTIONS=[
 {id:'q1',q:'Kurabiyeleri kim aldı?',need:2,opts:()=>[...KID.map((k,i)=>[k,KN[i]]),['kedi','Kedi Tarçın']],answer:o=>KID[o.c],ok:'Doğru! İki kanıt da aynı kişiyi gösteriyor.',
  wrong:a=>a==='kedi'?'Tarçın kavanozun kapağını açamaz; bu söz seni yanıltmak için söylenmiş olabilir.':'Kanıtlar başka birini gösteriyor. Kırıntılara ve ayak izine bak.'},
 {id:'q2',q:'Neden aldı?',need:2,opts:()=>Object.entries(WHY).map(([k,v])=>[k,v[0]]),answer:o=>o.why,ok:'Doğru! Not ve arkadaşının sözü birbirini tutuyor.',
  wrong:()=>'Bu, dedikodu. Defterden düşen nota ve arkadaşının sözüne bak.'}];

EK.add({...CR.base,
 id:'cirak4',title:'Çırak 4 · Kurabiye Kavanozu',start:'map',scenes,requires:'cirak3',
 thumb:`<rect width="80" height="80" fill="#8aa0b8"/>${rain(10)}<g transform="translate(40,56)"><rect x="-16" y="-30" width="32" height="36" rx="7" fill="${JAR}" stroke="${INK}" stroke-width="2"/><rect x="-18" y="-36" width="36" height="8" rx="3" fill="#c8704a"/><circle cx="-4" cy="-6" r="3" fill="#c8904a"/></g>`,
 blurb:'Yağmurlu bir teneffüste kurabiye kavanozu boşaldı. Konuş, kanıt topla, Pano\'da çıkar.',region:'Köy okulu, yağmurlu gün',color:'#8aa0b8',dark:.12,
 badges:[{id:'adil',n:'Adil Yargıç',d:'Kurabiye Kavanozu\'nda Pano\'da hiç yanlış çıkarım yapma.',g:'check',t:s=>!s.miss}],
 opening:[{art:`<rect width="300" height="170" fill="#7a90a8"/>${rain(24)}${CR.school(150,160,.5,INK,'#ffe8a0')}`,t:'Yağmurlu bir gün. Teneffüste kimse bahçeye çıkmadı.'},
  {art:`<rect width="300" height="170" fill="#6a5a4a"/><g transform="translate(150,110)"><rect x="-30" y="-56" width="60" height="66" rx="12" fill="${JAR}" opacity=".8" stroke="${INK}" stroke-width="3"/><rect x="-34" y="-68" width="68" height="14" rx="4" fill="#c8704a"/></g>`,t:'Zil çalıp sınıfa dönünce Öğretmen Nazım\'ın <b>kurabiye kavanozu</b> bomboş!'},
  {art:`<rect width="300" height="170" fill="#a8b8c8"/>${KN.map((n,i)=>CR.person(SH[i],80+i*70,168,.7,INK)).join('')}${CR.person('nazim',250,168,.7,INK,GOLD)}`,t:'Sınıfta üç öğrenci kalmıştı. Nazım: "Bugünkü ders: <b>kanıt</b>. Kimseyi kanıtsız suçlamak yok."'}],
 fragments:[],puzzles:['sinif','koridor','dolap','q1','q2'],letterFr:[],
 cards:CARDS_,questions:QUESTIONS,
 onEnter:n=>{if(n==='yuz')E.pts(0)},
 fixState:s=>{s.st.asked=s.st.asked||{}},
 secrets:{kurbaga4:{name:'Kurbağa',msg:'Yağmuru seven bir kurbağa okul bahçesine gelmiş.'}},
 ranks:[[700,'Adil Çırak'],[-1e9,'Çalışkan Çırak']],
 endText:'Konuştun, kanıt topladın ve Pano\'da doğru çıkarımı yaptın.',
 teaser:'Kavanozun dibinde eski bir etiket: "Fener Bayramı yaklaşıyor."',
 next:'Fener Bayramı',
 generate(R){const o={};o.c=R.int(3);o.why=R.pick(Object.keys(WHY));
  {const sz=R.shuffle([28,31,34,36,25]).slice(0,3);o.iz={sz,c:o.c,len:sz[o.c]};const opt=new Set([o.iz.len]);while(opt.size<4)opt.add(22+R.int(16));o.iz.opt=R.shuffle([...opt])}
  o.dz=rng(0,2).map(j=>{const L=2+j,pat=R.shuffle([0,1,2,3]).slice(0,L),s=rng(0,L*2).map(i=>pat[i%L]);return {s,a:pat[(L*2)%L]}});
  o.kr=R.pick([[140,700],[300,660],[460,720],[220,740]]);
  return CR.ltr(R,o)},
 freshState:()=>({coach:{},dq:0,asked:{}}),
 letter:()=>['','',''],ink:()=>'',
 evidence:(o,s)=>`<h3>Konuşmalar</h3><p class="muted">${Object.keys(s.st.asked||{}).length?`${Object.keys(s.st.asked).length} soru soruldu.`:'Henüz kimseyle konuşmadın.'}</p>`,
 hints:{koridor:o=>`İzin ucu ${o.iz.len} çizgisinde.`,dolap:o=>{const Q=o.dz[Math.min(S().st.dq,1)];return `Sıradaki şekil: ${SHP[Q.a]}.`},
  pano:o=>`Kim için kırıntılar ve ayak izi. Neden için defterden düşen not ve arkadaşının sözü. "Tarçın yemiştir" ve "şakacıdır" seni yanıltabilir.`},
 actions:{iz:iTap,dz:dTap,talk:b=>K.talk(+b,TT()),ask:b=>K.ask(b,TT())}
});
})();
