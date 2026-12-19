// Usta 3 · Lonca Arşivi, Dosya 3: Mühürlü Mektuplar. Kış postanesi.
// Elli yıl önce kar fırtınasında kaybolan posta çantası bulundu; dün gece içinden bir mektup çalındı.
// Bulmacalar: deyimler, sayı örüntüleri, hâl ekleri, domino zinciri; final: renkli mühürleri bulma (mühür kilidi).
(()=>{
const E=EK,SFX=E.SFX,K=E.kit,rng=K.rng,U=EK.usta;
const S=()=>E.S,P=()=>E.P;
const {INK,PARCH,GOLD,OX,TEAL}=U,SNOW='#dfe8f0';
const sky=`<rect width="600" height="800" fill="url(#sky)"/>`,tile=U.tile,back=U.back,bad=U.bad;
const V=['riza','melek','cevdet','nazli'],VN=['Postacı Rıza','Santral memuru Melek','Muhtar Cevdet','Öğretmen Nazlı'],VS=['Rıza','Melek','Cevdet','Nazlı'],VA=["Rıza'yı","Melek'i","Cevdet'i","Nazlı'yı"];
const TRACE=['posta çantasının deri tozu','santral kablosunun bakır talaşı','muhtarlık mührünün kırmızı mumu','tebeşir tozu'];
const CONF=['Vasiyet dedemin kardeşine yazılmıştı; okunsaydı tarlalar elimizden giderdi','O vasiyet açılsaydı annemin evi başkasına kalırdı','Vasiyet o araziyi köye bırakıyordu; ben araziyi çoktan sattım','Vasiyette babamın adı yoktu; kimse bilmesin istedim'];
const HIDES=['komur','kizak','istasyon','cesme'],HN={komur:'Kömür deposu',kizak:'Kızak ambarı',istasyon:'Tren istasyonu',cesme:'Donmuş çeşme'};
const HL={komur:'kömür deposunda',kizak:'kızak ambarında',istasyon:'tren istasyonunda',cesme:'donmuş çeşmenin dibinde'},HP={komur:'kömür deposu',kizak:'kızak ambarı',istasyon:'tren istasyonu',cesme:'donmuş çeşme'};
const head=['<path d="M-17 -112 H17 V-118 Q0 -128 -17 -118Z" fill="#1c2430"/><rect x="-19" y="-112" width="38" height="4" fill="#1c2430"/>','<path d="M-16 -104 Q-20 -86 -12 -80 M16 -104 Q20 -86 12 -80" stroke="#1c2430" stroke-width="5" fill="none"/>','<path d="M-14 -96 Q0 -88 14 -96" stroke="#1c2430" stroke-width="4" fill="none"/><path d="M-18 -114 H18 L12 -124 H-12Z" fill="#1c2430"/>','<rect x="-8" y="-126" width="16" height="10" rx="5" fill="#1c2430"/>'];

// ---------- deyimler ----------
const DEY=[['Kulak ___','vermek','dikkatle dinlemek',['atmak','çekmek','salmak']],['Ağzı ___ varmak','kulaklarına','çok sevinmek',['gözlerine','burnuna','dizlerine']],
 ['Pireyi ___ yapmak','deve','küçük bir şeyi çok büyütmek',['fil','at','öküz']],['Dört ___ beklemek','gözle','sabırsızlıkla beklemek',['elle','kolla','yolla']],
 ['Etekleri ___ çalmak','zil','çok sevinmek',['çan','davul','def']],['Kılı ___ yarmak','kırk','çok titiz davranmak',['on','yüz','bin']],
 ['Ateş ___','pahası','çok pahalı',['fiyatı','değeri','bedeli']],['Diken ___ oturmak','üstünde','tedirgin, huzursuz olmak',['altında','yanında','içinde']],
 ['Göze ___','girmek','birinin sevgisini kazanmak',['çıkmak','varmak','dolmak']],['Çam ___','devirmek','yerinde olmayan bir söz söylemek',['kesmek','dikmek','sökmek']],
 ['Ayvayı ___','yemek','kötü bir duruma düşmek',['soymak','toplamak','ezmek']],['Sudan ___','ucuz','çok ucuz',['hafif','temiz','soğuk']],
 ['Dut ___ bülbüle dönmek','yemiş','susup hiç konuşmamak',['görmüş','toplamış','bulmuş']],['Burnu ___ olmak','havada','kendini beğenmiş olmak',['yerde','ileride','açıkta']]];
function dyTap(i){const s=S(),o=P().dy,st=s.st;if(s.done.deyim)return;const Q=o[st.yq];if(+i!==Q.a)return bad('Anlamı oku: bu sözle deyim o anlama gelmez.'),E.renderUI();
 SFX.good();st.yq++;if(st.yq>=o.length){s.done.deyim=1;E.pts(100,300,300);E.gain(['p1'],'Postane müdürünün deyimlerle yazdığı günlük çözüldü: çantadaki tek önemli mektup bir vasiyetnameymiş!');E.card('gunluk',1);return E.render()}E.renderUI()}

// ---------- sayı örüntüleri ----------
function orTap(i){const s=S(),o=P().or,st=s.st;if(s.done.oruntu)return;const Q=o[st.oq];if(+i!==Q.a)return bad('Sayılar arasındaki farka, sonra farkların farkına bak. Bazen iki örüntü iç içedir.'),E.renderUI();
 SFX.good();st.oq++;if(st.oq>=o.length){s.done.oruntu=1;E.pts(100,300,300);E.gain(['p2'],`Kutu ${P().kn} açıldı. İçinde dün geceye ait bir teslim fişi var.`);E.card('kutu',1);return E.render()}E.renderUI()}

// ---------- hâl ekleri ----------
const HAL=[['belirtme','Belirtme (-i)'],['yonelme','Yönelme (-e)'],['bulunma','Bulunma (-de)'],['ayrilma','Ayrılma (-den)'],['ilgi','İlgi (-in)']];
const NOUNS=[['istasyonu','istasyona','istasyonda','istasyondan','istasyonun'],['köprüyü','köprüye','köprüde','köprüden','köprünün'],['fırını','fırına','fırında','fırından','fırının'],
 ['kasabayı','kasabaya','kasabada','kasabadan','kasabanın'],['okulu','okula','okulda','okuldan','okulun'],['sokağı','sokağa','sokakta','sokaktan','sokağın'],['çeşmeyi','çeşmeye','çeşmede','çeşmeden','çeşmenin'],['dükkânı','dükkâna','dükkânda','dükkândan','dükkânın']];
const HALT=[['Postacı ___ karanlıkta zor buldu.','Kızak ___ hiç durmadan geçti.'],['Arabacı atları ___ doğru sürdü.','Gece yarısı biri ___ yaklaştı.'],['Bütün gece ___ bir lamba yandı.','Kar ___ dizlere kadar yükseldi.'],['Sabaha karşı ___ bir çığlık duyuldu.','Arabacı ___ bir hafta sonra döndü.'],['___ kapısı kar yüzünden açılmadı.','___ penceresinde bir gölge vardı.']];
function hlTap(k){const s=S(),o=P().hl,st=s.st;if(s.done.hal)return;const Q=o[st.hq];if(k!==Q.k)return bad('Altı çizili kelimenin sonundaki eke bak: -i mi, -e mi, -de mi, -den mi, -in mi?'),E.renderUI();
 SFX.good();st.hq++;if(st.hq>=o.length){s.done.hal=1;E.pts(100,300,300);E.gain(['p3'],'Arabacının ifadesi doğru okundu.');E.card('adres',1);return E.render()}E.renderUI()}

// ---------- domino ----------
const pip=(x,y,n,c)=>{const P_={0:[],1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]}[n];return P_.map(([a,b])=>`<circle cx="${x+a*13}" cy="${y+b*13}" r="5" fill="${c}"/>`).join('')};
const dom=(x,y,a,b,o={})=>`<g ${o.k?`data-k="${o.k}" style="cursor:pointer"`:''}><rect x="${x}" y="${y}" width="120" height="56" rx="9" fill="${o.bg||'#f4f0e6'}" stroke="${o.st||INK}" stroke-width="${o.sw||2}"/><path d="M${x+60} ${y+8} V${y+48}" stroke="${INK}" stroke-width="2"/>${pip(x+30,y+28,a,INK)}${pip(x+90,y+28,b,INK)}</g>`;
function chainEnd(st){const c=st.ch;return c[c.length-1][1]}
function dmTap(i){const s=S(),o=P().dm[S().st.dr],st=s.st;if(s.done.domino)return;i=+i;if(st.used.includes(i))return;const [a,b]=o.pc[i],e=chainEnd(st);
 if(a!==e&&b!==e)return bad(`Bu taşta ${e} yok: zincirin ucuna yalnız ${e} ile başlayan taş eklenir.`),E.renderUI();
 st.ch.push(a===e?[a,b]:[b,a]);st.used.push(i);SFX.tone(320+st.ch.length*40,.08,'triangle',.05);
 if(st.used.length===o.pc.length){SFX.good();st.dr++;if(st.dr>=P().dm.length){s.done.domino=1;E.pts(100,300,300);E.card('domino');return E.render()}const n=P().dm[st.dr];st.ch=[n.s];st.used=[];E.toast('Zincir tamam! İkinci kutu.');return E.renderUI()}
 if(!o.pc.some((p,j)=>!st.used.includes(j)&&(p[0]===chainEnd(st)||p[1]===chainEnd(st))))E.toast('Çıkmaz! Son taşa dokunup geri al.');E.renderUI()}
function dmNext(pc,used,e){const go=(u,e)=>{if(u.length===pc.length)return true;for(let j=0;j<pc.length;j++){if(u.includes(j))continue;const p=pc[j];if(p[0]!==e&&p[1]!==e)continue;if(go([...u,j],p[0]===e?p[1]:p[0]))return true}return false};
 for(let j=0;j<pc.length;j++){if(used.includes(j))continue;const p=pc[j];if(p[0]!==e&&p[1]!==e)continue;if(go([...used,j],p[0]===e?p[1]:p[0]))return j}return null}
function dmUndo(){const s=S(),st=s.st;if(s.done.domino||!st.used.length)return;st.used.pop();st.ch.pop();SFX.click();E.renderUI()}

// ---------- final: mühür kilidi ----------
const MC=[['#c83a3a','kırmızı'],['#3a6ac8','mavi'],['#3a9a5a','yeşil'],['#e0b830','sarı'],['#8a4ab8','mor'],['#f0f0f0','beyaz']],NS=4,MAXT=8;
const fb=(g,c)=>{let b=0,w=0;g.forEach((x,i)=>{if(x===c[i])b++;else if(c.includes(x))w++});return [b,w]};
const seal=(x,y,r,c,o={})=>`<g ${o.k?`data-k="${o.k}" style="cursor:pointer"`:''}><circle cx="${x}" cy="${y}" r="${r}" fill="${c==null?'#3a3430':MC[c][0]}" stroke="${o.sel?GOLD:INK}" stroke-width="${o.sel?4:2}"/>${c==null?`<text x="${x}" y="${y+6}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="${r*.8}" fill="#8a7a6a">?</text>`:`<circle cx="${x}" cy="${y}" r="${r*.55}" fill="none" stroke="#0004" stroke-width="2"/>`}</g>`;
function mmSlot(i){const s=S(),st=s.st;if(s.done.final)return;st.ms=+i;SFX.click();E.renderUI()}
function mmCol(c){const s=S(),st=s.st;if(s.done.final)return;c=+c;const j=st.mg.indexOf(c);if(j>=0&&j!==st.ms)st.mg[j]=null;st.mg[st.ms]=c;const nx=st.mg.indexOf(null);if(nx>=0)st.ms=nx;SFX.tone(300+c*40,.08,'sine',.05);E.renderUI()}
function mmTry(){const s=S(),st=s.st,o=P().mm;if(s.done.final)return;if(st.mg.some(x=>x==null)){E.toast('Dört yuvayı da doldur.');return}
 const r=fb(st.mg,o);st.mh.push([[...st.mg],r]);if(st.mh.length>MAXT){E.pts(-U.PEN,300,600)}
 if(r[0]===NS){s.done.final=1;E.pts(100,300,400);SFX.good();E.render();setTimeout(()=>E.go('son'),1600);return}
 SFX.tone(200+r[0]*80,.2,'triangle',.05);if(st.mh.length>=MAXT)E.toast(`${MAXT} denemeyi geçtin: her yeni deneme −${U.PEN}.`);E.renderUI();E.panel()}

const PL=[['deyim','Müdürün günlüğü',150,300],['oruntu','Posta kutuları',450,300],['hal','Arabacının ifadesi',150,520],['domino','Bekleme salonu',450,520]];
const T=U.talk(VS,VN,VA,['Postanedeydim, çantayı ben teslim aldım ve kilitledim.','Santralde nöbetteydim; hatlar kardan kopuktu.','Muhtarlıkta kar küreme ekibini topluyordum.','Okulda sobayı yaktım, sabaha kadar kaldım.'],
 [{id:'pul',q:'Çantada ne vardı?',a:'Mektuplar ve pullar. O zamanın pulları şimdi servet eder, bilen bilir.',card:'pul'},{id:'hat',q:'O gece telefon çaldı mı?',a:'Hatlar kardan kopuktu. Kimse kimseyi arayamazdı; ben de kimseyi aramadım.'},
  {id:'ask',q:'Mektuplar kime yazılmıştı?',a:"Çoğu askerden gelen mektuplardı. Nazlı Hanım'ın teyzesi nişanlısından mektup beklermiş, öyle derler.",card:'ask'},{id:'araba',q:'Posta arabasına ne olmuştu?',a:'Elli yıl önce kar fırtınasında kayboldu. Arabacı bir hafta sonra döndü ama çanta bulunamadı. Geçen hafta kar eriyince yol kenarında çıktı.'}],k=>HP[k],'postanenin arka kapısında fısıldaşıyordu');

const ZONES=[
 {t:'Postane sokağı',art:()=>`${rng(0,6).map(i=>`<path d="M${i*104} 800 V560 L${i*104+50} 500 L${i*104+100} 560 V800Z" fill="#1a1824"/><path d="M${i*104-4} 562 L${i*104+50} 500 L${i*104+104} 562" stroke="${SNOW}" stroke-width="7" fill="none"/><rect x="${i*104+36}" y="600" width="26" height="30" fill="#ffd27a" opacity=".55"/>`).join('')}${[100,500].map(x=>`<path d="M${x} 800 V420" stroke="#101018" stroke-width="7"/><circle cx="${x}" cy="414" r="12" fill="#ffe0a0"/><circle cx="${x}" cy="414" r="40" fill="#ffe0a0" opacity=".15"/>`).join('')}${rng(0,50).map(i=>`<circle cx="${(i*97)%600}" cy="${260+(i*53)%540}" r="${1+i%3}" fill="#fff" opacity=".6"/>`).join('')}`},
 {t:'İstasyon yolu',art:()=>`<path d="M0 520 H600 V800 H0Z" fill="${SNOW}" opacity=".7"/><path d="M180 800 L292 520 M420 800 L308 520" stroke="#3a3a44" stroke-width="6"/>${rng(0,9).map(i=>{const y=800-i*32,w=260-i*28;return `<path d="M${300-w/2} ${y} H${300+w/2}" stroke="#5a4a3a" stroke-width="${8-i*.7}"/>`}).join('')}${rng(0,5).map(i=>`<path d="M${60+i*30} ${800-i*60} V${640-i*60}" stroke="#1a1824" stroke-width="${6-i}"/><path d="M${45+i*30} ${650-i*60} H${75+i*30}" stroke="#1a1824" stroke-width="3"/>`).join('')}<rect x="420" y="430" width="140" height="90" fill="#1a1824"/><path d="M410 430 L490 390 L570 430Z" fill="#101018"/>`},
 {t:'Kar fırtınası',art:()=>`<rect width="600" height="800" fill="#c8d4e0" opacity=".25"/>${rng(0,14).map(i=>`<path d="M-50 ${250+i*42} Q150 ${230+i*42} 300 ${260+i*42} T650 ${245+i*42}" stroke="#fff" stroke-width="${2+i%3}" fill="none" opacity=".35"/>`).join('')}<path d="M0 640 Q300 600 600 650 V800 H0Z" fill="${SNOW}" opacity=".8"/>`}];
const scenes={
 map:{dark:.22,sky:['#4a4a7a','#9a7aa0','#e8b0a8'],
  sound:()=>({drone:[98,146.8],ev:[['creak',4,8],['bell',14,24]]}),
  hid:()=>[U.iz(),{id:'kardan',x:60,y:620,kind:'secret',art:`<g transform="translate(60,620)"><circle cy="10" r="16" fill="${SNOW}"/><circle cy="-14" r="11" fill="${SNOW}"/><path d="M0 -14 l10 3 l-10 2Z" fill="#e08a3a"/></g>`},{id:'yagu5',x:540,y:770,kind:'oil',art:K.oil(540,770)}],
  art:()=>sky+rng(0,40).map(i=>`<circle cx="${(i*137)%600}" cy="${(i*89)%640}" r="${1+i%3}" fill="#fff" opacity=".5"/>`).join('')+`<path d="M0 640 Q300 600 600 640 V800 H0Z" fill="${SNOW}" opacity=".85"/><g transform="translate(300,170)"><rect x="-70" y="-40" width="140" height="70" fill="#2a2030"/><path d="M-84 -40 L0 -92 L84 -40Z" fill="#1a1420"/><rect x="-14" y="-4" width="28" height="34" fill="#ffd27a" opacity=".7"/></g>`,
  ui:U.mapUI(PL,HN),
  panel:U.mapPanel('Kış postanesi',PL,T,'Elli yıl önce kar fırtınasında kaybolan posta çantası geçen hafta bulundu; mektuplar hâlâ <b>mühürlü</b>. Dün gece çanta açılmış, içinden <b>tek bir mektup</b> çalınmış.',HL)},
 deyim:{dark:.14,sky:['#5a5070','#7a6a8a','#a08aa4'],sound:()=>({ev:[['tick',1,1]]}),
  hid:()=>[{id:'mavipul',x:540,y:220,kind:'secret',lens:'mavi',art:`<g transform="translate(540,220)"><rect x="-14" y="-18" width="28" height="36" fill="#7ab0ff" stroke="#fff" stroke-dasharray="3 2"/><circle r="7" fill="#fff" opacity=".8"/></g>`}],
  art:()=>sky+`<rect x="40" y="200" width="520" height="250" rx="8" fill="${PARCH}" stroke="#8a6a4a" stroke-width="3"/>`,
  ui:()=>{const s=S(),o=P().dy,st=s.st;if(s.done.deyim)return `<foreignObject x="70" y="230" width="460" height="200"><div xmlns="http://www.w3.org/1999/xhtml" style="font:italic 21px/1.4 Georgia,serif;color:${INK};text-align:center">"Çantada bir tek mektup değerliydi: kasabanın eski ağasının <b>vasiyetnamesi</b>."</div></foreignObject>`;
   const Q=o[st.yq],[t]=Q.d;let u=`<text x="300" y="280" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="32" fill="${INK}">${t.replace('___','<tspan fill="'+OX+'">_____</tspan>')}</text><foreignObject x="70" y="310" width="460" height="80"><div xmlns="http://www.w3.org/1999/xhtml" style="font:italic 20px/1.35 Georgia,serif;color:${TEAL};text-align:center">"${Q.d[2]}"</div></foreignObject><text x="300" y="430" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${INK}">${st.yq+1}/${o.length}</text>`;
   Q.opt.forEach((w,i)=>u+=tile(40+(i%2)*270,490+Math.floor(i/2)*84,250,68,w,{k:'dy:'+i,fs:21,ff:'Georgia'}));return u},
  panel:()=>S().done.deyim?`<h2>Müdürün günlüğü</h2><p>Eski postane müdürü günlüğünü deyimlerle şifrelemiş. Çözülünce: çantadaki tek değerli mektup kasabanın eski ağasının <b>vasiyetnamesi</b>.</p><div class="row">${back}</div>`:
   `<h2>Müdürün günlüğü</h2><p>Müdür günlüğünü yarım deyimlerle yazmış. Her satırda deyimin anlamı verili; boşluğa gelen kelimeyi seç. Usta dosyası: yanlış −${U.PEN}.</p><div class="row">${E.hintBtn('deyim')}${back}</div>`},
 oruntu:{dark:.14,sky:['#5a5070','#7a6a8a','#a08aa4'],sound:()=>({ev:[['tick',2,4]]}),
  hid:()=>[{id:'eldiven',x:70,y:740,kind:'secret',art:`<g transform="translate(70,740)"><path d="M-12 12 V-6 Q-12 -16 -4 -16 V-22 Q0 -26 4 -22 V-16 Q12 -16 12 -6 V12Z" fill="#a04a3a"/></g>`}],
  art:()=>sky+rng(0,12).map(i=>`<rect x="${60+(i%4)*125}" y="${200+Math.floor(i/4)*60}" width="110" height="50" rx="4" fill="#5a4a3a" stroke="#8a6a4a"/><circle cx="${150+(i%4)*125}" cy="${225+Math.floor(i/4)*60}" r="4" fill="${GOLD}"/>`).join(''),
  ui:()=>{const s=S(),o=P().or,st=s.st;if(s.done.oruntu)return `<rect x="150" y="390" width="300" height="70" rx="8" fill="${PARCH}" stroke="${GOLD}" stroke-width="3"/><text x="300" y="436" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="26" fill="${INK}">KUTU ${P().kn} ✓</text>`;
   const Q=o[st.oq];let u=`<rect x="30" y="390" width="540" height="90" rx="10" fill="${PARCH}" stroke="#8a6a4a" stroke-width="2"/><text x="300" y="448" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="30" fill="${INK}">${Q.s.join(',  ')},  <tspan fill="${OX}">?</tspan></text><text x="300" y="512" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${PARCH}">${st.oq+1}/${o.length} · Sıradaki kutu numarası?</text>`;
   Q.opt.forEach((n,i)=>u+=tile(40+(i%2)*270,540+Math.floor(i/2)*84,250,68,String(n),{k:'or:'+i,fs:26,ff:'Georgia'}));return u},
  panel:()=>S().done.oruntu?`<h2>Posta kutuları</h2><p>Kutu ${P().kn}: içinde dün geceye ait bir teslim fişi. Fişin altındaki imza belli.</p><div class="row">${back}</div>`:
   `<h2>Posta kutuları</h2><p>Kutuların numaraları bir düzene göre dizilmiş; çalınan mektubun teslim fişi bu düzenin sonundaki kutuda. Her dizide <b>sıradaki sayıyı</b> bul.</p><div class="row">${E.hintBtn('oruntu')}${back}</div>`},
 hal:{dark:.16,sky:['#504a6a','#706484','#94849e'],sound:()=>({drone:[110,164.8],ev:[['creak',5,9]]}),
  hid:()=>[{id:'yagu6',x:540,y:760,kind:'oil',art:K.oil(540,760)}],
  art:()=>sky+`<rect x="40" y="200" width="520" height="230" rx="8" fill="${PARCH}" stroke="#8a6a4a" stroke-width="3"/>`,
  ui:()=>{const s=S(),o=P().hl,st=s.st;if(s.done.hal)return `<foreignObject x="70" y="230" width="460" height="180"><div xmlns="http://www.w3.org/1999/xhtml" style="font:italic 20px/1.4 Georgia,serif;color:${INK};text-align:center">"Çantayı yol kenarına ben gömmedim; kar gömdü. Ama o gece biri çantayı arıyordu."</div></foreignObject>`;
   const Q=o[st.hq],[a,b]=Q.t.split('___');let u=`<foreignObject x="70" y="240" width="460" height="140"><div xmlns="http://www.w3.org/1999/xhtml" style="font:22px/1.45 Georgia,serif;color:${INK};text-align:center">${a}<u style="color:${OX};font-weight:700">${Q.w}</u>${b}</div></foreignObject><text x="300" y="410" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${INK}">${st.hq+1}/${o.length} · Altı çizili kelime hangi hâlde?</text>`;
   HAL.forEach(([k,n],i)=>u+=tile(i<4?40+(i%2)*270:175,470+Math.floor(i/2)*84,250,68,n,{k:'hl:'+k,fs:19,ff:'Inter'}));return u},
  panel:()=>S().done.hal?`<h2>Arabacının ifadesi</h2><p>Elli yıllık ifade sonunda doğru okundu: "O gece biri çantayı arıyordu." Defterin arasında bir adres kâğıdı.</p><div class="row">${back}</div>`:
   `<h2>Arabacının ifadesi</h2><p>Arabacının elli yıl önce verdiği ifade, eklerinden okunmazsa karışık görünüyor. Altı çizili kelimenin <b>hâl ekini</b> seç.</p><div class="row">${E.hintBtn('hal')}${back}</div>`},
 domino:{dark:.16,sky:['#604a50','#80646a','#a08488'],sound:()=>({drone:[98,130.8],ev:[['tick',3,6]]}),
  hid:()=>[{id:'bilet',x:540,y:180,kind:'secret',art:`<g transform="translate(540,180)"><rect x="-20" y="-11" width="40" height="22" fill="#e8d0a0" stroke="${INK}"/><path d="M-8 -11 V11" stroke="${INK}" stroke-dasharray="2 2"/></g>`}],
  art:()=>sky+`<rect x="20" y="190" width="560" height="560" rx="14" fill="#2a4a3a" stroke="#5a4a3a" stroke-width="8"/>`,
  ui:()=>{const s=S(),st=s.st;if(s.done.domino)return `<foreignObject x="60" y="300" width="480" height="200"><div xmlns="http://www.w3.org/1999/xhtml" style="font:italic 21px/1.4 Georgia,serif;color:${PARCH};text-align:center">İkinci kutunun dibinde bir not: <b>"Mektubu ${HL[P().hide]} sakladım; kar kalkınca alacağım."</b></div></foreignObject>`;
   const o=P().dm[st.dr];let u=`<text x="300" y="226" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${PARCH}">Zincir (${st.dr+1}/${P().dm.length}) · son taşa dokun: geri al</text>`;
   st.ch.forEach(([a,b],j)=>{const x=40+(j%4)*132,y=244+Math.floor(j/4)*70,last=j===st.ch.length-1&&j>0;u+=dom(x,y,a,b,{bg:j===0?'#e8d8a8':'#f4f0e6',st:last?GOLD:INK,sw:last?4:2,k:last?'dmu':null})});
   u+=`<text x="300" y="470" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${PARCH}">Taşlar · ucu ${chainEnd(st)}</text>`;
   o.pc.forEach(([a,b],i)=>{if(st.used.includes(i))return;u+=dom(40+(i%4)*132,490+Math.floor(i/4)*76,a,b,{k:'dm:'+i})});return u},
  panel:()=>S().done.domino?`<h2>Bekleme salonu</h2><p>İki domino kutusu da tamam. İkinci kutunun dibindeki not: <i>"Mektubu ${HL[P().hide]} sakladım."</i></p><div class="row">${back}</div>`:
   `<h2>Bekleme salonu</h2><p>Masada iki kilitli domino kutusu. Kilit, taşların hepsi tek bir <b>zincire</b> dizilince açılır: yan yana gelen yarılar aynı sayıda olmalı. Taşa dokun, zincirin ucuna eklensin; çıkmaza girersen son taşa dokunup geri al.</p><div class="row">${E.hintBtn('domino')}${back}</div>`},
 raf:{dark:.3,sky:['#2a2a44','#3a3a58','#4e4c6c'],sound:()=>({drone:[82.4,110],ev:[['creak',3,6]]}),
  art:()=>sky+`<rect x="60" y="190" width="480" height="150" rx="12" fill="#5a3a2a" stroke="#2a1a10" stroke-width="5"/><rect x="60" y="190" width="480" height="30" fill="#4a2a1a"/>`,
  ui:()=>{const s=S(),st=s.st;let u='';rng(0,NS).forEach(i=>u+=seal(150+i*100,280,34,st.mg[i],{k:s.done.final?null:'ms:'+i,sel:!s.done.final&&st.ms===i}));
   if(!s.done.final){MC.forEach(([c],i)=>u+=seal(75+i*90,385,28,i,{k:'mc:'+i}));u+=tile(200,430,200,54,'Mühürle',{k:'mtry',fs:20,ff:'Inter'})}
   st.mh.slice(-7).forEach(([g,[b,w]],j)=>{const y=520+j*38,n=st.mh.length-Math.min(7,st.mh.length)+j+1;u+=`<text x="60" y="${y+7}" font-family="Inter" font-weight="700" font-size="15" fill="${PARCH}">${n}.</text>`+g.map((c,i)=>seal(120+i*44,y,15,c)).join('')+`<text x="320" y="${y+7}" font-family="Inter" font-weight="800" font-size="16" fill="#9fe0a8">● ${b} yerinde</text><text x="450" y="${y+7}" font-family="Inter" font-weight="800" font-size="16" fill="#f0d080">○ ${w} yeri yanlış</text>`});return u},
  panel:()=>{const s=S();return `<h2>${HN[P().hide]}</h2><p>Mektup burada, mühürlü bir sandığın içinde. Sandığın dört yuvasına doğru renkte mühürleri basmalısın; her renk en fazla bir kez. Her denemede sandık söyler: <b>●</b> kaç mühür doğru yerde, <b>○</b> kaçının rengi var ama yeri yanlış.</p><p class="muted">Deneme: ${s.st.mh.length}/${MAXT}</p><div class="row">${E.hintBtn('final')}</div>`}},
 son:{noDark:1,sky:['#3a4a5c','#8aa0b8','#e0d8c8'],sound:()=>({drone:[130.8,164.8,196],ev:[['bell',3,5]]}),
  art:()=>sky+`<path d="M0 600 Q300 560 600 600 V800 H0Z" fill="${SNOW}"/>`+U.person(140,800,.95,OX,head[P().c])+rng(0,4).filter(i=>i!==P().c).map((i,j)=>U.person(300+j*90,800,.8,'#8a7a6a',head[i])).join(''),ui:()=>'',
  panel:()=>{const o=P();return `<h2>Açılmamış mektup</h2><p>Sandık açıldı: mühürlü zarfın üstünde elli yıllık bir adres. <b>${VN[o.c]}</b> başını eğiyor: "${CONF[o.c]}."</p><p>Vasiyetnamenin son satırı herkesi şaşırtıyor: <i>"Bu mektubu açan, haritacının kayıp haritasını da bulsun; mirasım ondadır."</i></p><div class="row"><button class="btn pri" data-k="end">Dosyayı kapat</button></div>`}}
};

const CARDS_={...U.cards(V,VS,VA,k=>HP[k],'postanenin arka kapısında fısıldaşıyordu'),
 iz:{t:'Çantadaki iz',x:o=>`Posta çantasının kopçasında, kırmızı ışıkta: ${TRACE[o.c]}.`,src:'Harita (kırmızı cam)',sup:{q1:o=>V[o.c]}},
 kutu:{t:'Teslim fişi',x:o=>`Kutu ${o.kn}: "Dün gece 23.40, çanta açıldı." Altında ${VN[o.c]} imzası.`,src:'Posta kutuları',sup:{q1:o=>V[o.c]}},
 gunluk:{t:'Müdürün günlüğü',x:'"Çantada bir tek mektup değerliydi: eski ağanın vasiyetnamesi."',src:'Müdürün günlüğü',sup:{q2:'miras'}},
 mektup:{t:'Buruşuk not',x:'"Bu çanta açılırsa her şey ortaya çıkar. Vasiyetnameyi aldım."',src:'Defter',sup:{q2:'miras'}},
 adres:{t:'Arabacının ifadesi',x:'"O gece biri çantayı arıyordu." Arka yüzde bir adres çizimi var.',src:'Arabacının ifadesi'},
 domino:{t:'Domino kutusundaki not',x:o=>`"Mektubu ${HL[o.hide]} sakladım; kar kalkınca alacağım."`,src:'Bekleme salonu',sup:{q3:o=>o.hide}},
 murekkep:{t:'Görünmez satır',x:o=>`Notun altında mavi ışıkta: "${HN[o.hide]}."`,src:'Defter (mavi cam)',sup:{q3:o=>o.hide}},
 pul:{t:'Değerli pullar',x:'Rıza: "O zamanın pulları şimdi servet eder."',src:'Postacı Rıza',sup:{q2:'para'}},
 ask:{t:'Beklenen mektup',x:'Cevdet: "Nazlı Hanım\'ın teyzesi nişanlısından mektup beklermiş."',src:'Muhtar Cevdet',sup:{q2:'ask'}}};
const QUESTIONS=[
 {id:'q1',q:'Mektubu çantadan kim aldı?',need:3,opts:()=>V.map((k,i)=>[k,VN[i]]),answer:o=>V[o.c],ok:'Doğru. Üç kanıt aynı kişiyi gösteriyor.',wrong:()=>'Çantada kimin izi var, fişi kim imzaladı, tanık kimi duydu?'},
 {id:'q2',q:'Neden?',need:2,opts:()=>[['miras','Vasiyetnameyi gizlemek'],['para','Değerli pulları satmak'],['ask','Bir aşk mektubunu saklamak'],['merak','Sadece merak etti']],answer:()=>'miras',ok:'Doğru. Vasiyetname açılsaydı biri kaybedecekti.',
  wrong:a=>({para:'Pulları kim anlattı? Çantada pul eksik değil.',ask:'Bu bir dedikodu; mektubu alanın kendi notuna bak.',merak:'Meraktan alınan mektup saklanmaz.'})[a]},
 {id:'q3',q:'Mektup nerede?',need:2,opts:()=>HIDES.map(k=>[k,HN[k]]),answer:o=>o.hide,ok:'Yer belli. Atlasın son sayfasındaki kapıya dokun.',wrong:()=>'Gece görülen ışık mı, saklayanın kendi notu mu?'}];

// örüntü üretimi
function mkSeq(R,kind){const L=5;let s;
 if(kind===0){const a=2+R.int(20),d=3+R.int(9);s=rng(0,L+1).map(i=>a+d*i)}
 else if(kind===1){const a=1+R.int(4),r=2+R.int(2);s=rng(0,L+1).map(i=>a*r**i)}
 else if(kind===2){const a=1+R.int(10),d=1+R.int(3);s=[a];for(let i=1;i<=L;i++)s.push(s[i-1]+d*i)}
 else if(kind===3){const a=1+R.int(5),b=2+R.int(5);s=[a,b];while(s.length<=L)s.push(s[s.length-1]+s[s.length-2])}
 else if(kind===4){const c=R.int(6);s=rng(1,L+2).map(i=>i*i+c)}
 else {const a=5+R.int(20),p=2+R.int(6),q=-(1+R.int(4));s=[a];for(let i=1;i<=L;i++)s.push(s[i-1]+(i%2?p:q))}
 return s}

EK.add(U.make({ground:'#1c1a2c',...U.base,PL,HN,zones:ZONES,gate:'denge',mark:'zarf',crea:'kurt',
 id:'usta3',title:'Usta 3 · Mühürlü Mektuplar',scenes,requires:'usta2',
 thumb:`<rect width="80" height="80" fill="#8a72a0"/><path d="M0 62 Q40 54 80 62 V80 H0Z" fill="${SNOW}"/><rect x="18" y="22" width="44" height="30" fill="${PARCH}" stroke="#1c2430"/><path d="M18 22 L40 40 L62 22" stroke="#1c2430" fill="none"/><circle cx="40" cy="42" r="7" fill="#c83a3a"/>`,
 blurb:'Lonca Arşivi, üçüncü dosya. Elli yıl önce kar fırtınasında kaybolan posta çantası bulundu. Dün gece içinden tek bir mektup çalındı.',
 region:'Kış postanesi, alacakaranlık',color:'#5a7a9a',dark:.22,
 badges:[{id:'muhurcu',n:'Mühürcü',d:'Mühürlü Mektuplar\'da sandığı en fazla 6 denemede aç.',g:'check',t:s=>s.st.mh.length<=6}],
 opening:[{art:`<rect width="300" height="170" fill="#101828"/>${rng(0,30).map(i=>`<circle cx="${(i*73)%300}" cy="${(i*41)%170}" r="1.5" fill="#fff" opacity=".6"/>`).join('')}<rect x="100" y="70" width="100" height="70" fill="#5a3a2a"/><path d="M100 70 Q150 40 200 70" stroke="${GOLD}" stroke-width="3" fill="none"/>`,t:'Elli yıl önce bir kar fırtınasında kasabanın <b>posta arabası</b> kayboldu. Arabacı bir hafta sonra döndü; posta çantası hiç bulunamadı.'},
  {art:`<rect width="300" height="170" fill="#1c2a40"/><rect x="80" y="50" width="140" height="90" fill="${PARCH}" stroke="#000"/><path d="M80 50 L150 100 L220 50" stroke="#000" fill="none"/><circle cx="150" cy="104" r="12" fill="#c83a3a"/>`,t:'Geçen hafta kar eriyince çanta yol kenarında çıktı. Mektuplar hâlâ <b>mühürlü</b>. Postaneye kilitlendi; dün gece biri açmış ve <b>tek bir mektup</b> almış.'},
  {art:`<rect width="300" height="170" fill="#1c2a40"/>${rng(0,4).map(i=>U.person(60+i*60,168,.55,'#e8dcc0',head[i])).join('')}`,t:'Postanenin anahtarına ulaşabilen dört kişi var. Hepsi o geceyi farklı anlatıyor.'}],
 puzzles:['deyim','oruntu','hal','domino','q1','q2','q3','final'],letterTitle:'Buruşuk not',
 cards:CARDS_,questions:QUESTIONS,
 secrets:{kardan:{name:'Kardan adam',msg:'Postanenin önünde birinin yaptığı kardan adam.'},mavipul:{name:'Mavi pul',msg:'Mavi ışıkta günlüğün kapağında elli yıllık bir pul.'},eldiven:{name:'Kayıp eldiven',msg:'Arabacının eldiveni: +1 ateş böceği.',reward:s=>s.ff+=1},bilet:{name:'Tren bileti',msg:'Hiç kullanılmamış bir tren bileti.'}},
 ranks:[[1400,'Lonca Ustası'],[950,'Usta Fenerci'],[-1e9,'Arşiv Kalfası']],
 choices:{q:o=>`Elli yıllık vasiyetname elinde. <b>${VN[o.c]}</b> onu saklamıştı; şimdi mektubun nasıl yerine ulaşacağına sen karar vereceksin.`,
  opts:[{k:'posta',n:'Postayla gönder',d:'Elli yıl gecikmiş bir damga, doğru adrese.',h:'Elli yıllık damga',t:o=>`Postane açılır açılmaz mektubu tarttın, eski pulun yanına yeni bir pul yapıştırdın. Ertesi sabah zarf sahibinin kapısındaydı. ${VN[o.c]} o gün postaneye gelmedi.`},
   {k:'oku',n:'Meydanda oku',d:'Vasiyet bütün köyün önünde okunsun.',h:'Köy meydanı',t:o=>`Karın altındaki meydanda vasiyetnameyi yüksek sesle okudun. Kimse konuşmadı. Son satıra gelince herkes sana döndü: kayıp harita.`},
   {k:'birlikte',n:'Birlikte götürün',d:'Saklayan da mektubu sahibine seninle götürsün.',h:'İki kişilik yol',t:o=>`${VN[o.c]} zarfı titreyen elleriyle taşıdı. Kapıyı açan yaşlı kadın önce mektuba, sonra ona baktı ve içeri buyur etti. Uzun bir gece oldu.`}]},
 endText:'Elli yıllık dosya kapandı: çalınan mektup bir vasiyetnameydi ve sonunda sahibine ulaştı.',
 teaser:'Arşivde dördüncü dosyanın içinde yırtık bir harita parçası var. Kapağında: "Haritacının mirası."',
 generate(R){const o={};o.c=R.int(4);o.hide=R.pick(HIDES);o.yan=R.pick(HIDES.filter(h=>h!==o.hide));o.izp=R.pick(U.IZP);
  // deyimler
  o.dy=R.shuffle(DEY).slice(0,5).map(d=>{const opt=R.shuffle([d[1],...d[3]]);return {d,opt,a:opt.indexOf(d[1])}});
  // örüntüler
  {const kinds=R.shuffle([0,1,2,3,4,5]).slice(0,4);o.or=kinds.map(kd=>{const s=mkSeq(R,kd),ans=s.pop(),last=s[s.length-1],dlt=s[s.length-1]-s[s.length-2];
   const pool=[...new Set([ans+1,ans-1,last+dlt,ans+2,ans-2,last*2,ans+dlt].filter(x=>x>0&&x!==ans))];const opt=R.shuffle([ans,...R.shuffle(pool).slice(0,3)]);return {s,opt,a:opt.indexOf(ans)}});o.kn=o.or[3].opt[o.or[3].a]}
  // hâl ekleri: her hâlden en az biri, 6 cümle
  {const ks=[0,1,2,3,4,R.int(5)],ns=R.shuffle(NOUNS);o.hl=R.shuffle(ks.map((k,i)=>{const w=ns[i%ns.length][k];let t=R.pick(HALT[k]);if(t.startsWith('___'))return {t,w:w[0].toLocaleUpperCase('tr')+w.slice(1),k:HAL[k][0]};return {t,w,k:HAL[k][0]}}))}
  // domino: iki zincir (5 ve 7 taş + başlangıç)
  o.dm=[6,8].map(n=>{for(;;){const v=[R.int(7)];const used=new Set();let ok=true;for(let i=0;i<n;i++){const opts=rng(0,7).filter(x=>!used.has(Math.min(v[i],x)+','+Math.max(v[i],x)));if(!opts.length){ok=false;break}const x=R.pick(opts);used.add(Math.min(v[i],x)+','+Math.max(v[i],x));v.push(x)}
   if(!ok)continue;const pcs=rng(0,n).map(i=>[v[i],v[i+1]]);const s=pcs[0];const pc=R.shuffle(pcs.slice(1)).map(p=>R.int(2)?[p[1],p[0]]:p);
   // en az bir çıkmaz olasılığı: uçta birden çok seçenek olsun
   const amb=pc.filter(p=>p[0]===s[1]||p[1]===s[1]).length;if(n===8&&amb<2)continue;return {s,pc,path:v}}});
  // mühür kilidi
  o.mm=R.shuffle([0,1,2,3,4,5]).slice(0,NS);
  return U.ltr(R,o)},
 freshState:o=>({yq:0,oq:0,hq:0,dr:0,ch:[o.dm[0].s],used:[],ms:0,mg:[null,null,null,null],mh:[],asked:{}}),
 letter:()=>['"Bu çanta açılırsa her şey ortaya çıkar."','"Vasiyetnameyi çantadan aldım."','"Kar kalkana kadar saklayacağım."'],
 ink:o=>`${HN[o.hide]}.`,
 evidence:(o,s)=>`<h3>Posta kutusu</h3><p>${s.done.oruntu?`Teslim fişi ${o.kn} numaralı kutudaydı.`:'<span class="muted">Henüz çözülmedi.</span>'}</p>`,
 hints:{deyim:o=>{const Q=o.dy[Math.min(S().st.yq,4)];return `${Q.d[0].replace('___',Q.d[1])}: ${Q.d[2]}.`},
  oruntu:o=>{const Q=o.or[Math.min(S().st.oq,3)];return `Cevap: ${Q.opt[Q.a]}. Ardışık sayıların farkını yaz; farklar da bir düzen kurar.`},
  hal:o=>{const Q=o.hl[Math.min(S().st.hq,5)];return `"${Q.w}": ${HAL.find(x=>x[0]===Q.k)[1]}.`},
  domino:o=>{const st=S().st;if(st.dr>1)return 'Bitti.';const D=o.dm[st.dr],e=chainEnd(st);const nx=dmNext(D.pc,st.used,e);if(nx==null)return 'Bu zincir çıkmaza gidiyor: son taşa dokunup geri al.';const p=D.pc[nx];return `Sıradaki taş: ${p[0]===e?p[0]+' | '+p[1]:p[1]+' | '+p[0]}.`},
  final:o=>{const st=S().st;let i=st.mg.findIndex((x,j)=>x!==o.mm[j]);if(i<0)i=0;return `${i+1}. yuvanın mührü ${MC[o.mm[i]][1]}.`},
  pano:'Kim için üç kanıt: çantadaki iz (kırmızı cam), teslim fişi ve tanığın duyduğu fısıltı. Neden için müdürün günlüğü ve buruşuk not. Nerede için domino kutusundaki not ve görünmez satır. Pullar, beklenen mektup ve gece ışığı yanıltabilir.'},
 actions:{dy:dyTap,or:orTap,hl:hlTap,dm:dmTap,dmu:dmUndo,ms:mmSlot,mc:mmCol,mtry:mmTry,
  hideout:()=>{if(!U.qs())return;E.go('raf');setTimeout(()=>E.toast(`${HN[P().hide]}… Mühürlü bir sandık!`),700)},
  talk:b=>K.talk(+b,T),ask:b=>K.ask(b,T)}
}));
})();
