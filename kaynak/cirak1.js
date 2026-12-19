// Çırak 1: İlk Fener. Öğrettiği: haritada dolaşmak ve fenerle karanlıkta aramak (yağ, gizli nokta).
// Hikâye: okulun zil tokmağı kaybolmuş. İzler kümesin horozuna çıkıyor: parlak şeylere bayılan Paşa.
(()=>{
const E=EK,SFX=E.SFX,K=E.kit,CR=E.cirak,rng=K.rng;
const S=()=>E.S,P=()=>E.P;
const INK='#2a2440',GOLD='#ffcf6b',LAV='#5a4a8a',PEACH='#ffd8b0';
const sky=`<rect width="600" height="800" fill="url(#sky)"/>`;
const ground=(y,c='#3a3058')=>`<path d="M0 800 V${y} Q150 ${y-20} 300 ${y} T600 ${y-10} V800Z" fill="${c}"/>`;
const PL=[['bahce','Okul bahçesi',150,430],['kumes','Kümes',450,470],['ambar','Ambar',300,640]];
const CLUE={bahce:'cizik',kumes:'tuy',ambar:'iz'};
const found=k=>!!S().cards[CLUE[k]];
const all3=()=>PL.every(p=>found(p[0]));
// Bulunan ipucu bir kere puan getirir (panel her çizimde bunu kontrol eder).
function award(k){const s=S();if(found(k)&&!s.done[k]){s.done[k]=1;E.pts(100,300,300);if(Object.keys(s.cards).length===1)CR.coach('kart','İlk ipucun!','Bulduğun her ipucu cebine girer; hepsini topladığında olanların resmi ortaya çıkar. Haritaya dön, öbür yerlere de bak.')}}
const tok=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s}) rotate(-30)"><rect x="-4" y="-30" width="8" height="40" rx="3" fill="#c9a46a" stroke="${INK}" stroke-width="1.5"/><circle cy="16" r="11" fill="#e8c070" stroke="${INK}" stroke-width="2"/><circle cx="-3" cy="13" r="3" fill="#fff6d6"/></g>`;
const spots={bahce:[[120,560],[300,520],[480,600]],kumes:[[140,600],[310,640],[470,560]],ambar:[[130,520],[300,470],[470,540]],tunek:[[170,300],[430,280],[300,360]]};

