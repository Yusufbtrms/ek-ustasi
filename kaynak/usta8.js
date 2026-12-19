// Usta 8 · Son Akşam Yemeği. Zehirleme: Lonca'nın hamisi Behice Hanım, vasiyetini imzalayacağı akşam zehirlendi (kurtuldu).
// Yenilikler: dokuz kadeh ve iki tartı (terazi), üç tanıklı çapraz sorgu, beş kişilik masa düzeni, döndürülmüş parmak izleri.
// Final: su kilitli sandık (boru döndürme).
(()=>{
const E=EK,K=E.kit,rng=K.rng,U=EK.usta,Z=EK.suc;
const P=()=>E.P;
const {INK,PARCH,GOLD,OX}=U,EM='#3a9a6a';
const sky=Z.SKY;
const V=['rasim','ferda','halit','nuri'],VN=['Aşçı Rasim','Yeğen Ferda','Doktor Halit','Kâhya Nuri'],VS=['Rasim','Ferda','Halit','Nuri'],VA=["Rasim'i","Ferda'yı","Halit'i","Nuri'yi"],VG=["Rasim'in","Ferda'nın","Halit'in","Nuri'nin"];
const TRACE=['un ve tarçın lekesi','menekşe kokulu bir eldiven izi','iyot kokan bir mendil parçası','gümüş cilası lekesi'];
const CONF=['Fenerci lokantamın borcunu ödedi; karşılığında tek bir kadeh istedi','Teyzem beni mirastan silecekti; Fenerci vasiyet yok olursa her şeyin bana kalacağını söyledi','Fenerci, yıllar önce bir hastamı kaybettiğimi biliyordu; dosyayı açmakla tehdit etti','Kırk yıl bu konağa hizmet ettim; Fenerci bana küçük bir ev ve rahat bir yaşlılık vaat etti'];
const HIDES=['limonluk','kiler','mahzen','kuyu'],HN={limonluk:'Limonluk',kiler:'Kiler',mahzen:'Şarap mahzeni',kuyu:'Bahçe kuyusu'};
const HL={limonluk:'limonlukta',kiler:'kilerde',mahzen:'şarap mahzeninde',kuyu:'bahçe kuyusunda'},HP={limonluk:'limonluk',kiler:'kiler',mahzen:'şarap mahzeni',kuyu:'bahçe kuyusu'};
const HA={limonluk:'limonluğa',kiler:'kilere',mahzen:'şarap mahzenine',kuyu:'bahçe kuyusuna'};
const SEATS=[{n:'Pencere başı',l:'pencere başında'},{n:'Şömine önü',l:'şömine önünde'},{n:'Masanın ortası',l:'masanın ortasında'},{n:'Büfe yanı',l:'büfenin yanında'},{n:'Servis kapısı',l:'servis kapısının yanında'}];

const PL=[['tarti','Dokuz kadeh'],['sorgu','Hizmetliler'],['izgara','Kadeh anı'],['parmak','Parmak izleri']];
const T=U.talk(VS,VN,VA,['Mutfaktaydım, ayva tatlısını hazırlıyordum.','Kadeh kaldırılırken teyzemin yanındaydım.','Bahçede pipo içiyordum.','Mahzene yeni şişe almaya inmiştim.'],
 [{id:'menu',q:'Akşam ne pişirdin?',a:'Kuzu tandır, ayva tatlısı. Şarabı ben koymadım; servis Nuri Efendi\'nin işi.'},
  {id:'nisan',q:'Teyzenle aranız nasıldı?',a:'Kötü. Nişanlımı beğenmedi, bunu herkes bilir. Ama kıskançlıkla kimse zehirlenmez.',card:'kiskanc'},
  {id:'borc',q:'Behice Hanım\'a borcun var mı?',a:'Var. Muayenehanemi onun parasıyla açtım. Ama o ölürse borç silinmez; senet kâhyada.',card:'borc'},
  {id:'kadeh',q:'Kadehleri kim dağıttı?',a:'Ben dağıttım. Ama tepside kadehler karışmıştı; zehir belki başkası içindi.',card:'yanlis'}],k=>HP[k],'kilerin kapısında fısıldaşıyordu');

const konak=`<path d="M60 800 V380 L300 250 L540 380 V800Z" fill="#06120e"/><path d="M40 390 L300 240 L560 390" fill="none" stroke="#1c3a2e" stroke-width="10"/>${rng(0,4).map(i=>`<rect x="${110+i*105}" y="440" width="60" height="90" rx="30" fill="#ffe0a0" opacity="${i===1?.75:.22}"/>`).join('')}<rect x="270" y="640" width="60" height="160" fill="#020806"/>`;
const ZONES=[
 {t:'Konak bahçesi',art:()=>konak+`${rng(0,5).map(i=>`<path d="M${30+i*130} 800 Q${60+i*130} 640 ${40+i*130} 560 Q${80+i*130} 620 ${90+i*130} 800Z" fill="#0a2018"/>`).join('')}<rect x="0" y="740" width="600" height="60" fill="#030806"/>`},
 {t:'Limonluk',art:()=>`<path d="M80 800 V460 Q300 300 520 460 V800Z" fill="#0a1c16" stroke="#2a5a46" stroke-width="4"/>${rng(0,6).map(i=>`<path d="M${120+i*70} 800 V${470-Math.abs(2.5-i)*-20}" stroke="#2a5a46" stroke-width="3"/>`).join('')}${rng(0,7).map(i=>`<circle cx="${130+i*55}" cy="${600+(i%3)*40}" r="9" fill="#e8c84a" opacity=".6"/>`).join('')}`},
 {t:'Mahzen merdiveni',art:()=>`<rect width="600" height="800" fill="#030806"/>${rng(0,8).map(i=>`<rect x="${120+i*20}" y="${420+i*46}" width="${360-i*40}" height="12" fill="#12261e"/>`).join('')}<circle cx="300" cy="380" r="10" fill="#ffd27a" opacity=".7"/>`}];

const scenes={
 map:{dark:.52,sky:['#04100c','#0a1c16','#143026'],sound:()=>({drone:[65.4,98],ev:[['tick',2,3],['owl',10,18],['drip',5,9]]}),
  hid:()=>[U.iz(),{id:'yagu8',x:560,y:760,kind:'oil',art:K.oil(560,760)}],ui:()=>'',
  panel:U.mapPanel('Konak bahçesi',PL,T,'Lonca\'nın hamisi <b>Behice Hanım</b>, konağını Lonca\'ya bırakan vasiyetini bu akşam imzalayacaktı. Kadeh kaldırıldı, Behice Hanım yere yığıldı. Kurtuldu ama konuşamıyor. <b>Vasiyet de masadan kayboldu.</b> Bu dosyada ipuçları birbirini yalanlıyor: kanıtı söze tercih et.',HL)},
 raf:{},son:{noDark:1,sky:['#04100c','#0e2a20','#2a5a44'],sound:()=>({drone:[98,123.5,146.8],ev:[['bell',3,5]]}),
  art:()=>sky+konak+U.person(130,800,.95,OX)+rng(0,4).filter(i=>i!==P().c).map((i,j)=>U.person(300+j*90,800,.8,'#5a6a62')).join(''),ui:()=>'',
  panel:()=>{const o=P();return `<h2>Vasiyet bulundu</h2><p>Sandığın kilidi su dolunca tık diye açıldı. Vasiyet sağlam. <b>${VN[o.c]}</b> başını eğiyor: "${CONF[o.c]}."</p><p>Behice Hanım yatağından doğruldu; sesi zayıf: "Bu zehri ben tanırım. Kırk yıl önce Lonca'nın eski laboratuvarında yapılırdı. O masada beş kişiydik. <b>Fenerci o beş kişiden biri.</b>"</p><div class="row"><button class="btn pri" data-k="end">Dosyayı kapat</button></div>`}}};

const CARDS_={...U.cards(V,VS,VA,k=>HP[k],'kilerin kapısında fısıldaşıyordu'),
 iz:{t:'Kapı kolundaki iz',x:o=>`Servis kapısının kolunda, kırmızı ışıkta: ${TRACE[o.c]}.`,src:'Harita (kırmızı cam)',sup:{q1:o=>V[o.c]}},
 izgara:{t:'Kadeh anı',x:o=>`Kadehler kaldırılırken servis kapısının yanında duran: ${VS[o.c]}. Şarap tepsisine yalnız oradan görünmeden uzanılabilirdi.`,src:'Kadeh anı',sup:{q1:o=>V[o.c]}},
 parmak:{t:'Kadehteki iz',x:o=>`Zehirli kadehin ayağındaki iz ${VG[o.c]}. Şişedeki ve kapı kolundaki izler başkalarının.`,src:'Parmak izleri',sup:{q1:o=>V[o.c]}},
 tarti:{t:'Ağır kadeh',x:'Zehirli kadehin dibinde kırmızı mühür mumu kırıntısı var: vasiyet zarfını mühürleyen mumun aynısı. Zehri koyan, az önce vasiyete dokunmuştu.',src:'Dokuz kadeh',sup:{q2:'vasiyet'}},
 sorgu:{t:'Şoförün sözü',x:o=>`İhsan: "Yemekten sonra biri elinde bir zarfla ${HA[o.hide]} gitti."`,src:'Hizmetliler',sup:{q3:o=>o.hide}},
 mektup:{t:'Yırtık mektup',x:'"Vasiyet imzalanmayacak. Konak Lonca\'ya geçerse arşiv bize kapanır. — F."',src:'Defter',sup:{q2:'vasiyet'}},
 murekkep:{t:'Görünmez satır',x:o=>`Mektubun altında mavi ışıkta: "Asıl vasiyeti ${HL[o.hide]} sakla."`,src:'Defter (mavi cam)',sup:{q3:o=>o.hide}},
 kiskanc:{t:'Nişan meselesi',x:'Ferda: "Teyzem nişanlımı beğenmedi."',src:'Yeğen Ferda',sup:{q2:'kiskanclik'}},
 borc:{t:'Senet',x:'Halit: "Muayenehanemi onun parasıyla açtım."',src:'Doktor Halit',sup:{q2:'borc'}},
 yanlis:{t:'Karışan kadehler',x:'Nuri: "Kadehler tepside karışmıştı; zehir belki başkası içindi."',src:'Kâhya Nuri',sup:{q2:'yanlis'}}};
const QUESTIONS=[
 {id:'q1',q:'Behice Hanım\'ı kim zehirledi?',need:4,opts:()=>V.map((k,i)=>[k,VN[i]]),answer:o=>V[o.c],ok:'Doğru. Kapı kolu, kadeh, masa düzeni ve tanık aynı kişiyi gösteriyor.',wrong:()=>'Dört kanıt gerek: kadeh anında servis kapısında kim vardı, kadehteki iz kimin, kapı kolunda ne var, tanık ne duydu?'},
 {id:'q2',q:'Neden?',need:2,opts:()=>[['vasiyet','Vasiyetin imzalanmasını engellemek'],['kiskanclik','Kıskançlık: nişan meselesi'],['borc','Borcu silmek'],['yanlis','Zehir başkası içindi; kadehler karıştı']],answer:()=>'vasiyet',ok:'Doğru. Hedef Behice Hanım değil, imzaydı.',
  wrong:a=>({kiskanclik:'Kırgınlık bir kanıt değil. Kadehin dibinde ne vardı?',borc:'Halit\'in borcu ölümle silinmiyordu; kendisi söyledi.',yanlis:'Ağır kadehin dibindeki mum kırıntısı rastlantı mı?'})[a]},
 {id:'q3',q:'Asıl vasiyet nerede?',need:2,opts:()=>HIDES.map(k=>[k,HN[k]]),answer:o=>o.hide,ok:'Yer belli. Atlasın son sayfasındaki kapıya dokun.',wrong:()=>'Gece ışığı mı, yoksa şoförün sözü ve görünmez satır mı?'}];

const st=c=>({sky:['#04100c','#0a1c16','#12281e'],dark:.32,...c});
const ST_=[
 Z.tarti(st({key:'tarti',title:'Dokuz kadeh',n:9,w:2,intro:'Behice Hanım yere yığılınca kadehler tepsiye geri toplandı ve karıştı. Hangisinin zehirli olduğunu bilmeden panzehir verilemez.',frag:'p1',card:'tarti',
  msg:()=>'Zehirli kadeh bulundu! Dibinde kırmızı mühür mumu kırıntısı ve katlanmış bir kâğıt parçası var.',done:()=>'Zehirli kadehin dibinde <b>kırmızı mühür mumu</b> kırıntısı var: vasiyet zarfını mühürleyen mumun aynısı. Panzehir zamanında verildi.',
  hid:()=>[{id:'pecete',x:565,y:775,kind:'secret',art:`<g transform="translate(565,775)"><path d="M-12 -10 H12 L8 10 H-8Z" fill="#f0e8d8" stroke="${GOLD}"/><text y="4" text-anchor="middle" font-size="10" fill="${OX}">B</text></g>`}]})),
 Z.sorgu(st({key:'sorgu',title:'Hizmetliler',rounds:3,intro:'Konağın üç hizmetlisi aynı şeyi söylüyor: "Hiçbir şey görmedik." Biri ötekini koruyor.',who:(o,r)=>['Hizmetçi Gülsüm','Bahçıvan Kâmil','Şoför İhsan'][Math.min(r,2)],card:'sorgu',
  reveal:(o,r)=>['Gülsüm yalanını kabul etti: "Tepsiyi ben taşımadım; servis kapısında biri elimden aldı." Sıra bahçıvanda.','Kâmil itiraf etti: "O saatte uyuyordum demiştim; değildim. Ama gördüğümü şoför daha iyi anlatır."'][r]||'İtiraz kabul edildi!',
  msg:o=>`Şoför İhsan sonunda konuştu: "Yemekten sonra biri elinde bir zarfla ${HA[o.hide]} gitti. Yüzünü görmedim."`,done:o=>`Gülsüm tepsiyi servis kapısında birine bırakmış; Kâmil uyumuyormuş. Şoför İhsan, yemekten sonra elinde zarfla <b>${HA[o.hide]}</b> giden birini görmüş.`,
  hid:()=>[{id:'cicek',x:35,y:775,kind:'secret',art:`<g transform="translate(35,775)">${[0,1,2,3,4].map(i=>`<circle cx="${Math.cos(i*1.26)*7}" cy="${Math.sin(i*1.26)*7}" r="5" fill="#c870c8"/>`).join('')}<circle r="3" fill="${GOLD}"/></g>`}]})),
 Z.izgara(st({key:'izgara',title:'Kadeh anı',intro:'Behice Hanım kadehini kaldırdığında beş kişi yemek salonunun beş ayrı yerindeydi. Tanık sözlerinden kim nerede, bul. Şarap tepsisi <b>servis kapısının</b> yanındaydı.',
  rooms:()=>SEATS,names:()=>[...VS,'Behice Hanım'],gen_:()=>[...VG,"Behice Hanım'ın"],target:()=>4,culprit:o=>o.c,minQ:5,frag:'p2',card:'izgara',
  msg:o=>`Kadeh anında servis kapısında ${VS[o.c]} vardı. Büfenin altında bir kâğıt parçası buldun.`,done:o=>`Kadehler kaldırılırken servis kapısının yanında duran: <b>${VS[o.c]}</b>. Şarap tepsisine yalnız oradan görünmeden uzanılabilirdi.`,
  hid:()=>[{id:'recete',x:565,y:775,kind:'secret',lens:'mavi',art:`<g transform="translate(565,775)"><rect x="-10" y="-13" width="20" height="26" fill="none" stroke="#7ab0ff" stroke-width="2"/><text y="5" text-anchor="middle" font-size="12" fill="#7ab0ff">Rx</text></g>`}]})),
 Z.parmak(st({key:'parmak',title:'Parmak izleri',intro:'Kadehin ayağında, şarap şişesinde ve servis kapısının kolunda birer iz var. Kayıtlı izlerle karşılaştır.',objs:['Zehirli kadeh','Şarap şişesi','Servis kapısının kolu'],names:()=>VS,owners:o=>[o.c,...o.pw],frag:'p3',card:'parmak',
  msg:o=>`Zehirli kadehteki iz ${VG[o.c]}. Kapı kolunun altında bir kâğıt parçası var.`,done:o=>`Zehirli kadehin ayağındaki iz <b>${VG[o.c]}</b>. Şişedeki iz ${VG[o.pw[0]]}, kapı kolundaki ${VG[o.pw[1]]}.`,
  hid:()=>[{id:'yuzuk8',x:35,y:775,kind:'secret',art:`<g transform="translate(35,775)"><circle r="9" fill="none" stroke="${GOLD}" stroke-width="4"/><circle cy="-9" r="4" fill="#3ac88a"/></g>`}]}))];

const F=Z.boru({n:6});
const def={ground:'#040a08',rows:7,...U.base,PL,HN,zones:ZONES,gate:'refleks',mark:'kadeh',crea:'yilan',oilRate:.26,
 id:'usta8',title:'Usta 8 · Son Akşam Yemeği',scenes,requires:'usta7',
 thumb:`<rect width="80" height="80" fill="#0a1c16"/><path d="M10 80 V40 L40 22 L70 40 V80Z" fill="#04100c"/><path d="M30 44 H50 Q50 58 40 60 Q30 58 30 44Z" fill="#8a1a2a" stroke="#d8d0c0"/><path d="M40 60 V70 M33 70 H47" stroke="#d8d0c0" stroke-width="2"/>`,
 blurb:'Lonca Arşivi, sekizinci dosya. Lonca\'nın hamisi Behice Hanım, vasiyetini imzalayacağı akşam yemeğinde zehirlendi. Kurtuldu ama vasiyet kayıp.',
 region:'Behice Hanım\'ın konağı, akşam yemeği',color:EM,dark:.52,
 badges:[{id:'terazi',n:'Terazi Ustası',d:'Son Akşam Yemeği\'nde zehirli kadehi baştan başlamadan, ilk seçimde bul.',g:'eye',t:s=>!s.st.tarti.rs}],
 opening:[{art:`<rect width="300" height="170" fill="#0a1c16"/><rect x="30" y="100" width="240" height="14" fill="#2a4a3a"/>${rng(0,5).map(i=>`<path d="M${60+i*45} 80 H${76+i*45} Q${76+i*45} 96 ${68+i*45} 98 Q${60+i*45} 96 ${60+i*45} 80Z" fill="#8a1a2a" stroke="#d8d0c0"/>`).join('')}<circle cx="150" cy="40" r="14" fill="#ffd27a" opacity=".7"/>`,t:'Lonca\'nın hamisi <b>Behice Hanım</b>, konağını Lonca Arşivi\'ne bırakan vasiyetini bu akşam imzalayacaktı. Masada beş kişi vardı.'},
  {art:`<rect width="300" height="170" fill="#06120e"/><path d="M120 150 H180" stroke="#2a4a3a" stroke-width="6"/><path d="M140 150 L150 120 L162 150" fill="#8a1a2a"/><path d="M200 150 Q210 140 230 150" fill="none" stroke="#8a1a2a" stroke-width="4"/>`,t:'Kadeh kaldırıldı. Behice Hanım yere yığıldı. Doktor zamanında yetişti ama ilk soru şu: <b>hangi kadeh?</b> Panzehir ona göre verilecek.'},
  {art:`<rect width="300" height="170" fill="#04100c"/>${rng(0,4).map(i=>U.person(60+i*60,168,.55,'#cfe8d8')).join('')}`,t:'Kargaşada vasiyet masadan kayboldu. Dört kuşkulu, üç suskun hizmetli. Bu kez kanıtlar birbirini yalanlıyor; <b>tek bir ipucuna güvenme.</b>'}],
 puzzles:['tarti','sorgu','izgara','parmak','q1','q2','q3','final'],letterTitle:'Yırtık mektup',
 cards:CARDS_,questions:QUESTIONS,
 secrets:{pecete:{name:'İşlemeli peçete',msg:'Behice Hanım\'ın baş harfi işlenmiş bir peçete.'},cicek:{name:'Menekşe demeti',msg:'Masadan düşmüş bir demet menekşe.'},recete:{name:'Eski reçete',msg:'Mavi ışıkta büfenin altında kırk yıllık bir reçete.'},yuzuk8:{name:'Zümrüt yüzük',msg:'Behice Hanım\'ın kayıp yüzüğü: +1 ateş böceği.',reward:s=>s.ff+=1}},
 ranks:[[1500,'Lonca Ustası'],[1000,'Usta Fenerci'],[-1e9,'Arşiv Kalfası']],
 choices:{q:o=>`Vasiyet elinde. Behice Hanım iyileşiyor; <b>${VN[o.c]}</b> kapıda bekliyor.`,
  opts:[{k:'imza',n:'Vasiyeti hemen imzalat',d:'Konak Lonca\'ya geçsin; Fenerci\'nin hedefi boşa çıksın.',h:'İmza',t:()=>'Behice Hanım titreyen eliyle imzaladı. Konak artık Lonca\'nın. O gece bahçe kapısının ötesinde bir fener yandı ve söndü: biri izliyordu.'},
   {k:'kasa',n:'Vasiyeti Lonca kasasına koy',d:'İmza beklesin; önce Fenerci yakalansın.',h:'Mühürlü kasa',t:()=>'Vasiyeti kasaya koydun. Behice Hanım gülümsedi: "Sabırlısın. Kırk yıl önce biri de öyleydi. Sonra sabrı kine döndü."'},
   {k:'af',n:'Kararı Behice Hanım\'a bırak',d:'Affetmek ya da cezalandırmak, zehri içenin hakkı.',h:'Zehri içenin hakkı',t:()=>`Behice Hanım ${VA[P().c]} yanına çağırdı, uzun uzun konuştu. Sonunda: "Git. Ama Fenerci'ye söyle: kırk yıl önceki sözümü unutmadım."`}]},
 endText:'Son Akşam Yemeği dosyası kapandı: zehir vasiyeti durdurmak içindi. Fenerci, Lonca\'nın kırk yıl önceki beş kişisinden biri.',
 teaser:'Bir sonraki dosya: "Gece Treni." Lonca\'nın kuryesi Melih, Fenerci\'nin adını taşıyan bir zarfla gece treninde kayboldu.',
 generate(R){const o={};o.c=R.int(4);o.hide=R.pick(HIDES);o.yan=R.pick(HIDES.filter(h=>h!==o.hide));o.izp=R.pick(U.IZP);o.pw=[R.int(4),R.int(4)];return U.ltr(R,o)},
 freshState:()=>({asked:{}}),
 letter:()=>['"Vasiyet imzalanmayacak."','"Konak Lonca\'ya geçerse arşiv bize kapanır."','"— F."'],
 ink:o=>`Asıl vasiyeti ${HL[o.hide]} sakla.`,
 evidence:(o,s)=>`<h3>Masa</h3><p>Soldan sağa: ${SEATS.map(x=>x.n).join(' · ')}. Şarap tepsisi servis kapısının yanında.</p><h3>Zehirli kadeh</h3><p>${s.done.tarti?'Bulundu: dibinde kırmızı mühür mumu.':'<span class="muted">Henüz bulunmadı.</span>'}</p><h3>Hizmetliler</h3><p>Hizmetçi Gülsüm, Bahçıvan Kâmil, Şoför İhsan.</p>`,
 hints:{pano:'Kim için dört kanıt gerek: kapı kolundaki iz, kadeh anındaki masa düzeni, kadehteki parmak izi ve tanığın duyduğu fısıltı. Neden için ağır kadeh ve yırtık mektup. Nerede için şoförün sözü ve görünmez satır. Kuşkuların kendi anlattıkları (kıskançlık, borç, karışan kadehler) yanıltabilir.'},
 actions:{hideout:()=>{if(!U.qs())return;E.go('raf');setTimeout(()=>E.toast(`${HN[P().hide]}… Kilitli bir sandık; kilidin yanında su haznesi.`),700)},talk:b=>K.talk(+b,T),ask:b=>K.ask(b,T)}};
scenes.raf={dark:.3,sky:['#04100c','#081812','#0e2018'],sound:()=>({drone:[65.4,98],ev:[['drip',2,4]]}),art:()=>sky,ui:F.ui,
 panel:()=>`<h2>${HN[P().hide]}</h2><p>Vasiyet, Lonca'nın eski usulüyle <b>su kilitli</b> bir sandıkta. Kilit, hazneden gelen su <b>bütün borulardan</b> geçince açılır; hiçbir boru boşa açık kalmamalı. Boruya dokun: çeyrek tur döner.</p><div class="row">${E.hintBtn('final')}</div>`};
Object.assign(def.actions,F.acts);def.hints.final=F.hint;
{const g=def.generate;def.generate=R=>{const o=g(R);F.gen(R,o);return o};const f=def.freshState;def.freshState=o=>({...f(o),...F.fresh(o)})}
EK.add(U.make(Z.wire(def,ST_)));
})();
