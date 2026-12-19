// Usta 9 · Gece Treni. Kayıp kurye: Lonca'nın kuryesi Melih, mühürlü bir defterle gece treninde kayboldu.
// Yenilikler: artan kaydırmalı şifre, sekiz olaylı sıra, beş vagonlu mantık ızgarası, harfli sudoku finali.
(()=>{
const E=EK,K=E.kit,rng=K.rng,U=EK.usta,Z=EK.suc;
const P=()=>E.P;
const {INK,PARCH,GOLD,OX}=U,ST8='#6a8ab0';
const sky=Z.SKY;
const V=['sevket','ruhi','nesrin','cemal'],VN=['Kondüktör Şevket','Kumarbaz Ruhi','Hemşire Nesrin','Yazar Cemal'],VS=['Şevket','Ruhi','Nesrin','Cemal'],VA=["Şevket'i","Ruhi'yi","Nesrin'i","Cemal'i"],VG=["Şevket'in","Ruhi'nin","Nesrin'in","Cemal'in"];
const TRACE=['kondüktör zımbasından düşmüş yıldız biçimli bir kâğıt kırpıntısı','yere düşmüş bir maça ası','eter kokan bir parça pamuk','dolma kalemden damlamış yeşil mürekkep'];
const CONF=['Fenerci, kayıp bir posta çuvalı yüzünden işimden atılmamı engelledi; borcumu böyle ödedim','Kumar borcum boğazımı aşmıştı; Fenerci hepsini sildi, karşılığında bir çanta istedi','Fenerci kardeşimin hastane masraflarını ödedi; tek istediği Melih Bey\'in bir saat uyumasıydı','Fenerci bana yılın romanını vaat etti: "Gerçek bir kayboluş yaşa, sonra yaz," dedi'];
const HIDES=['makas','tunel','degirmen','han'],HN={makas:'Makas kulübesi',tunel:'Eski tünel',degirmen:'Su değirmeni',han:'Kervan hanı'};
const HL={makas:'makas kulübesinde',tunel:'eski tünelde',degirmen:'su değirmeninde',han:'kervan hanında'},HP={makas:'makas kulübesi',tunel:'eski tünel',degirmen:'su değirmeni',han:'kervan hanı'};
const CARS=[{n:'Yemekli vagon',l:'yemekli vagonda'},{n:'Yataklı vagon',l:'yataklı vagonda'},{n:'Posta vagonu',l:'posta vagonunda'},{n:'Bagaj vagonu',l:'bagaj vagonunda'},{n:'Son vagonun balkonu',l:'son vagonun balkonunda'}];

const PL=[['izgara','Saat 02.00'],['sifre','Telgraf'],['parmak','Parmak izleri'],['sira','Yolcu defteri']];
const T=U.talk(VS,VN,VA,['Gece boyunca biletleri kontrol ettim.','Kâğıt oynuyordum; masadakilere sor.','Bir yolcunun ateşi çıktı, onunla ilgilendim.','Romanımı yazıyordum. Gece yazarın işidir.'],
 [{id:'bilet',q:'Melih\'in biletini kontrol ettin mi?',a:'Ettim. Yataklı vagon, yedi numara. Gece ikide kompartımanında yoktu; aramadım, yolcu dediğin dolaşır.'},
  {id:'kumar',q:'Melih\'le kumar oynadın mı?',a:'Oynadım, kaybettim. Ona borçluyum, evet. Ama borçlu alacaklısını trenden atmaz; parayı kimden alacak?',card:'kumar'},
  {id:'ilac',q:'Melih Bey sana bir şey sordu mu?',a:'Baş ağrısı için ilaç istedi; bir uyku tozu verdim. Hafif bir şeydi, yemin ederim.',card:'ilac'},
  {id:'para',q:'Melih\'in çantasında ne vardı?',a:'Herkes biliyor: Lonca\'nın parası. Kuryeler para taşır.',card:'para'}],k=>HP[k],'balkon kapısında tartışıyordu');

const tren=`<rect x="0" y="560" width="600" height="14" fill="#1a1e26"/>${rng(0,3).map(i=>`<g transform="translate(${20+i*196},420)"><rect width="180" height="130" rx="10" fill="#0a0e16" stroke="#2a3446" stroke-width="3"/>${rng(0,3).map(j=>`<rect x="${16+j*54}" y="24" width="40" height="36" rx="4" fill="#ffe0a0" opacity="${(i+j)%3?.25:.7}"/>`).join('')}<circle cx="40" cy="138" r="14" fill="#05070c" stroke="#2a3446" stroke-width="3"/><circle cx="140" cy="138" r="14" fill="#05070c" stroke="#2a3446" stroke-width="3"/></g>`).join('')}`;
const ZONES=[
 {t:'Gece treni',art:()=>`${rng(0,30).map(i=>`<circle cx="${(i*97)%600}" cy="${(i*61)%360}" r="${1+i%2}" fill="#cfe0ff" opacity=".5"/>`).join('')}`+tren+`<rect x="0" y="574" width="600" height="226" fill="#04060a"/>`},
 {t:'Makas ve sinyaller',art:()=>`<rect x="0" y="600" width="600" height="200" fill="#04060a"/><path d="M0 640 L600 600 M0 700 L600 640" stroke="#2a3446" stroke-width="6"/>${rng(0,3).map(i=>`<g transform="translate(${100+i*180},360)"><rect x="-4" y="0" width="8" height="260" fill="#1a1e26"/><rect x="-18" y="-10" width="36" height="70" rx="8" fill="#0a0e16"/><circle cy="12" r="9" fill="${i===1?'#ff5a4a':'#2a3446'}"/><circle cy="38" r="9" fill="${i===1?'#2a3446':'#4ae88a'}" opacity=".8"/></g>`).join('')}`},
 {t:'Eski tünel',art:()=>`<rect width="600" height="800" fill="#030408"/><path d="M80 800 V420 Q300 180 520 420 V800Z" fill="#0c1018" stroke="#2a3446" stroke-width="8"/><path d="M180 800 V480 Q300 330 420 480 V800Z" fill="#000"/><circle cx="300" cy="560" r="6" fill="#ffd27a" opacity=".8"/>`}];

const scenes={
 map:{dark:.54,sky:['#04060a','#0a1018','#141c28'],sound:()=>({drone:[55,82.4],ev:[['clack',1.2,1.6],['wheel',4,7],['howl',14,24]]}),
  hid:()=>[U.iz(),{id:'yagu9',x:560,y:760,kind:'oil',art:K.oil(560,760)}],ui:()=>'',
  panel:U.mapPanel('Gece treni',PL,T,'Lonca\'nın kuryesi <b>Melih</b>, mühürlü bir zarfla gece trenine bindi. Sabah tren istasyona girdiğinde kompartımanı boştu; <b>çantası balkonda, zarf yok.</b> Tren gece bir yerde, sinyalde bir dakika durmuş. Bu dosyada "kim" sorusu için <b>dört kanıt</b> gerekecek.',HL)},
 raf:{},son:{noDark:1,sky:['#04060a','#101a2a','#2a3a56'],sound:()=>({drone:[98,123.5,146.8],ev:[['bell',3,5]]}),
  art:()=>sky+tren+U.person(130,800,.95,OX)+rng(0,4).filter(i=>i!==P().c).map((i,j)=>U.person(300+j*90,800,.8,'#5a6272')).join(''),ui:()=>'',
  panel:()=>{const o=P();return `<h2>Melih kurtuldu</h2><p>Kilit açıldı. Melih bağlı ama sağ; zarf koynunda, mührü bozulmamış. <b>${VN[o.c]}</b> başını kaldırmadan konuşuyor: "${CONF[o.c]}."</p><p>Melih zarfı sana uzatıyor: "Bu, Lonca'nın kırk yıl önceki <b>kuruluş defteri</b>. İçinde beş ad var. Fenerci beşinci adı istiyordu. O sayfa kazınmış; kazıntının kenarında yalnız <b>küçük bir fener çizimi</b> kalmış."</p><div class="row"><button class="btn pri" data-k="end">Dosyayı kapat</button></div>`}}};

const CARDS_={...U.cards(V,VS,VA,k=>HP[k],'balkon kapısında tartışıyordu'),
 iz:{t:'Balkon eşiğindeki iz',x:o=>`Son vagonun balkon eşiğinde, kırmızı ışıkta: ${TRACE[o.c]}.`,src:'Harita (kırmızı cam)',sup:{q1:o=>V[o.c]}},
 izgara:{t:'Saat 02.00',x:o=>`Saat 02.00'de bagaj vagonunda olan kişi: ${VS[o.c]}. Melih'in çığlığı oradan duyuldu.`,src:'Saat 02.00',sup:{q1:o=>V[o.c]}},
 parmak:{t:'Korkuluktaki iz',x:o=>`Balkon korkuluğundaki iz ${VG[o.c]}. Çantadaki ve kapıdaki izler başkalarının.`,src:'Parmak izleri',sup:{q1:o=>V[o.c]}},
 sira:{t:'Karanlık dakika',x:'Çanta, tren tünele girdiği karanlık dakikada açılmış. Paraya dokunulmamış; yalnız mühürlü defter alınmış.',src:'Yolcu defteri',sup:{q2:'defter'}},
 sifre:{t:'Telgraf',x:o=>`"Kurye ${HL[o.hide]} tutuluyor. Sabaha kadar."`,src:'Telgraf',sup:{q3:o=>o.hide}},
 mektup:{t:'Kompartımandaki not',x:'"Para kalsın. Defteri getir; beşinci ad kimsenin eline geçmemeli. — F."',src:'Defter',sup:{q2:'defter'}},
 murekkep:{t:'Görünmez satır',x:o=>`Notun altında mavi ışıkta: "Kuryeyi ${HL[o.hide]} beklet."`,src:'Defter (mavi cam)',sup:{q3:o=>o.hide}},
 kumar:{t:'Kumar borcu',x:'Ruhi: "Ona borçluyum, evet."',src:'Kumarbaz Ruhi',sup:{q2:'kumar'}},
 ilac:{t:'Uyku tozu',x:'Nesrin: "Melih Bey\'e bir uyku tozu verdim."',src:'Hemşire Nesrin',sup:{q1:'nesrin'}},
 para:{t:'Lonca\'nın parası',x:'Cemal: "Kuryeler para taşır."',src:'Yazar Cemal',sup:{q2:'para'}}};
const QUESTIONS=[
 {id:'q1',q:'Melih\'i kim kaçırdı?',need:4,opts:()=>V.map((k,i)=>[k,VN[i]]),answer:o=>V[o.c],ok:'Doğru. Vagon, korkuluk, eşik ve tanık aynı kişiyi gösteriyor.',wrong:()=>'Dört kanıt gerek: saat 02.00\'de bagaj vagonunda kim vardı, korkuluktaki iz kimin, eşikte ne kalmış, tanık ne duydu? Uyku tozu kimseyi trenden indirmez.'},
 {id:'q2',q:'Neden?',need:2,opts:()=>[['defter','Mühürlü kuruluş defterini almak'],['para','Lonca\'nın parasını çalmak'],['kumar','Kumar borcundan kurtulmak'],['roman','Bir roman için gerçek bir kayboluş']],answer:()=>'defter',ok:'Doğru. Para çantada duruyordu; alınan yalnız defterdi.',
  wrong:a=>({para:'Para çantada mıydı, değil miydi?',kumar:'Ruhi\'nin borcu Melih\'in ortadan kalkmasıyla silinmiyordu.',roman:'Cemal\'in hayal gücü bir kanıt değil.'})[a]},
 {id:'q3',q:'Melih nerede tutuluyor?',need:2,opts:()=>HIDES.map(k=>[k,HN[k]]),answer:o=>o.hide,ok:'Yer belli. Atlasın son sayfasındaki kapıya dokun.',wrong:()=>'Gece ışığı mı, yoksa telgraf ve görünmez satır mı?'}];

const st=c=>({sky:['#04060a','#0a1018','#121a26'],dark:.34,...c});
const ST_=[
 Z.izgara(st({key:'izgara',title:'Saat 02.00',intro:'Saat 02.00\'de Melih\'in çığlığı duyuldu. O anda dört kuşkulu ve Melih trenin beş ayrı yerindeydi. Vagonlar <b>lokomotiften sona doğru soldan sağa</b> sıralı. Çığlık <b>bagaj vagonundan</b> geldi.',
  rooms:()=>CARS,names:()=>[...VS,'Melih'],gen_:()=>[...VG,"Melih'in"],target:()=>3,culprit:o=>o.c,minQ:6,frag:'p1',card:'izgara',
  msg:o=>`02.00'de bagaj vagonunda ${VS[o.c]} vardı. Bir sandığın arkasında bir kâğıt parçası buldun.`,done:o=>`Saat 02.00'de bagaj vagonunda olan: <b>${VS[o.c]}</b>. Melih'in çığlığı oradan duyuldu.`,
  hid:()=>[{id:'bilet9',x:565,y:775,kind:'secret',art:`<g transform="translate(565,775)"><rect x="-13" y="-8" width="26" height="16" fill="#e8d8b0" stroke="${GOLD}"/><text y="4" text-anchor="middle" font-size="9" fill="${INK}">No 7</text></g>`}]})),
 Z.sifre(st({key:'sifre',title:'Telgraf',mode:'artan',paper:'İSTASYONA GELEN TELGRAF',intro:'Bir ara istasyonun telgrafçısı, gece yarısı gelen garip bir telgrafı saklamış. Bu kez her kelime bir öncekinden bir harf fazla kaydırılmış.',frag:'p2',card:'sifre',
  msg:o=>`KURYE ${HL[o.hide].toLocaleUpperCase('tr')} TUTULUYOR SABAHA KADAR`,q:'Telgraf, Melih\'in nerede tutulduğunu söylüyor. Nerede?',opts:()=>HIDES.map(k=>[k,HN[k]]),ans:o=>o.hide,
  done:o=>`Telgraf çözüldü: "Kurye ${HL[o.hide]} tutuluyor. Sabaha kadar."`,
  hid:()=>[{id:'mors',x:35,y:775,kind:'secret',lens:'mavi',art:`<g transform="translate(35,775)"><text y="4" text-anchor="middle" font-size="14" font-weight="900" fill="#7ab0ff">·−·</text></g>`}]})),
 Z.parmak(st({key:'parmak',title:'Parmak izleri',intro:'Balkon korkuluğunda, kurye çantasında ve kompartıman kapısında birer iz var. Kayıtlı izlerle karşılaştır.',objs:['Balkon korkuluğu','Kurye çantası','Kompartıman kapısı'],names:()=>VS,owners:o=>[o.c,...o.pw],frag:'p3',card:'parmak',
  msg:o=>`Korkuluktaki iz ${VG[o.c]}. Çantanın astarında bir kâğıt parçası var.`,done:o=>`Balkon korkuluğundaki iz <b>${VG[o.c]}</b>. Çantadaki iz ${VG[o.pw[0]]}, kapıdaki ${VG[o.pw[1]]}.`,
  hid:()=>[{id:'duduk',x:565,y:775,kind:'secret',art:`<g transform="translate(565,775)"><rect x="-12" y="-5" width="20" height="10" rx="5" fill="${GOLD}"/><circle cx="8" r="7" fill="${GOLD}"/></g>`}]})),
 Z.sira(st({key:'sira',title:'Yolcu defteri',minQ:8,intro:'Kondüktörün defteri, yolcuların sözleri ve telgrafçının kayıtları o geceyi parça parça anlatıyor. Sekiz olayı sıraya koy. Tren tünelde bir dakika karanlıkta kaldı.',card:'sira',
  events:()=>['Yemekli vagonda bir bardak kırıldı','Kompartıman ışıkları titreyip söndü','Balkon kapısı çarptı','Kondüktör düdüğü çaldı','Bagaj vagonunda bir sandık devrildi','Bir yolcu imdat frenine uzandı','Melih\'in kompartımanında radyo sustu','Tren uzun bir düdük çaldı'],
  msg:()=>'Sıra kurulunca anlaşılıyor: çanta, ışıkların söndüğü karanlık dakikada açılmış. Paraya dokunulmamış.',done:()=>'Çanta, tren tüneldeyken ışıkların söndüğü karanlık dakikada açılmış. <b>Paraya dokunulmamış; yalnız mühürlü defter alınmış.</b>',
  hid:()=>[{id:'fenerci9',x:35,y:775,kind:'secret',art:`<g transform="translate(35,775)"><path d="M0 -14 V-8" stroke="${GOLD}" stroke-width="2"/><rect x="-7" y="-8" width="14" height="18" rx="3" fill="#ffd27a" stroke="${GOLD}"/></g>`}]}))];

const F=Z.sudoku({word:'SİNYAL',givens:10});
const def={ground:'#04060a',rows:7,...U.base,PL,HN,zones:ZONES,gate:'tren',mark:'bilet',crea:'tren',oilRate:.27,
 id:'usta9',title:'Usta 9 · Gece Treni',scenes,requires:'usta8',
 thumb:`<rect width="80" height="80" fill="#0a1018"/>${[0,1,2].map(i=>`<circle cx="${10+i*27}" cy="${8+i*5}" r="1.2" fill="#cfe0ff"/>`).join('')}<rect x="6" y="36" width="68" height="28" rx="5" fill="#04060a" stroke="#2a3446" stroke-width="2"/><rect x="14" y="42" width="12" height="10" fill="#ffe0a0" opacity=".7"/><rect x="34" y="42" width="12" height="10" fill="#ffe0a0" opacity=".3"/><rect x="54" y="42" width="12" height="10" fill="#ffe0a0" opacity=".3"/><rect x="0" y="66" width="80" height="4" fill="#2a3446"/>`,
 blurb:'Lonca Arşivi, dokuzuncu dosya. Lonca\'nın kuryesi Melih, mühürlü bir zarfla gece treninde kayboldu. Çantası balkonda, zarf yok.',
 region:'Gece treni, karlı hat',color:ST8,dark:.54,
 badges:[{id:'kartal',n:'Kartal Göz',d:'Gece Treni\'nde parmak izlerini hiç yanılmadan eşle.',g:'eye',t:s=>!s.st.parmak.b.length}],
 opening:[{art:`<rect width="300" height="170" fill="#0a1018"/>${rng(0,12).map(i=>`<circle cx="${(i*53)%300}" cy="${(i*29)%90}" r="1.2" fill="#cfe0ff"/>`).join('')}<rect x="20" y="96" width="260" height="50" rx="8" fill="#04060a" stroke="#2a3446" stroke-width="3"/>${rng(0,5).map(i=>`<rect x="${36+i*48}" y="106" width="28" height="18" fill="#ffe0a0" opacity="${i===2?.8:.25}"/>`).join('')}`,t:'Lonca\'nın kuryesi <b>Melih</b>, Fenerci\'nin peşindeki bir zarfı başkente götürüyordu. Gece trenine bindi; sabah kompartımanı boştu.'},
  {art:`<rect width="300" height="170" fill="#04060a"/><path d="M60 170 V80 H240 V170" fill="none" stroke="#2a3446" stroke-width="6"/><rect x="110" y="110" width="40" height="30" rx="4" fill="#3a2a1a"/><path d="M120 110 Q130 98 140 110" stroke="#3a2a1a" stroke-width="3" fill="none"/>`,t:'Çantası son vagonun <b>balkonunda</b> bulundu. Para içinde duruyor. Zarf yok. Tren gece, bir sinyalde tam <b>bir dakika</b> durmuş.'},
  {art:`<rect width="300" height="170" fill="#04060a"/>${rng(0,4).map(i=>U.person(60+i*60,168,.55,'#cfd8e8')).join('')}`,t:'Vagonda dört kuşkulu var. Bu dosyada <b>her soru için daha çok kanıt</b> isteniyor ve kanıtların ikisi yalan söylüyor. Acele etme.'}],
 puzzles:['izgara','sifre','parmak','sira','q1','q2','q3','final'],letterTitle:'Kompartımandaki not',
 cards:CARDS_,questions:QUESTIONS,
 secrets:{bilet9:{name:'Yedi numaralı bilet',msg:'Melih\'in zımbalanmamış bileti.'},mors:{name:'Mors işareti',msg:'Mavi ışıkta pencereye çizilmiş bir mors harfi: R.'},duduk:{name:'Kondüktör düdüğü',msg:'Bagajda unutulmuş pirinç bir düdük.'},fenerci9:{name:'Küçük fener',msg:'Raftaki oyuncak fener: +1 ateş böceği.',reward:s=>s.ff+=1}},
 ranks:[[1550,'Lonca Ustası'],[1050,'Usta Fenerci'],[-1e9,'Arşiv Kalfası']],
 choices:{q:o=>`Melih kurtuldu; kuruluş defteri elinde. <b>${VN[o.c]}</b> istasyonda jandarmayı bekliyor. Defterle ne yapacaksın?`,
  opts:[{k:'oku',n:'Defteri aç',d:'Dört adı şimdi öğren; beşincinin izini sür.',h:'Açılan defter',t:()=>'Mührü kırdın. Satırların çoğunu su dağıtmış; okunan tek ad Behice. Ama sayfanın dibinde beş mühür var ve biri <b>fener oyulmuş bir yüzükten</b> basılmış. Melih fısıldadı: "Şimdi Fenerci de senin bildiğini biliyor."'},
   {k:'teslim',n:'Mühürlü teslim et',d:'Defter Lonca meclisinde açılsın; kurallara göre.',h:'Meclis kasası',t:()=>'Defteri mühürlü olarak meclise teslim ettin. Kâtip kasayı kilitlerken elleri titriyordu. Kasa odasının penceresinden, karşı kulede bir fenerin yandığını gördün.'},
   {k:'tuzak',n:'Sahte defterle tuzak kur',d:'Sahte bir defteri emanete bırak; Fenerci almaya gelsin.',h:'Emanet tuzağı',t:()=>'Sahte defteri istasyon emanetine bıraktın. Gece yarısı emanetçi sana bir not getirdi: "Bu oyunu kırk yıl önce ben icat ettim. Fener kulesine gel. — F."'}]},
 endText:'Gece Treni dosyası kapandı: Melih kurtuldu, kuruluş defteri Lonca\'da. Beşinci ad kazınmış; yerinde bir fener çizimi var.',
 teaser:'Son dosya: "Fenerci\'nin Yüzü." Bütün izler eski fener kulesinde birleşiyor.',
 generate(R){const o={};o.c=R.int(4);o.hide=R.pick(HIDES);o.yan=R.pick(HIDES.filter(h=>h!==o.hide));o.izp=R.pick(U.IZP);o.pw=[R.int(4),R.int(4)];return U.ltr(R,o)},
 freshState:()=>({asked:{}}),
 letter:()=>['"Para kalsın. Defteri getir;"','"beşinci ad kimsenin eline geçmemeli."','"— F."'],
 ink:o=>`Kuryeyi ${HL[o.hide]} beklet.`,
 evidence:(o,s)=>`<h3>Tren</h3><p>Soldan sağa: ${CARS.map(x=>x.n).join(' · ')}.</p><h3>Melih'in çantası</h3><p>Balkonda bulundu. Para içinde; zarf yok.</p><h3>Telgraf</h3><p>${s.done.sifre?'Çözüldü.':'<span class="muted">Henüz çözülmedi.</span>'}</p>`,
 hints:{pano:'Kim için dört kanıt gerek: saat 02.00\'de bagaj vagonunda kim vardı, korkuluktaki iz, balkon eşiğindeki iz ve tanığın duyduğu tartışma. Uyku tozu yanıltabilir. Neden için yolcu defteri ve kompartımandaki not. Nerede için telgraf ve görünmez satır.'},
 actions:{hideout:()=>{if(!U.qs())return;E.go('raf');setTimeout(()=>E.toast(`${HN[P().hide]}… İçeriden boğuk bir ses geliyor. Kapıda harfli bir kilit.`),700)},talk:b=>K.talk(+b,T),ask:b=>K.ask(b,T)}};
scenes.raf={dark:.3,sky:['#04060a','#080c14','#0e141e'],sound:()=>({drone:[55,82.4],ev:[['drip',2,4],['clack',6,10]]}),art:()=>sky,ui:F.ui,
 panel:()=>`<h2>${HN[P().hide]}</h2><p>Kapıda eski demiryolu usulü bir <b>sinyal kilidi</b> var. Her satıra, her sütuna ve her kalın çizgili 2×3 kutuya <b>S, İ, N, Y, A, L</b> harflerinin her biri tam bir kez gelmeli. Boş kareye dokun, sonra harfi seç.</p><div class="row">${E.hintBtn('final')}</div>`};
Object.assign(def.actions,F.acts);def.hints.final=F.hint;
{const g=def.generate;def.generate=R=>{const o=g(R);F.gen(R,o);return o};const f=def.freshState;def.freshState=o=>({...f(o),...F.fresh(o)})}
EK.add(U.make(Z.wire(def,ST_)));
})();