const scenes={
 map:{dark:.15,sky:[LAV,'#c88aa0',PEACH],
  sound:()=>({drone:[130.8,196],ev:[['cricket',4,8],['owl',14,24]]}),
  hid:()=>[{id:'kedi1',x:540,y:300,kind:'secret',art:`<g transform="translate(540,300)" fill="${INK}"><ellipse rx="16" ry="11"/><circle cx="12" cy="-10" r="8"/><path d="M7 -16 L9 -24 L13 -17 M15 -17 L19 -24 L19 -15"/><path d="M-16 0 Q-28 -16 -20 -22" stroke="${INK}" stroke-width="4" fill="none"/><circle cx="10" cy="-11" r="1.6" fill="${GOLD}"/><circle cx="15" cy="-11" r="1.6" fill="${GOLD}"/></g>`},
   {id:'yag1',x:60,y:740,kind:'oil',art:K.oil(60,740)}],
  art:()=>sky+rng(0,14).map(i=>`<circle cx="${(i*137)%600}" cy="${(i*53)%200}" r="1.4" fill="#fff" opacity=".6"/>`).join('')+ground(470,'#4a3a6a')+CR.school(300,330,.8,INK)+CR.tree(60,470,.8,INK)+CR.house(500,520,.8,INK)+ground(700,'#3a3058'),
  ui:()=>{let u='';PL.forEach(([k,n,x,y])=>u+=CR.mark(k,n,x,y,{done:found(k),hot:!found(k)}));if(all3())u+=CR.mark('tunek','Ambarın çatısı',470,330,{hot:!S().done.tunek,done:S().done.tunek});
   u+=`<g transform="translate(300,180)">${S().done.tunek?'':`<text text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="15" fill="#fff4dc" opacity=".9">Okulun zili sessiz</text>`}</g>`;return u},
  panel:()=>{const s=S(),n=PL.filter(p=>found(p[0])).length;
   if(all3()&&!s.done.tunek)return `<h2>Değirmen köyü okulu</h2><p>Üç ipucu da aynı yeri gösteriyor: çizik ambara doğru gidiyor, tüyler kümesten, ayak izleri ambarın çatısına. <b>Ambarın çatısına</b> dokun.</p>${CR.tip('İpuçlarını birleştirmek bir dedektifin işidir. Bu sefer kolaydı; ileride işin içine bulmacalar girecek.')}`;
   return `<h2>Değirmen köyü okulu</h2><p>Akşam oldu ama okulun zili çalmıyor: zilin <b>tokmağı</b> kaybolmuş. Öğretmen Nazım sana ilk fenerini verdi: "Karanlıkta ne olduğunu bul."</p><p class="muted">Bulunan ipucu: ${n}/3</p>${CR.tip(n?'Güzel gidiyorsun. Fenerin yağı zamanla azalır; haritanın köşelerinde yağ kandili olabilir, fenerini üstüne getir ve dokun.':'Haritadaki <b>fenerli direkler</b> gidebileceğin yerler. Birine dokun. Haritada da gizli bir şey var: bulmak zorunda değilsin ama puan getirir.')}`}},
 bahce:{dark:.55,sky:[LAV,'#a87a9a','#e8b8a0'],
  sound:()=>({wind:[500,.025],ev:[['cricket',3,6]]}),
  hid:()=>{const [x,y]=spots.bahce[P().pos.bahce];return [{id:'cizik',card:'cizik',x,y,kind:'card',art:`<g transform="translate(${x},${y})"><path d="M-40 8 Q-10 -4 30 4 L44 0" stroke="#fff6d6" stroke-width="3" fill="none" stroke-dasharray="6 4"/><circle cx="44" cy="0" r="5" fill="#e8c070"/></g>`}]},
  art:()=>sky+ground(480,'#4a3a6a')+CR.tree(90,480,1.1,INK)+CR.tree(520,470,.9,INK)+CR.fence(700,INK)+`<path d="M220 800 L280 480 H320 L380 800Z" fill="#5a4a7a" opacity=".6"/>`,
  ui:()=>'',
  panel:()=>{award('bahce');return found('bahce')?`<h2>Okul bahçesi</h2><p>Toprağın üstünde parlak bir <b>sürüklenme çizgisi</b>: biri metal bir şeyi ambara doğru sürüklemiş. Ucunda pirinç tozu var: tokmak pirinçten.</p><div class="row">${CR.back}</div>`:
   `<h2>Okul bahçesi</h2><p>Bahçe karanlık. Zil buradaki direğe asılıydı.</p>${CR.tip('Parmağını ekranda <b>sürükle</b> (bilgisayarda fareyi gezdir): fenerin ışığı oraya gider. Gizli şeyler ancak ışık <b>tam üstlerine</b> gelince görünür. Görünce dokun.')}<div class="row">${CR.back}</div>`}},
 kumes:{dark:.55,sky:['#4a4a7a','#9a7a9a','#e0b0a0'],
  sound:()=>({drone:[110],ev:[['cricket',3,7]]}),
  hid:()=>{const [x,y]=spots.kumes[P().pos.kumes];return [{id:'tuy',card:'tuy',x,y,kind:'card',art:`<g transform="translate(${x},${y})"><path d="M-14 10 Q0 -20 16 -14 Q6 0 -14 10Z" fill="#e05a4a"/><path d="M-14 10 L14 -12" stroke="#fff6d6" stroke-width="1.2"/><circle cx="20" cy="4" r="3" fill="#e8c070"/><circle cx="-20" cy="-6" r="2" fill="#e8c070"/></g>`}]},
  art:()=>sky+ground(520,'#4a3a5a')+`<path d="M120 520 V380 L260 320 L400 380 V520Z" fill="${INK}"/><rect x="230" y="440" width="60" height="80" fill="#000" opacity=".5"/>`+CR.person('tavuk',450,620,1.2,INK)+CR.person('tavuk',520,640,1,INK)+CR.person('horoz',90,660,1.3,INK),
  ui:()=>'',
  panel:()=>{award('kumes');return found('kumes')?`<h2>Kümes</h2><p>Kırmızı bir <b>horoz tüyü</b>; üstünde pirinç tozu parlıyor. Tavuklar uyuyor, ama horoz Paşa yerinde yok…</p><div class="row">${CR.back}</div>`:
   `<h2>Kümes</h2><p>Tavuklar uykulu uykulu gıdaklıyor. Bir şey onları rahatsız etmiş.</p>${CR.tip('Fenerini köşelere de gezdir. Işık daraldıysa yağın azalıyordur.')}<div class="row">${CR.back}</div>`}},
 ambar:{dark:.6,sky:['#3a3a6a','#7a6a8a','#c8a0a0'],
  sound:()=>({drone:[98],ev:[['creak',5,10],['owl',10,18]]}),
  hid:()=>{const [x,y]=spots.ambar[P().pos.ambar];return [{id:'iz',card:'iz',x,y,kind:'card',art:`<g transform="translate(${x},${y})" fill="#fff6d6">${[0,1,2].map(i=>`<path transform="translate(${i*18-18},${-i*16}) rotate(-40)" d="M0 0 L-6 -10 M0 0 L0 -12 M0 0 L6 -10" stroke="#fff6d6" stroke-width="2.4" fill="none"/>`).join('')}</g>`},{id:'yag2',x:540,y:740,kind:'oil',art:K.oil(540,740)}]},
  art:()=>sky+ground(560,'#3a3050')+`<path d="M90 560 V300 L300 180 L510 300 V560Z" fill="${INK}"/><path d="M220 560 V400 H380 V560" fill="#000" opacity=".45"/><path d="M110 300 H490" stroke="#4a3a5a" stroke-width="6"/>`,
  ui:()=>'',
  panel:()=>{award('ambar');return found('ambar')?`<h2>Ambar</h2><p>Duvarda küçük <b>pençe izleri</b> yukarı, ambarın çatısına çıkıyor. Kuş ayağı bunlar.</p><div class="row">${CR.back}</div>`:
   `<h2>Ambar</h2><p>Ambarın kapısı aralık. İçeride saman kokusu ve gıcırdayan tahtalar.</p>${CR.tip('Gizli şeyler bazen duvarda, bazen yerde olur. Acele etme.')}<div class="row">${CR.back}</div>`}},
 tunek:{dark:.62,sky:['#2a2a5a','#5a4a7a','#9a7a9a'],
  sound:()=>({wind:[700,.03],ev:[['owl',6,12]]}),
  hid:()=>{const [x,y]=spots.tunek[P().pos.tunek];return [{id:'tokmak',card:'tokmak',x,y,kind:'card',art:tok(x,y,1.1)}]},
  art:()=>sky+rng(0,20).map(i=>`<circle cx="${(i*97)%600}" cy="${(i*41)%240}" r="1.3" fill="#fff" opacity=".6"/>`).join('')+`<path d="M0 800 V420 L300 240 L600 420 V800Z" fill="${INK}"/><path d="M0 420 L300 240 L600 420" stroke="#5a4a7a" stroke-width="8" fill="none"/>`+(S().cards.tokmak?'':CR.person('horoz',380,520,1.6,'#3a2a4a')),
  ui:()=>'',
  panel:()=>{const s=S();if(s.cards.tokmak&&!s.done.tunek){s.done.tunek=1;E.pts(100,300,300)}
   return s.cards.tokmak?`<h2>Ambarın çatısı</h2><p>Tokmak burada, horoz Paşa'nın yuvasında! Parlak şeylere bayılan Paşa onu zilden koparıp buraya taşımış. Yuvada bir düğme, bir kaşık ve bir yüksük daha var.</p><div class="row"><button class="btn pri" data-k="go:son">Tokmağı zile götür</button></div>`:
   `<h2>Ambarın çatısı</h2><p>Çatıda horoz Paşa kabarmış oturuyor. Yuvası karanlıkta; içinde bir şey parlıyor mu?</p>${CR.tip('Son adım: fenerinle yuvayı ara.')}<div class="row">${CR.back}</div>`}},
 son:{noDark:1,sky:['#ffb890','#ffe0c8','#fff4e8'],
  sound:()=>({drone:[130.8,164.8,196],ev:[['bell',2,4]]}),
  art:()=>sky+`<path d="M0 800 V560 Q300 520 600 560 V800Z" fill="#c8a0a0"/>`+CR.school(300,560,1,'#7a5a7a','#fff0c0')+`<g transform="translate(300,330)" class="swing"><path d="M-26 0 Q-26 -40 0 -40 Q26 -40 26 0 L32 12 H-32Z" fill="#e8c070" stroke="${INK}" stroke-width="2"/></g>`+CR.person('nazim',150,800,1,'#5a4a6a',GOLD)+CR.person('cirak',450,800,.95,'#5a4a6a',GOLD),
  ui:()=>'',
  panel:()=>`<h2>Zil çalıyor</h2><p>Tokmak yerine takıldı; zil köyün üstünde çın çın çınlıyor. Öğretmen Nazım gülümsüyor: "Karanlıkta ışığını gezdirdin, izleri birleştirdin. İlk dersin bu, Fenerci çırağı."</p>${CR.tip('Bir sonraki derste bulmacalarla tanışacaksın.')}<div class="row"><button class="btn pri" data-k="end">Bölümü bitir</button></div>`}
};

