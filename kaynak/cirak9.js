// Çırak 9: Pazar Karmaşası. Öğrettiği: mantık çizelgesi (✓/✗ işaretleme), terazide sahte keseyi bulmak,
// -lı/-li/-lu/-lü eki, görsel fark bulmak. Kalfa vakalarındaki çizelgelere hazırlık.
// Hikâye: cumartesi pazarında sahte paralar dolaşıyor. Kim getirdi, hangi tezgâhta harcadı? (koda göre)
(()=>{
const E=EK,SFX=E.SFX,K=E.kit,CR=E.cirak,rng=K.rng;
const S=()=>E.S,P=()=>E.P;
const INK='#3a2a1a',CREAM='#fffaf0',GOLD='#ffcf6b',RED='#c8503a',GREEN='#3a8a5a';
const sky=`<rect width="600" height="800" fill="url(#sky)"/>`;
const tile=(x,y,w,h,ch,o={})=>K.tile(x,y,w,h,ch,{st:'#8a6a4a',c:INK,bg:CREAM,...o});
const MU=['kemal','leyla','osman'],MN=['Kemal Bey','Leyla Hanım','Osman Usta'],MA=["Kemal Bey'i","Leyla Hanım'ı","Osman Usta'yı"],MD=["Kemal Bey'e","Leyla Hanım'a","Osman Usta'ya"];
const TZ=['peynir','balik','cicek'],TN=['Peynirci','Balıkçı','Çiçekçi'],TA=['peynirciden','balıkçıdan','çiçekçiden'],TC=['#f0d890','#8ab0d0','#e890b0'];
const PL=[['cizelge','Pazar defteri',300,330],['terazi','Terazi',130,470],['etiket','Etiketçi',470,470]];
const done=k=>!!S().done[k];
function solve(k,c,msg){const s=S();s.done[k]=1;E.pts(100,300,300);if(c)E.card(c,1);E.toast(msg);SFX.good();E.render()}
const coin=(x,y,r,fake,o={})=>`<g transform="translate(${x},${y})"><circle r="${r}" fill="${fake&&o.dim?'#e0c060':'#f0c040'}" stroke="#a07820" stroke-width="3"/><circle r="${r*.72}" fill="none" stroke="#a07820" stroke-width="1.5"/>${fake==='yildiz'?'':`<path d="M0 ${-r*.45} L${r*.13} ${-r*.13} L${r*.45} ${-r*.13} L${r*.2} ${r*.08} L${r*.3} ${r*.42} L0 ${r*.22} L${-r*.3} ${r*.42} L${-r*.2} ${r*.08} L${-r*.45} ${-r*.13} L${-r*.13} ${-r*.13}Z" fill="#a07820"/>`}${fake==='kenar'?'':`<circle r="${r*.9}" fill="none" stroke="#a07820" stroke-width="1" stroke-dasharray="3 3"/>`}</g>`;
// ---------- çizelge ----------
// Her hücre: 0 boş, 1 ✓, 2 ✗. Kontrol: ✓'ler tam doğru eşleşmeyi göstermeli.
function gTap(i){const s=S(),st=s.st;if(done('cizelge'))return;i=+i;st.gr[i]=(st.gr[i]+1)%3;SFX.tone(st.gr[i]===1?660:st.gr[i]===2?330:480,.06,'triangle',.04);E.renderUI()}
function gChk(){const s=S(),st=s.st,o=P();if(done('cizelge'))return;const ok=rng(0,3).every(r=>rng(0,3).every(c=>(st.gr[r*3+c]===1)===(o.perm[r]===c)));
 if(ok)return solve('cizelge','cizelge','Çizelge tamam! Kim nereden alışveriş yaptı, artık belli.');
 const nv=st.gr.filter(v=>v===1).length;SFX.bad();E.pts(-10,300,600);E.toast(nv<3?'Her satırda bir ✓ olmalı. Önce kesin olmayanlara ✗ koy.':'Bir ipucuyla çelişen bir ✓ var. İpuçlarını yeniden oku.');E.renderUI()}
// ---------- terazi: sahte kese ----------
function tPut(i){const s=S(),st=s.st,o=P().tr;if(done('terazi'))return;i=+i;if(st.tl.includes(i))st.tl=st.tl.filter(x=>x!==i);else if(st.tl.length<2)st.tl.push(i);else st.tl=[i];st.tres=null;SFX.tone(400,.05,'sine',.04);E.renderUI()}
function tWeigh(){const s=S(),st=s.st,o=P().tr[st.trq];if(st.tl.length!==2)return E.toast('Teraziye iki kese koy.');const [a,b]=st.tl;st.tres=a===o.f?1:b===o.f?-1:0;st.tw++;SFX.tone(220,.2,'triangle',.06);E.renderUI()}
function tPick(i){const s=S(),st=s.st,R=P().tr;if(done('terazi'))return;const o=R[st.trq];
 if(+i===o.f){SFX.good();st.trq++;st.tl=[];st.tres=null;if(st.trq>=R.length)return solve('terazi','terazi',`Sahte para ${TA[P().tz]} gelen kesedeymiş!`);return E.renderUI()}
 SFX.bad();E.pts(-10,300,600);E.toast('Sahte kese daha hafiftir. Önce tart, sonra seç.');E.renderUI()}
// ---------- etiketçi: -lı/-li/-lu/-lü ----------
const WORDS=['PEYNİR','BAL','TUZ','SÜT','ÇİÇEK','ŞEKER','SU','YAĞ','ÜZÜM','ET','KÖMÜR','ODUN','PARA','GÖZ','KUM','RENK','ÇİZGİ','YILDIZ','BOYA','ÇAMUR'];
const ekOf=w=>{const v=[...w].filter(c=>'AEIİOÖUÜ'.includes(c)),l=v[v.length-1];return 'L'+({A:'I',I:'I',E:'İ',İ:'İ',O:'U',U:'U',Ö:'Ü',Ü:'Ü'}[l])};
function eTap(v){const s=S(),o=P().ek,st=s.st;if(done('etiket'))return;const w=o[st.eq];
 if(v===ekOf(w)){SFX.good();st.eq++;if(st.eq>=o.length)return solve('etiket','boya',`Etiketçi defterine bakıyor: "Yaldız boyasını bu hafta yalnızca ${MD[P().c]} sattım."`);return E.renderUI()}
 SFX.bad();E.pts(-10,300,600);E.toast('Son ünlüye bak: a/ı → -lı, e/i → -li, o/u → -lu, ö/ü → -lü.');E.renderUI()}
// ---------- son: sahte paraları ayır ----------
function aTap(i){const s=S(),st=s.st,o=P().ay;if(done('ayir'))return;i=+i;if(st.af.includes(i))return;
 if(o.f.includes(i)){SFX.good();st.af.push(i);if(st.af.length>=o.f.length){s.done.ayir=1;E.pts(100,300,300);E.toast('Bütün sahte paralar ayrıldı!');return E.render()}return E.renderUI()}
 SFX.bad();E.pts(-10,300,600);E.toast('Bu para gerçek. Sahte paralarda bir şey eksik: yıldıza ve kenara bak.');E.renderUI()}
// ---------- konuşmalar ----------
function TT(){const o=P(),c=o.c;return {TP:['Kemal','Leyla','Osman'],TPF:MN,TALK:MN.map((n,i)=>{const r=(i-c+3)%3,oth=(c+1)%3;return [
 {id:'para',q:'Sahte parayı kim getirmiş olabilir?',a:r===0?`Bana sorarsan ${MA[oth]} izle; cebi hep şıkır şıkır!`:'Bilmiyorum, ama paranın ışıltısı tuhaftı; sanki boyanmış gibi.',card:r===0?'yalan':null},
 {id:'kasa',q:'Tezgâhlarda bir şey duydun mu?',a:r===1?`${TN[o.tz]} söylendi: "Kasamda bir para çok hafif, sahte bu!"`:'Herkes kendi derdinde; pazar çok kalabalıktı.',card:r===1?'kasa':null}].map(t=>t.card?t:{id:t.id,q:t.q,a:t.a})})}}

const scenes={
 map:{dark:.1,sky:['#f0c890','#f8dcb0','#fff4e0'],
  sound:()=>({drone:[196,246.9,293.7],ev:[['bird',3,6],['clap',6,10]]}),
  hid:()=>{const [x,y]=P().izp;return [{id:'iz',card:'iz',x,y,kind:'card',art:`<g transform="translate(${x},${y})">${rng(0,4).map(i=>`<circle cx="${i*10-15}" cy="${(i%2)*6}" r="3" fill="#f0c040"/>`).join('')}</g>`},
   {id:'kedi9',x:540,y:740,kind:'secret',art:`<g transform="translate(540,740)" fill="#6a4a2a"><ellipse rx="16" ry="10"/><circle cx="14" cy="-8" r="7"/><path d="M10 -14 L12 -20 L15 -14Z M16 -14 L19 -20 L20 -13Z"/></g>`},
   {id:'yag9',x:60,y:760,kind:'oil',art:K.oil(60,760)}]},
  art:()=>sky+`<path d="M0 800 V620 H600 V800Z" fill="#c8a878"/>`+TZ.map((t,i)=>`<g transform="translate(${110+i*190},650)"><rect x="-70" y="-60" width="140" height="60" fill="#8a5a3a"/><path d="M-80 -60 L-60 -110 H60 L80 -60Z" fill="${TC[i]}"/><text y="-74" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="14" fill="${INK}">${TN[i]}</text></g>`).join(''),
  ui:()=>{const s=S();let u='';PL.forEach(([k,n,x,y])=>u+=CR.mark(k,n,x,y,{done:done(k),hot:!done(k),ink:INK}));if(s.done.q1&&s.done.q2)u+=CR.mark('ayir','Paraları ayır',300,170,{done:done('ayir'),hot:!done('ayir'),ink:'#6a3a2a'});return u},
  panel:()=>{const s=S(),nc=Object.keys(s.cards).length;
   if(done('ayir'))return `<h2>Pazar</h2><p>Sahte paralar ayrıldı.</p><div class="row"><button class="btn pri" data-k="go:son">Muhtara götür</button></div>`;
   if(s.done.q1&&s.done.q2)return `<h2>Pazar</h2><p>Kim getirdi, nerede harcadı, belli. Şimdi kasalardaki <b>sahte paraları ayır</b>.</p>`;
   const tip=!done('cizelge')?'Bugünkü yeni şey: <b>mantık çizelgesi</b>. Pazar defterinden başla.':nc>=4?'Kanıtlar hazır: <b>Pano</b>\'da kim getirdi, hangi tezgâhta harcandı, çıkar.':'Terazide sahte keseyi bul, etiketçiye uğra. Pazardakilerle konuş, yerde parlayan bir şey var mı bak.';
   return `<h2>Cumartesi pazarı</h2><p>Pazarda <b>sahte altın paralar</b> dolaşıyor. Muhtar: "Üç müşteri, üç tezgâh. Biri sahte parayla alışveriş yaptı."</p><p class="muted">Kanıt kartı: ${nc}</p>${CR.tip(tip)}<div class="row">${K.talkRow(TT())}</div>`}},
 cizelge:{dark:0,sky:['#f0d8b0','#f8e8c8','#fff8ec'],
  sound:()=>({ev:[['tick',1.5,2]]}),
  art:()=>sky+`<rect x="30" y="90" width="540" height="680" rx="10" fill="#f4e8d0" stroke="#8a6a4a" stroke-width="4"/>`,
  ui:()=>{const s=S(),o=P(),st=s.st,ok=done('cizelge');const X=190,Y=330,CW=120,RH=80;
   let u=o.clues.map((c,i)=>`<foreignObject x="50" y="${100+i*62}" width="500" height="58"><div xmlns="http://www.w3.org/1999/xhtml" style="font:600 18px/1.3 Inter,sans-serif;color:${INK}">${i+1}. ${c}</div></foreignObject>`).join('');
   TN.forEach((t,c)=>u+=`<text x="${X+c*CW+CW/2}" y="${Y-14}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="16" fill="${INK}">${t}</text>`);
   MN.forEach((m,r)=>{u+=`<text x="${X-12}" y="${Y+r*RH+RH/2+6}" text-anchor="end" font-family="Inter" font-weight="800" font-size="17" fill="${INK}">${m}</text>`;
    TN.forEach((t,c)=>{const i=r*3+c,v=ok?(o.perm[r]===c?1:2):st.gr[i];u+=`<g ${ok?'':`data-k="gc:${i}" style="cursor:pointer"`}><rect x="${X+c*CW+3}" y="${Y+r*RH+3}" width="${CW-6}" height="${RH-6}" rx="8" fill="${v===1?'#d8f0d8':v===2?'#f8dcd4':'#fff'}" stroke="#8a6a4a" stroke-width="2"/><text x="${X+c*CW+CW/2}" y="${Y+r*RH+RH/2+14}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="38" fill="${v===1?GREEN:RED}">${v===1?'✓':v===2?'✗':''}</text></g>`})});
   if(!ok)u+=tile(200,600,200,66,'Kontrol et',{k:'gchk',fs:22,ff:'Inter',bg:'#ffe9c8'});return u},
  panel:()=>done('cizelge')?`<h2>Pazar defteri</h2><p>Çizelge tamam. Kart Pano'na eklendi.</p><div class="row">${CR.back}</div>`:
   `<h2>Pazar defteri</h2><p>Muhtar kimin hangi tezgâhtan alışveriş yaptığını not etmiş ama karışık. Her müşteri <b>tek bir</b> tezgâhtan aldı, her tezgâha <b>tek bir</b> müşteri geldi.</p>${CR.tip('Bir kutuya dokun: bir kez <b>✓</b> (kesin), iki kez <b>✗</b> (olamaz), üç kez boş. Önce olamayanlara ✗ koy; bir satırda tek boş kalırsa o ✓\'dir.')}<div class="row">${E.hintBtn('cizelge')}${CR.back}</div>`},
 terazi:{dark:.05,sky:['#e8d0a8','#f4e0c0','#fff4e0'],
  sound:()=>({ev:[['tick',2,3]]}),
  art:()=>sky+`<rect x="0" y="640" width="600" height="160" fill="#a88a6a"/>`,
  ui:()=>{const s=S(),st=s.st,R=P().tr;if(done('terazi'))return '';const o=R[st.trq],n=o.n,tilt=st.tres==null?0:st.tres*14;
   let u=`<g transform="translate(300,330)"><rect x="-8" y="0" width="16" height="220" fill="${INK}"/><g transform="rotate(${tilt})"><rect x="-200" y="-6" width="400" height="12" fill="${INK}"/><path d="M-200 0 V60 M200 0 V60" stroke="${INK}" stroke-width="3"/><ellipse cx="-200" cy="64" rx="70" ry="12" fill="#c8a050"/><ellipse cx="200" cy="64" rx="70" ry="12" fill="#c8a050"/>${st.tl.map((k,j)=>`<g transform="translate(${j?200:-200},40)"><path d="M-26 20 Q-30 -10 0 -16 Q30 -10 26 20Z" fill="#8a6a4a"/><text y="10" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="18" fill="${CREAM}">${String.fromCharCode(65+k)}</text></g>`).join('')}</g></g>`;
   u+=`<text x="300" y="300" text-anchor="middle" font-family="Inter" font-weight="800" font-size="18" fill="${INK}">${st.tres==null?'Teraziye iki kese koy, sonra tart.':st.tres===0?'Denge! İkisi de aynı ağırlıkta.':`${String.fromCharCode(65+st.tl[st.tres===1?0:1])} kesesi daha hafif.`}</text>`;
   rng(0,n).forEach(i=>{const x=300+(i-(n-1)/2)*120,on=st.tl.includes(i);u+=`<g data-k="tp:${i}" style="cursor:pointer" transform="translate(${x},600)" opacity="${on?.4:1}"><path d="M-36 30 Q-42 -14 0 -24 Q42 -14 36 30Z" fill="#8a6a4a" stroke="${INK}" stroke-width="2"/><text y="16" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="24" fill="${CREAM}">${String.fromCharCode(65+i)}</text></g>`});
   u+=tile(70,670,200,60,'Tart',{k:'tw',fs:22,ff:'Inter',bg:'#ffe9c8'})+`<text x="430" y="690" text-anchor="middle" font-family="Inter" font-weight="700" font-size="14" fill="${INK}">Sahte kese hangisi?</text>`+rng(0,n).map(i=>tile(330+i*(n>3?50:66),700,n>3?44:58,44,String.fromCharCode(65+i),{k:'tf:'+i,fs:20})).join('');
   return u+`<text x="300" y="770" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${INK}">${st.trq+1}/${R.length} · tartı: ${st.tw}</text>`},
  panel:()=>done('terazi')?`<h2>Terazi</h2><p>Sahte para ${TA[P().tz]} gelen kesedeymiş.</p><div class="row">${CR.back}</div>`:
   `<h2>Terazi</h2><p>Her tezgâhın kasası bir kesede. Sahte altın, gerçeğinden <b>hafiftir</b>. Keseleri teraziye koy (dokun), <b>Tart</b>'a bas, sonra sahte keseyi seç.</p>${CR.tip('Üç kese varsa tek tartı yeter: iki keseyi tart; denge varsa sahte olan dışarıdaki kesedir, yoksa hafif olan.')}<div class="row">${E.hintBtn('terazi')}${CR.back}</div>`},
 etiket:{dark:.05,sky:['#f0c8c8','#f8dcd8','#fff0ec'],
  sound:()=>({ev:[['tick',1.4,2]]}),
  art:()=>sky+`<rect x="0" y="620" width="600" height="180" fill="#a87a6a"/>`+rng(0,5).map(i=>`<rect x="${80+i*92}" y="${560}" width="70" height="60" fill="${TC[i%3]}" stroke="${INK}"/>`).join(''),
  ui:()=>{const s=S(),o=P().ek,st=s.st;if(done('etiket'))return '';const w=o[st.eq];
   let u=`<rect x="90" y="200" width="420" height="100" rx="14" fill="${CREAM}" stroke="${INK}" stroke-width="2"/><text x="300" y="265" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="36" fill="${INK}">${w} + ?</text>`;
   ['LI','Lİ','LU','LÜ'].forEach((v,i)=>u+=tile(55+i*125,340,110,70,'-'+v.toLocaleLowerCase('tr'),{k:'et:'+v,fs:30}));return u+`<text x="300" y="450" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${INK}">${st.eq+1}/${o.length}</text>`},
  panel:()=>done('etiket')?`<h2>Etiketçi</h2><p>Etiketler yazıldı. Kart Pano'na eklendi.</p><div class="row">${CR.back}</div>`:
   `<h2>Etiketçi</h2><p>Etiketçi kavanozlara "peynir<b>li</b>", "bal<b>lı</b>" diye yazıyor ama yardım istiyor. Kelimeye doğru eki seç.</p>${CR.tip('Bu ekin <b>dört</b> hâli var: son ünlü <b>a, ı</b> → -lı; <b>e, i</b> → -li; <b>o, u</b> → -lu; <b>ö, ü</b> → -lü.')}<div class="row">${E.hintBtn('etiket')}${CR.back}</div>`},
 ayir:{dark:.05,sky:['#e8d0a8','#f4e0c0','#fff4e0'],
  sound:()=>({ev:[['tick',2,3]]}),
  art:()=>sky+`<rect x="40" y="160" width="520" height="520" rx="20" fill="#6a4a2a"/>`,
  ui:()=>{const s=S(),st=s.st,o=P().ay;let u='';o.k.forEach((f,i)=>{const x=150+(i%3)*150,y=260+Math.floor(i/3)*150,out=st.af.includes(i)||done('ayir')&&f;u+=`<g data-k="ay:${i}" style="cursor:pointer" opacity="${out?.25:1}">${coin(x,y,56,f)}</g>`;if(out)u+=`<text x="${x}" y="${y+14}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="44" fill="${RED}">✗</text>`});
   return u+`<text x="300" y="720" text-anchor="middle" font-family="Inter" font-weight="700" font-size="16" fill="${INK}">Sahte: ${st.af.length}/${o.f.length}</text>`},
  panel:()=>done('ayir')?`<h2>Paraları ayır</h2><p>Bütün sahte paralar ayrıldı!</p><div class="row"><button class="btn pri" data-k="go:son">Muhtara götür</button></div>`:
   `<h2>Paraları ayır</h2><p>Kasadaki paraların bazıları sahte. Gerçek paralarda ortada <b>yıldız</b> ve kenarda <b>noktalı halka</b> var. Sahteleri bul ve dokun.</p><div class="row">${E.hintBtn('ayir')}${CR.back}</div>`},
 son:{noDark:1,sky:['#f0c890','#f8dcb0','#fff4e0'],
  sound:()=>({drone:[261.6,329.6,392],ev:[['bird',2,4]]}),
  art:()=>sky+`<path d="M0 800 V620 H600 V800Z" fill="#c8a878"/>`+coin(470,180,40)+CR.person('x',130,800,1.1,INK,GOLD)+CR.person('x',290,800,1.05,'#4a3020',GOLD)+CR.person('nazim',470,800,1,INK,GOLD),
  ui:()=>'',
  panel:()=>{const o=P();return `<h2>Pazar temizlendi</h2><p><b>${MN[o.c]}</b> kızarıyor: "Paraları bir keseyle kapıma bırakmışlar; 'pazarda harca, karşılığında tarla senin' diye. Altında yine… <b>— U.</b>"</p><p>Öğretmen Nazım paralara bakmadan cebine atıyor: "Bunları ben muhtara götürürüm." Pazar defterinin köşesinde tebeşir tozu kalıyor.</p>${CR.tip('Mantık çizelgesi Kalfa vakalarında çok çıkacak: önce olamayanlara ✗ koy, kalan tek seçenek ✓\'dir.')}<div class="row"><button class="btn pri" data-k="end">Bölümü bitir</button></div>`}}
};

const CARDS_={
 cizelge:{t:'Pazar çizelgesi',x:o=>MN.map((m,r)=>`${m} → ${TN[o.perm[r]]}`).join(' · '),src:'Pazar defteri',sup:{q1:o=>MU[o.c]}},
 boya:{t:'Yaldız boyası',x:o=>`Etiketçi: "Yaldız boyasını bu hafta yalnızca ${MD[o.c]} sattım."`,src:'Etiketçi',sup:{q1:o=>MU[o.c]}},
 iz:{t:'Yerdeki yaldız',x:o=>`Toprağın üstünde yaldız boyası damlaları, ${TN[o.tz].toLocaleLowerCase('tr')} tezgâhına doğru.`,src:'Pazar (fener)',sup:{q2:o=>TZ[o.tz]}},
 terazi:{t:'Hafif kese',x:o=>`Terazide sahte para ${TA[o.tz]} gelen kesede çıktı.`,src:'Terazi',sup:{q2:o=>TZ[o.tz]}},
 kasa:{t:'Hafif para',x:o=>`"${TN[o.tz]} söylendi: kasamda bir para çok hafif!"`,src:'Bir müşteri',sup:{q2:o=>TZ[o.tz]}},
 yalan:{t:'Parmakla gösterme',x:o=>`"${MA[(o.c+1)%3]} izle; cebi hep şıkır şıkır!"`,src:'Bir müşteri',sup:{q1:o=>MU[(o.c+1)%3]}}};
const QUESTIONS=[
 {id:'q2',q:'Sahte para hangi tezgâhta harcandı?',need:2,opts:()=>TZ.map((k,i)=>[k,TN[i]]),answer:o=>TZ[o.tz],ok:'Doğru! Kanıtlar aynı tezgâhı gösteriyor.',wrong:()=>'Terazideki hafif keseye ve tezgâhtaki şikâyete bak.'},
 {id:'q1',q:'Sahte parayı kim getirdi?',need:2,opts:()=>MU.map((k,i)=>[k,MN[i]]),answer:o=>MU[o.c],ok:'Doğru! Çizelge ve yaldız boyası aynı kişiyi gösteriyor.',wrong:()=>'Sahte paranın harcandığı tezgâha kim gitti? Çizelgeye bak. Yaldız boyasını kim aldı?'}];

EK.add({...CR.base,
 id:'cirak9',title:'Çırak 9 · Pazar Karmaşası',start:'map',scenes,requires:'cirak8',
 thumb:`<rect width="80" height="80" fill="#f0c890"/>${coin(28,40,16)}${coin(54,46,16,'yildiz')}<path d="M10 70 H70" stroke="#8a5a3a" stroke-width="4"/>`,
 blurb:'Cumartesi pazarında sahte paralar dolaşıyor. Çizelgeyi doldur, teraziyi kullan.',region:'Köy pazarı, cumartesi',color:'#d8a060',dark:.1,
 badges:[{id:'cizelgeci',n:'Çizelge Ustası',d:'Pazar Karmaşası\'nın çizelgesini ilk denemede doğru kontrol et.',g:'check',t:s=>!s.st.gmiss}],
 opening:[{art:`<rect width="300" height="170" fill="#f8dcb0"/>${[0,1,2].map(i=>`<g transform="translate(${60+i*90},150)"><rect x="-36" y="-30" width="72" height="30" fill="#8a5a3a"/><path d="M-40 -30 L-30 -56 H30 L40 -30Z" fill="${TC[i]}"/></g>`).join('')}`,t:'Cumartesi pazarı. Peynirci, balıkçı, çiçekçi… herkes tezgâhında.'},
  {art:`<rect width="300" height="170" fill="#fff4e0"/>${coin(110,85,34)}${coin(190,85,34,'yildiz')}`,t:'Akşam kasalar sayılınca ortaya çıktı: <b>sahte altın paralar</b>!'},
  {art:`<rect width="300" height="170" fill="#f0d8b0"/>${CR.person('nazim',110,168,.7,INK,GOLD)}${CR.person('cirak',190,168,.62,INK,GOLD)}`,t:'Öğretmen Nazım: "Bugünkü ders: <b>çizelge</b>. Olmayanı ele, kalan doğrudur."'}],
 fragments:[],puzzles:['cizelge','terazi','etiket','q2','q1','ayir'],letterFr:[],noBook:1,cardMsg:'Yeni kanıt kartı: ',
 cards:CARDS_,questions:QUESTIONS,
 onEnter:n=>{if(n==='cizelge')CR.coach('cizelge','Mantık çizelgesi','Satırlar <b>kişiler</b>, sütunlar <b>tezgâhlar</b>. Bir ipucu "almadı" diyorsa o kutuya <b>✗</b> koy. Bir satırda iki ✗ varsa, kalan kutu <b>✓</b> olur; aynı sütundaki öbür kutular ✗ olur.',`<rect width="300" height="140" fill="#f4e8d0"/>${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${80+c*50}" y="${12+r*40}" width="46" height="36" rx="5" fill="${r===0&&c===1?'#d8f0d8':'#fff'}" stroke="#8a6a4a"/><text x="${103+c*50}" y="${38+r*40}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="22" fill="${r===0&&c===1?GREEN:RED}">${r===0?(c===1?'✓':'✗'):c===1?'✗':''}</text>`).join('')).join('')}`)},
 fixState:s=>{s.st.asked=s.st.asked||{};s.st.tl=s.st.tl||[];s.st.af=s.st.af||[];s.st.gr=s.st.gr||Array(9).fill(0)},
 secrets:{kedi9:{name:'Pazar kedisi',msg:'Balıkçının tezgâhının altında sinsice bekleyen bir kedi.'}},
 ranks:[[750,'Mantıklı Çırak'],[-1e9,'Çalışkan Çırak']],
 endText:'Mantık çizelgesini doldurdun, terazide sahte keseyi buldun ve sahte paraları ayırdın.',
 teaser:'Yaldız boyası şişesinin etiketinde: "Köy Okulu · resim dersi".',
 next:'Nazım\'ın Sınavı',
 generate(R){const o={};o.c=R.int(3);
  for(;;){o.perm=R.shuffle([0,1,2]);const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
   const pool=[];rng(0,3).forEach(r=>rng(0,3).forEach(c=>{if(o.perm[r]===c)pool.push({r,c,y:1});else pool.push({r,c,y:0})}));
   const cl=R.shuffle(pool).slice(0,3);const fits=p=>cl.every(x=>(p[x.r]===x.c)===!!x.y);
   if(perms.filter(fits).length===1&&cl.filter(x=>x.y).length<=1){o.cl=cl;break}}
  o.clues=o.cl.map(x=>`${MN[x.r]} ${TA[x.c]} ${x.y?'alışveriş yaptı':'<b>almadı</b>'}.`);
  o.tz=o.perm[o.c];
  o.tr=[{n:3,f:R.int(3)},{n:4,f:R.int(4)}];
  o.ek=R.shuffle(WORDS).slice(0,4);
  {const k=Array(9).fill(0);const f=R.shuffle(rng(0,9)).slice(0,3);f.forEach((i,j)=>k[i]=j%2?'kenar':'yildiz');o.ay={k,f}}
  o.izp=R.pick([[200,560],[400,560],[300,520],[150,540]]);
  return CR.ltr(R,o)},
 freshState:()=>({coach:{},gr:Array(9).fill(0),tl:[],tres:null,tw:0,trq:0,eq:0,af:[],asked:{}}),
 letter:()=>['','',''],ink:()=>'',evidence:()=>'',
 hints:{cizelge:o=>`Doğru eşleşme: ${MN.map((m,r)=>`${m} → ${TN[o.perm[r]]}`).join(', ')}.`,
  terazi:o=>{const Q=o.tr[Math.min(S().st.trq,1)];return `Sahte kese: ${String.fromCharCode(65+Q.f)}.`},
  etiket:o=>{const w=o.ek[Math.min(S().st.eq,3)];return `${w}${ekOf(w)}.`},
  ayir:'Sahte paralarda ya ortadaki yıldız ya da kenardaki noktalı halka eksik.',
  pano:'Önce tezgâhı bul: terazi, yerdeki yaldız ve tezgâhtaki şikâyet. Sonra kişiyi: o tezgâha çizelgeye göre kim gitti, yaldız boyasını kim aldı?'},
 actions:{gc:gTap,gchk:()=>{const st=S().st;const before=S().done.cizelge;gChk();if(!S().done.cizelge&&!before)st.gmiss=1},tp:tPut,tw:tWeigh,tf:tPick,et:eTap,ay:aTap,talk:b=>K.talk(+b,TT()),ask:b=>K.ask(b,TT())}
});
})();
