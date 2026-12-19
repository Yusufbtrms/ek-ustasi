// Usta 6 · Fenerci. İlk suç dosyası: "Fenerci" imzalı şantaj mektupları ve arşivden çalınan kuruluş beratı.
// Mektuplar, oyuncunun önceki Usta dosyalarında verdiği kararları biliyor. Suçlu Fenerci'nin piyonu; Fenerci'nin kendisi hâlâ karanlıkta.
// İstasyonlar: el yazısı, çapraz sorgu, şifre çarkı, olay sırası; final: fener panosu.
(()=>{
const E=EK,SFX=E.SFX,K=E.kit,rng=K.rng,U=EK.usta,Z=EK.suc;
const S=()=>E.S,P=()=>E.P;
const {INK,PARCH,GOLD,OX}=U,RED='#b03a4a';
const sky=Z.SKY,back=U.back;
const V=['tekin','kerem','zerrin','riza'],VN=['Arşivci Tekin','Dalgıç Kerem','Ressam Zerrin','Postacı Rıza'],VS=['Tekin','Kerem','Zerrin','Rıza'],VA=["Tekin'i","Kerem'i","Zerrin'i","Rıza'yı"];
const head=['<path d="M-24 -110 H24 L20 -114 H-20Z M-14 -114 V-128 H14 V-114" fill="#1c2430"/>','<ellipse cx="2" cy="-114" rx="18" ry="8" fill="#1c2430"/>','<circle cx="0" cy="-118" r="9" fill="#1c2430"/>','<path d="M-16 -110 Q0 -128 16 -110 L26 -106 H-16Z" fill="#1c2430"/>'];
const TRACE=['arşiv tozu bulaşmış bir eldiven izi','tuzlu suyla ıslanmış bir çizme izi','yağlı boya lekeli bir parmak izi','pul zamkı bulaşmış bir ayak izi'];
const CONF=['Fenerci arşivdeki eski bir hatamı biliyordu; beratı götürmezsem beni ele verecekti','Borcum vardı; Fenerci ödedi, karşılığında beratı istedi','Fenerci resimlerimden birinin sahte olduğunu biliyordu','Mektupları yıllardır benim çantamla dağıttırıyordu; hayır diyemedim'];
const HIDES=['cati','iskele','sarnic','kayik'],HN={cati:'Çatı arası',iskele:'Eski iskele',sarnic:'Sarnıç',kayik:'Kayıkhane'};
const HL={cati:'çatı arasında',iskele:'eski iskelede',sarnic:'sarnıçta',kayik:'kayıkhanede'},HP={cati:'çatı arası',iskele:'eski iskele',sarnic:'sarnıç',kayik:'kayıkhane'};
// Önceki dosyalardaki kararların tehdit cümleleri
const TH={usta1:{bildir:'"Meclise ihbar ettiğin adam seni affetmedi."',sakla:'"Sahte nüshayı vitrinde bıraktın. Bunu herkes duyacak."',ziya:'"Ziya\'yı arıyorsun. Ben de."'},
 usta2:{ilan:'"Kasabaya gerçeği söyledin; şimdi sıra senin sırrında."',torun:'"Torun konuştu, sen sustun."',sus:'"Çanı susturdun. Neden?"'},
 usta3:{posta:'"Mektubu postaladın ama önce okudun."',oku:'"Meydanda okuduğun vasiyetin bir satırını atladın."',birlikte:'"Saklayanla aynı yola çıktın. Suç ortağı sayılırsın."'},
 usta4:{lonca:'"Haritayı loncaya verdin. Lonca artık benim."',muze:'"Haritayı herkese gösterdin; taşın yerini bana sor."',tas:'"Taşın yerini sakladın. Ben biliyorum."'},
 usta5:{meclis:'"Beratı meclise götürdün; meclisin yarısı benim."',kapi:'"Beratı kapıya astın; aslı artık bende."',ziya:'"Beratı Ziya\'ya verdin. Yaşlı adam onu koruyamaz."'}};
const threats=()=>{const L=Object.keys(TH).map(id=>TH[id][Z.cho(id)]).filter(Boolean);return L.length?L.slice(-2).join(' '):'"Kapattığın her dosyanın bir sırrı var. Hepsi bende."'};

const PL=[['yazi','Şantaj mektubu'],['sorgu','Kapıcı Hüsnü'],['sifre','Şifreli not'],['sira','Olay gecesi']];
const T=U.talk(VS,VN,VA,['Arşivde geç saate kadar katalog yaptım, sonra eve gittim.','Limandaydım, dalış takımımı topluyordum.','Atölyemde resim yapıyordum.','Postaneden çıkıp doğru eve gittim.'],
 [{id:'anahtar',q:'Arşivin anahtarı kimde?',a:'Bende ve başkanda. Ama dün akşam anahtarımı masada unuttum; Kerem odadaydı.',card:'anahtar'},{id:'dalis',q:'Dün gece ne yaptın?',a:'Batık bir kayığa daldım. Sudan çıkınca arşivin penceresinde bir fener gördüm.'},
  {id:'resim',q:'Sana da mektup geldi mi?',a:'Geldi. Resimlerimden birinin sahte olduğunu yazıyordu. Yalan! Ama aynı zarftan Rıza\'nın çantasında da gördüm.',card:'zarf'},{id:'posta',q:'Mektupları sen mi dağıttın?',a:'Ben postacıyım, ne verirlerse dağıtırım. Ama bu mektuplarda pul yoktu; kapıların altına elle atılmış.'}],k=>HP[k],'arşivin kapısında fısıldaşıyordu');

const mansion=`<path d="M60 800 V430 L300 300 L540 430 V800Z" fill="#0c0a12"/>${rng(0,3).map(r=>rng(0,4).map(c=>`<rect x="${110+c*110}" y="${470+r*90}" width="44" height="60" fill="${(r+c)%3?'#1a1424':'#ffcf8a'}" opacity="${(r+c)%3?1:.55}"/>`).join('')).join('')}<rect x="270" y="700" width="60" height="100" fill="#000"/>`;
const ZONES=[
 {t:'Lonca konağı',art:()=>mansion+`<circle cx="470" cy="190" r="34" fill="#e8e0d0" opacity=".8"/><path d="M0 760 H600 V800 H0Z" fill="#06050a"/>`},
 {t:'Liman sokakları',art:()=>`${rng(0,6).map(i=>`<path d="M${i*110-20} 800 V${480+(i%3)*40} L${i*110+40} ${440+(i%3)*40} L${i*110+100} ${480+(i%3)*40} V800Z" fill="#0a0810"/><rect x="${i*110+26}" y="${540+(i%3)*30}" width="22" height="28" fill="#ffb07a" opacity="${i%2?.5:.15}"/>`).join('')}${[120,480].map(x=>`<path d="M${x} 800 V560" stroke="#1a1620" stroke-width="8"/><circle cx="${x}" cy="552" r="14" fill="#ffd8a0" opacity=".8"/><circle cx="${x}" cy="552" r="50" fill="#ffd8a0" opacity=".12"/>`).join('')}<path d="M0 720 Q300 700 600 720 V800 H0Z" fill="#14101c" opacity=".9"/>`},
 {t:'Arşiv mahzeni',art:()=>`<rect width="600" height="800" fill="#060508"/>${rng(0,5).map(i=>{const s=1-i*.16,w=540*s,h=600*s;return `<path d="M${300-w/2} 800 V${800-h+w/3} Q300 ${800-h-w/5} ${300+w/2} ${800-h+w/3} V800" fill="none" stroke="#2a1a24" stroke-width="${16*s}"/>`}).join('')}<circle cx="300" cy="470" r="9" fill="${RED}" opacity=".7"/>`}];

const scenes={
 map:{dark:.5,sky:['#06060e','#0e0c1c','#1c1428'],sound:()=>({drone:[73.4,110],ev:[['creak',4,8],['bell',14,22],['drip',3,6]]}),
  hid:()=>[U.iz(),{id:'yagu6',x:560,y:760,kind:'oil',art:K.oil(560,760)}],
  ui:()=>'',panel:U.mapPanel('Lonca konağı',PL,T,'Arşiv artık senin. Dün gece dört lonca üyesinin kapısının altına <b>"Fenerci"</b> imzalı mektuplar atıldı; hemen ardından arşivin kilidi açıldı ve <b>kuruluş beratı</b> çalındı. Fenerci kimseye görünmüyor: işi biri onun yerine yaptı.',HL)},
 raf:{}, son:{noDark:1,sky:['#08060e','#1a1024','#3a1a2a'],sound:()=>({drone:[98,123.5,146.8],ev:[['bell',3,5]]}),
  art:()=>sky+mansion+U.person(130,800,.95,OX,head[P().c])+rng(0,4).filter(i=>i!==P().c).map((i,j)=>U.person(300+j*90,800,.8,'#6a5a6a',head[i])).join(''),ui:()=>'',
  panel:()=>{const o=P();return `<h2>Piyon konuştu</h2><p>Berat sandıktan çıktı. <b>${VN[o.c]}</b> yere bakıyor: "${CONF[o.c]}."</p><p>"Fenerci'yi hiç görmedim. Talimatlar hep aynı biçimde gelirdi: kapının altından, mumla mühürlenmiş. Bir kez sesini duydum; yaşlı, yorgun bir sesti. Ve elinde hep <b>eski bir gemi feneri</b> vardı."</p><div class="row"><button class="btn pri" data-k="end">Dosyayı kapat</button></div>`}}};

const CARDS_={...U.cards(V,VS,VA,k=>HP[k],'arşivin kapısında fısıldaşıyordu'),
 iz:{t:'Kapıdaki iz',x:o=>`Arşiv kapısının eşiğinde, kırmızı ışıkta: ${TRACE[o.c]}.`,src:'Harita (kırmızı cam)',sup:{q1:o=>V[o.c]}},
 yazi:{t:'Yazım alışkanlığı',x:o=>`Mektuptaki yazım hataları ${VS[o.c]} adlı kuşkulunun yazısındakiyle aynı.`,src:'Şantaj mektubu',sup:{q1:o=>V[o.c]}},
 sorgu:{t:'Kapıcı karısının ifadesi',x:o=>`Nezihe: "Gece yarısı arşive giden ${VS[o.c]} idi."`,src:'Kapıcı Hüsnü',sup:{q1:o=>V[o.c]}},
 sira:{t:'Olayların sırası',x:'Her adım bir öncekinin işaretiyle başlamış: biri bu geceyi uzaktan yönetiyor. Fenerci emir vermiş, başkası yapmış.',src:'Olay gecesi',sup:{q2:'emir'}},
 sifre:{t:'Çözülen not',x:o=>`Şifreli not: berat ${HL[o.hide]} saklı.`,src:'Şifreli not',sup:{q3:o=>o.hide}},
 mektup:{t:'Fenerci\'nin notu',x:'"Beratı gece yarısına kadar getir. Getirmezsen sırrını herkes öğrenir. — F."',src:'Defter',sup:{q2:'emir'}},
 murekkep:{t:'Görünmez satır',x:o=>`Notun altında mavi ışıkta: "Berat ${HL[o.hide]} beni bekleyecek."`,src:'Defter (mavi cam)',sup:{q3:o=>o.hide}},
 anahtar:{t:'Unutulan anahtar',x:'Tekin: "Anahtarımı masada unuttum; Kerem odadaydı."',src:'Arşivci Tekin',sup:{q1:'kerem'}},
 zarf:{t:'Çantadaki zarf',x:'Zerrin: "Aynı zarftan Rıza\'nın çantasında da gördüm."',src:'Ressam Zerrin',sup:{q1:'riza'}}};
const QUESTIONS=[
 {id:'q1',q:'Beratı arşivden kim çaldı?',need:3,opts:()=>V.map((k,i)=>[k,VN[i]]),answer:o=>V[o.c],ok:'Doğru. Kanıtlar aynı kişide buluşuyor.',wrong:()=>'Mektubu kim yazdı, eşikte kimin izi var, kapıcının karısı kimi gördü?'},
 {id:'q2',q:'Neden?',need:2,opts:()=>[['emir','Fenerci\'nin emriyle, beratı ona götürmek için'],['para','Beratı bir koleksiyoncuya satmak için'],['intikam','Lonca başkanından öç almak için'],['merak','Beratı kendisi okumak için']],answer:()=>'emir',ok:'Doğru. Hırsız yalnızca bir piyon.',
  wrong:a=>({para:'Satılacak bir şey olsaydı, neden mektuplar "F." imzalı?',intikam:'Mektuplar başkana değil, dört üyeye gitti.',merak:'Berat zaten herkesin önünde okundu.'})[a]},
 {id:'q3',q:'Berat şimdi nerede?',need:2,opts:()=>HIDES.map(k=>[k,HN[k]]),answer:o=>o.hide,ok:'Yer belli. Atlasın son sayfasındaki kapıya dokun.',wrong:()=>'Gece görülen ışık mı, yoksa çözülen not ve görünmez satır mı?'}];

const st=(c)=>({sky:['#0c0a14','#16121e','#221a2a'],dark:.3,...c});
const ST_=[
 Z.yazi(st({key:'yazi',title:'Şantaj mektubu',intro:'Lonca üyelerinden birine gelen son mektup. Kâğıt sıradan, ama yazanın kalemi alışkanlığını saklayamıyor.',names:VS,paper:'Fenerci mektubu',sign:'F.',frag:'p1',card:'yazi',
  msg:o=>`Yazım alışkanlığı aynı: mektubu ${VS[o.c]} yazmış. Zarfın içinden bir kâğıt parçası düştü.`,done:o=>`Mektuptaki yazım hataları <b>${VS[o.c]}</b> adlı kuşkulunun yazısında da var.`,
  hid:()=>[{id:'hokka',x:565,y:775,kind:'secret',art:`<g transform="translate(565,775)"><path d="M-10 8 Q-12 -6 0 -8 Q12 -6 10 8Z" fill="#1a1a2a" stroke="${GOLD}"/><path d="M4 -8 L14 -22" stroke="${PARCH}" stroke-width="2"/></g>`}]})),
 Z.sorgu(st({key:'sorgu',title:'Kapıcı Hüsnü',rounds:2,intro:'Konağın kapıcısı o gece hiçbir şey görmediğini söylüyor. Karısı da öyle.',who:(o,r)=>['Kapıcı Hüsnü','Kapıcının karısı Nezihe'][Math.min(r,1)],frag:'p2',card:'sorgu',
  reveal:()=>'Hüsnü yalanını kabul etti: "O gece kapıyı ben açık bıraktım; biri bana para verdi." Şimdi sıra karısında.',
  msg:o=>`Nezihe sonunda konuştu: "Gece yarısı arşive giden ${VS[o.c]} idi."`,done:o=>`Kapıcı para alıp kapıyı açık bırakmış. Karısı Nezihe, gece yarısı arşive gideni görmüş: <b>${VS[o.c]}</b>.`,
  hid:()=>[{id:'kedi',x:35,y:775,kind:'secret',art:`<g transform="translate(35,775)"><path d="M-12 10 Q-14 -6 0 -6 Q14 -6 12 10Z M-10 -6 L-8 -14 L-3 -6 M10 -6 L8 -14 L3 -6" fill="#0a0a0a"/><circle cx="-4" cy="0" r="2" fill="#e8f040"/><circle cx="4" cy="0" r="2" fill="#e8f040"/></g>`}]})),
 Z.sifre(st({key:'sifre',title:'Şifreli not',paper:'ARŞİV KAPISINDAKİ NOT',intro:'Arşivin kapısına iğnelenmiş bir not; harfleri kaydırılmış.',frag:'p3',card:'sifre',
  msg:o=>`BERAT ${HL[o.hide].toLocaleUpperCase('tr')} SAKLI FENERCİ GECE YARISI ALACAK`,q:'Not, beratın nerede saklandığını söylüyor. Nerede?',opts:()=>HIDES.map(k=>[k,HN[k]]),ans:o=>o.hide,
  msg2:0,done:o=>`Not çözüldü: "Berat ${HL[o.hide]} saklı. Fenerci gece yarısı alacak."`,
  hid:()=>[{id:'damga',x:565,y:775,kind:'secret',lens:'mavi',art:`<g transform="translate(565,775)"><circle r="12" fill="none" stroke="#7ab0ff" stroke-width="3"/><text y="5" text-anchor="middle" font-size="13" fill="#7ab0ff">F</text></g>`}]})),
 Z.sira(st({key:'sira',title:'Olay gecesi',minQ:6,intro:'Kapıcı defteri, bekçi raporu ve komşuların sözleri dün geceyi parça parça anlatıyor. Olayları sıraya koy.',card:'sira',
  events:()=>['Mektuplar kapıların altına atıldı','Konağın ışıkları söndü','Arşivin kilidi açıldı','Sokakta bir fayton durdu','Bekçi düdüğü çaldı','Kulede bir fener yandı'],
  msg:()=>'Sıra kurulunca anlaşılıyor: her adım bir öncekinin işaretiyle başlamış. Biri bu geceyi uzaktan yönetiyor.',done:()=>'Her adım bir öncekinin işaretiyle başlamış: biri bu geceyi uzaktan yönetmiş. <b>Fenerci emir vermiş, başkası yapmış.</b>',
  hid:()=>[{id:'cepsaati',x:35,y:775,kind:'secret',art:`<g transform="translate(35,775)"><circle r="11" fill="${GOLD}"/><circle r="8" fill="#f0e8d0"/><path d="M0 0 V-6 M0 0 H4" stroke="${INK}" stroke-width="1.5"/></g>`}]}))];

const F=Z.fener({presses:10});
const def={ground:'#08060c',rows:6,...U.base,PL,HN,zones:ZONES,gate:'mektup',mark:'muhur',crea:'golge',oilRate:.24,
 id:'usta6',title:'Usta 6 · Fenerci',scenes,requires:'usta5',
 thumb:`<rect width="80" height="80" fill="#0e0c1c"/><path d="M10 80 V44 L40 30 L70 44 V80Z" fill="#06050a"/><rect x="34" y="52" width="12" height="16" fill="#ffcf8a" opacity=".6"/><circle cx="58" cy="20" r="12" fill="${RED}"/><text x="58" y="25" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="14" fill="#ffd0c0">F</text>`,
 blurb:'Lonca Arşivi, altıncı dosya ve ilk suç dosyası. "Fenerci" imzalı şantaj mektupları dört lonca üyesinin kapısına bırakıldı; aynı gece kuruluş beratı arşivden çalındı.',
 region:'Liman şehri, gece yarısı',color:RED,dark:.5,
 badges:[{id:'panocu',n:'Pano Ustası',d:'Fenerci dosyasında fener panosunu en fazla 4 fazladan dokunuşla yak.',g:'sun',t:s=>s.st.fm<=P().fl.min+4}],
 opening:[{art:`<rect width="300" height="170" fill="#0e0c1c"/><path d="M40 170 V90 L150 50 L260 90 V170Z" fill="#06050a"/><rect x="138" y="120" width="24" height="50" fill="#000"/><rect x="90" y="104" width="18" height="22" fill="#ffcf8a" opacity=".6"/>`,t:'Lonca Arşivi artık senin. Ama ilk gecen sakin geçmedi: dört lonca üyesinin kapısının altına <b>mumla mühürlü</b> mektuplar atıldı. Hepsinin altında aynı imza: <b>"F."</b>'},
  {art:`<rect width="300" height="170" fill="#140c14"/><rect x="90" y="30" width="120" height="110" fill="${PARCH}" transform="rotate(-6 150 85)"/><circle cx="150" cy="120" r="16" fill="${RED}"/><text x="150" y="126" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="16" fill="#ffd0c0">F</text>`,get t(){return `Sabah senin kapının altında da bir zarf vardı: ${threats()} Kapattığın dosyaların sırlarını bilen biri var.`}},
  {art:`<rect width="300" height="170" fill="#0c0a14"/>${rng(0,4).map(i=>U.person(60+i*60,168,.55,'#e8dcc0',head[i])).join('')}`,t:'Aynı gece arşivin kilidi açıldı ve <b>kuruluş beratı</b> çalındı. Fenerci kimseye görünmüyor; işi dört kişiden biri yaptı. <b>Suç dosyası</b>: kanıtları birbirine bağla, yalanları yakala.'}],
 puzzles:['yazi','sorgu','sifre','sira','q1','q2','q3','final'],letterTitle:'Fenerci\'nin notu',
 cards:CARDS_,questions:QUESTIONS,
 secrets:{hokka:{name:'Mürekkep hokkası',msg:'Masanın kenarında kurumuş bir hokka.'},kedi:{name:'Kapıcının kedisi',msg:'Kapının dibinde seni izleyen kara bir kedi.'},damga:{name:'Gizli damga',msg:'Mavi ışıkta notun köşesinde küçük bir F damgası.'},cepsaati:{name:'Cep saati',msg:'Bekçinin düşürdüğü cep saati: +1 ateş böceği.',reward:s=>s.ff+=1}},
 ranks:[[1400,'Lonca Ustası'],[950,'Usta Fenerci'],[-1e9,'Arşiv Kalfası']],
 choices:{q:o=>`Piyon yakalandı ama Fenerci hâlâ karanlıkta. <b>${VN[o.c]}</b> senin kararını bekliyor.`,
  opts:[{k:'teslim',n:'Meclise teslim et',d:'Piyon, loncanın önünde hesap versin.',h:'Meclisin önünde',t:o=>`${VN[o.c]} meclisin önüne çıkarıldı. Salonda kimse konuşmadı; yalnız arka sıradaki bir sandalye boş kaldı. O gece kapının altına yeni bir zarf atıldı: "Bir piyon gitti. Bende çok piyon var. — F."`},
   {k:'ajan',n:'Fenerci\'ye karşı kullan',d:'Piyon talimat almaya devam etsin; her talimatı sana getirsin.',h:'Çift taraflı',t:o=>`${VN[o.c]} başını salladı: "Bir sonraki talimat gelince sana getiririm." İki gün sonra kapının altında bir zarf vardı. İçinde yalnız iki kelime: "Matbaayı izle."`},
   {k:'birak',n:'Serbest bırak',d:'Gitsin; ama izini sür, seni Fenerci\'ye götürsün.',h:'Gece yürüyüşü',t:o=>`${VN[o.c]} sisin içinde kayboldu. Peşinden gittin; liman boyunca yürüdü, bir matbaanın önünde durdu, sonra geri döndü. Matbaanın camında eski bir gemi fenerinin yansımasını gördün.`}]},
 endText:'İlk suç dosyası kapandı: berat geri geldi, ama Fenerci\'nin kendisi hâlâ karanlıkta.',
 teaser:'Bir sonraki dosya: "Yanan Matbaa." Fenerci hakkında yazılan haberin basılacağı gece matbaa yandı.',
 generate(R){const o={};o.c=R.int(4);o.hide=R.pick(HIDES);o.yan=R.pick(HIDES.filter(h=>h!==o.hide));o.izp=R.pick(U.IZP);return U.ltr(R,o)},
 freshState:()=>({asked:{}}),
 letter:()=>['"Beratı gece yarısına kadar getir."','"Getirmezsen sırrını herkes öğrenir."','"— F."'],
 ink:o=>`Berat ${HL[o.hide]} beni bekleyecek.`,
 evidence:(o,s)=>`<h3>Şifreli not</h3><p>${s.done.sifre?`Berat ${HL[o.hide]} saklı.`:'<span class="muted">Henüz çözülmedi.</span>'}</p>`,
 hints:{pano:'Kim için: eşikteki iz (kırmızı cam), mektubun yazım alışkanlığı, kapıcı karısının ifadesi ve tanığın duyduğu fısıltı. Neden için olay sırası ve Fenerci\'nin notu. Nerede için çözülen şifre ve görünmez satır. Unutulan anahtar ve çantadaki zarf yanıltabilir.'},
 actions:{hideout:()=>{if(!U.qs())return;E.go('raf');setTimeout(()=>E.toast(`${HN[P().hide]}… Berat bir sandıkta!`),700)},talk:b=>K.talk(+b,T),ask:b=>K.ask(b,T)}};
scenes.raf={dark:.32,sky:['#0a0810','#140e18','#1e1422'],sound:()=>({drone:[65.4,98],ev:[['drip',2,4]]}),art:()=>sky+`<rect x="70" y="150" width="460" height="460" rx="20" fill="#1a1218" stroke="${RED}" stroke-width="3"/>`,ui:F.ui,
 panel:()=>`<h2>${HN[P().hide]}</h2><p>Berat demir bir sandıkta. Kilidi 25 lambalı bir <b>fener panosu</b>: bir lambaya dokununca kendisi ve dört komşusu değişir (yanan söner, sönen yanar). Hepsini yak.</p><p class="muted">Dokunuş: ${S().st.fm}</p><div class="row">${E.hintBtn('final')}</div>`};
Object.assign(def.actions,F.acts);def.hints.final=F.hint;
{const g=def.generate;def.generate=R=>{const o=g(R);F.gen(R,o);return o};const f=def.freshState;def.freshState=o=>({...f(o),...F.fresh(o)})}
EK.add(U.make(Z.wire(def,ST_)));
})();
