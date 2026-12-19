// Usta 7 · Yanan Matbaa. Kundaklama: "Fenerci Kim?" haberinin basılacağı gece Gece Postası'nın matbaası yandı.
// Yenilik: karşıdaki sinemanın makinistinin çektiği kısa film (sinematograf kaydı). Kayıt bir kez oynar; sorular sonra gelir.
// İstasyonlar: film kaydı, kim nerede (mantık ızgarası), fotoğraf farkları, dizgi kasası; final: yanık negatif (karalama).
(()=>{
const E=EK,SFX=E.SFX,K=E.kit,rng=K.rng,U=EK.usta,Z=EK.suc;
const S=()=>E.S,P=()=>E.P;
const {INK,PARCH,GOLD,OX}=U,EMB='#d0602a';
const sky=Z.SKY;
const V=['hayri','nail','sabri','leyla'],VN=['Mürettip Hayri','Gazete sahibi Nail Bey','Gece bekçisi Sabri','Rakip gazeteci Leyla'],VS=['Hayri','Nail Bey','Sabri','Leyla'],VA=["Hayri'yi","Nail Bey'i","Sabri'yi","Leyla'yı"],VG=["Hayri'nin","Nail Bey'in","Sabri'nin","Leyla'nın"];
const ATT=[{hat:'kasket',cane:false},{hat:'fotr',cane:true},{hat:'bere',cane:false},{hat:'topuz',cane:false}];
const head=ATT.map(a=>(Z.HATS[a.hat]||'').replace(/#120c08/g,'#1c2430'));
const TRACE=['kurşun harf tozu','bir baston ucunun yuvarlak izi','bekçi düdüğünün kayışından bir parça','pudra bulaşmış bir eldiven izi'];
const CONF=['Fenerci eski bir borcumu sildi; karşılığında haberin basılmasını engellemem gerekiyordu','Gazete batıyordu; Fenerci sigortadan fazlasını vaat etti','Fenerci oğlumun cezaevindeki dosyasını biliyordu','Fenerci bana kendi gazetemi büyütmeyi vaat etti; Gece Postası kapanınca bütün okurlar bana gelecekti'];
const HIDES=['tramvay','sinema','hamam','komur'],HN={tramvay:'Tramvay deposu',sinema:'Sinema kabini',hamam:'Eski hamam',komur:'Kömür iskelesi'};
const HL={tramvay:'tramvay deposunda',sinema:'sinema kabininde',hamam:'eski hamamda',komur:'kömür iskelesinde'},HP={tramvay:'tramvay deposu',sinema:'sinema kabini',hamam:'eski hamam',komur:'kömür iskelesi'};
const ROOMS=[{n:'Dizgi odası',l:'dizgi odasında'},{n:'Baskı salonu',l:'baskı salonunda'},{n:'Kâğıt deposu',l:'kâğıt deposunda'},{n:'Yazı işleri',l:'yazı işlerinde'}];

const PL=[['film','Sinema kabini'],['izgara','Yangın saati'],['fark','Yazı işleri'],['dizgi','Dizgi kasası']];
const T=U.talk(VS,VN,VA,['Dizgiyi bitirip eve gittim.','Kulüpte briç oynuyordum.','Arka avludaydım, nöbet tutuyordum.','Kendi gazetemin baskısındaydım.'],
 [{id:'dizgi',q:'Son gece ne dizdin?',a:'Selma Hanım\'ın haberini. Başlık "Fenerci Kim?" idi. Kalıbı makineye bağlayıp çıktım.'},{id:'sigorta',q:'Matbaa sigortalı mıydı?',a:'Elbette. Ama sigorta parası matbaayı geri getirmez.',card:'sigorta'},
  {id:'zil',q:'Yangını nasıl fark ettin?',a:'Duman kokusu geldi, zili çaldım. Köşede Leyla Hanım\'ı gördüm; koşarak uzaklaşıyordu.',card:'kosan'},{id:'rakip',q:'Gece Postası\'nın rakibi değil misin?',a:'Rakibiyim. Ama ben gazeteleri yakarak değil, daha iyisini yazarak yenerim.'}],k=>HP[k],'matbaanın arka kapısında tartışıyordu');

const burnt=`<path d="M120 800 V360 L300 260 L480 360 V800Z" fill="#140a08"/><path d="M120 360 L170 330 L200 380 L250 300 L300 330 L350 280 L400 340 L450 310 L480 360" fill="none" stroke="#3a1a0a" stroke-width="10"/>${rng(0,3).map(i=>`<rect x="${170+i*100}" y="430" width="60" height="80" fill="#ff7a2a" opacity="${.18+i*.08}"/>`).join('')}${rng(0,5).map(i=>`<circle cx="${200+i*50}" cy="${240-i*30}" r="${40+i*12}" fill="#2a1a14" opacity=".55"/>`).join('')}`;
const ZONES=[
 {t:'Matbaa sokağı',art:()=>burnt+`<text x="300" y="400" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="24" fill="#5a3020">GECE POSTASI</text><rect x="0" y="720" width="600" height="80" fill="#0a0604"/>`},
 {t:'Sinema ve kahvehane',art:()=>`<path d="M30 800 V380 H270 V800Z" fill="#120a08"/><rect x="60" y="400" width="180" height="40" fill="#ffcf8a" opacity=".5"/><text x="150" y="428" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="20" fill="#3a1a0a">SİNEMA</text><rect x="200" y="470" width="40" height="30" fill="#ffe0a0" opacity=".7"/><path d="M330 800 V460 H570 V800Z" fill="#100806"/>${rng(0,3).map(i=>`<rect x="${360+i*70}" y="520" width="40" height="50" fill="#ffb07a" opacity=".35"/>`).join('')}<rect x="0" y="720" width="600" height="80" fill="#0a0604"/>`},
 {t:'Yanık depo',art:()=>`<rect width="600" height="800" fill="#0a0604"/>${rng(0,7).map(i=>`<path d="M${40+i*80} 800 V${520+(i%3)*50} L${80+i*80} ${490+(i%3)*50} L${120+i*80} ${520+(i%3)*50} V800" fill="#1a0e0a" stroke="#3a1a0a"/>`).join('')}<circle cx="300" cy="460" r="8" fill="${EMB}" opacity=".7"/>`}];

const scenes={
 map:{dark:.5,sky:['#100604','#22100a','#3a1a10'],sound:()=>({drone:[73.4,98],ev:[['creak',3,7],['drip',4,8],['bell',16,26]]}),
  hid:()=>[U.iz(),{id:'yagu7',x:560,y:760,kind:'oil',art:K.oil(560,760)}],ui:()=>'',
  panel:U.mapPanel('Matbaa sokağı',PL,T,'Gece Postası, <b>"Fenerci Kim?"</b> başlıklı haberi sabah basacaktı. Gece yarısı matbaa yandı. Muhabir Selma son anda kurtuldu; haberin <b>fotoğraf negatifleri</b> kayıp. Karşıdaki sinemanın makinisti o gece kabinden sokağı film çekiyormuş.',HL)},
 raf:{},son:{noDark:1,sky:['#0c0604','#2a120a','#5a2a14'],sound:()=>({drone:[98,123.5,146.8],ev:[['bell',3,5]]}),
  art:()=>sky+burnt+U.person(130,800,.95,OX,head[P().c])+rng(0,4).filter(i=>i!==P().c).map((i,j)=>U.person(300+j*90,800,.8,'#6a5a5a',head[i])).join(''),ui:()=>'',
  panel:()=>{const o=P();return `<h2>Negatif kurtuldu</h2><p>Negatifler ıslak bir bez içinde, sağlam. <b>${VN[o.c]}</b> dumanlı sokağa bakıyor: "${CONF[o.c]}."</p><p>Selma negatifleri ışığa tutuyor. Biri yarı yanmış ama bir yüz değil, bir el seçiliyor: Fenerci'nin eli. Parmağında üstüne <b>fener oyulmuş bir mühür yüzüğü</b> var.</p><div class="row"><button class="btn pri" data-k="end">Dosyayı kapat</button></div>`}}};

const CARDS_={...U.cards(V,VS,VA,k=>HP[k],'matbaanın arka kapısında tartışıyordu'),
 iz:{t:'Kapıdaki iz',x:o=>`Matbaanın arka kapısında, kırmızı ışıkta: ${TRACE[o.c]}.`,src:'Harita (kırmızı cam)',sup:{q1:o=>V[o.c]}},
 film:{t:'Film kaydı',x:o=>`Kayıtta gaz bidonuyla matbaaya giren kişi ${Z.ATTD(ATT[o.c])}. Dört kuşkulu içinde böyle görünen tek kişi ${VS[o.c]}.`,src:'Sinema kabini',sup:{q1:o=>V[o.c]}},
 izgara:{t:'Yangın saati',x:o=>`Saat 23.00'te kâğıt deposunda olan kişi: ${VS[o.c]}. Yangın orada başladı.`,src:'Yangın saati',sup:{q1:o=>V[o.c]}},
 fark:{t:'Kayıp kutu',x:'Yangından önceki fotoğrafta masada duran negatif kutusu, yangından sonra yok. Yangın onu gizlemek için çıkarılmış.',src:'Yazı işleri',sup:{q2:'negatif'}},
 dizgi:{t:'Kasadaki satır',x:o=>`Dizgi kasasının dibinde biri bir satır dizmiş: "Negatifler ${HL[o.hide]}."`,src:'Dizgi kasası',sup:{q3:o=>o.hide}},
 mektup:{t:'Kapının altındaki not',x:'"Haber basılmayacak. Negatifleri al, kalanını yak. — F."',src:'Defter',sup:{q2:'negatif'}},
 murekkep:{t:'Görünmez satır',x:o=>`Notun altında mavi ışıkta: "Negatifleri ${HL[o.hide]} bırak."`,src:'Defter (mavi cam)',sup:{q3:o=>o.hide}},
 sigorta:{t:'Sigorta',x:'Nail Bey: "Matbaa sigortalıydı elbette."',src:'Gazete sahibi Nail Bey',sup:{q2:'sigorta'}},
 kosan:{t:'Koşan kadın',x:'Sabri: "Köşede Leyla Hanım\'ı gördüm; koşarak uzaklaşıyordu."',src:'Gece bekçisi Sabri',sup:{q1:'leyla'}}};
const QUESTIONS=[
 {id:'q1',q:'Matbaayı kim yaktı?',need:3,opts:()=>V.map((k,i)=>[k,VN[i]]),answer:o=>V[o.c],ok:'Doğru. Film, saat ve iz aynı kişiyi gösteriyor.',wrong:()=>'Filmde bidonla giren kimdi, 23.00\'te depoda kim vardı, kapıda kimin izi var?'},
 {id:'q2',q:'Neden?',need:2,opts:()=>[['negatif','Haberin negatiflerini yok etmek'],['sigorta','Sigorta parası almak'],['rekabet','Rakip gazeteyi batırmak'],['kaza','Soba devrildi, kazaydı']],answer:()=>'negatif',ok:'Doğru. Yangın, kayıp negatifleri gizlemek içindi.',
  wrong:a=>({sigorta:'Sigortayı anlatan kim ve neden?',rekabet:'Koşan kadını gören, onun yüzünü görmüş mü?',kaza:'Bidonla giren biri vardı.'})[a]},
 {id:'q3',q:'Negatifler nerede?',need:2,opts:()=>HIDES.map(k=>[k,HN[k]]),answer:o=>o.hide,ok:'Yer belli. Atlasın son sayfasındaki kapıya dokun.',wrong:()=>'Gece ışığı mı, yoksa kasadaki satır ve görünmez yazı mı?'}];

const st=c=>({sky:['#140a08','#20120c','#2e1a10'],dark:.3,...c});
const ST_=[
 Z.film(st({key:'film',title:'Sinema kabini',intro:'Sinemanın makinisti yeni kamerasını denemek için kabinin penceresinden sokağı çekmiş. Makara yangından az öncesini gösteriyor.',
  doors:[{n:'Matbaa'},{n:'Kahvehane'},{n:'Eczane'}],door:0,item:'bidon',n:5,nq:3,free:2,att:o=>ATT[o.c],frag:'p1',card:'film',
  msg:o=>`Bidonla matbaaya giren kişi ${Z.ATTD(ATT[o.c])}. Makaranın kutusunda bir kâğıt parçası var.`,done:o=>`Kayıtta gaz bidonuyla matbaaya giren kişi <b>${Z.ATTD(ATT[o.c])}</b>. Kuşkular içinde böyle görünen tek kişi ${VS[o.c]}.`,
  hid:()=>[{id:'makara',x:565,y:775,kind:'secret',art:`<g transform="translate(565,775)"><circle r="12" fill="#3a3a40" stroke="${GOLD}"/><circle r="3" fill="${GOLD}"/>${[0,1,2,3].map(i=>`<circle cx="${Math.cos(i*1.57)*7}" cy="${Math.sin(i*1.57)*7}" r="2.5" fill="#000"/>`).join('')}</g>`}]})),
 Z.izgara(st({key:'izgara',title:'Yangın saati',intro:'Saat 23.00\'te dört kuşkulunun her biri matbaanın başka bir bölümündeydi. Tanık sözlerinden kim nerede, bul. Yangın <b>kâğıt deposunda</b> başladı.',
  rooms:()=>ROOMS,names:()=>VS,gen_:()=>VG,target:()=>2,culprit:o=>o.c,minQ:4,frag:'p2',card:'izgara',
  msg:o=>`23.00'te kâğıt deposunda ${VS[o.c]} vardı. Deponun kapısında bir kâğıt parçası buldun.`,done:o=>`Saat 23.00'te kâğıt deposunda olan: <b>${VS[o.c]}</b>. Yangın orada başladı.`,
  hid:()=>[{id:'kurshar',x:35,y:775,kind:'secret',art:`<g transform="translate(35,775)"><rect x="-7" y="-10" width="14" height="20" fill="#8a8a92"/><text y="5" text-anchor="middle" font-size="12" fill="#2a2a30">A</text></g>`}]})),
 Z.fark(st({key:'fark',title:'Yazı işleri',intro:'Selma yangından önceki akşam masasının fotoğrafını çekmiş. Bu sabah aynı açıdan bir fotoğraf daha çektin.',keyOb:'kutu',keyKind:'yok',nd:5,before:'Dün akşam',after:'Bu sabah, yangından sonra',frag:'p3',card:'fark',
  msg:()=>'Negatif kutusu yangından önce alınmış! Çekmecede bir kâğıt parçası var.',done:()=>'Masada duran <b>negatif kutusu</b> yangından önce alınmış. Yangın, kaybolan kutuyu gizlemek için çıkarılmış.',
  hid:()=>[{id:'gozluk',x:565,y:775,kind:'secret',lens:'mavi',art:`<g transform="translate(565,775)"><circle cx="-7" r="6" fill="none" stroke="#7ab0ff" stroke-width="2"/><circle cx="7" r="6" fill="none" stroke="#7ab0ff" stroke-width="2"/><path d="M-1 0 H1" stroke="#7ab0ff" stroke-width="2"/></g>`}]})),
 Z.dizgi(st({key:'dizgi',title:'Dizgi kasası',intro:'Mürettiplerin kurşun harf kasası yangından kurtulmuş. Kasada yarım kalmış kelimeler var.',n:5,card:'dizgi',
  msg:o=>`Kasanın dibinde dizilmiş bir satır: "Negatifler ${HL[o.hide]}."`,done:o=>`Kasanın dibinde biri bir satır dizmiş: <b>"Negatifler ${HL[o.hide]}."</b>`,
  hid:()=>[{id:'kahve',x:35,y:775,kind:'secret',art:`<g transform="translate(35,775)"><path d="M-9 -6 H9 V6 Q0 12 -9 6Z" fill="#f0e8d8"/><path d="M9 -2 Q15 0 9 4" stroke="#f0e8d8" fill="none" stroke-width="2"/></g>`}]}))];

const F=Z.nono({n:8});
const def={ground:'#0c0604',rows:6,...U.base,PL,HN,zones:ZONES,gate:'yangin',mark:'harf',crea:'alev',oilRate:.25,
 id:'usta7',title:'Usta 7 · Yanan Matbaa',scenes,requires:'usta6',
 thumb:`<rect width="80" height="80" fill="#22100a"/><path d="M16 80 V36 L40 24 L64 36 V80Z" fill="#100604"/><path d="M30 46 Q36 30 40 40 Q44 26 50 46Z" fill="${EMB}"/><rect x="0" y="66" width="80" height="14" fill="#0a0604"/>`,
 blurb:'Lonca Arşivi, yedinci dosya. "Fenerci Kim?" başlıklı haberin basılacağı gece gazete matbaası yandı. Karşıdaki sinemanın makinisti o gece sokağı film çekiyordu.',
 region:'Matbaa sokağı, yangın gecesi',color:EMB,dark:.5,
 badges:[{id:'makinist',n:'Makinist',d:'Yanan Matbaa\'da filmi yalnız bedava haklarla izleyip soruları bil.',g:'eye',t:s=>s.st.film.n<=2}],
 opening:[{art:`<rect width="300" height="170" fill="#22100a"/><path d="M80 170 V80 L150 50 L220 80 V170Z" fill="#100604"/><path d="M120 100 Q135 60 150 90 Q165 50 180 100Z" fill="${EMB}"/>`,t:'Gece Postası, sabah <b>"Fenerci Kim?"</b> başlıklı bir haber basacaktı. Gece yarısı matbaa alevler içinde kaldı.'},
  {art:`<rect width="300" height="170" fill="#1a1410"/><rect x="60" y="30" width="180" height="110" fill="#3a3024" stroke="#120c08" stroke-width="6"/>${rng(0,6).map(i=>`<rect x="54" y="${36+i*18}" width="4" height="8" fill="#2a2018"/><rect x="242" y="${36+i*18}" width="4" height="8" fill="#2a2018"/>`).join('')}<circle cx="150" cy="85" r="22" fill="#e8d8b0"/><path d="M144 72 L162 85 L144 98Z" fill="#120c08"/>`,t:'Muhabir Selma son anda kurtuldu ama haberin <b>negatifleri</b> kayıp. Şansın var: karşıdaki sinemanın makinisti o gece kabinden sokağı <b>film çekiyormuş</b>. Kayıt kısa; dikkatli izle.'},
  {art:`<rect width="300" height="170" fill="#140a08"/>${rng(0,4).map(i=>U.person(60+i*60,168,.55,'#e8dcc0',head[i])).join('')}`,t:'O gece matbaanın etrafında dört kişi vardı. Biri Fenerci için çalışıyor. Bu kez patikalar daha uzun, tuzaklar daha sık.'}],
 puzzles:['film','izgara','fark','dizgi','q1','q2','q3','final'],letterTitle:'Kapının altındaki not',
 cards:CARDS_,questions:QUESTIONS,
 secrets:{makara:{name:'Film makarası',msg:'Masanın kenarında boş bir makara.'},kurshar:{name:'Kurşun harf',msg:'Deponun kapısında erimemiş bir A harfi.'},gozluk:{name:'Selma\'nın gözlüğü',msg:'Mavi ışıkta masanın altında bir gözlük.'},kahve:{name:'Soğumuş kahve',msg:'Mürettibin unuttuğu kahve: +1 ateş böceği.',reward:s=>s.ff+=1}},
 ranks:[[1400,'Lonca Ustası'],[950,'Usta Fenerci'],[-1e9,'Arşiv Kalfası']],
 choices:{q:o=>`Negatifler elinde. Selma haberi yeniden yazmaya hazır; <b>${VN[o.c]}</b> ise Fenerci'nin öcünden korkuyor.`,
  opts:[{k:'bas',n:'Haberi bas',d:'Selma ile başka bir matbaada, sabaha karşı.',h:'Sabah baskısı',t:()=>'Sabaha karşı küçük bir matbaada makineler döndü. Gazete şehre "Fenerci Kim?" başlığıyla çıktı. Öğleden sonra kapının altında yeni bir zarf vardı: "Merak ettiğin yüzü yakında göreceksin."'},
   {k:'delil',n:'Negatifleri arşive kilitle',d:'Haber beklesin; negatifler mahkemede delil olsun.',h:'Kilitli kasa',t:()=>'Negatifleri arşivin en alt kasasına kilitledin. Selma kızgın: "Gerçek kasada beklerse çürür." Ama kasa kapanırken yarı yanık negatifteki yüzüğe bir kez daha baktın.'},
   {k:'selma',n:'Selma\'yı koru',d:'Selma şehirden uzaklaşsın; haberi sonra yazarsınız.',h:'Gece treni',t:()=>'Selma\'yı gece trenine bindirdin. Pencereden el salladı: "Dosyayı sana bırakıyorum." Tren kalkarken peronda fener taşıyan bir adam gördün; sis onu yuttu.'}]},
 endText:'Yanan Matbaa dosyası kapandı: yangın kayıp negatifleri gizlemek içindi ve Fenerci\'nin yüzüğü ilk kez göründü.',
 teaser:'Bir sonraki dosya: "Son Akşam Yemeği." Lonca\'nın hamisi Behice Hanım, vasiyetini imzalayacağı akşam zehirlendi.',
 generate(R){const o={};o.c=R.int(4);o.hide=R.pick(HIDES);o.yan=R.pick(HIDES.filter(h=>h!==o.hide));o.izp=R.pick(U.IZP);return U.ltr(R,o)},
 freshState:()=>({asked:{}}),
 letter:()=>['"Haber basılmayacak."','"Negatifleri al, kalanını yak."','"— F."'],
 ink:o=>`Negatifleri ${HL[o.hide]} bırak.`,
 evidence:(o,s)=>`<h3>Film kaydı</h3><p>${s.done.film?`Bidonla giren: ${Z.ATTD(ATT[o.c])}.`:'<span class="muted">Henüz izlenmedi.</span>'}</p><h3>Kuşkular</h3><p>${VS.map((n,i)=>`${n}: ${Z.ATTD(ATT[i])}`).join('<br/>')}</p>`,
 hints:{pano:'Kim için: film kaydı, yangın saati, kapıdaki iz ve tanığın duyduğu tartışma. Kuşkuların görünüşü defterde yazılı. Neden için fotoğraf farkı ve not. Nerede için dizgi kasası ve görünmez satır. Sigorta ve koşan kadın yanıltabilir.'},
 actions:{hideout:()=>{if(!U.qs())return;E.go('raf');setTimeout(()=>E.toast(`${HN[P().hide]}… Islak bir bez içinde negatifler!`),700)},talk:b=>K.talk(+b,T),ask:b=>K.ask(b,T)}};
scenes.raf={dark:.3,sky:['#0c0604','#1a0c08','#26140c'],sound:()=>({drone:[65.4,98],ev:[['drip',2,4]]}),art:()=>sky,ui:F.ui,
 panel:()=>`<h2>${HN[P().hide]}</h2><p>Negatiflerin biri yarı yanmış. Kurtarmak için resmi yeniden kur: kenardaki sayılar o satırda ya da sütunda <b>art arda dolu kare gruplarını</b> sırayla gösterir. Kareye dokun: dolu → ✗ → boş.</p><div class="row">${E.hintBtn('final')}</div>`};
Object.assign(def.actions,F.acts);def.hints.final=F.hint;
{const g=def.generate;def.generate=R=>{const o=g(R);F.gen(R,o);return o};const f=def.freshState;def.freshState=o=>({...f(o),...F.fresh(o)})}
EK.add(U.make(Z.wire(def,ST_)));
})();