EK.add({...CR.base,
 id:'cirak1',title:'Çırak 1 · İlk Fener',start:'map',scenes,
 thumb:`<rect width="80" height="80" fill="${LAV}"/><rect y="44" width="80" height="36" fill="#c88aa0"/>${CR.school(40,70,.25,INK)}<circle cx="62" cy="18" r="7" fill="${GOLD}" opacity=".8"/>`,
 blurb:'Okulun zil tokmağı kaybolmuş. İlk fenerinle karanlıkta iz ara.',region:'Köy okulu',color:'#c88aa0',dark:.5,
 noBook:1,cardMsg:'İpucu bulundu: ',
 badges:[{id:'goz',n:'Keskin Göz',d:'İlk Fener\'de gizli kediyi bul.',g:'eye',t:s=>!!s.sec.kedi1}],
 opening:[{art:`<rect width="300" height="170" fill="${LAV}"/><rect y="110" width="300" height="60" fill="#4a3a6a"/>${CR.school(150,140,.5,INK)}${CR.person('nazim',70,168,.6,INK,GOLD)}`,t:'Değirmen köyünün okulunda bir akşam. <b>Öğretmen Nazım</b> seni çırağı olarak seçti: "Bu köyde kaybolan her şeyi bulan biri olacak; belki de sen."'},
  {art:`<rect width="300" height="170" fill="#3a3058"/><g transform="translate(150,90)"><circle r="46" fill="${GOLD}" opacity=".2"/><path d="M-14 -22 H14 L18 18 H-18Z" fill="#ffe08a" stroke="${INK}" stroke-width="3"/><path d="M-16 -22 L0 -36 L16 -22" fill="${INK}"/></g>`,t:'Sana ilk fenerini veriyor. "Fenerin ışığı, karanlıkta saklananı gösterir. Ama yağı sonsuz değil."'},
  {art:`<rect width="300" height="170" fill="${LAV}"/><g transform="translate(150,70)"><path d="M-30 0 Q-30 -40 0 -40 Q30 -40 30 0 L36 12 H-36Z" fill="#e8c070" stroke="${INK}" stroke-width="2"/></g><text x="150" y="140" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="14" fill="#fff4dc">…ama tokmağı yok.</text>`,t:'O akşam okulun zili çalmıyor: <b>tokmağı kaybolmuş</b>. İlk görevin belli.'}],
 fragments:[],puzzles:['bahce','kumes','ambar','tunek'],letterFr:[],
 cards:{cizik:{t:'Sürüklenme çizgisi',x:'Bahçede ambara giden parlak bir çizgi; ucunda pirinç tozu.',src:'Okul bahçesi'},tuy:{t:'Horoz tüyü',x:'Kümeste pirinç tozlu kırmızı bir horoz tüyü.',src:'Kümes'},iz:{t:'Pençe izleri',x:'Ambarın duvarında çatıya çıkan kuş ayağı izleri.',src:'Ambar'},tokmak:{t:'Zil tokmağı',x:'Horoz Paşa\'nın yuvasında bulundu.',src:'Ambarın çatısı'}},
 questions:[],
 onEnter:n=>{if(n==='bahce'||n==='kumes'||n==='ambar')CR.coach('fener','Fenerle ara','Parmağını ekranda <b>sürükle</b>: fenerin ışığı parmağının biraz üstünde durur. Saklanan şeyler ışık tam üstlerine gelince belirir; belirince <b>dokun</b>.',`<rect width="300" height="140" fill="#1a1630"/><circle cx="150" cy="70" r="50" fill="${GOLD}" opacity=".18"/><circle cx="150" cy="70" r="30" fill="${GOLD}" opacity=".16"/><path d="M196 104 q14 -18 30 -8" stroke="#fff" stroke-width="3" fill="none"/><circle cx="228" cy="94" r="10" fill="#fff" opacity=".85"/>`)},
 secrets:{kedi1:{name:'Okulun kedisi',msg:'Okulun kara kedisi Tarçın çatıdan seni izliyordu.'}},
 ranks:[[550,'Keskin Gözlü Çırak'],[-1e9,'Çalışkan Çırak']],
 endText:'Zil yeniden çalıyor. Karanlıkta fenerini gezdirmeyi ve izleri birleştirmeyi öğrendin.',
 teaser:'Tarçın\'ın tasmasında küçük bir harf işlenmiş: "N".',
 next:'Harf Bahçesi',
 generate(R){const o={pos:{}};for(const k of ['bahce','kumes','ambar','tunek'])o.pos[k]=R.int(3);return CR.ltr(R,o)},
 freshState:()=>({coach:{}}),
 letter:()=>['','',''],ink:()=>'',evidence:()=>'',
 hints:{},actions:{}
});
})();
