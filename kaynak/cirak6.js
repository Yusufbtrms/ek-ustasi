// Çırak 6: Kayıp Kuzu. Öğrettiği: yön bulmak (kuzey, güney, doğu, batı), bulunma eki (-de/-da/-te/-ta),
// kanıtları birleştirip bir yer çıkarmak ve o yerde fenerle aramak.
// Hikâye: sisli bir bahar sabahı Çoban Ali'nin kuzusu Pamuk kayboldu. Nereye gittiği koda göre değişir.
(()=>{
const E=EK,SFX=E.SFX,K=E.kit,CR=E.cirak,rng=K.rng;
const S=()=>E.S,P=()=>E.P;
const INK='#2a3a34',CREAM='#fffaf0',GOLD='#ffcf6b',PINK='#f4b8c4';
const sky=`<rect width="600" height="800" fill="url(#sky)"/>`;
const tile=(x,y,w,h,ch,o={})=>K.tile(x,y,w,h,ch,{st:'#6a8a6a',c:INK,bg:CREAM,...o});
const fog=n=>rng(0,n).map(i=>`<ellipse cx="${(i*173)%640-20}" cy="${300+(i*89)%380}" rx="${90+(i%3)*30}" ry="18" fill="#fff" opacity=".18" class="${i%2?'drift':''}"/>`).join('');
const PL=[['ahir','Ahır',130,540],['dere','Dere',470,540],['tepe','Tepe',300,720]];
const YER=[['magara','Kaya kovuğu','batı','batıya'],['degirmen','Eski değirmen','kuzey','kuzeye'],['ceviz','Ceviz ağacı','doğu','doğuya']];
const YXY={magara:[110,250],degirmen:[300,200],ceviz:[490,250]};
const yer=k=>YER.find(m=>m[0]===k);
const DN=['kuzey','doğu','güney','batı'],DUP=['KUZEY','DOĞU','GÜNEY','BATI'];
const done=k=>!!S().done[k];
function solve(k,c,msg){const s=S();s.done[k]=1;E.pts(100,300,300);if(c)E.card(c,1);E.toast(msg);SFX.good();E.render()}
// ---------- ahır: bulunma eki ----------
const WORDS=['AHIR','ÇAYIR','KÖPRÜ','SEPET','TARLA','ORMAN','BAHÇE','AĞAÇ','ÇİT','KUYU','YOL','KÖY','PARK','DERE','KAYA','TEPE','SOKAK','MUTFAK'];
const sert=w=>'FSTKÇŞHP'.includes(w[w.length-1]);
const ince=w=>{const v=[...w].filter(c=>'AEIİOÖUÜ'.includes(c));return 'EİÖÜ'.includes(v[v.length-1])};
const ekOf=w=>(sert(w)?'T':'D')+(ince(w)?'E':'A');
function aTap(v){const s=S(),o=P().ek,st=s.st;if(done('ahir'))return;const w=o[st.aq],a=ekOf(w);
 if(v===a){SFX.good();st.aq++;if(st.aq>=o.length)return solve('ahir','cit','Ahırın çitinde bir delik buldun.');return E.renderUI()}
 SFX.bad();E.pts(-10,300,600);E.toast(sert(w)&&v[0]==='D'?`${w} sert bir harfle bitiyor: d yerine t gelir.`:`${w} kelimesinin son ünlüsü ${ince(w)?'ince (e)':'kalın (a)'}.`);E.renderUI()}
// ---------- dere: taşlarda yön ----------
const GX=120,GY=250,CS=90;
const mvTxt=m=>m.map(([d,n])=>`${n} ${DN[d]}`).join(', ');
function dTap(i){const s=S(),o=P().ta,st=s.st;if(done('dere'))return;const Q=o[st.dq];i=+i;
 if(i===Q.end){SFX.good();st.dq++;if(st.dq>=o.length)return solve('dere','iz',`Son taşın yanında ıslak toynak izleri: ${yer(P().yer)[3]} doğru gidiyor!`);return E.renderUI()}
 SFX.bad();E.pts(-10,300,600);E.toast('Kurbağa yerinde durur. Adımları gözünle say, sadece son taşa dokun: kuzey yukarı, doğu sağ.');E.renderUI()}
// ---------- tepe: pusula bilmeceleri ----------
const RID=[['Güneş doğudan doğar. Sabah gölgen hangi yöne düşer?',3],['Kuzeye bakıyorsun. Sağ elin hangi yönü gösterir?',1],['Güneye bakıyorsun. Sol elin hangi yönü gösterir?',1],['Kuzeye bakıyorsun. Arkan hangi yönde?',2],
 ['Doğuya bakıyorsun. Sağ elin hangi yönü gösterir?',2],['Akşam batan güneşe bakıyorsun. Hangi yöne bakıyorsun?',3],['Batıya bakıyorsun. Sağ elin hangi yönü gösterir?',0],['Öğlen güneş güneyde. Gölgen hangi yöne düşer?',0]];
function tTap(v){const s=S(),o=P().rd,st=s.st;if(done('tepe'))return;const Q=RID[o[st.tq]];
 if(+v===Q[1]){SFX.good();st.tq++;if(st.tq>=o.length)return solve('tepe','ses',`Sis açıldı! ${yer(P().yer)[1]} tarafında bir şey kıpırdıyor.`);return E.renderUI()}
 SFX.bad();E.pts(-10,300,600);E.toast('Pusulaya bak: yüzünü verilen yöne çevirdiğini düşün.');E.renderUI()}
const compass=(x,y,r=70)=>`<g transform="translate(${x},${y})"><circle r="${r}" fill="${CREAM}" stroke="${INK}" stroke-width="3"/><path d="M0 ${-r+12} L10 0 L0 ${r-12} L-10 0Z" fill="#c8503a"/><path d="M0 0 L10 0 L0 ${r-12} L-10 0Z" fill="#6a7a8a"/>${['K','D','G','B'].map((t,i)=>{const a=i*Math.PI/2;return `<text x="${Math.sin(a)*(r+18)}" y="${-Math.cos(a)*(r+18)+7}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="20" fill="${INK}">${t}</text>`}).join('')}</g>`;
// ---------- konuşma ----------
function TT(){return {TP:['Çoban Ali','Küçük Hasan'],TPF:['Çoban Ali','Küçük Hasan (Ali\'nin oğlu)'],TALK:[
 [{id:'ne',q:'Pamuk nasıl kayboldu?',a:'Sabah ağılı açtım, sis her yeri kaplamıştı. Saydım: Pamuk yok! Nazım Hoca da bir ara uğradı, "sisli sabahta kuzu uzağa gitmez" dedi.'},
  {id:'huy',q:'Pamuk neyi sever?',a:'Taze ot, bir de saklanmayı. Kuytu yerleri çok sever.'}],
 [{id:'ne',q:'Bir şey gördün mü?',a:'Gece kurt uludu! Kesin kurt kaptı Pamuk\'u, eminim!',card:'kurt'},
  {id:'ses',q:'Bir ses duydun mu?',a:'Sabah erkenden bir meleme duydum ama sisten nereden geldiğini anlayamadım.'}]]}}

const scenes={
 map:{dark:.3,sky:['#c8a8c8','#e8c8c0','#f4e4d0'],
  sound:()=>({drone:[220,277.2,329.6],ev:[['bird',3,7]]}),
  hid:()=>{const [x,y]=P().yp;return [{id:'yun',card:'yun',x,y,kind:'card',art:`<g transform="translate(${x},${y})"><path d="M-14 6 L0 -10 L14 6" stroke="#5a4a3a" stroke-width="2" fill="none"/><circle cx="-2" cy="-2" r="7" fill="#fff"/><circle cx="5" cy="0" r="5" fill="#fff"/></g>`},
   {id:'kelebek6',x:520,y:430,kind:'secret',art:`<g transform="translate(520,430)" fill="${PINK}"><path d="M0 0 Q-14 -14 -16 0 Q-14 10 0 0Z M0 0 Q14 -14 16 0 Q14 10 0 0Z"/></g>`},
   {id:'yag6',x:560,y:770,kind:'oil',art:K.oil(560,770)}]},
  art:()=>sky+`<circle cx="470" cy="140" r="46" fill="#fff4d0" opacity=".8"/>`+`<path d="M0 800 V470 Q160 430 300 460 T600 450 V800Z" fill="#7aa07a"/>`+CR.tree(60,480,.9,'#4a6a4a')+CR.tree(540,470,.8,'#4a6a4a')+CR.house(130,500,.55,'#5a4a3a')+`<path d="M420 520 Q470 500 520 520" stroke="#8ac0e0" stroke-width="10" fill="none"/>`+fog(9),
  ui:()=>{const s=S();let u='';PL.forEach(([k,n,x,y])=>u+=CR.mark(k,n,x,y,{done:done(k),hot:!done(k),ink:INK}));if(s.done.q1)u+=CR.mark('arama',yer(P().yer)[1],...YXY[P().yer],{done:done('arama'),hot:!done('arama'),ink:'#6a3a4a'});return u},
  panel:()=>{const s=S(),n=Object.keys(s.cards).length;
   if(done('arama'))return `<h2>Bahar sabahı</h2><p>Pamuk bulundu! Çoban Ali'ye götür.</p><div class="row"><button class="btn pri" data-k="go:son">Ali'ye götür</button></div>`;
   if(s.done.q1)return `<h2>Bahar sabahı</h2><p>Kanıtlar aynı yeri gösteriyor: <b>${yer(P().yer)[1]}</b>. Haritada oraya dokun ve <b>fenerinle</b> ara.</p>`;
   const tip=!done('ahir')&&!done('dere')&&!done('tepe')?'Bugün <b>yön</b> çalışacağız: kuzey yukarı, güney aşağı, doğu sağ, batı sol. Yerleri dolaş.':n>=3?'Kanıtların birikti. <b>Pano</b>\'da kuzunun nereye gittiğini çıkar: aynı yeri gösteren iki kanıt seç.':'Sisin içinde <b>fenerini</b> gezdir: kuzu bir yere takılmış olabilir.';
   return `<h2>Bahar sabahı</h2><p>Sisli bir sabah. Çoban Ali'nin kuzusu <b>Pamuk</b> kayıp. Öğretmen Nazım: "Kuzu uzağa gitmez. İzleri ve yönleri takip et."</p><p class="muted">Kanıt kartı: ${n}</p>${CR.tip(tip)}<div class="row">${K.talkRow(TT())}</div>`}},
 ahir:{dark:.1,sky:['#d8b8a8','#ecd0b8','#f8ecd8'],
  sound:()=>({ev:[['tick',1.5,2]]}),
  art:()=>sky+`<rect x="0" y="560" width="600" height="240" fill="#a8865a"/><path d="M60 560 V300 L300 180 L540 300 V560Z" fill="#8a5a3a"/><rect x="230" y="380" width="140" height="180" fill="#4a3020"/>`+CR.fence(600,'#6a4a2a'),
  ui:()=>{const s=S(),o=P().ek,st=s.st;if(done('ahir'))return `<text x="300" y="300" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="26" fill="${CREAM}">${o.slice(0,2).map(w=>w+ekOf(w)).join(' · ')}</text>`;
   const w=o[st.aq];let u=`<rect x="90" y="220" width="420" height="100" rx="14" fill="${CREAM}" stroke="${INK}" stroke-width="2"/><text x="300" y="285" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="34" fill="${INK}">${w} + ?</text>`;
   ['DE','DA','TE','TA'].forEach((v,i)=>u+=tile(70+i*120,360,100,70,'-'+v.toLocaleLowerCase('tr'),{k:'ah:'+v,fs:30}));return u+`<text x="300" y="470" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${CREAM}">${st.aq+1}/${o.length}</text>`},
  panel:()=>done('ahir')?`<h2>Ahır</h2><p>Çitte bir delik var: Pamuk kendi kaçmış olabilir.</p><div class="row">${CR.back}</div>`:
   `<h2>Ahır</h2><p>Ali'nin defterine "Pamuk nerede?" diye notlar düşmüşsün. Kelimeye doğru <b>bulunma ekini</b> seç.</p>${CR.tip('Son ünlü <b>e, i, ö, ü</b> ise <b>-de</b>, <b>a, ı, o, u</b> ise <b>-da</b>. Kelime <b>f, s, t, k, ç, ş, h, p</b> ile bitiyorsa d yerine <b>t</b> gelir: sepet<b>te</b>, ağaç<b>ta</b>.')}<div class="row">${E.hintBtn('ahir')}${CR.back}</div>`},
 dere:{dark:.12,sky:['#b8c8d8','#d0dce4','#ecf0f0'],
  sound:()=>({water:[900,.06],ev:[['drip',2,4]]}),
  art:()=>sky+`<rect x="0" y="200" width="600" height="460" fill="#7ab0d0"/><path d="M0 200 Q300 180 600 200" stroke="#5a90b0" stroke-width="6" fill="none"/><rect x="0" y="660" width="600" height="140" fill="#7aa07a"/>`,
  ui:()=>{const s=S(),o=P().ta,st=s.st;if(done('dere'))return '';const Q=o[st.dq];let u='';
   for(let i=0;i<16;i++){const x=GX+(i%4)*CS+CS/2,y=GY+Math.floor(i/4)*CS+CS/2;u+=`<g data-k="ta:${i}" style="cursor:pointer"><ellipse cx="${x}" cy="${y}" rx="38" ry="30" fill="#9a9a8a" stroke="${INK}" stroke-width="2"/>${i===Q.st?`<g transform="translate(${x},${y-4})" fill="#4a8a3a"><ellipse rx="16" ry="11"/><circle cx="-7" cy="-10" r="5"/><circle cx="7" cy="-10" r="5"/></g>`:''}</g>`}
   u+=`<rect x="70" y="620" width="460" height="56" rx="12" fill="${CREAM}" stroke="${INK}" stroke-width="2"/><text x="300" y="656" text-anchor="middle" font-family="Inter" font-weight="800" font-size="19" fill="${INK}">Kurbağadan: ${mvTxt(Q.m)}</text>`;
   return u+compass(540,150,26)+`<text x="300" y="720" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${INK}">${st.dq+1}/${o.length}</text>`},
  panel:()=>done('dere')?`<h2>Dere</h2><p>Islak izler ${yer(P().yer)[3]} gidiyor.</p><div class="row">${CR.back}</div>`:
   `<h2>Dere</h2><p>Derenin taşlarında kuzunun izleri olabilir. Kurbağa yerinden <b>kıpırdamaz</b>: onun taşından başla, yazılan adımları gözünle say ve yalnızca <b>varacağın son taşa</b> bir kez dokun.</p>${CR.tip('Kuzey <b>yukarı</b>, güney <b>aşağı</b>, doğu <b>sağ</b>, batı <b>sol</b>. Sağ üstteki pusulaya bakabilirsin.')}<div class="row">${E.hintBtn('dere')}${CR.back}</div>`},
 tepe:{dark:.1,sky:['#e0c0c8','#f0d8d0','#fcf0e0'],
  sound:()=>({drone:[261.6,329.6],ev:[['bird',2,5]]}),
  art:()=>sky+`<path d="M0 800 V560 Q300 420 600 560 V800Z" fill="#8ab08a"/>`+fog(5),
  ui:()=>{const s=S(),o=P().rd,st=s.st;if(done('tepe'))return compass(300,330,90);const Q=RID[o[st.tq]];
   let u=compass(300,250,60)+`<foreignObject x="60" y="350" width="480" height="110"><div xmlns="http://www.w3.org/1999/xhtml" style="background:${CREAM};border:2px solid ${INK};border-radius:14px;padding:12px 14px;font:700 19px/1.35 Inter,sans-serif;color:${INK};text-align:center">${Q[0]}</div></foreignObject>`;
   DUP.forEach((d,i)=>u+=tile(60+(i%2)*250,490+Math.floor(i/2)*90,230,70,d,{k:'tp:'+i,fs:24}));return u+`<text x="300" y="700" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${INK}">${st.tq+1}/${o.length}</text>`},
  panel:()=>done('tepe')?`<h2>Tepe</h2><p>Sis açıldı; ${yer(P().yer)[1]} tarafında bir şey kıpırdıyor.</p><div class="row">${CR.back}</div>`:
   `<h2>Tepe</h2><p>Tepeden bütün çayır görünür ama sis var. Pusula bilmecelerini çöz, sis dağılsın.</p><div class="row">${E.hintBtn('tepe')}${CR.back}</div>`},
 arama:{dark:.82,sky:['#4a3a4a','#6a5a5a','#8a7a6a'],
  sound:()=>({drone:[196,246.9],ev:[['drip',3,6]]}),
  hid:()=>{const [x,y]=P().kp;return [{id:'pamuk',x,y,kind:'find',on:()=>{S().done.arama=1;E.pts(100,x,y);E.toast('Pamuk burada! Bir taşın arkasına sinmiş, titriyor.')},art:`<g transform="translate(${x},${y})"><ellipse rx="26" ry="18" fill="#fff"/><circle cx="22" cy="-10" r="10" fill="#fff"/><circle cx="25" cy="-12" r="2" fill="#2a2a2a"/><rect x="-16" y="12" width="5" height="12" fill="#3a3a3a"/><rect x="10" y="12" width="5" height="12" fill="#3a3a3a"/></g>`}]},
  art:()=>{const k=P().yer;return sky+(k==='magara'?`<path d="M0 800 V200 Q300 60 600 200 V800Z" fill="#5a5048"/><path d="M80 800 Q300 240 520 800Z" fill="#2a2420"/>`:k==='degirmen'?`<rect x="0" y="560" width="600" height="240" fill="#6a7a5a"/><path d="M180 560 V260 H420 V560Z" fill="#4a3a30"/><g transform="translate(300,250)" stroke="#3a2a20" stroke-width="12"><path d="M-150 -150 L150 150 M150 -150 L-150 150"/></g>`:`<rect x="0" y="560" width="600" height="240" fill="#5a7a4a"/>`+CR.tree(300,580,2.2,'#3a4a30'))+`<g fill="#7a7a6a">${rng(0,5).map(i=>`<ellipse cx="${80+i*110}" cy="${640+(i%2)*60}" rx="44" ry="26"/>`).join('')}</g>`},
  ui:()=>'',
  panel:()=>done('arama')?`<h2>${yer(P().yer)[1]}</h2><p>Pamuk bulundu!</p><div class="row"><button class="btn pri" data-k="go:son">Ali'ye götür</button></div>`:
   `<h2>${yer(P().yer)[1]}</h2><p>Burası karanlık ve kuytu. Pamuk saklanmayı sever: <b>fenerini</b> taşların arasında gezdir.</p><div class="row">${CR.back}</div>`},
 son:{noDark:1,sky:['#f0c8b0','#f8dcc0','#fff4e0'],
  sound:()=>({drone:[261.6,329.6,392],ev:[['bird',1,3]]}),
  art:()=>sky+`<circle cx="470" cy="160" r="60" fill="#fff4d0"/><path d="M0 800 V520 Q300 480 600 520 V800Z" fill="#8ab08a"/>`+CR.person('x',220,800,1.1,INK,GOLD)+CR.person('cocuk2',320,800,1,INK,GOLD)+`<g transform="translate(420,770)"><ellipse rx="30" ry="20" fill="#fff"/><circle cx="26" cy="-12" r="11" fill="#fff"/></g>`+CR.person('nazim',530,800,1,INK,GOLD),
  ui:()=>'',
  panel:()=>`<h2>Pamuk evinde!</h2><p>Çoban Ali kuzusuna sarılıyor: "Kurt kaptı diye ödüm koptu!" Küçük Hasan utanıyor: "Ben öyle sanmıştım…" Öğretmen Nazım gülümsüyor: "Korku bir kanıt değildir. Sen izlere ve yönlere baktın."</p><p class="muted">Nazım'ın paltosunun kolu tebeşir tozuyla bembeyaz. Sabah erkenden okulda ne yazıyordu acaba?</p>${CR.tip('Haritayı ve yönleri okumak, Kalfa vakalarında yolunu bulmanı sağlayacak.')}<div class="row"><button class="btn pri" data-k="end">Bölümü bitir</button></div>`}
};

const CARDS_={
 yun:{t:'Dikendeki yün',x:o=>`Beyaz yün, ${yer(o.yer)[2]} yolunun başındaki dikene takılmış.`,src:'Çayır (fener)',sup:{q1:o=>o.yer}},
 iz:{t:'Toynak izleri',x:o=>`Derenin son taşından ${yer(o.yer)[3]} giden ıslak izler.`,src:'Dere',sup:{q1:o=>o.yer}},
 ses:{t:'Sisin içindeki kıpırtı',x:o=>`Tepeden bakınca ${yer(o.yer)[1]} tarafında bir şey kıpırdıyor.`,src:'Tepe',sup:{q1:o=>o.yer}},
 cit:{t:'Çitteki delik',x:'Ahırın çitinde kuzu boyunda bir delik var.',src:'Ahır'},
 kurt:{t:'"Kurt kaptı!"',x:'"Gece kurt uludu! Kesin kurt kaptı Pamuk\'u!"',src:'Küçük Hasan',sup:{q1:'kurt'}}};
const QUESTIONS=[{id:'q1',q:'Pamuk nereye gitti?',need:2,opts:()=>[...YER.map(m=>[m[0],`${m[1]} (${m[2]})`]),['kurt','Kurt kaptı']],answer:o=>o.yer,ok:'Doğru! İki kanıt da aynı yönü gösteriyor.',
 wrong:a=>a==='kurt'?'Korkuyla söylenmiş bir söz kanıt değildir. Kurt izi gören var mı?':'Kanıtlar başka bir yönü gösteriyor. Yünün ve izlerin yönüne bak.'}];

EK.add({...CR.base,
 id:'cirak6',title:'Çırak 6 · Kayıp Kuzu',start:'map',scenes,requires:'cirak5',
 thumb:`<rect width="80" height="80" fill="#e8c8c0"/><path d="M0 80 V52 Q40 44 80 52 V80Z" fill="#7aa07a"/><g transform="translate(40,54)"><ellipse rx="14" ry="10" fill="#fff"/><circle cx="12" cy="-6" r="6" fill="#fff"/></g><ellipse cx="22" cy="40" rx="24" ry="5" fill="#fff" opacity=".5"/>`,
 blurb:'Sisli bir bahar sabahı Çoban Ali\'nin kuzusu kayboldu. Yönleri oku, izleri takip et.',region:'Çayır, sisli sabah',color:'#c8a0b0',dark:.3,
 badges:[{id:'pusula',n:'Pusula',d:'Kayıp Kuzu\'yu hiç hata yapmadan bitir.',g:'compass',t:s=>!s.miss}],
 opening:[{art:`<rect width="300" height="170" fill="#e8c8c0"/>${fog(5)}<path d="M0 170 V120 Q150 100 300 120 V170Z" fill="#7aa07a"/>`,t:'Sisli bir bahar sabahı. Çayırda kuzular meliyor.'},
  {art:`<rect width="300" height="170" fill="#d8b8a8"/>${CR.person('x',150,168,.75,INK,GOLD)}`,t:'Çoban Ali sürüyü saydı: kuzu <b>Pamuk</b> yok!'},
  {art:`<rect width="300" height="170" fill="#f0d8c8"/>${CR.person('nazim',110,168,.7,INK,GOLD)}${CR.person('cirak',190,168,.62,INK,GOLD)}${compass(250,60,26)}`,t:'Öğretmen Nazım: "Bugünkü ders: <b>yön</b>. Kuzey, güney, doğu, batı… İzler seni götürür."'}],
 fragments:[],puzzles:['ahir','dere','tepe','q1','arama'],letterFr:[],noBook:1,cardMsg:'Yeni kanıt kartı: ',
 cards:CARDS_,questions:QUESTIONS,
 onEnter:n=>{if(n==='dere')CR.coach('yon','Yönler','Haritalarda <b>kuzey</b> hep yukarıdadır. Güney aşağı, doğu sağ, batı sol. "2 kuzey" demek, iki taş yukarı demek.',compass(150,70,46))},
 fixState:s=>{s.st.asked=s.st.asked||{}},
 secrets:{kelebek6:{name:'Kelebek',msg:'Sisin içinde pembe bir kelebek uçuyor.'}},
 ranks:[[650,'Yön Bilen Çırak'],[-1e9,'Çalışkan Çırak']],
 endText:'Yönleri okudun, izleri birleştirdin ve kuzuyu buldun.',
 teaser:'Pamuk\'un yününde bir tebeşir lekesi var. Çayırda tebeşir ne arar?',
 next:'Durmuş Saat',
 generate(R){const o={};o.yer=R.pick(YER)[0];
  o.ek=R.shuffle(WORDS).slice(0,4);
  o.ta=rng(0,3).map(j=>{for(;;){const st=R.int(16);let x=st%4,y=Math.floor(st/4);const m=[];const steps=2+Math.min(j,1);let last=-1,ok=true;
   for(let s=0;s<steps;s++){let d;do d=R.int(4);while(d===last||d===(last+2)%4);const n=1+R.int(2);const nx=x+(d===1?n:d===3?-n:0),ny=y+(d===2?n:d===0?-n:0);if(nx<0||nx>3||ny<0||ny>3){ok=false;break}x=nx;y=ny;m.push([d,n]);last=d}
   const end=y*4+x;if(ok&&end!==st)return {st,m,end}}});
  o.rd=R.shuffle(rng(0,RID.length)).slice(0,3);
  o.yp=R.pick([[200,600],[400,620],[300,560],[90,640]]);o.kp=R.pick([[140,660],[460,700],[300,720],[210,600]]);
  return CR.ltr(R,o)},
 freshState:()=>({coach:{},aq:0,dq:0,tq:0,asked:{}}),
 letter:()=>['','',''],ink:()=>'',evidence:()=>'',
 hints:{ahir:o=>{const w=o.ek[Math.min(S().st.aq,3)];return `${w}${ekOf(w)}: ${sert(w)?'sert harfle bitiyor (t), ':''}son ünlü ${ince(w)?'ince (e)':'kalın (a)'}.`},
  dere:o=>{const Q=o.ta[Math.min(S().st.dq,2)];return `Kurbağadan ${mvTxt(Q.m)} git: ${Math.floor(Q.end/4)+1}. sıradaki, soldan ${Q.end%4+1}. taş.`},
  tepe:o=>{const Q=RID[o.rd[Math.min(S().st.tq,2)]];return `Cevap: ${DN[Q[1]]}.`},
  pano:'Yünün, toynak izlerinin ve tepeden görülen kıpırtının gösterdiği yer aynı. "Kurt kaptı" korkuyla söylenmiş bir söz.'},
 actions:{ah:aTap,ta:dTap,tp:tTap,talk:b=>K.talk(+b,TT()),ask:b=>K.ask(b,TT())}
});
})();
