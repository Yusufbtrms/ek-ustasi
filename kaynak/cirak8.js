// Çırak 8: Güvercin Postası. Öğrettiği: şifre çarkı (harf kaydırma), ayna yazısı, heceleri sıraya koymak;
// kırmızı cam ve iki soruluk Pano tekrar. Sonda oyuncu kendisi şifreli bir cevap yazar.
// Hikâye: Yaşar Dede'nin güvercinleriyle kasabaya giden bir mesaj yolda değiştirilmiş. Kim, hangi güvercin? (koda göre)
(()=>{
const E=EK,SFX=E.SFX,K=E.kit,CR=E.cirak,rng=K.rng;
const S=()=>E.S,P=()=>E.P;
const INK='#2e2a40',CREAM='#fffaf0',GOLD='#ffcf6b',TEAL='#3a8a8a';
const sky=`<rect width="600" height="800" fill="url(#sky)"/>`;
const tile=(x,y,w,h,ch,o={})=>K.tile(x,y,w,h,ch,{st:'#7a6a9a',c:INK,bg:CREAM,...o});
const ABC=[...'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ'],N=ABC.length;
const shift=(w,k)=>[...w].map(c=>{const i=ABC.indexOf(c);return i<0?c:ABC[(i+k+N*3)%N]}).join('');
const V=['kalayci','terzi','veli'],VN=['Kalaycı Musa','Terzi Nermin','Veli (çobanın kardeşi)'],VS=['Musa','Nermin','Veli'],VA=["Musa'yı","Nermin'i","Veli'yi"];
const TRACE=['gümüş kalay tozu','renkli iplik','saman çöpü'];
const G=['beyaz','gri','ala'],GN=['Beyaz güvercin','Gri güvercin','Ala (benekli) güvercin'],GC=['#f4f0e8','#8a8a9a','#c8a878'];
const PL=[['guvercinlik','Güvercinlik',300,380],['terzi','Terzi',120,650],['kalayci','Kalaycı',480,650]];
const done=k=>!!S().done[k];
const pigeon=(x,y,c,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="22" ry="14" fill="${c}" stroke="${INK}" stroke-width="1.5"/><circle cx="18" cy="-10" r="9" fill="${c}" stroke="${INK}" stroke-width="1.5"/><path d="M26 -10 L34 -7 L26 -5Z" fill="#e0a040"/><circle cx="20" cy="-12" r="1.8" fill="${INK}"/><path d="M-8 -6 Q-24 -24 -30 -6Z" fill="${c}" stroke="${INK}" stroke-width="1.2"/>${c==='#c8a878'?'<circle cx="-4" cy="2" r="3" fill="#6a4a2a"/><circle cx="6" cy="-2" r="3" fill="#6a4a2a"/>':''}</g>`;
function frag(k,f,msg){const s=S();s.done[k]=1;E.pts(100,300,300);E.gain([f],msg);E.render()}
// ---------- güvercinlik: şifre çarkı ----------
const WORDS=['FENER','KULE','GECE','KÖPRÜ','MEKTUP','TAPU','DEFTER','KAPI','MUHTAR','PAZAR','ÇARŞI','DERE','OKUL','KUYU','TARLA'];
function sTap(i){const s=S(),o=P().sf,st=s.st;if(done('guvercinlik'))return;const Q=o[st.sq];
 if(+i===Q.a){SFX.good();st.sq++;if(st.sq>=o.length){s.done.guvercinlik=1;E.pts(100,300,300);E.gain(['g1'],'Şifre çözüldü! Güvercinin ayağındaki halkada bir mektup parçası.');E.card('sifre',1);return E.render()}return E.renderUI()}
 SFX.bad();E.pts(-10,300,600);E.toast(`Her harfi alfabede ${Q.k} harf GERİ götür.`);E.renderUI()}
const wheel=(k,y)=>{const w=37.3,blk=(from,to,yy)=>ABC.slice(from,to).map((c,j)=>{const i=from+j,x=20+j*w;return `<rect x="${x}" y="${yy}" width="${w-2}" height="30" rx="4" fill="${CREAM}"/><text x="${x+w/2-1}" y="${yy+22}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="17" fill="${INK}">${c}</text><rect x="${x}" y="${yy+32}" width="${w-2}" height="30" rx="4" fill="#e8e0f8"/><text x="${x+w/2-1}" y="${yy+54}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="17" fill="#6a3a8a">${ABC[(i+k)%N]}</text>`}).join('');
 return `<g><rect x="10" y="${y-30}" width="580" height="186" rx="12" fill="#00000066"/><text x="22" y="${y-10}" font-family="Inter" font-weight="700" font-size="14" fill="${CREAM}">Üst: asıl harf · Alt (mor): şifreli harf · ${k} kaydırma</text>${blk(0,15,y)}${blk(15,29,y+80)}</g>`};
// ---------- terzi: ayna yazısı ----------
function mTap(i){const s=S(),o=P().ay,st=s.st;if(done('terzi'))return;const Q=o[st.mq];
 if(+i===Q.a){SFX.good();st.mq++;if(st.mq>=o.length)return frag('terzi','g2','Aynanın arkasına sıkışmış bir mektup parçası!');return E.renderUI()}
 SFX.bad();E.pts(-10,300,600);E.toast('Ayna yazısını sağdan sola oku; harfler de ters döner.');E.renderUI()}
// ---------- kalaycı: heceler ----------
const HECE=[['GÜ','VER','CİN'],['KA','LAY','CI'],['FE','NER','Cİ'],['DE','ĞİR','MEN'],['PA','ZAR','CI'],['SA','AT','ÇI'],['MAK','RA','MA'],['KE','LE','BEK'],['YA','PIŞ','KAN'],['KÖ','PE','Ğİ']];
function hTap(i){const s=S(),o=P().hc,st=s.st;if(done('kalayci'))return;i=+i;const Q=o[st.hq];if(st.hs.includes(i))return;
 const want=HECE[Q.w][st.hs.length];if(Q.sh[i]===want){SFX.tone(500+st.hs.length*90,.1,'triangle',.05);st.hs.push(i);if(st.hs.length>=3){SFX.good();st.hq++;st.hs=[];if(st.hq>=o.length)return frag('kalayci','g3','Kalay kabının dibinde son mektup parçası!')}return E.renderUI()}
 SFX.bad();E.pts(-10,300,600);E.toast('Kelimeyi yüksek sesle söyle: hangi hece önce gelir?');st.hs=[];E.renderUI()}
// ---------- son: cevabı şifrele ----------
function cTap(i){const s=S(),o=P().cv;if(done('cevap'))return;if(+i===o.a){s.done.cevap=1;E.pts(100,300,300);SFX.good();E.toast('Doğru şifre! Güvercin havalandı.');return E.render()}
 SFX.bad();E.pts(-10,300,600);E.toast(`Şifrelerken her harfi ${o.k} harf İLERİ götür.`);E.renderUI()}
// ---------- konuşmalar ----------
function TT(){const o=P(),c=o.c;return {TP:['Yaşar Dede',...VS],TPF:['Yaşar Dede (güvercinci)',...VN],TALK:[
 [{id:'ne',q:'Ne oldu?',a:'Muhtar kasabaya mektup yolladı: "Tapuları yarın getirin." Kasabadan cevap geldi: "Tapuları köyün okuluna bırakın." Biz öyle bir şey yazmadık! Biri mesajı yolda değiştirmiş.'},
  {id:'sifre',q:'Mesajlar şifreli mi?',a:'Şifreli tabii! Her harf alfabede birkaç harf kaydırılır. Çarkı güvercinlikte bulursun.'}],
 ...VN.map((n,i)=>{const r=(i-c+3)%3,oth=(c+2)%3;return [
 {id:'gece',q:'Dün güvercinliğe gittin mi?',a:r===0?`Ben mi? Hiç gitmedim. Ama ${VA[oth]} merdivende gördüm!`:r===1?`Gitmedim ama ${VA[c]} sabah erkenden güvercinliğin merdiveninden inerken gördüm.`:['Dükkânımdan hiç çıkmadım.','Bütün gün dikiş diktim.','Koyunların başındaydım.'][i],card:r===0?'yalan':r===1?'tanik':null},
 {id:'guv',q:'Hangi güvercini gördün?',a:r===2?`Öğleye doğru ${GN[o.g].toLocaleLowerCase('tr')} kasaba yolundan geri döndü; ayağındaki halka yamuktu.`:'Güvercinlerin hepsi bana aynı görünür.',card:r===2?'donus':null}].map(t=>t.card?t:{id:t.id,q:t.q,a:t.a})})]}}

const scenes={
 map:{dark:.2,sky:['#a898c8','#d0c0d8','#f4e8e0'],
  sound:()=>({drone:[220,261.6,329.6],ev:[['coo',3,6],['bird',4,8]]}),
  hid:()=>{const [x,y]=P().izp;return [{id:'iz',card:'iz',x,y,kind:'card',art:`<g transform="translate(${x},${y})" stroke="${['#c8c8d8','#e04a8a','#d8b860'][P().c]}" stroke-width="3" fill="none">${rng(0,3).map(i=>`<path d="M${i*12-14} 6 q6 -14 12 0"/>`).join('')}</g>`},
   {id:'serce8',x:520,y:330,kind:'secret',art:`<g transform="translate(520,330)" fill="#8a6a4a"><ellipse rx="10" ry="7"/><circle cx="8" cy="-5" r="5"/></g>`},
   {id:'yag8',x:50,y:770,kind:'oil',art:K.oil(50,770)}]},
  art:()=>sky+`<path d="M0 800 V590 H600 V800Z" fill="#8a7a6a"/><g transform="translate(300,590)"><rect x="-70" y="-200" width="140" height="200" fill="#7a5a4a"/><path d="M-90 -200 L0 -280 L90 -200Z" fill="#5a3a3a"/>${rng(0,3).map(i=>`<rect x="${-50+i*36}" y="-160" width="24" height="24" fill="#2a1a1a"/>`).join('')}</g>`+pigeon(250,250,GC[0],.8)+pigeon(360,230,GC[1],.8)+CR.house(110,590,.6,'#6a5a6a')+CR.house(490,590,.6,'#6a5a6a'),
  ui:()=>{const s=S();let u='';PL.forEach(([k,n,x,y])=>u+=CR.mark(k,n,x,y,{done:done(k),hot:!done(k),ink:INK}));if(s.done.q1&&s.done.q2)u+=CR.mark('cevap','Cevabı yolla',300,180,{done:done('cevap'),hot:!done('cevap'),ink:'#3a5a6a'});return u},
  panel:()=>{const s=S(),nf=Object.keys(s.fr).length,nc=Object.keys(s.cards).length;
   if(done('cevap'))return `<h2>Güvercin postası</h2><p>Doğru mesaj yolda!</p><div class="row"><button class="btn pri" data-k="go:son">Muhtara anlat</button></div>`;
   if(s.done.q1&&s.done.q2)return `<h2>Güvercin postası</h2><p>Kimin, hangi güvercinin mesajını değiştirdiğini buldun. Şimdi kasabaya <b>doğru mesajı</b> şifreleyip yolla.</p>`;
   const tip=nf<3?'Yerleri dolaş; şifreleri çöz. Yaşar Dede ve kuşkulularla da konuş.':!s.ltr.ok?'Üç parça tamam: <b>Defter</b>\'de mektubu birleştir.':!s.ltr.ink?(s.lenses.kirmizi?'Mektubun altında kırmızı mürekkep var: <b>kırmızı camı</b> seç ve Defter\'de üstünü ov.':'Mektubun altında görünmez yazı var. Hangi cam gerekiyor? Güvercinliğin karanlık köşelerine fenerle bak.'):'Kanıtlar hazır: <b>Pano</b>\'da kim değiştirdi, hangi güvercin, çıkar.';
   return `<h2>Güvercin postası</h2><p>Muhtarın kasabaya yolladığı mesaj yolda <b>değiştirilmiş</b>: "Tapuları köyün okuluna bırakın." Yaşar Dede çok kızgın.</p><p class="muted">Mektup parçası: ${nf}/3 · Kanıt kartı: ${nc}</p>${CR.tip(tip)}<div class="row">${K.talkRow(TT())}</div>`}},
 guvercinlik:{dark:.6,sky:['#3a2a3a','#5a4050','#7a6070'],
  sound:()=>({ev:[['coo',1.5,3]]}),
  hid:()=>{const [x,y]=P().cam;return [{id:'kcam8',x,y,kind:'lens',give:'kirmizi',art:`<g transform="translate(${x},${y}) rotate(-20)"><path d="M-14 -8 L14 -10 L10 10 L-12 8Z" fill="#ff3a2a" opacity=".85" stroke="#fff" stroke-width="1.5"/></g>`}]},
  art:()=>sky+`<rect x="40" y="100" width="520" height="640" fill="#4a3030"/>`+rng(0,8).map(i=>`<rect x="${70+(i%4)*120}" y="${600+Math.floor(i/4)*60}" width="100" height="50" fill="#2a1a1a" stroke="#6a4a3a"/>`).join('')+G.map((g,i)=>pigeon(150+i*150,580,GC[i],.9)).join(''),
  ui:()=>{const s=S(),o=P().sf,st=s.st;if(done('guvercinlik'))return '';const Q=o[st.sq];
   let u=wheel(Q.k,300)+`<rect x="90" y="150" width="420" height="90" rx="14" fill="${CREAM}" stroke="${INK}" stroke-width="2"/><text x="300" y="178" text-anchor="middle" font-family="Inter" font-weight="600" font-size="15" fill="${INK}">Şifreli kelime (${Q.k} kaydırılmış):</text><text x="300" y="222" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="34" fill="#6a3a8a" letter-spacing="4">${Q.enc}</text>`;
   Q.opt.forEach((w,i)=>u+=tile(60+(i%2)*250,490+Math.floor(i/2)*84,230,68,w,{k:'sf:'+i,fs:24}));return u+`<text x="300" y="680" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${CREAM}">${st.sq+1}/${o.length}</text>`},
  panel:()=>{const s=S();return done('guvercinlik')?`<h2>Güvercinlik</h2><p>Şifre çözüldü.${s.lenses.kirmizi?'':' Köşelerde parlayan bir şey vardı; fenerle baktın mı?'}</p>${s.lenses.kirmizi?'':CR.tip('Karanlık köşelere fenerini gezdir.')}<div class="row">${CR.back}</div>`:
   `<h2>Güvercinlik</h2><p>Güvercinlerin halkasındaki eski mesajlar şifreli. Çarka bak: şifreli harfi <b>alt sırada</b> bul, üstündeki <b>asıl harfi</b> oku.</p>${CR.tip('Örnek: 1 kaydırmada A → B olur. Şifreyi çözmek için tersine git: B → A.')}<div class="row">${E.hintBtn('guvercinlik')}${CR.back}</div>`}},
 terzi:{dark:.1,sky:['#e0c8d8','#f0dce4','#fcf0f0'],
  sound:()=>({ev:[['tick',1.2,1.6]]}),
  art:()=>sky+`<rect x="0" y="620" width="600" height="180" fill="#9a7a6a"/><rect x="170" y="90" width="260" height="380" rx="120" fill="#c8d8e0" stroke="#8a6a4a" stroke-width="12"/>`,
  ui:()=>{const s=S(),o=P().ay,st=s.st;if(done('terzi'))return '';const Q=o[st.mq];
   let u=`<text transform="scale(-1,1)" x="-300" y="300" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="40" fill="${INK}" letter-spacing="3">${Q.w}</text>`;
   Q.opt.forEach((w,i)=>u+=tile(60+(i%2)*250,500+Math.floor(i/2)*84,230,68,w,{k:'ay:'+i,fs:24}));return u+`<text x="300" y="700" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${CREAM}">${st.mq+1}/${o.length}</text>`},
  panel:()=>done('terzi')?`<h2>Terzi</h2><p>Ayna yazıları çözüldü. Mektup parçası Defter'inde.</p><div class="row">${CR.back}</div>`:
   `<h2>Terzi</h2><p>Terzi Nermin'in aynasına biri kelimeler yazmış, ama <b>ters</b>: ayna yazısı. Aynadaki kelimeyi oku.</p>${CR.tip('Ayna yazısında harfler hem ters döner hem de <b>sağdan sola</b> okunur.')}<div class="row">${E.hintBtn('terzi')}${CR.back}</div>`},
 kalayci:{dark:.1,sky:['#c8c0b0','#e0d8c8','#f4f0e4'],
  sound:()=>({ev:[['clack',2,3]]}),
  art:()=>sky+`<rect x="0" y="600" width="600" height="200" fill="#6a5a4a"/>`+rng(0,4).map(i=>`<ellipse cx="${120+i*120}" cy="590" rx="44" ry="16" fill="#c8c8d0" stroke="#6a6a7a" stroke-width="3"/>`).join(''),
  ui:()=>{const s=S(),o=P().hc,st=s.st;if(done('kalayci'))return '';const Q=o[st.hq];
   let u=`<rect x="90" y="150" width="420" height="90" rx="14" fill="${CREAM}" stroke="${INK}" stroke-width="2"/><text x="300" y="208" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="34" fill="${INK}" letter-spacing="2">${st.hs.map(i=>Q.sh[i]).join('·')||'?'}</text>`;
   Q.sh.forEach((h,i)=>{const on=st.hs.includes(i);u+=tile(70+i*160,300,140,90,h,{k:'hc:'+i,fs:32,op:on?.35:1})});
   return u+`<text x="300" y="440" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${CREAM}">${st.hq+1}/${o.length}</text>`},
  panel:()=>done('kalayci')?`<h2>Kalaycı</h2><p>Kelimeler toparlandı. Mektup parçası Defter'inde.</p><div class="row">${CR.back}</div>`:
   `<h2>Kalaycı</h2><p>Kalaycı Musa'nın kaplarındaki etiketler hecelerine ayrılmış. Heceleri <b>doğru sırayla</b> dokunarak kelimeyi kur.</p><div class="row">${E.hintBtn('kalayci')}${CR.back}</div>`},
 cevap:{dark:.1,sky:['#a8c0e0','#d0dcec','#f8f0e8'],
  sound:()=>({ev:[['coo',2,4]]}),
  art:()=>sky+`<path d="M0 800 V600 H600 V800Z" fill="#8a7a6a"/>`+pigeon(470,720,GC[(P().g+1)%3],1.1),
  ui:()=>{const o=P().cv;if(done('cevap'))return '';let u=wheel(o.k,300)+`<rect x="90" y="150" width="420" height="90" rx="14" fill="${CREAM}" stroke="${INK}" stroke-width="2"/><text x="300" y="178" text-anchor="middle" font-family="Inter" font-weight="600" font-size="15" fill="${INK}">Yazılacak kelime (${o.k} ileri şifrele):</text><text x="300" y="222" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="34" fill="${INK}" letter-spacing="4">${o.w}</text>`;
   o.opt.forEach((w,i)=>u+=tile(60+(i%2)*250,490+Math.floor(i/2)*84,230,68,w,{k:'cv:'+i,fs:24}));return u},
  panel:()=>done('cevap')?`<h2>Cevap yolda</h2><p>Sağlam bir güvercin doğru mesajı kasabaya götürüyor.</p><div class="row"><button class="btn pri" data-k="go:son">Muhtara anlat</button></div>`:
   `<h2>Cevabı yolla</h2><p>Kasabaya doğru mesajı yolla. Bu sefer şifreyi <b>sen</b> yapacaksın: kelimenin her harfini çarkta <b>alt sıradaki</b> harfle değiştir.</p><div class="row">${E.hintBtn('cevap')}${CR.back}</div>`},
 son:{noDark:1,sky:['#a8c0e0','#d0dcec','#fff0e0'],
  sound:()=>({drone:[261.6,329.6,392],ev:[['coo',2,4]]}),
  art:()=>sky+`<path d="M0 800 V620 H600 V800Z" fill="#8a7a6a"/>`+pigeon(420,160,GC[0],.9)+CR.person('x',130,800,1.1,INK,GOLD)+CR.person('x',290,800,1.05,'#3a3050',GOLD)+CR.person('nazim',470,800,1,INK,GOLD),
  ui:()=>'',
  panel:()=>{const o=P();return `<h2>Mesaj yerine ulaştı</h2><p><b>${VN[o.c]}</b> başını eğiyor: "${GN[o.g]}in halkasını değiştirmem için bana bir not bıraktılar. Altında yine o imza vardı…" <b>— U.</b> Tapular kasabaya güvenle gidecek.</p><p>Öğretmen Nazım notu alıp kırmızı mürekkebine bakıyor. Masasında da aynı renkte bir mürekkep şişesi vardı, değil mi?</p>${CR.tip('Şifre çarkı, ayna yazısı ve heceler: Kalfa vakalarında harflerle oynayan pek çok bulmaca var.')}<div class="row"><button class="btn pri" data-k="end">Bölümü bitir</button></div>`}}
};

const CARDS_={
 iz:{t:'Merdivendeki iz',x:o=>`Güvercinliğin merdiveninde ${TRACE[o.c]} var.`,src:'Meydan (fener)',sup:{q1:o=>V[o.c]}},
 tanik:{t:'Merdivenden inen',x:o=>`"${VA[o.c]} sabah erkenden güvercinliğin merdiveninden inerken gördüm."`,src:'Bir komşu',sup:{q1:o=>V[o.c]}},
 yalan:{t:'Parmakla gösterme',x:o=>`"${VA[(o.c+2)%3]} merdivende gördüm!"`,src:'Bir komşu',sup:{q1:o=>V[(o.c+2)%3]}},
 sifre:{t:'Çözülen halka',x:o=>`Güvercinlikteki defter: "Sahte mesaj ${GN[o.g].toLocaleLowerCase('tr')}in halkasına takıldı."`,src:'Güvercinlik',sup:{q2:o=>G[o.g]}},
 donus:{t:'Geri dönen güvercin',x:o=>`"${GN[o.g]} kasaba yolundan geri döndü; halkası yamuktu."`,src:'Bir komşu',sup:{q2:o=>G[o.g]}},
 murekkep:{t:'Kırmızı mürekkep',x:o=>`Mektubun altındaki görünmez yazı: "Halkayı ${GN[o.g].toLocaleLowerCase('tr')}e tak."`,src:'Defter (kırmızı cam)',sup:{q2:o=>G[o.g]}}};
const QUESTIONS=[
 {id:'q1',q:'Mesajı kim değiştirdi?',need:2,opts:()=>V.map((k,i)=>[k,VN[i]]),answer:o=>V[o.c],ok:'Doğru! İz ve tanık aynı kişiyi gösteriyor.',wrong:()=>'Merdivendeki ize bak: o iz kimin işinden gelir?'},
 {id:'q2',q:'Hangi güvercinin halkası değişti?',need:2,opts:()=>G.map((k,i)=>[k,GN[i]]),answer:o=>G[o.g],ok:'Doğru! Kanıtlar aynı güvercini gösteriyor.',wrong:()=>'Güvercinlik defterine, geri dönen güvercine ve kırmızı mürekkebe bak.'}];

EK.add({...CR.base,
 id:'cirak8',title:'Çırak 8 · Güvercin Postası',start:'map',scenes,requires:'cirak7',
 thumb:`<rect width="80" height="80" fill="#c0b0d8"/>${pigeon(40,44,'#f4f0e8',.9)}<text x="40" y="74" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="11" fill="#2e2a40">A→B</text>`,
 blurb:'Kasabaya giden güvercin mesajı yolda değiştirildi. Şifreleri çöz, sonra kendi şifreni yaz.',region:'Güvercinlik, öğleden sonra',color:'#9a80c0',dark:.2,
 badges:[{id:'sifreci',n:'Şifreci',d:'Güvercin Postası\'nı hiç ipucu almadan bitir.',g:'eye',t:s=>!s.hints}],
 opening:[{art:`<rect width="300" height="170" fill="#c0b0d8"/>${pigeon(110,80,'#f4f0e8',.8)}${pigeon(190,60,'#8a8a9a',.8)}`,t:'Yaşar Dede\'nin güvercinleri köyle kasaba arasında mesaj taşır.'},
  {art:`<rect width="300" height="170" fill="#f4e8e0"/><rect x="60" y="40" width="180" height="90" fill="#fffaf0" stroke="#2e2a40" stroke-width="2"/><text x="150" y="92" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="22" fill="#6a3a8a">ÇDTVKT</text>`,t:'Kasabadan gelen cevap tuhaf: "Tapuları köyün <b>okuluna</b> bırakın." Muhtar böyle bir şey yazmadı!'},
  {art:`<rect width="300" height="170" fill="#e8e0f0"/>${CR.person('nazim',110,168,.7,INK,GOLD)}${CR.person('cirak',190,168,.62,INK,GOLD)}`,t:'Öğretmen Nazım: "Bugünkü ders: <b>şifre</b>. Harfleri kaydır, ters çevir, hecele."'}],
 fragments:['g1','g2','g3'],puzzles:['guvercinlik','terzi','kalayci','q1','q2','cevap'],letterFr:['g1','g2','g3'],letterTitle:'Halkadaki not',
 startLenses:['mavi'],lenses:{mavi:{name:'Mavi cam',desc:'Mavi ışık mavi mürekkebi gösterir.'},kirmizi:{name:'Kırmızı cam',desc:'Kırmızı ışık kırmızı mürekkebi gösterir.'}},inkLens:'kirmizi',
 onInk:()=>E.card('murekkep'),
 onEnter:n=>{if(n==='guvercinlik')CR.coach('cark','Şifre çarkı','Üst sıra <b>asıl</b> harfler, alt sıra <b>şifreli</b> harfler. Şifreli kelimenin her harfini alt sırada bul ve hemen üstündeki harfi oku.',`<rect width="300" height="140" fill="#3a2a3a"/>${['A','B','C','Ç'].map((c,i)=>`<rect x="${60+i*46}" y="30" width="42" height="34" fill="#fffaf0"/><text x="${81+i*46}" y="54" text-anchor="middle" font-family="Inter" font-weight="700" font-size="18" fill="#2e2a40">${c}</text><rect x="${60+i*46}" y="68" width="42" height="34" fill="#e8e0f8"/><text x="${81+i*46}" y="92" text-anchor="middle" font-family="Inter" font-weight="700" font-size="18" fill="#6a3a8a">${['B','C','Ç','D'][i]}</text>`).join('')}<path d="M127 104 V122" stroke="#ffcf6b" stroke-width="3"/><text x="150" y="134" text-anchor="middle" font-family="Inter" font-size="12" fill="#fff">şifreli C → asıl B</text>`)},
 cards:CARDS_,questions:QUESTIONS,
 fixState:s=>{s.st.asked=s.st.asked||{};s.st.hs=s.st.hs||[]},
 secrets:{serce8:{name:'Serçe',msg:'Güvercinlerin yemini çalan küçük bir serçe.'}},
 ranks:[[850,'Şifreci Çırak'],[-1e9,'Çalışkan Çırak']],
 endText:'Şifre çarkını çözdün, ayna yazısını okudun ve kendi şifreni yazdın.',
 teaser:'Halkadaki notun kâğıdı, okulun eski yoklama defterinden yırtılmış.',
 next:'Pazar Karmaşası',
 generate(R){const o={};o.c=R.int(3);o.g=R.int(3);
  const pool=R.shuffle(WORDS);
  o.sf=rng(0,3).map(j=>{const w=pool[j],k=j+1,enc=shift(w,k);const opts=[w];const add=x=>{if(!opts.includes(x))opts.push(x)};add(shift(enc,k));add(shift(w,1-(j===0?2:0)));add(shift(w,-1));add(pool[j+6]);const sh=R.shuffle(opts.slice(0,4));return {w,k,enc,opt:sh,a:sh.indexOf(w)}});
  o.ay=rng(0,3).map(j=>{const w=pool[j+3];const rev=[...w].reverse().join('');const opts=[w];const add=x=>{if(!opts.includes(x))opts.push(x)};add(rev);add(pool[j+9]);const sw=[...w];[sw[1],sw[2]]=[sw[2],sw[1]];add(sw.join(''));add(pool[(j+12)%pool.length]);const sh=R.shuffle(opts.slice(0,4));return {w,opt:sh,a:sh.indexOf(w)}});
  o.hc=R.shuffle(rng(0,HECE.length)).slice(0,3).map(w=>({w,sh:(()=>{let s;do s=R.shuffle([...HECE[w]]);while(s.join()===HECE[w].join());return s})()}));
  {const w=R.pick(['TAPU','KULE','MUHTAR','KÖPRÜ']),k=2+R.int(2),enc=shift(w,k);const opts=[enc];const add=x=>{if(!opts.includes(x))opts.push(x)};add(shift(w,-k));add(shift(w,k-1));add(shift(w,k+1));const sh=R.shuffle(opts.slice(0,4));o.cv={w,k,opt:sh,a:sh.indexOf(enc)}}
  o.izp=R.pick([[220,560],[380,560],[300,630],[160,520]]);o.cam=R.pick([[90,160],[510,160],[90,470],[510,470]]);
  return CR.ltr(R,o)},
 freshState:()=>({coach:{},sq:0,mq:0,hq:0,hs:[],asked:{}}),
 letter:()=>['"Güvercinliğe sabah erken çık."','"Halkadaki mesajı benimkiyle değiştir."','"Tapular okula gelsin; gerisini ben hallederim. — U."'],
 ink:o=>`Halkayı ${GN[o.g].toLocaleLowerCase('tr')}e tak.`,
 evidence:()=>'',
 hints:{guvercinlik:o=>{const Q=o.sf[Math.min(S().st.sq,2)];return `${Q.enc} → ${Q.w}.`},terzi:o=>{const Q=o.ay[Math.min(S().st.mq,2)];return `Aynadaki kelime: ${Q.w}.`},
  kalayci:o=>{const Q=o.hc[Math.min(S().st.hq,2)];return `Kelime: ${HECE[Q.w].join('-')}.`},cevap:o=>`${o.w} → ${shift(o.w,o.k)}.`,
  pano:'Kim için merdivendeki iz ve merdivenden inerken gören komşu. Güvercin için güvercinlik defteri, geri dönen güvercin ve kırmızı mürekkep.'},
 actions:{sf:sTap,ay:mTap,hc:hTap,cv:cTap,talk:b=>K.talk(+b,TT()),ask:b=>K.ask(b,TT())}
});
})();
