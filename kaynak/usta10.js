// Usta 10 · Fenerci'nin Yüzü. Final dosyası: Fenerci kim? Kırk yıl önce Lonca'yı kuran beş kişiden adı defterden kazınan.
// Fenerci her oyun kodunda dört eski kurucudan biri. Önceki dokuz dosyadaki kararlar Fenerci'nin son konuşmasına ve sona yansır.
// İstasyonlar: tepeden çekilmiş film (tek bedava izleme), üç tanıklı sorgu, iki alışkanlıklı el yazısı, Lonca odası farkları; final: fener ışını.
(()=>{
const E=EK,K=E.kit,rng=K.rng,U=EK.usta,Z=EK.suc;
const P=()=>E.P;
const {INK,PARCH,GOLD,OX}=U;
const sky=Z.SKY;
const V=['ziya','feride','nail','halit'],VN=['Eski usta Ziya','Lonca başkanı Feride Hanım','Gazete sahibi Nail Bey','Doktor Halit'],VS=['Ziya','Feride Hanım','Nail Bey','Halit'],VA=["Ziya'yı","Feride Hanım'ı","Nail Bey'i","Halit'i"],VG=["Ziya'nın","Feride Hanım'ın","Nail Bey'in","Halit'in"];
const ATT=[{hat:'kukuleta',cane:true},{hat:'topuz',cane:false},{hat:'fotr',cane:true},{hat:'silindir',cane:false}];
const head=ATT.map(a=>(Z.HATS[a.hat]||'').replace(/#120c08/g,'#1c1a24'));
const TRACE=['kukuletadan kopmuş yün bir iplik','kitap tozuna bulanmış bir eldiven izi','gazete mürekkebi lekesi','iyot kokan bir mendil parçası'];
const CONF=['Sizin ustanız oldum, çıraklarınızı yetiştirdim. Arşiv kırk yıl önce benimdi; ben yalnızca geri aldım',
 'Kırk yıl Lonca\'nın başkanı oldum; sizi yönettim, sizi okudum. Her sırrınız bir kitaptı; ben yalnızca ödünç aldım',
 'Gazetemde başkalarının sırlarını bastım. Kendi sırrım ortaya çıkmasın diye kendi matbaamı yaktırdım',
 'Behice\'nin zehrini tanıdım, çünkü onu kırk yıl önce ben yapmıştım. Onu öldürmek istemedim; yalnızca susturmak'];
const HIDES=['lamba','kayik','mezar','gizli'],HN={lamba:'Lamba odası',kayik:'Kayıkhane',mezar:'Lonca mezarlığı',gizli:'Gizli oda'};
const HL={lamba:'lamba odasında',kayik:'kayıkhanede',mezar:'Lonca mezarlığında',gizli:'kütüphanenin gizli odasında'},HP={lamba:'lamba odası',kayik:'kayıkhane',mezar:'Lonca mezarlığı',gizli:'kütüphanenin gizli odası'};
const HA={lamba:'lamba odasına',kayik:'kayıkhaneye',mezar:'Lonca mezarlığına',gizli:'kütüphanenin gizli odasına'};

// Önceki dosyalardaki kararlar: [eğilim, Fenerci'nin sözü]. kural = kurallara güven, gonul = insanlara güven, sir = sır saklamak
const MEM={
 usta1:{bildir:['kural','Meclise ihbar ettin; kuralın adamısın.'],sakla:['sir','Sahte nüshayı vitrinde bıraktın. Gerçeği yalnız sen biliyordun.'],ziya:['gonul','Ziya\'yı aradın; yaşlı bir adama güvendin.']},
 usta2:{ilan:['kural','Kasabaya gerçeği ilan ettin.'],torun:['gonul','Torunun kendi ağzıyla konuşmasına izin verdin.'],sus:['sir','Çanı susturdun ve sustun.']},
 usta3:{posta:['kural','Mektubu postaladın, tıpkı kuralın dediği gibi.'],oku:['sir','Vasiyeti meydanda okudun ama bir satırı atladın.'],birlikte:['gonul','Saklayanla aynı yola çıktın.']},
 usta4:{lonca:['kural','Haritayı Lonca\'ya teslim ettin.'],muze:['gonul','Haritayı herkese gösterdin.'],tas:['sir','Taşın yerini kimseye söylemedin.']},
 usta5:{meclis:['kural','Beratı meclise götürdün.'],kapi:['gonul','Beratı herkes görsün diye kapıya astın.'],ziya:['sir','Beratı gizlice Ziya\'ya verdin.']},
 usta6:{teslim:['kural','Piyonumu jandarmaya teslim ettin.'],ajan:['sir','Piyonumu bana karşı kullandın. Akıllıca.'],birak:['gonul','Piyonumu bıraktın. O bana bir daha dönmedi.']},
 usta7:{bas:['kural','Haberi bastın. Sabah bütün şehir adımı sordu.'],delil:['sir','Negatifleri kasaya kilitledin.'],selma:['gonul','Selma\'yı trene bindirdin. Peronda seni izliyordum.']},
 usta8:{imza:['kural','Vasiyeti imzalattın; konak artık Lonca\'nın.'],kasa:['sir','Vasiyeti kasaya koydun. Sabırlısın.'],af:['gonul','Kararı Behice\'ye bıraktın. O hep affederdi.']},
 usta9:{oku:['gonul','Defteri açtın. Merakın senden büyük.'],teslim:['kural','Defteri mühürlü teslim ettin.'],tuzak:['sir','Bana tuzak kurdun. Oyunu kırk yıl önce ben icat ettim, unutma.']}};
const memo=()=>Object.keys(MEM).map(id=>MEM[id][Z.cho(id)]).filter(Boolean);
const dom=()=>{const L=memo(),c={kural:0,gonul:0,sir:0};L.forEach(([t])=>c[t]++);const m=Math.max(c.kural,c.gonul,c.sir);return L.length?(['sir','gonul','kural'].find(t=>c[t]===m)):null};
const DOMT={kural:'Sen kurallara güvendin. Kuralları kırk yıl önce ben yazdım; beni bu yüzden buldun.',gonul:'Sen insanlara güvendin. Kırk yıl önce ben de güvenmiştim; beni bu yüzden buldun.',sir:'Sen sır saklamayı öğrendin. Tıpkı benim gibi. Beni belki de bu yüzden anladın.'};

const PL=[['film','Selma\'nın kamerası'],['sorgu','Kıyıdakiler'],['yazi','Son mektup'],['fark','Lonca odası']];
const T=U.talk(VS,VN,VA,['Evimdeydim; kemiklerim sızlıyordu.','Kütüphaneyi kapatıyordum.','Kulüpte briç oynuyordum.','Bir hastanın başındaydım.'],
 [{id:'kurulus',q:'Lonca\'yı kim kurdu?',a:'Beş kişiydik. Biri sonradan kovuldu; adını defterden kazıdık. Kin kırk yıl bekler, evlat.',card:'intikam'},
  {id:'kitap',q:'Kütüphanede ne arıyordun?',a:'Eski Lonca kayıtlarını. Fenerci\'nin şantajları bir servet etmiş olmalı.',card:'servet'},
  {id:'matbaa',q:'Matbaanız yandıktan sonra ne yaptınız?',a:'Sigortadan parayı aldım ve sustum. Bu şehirde herkes bir şeyden korkar.'},
  {id:'zehir',q:'Behice Hanım\'ın zehrini tanıdınız mı?',a:'Tanıdım. Lonca\'nın eski laboratuvarında yapılırdı. Anahtarı beş kişide vardı.'}],k=>HP[k],'fener kulesinin kapısında konuşuyordu');

const kule=`<path d="M262 800 L276 330 H324 L338 800Z" fill="#05040a" stroke="#2a2418" stroke-width="3"/><rect x="266" y="290" width="68" height="44" fill="#0c0a10" stroke="${GOLD}" stroke-width="2"/><path d="M260 290 L300 256 L340 290Z" fill="#05040a"/><circle cx="300" cy="312" r="14" fill="#ffd27a" opacity=".9"/><path d="M300 312 L600 250 L600 370Z" fill="#ffd27a" opacity=".08"/>`;
const ZONES=[
 {t:'Fener burnu',art:()=>`${rng(0,40).map(i=>`<circle cx="${(i*89)%600}" cy="${(i*47)%420}" r="${1+i%2}" fill="#fff3d0" opacity=".45"/>`).join('')}`+kule+`<path d="M0 700 Q150 640 300 680 T600 660 V800 H0Z" fill="#020204"/>`},
 {t:'Kayıkhane',art:()=>`<rect x="0" y="640" width="600" height="160" fill="#04060a"/>${rng(0,6).map(i=>`<path d="M0 ${660+i*22} H600" stroke="#1a1a24" stroke-width="2"/>`).join('')}<path d="M80 640 V420 L300 320 L520 420 V640Z" fill="#06050a"/><rect x="220" y="480" width="160" height="160" fill="#000"/><path d="M240 600 Q300 630 360 600" stroke="${GOLD}" stroke-width="3" fill="none" opacity=".5"/>`},
 {t:'Lonca mezarlığı',art:()=>`<rect width="600" height="800" fill="#020204"/>${rng(0,5).map(i=>`<path d="M${60+i*110} 800 V${640-(i%2)*30} Q${100+i*110} ${600-(i%2)*30} ${140+i*110} ${640-(i%2)*30} V800Z" fill="#0c0a10" stroke="#2a2418"/>`).join('')}<circle cx="300" cy="520" r="7" fill="#ffd27a" opacity=".7"/>`}];

const scenes={
 map:{dark:.58,sky:['#000000','#05040a','#0c0a14'],sound:()=>({drone:[49,73.4],ev:[['howl',8,14],['creak',5,9],['bell',20,30]]}),
  hid:()=>[U.iz(),{id:'yagu10',x:560,y:760,kind:'oil',art:K.oil(560,760)}],ui:()=>'',
  panel:U.mapPanel('Fener burnu',PL,T,'Fenerci seni <b>eski fener kulesine</b> çağırdı. Kırk yıl önce Lonca\'yı beş kişi kurdu: biri Behice Hanım. Kalan dördü bu gece burnun etrafında. Biri, adı defterden kazınan beşinci kurucu: <b>Fenerci</b>. Bu son dosyada film yalnız bir kez bedava ve her kanıt başka bir kanıtla sınanmalı.',HL)},
 raf:{},son:{noDark:1,sky:['#000000','#120e06','#3a2a0c'],sound:()=>({drone:[73.4,98,123.5],ev:[['bell',3,5]]}),
  art:()=>sky+kule+U.person(150,800,1,GOLD,head[P().c])+rng(0,4).filter(i=>i!==P().c).map((i,j)=>U.person(330+j*90,800,.78,'#5a5040',head[i])).join(''),ui:()=>'',
  panel:()=>{const o=P(),L=memo(),d=dom();return `<h2>Fenerci'nin yüzü</h2><p>Kapı ışıkla açıldı. Kırk yılın şantaj dosyaları raf raf dizili. Lambanın önünde biri duruyor; yavaşça maskesini indiriyor: <b>${VN[o.c]}</b>. Parmağında fener oyulmuş mühür yüzüğü.</p><p>Yaşlı, yorgun bir sesle: "Adım defterden kazındı ama yüzüm kazınmadı; kırk yıl aranızda yaşadım. ${CONF[o.c]}."</p>${L.length?`<p>"Seni izledim. Hepsini biliyorum:"</p><div class="echo">${L.slice(-4).map(x=>`<p>"${x[1]}"</p>`).join('')}</div><p>"${DOMT[d]}"</p>`:'<p>"Seni izledim, ama sen beni hiç görmedin. Şimdi gördün."</p>'}<div class="row"><button class="btn pri" data-k="end">Son kararı ver</button></div>`}}};

const CARDS_={...U.cards(V,VS,VA,k=>HP[k],'fener kulesinin kapısında konuşuyordu'),
 iz:{t:'Kule kapısındaki iz',x:o=>`Fener kulesinin kapısında, kırmızı ışıkta: ${TRACE[o.c]}.`,src:'Harita (kırmızı cam)',sup:{q1:o=>V[o.c]}},
 film:{t:'Tepeden çekilen film',x:o=>`Fenerle kuleye giren kişi ${Z.ATTD(ATT[o.c])}. Dört kuşku içinde böyle görünen tek kişi ${VS[o.c]}.`,src:'Selma\'nın kamerası',sup:{q1:o=>V[o.c]}},
 yazi:{t:'El yazısı',x:o=>`Son mektuptaki iki yazım alışkanlığı ${VG[o.c]} yazısında da var.`,src:'Son mektup',sup:{q1:o=>V[o.c]}},
 fark:{t:'Kayıp anahtar',x:'Lonca odasında arşivin ana anahtarı yerinde yok. Fenerci yalnız sırları değil, Lonca\'nın kapısını istiyor.',src:'Lonca odası',sup:{q2:'guc'}},
 sorgu:{t:'Fener bekçisinin sözü',x:o=>`Yaşar: "Geçen hafta ${HA[o.hide]} sandık sandık kâğıt taşındı."`,src:'Kıyıdakiler',sup:{q3:o=>o.hide}},
 mektup:{t:'Davet',x:'"Kuleye gel. Arşiv benimle Lonca\'ya döner; Lonca benimle yeniden kurulur. — F."',src:'Defter',sup:{q2:'guc'}},
 murekkep:{t:'Görünmez satır',x:o=>`Davetin altında mavi ışıkta: "Dosyalar ${HL[o.hide]}."`,src:'Defter (mavi cam)',sup:{q3:o=>o.hide}},
 intikam:{t:'Kazınan ad',x:'Ziya: "Biri kovuldu; adını defterden kazıdık. Kin kırk yıl bekler."',src:'Eski usta Ziya',sup:{q2:'intikam'}},
 servet:{t:'Servet',x:'Feride Hanım: "Şantajlar bir servet etmiş olmalı."',src:'Lonca başkanı Feride Hanım',sup:{q2:'para'}}};
const QUESTIONS=[
 {id:'q1',q:'Fenerci kim?',need:4,opts:()=>V.map((k,i)=>[k,VN[i]]),answer:o=>V[o.c],ok:'Doğru. Film, el yazısı, kapıdaki iz ve tanık aynı kişiyi gösteriyor.',wrong:()=>'Dört kanıt gerek: filmde fenerle kuleye giren kim, mektubu kim yazdı, kapıda ne kaldı, tanık kimi duydu? Parmakla gösterenlere dikkat.'},
 {id:'q2',q:'Fenerci ne istiyor?',need:2,opts:()=>[['guc','Arşivle Lonca\'yı ele geçirmek'],['intikam','Kırk yıl önceki kovulmanın intikamı'],['para','Şantajla servet yapmak'],['koruma','Lonca\'yı kendi üyelerinden korumak']],answer:()=>'guc',ok:'Doğru. Fenerci intikam değil, taht istiyor: arşiv onun elinde Lonca\'nın kendisi olur.',
  wrong:a=>({intikam:'Kin bir sebep, ama alınan şey ne? Lonca odasında ne eksik?',para:'Şantaj paraları hiç harcanmamış. Ne alınmış, ona bak.',koruma:'Koruyan biri anahtarı çalmaz.'})[a]},
 {id:'q3',q:'Fenerci\'nin arşivi nerede?',need:2,opts:()=>HIDES.map(k=>[k,HN[k]]),answer:o=>o.hide,ok:'Yer belli. Atlasın son sayfasındaki kapıya dokun.',wrong:()=>'Gece ışığı mı, yoksa bekçinin sözü ve görünmez satır mı?'}];

const st=c=>({sky:['#000000','#06050a','#0e0c12'],dark:.36,...c});
const ST_=[
 Z.film(st({key:'film',title:'Selma\'nın kamerası',intro:'Gazeteci Selma, matbaa yangınından beri Fenerci\'yi kovalıyor. Kamerasını tepeye kurup bütün gece fener burnunu çekmiş. Kayıt yalnız bir kez bedava.',
  doors:[{n:'Fener kulesi'},{n:'Kayıkhane'},{n:'Bekçi evi'}],door:0,item:'fener',silindir:true,n:6,nq:4,free:1,att:o=>ATT[o.c],frag:'p1',card:'film',
  msg:o=>`Fenerle kuleye giren kişi ${Z.ATTD(ATT[o.c])}. Makaranın kutusunda bir kâğıt parçası var.`,done:o=>`Kayıtta fenerle kuleye giren kişi <b>${Z.ATTD(ATT[o.c])}</b>. Kuşkular içinde böyle görünen tek kişi ${VS[o.c]}.`,
  hid:()=>[{id:'objektif',x:565,y:775,kind:'secret',art:`<g transform="translate(565,775)"><circle r="12" fill="#1a1a20" stroke="${GOLD}" stroke-width="2"/><circle r="6" fill="#4a6a9a"/><circle cx="-2" cy="-2" r="2" fill="#fff"/></g>`}]})),
 Z.sorgu(st({key:'sorgu',title:'Kıyıdakiler',rounds:3,intro:'Fener burnunda üç kişi yaşıyor ve üçü de Fenerci\'den korkuyor. İfadelerindeki çatlağı bul.',who:(o,r)=>['Kayıkçı Bekir','Bekçinin karısı Saadet','Fener bekçisi Yaşar'][Math.min(r,2)],card:'sorgu',
  reveal:(o,r)=>['Bekir yalanını kabul etti: "O gece kayıkla birini kuleye taşıdım. Yüzü örtülüydü." Sıra Saadet\'te.','Saadet itiraf etti: "Kocam o kâğıtları taşıdı. Bize para verdiler." Şimdi bekçinin kendisi konuşmalı.'][r]||'İtiraz kabul edildi!',
  msg:o=>`Fener bekçisi Yaşar sonunda konuştu: "Geçen hafta ${HA[o.hide]} sandık sandık kâğıt taşındı. Ben taşıdım."`,done:o=>`Bekir kuleye yüzü örtülü birini taşımış; Saadet parayı kabul etti. Bekçi Yaşar, sandık sandık kâğıdı <b>${HA[o.hide]}</b> taşımış.`,
  hid:()=>[{id:'kurek',x:35,y:775,kind:'secret',art:`<g transform="translate(35,775)"><path d="M-12 12 L10 -10" stroke="#8a6a4a" stroke-width="4"/><ellipse cx="11" cy="-11" rx="5" ry="9" transform="rotate(45 11 -11)" fill="#8a6a4a"/></g>`}]})),
 Z.yazi(st({key:'yazi',title:'Son mektup',two:true,intro:'Fenerci\'nin seni kuleye çağıran mektubu. Bu kez yazan <b>iki</b> alışkanlığını saklamaya çalışmış ama ikisi de sızıyor.',names:VS,paper:'Fenerci\'nin daveti',sign:'F.',frag:'p2',card:'yazi',
  msg:o=>`İki alışkanlık da aynı elden: mektubu ${VS[o.c]} yazmış. Zarfın astarından bir kâğıt parçası düştü.`,done:o=>`Mektuptaki iki yazım alışkanlığı <b>${VG[o.c]}</b> yazısında da var.`,
  hid:()=>[{id:'muhur10',x:565,y:775,kind:'secret',lens:'mavi',art:`<g transform="translate(565,775)"><circle r="12" fill="none" stroke="#7ab0ff" stroke-width="3"/><path d="M0 -6 V-2 M-4 -2 H4 V6 H-4Z" stroke="#7ab0ff" stroke-width="2" fill="none"/></g>`}]})),
 Z.fark(st({key:'fark',title:'Lonca odası',intro:'Lonca\'nın bekçisi her gece odanın fotoğrafını çeker. Dün geceki fotoğrafla bu sabahki arasında farklar var.',keyOb:'anahtar',keyKind:'yok',nd:6,before:'Dün gece',after:'Bu sabah',frag:'p3',card:'fark',
  msg:()=>'Arşivin ana anahtarı yok! Duvar saatinin arkasında bir kâğıt parçası var.',done:()=>'Lonca odasında <b>arşivin ana anahtarı</b> yerinde yok. Fenerci yalnız sırları değil, Lonca\'nın kapısını istiyor.',
  hid:()=>[{id:'kurucular',x:35,y:775,kind:'secret',art:`<g transform="translate(35,775)"><rect x="-13" y="-10" width="26" height="20" fill="#d8c8a0" stroke="${GOLD}"/>${[0,1,2,3,4].map(i=>`<circle cx="${-9+i*4.5}" cy="0" r="2" fill="${INK}"/>`).join('')}</g>`}]}))];

const F=Z.ayna({n:7,mirrors:6,rocks:9});
const ENDC={kural:'Kurallara güvenerek geldin buraya; kural da seni yarı yolda bırakmadı.',gonul:'İnsanlara güvenerek geldin buraya; Lonca\'yı onlar ayakta tutacak.',sir:'Sırları saklayarak geldin buraya; şimdi en büyük sır senin elinde.'};
const endc=()=>{const d=dom();return d?' '+ENDC[d]:''};
const def={ground:'#000000',rows:8,...U.base,PL,HN,zones:ZONES,gate:'ritim',mark:'fener',crea:'maske',oilRate:.28,
 id:'usta10',title:'Usta 10 · Fenerci\'nin Yüzü',scenes,requires:'usta9',
 thumb:`<rect width="80" height="80" fill="#05040a"/><path d="M34 80 L36 30 H44 L46 80Z" fill="#0c0a10" stroke="${GOLD}"/><circle cx="40" cy="26" r="6" fill="#ffd27a"/><path d="M40 26 L80 16 V36Z" fill="#ffd27a" opacity=".25"/>`,
 blurb:'Lonca Arşivi, son dosya. Bütün izler eski fener kulesinde birleşiyor: yaşlı bir ses, fener oyulmuş bir yüzük, defterden kazınmış bir ad. Fenerci\'nin yüzü.',
 region:'Fener burnu, son gece',color:GOLD,dark:.58,
 badges:[{id:'tekkare',n:'Tek Kare',d:'Fenerci\'nin Yüzü\'nde filmi yalnız bir kez izleyip dört soruyu da bil.',g:'eye',t:s=>s.st.film.n<=1}],
 opening:[{art:`<rect width="300" height="170" fill="#05040a"/><path d="M140 170 L144 60 H156 L160 170Z" fill="#0c0a10" stroke="${GOLD}"/><circle cx="150" cy="54" r="9" fill="#ffd27a"/><path d="M150 54 L300 20 V90Z" fill="#ffd27a" opacity=".18"/>`,
   get t(){const n=memo().length;return `Dokuz dosya kapandı. Elinde üç iz var: <b>yaşlı ve yorgun bir ses</b>, <b>fener oyulmuş bir mühür yüzüğü</b> ve <b>defterden kazınmış beşinci bir ad</b>.${n?` Verdiğin ${n} karar da Fenerci\'nin defterinde yazılı.`:''}`}},
  {art:`<rect width="300" height="170" fill="#0c0a10"/><rect x="80" y="30" width="140" height="110" fill="#f0e8d8" stroke="${GOLD}" stroke-width="3"/>${rng(0,4).map(i=>`<path d="M96 ${54+i*18} H${200-i*12}" stroke="#4a3a2a" stroke-width="3"/>`).join('')}<circle cx="190" cy="124" r="10" fill="${OX}"/>`,t:'Kapının altında bir davet: <b>"Kuleye gel. Yüzümü görmek istiyorsan, önce beni bul. — F."</b>'},
  {art:`<rect width="300" height="170" fill="#05040a"/>${rng(0,4).map(i=>U.person(60+i*60,168,.55,'#e8dcc0',head[i])).join('')}`,t:'Dört eski kurucu bu gece burunda: Ziya, Feride Hanım, Nail Bey, Doktor Halit. Biri Fenerci. Patikalar en uzun, tuzaklar en sık hâlinde. <b>Son kez: kanıta güven.</b>'}],
 puzzles:['film','sorgu','yazi','fark','q1','q2','q3','final'],letterTitle:'Davet',
 cards:CARDS_,questions:QUESTIONS,
 secrets:{objektif:{name:'Selma\'nın objektifi',msg:'Tepede unutulmuş bir objektif kapağı.'},kurek:{name:'Kayıkçı küreği',msg:'Kumda yarı gömülü bir kürek.'},muhur10:{name:'Kırık mühür',msg:'Mavi ışıkta zarfın astarında Lonca\'nın eski mührü.'},kurucular:{name:'Kuruluş fotoğrafı',msg:'Beş kişilik eski bir fotoğraf; bir yüz kazınmış. +1 ateş böceği.',reward:s=>s.ff+=1}},
 ranks:[[1600,'Lonca Ustası'],[1100,'Usta Fenerci'],[-1e9,'Arşiv Kalfası']],
 choices:{q:o=>`Kırk yılın dosyaları önünde. <b>${VN[o.c]}</b> yüzüğünü çıkarıp masaya bırakıyor: "Fener artık kimin elinde kalacak?"`,
  opts:[{k:'teslim',n:'Fenerci\'yi meclise teslim et',d:'Dosyalar mahkemeye gitsin; herkes hesabını versin.',h:'Meclisin sabahı',t:o=>`Sabah ${VN[o.c]} meclisin önünde dosyalarıyla birlikte yargılandı. Kırk yıllık şantajın her sayfası okundu; yarım şehir kızardı, yarım şehir rahat bir nefes aldı. Behice Hanım yüzüğü sana verdi: "Bunu müzeye koy."`+endc()},
   {k:'yak',n:'Arşivi yak',d:'Şantaj dosyaları kül olsun; kimse bir daha kullanamasın.',h:'Fenerin son ışığı',t:o=>`Kırk yılın kâğıtlarını lamba odasında yaktın. ${VN[o.c]} alevlere baktı ve ilk kez gülümsedi: "Benim yapamadığımı yaptın." Sabah fener sönmüştü; şehir ilk kez karanlıktan korkmadı.`+endc()},
   {k:'devral',n:'Arşivi devral',d:'Fener artık sende. Sırları sen sakla… ve gerekirse kullan.',h:'Yeni Fenerci',t:o=>`Yüzüğü taktın. ${VN[o.c]} şehirden sessizce ayrıldı. O gece kulenin lambasını kendi elinle yaktın. Aşağıda, Lonca'nın penceresinde bir çırak yukarı bakıyordu ve merak ediyordu: <b>Fenerci kim?</b>`+endc()}]},
 endText:'Fenerci\'nin Yüzü dosyası kapandı. Lonca Arşivi\'nin on dosyası tamam: Fenerci\'nin kim olduğunu ve fenerin kimin elinde kaldığını artık sen biliyorsun.',
 teaser:'Lonca Müzesi\'nde son vitrin aydınlandı. Fener burnunda ise bir ışık hâlâ yanıp sönüyor…',
 generate(R){const o={};o.c=R.int(4);o.hide=R.pick(HIDES);o.yan=R.pick(HIDES.filter(h=>h!==o.hide));o.izp=R.pick(U.IZP);return U.ltr(R,o)},
 freshState:()=>({asked:{}}),
 letter:()=>['"Kuleye gel. Arşiv benimle Lonca\'ya döner;"','"Lonca benimle yeniden kurulur."','"— F."'],
 ink:o=>`Dosyalar ${HL[o.hide]}.`,
 evidence:(o,s)=>`<h3>Eski izler</h3><p>Yaşlı ve yorgun bir ses (Fenerci dosyası) · fener oyulmuş mühür yüzüğü (Yanan Matbaa) · beş kurucudan biri (Son Akşam Yemeği) · defterden kazınmış ad (Gece Treni).</p><h3>Film kaydı</h3><p>${s.done.film?`Fenerle giren: ${Z.ATTD(ATT[o.c])}.`:'<span class="muted">Henüz izlenmedi.</span>'}</p><h3>Kuşkular</h3><p>${VS.map((n,i)=>`${n}: ${Z.ATTD(ATT[i])}`).join('<br/>')}</p>`,
 hints:{pano:'Kim için dört kanıt gerek: film, el yazısı, kule kapısındaki iz ve tanığın duyduğu konuşma. Kuşkuların görünüşü defterde. Ne istiyor için Lonca odası farkı ve davet. Nerede için bekçinin sözü ve görünmez satır. Kazınan ad ve servet sözleri yanıltabilir.'},
 actions:{hideout:()=>{if(!U.qs())return;E.go('raf');setTimeout(()=>E.toast(`${HN[P().hide]}… Demir bir kapı. Kilidin yerinde bir mercek.`),700)},talk:b=>K.talk(+b,T),ask:b=>K.ask(b,T)}};
scenes.raf={dark:.3,sky:['#000000','#05040a','#0a0810'],sound:()=>({drone:[49,73.4],ev:[['drip',2,4],['creak',6,10]]}),art:()=>sky,ui:F.ui,
 panel:()=>`<h2>${HN[P().hide]}</h2><p>Fenerci'nin arşivi demir bir kapının ardında. Kapı yalnız <b>fener ışığıyla</b> açılır: ışın soldaki fenerden çıkar, <b>iki kristalden</b> geçip yıldızlı çıkışa ulaşmalı. Kayalar ışığı keser. Boş kareye dokun: / → \\ → boş.</p><div class="row">${E.hintBtn('final')}</div>`};
Object.assign(def.actions,F.acts);def.hints.final=F.hint;
{const g=def.generate;def.generate=R=>{const o=g(R);F.gen(R,o);return o};const f=def.freshState;def.freshState=o=>({...f(o),...F.fresh(o)})}
EK.add(U.make(Z.wire(def,ST_)));
})();
