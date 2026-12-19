// Çırak 2: Harf Bahçesi. Öğrettiği: bulmaca çözmek, ipucu almak (ateş böceği) ve parça toplamak.
// Hikâye: okul bahçesinin etiketleri karışmış, saksılar devrilmiş, levhalar yer değiştirmiş. Suçlu: keçi Fındık.
(()=>{
const E=EK,SFX=E.SFX,K=E.kit,CR=E.cirak,up=K.up,rng=K.rng;
const S=()=>E.S,P=()=>E.P;
const INK='#2a3a2a',LEAF='#5a9a5a',SUN='#ffe08a',CREAM='#fffaf0';
const sky=`<rect width="600" height="800" fill="url(#sky)"/>`;
const tile=(x,y,w,h,ch,o={})=>K.tile(x,y,w,h,ch,{st:'#7a8a6a',c:INK,bg:CREAM,...o});
const ground=(y,c='#8ac080')=>`<path d="M0 800 V${y} Q150 ${y-24} 300 ${y} T600 ${y-12} V800Z" fill="${c}"/>`;
const PL=[['etiket','Çiçek tarhı',150,470],['saksi','Saksı rafı',450,430],['yuva','Hayvan levhaları',300,640]];
const done=k=>!!S().done[k];
const n3=()=>PL.filter(p=>done(p[0])).length;
function part(k,i){const s=S();s.done[k]=1;E.pts(100,300,300);E.gain(['p'+(i+1)],`Bir parça buldun: üstünde ${P().code[i]} yazıyor.`);if(n3()===1)CR.coach('parca','Parça buldun','Bulmacaları çözünce <b>parça</b> kazanırsın: üstteki "Parça" sayacı kaç tane bulduğunu gösterir. Bu bölümde her parçanın üstünde bir rakam var; bahçe kulübesinin kilidi onlarla açılacak.');E.render()}
const plant=(x,y,h,c=LEAF)=>`<g transform="translate(${x},${y})"><path d="M0 0 V${-h}" stroke="${c}" stroke-width="5"/><ellipse cx="-12" cy="${-h*.55}" rx="12" ry="6" fill="${c}"/><ellipse cx="12" cy="${-h*.75}" rx="12" ry="6" fill="${c}"/><circle cy="${-h}" r="10" fill="#f48aa0"/><circle cy="${-h}" r="4" fill="${SUN}"/></g>`;
const pot=(x,y)=>`<path transform="translate(${x},${y})" d="M-24 0 L-18 40 H18 L24 0Z" fill="#c8704a" stroke="${INK}" stroke-width="2"/>`;
// ---------- çiçek tarhı: doğru eki seç ----------
const EKL=[['çiçek','çi','çiçek satan kişi',['lik','siz']],['su','cu','su satan kişi',['suz','lu']],['tuz','luk','tuz koyulan küçük kap',['suz','cu']],['göz','lük','gözü korumak için takılan',['süz','cü']],['kitap','lık','kitap koyulan raf',['sız','çı']],['balık','çı','balık tutan kişi',['sız','lı']],['süt','çü','süt satan kişi',['süz','lü']],['ekmek','çi','ekmek yapan kişi',['siz','lik']],['boya','cı','boya yapan kişi',['sız','lı']],['tuz','lu','içinde tuz olan',['suz','cu']]];
function eTap(b){const s=S(),o=P().ek,st=s.st;if(done('etiket'))return;const W=o[st.eq];
 if(b===W.p){SFX.good();E.toast(`${up(W.r+W.p)}: ${W.m}.`);st.eq++;if(st.eq>=o.length)return part('etiket',0);return E.renderUI()}
 SFX.bad();E.pts(-10,300,600);st.emiss++;E.toast(`"${up(W.r+b)}" başka bir anlam. Aranan: ${W.m}.`);E.renderUI()}
// ---------- saksı rafı: kısadan uzuna sırala ----------
function sTap(i){const s=S(),o=P().sk,st=s.st;if(done('saksi'))return;i=+i;if(st.sq.includes(i))return;const want=[...o.h.keys()].sort((a,b)=>o.h[a]-o.h[b])[st.sq.length];
 if(i===want){st.sq.push(i);SFX.tone(400+st.sq.length*80,.12,'sine',.05);if(st.sq.length===o.h.length)return part('saksi',1);return E.renderUI()}
 SFX.bad();E.pts(-10,300,600);st.sq=[];E.toast('Bu çiçek daha kısa değil. Baştan: önce en kısa çiçeğin saksısına dokun.');E.renderUI()}
// ---------- hayvan levhaları: hayvanı yuvasıyla eşleştir ----------
const HY=[['arı','kovan'],['kuş','yuva'],['tavuk','kümes'],['at','ahır'],['köpek','kulübe'],['balık','göl'],['inek','ahır'],['karınca','yuva']];
function yTap(side,i){const s=S(),o=P().yv,st=s.st;if(done('yuva'))return;i=+i;
 if(side==='a'){if(st.ym.includes(i))return;st.ya=i;SFX.click();return E.renderUI()}
 if(st.ya==null)return E.toast('Önce soldan bir hayvan seç.');const A=o.a[st.ya];
 if(o.b[i]===A[1]){st.ym.push(st.ya);st.yl.push([st.ya,i]);st.ya=null;SFX.good();if(st.ym.length===o.a.length)return part('yuva',2);return E.renderUI()}
 SFX.bad();E.pts(-10,300,600);E.toast(`${up(A[0])} ${o.b[i]} içinde yaşamaz.`);st.ya=null;E.renderUI()}
// ---------- kulübe kilidi ----------
function kTap(d){const s=S(),o=P(),st=s.st;if(s.done.kilit)return;if(d==='del'){st.kw.pop();return E.renderUI()}
 st.kw.push(+d);SFX.tone(400+(+d)*30,.06,'square',.02);if(st.kw.length<3)return E.renderUI();
 if(st.kw.join('')===o.code.join('')){s.done.kilit=1;E.pts(100,300,300);SFX.good();E.render();setTimeout(()=>E.go('son'),1500);return}
 SFX.bad();E.pts(-10,300,600);st.kw=[];E.toast('Kilit açılmadı. Parçaları bulduğun sırayla dene: çiçek tarhı, saksı rafı, hayvan levhaları.');E.renderUI()}

const scenes={
 map:{dark:.06,sky:['#9ad0e8','#d8f0d0','#fff8d8'],
  sound:()=>({drone:[196,261.6],ev:[['bird',3,7]]}),
  hid:()=>[{id:'salyangoz2',x:70,y:720,kind:'secret',art:`<g transform="translate(70,720)" fill="${INK}"><path d="M-20 6 H14 Q22 6 20 -2"/><circle cx="-4" cy="-6" r="11" fill="none" stroke="${INK}" stroke-width="4"/><path d="M16 -2 L20 -14 M20 -2 L26 -12" stroke="${INK}" stroke-width="2"/></g>`,base:.25}],
  art:()=>sky+`<circle cx="500" cy="110" r="44" fill="${SUN}"/>`+ground(420,'#a8d898')+CR.school(120,400,.55,'#6a8a6a','#fff8d8')+CR.fence(560,'#7a9a6a')+ground(560,'#8ac080'),
  ui:()=>{let u='';PL.forEach(([k,n,x,y])=>u+=CR.mark(k,n,x,y,{done:done(k),hot:!done(k),ink:INK}));if(n3()===3)u+=CR.mark('kulube','Bahçe kulübesi',470,640,{done:S().done.kilit,hot:!S().done.kilit,ink:INK});return u},
  panel:()=>{const n=n3();return `<h2>Okul bahçesi</h2><p>${n===3?'Üç parça da sende. Bahçe kulübesinin kilidi sesler çıkarıyor: içeride biri var! <b>Bahçe kulübesine</b> dokun.':'Sabah okul bahçesi darmadağın: çiçek etiketleri karışmış, saksılar devrilmiş, hayvan levhaları yer değiştirmiş. Öğretmen Nazım: "Her şeyi yerine koy; bakalım bunu kim yapmış."'}</p><p class="muted">Bulunan parça: ${n}/3</p>${CR.tip(n?'Her bulmaca farklı düşünmeyi ister. Takılırsan <b>İpucu</b> düğmesi var: bir ateş böceğine mal olur ve puanından biraz düşer.':'Her yerde bir <b>bulmaca</b> var. Hangisinden başladığın fark etmez.')}`}},
 etiket:{dark:.05,sky:['#a8d8e8','#e0f4d0','#fffae0'],
  sound:()=>({drone:[196],ev:[['bird',3,6]]}),
  art:()=>sky+ground(640,'#8ac080')+rng(0,7).map(i=>plant(50+i*84,650,60+(i*37)%50)).join(''),
  ui:()=>{const s=S(),o=P().ek,st=s.st,ok=done('etiket');let u=`<rect x="60" y="130" width="480" height="${70+o.length*58}" rx="12" fill="${CREAM}" stroke="${INK}" stroke-width="2"/><text x="300" y="164" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="18" fill="${INK}">Bahçe etiketleri</text>`;
   o.forEach((W,i)=>{const y=210+i*58,d=ok||i<st.eq,cur=!ok&&i===st.eq;u+=`<text x="84" y="${y}" font-family="Cinzel,serif" font-weight="700" font-size="22" fill="${d?'#3a8a4a':INK}">${up(W.r)}${d?up(W.p):cur?'___':'···'}</text><text x="84" y="${y+20}" font-family="Inter" font-size="13" fill="#5a6a5a">${d||cur?W.m:''}</text>`});
   if(!ok){const B=o[st.eq].bank;B.forEach((b,i)=>u+=tile(115+i*130,460,110,60,'-'+up(b),{k:'et:'+b,fs:22}))}
   return u},
  panel:()=>done('etiket')?`<h2>Çiçek tarhı</h2><p>Bütün etiketler yerinde. Bir etiketin köşesi kemirilmiş: diş izleri!</p><div class="row">${CR.back}</div>`:
   `<h2>Çiçek tarhı</h2><p>Etiketlerin ekleri silinmiş. Her kelimenin altındaki anlamı oku ve <b>doğru eki</b> seç.</p>${CR.tip('Ekler kelimenin anlamını değiştirir: <i>çiçek<b>çi</b></i> çiçek satan kişi, <i>çiçek<b>lik</b></i> çiçek konan yer.')}<div class="row">${E.hintBtn('etiket')}${CR.back}</div>`},
 saksi:{dark:.05,sky:['#b0d8e8','#e8f4d8','#fffae8'],
  sound:()=>({drone:[220],ev:[['bird',4,7]]}),
  art:()=>sky+ground(660,'#8ac080')+`<rect x="40" y="520" width="520" height="16" rx="4" fill="#8a6a4a"/><rect x="60" y="536" width="12" height="130" fill="#8a6a4a"/><rect x="528" y="536" width="12" height="130" fill="#8a6a4a"/>`,
  ui:()=>{const s=S(),o=P().sk,st=s.st,ok=done('saksi'),n=o.h.length,w=480/n;let u='';
   o.h.forEach((h,i)=>{const x=60+w*(i+.5),j=st.sq.indexOf(i);u+=`<g data-k="sk:${i}" style="cursor:pointer"><rect x="${x-w/2+4}" y="200" width="${w-8}" height="330" fill="transparent"/>${plant(x,480,h)}${pot(x,480)}${j>=0||ok?`<circle cx="${x}" cy="550" r="15" fill="${SUN}" stroke="${INK}"/><text x="${x}" y="556" text-anchor="middle" font-family="Inter" font-weight="800" font-size="15" fill="${INK}">${ok?[...o.h.keys()].sort((a,b)=>o.h[a]-o.h[b]).indexOf(i)+1:j+1}</text>`:''}</g>`});
   return u},
  panel:()=>done('saksi')?`<h2>Saksı rafı</h2><p>Saksılar kısadan uzuna dizildi. Rafın altında saman parçaları ve keçi kılı var.</p><div class="row">${CR.back}</div>`:
   `<h2>Saksı rafı</h2><p>Saksılar karışmış. Bahçıvan onları <b>en kısa çiçekten en uzuna</b> doğru dizerdi. Saksılara o sırayla dokun.</p>${CR.tip('Yanlış dokunursan sıra baştan başlar; acele etme, önce hepsine bir bak.')}<div class="row">${E.hintBtn('saksi')}${CR.back}</div>`},
 yuva:{dark:.05,sky:['#a8d0e0','#e0f0d0','#fff8e0'],
  sound:()=>({drone:[174.6],ev:[['bird',3,6],['frog',8,14]]}),
  art:()=>sky+ground(700,'#8ac080'),
  ui:()=>{const s=S(),o=P().yv,st=s.st,ok=done('yuva');let u='';
   o.a.forEach((A,i)=>{const y=200+i*110,m=st.ym.includes(i)||ok;u+=tile(60,y,200,70,up(A[0]),{k:m?null:'ya:'+i,fs:22,bg:st.ya===i?'#fff2b0':m?'#d8f0d0':CREAM})});
   o.b.forEach((B,i)=>{const y=200+i*110,m=st.yl.some(l=>l[1]===i)||ok;u+=tile(340,y,200,70,up(B),{k:m?null:'yb:'+i,fs:22,bg:m?'#d8f0d0':CREAM})});
   st.yl.forEach(([a,b])=>u+=`<path d="M260 ${235+a*110} L340 ${235+b*110}" stroke="#3a8a4a" stroke-width="4"/>`);
   return u},
  panel:()=>done('yuva')?`<h2>Hayvan levhaları</h2><p>Her levha yerine asıldı. Yerde iki sivri boynuz izi ve bir tutam kıl.</p><div class="row">${CR.back}</div>`:
   `<h2>Hayvan levhaları</h2><p>Levhalar karışmış. Soldan bir hayvana, sonra sağdan onun <b>yaşadığı yere</b> dokun.</p><div class="row">${E.hintBtn('yuva')}${CR.back}</div>`},
 kulube:{dark:.08,sky:['#a8d0e0','#d8ecc8','#f8f0d8'],
  sound:()=>({drone:[146.8],ev:[['creak',3,6]]}),
  art:()=>sky+ground(700,'#8ac080')+`<path d="M120 700 V300 L300 200 L480 300 V700Z" fill="#8a6a4a" stroke="${INK}" stroke-width="3"/><rect x="220" y="420" width="160" height="280" fill="#6a4a3a" stroke="${INK}" stroke-width="3"/>`,
  ui:()=>{const s=S(),o=P(),st=s.st,ok=s.done.kilit;let u=`<rect x="190" y="300" width="220" height="80" rx="10" fill="#3a3a3a" stroke="${SUN}" stroke-width="2"/>`;
   rng(0,3).forEach(j=>u+=`<text x="${240+j*60}" y="352" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="34" fill="${ok?'#9ff3c0':SUN}">${ok?o.code[j]:st.kw[j]??'·'}</text>`);
   if(!ok){rng(0,10).forEach(d=>u+=tile(70+(d%5)*94,450+Math.floor(d/5)*66,86,56,String(d),{k:'kd:'+d,fs:26}));u+=tile(220,590,160,50,'Sil',{k:'kd:del',fs:16,ff:'Inter'})}
   return u},
  panel:()=>{const s=S();return s.done.kilit?`<h2>Bahçe kulübesi</h2><p>Kilit açıldı!</p>`:`<h2>Bahçe kulübesi</h2><p>Kulübenin kapısında üç rakamlı bir kilit. İçeriden bir kemirme sesi geliyor…</p><p>Parçaların üstündeki rakamlar: <b>${P().code.join(' · ')}</b></p>${CR.tip('Bulduğun parçalar bir sonraki adımı açar. Rakamları bulduğun sırayla gir.')}<div class="row">${CR.back}</div>`}},
 son:{noDark:1,sky:['#a8d8e8','#e8f8d8','#fffaf0'],
  sound:()=>({drone:[196,246.9,293.7],ev:[['bird',2,4]]}),
  art:()=>sky+ground(640,'#8ac080')+`<path d="M60 640 V380 L180 320 L300 380 V640Z" fill="#8a6a4a"/>`+CR.person('keci',260,700,1.4,'#5a4a3a')+`<path d="M330 640 l14 -20 l10 16" stroke="${CREAM}" stroke-width="4" fill="none"/>`+CR.person('nazim',430,800,1,'#4a5a4a',SUN)+CR.person('cirak',530,800,.95,'#4a5a4a',SUN),
  ui:()=>'',
  panel:()=>`<h2>Suçlu: Keçi Fındık</h2><p>Kulübenin içinde, ağzında yarım bir etiketle <b>keçi Fındık</b>! Etiketleri kemiren, saksıları deviren, levhalara boynuz atan oymuş. Öğretmen Nazım gülüyor: "Her bulmacanın arkasında bir iz vardı; sen hepsini topladın."</p>${CR.tip('Sıradaki derste parçalar bir <b>mektuba</b> dönüşecek ve <b>Defter</b>\'i öğreneceksin.')}<div class="row"><button class="btn pri" data-k="end">Bölümü bitir</button></div>`}
};

EK.add({...CR.base,
 id:'cirak2',title:'Çırak 2 · Harf Bahçesi',start:'map',scenes,requires:'cirak1',
 thumb:`<rect width="80" height="80" fill="#a8d8e8"/><rect y="50" width="80" height="30" fill="#8ac080"/>${plant(26,62,28)}${plant(52,62,20)}<circle cx="64" cy="16" r="8" fill="${SUN}"/>`,
 blurb:'Okul bahçesi darmadağın. Üç bulmacayı çöz, parçaları topla, suçluyu bul.',region:'Okul bahçesi',color:'#8ac080',dark:.06,
 noBook:1,cardMsg:'İpucu bulundu: ',
 badges:[{id:'bahcivan',n:'Bahçıvan',d:'Harf Bahçesi\'ni hiç hata yapmadan bitir.',g:'leaf',t:s=>!s.miss}],
 opening:[{art:`<rect width="300" height="170" fill="#a8d8e8"/><rect y="110" width="300" height="60" fill="#8ac080"/>${rng(0,5).map(i=>plant(40+i*55,130,30+i%3*10)).join('')}`,t:'Ertesi sabah okul bahçesine gelince gözlerine inanamıyorsun: <b>her şey karmakarışık</b>.'},
  {art:`<rect width="300" height="170" fill="#e0f0d0"/>${CR.person('nazim',150,168,.75,'#4a5a4a','#ffe08a')}`,t:'Öğretmen Nazım: "Bugünkü dersimiz <b>bulmaca</b>. Karışan her şeyi yerine koy. Her bulmaca sana bir <b>parça</b> verecek."'},
  {art:`<rect width="300" height="170" fill="#8a6a4a"/><rect x="110" y="50" width="80" height="80" rx="6" fill="#3a3a3a" stroke="${SUN}" stroke-width="2"/><text x="150" y="102" text-anchor="middle" font-family="Cinzel,serif" font-size="26" fill="${SUN}">? ? ?</text>`,t:'Bahçe kulübesinin kapısında üç rakamlı bir kilit var. İçeriden garip sesler geliyor…'}],
 fragments:['p1','p2','p3'],puzzles:['etiket','saksi','yuva','kilit'],letterFr:[],
 cards:{},questions:[],
 onEnter:n=>{if(['etiket','saksi','yuva'].includes(n))CR.coach('bulmaca','Bulmaca','Her yerde bir bulmaca var. Kuralı panelde okursun. Yanlış hamle biraz puan götürür, ama korkma: denemek serbest. Takılırsan <b>İpucu</b> düğmesine bas; bir ateş böceği harcar.')},
 secrets:{salyangoz2:{name:'Salyangoz',msg:'Çitin dibinde yavaş yavaş giden bir salyangoz.'}},
 ranks:[[600,'Usta Bahçıvan Çırak'],[-1e9,'Çalışkan Çırak']],
 endText:'Bahçe yeniden düzenli. Bulmacaları çözmeyi, ipucu almayı ve parçaları birleştirmeyi öğrendin.',
 teaser:'Fındık\'ın boynundaki çıngırakta bir mektup parçası takılı…',
 next:'Yırtık Mektup',
 generate(R){const o={};
  {const L=R.shuffle(EKL.filter((x,i,a)=>a.findIndex(y=>y[0]===x[0])===i)).slice(0,3);o.ek=L.map(([r,p,m,bad])=>({r,p,m,bank:R.shuffle([p,...bad])}))}
  {let h;do{h=R.shuffle([70,100,130,160,190]).slice(0,4)}while(h.every((v,i,a)=>!i||a[i-1]<v));o.sk={h}}
  {const pool=R.shuffle(HY.filter((x,i,a)=>a.findIndex(y=>y[1]===x[1])===i)).slice(0,3);o.yv={a:pool,b:R.shuffle(pool.map(x=>x[1]))}}
  o.code=rng(0,3).map(()=>1+R.int(9));
  return CR.ltr(R,o)},
 freshState:()=>({coach:{},eq:0,emiss:0,sq:[],ya:null,ym:[],yl:[],kw:[]}),
 letter:()=>['','',''],ink:()=>'',evidence:()=>'',
 hints:{etiket:o=>{const W=o.ek[Math.min(S().st.eq,o.ek.length-1)];return `${up(W.r)} + -${up(W.p)} = ${up(W.r+W.p)} (${W.m}).`},
  saksi:o=>{const ord=[...o.sk.h.keys()].sort((a,b)=>o.sk.h[a]-o.sk.h[b]);return `Soldan sayınca sıra: ${ord.map(i=>i+1+'.').join(', ')} saksı.`},
  yuva:o=>o.yv.a.map(([a,b])=>`${up(a)} → ${up(b)}`).join(', ')+'.'},
 actions:{et:eTap,sk:sTap,ya:i=>yTap('a',i),yb:i=>yTap('b',i),kd:kTap}
});
})();
