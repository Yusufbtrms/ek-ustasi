// Çırak 5: Fener Bayramı. Çıraklığın son sınavı: fener, bulmaca, Defter, renkli cam, konuşma ve Pano bir arada.
// Hikâye: bayram gecesi Büyük Fener'in camı çalındı. Üç tezgâhçıdan biri aldı (koda göre değişir); "U." imzalı bir not onu kandırmış.
(()=>{
const E=EK,SFX=E.SFX,K=E.kit,CR=E.cirak,up=K.up,rng=K.rng;
const S=()=>E.S,P=()=>E.P;
const INK='#2a1a3a',GOLD='#ffcf6b',CREAM='#fff6e4',RED='#e8503a';
const sky=`<rect width="600" height="800" fill="url(#sky)"/>`;
const tile=(x,y,w,h,ch,o={})=>K.tile(x,y,w,h,ch,{st:'#8a5a3a',c:INK,bg:CREAM,...o});
const stars=n=>rng(0,n).map(i=>`<circle cx="${(i*97)%600}" cy="${(i*53)%300}" r="${1+i%2}" fill="#fff4d0" opacity="${.4+(i%3)*.2}"/>`).join('');
const LC=['#ff6a4a','#ffcf4a','#6ad0ff','#9af07a'],LN=['kırmızı','sarı','mavi','yeşil'];
const lantern=(x,y,c,s=1,on=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 -26 V-14" stroke="${INK}" stroke-width="2"/><ellipse cy="0" rx="12" ry="15" fill="${c}" opacity="${on?.95:.35}"/>${on?`<ellipse cy="0" rx="18" ry="20" fill="${c}" opacity=".25"/>`:''}<path d="M-8 -13 H8 M-8 13 H8" stroke="${INK}" stroke-width="2"/></g>`;
const garland=y=>`<path d="M0 ${y} Q150 ${y+40} 300 ${y} T600 ${y}" stroke="${INK}" stroke-width="2" fill="none"/>`+rng(0,9).map(i=>{const x=30+i*68,yy=y+Math.sin(i/8*Math.PI*2)*10+18;return lantern(x,yy,LC[i%4],.7)}).join('');
const V=['helvaci','kuklaci','davulcu'],VN=['Helvacı Hüsnü','Kuklacı Leyla','Davulcu Rıza'],VS=['Hüsnü','Leyla','Rıza'],VA=["Hüsnü'yü","Leyla'yı","Rıza'yı"];
const TRACE=['yapışkan şeker','renkli boya','deri tozu'];
const SAK=[['kule','Çan kulesi'],['kayik','Göl kıyısındaki kayık'],['ambar','Eski ambar']];
const SXY={kule:[110,250],kayik:[300,200],ambar:[490,250]};
const PL=[['helva','Helva tezgâhı',120,500],['kukla','Kukla çadırı',480,500],['davul','Davul meydanı',300,700]];
const done=k=>!!S().done[k];
const sakN=k=>SAK.find(m=>m[0]===k)[1];
function frag(k,f,msg){const s=S();s.done[k]=1;E.pts(100,300,300);E.gain([f],msg);E.render()}
// ---------- helva: çoğul eki (-ler / -lar) ----------
const WORDS=['FENER','KUKLA','DAVUL','HELVA','ÇOCUK','GECE','YILDIZ','ATEŞ','MUM','KÖPRÜ','TÜRKÜ','IŞIK','ŞEKER','MASAL'];
const ince=w=>{const v=[...w].filter(c=>'AEIİOÖUÜ'.includes(c));return 'EİÖÜ'.includes(v[v.length-1])};
function hTap(v){const s=S(),o=P().ek,st=s.st;if(done('helva'))return;const w=o[st.hq],a=ince(w)?'LER':'LAR';
 if(v===a){SFX.good();st.hq++;if(st.hq>=o.length)return frag('helva','f1','Helva kutusunun altında yırtık bir not parçası!');return E.renderUI()}
 SFX.bad();E.pts(-10,300,600);E.toast(`Son ünlüye bak: ${w} kelimesinin son ünlüsü ${ince(w)?'ince':'kalın'}.`);E.renderUI()}
// ---------- kukla: fenerleri say ----------
function kTap(v){const s=S(),o=P().ks,st=s.st;if(done('kukla'))return;const Q=o[st.kq];
 if(+v===Q.a){SFX.good();st.kq++;if(st.kq>=o.length)return frag('kukla','f2','Kuklanın cebinden bir not parçası düştü!');return E.renderUI()}
 SFX.bad();E.pts(-10,300,600);E.toast(`Yeniden say: yalnızca ${LN[Q.c]} fenerler.`);E.renderUI()}
// ---------- davul: toplamı tutan iki davul ----------
function dTap(i){const s=S(),o=P().dv,st=s.st;if(done('davul'))return;i=+i;const Q=o[st.dq];
 if(st.dsel===i){st.dsel=null;return E.renderUI()}SFX.tone(140+Q.n[i]*12,.12,'triangle',.06);
 if(st.dsel==null){st.dsel=i;return E.renderUI()}
 const sum=Q.n[i]+Q.n[st.dsel];st.dsel=null;
 if(sum===Q.t){SFX.good();st.dq++;if(st.dq>=o.length)return frag('davul','f3','Davulun içinden yırtık bir not parçası çıktı!');return E.renderUI()}
 SFX.bad();E.pts(-10,300,600);E.toast(`Bu ikisi ${sum} ediyor; ${Q.t} lazım.`);E.renderUI()}
// ---------- sandık: fener kilidi (ışıkları söndür/yak) ----------
const NB=i=>[i,i-3,i+3,...(i%3?[i-1]:[]),...(i%3<2?[i+1]:[])].filter(j=>j>=0&&j<9);
function lTap(i){const s=S(),st=s.st;if(done('sandik'))return;NB(+i).forEach(j=>st.lo[j]^=1);st.lmv++;SFX.tone(400+(+i)*40,.08,'sine',.05);
 if(st.lo.every(v=>v)){s.done.sandik=1;E.pts(100,300,300);SFX.good();E.toast('Dokuz fener birden yandı; sandık açıldı!');E.card('cam',1);return E.render()}E.renderUI()}
// ---------- konuşmalar (suçluya göre değişir) ----------
function TT(){const o=P(),c=o.c;return {TP:VS,TPF:VN,TALK:VN.map((n,i)=>{const r=(i-c+3)%3,oth=(c+2)%3;return [
 {id:'nere',q:'Fener yakılırken neredeydin?',a:r===0?'Bütün gece tezgâhımın başındaydım, hiç ayrılmadım!':r===1?`Tezgâhımdaydım. Ama ${VA[c]} gördüm: bir ara tezgâhını bırakıp Büyük Fener'e doğru yürüdü.`:'Davul sesinden başka bir şey duymadım; ben hep buradaydım.',card:r===1?'tanik':null},
 {id:'gor',q:'Gece garip bir şey gördün mü?',a:r===0?`${VA[oth]} fener direğinin dibinde gördüm, kesin o almıştır!`:r===2?`Gece yarısı biri, elinde sönük bir fenerle ${sakN(o.sak).toLocaleLowerCase('tr')} tarafına gitti.`:'Gökyüzündeki fenerleri izledim; başka bir şey görmedim.',card:r===0?'yalan':r===2?'isik':null}].map(t=>t.card?t:{id:t.id,q:t.q,a:t.a})})}}

const scenes={
 map:{dark:.42,sky:['#1a1040','#3a2060','#6a3a6a'],
  sound:()=>({drone:[130.8,196,261.6],ev:[['bell',5,9]]}),
  hid:()=>{const [x,y]=P().izp;return [{id:'iz',card:'iz',x,y,kind:'card',art:`<g transform="translate(${x},${y})" fill="${['#ffe8a0','#ff7ad0','#a8784a'][P().c]}">${rng(0,5).map(i=>`<circle cx="${i*9-18}" cy="${(i%2)*7}" r="${3+i%2}"/>`).join('')}</g>`},
   {id:'baykus5',x:540,y:330,kind:'secret',art:`<g transform="translate(540,330)" fill="#8a7a6a"><ellipse rx="14" ry="18"/><circle cx="-5" cy="-6" r="4" fill="#ffe08a"/><circle cx="5" cy="-6" r="4" fill="#ffe08a"/></g>`},
   {id:'yag5',x:60,y:760,kind:'oil',art:K.oil(60,760)}]},
  art:()=>{const lit=done('son');return sky+stars(40)+garland(330)+`<path d="M0 800 V560 Q300 530 600 560 V800Z" fill="#3a2a4a"/><g transform="translate(300,560)"><rect x="-5" y="-200" width="10" height="200" fill="${INK}"/><path d="M-50 -200 H50" stroke="${INK}" stroke-width="6"/><g transform="translate(0,-160)"><path d="M-30 -40 H30 L38 40 H-38Z" fill="${lit?GOLD:'#4a3a5a'}" stroke="${INK}" stroke-width="4"/>${lit?`<circle r="80" fill="${GOLD}" opacity=".25"/>`:''}<circle r="12" fill="${lit?'#fff':'#2a1a3a'}"/></g></g>`},
  ui:()=>{const s=S();let u='';PL.forEach(([k,n,x,y])=>u+=CR.mark(k,n,x,y,{done:done(k),hot:!done(k),ink:INK}));if(s.done.q2)u+=CR.mark('sandik',sakN(P().sak),...SXY[P().sak],{done:done('sandik'),hot:!done('sandik'),ink:'#6a2a3a'});return u},
  panel:()=>{const s=S(),o=P();
   if(done('sandik'))return `<h2>Bayram gecesi</h2><p>Cam elinde! Büyük Fener'e dön ve yak.</p><div class="row"><button class="btn pri" data-k="go:son">Büyük Fener'i yak</button></div>`;
   if(s.done.q2)return `<h2>Bayram gecesi</h2><p>Cam <b>${({kule:'çan kulesinde',kayik:'göl kıyısındaki kayıkta',ambar:'eski ambarda'})[o.sak]}</b> saklanıyor. Haritada oraya dokun.</p>`;
   const nf=Object.keys(s.fr).length,nc=Object.keys(s.cards).length;
   const tip=!s.cards.iz?'Büyük Fener\'in camı yerinden sökülmüş. <b>Fenerini</b> direğin çevresinde gezdir: hırsız iz bırakmış olabilir.':nf<3?'Tezgâhları dolaş, bulmacaları çöz: her birinde yırtık bir not parçası var. Tezgâhçılarla da konuş.':!s.ltr.ok?'Üç parça tamam: <b>Defter</b>\'de notu birleştir.':!s.ltr.ink?(s.lenses.kirmizi?'Notun altında görünmez yazı var. <b>Kırmızı camı</b> seç ve Defter\'de üstünü ov.':'Notun altında görünmez yazı var ama mavi değil, <b>kırmızı</b> mürekkep. Kırmızı camı bir yerde bulman lazım: karanlık bir köşeye fenerle bak.'):'Elindeki kanıtlarla <b>Pano</b>\'ya geç: kim aldı, nereye sakladı?';
   return `<h2>Bayram gecesi</h2><p>Köyün Fener Bayramı! Ama <b>Büyük Fener</b> yanmıyor: camı sökülmüş. Öğretmen Nazım: "Çıraklığının son sınavı bu. Bildiğin her şeyi kullan."</p><p class="muted">Not parçası: ${nf}/3 · Kanıt kartı: ${nc}</p>${CR.tip(tip)}<div class="row">${K.talkRow(TT())}</div>`}},
 helva:{dark:.15,sky:['#3a1a4a','#6a3a5a','#a8605a'],
  sound:()=>({drone:[196,246.9],ev:[['tick',1,1.4]]}),
  art:()=>sky+stars(20)+garland(120)+`<rect x="60" y="560" width="480" height="40" fill="#8a5a3a"/><path d="M40 560 L300 480 L560 560Z" fill="${RED}" opacity=".85"/>`+rng(0,6).map(i=>`<rect x="${90+i*72}" y="530" width="50" height="30" rx="4" fill="#e8c888"/>`).join('')+CR.person('x',480,800,1.1,INK,GOLD),
  ui:()=>{const s=S(),o=P().ek,st=s.st;if(done('helva'))return `<text x="300" y="300" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="30" fill="${GOLD}">${o.map(w=>w+(ince(w)?'LER':'LAR')).slice(0,2).join(' · ')}</text>`;
   const w=o[st.hq];let u=`<rect x="90" y="220" width="420" height="100" rx="14" fill="${CREAM}" stroke="${INK}" stroke-width="2"/><text x="300" y="285" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="36" fill="${INK}">${w} + ?</text>`;
   ['LER','LAR'].forEach((v,i)=>u+=tile(150+i*170,360,130,70,'-'+v.toLocaleLowerCase('tr'),{k:'ek5:'+v,fs:30}));return u+`<text x="300" y="470" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${CREAM}">${st.hq+1}/${o.length}</text>`},
  panel:()=>done('helva')?`<h2>Helva tezgâhı</h2><p>Hüsnü'nün kutuları sayıldı. Not parçası Defter'inde.</p><div class="row">${CR.back}</div>`:
   `<h2>Helva tezgâhı</h2><p>Helvacı Hüsnü kutularına etiket yazıyor ama çoğul ekini karıştırmış. Kelimeye doğru eki seç.</p>${CR.tip('Son ünlü <b>e, i, ö, ü</b> ise <b>-ler</b>; <b>a, ı, o, u</b> ise <b>-lar</b>.')}<div class="row">${E.hintBtn('helva')}${CR.back}</div>`},
 kukla:{dark:.72,sky:['#1a0a2a','#2a1440','#3a2050'],
  sound:()=>({drone:[110,164.8],ev:[['drip',3,6]]}),
  hid:()=>{const [x,y]=P().cam;return [{id:'kcam5',x,y,kind:'lens',give:'kirmizi',art:`<g transform="translate(${x},${y}) rotate(-20)"><path d="M-14 -8 L14 -10 L10 10 L-12 8Z" fill="#ff3a2a" opacity=".85" stroke="#fff" stroke-width="1.5"/></g>`}]},
  art:()=>sky+`<path d="M0 120 L300 40 L600 120 V800 H0Z" fill="#4a1a3a"/><rect x="150" y="160" width="300" height="160" fill="#2a0a1a" stroke="${GOLD}" stroke-width="4"/>`+[0,1].map(i=>`<g transform="translate(${240+i*120},320)"><path d="M0 -150 V-110" stroke="${GOLD}" stroke-width="1"/><circle cy="-96" r="14" fill="${INK}"/><path d="M-16 -80 H16 L20 -20 H-20Z" fill="${INK}"/></g>`).join(''),
  ui:()=>{const s=S(),o=P().ks,st=s.st;if(done('kukla'))return '';const Q=o[Math.min(st.kq,o.length-1)];let u=Q.l.map(([x,y,c])=>lantern(x,y,LC[c],.9)).join('');
   u+=`<rect x="110" y="520" width="380" height="52" rx="12" fill="${CREAM}" stroke="${INK}" stroke-width="2"/><text x="300" y="554" text-anchor="middle" font-family="Inter" font-weight="800" font-size="20" fill="${INK}">Kaç tane ${LN[Q.c]} fener var?</text>`;
   Q.opt.forEach((v,i)=>u+=tile(110+i*100,600,84,64,String(v),{k:'ks:'+v,fs:26}));return u+`<text x="300" y="700" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${CREAM}">${st.kq+1}/${o.length}</text>`},
  panel:()=>{const s=S();return done('kukla')?`<h2>Kukla çadırı</h2><p>Leyla'nın fenerleri sayıldı. Not parçası Defter'inde.${s.lenses.kirmizi?'':' Çadırın karanlık köşelerine fenerle baktın mı?'}</p>${s.lenses.kirmizi?'':CR.tip('Karanlık köşelerde parlayan bir şey olabilir.')}<div class="row">${CR.back}</div>`:
   `<h2>Kukla çadırı</h2><p>Kuklacı Leyla gösteri için fenerleri renklerine göre sayıyor. Sorulan renkteki fenerleri say.</p><div class="row">${E.hintBtn('kukla')}${CR.back}</div>`}},
 davul:{dark:.2,sky:['#2a1440','#5a2a5a','#8a4a5a'],
  sound:()=>({ev:[['tick',.6,.8]]}),
  art:()=>sky+stars(24)+garland(140)+`<path d="M0 800 V600 H600 V800Z" fill="#4a2a3a"/>`+CR.person('x',520,800,1,INK,GOLD),
  ui:()=>{const s=S(),o=P().dv,st=s.st;if(done('davul'))return '';const Q=o[st.dq];
   let u=`<rect x="140" y="200" width="320" height="70" rx="14" fill="${CREAM}" stroke="${INK}" stroke-width="2"/><text x="300" y="246" text-anchor="middle" font-family="Inter" font-weight="800" font-size="24" fill="${INK}">İki davul: toplam ${Q.t}</text>`;
   Q.n.forEach((v,i)=>{const x=150+(i%3)*150,y=360+Math.floor(i/3)*150,sel=st.dsel===i;u+=`<g data-k="dv:${i}" style="cursor:pointer" transform="translate(${x},${y})"><ellipse cy="40" rx="56" ry="20" fill="#6a3a2a"/><rect x="-56" y="0" width="112" height="40" fill="#8a4a2a"/><ellipse rx="56" ry="20" fill="${sel?GOLD:'#f0dcb0'}" stroke="${INK}" stroke-width="3"/><text y="9" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="26" fill="${INK}">${v}</text></g>`});
   return u+`<text x="300" y="690" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${CREAM}">${st.dq+1}/${o.length}</text>`},
  panel:()=>done('davul')?`<h2>Davul meydanı</h2><p>Rıza'nın davulları akort edildi. Not parçası Defter'inde.</p><div class="row">${CR.back}</div>`:
   `<h2>Davul meydanı</h2><p>Davulcu Rıza'nın ritmi için iki davul birlikte çalınmalı: üstlerindeki sayıların toplamı istenen sayı olsun. İki davula dokun.</p><div class="row">${E.hintBtn('davul')}${CR.back}</div>`},
 sandik:{dark:.5,sky:['#140a2a','#2a1a40','#3a2a50'],
  sound:()=>({drone:[98,146.8],ev:[['drip',3,7]]}),
  art:()=>sky+stars(30)+`<path d="M0 800 V600 H600 V800Z" fill="#2a1a2a"/><rect x="120" y="260" width="360" height="380" rx="12" fill="#6a4a2a" stroke="${INK}" stroke-width="5"/>`,
  ui:()=>{const s=S(),st=s.st;if(!st.lo)st.lo=[...P().lo.start];if(done('sandik'))return `<g transform="translate(300,440)"><path d="M-40 -50 H40 L50 50 H-50Z" fill="#d8f0ff" opacity=".9" stroke="${GOLD}" stroke-width="4"/><circle r="70" fill="${GOLD}" opacity=".2"/></g>`;
   let u='';st.lo.forEach((v,i)=>{const x=200+(i%3)*100,y=330+Math.floor(i/3)*100;u+=`<g data-k="lo:${i}" style="cursor:pointer"><rect x="${x-40}" y="${y-40}" width="80" height="80" rx="10" fill="#3a2a1a" stroke="${INK}" stroke-width="2"/>${lantern(x,y+8,v?GOLD:'#5a4a3a',1.3,v)}</g>`});return u},
  panel:()=>done('sandik')?`<h2>${sakN(P().sak)}</h2><p>Sandığın içinde Büyük Fener'in <b>camı</b>! Yanında katlanmış bir kâğıt da var.</p><div class="row"><button class="btn pri" data-k="go:map">Meydana dön</button></div>`:
   `<h2>${sakN(P().sak)}</h2><p>Burada eski bir sandık var. Kapağında dokuz küçük fener: <b>hepsi yanınca</b> sandık açılıyor. Bir fenere dokununca o ve komşuları (üst, alt, sağ, sol) değişir.</p>${CR.tip('Acele etme: önce hangi fenerin neyi değiştirdiğini dene. Hamle: '+S().st.lmv)}<div class="row">${E.hintBtn('sandik')}<button class="btn" data-k="lo5r">Sıfırla</button>${CR.back}</div>`},
 son:{noDark:1,sky:['#2a1450','#6a3a7a','#d0805a'],
  sound:()=>({drone:[261.6,329.6,392],ev:[['bell',2,4]]}),
  art:()=>sky+stars(50)+garland(200)+`<path d="M0 800 V600 Q300 570 600 600 V800Z" fill="#3a2a4a"/><g transform="translate(300,560)"><rect x="-5" y="-200" width="10" height="200" fill="${INK}"/><g transform="translate(0,-160)"><circle r="130" fill="${GOLD}" opacity=".18"/><circle r="80" fill="${GOLD}" opacity=".3"/><path d="M-30 -40 H30 L38 40 H-38Z" fill="${GOLD}" stroke="${INK}" stroke-width="4"/><circle r="12" fill="#fff"/></g></g>`+CR.person('x',120,800,1,INK,GOLD)+CR.person('nazim',470,800,1,INK,GOLD)+CR.person('cirak',380,800,.9,INK,GOLD),
  ui:()=>'',
  panel:()=>{const o=P();return `<h2>Büyük Fener yandı!</h2><p>Bütün köy alkışlıyor. <b>${VN[o.c]}</b> utanarak yanına geliyor: "Bir yabancı bu notu bıraktı, karşılığında altın verecekti… Özür dilerim." Notun altında yalnızca iki harf var: <b>— U.</b></p><p>Öğretmen Nazım notu alıp uzun uzun bakıyor, sonra cebine koyuyor. "U. mu… Eskiden böyle imzalayan birini tanırdım. Neyse, bu gece bayram!"</p>${CR.tip('Çıraklığın bitti! Artık <b>Kalfa</b> vakalarına hazırsın: orada her şey biraz daha zor, ama sen hazırsın.')}<div class="row"><button class="btn pri" data-k="end">Bölümü bitir</button></div>`}}
};

const CARDS_={
 iz:{t:'Cam yuvasındaki iz',x:o=>`Büyük Fener'in boş cam yuvasında ${TRACE[o.c]} izi var.`,src:'Fener direği (fener)',sup:{q1:o=>V[o.c]}},
 tanik:{t:'Tanığın sözü',x:o=>`"${VA[o.c]} gördüm: tezgâhını bırakıp Büyük Fener'e yürüdü."`,src:'Bir tezgâhçı',sup:{q1:o=>V[o.c]}},
 yalan:{t:'Parmakla gösterme',x:o=>`"${VA[(o.c+2)%3]} fener direğinin dibinde gördüm, kesin o almıştır!"`,src:'Bir tezgâhçı',sup:{q1:o=>V[(o.c+2)%3]}},
 isik:{t:'Sönük fener',x:o=>`"Gece yarısı biri, elinde sönük bir fenerle ${sakN(o.sak).toLocaleLowerCase('tr')} tarafına gitti."`,src:'Bir tezgâhçı',sup:{q2:o=>o.sak}},
 murekkep:{t:'Kırmızı mürekkep',x:o=>`Notun altındaki görünmez yazı: "Saklama yeri: ${sakN(o.sak)}."`,src:'Defter (kırmızı cam)',sup:{q2:o=>o.sak}},
 cam:{t:'Büyük Fener\'in camı',x:'Sandıkta bulundu.',src:'Saklama yeri'}};
const QUESTIONS=[
 {id:'q1',q:'Camı kim aldı?',need:2,opts:()=>V.map((k,i)=>[k,VN[i]]),answer:o=>V[o.c],ok:'Doğru! İz ve tanık aynı kişiyi gösteriyor.',
  wrong:()=>'Kanıtlar başka birini gösteriyor. Cam yuvasındaki ize bak: o iz kimin tezgâhından gelir?'},
 {id:'q2',q:'Camı nereye sakladı?',need:2,opts:()=>SAK.map(m=>[m[0],m[1]]),answer:o=>o.sak,ok:'Doğru! Görünmez yazı ve tanık aynı yeri söylüyor.',
  wrong:()=>'Notun altındaki görünmez yazıyı okudun mu? Kırmızı cam gerekebilir.'}];

EK.add({...CR.base,
 id:'cirak5',title:'Çırak 5 · Fener Bayramı',start:'map',scenes,requires:'cirak4',
 thumb:`<rect width="80" height="80" fill="#2a1450"/>${[0,1,2,3].map(i=>lantern(12+i*19,22+(i%2)*6,LC[i],.45)).join('')}<g transform="translate(40,70)"><rect x="-2" y="-34" width="4" height="34" fill="#000"/><path d="M-9 -44 H9 L11 -26 H-11Z" fill="${GOLD}"/></g>`,
 blurb:'Bayram gecesi Büyük Fener\'in camı kayboldu. Çıraklığın son sınavı: her şey bir arada.',region:'Köy meydanı, bayram gecesi',color:'#6a3a8a',dark:.42,
 badges:[{id:'bayram',n:'Bayram Feneri',d:'Fener Bayramı\'nı hiç ipucu almadan bitir.',g:'star',t:s=>!s.hints}],
 opening:[{art:`<rect width="300" height="170" fill="#2a1450"/>${stars(16)}${rng(0,6).map(i=>lantern(25+i*50,40+(i%2)*14,LC[i%4],.7)).join('')}`,t:'Bu gece köyde <b>Fener Bayramı</b> var. Meydan rengârenk fenerlerle dolu.'},
  {art:`<rect width="300" height="170" fill="#1a0a30"/><g transform="translate(150,165)"><rect x="-3" y="-120" width="6" height="120" fill="#000"/><path d="M-20 -140 H20 L26 -90 H-26Z" fill="#4a3a5a" stroke="#000" stroke-width="3"/></g>`,t:'Ama tam yakılacağı sırada fark edildi: <b>Büyük Fener</b>\'in camı yerinde yok!'},
  {art:`<rect width="300" height="170" fill="#3a2060"/>${CR.person('nazim',110,168,.7,INK,GOLD)}${CR.person('cirak',190,168,.62,INK,GOLD)}`,t:'Öğretmen Nazım: "Çıraklığının son sınavı bu. Feneri, Defter\'i, Pano\'yu… hepsini kullan."'}],
 fragments:['f1','f2','f3'],puzzles:['helva','kukla','davul','q1','q2','sandik'],letterFr:['f1','f2','f3'],letterTitle:'Yırtık not',
 cards:CARDS_,questions:QUESTIONS,
 lenses:{kirmizi:{name:'Kırmızı cam',desc:'Kırmızı ışık kırmızı mürekkebi gösterir.'}},inkLens:'kirmizi',
 onInk:()=>E.card('murekkep'),
 onEnter:n=>{if(n==='kukla'&&!S().lenses.kirmizi)CR.coach('kukla5','Karanlık çadır','Çadır çok karanlık. Fenerleri saymak kolay, ama çadırın <b>köşelerinde</b> başka bir şey parlıyor olabilir: fenerini gezdir.')},
 fixState:s=>{s.st.asked=s.st.asked||{}},
 secrets:{baykus5:{name:'Baykuş',msg:'Fener direğinin tepesinden bir baykuş bayramı izliyor.'}},
 ranks:[[800,'Usta Adayı Çırak'],[600,'Parlak Çırak'],[-1e9,'Çalışkan Çırak']],
 endText:'Çıraklığı bitirdin: feneri, bulmacaları, Defter\'i, renkli camı ve Pano\'yu birlikte kullandın.',
 teaser:'Nazım\'ın cebine koyduğu notun arkasında soluk bir harita var: değirmenin yolu işaretlenmiş.',
 next:'Kayıp Kuzu',
 generate(R){const o={};o.c=R.int(3);o.sak=R.pick(SAK)[0];
  o.ek=R.shuffle(WORDS).slice(0,4);
  o.ks=rng(0,3).map(()=>{const c=R.int(4),l=[];const spots=R.shuffle(rng(0,15)).slice(0,10);spots.forEach((p,j)=>l.push([110+(p%5)*95,180+Math.floor(p/5)*110,j<3+R.int(3)?c:(c+1+R.int(3))%4]));const a=l.filter(x=>x[2]===c).length,opt=new Set([a]);while(opt.size<4)opt.add(Math.max(1,a+R.pick([-2,-1,1,2])));return {c,l,a,opt:[...opt].sort((x,y)=>x-y)}});
  o.dv=rng(0,2).map(()=>{for(;;){const n=R.shuffle(rng(1,16)).slice(0,6),i=R.int(6);let j=R.int(5);if(j>=i)j++;const t=n[i]+n[j];let c=0;for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)if(n[a]+n[b]===t)c++;if(c===1)return {n,t,p:[i,j]}}});
  {const pr=R.shuffle(rng(0,9)).slice(0,3);const lo=Array(9).fill(1);pr.forEach(i=>NB(i).forEach(j=>lo[j]^=1));if(lo.every(v=>v)){NB(4).forEach(j=>lo[j]^=1);pr.push(4)}o.lo={start:lo,pr}}
  o.izp=R.pick([[230,520],[370,520],[260,470],[350,480]]);o.cam=R.pick([[80,700],[520,700],[90,250],[510,250]]);
  return CR.ltr(R,o)},
 freshState:()=>({coach:{},hq:0,kq:0,dq:0,dsel:null,lmv:0,asked:{}}),
 letter:()=>['"Bayram gecesi Büyük Fener\'in camını sök."','"Kimseye görünmeden sakla; sabah gelip alacağım."','"Karşılığı bir kese altın. — U."'],
 ink:o=>`Saklama yeri: ${sakN(o.sak)}`,
 evidence:(o,s)=>'',
 hints:{helva:o=>{const w=o.ek[Math.min(S().st.hq,3)];return `${w}${ince(w)?'LER':'LAR'}: son ünlü ${ince(w)?'ince':'kalın'}.`},
  kukla:o=>{const Q=o.ks[Math.min(S().st.kq,2)];return `${Q.a} tane ${LN[Q.c]} fener var.`},
  davul:o=>{const Q=o.dv[Math.min(S().st.dq,1)];return `${Q.n[Q.p[0]]} ve ${Q.n[Q.p[1]]} yazan davullar.`},
  sandik:o=>`Sıfırla ve şu fenerlere birer kez dokun: ${o.lo.pr.map(i=>['sol üst','üst orta','sağ üst','sol orta','orta','sağ orta','sol alt','alt orta','sağ alt'][i]).join(', ')}.`,
  pano:o=>'Kim için cam yuvasındaki iz ve tanığın sözü. Nereye için kırmızı mürekkep ve sönük fenerli kişiyi gören tanık. Parmakla gösteren seni yanıltıyor olabilir.'},
 actions:{ek5:hTap,ks:kTap,dv:dTap,lo:lTap,lo5r:()=>{const st=S().st;st.lo=[...P().lo.start];st.lmv=0;E.renderUI();E.panel()},talk:b=>K.talk(+b,TT()),ask:b=>K.ask(b,TT())}
});
})();
