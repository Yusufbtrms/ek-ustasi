// Vaka 5: Rasathane. Karlı dağda şafak: açık buz mavisi, gümüş ve yumuşak altın tonları.
// Harita bir teleskop görüşü: oklarla dağı tarayıp mercekte görünen yere girilir. Sahnelere girişte teleskop diyaframı açılır.
(()=>{
const E=EK,SFX=E.SFX;
const S=()=>E.S,P=()=>E.P;
const INK='#1e2a4a',ICE='#e8f4fc',SNOW='#ffffff',BRASS='#c8a060',GOLD='#ffd890',WOOD='#6a4a30';
const up=s=>s.toLocaleUpperCase('tr');
const rng=(a,b)=>Array.from({length:b-a},(_,i)=>a+i);
const CHECK='M-7 0 L-2 6 L8 -6';
const sky=`<rect width="600" height="800" fill="url(#sky)"/>`;

// ---------- saklanma yerleri ----------
const HIDES=['magara','agil','siginak','kaya'];
const HN={magara:'Ayı mağarası',agil:'Eski ağıl',siginak:'Kar sığınağı',kaya:'Kartal kayası'};
const HW={magara:'MAĞARA',agil:'AĞIL',siginak:'SIĞINAK',kaya:'KAYA'};
const HDIR={magara:'ayı mağarasına',agil:'eski ağıla',siginak:'kar sığınağına',kaya:'kartal kayasına'};

// ---------- ışık alfabesi ----------
const MC={A:'.-',B:'-...',D:'-..',E:'.',Ğ:'--.-.',I:'..',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',R:'.-.',S:'...',T:'-',U:'..-',Y:'-.--'};
const BASEL=['A','Ğ','I','K','L','M','N','R','S','Y'];

// ---------- donmuş kelimeler: ünsüz yumuşaması ----------
const FZ=[{w:'kitap',ok:'kitabı',bad:['kitapı','kitabi'],p:"Nüket Hanım'ın",q:'kayıp.'},{w:'ağaç',ok:'ağacı',bad:['ağaçı','ağaci'],p:'Kulübenin',q:'karla kaplı.'},
 {w:'renk',ok:'rengi',bad:['renki','rengı'],p:'Göğün',q:'birden değişti.'},{w:'dolap',ok:'dolabı',bad:['dolapı','dolabi'],p:'Kulübenin',q:'bomboştu.'},
 {w:'çocuk',ok:'çocuğu',bad:['çocuku','çocuğü'],p:'Komşunun',q:'yabancıyı gördü.'},{w:'kanat',ok:'kanadı',bad:['kanatı','kanadi'],p:'Kartalın',q:'kırılmış.'},
 {w:'köpek',ok:'köpeği',bad:['köpeki','köpeğı'],p:'Çobanın',q:'bütün gece havladı.'},{w:'sokak',ok:'sokağı',bad:['sokakı','sokaği'],p:'Köyün',q:'sessizdi.'},
 {w:'ayak',ok:'ayağı',bad:['ayakı','ayaği'],p:'Yabancının',q:'buzda kaydı.'}];
const FZX=[{w:'at',ok:'atı',bad:['adı','ati'],p:'Yabancının',q:'ağıla kaçtı.'},{w:'top',ok:'topu',bad:['tobu','topü'],p:'Çocuğun',q:'göle düştü.'},
 {w:'süt',ok:'sütü',bad:['südü','sütu'],p:'Keçinin',q:'kovada dondu.'},{w:'saç',ok:'saçı',bad:['sacı','saçi'],p:"Kerem'in",q:'buz tuttu.'}];

// ---------- gezegen kilidi ----------
const SYM=['Ay','Güneş','Satürn','Mars','Yıldız','Kuyruklu yıldız'];
function sym(i,x,y,r=18){const t=`transform="translate(${x},${y})"`;switch(i){
 case 0:return `<g ${t}><circle r="${r}" fill="#fff4c0"/><circle cx="${r*.45}" cy="${-r*.2}" r="${r*.85}" fill="#1e2a4a"/></g>`;
 case 1:return `<g ${t}><circle r="${r*.6}" fill="#ffa030"/>${rng(0,8).map(k=>`<path d="M0 ${-r*.72} V${-r}" stroke="#ffa030" stroke-width="3" transform="rotate(${k*45})"/>`).join('')}</g>`;
 case 2:return `<g ${t}><circle r="${r*.58}" fill="#e0c080"/><ellipse rx="${r}" ry="${r*.3}" fill="none" stroke="#f4e0b0" stroke-width="3" transform="rotate(-18)"/></g>`;
 case 3:return `<g ${t}><circle r="${r*.7}" fill="#e0503a"/><circle cx="${-r*.2}" cy="${-r*.15}" r="${r*.18}" fill="#a83020"/></g>`;
 case 4:return `<g ${t}><path d="M0 ${-r} L${r*.28} ${-r*.3} L${r} ${-r*.3} L${r*.42} ${r*.12} L${r*.62} ${r*.9} L0 ${r*.42} L${-r*.62} ${r*.9} L${-r*.42} ${r*.12} L${-r} ${-r*.3} L${-r*.28} ${-r*.3}Z" fill="#ffffff"/></g>`;
 default:return `<g ${t}><circle cx="${r*.4}" cy="${-r*.4}" r="${r*.36}" fill="#8fe3ff"/><path d="M${r*.2} ${-r*.2} L${-r} ${r} M${r*.4} ${-r*.1} L${-r*.6} ${r} M${r*.1} ${-r*.4} L${-r} ${r*.6}" stroke="#8fe3ff" stroke-width="2.5" stroke-linecap="round"/></g>`}}
const fb=(code,g)=>{let b=0,w=0;const c1=[],c2=[];code.forEach((c,i)=>{if(g[i]===c)b++;else{c1.push(c);c2.push(g[i])}});c2.forEach(x=>{const k=c1.indexOf(x);if(k>=0){w++;c1.splice(k,1)}});return [b,w]};

// ---------- çizim ----------
const OILART=(x,y)=>`<g transform="translate(${x},${y})"><path d="M-12 8 Q-14 -6 0 -8 Q14 -6 12 8Z" fill="#5a4020" stroke="#ffcf6b" stroke-width="1"/><path d="M10 -2 L22 -8" stroke="#ffcf6b" stroke-width="3" stroke-linecap="round"/><circle cx="23" cy="-9" r="3" fill="#ffcf6b" filter="url(#gl)"/></g>`;
const tile=(x,y,w,h,ch,o={})=>`<g${o.k?` data-k="${o.k}" style="cursor:pointer"`:''}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${o.bg||'#f4f8ff'}" stroke="${o.st||'#5a6a8a'}" stroke-width="${o.sw||1.4}"/><text x="${x+w/2}" y="${y+h/2+(o.fs||22)*.36}" text-anchor="middle" font-family="${o.ff||'Cinzel,serif'}" font-weight="700" font-size="${o.fs||22}" fill="${o.c||INK}">${ch}</text></g>`;
const back=`<button class="btn" data-k="go:map">Teleskopa dön</button>`;
const mtn=(y,amp,c,seed)=>{let d=`M0 ${y}`;for(let x=0;x<=600;x+=60){const h=amp*(.4+.6*Math.abs(Math.sin(x*.013+seed)));d+=` L${x+30} ${y-h} L${x+60} ${y-h*.35}`}return `<path d="${d} V800 H0Z" fill="${c}"/>`};
const snowCap=(y,amp,seed)=>{let d='';for(let x=0;x<=600;x+=60){const h=amp*(.4+.6*Math.abs(Math.sin(x*.013+seed)));d+=`M${x+18} ${y-h*.7} L${x+30} ${y-h} L${x+42} ${y-h*.7} L${x+34} ${y-h*.74} L${x+30} ${y-h*.66} L${x+25} ${y-h*.76}Z`}return `<path d="${d}" fill="${SNOW}"/>`};
const flakes=(n,seed)=>rng(0,n).map(i=>{const x=(i*97+seed*31)%600,y=(i*61+seed*53)%780;return `<circle class="tw" style="animation-delay:${-(i%7)*.4}s" cx="${x}" cy="${y}" r="${1.2+i%3*.6}" fill="#fff" opacity=".8"/>`}).join('');
function person(k,x,y,s=1,glow){const st=`stroke="${glow||'#c8d8f0'}" stroke-width="1.2"`,F=INK;
 const head={nuket:`<circle cx="-12" cy="-116" r="8" fill="${F}"/><circle cx="-5" cy="-100" r="4" fill="none" stroke="${GOLD}" stroke-width="1.3"/><circle cx="6" cy="-100" r="4" fill="none" stroke="${GOLD}" stroke-width="1.3"/>`,
  kerem:`<path d="M-16 -86 H16 L12 -70 H-12Z" fill="#c05040"/><path d="M10 -82 L18 -54" stroke="#c05040" stroke-width="6"/>`,
  halil:`<path d="M-18 -108 Q0 -124 18 -108 L22 -104 H-22Z" fill="${F}"/><path d="M30 -110 V0 M30 -110 Q40 -120 34 -128" stroke="${WOOD}" stroke-width="4" fill="none"/>`,
  rifat:`<ellipse cx="0" cy="-112" rx="30" ry="6" fill="${F}" ${st}/><rect x="-14" y="-130" width="28" height="18" rx="4" fill="${F}"/>`}[k]||'';
 return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-26 0 Q-32 -60 -14 -84 Q0 -94 14 -84 Q32 -60 26 0Z" fill="${F}" ${st}/><circle cx="0" cy="-100" r="15" fill="${F}" ${st}/>${head}</g>`}

// ---------- harita: teleskop görüşü ----------
const LOC=[['kubbe','Rasathane kubbesi'],['oda','Nüket Hanım\'ın odası'],['gol','Buzlu göl'],['kulube','Çoban kulübesi'],['tepe','Işık tepesi']];
const allDone=()=>LOC.every(l=>S().done[l[0]]);
const qsDone=()=>{const d=S().done;return d.q1&&d.q2&&d.q3};
function locArt(k){let s=mtn(470,120,'#8aa0c8',k.length)+snowCap(470,120,k.length)+`<rect x="0" y="470" width="600" height="330" fill="#eef6ff"/>`;
 if(k==='kubbe')s+=`<rect x="220" y="330" width="160" height="140" fill="${INK}"/><path d="M200 340 A100 100 0 0 1 400 340Z" fill="#c8d4e8" stroke="${INK}" stroke-width="4"/><path d="M290 250 L310 250 L316 340 L284 340Z" fill="${INK}"/><path d="M300 300 L360 230" stroke="${BRASS}" stroke-width="10" stroke-linecap="round"/>`;
 else if(k==='oda')s+=`<rect x="180" y="300" width="240" height="170" fill="#b8a080"/><path d="M170 300 L300 230 L430 300Z" fill="${INK}"/><rect x="220" y="340" width="70" height="80" fill="${GOLD}" opacity=".9"/><rect x="320" y="340" width="70" height="80" fill="${GOLD}" opacity=".6"/><path d="M255 340 V420 M220 380 H290" stroke="${INK}" stroke-width="3"/>`;
 else if(k==='gol')s+=`<ellipse cx="300" cy="520" rx="250" ry="70" fill="#bfe4f8" stroke="#fff" stroke-width="3"/><path d="M180 510 L240 530 M330 500 L400 520" stroke="#fff" stroke-width="2"/>${[120,470,520].map((x,i)=>`<path d="M${x} 470 L${x+24} 470 L${x+12} ${380-i*10}Z" fill="${INK}"/>`).join('')}`;
 else if(k==='kulube')s+=`<rect x="220" y="370" width="160" height="100" fill="${WOOD}"/><path d="M200 375 L300 300 L400 375Z" fill="${SNOW}" stroke="${INK}" stroke-width="3"/><rect x="340" y="300" width="20" height="50" fill="${INK}"/>${[0,1,2].map(i=>`<circle cx="${352+i*14}" cy="${280-i*26}" r="${10+i*4}" fill="#fff" opacity="${.7-i*.2}"/>`).join('')}<rect x="250" y="400" width="40" height="40" fill="${GOLD}"/>`;
 else s+=`<path d="M120 470 Q300 260 480 470Z" fill="${INK}"/><path d="M300 330 V250" stroke="${WOOD}" stroke-width="6"/><circle cx="300" cy="240" r="16" fill="${GOLD}"/><circle cx="300" cy="240" r="40" fill="${GOLD}" opacity=".25"/>`;
 return s}
function mapLens(){const s=S(),i=s.st.mi,[k,n]=LOC[i],done=s.done[k],cx=300,cy=350,r=205;
 let u=`<defs><clipPath id="lensC"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath></defs><g data-k="go:${k}" style="cursor:pointer"><g clip-path="url(#lensC)"><rect x="0" y="0" width="600" height="800" fill="#cfe0f4"/><g transform="translate(${cx-300*.7},${cy-400*.7}) scale(.7)">${locArt(k)}</g>${done?`<rect width="600" height="800" fill="#ffd890" opacity=".15"/>`:''}</g>`;
 u+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${BRASS}" stroke-width="18"/><circle cx="${cx}" cy="${cy}" r="${r+9}" fill="none" stroke="${INK}" stroke-width="2"/>${rng(0,24).map(t=>`<path d="M${cx} ${cy-r-9} v8" stroke="${INK}" stroke-width="2" transform="rotate(${t*15} ${cx} ${cy})"/>`).join('')}<path d="M${cx-24} ${cy} H${cx+24} M${cx} ${cy-24} V${cy+24}" stroke="${INK}" stroke-width="1.5" opacity=".5"/></g>`;
 u+=`<g data-k="go:${k}" style="cursor:pointer"><rect x="140" y="578" width="320" height="56" rx="10" fill="${INK}" stroke="${BRASS}" stroke-width="2"/><text x="300" y="614" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="21" fill="${done?'#9ff3d0':'#fff4d8'}">${n}${done?' ✓':''}</text></g>`;
 [[-1,58],[1,542]].forEach(([d,x])=>u+=`<g data-k="mp:${d}" style="cursor:pointer"><circle cx="${x}" cy="${cy}" r="34" fill="${INK}" stroke="${BRASS}" stroke-width="3"/><path d="M${x+d*-8} ${cy-14} L${x+d*10} ${cy} L${x+d*-8} ${cy+14}" stroke="#fff4d8" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`);
 u+=LOC.map(([kk],j)=>`<g data-k="mj:${j}" style="cursor:pointer"><circle cx="${300+(j-2)*34}" cy="660" r="${j===i?10:7}" fill="${s.done[kk]?'#9ff3d0':j===i?'#fff4d8':'#8aa0c8'}" stroke="${INK}" stroke-width="1.5"/></g>`).join('');
 if(qsDone())u+=`<g data-k="hideout" style="cursor:pointer" class="bob"><rect x="120" y="690" width="360" height="56" rx="10" fill="#7a2a3a" stroke="${GOLD}" stroke-width="2"/><text x="300" y="726" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="20" fill="#fff4d8">${HN[P().hide]}: sandık orada</text></g>`;
 return u}

// ---------- kubbe: takımyıldız ----------
function ySel(i){const s=S(),o=P().ky;if(s.done.kubbe)return;const L=s.st.ys,k=L.indexOf(+i);if(k>=0)L.splice(k,1);else L.push(+i);SFX.note((+i)%4);
 if(L.length===o.n){if([...L].sort((a,b)=>a-b).join()===[...o.ans].sort((a,b)=>a-b).join()){s.done.kubbe=1;E.pts(100,300,340);E.gain(['m1'],"Takımyıldız bulundu! Teleskobun kayıt defterinden bir kâğıt düştü.");E.card('kayit',1);E.render();return}
  SFX.bad();E.pts(-15,300,340);E.toast('Bu yıldızlar katalogdaki şekli vermiyor.');s.st.ys=[]}
 E.renderUI()}
// ---------- oda: terazi ----------
function tPlace(i){const s=S();if(s.done.oda)return;const p=s.st.tp;p[i]=(p[i]+1)%3;s.st.tres=null;SFX.click();E.renderUI()}
function tWeigh(){const s=S(),o=P().tz,p=s.st.tp;if(s.done.oda)return;if(s.st.tw.length>=o.w)return E.toast('Tartı hakkın bitti. Gerçek merceği seç.');
 const L=rng(0,o.n).filter(i=>p[i]===1),Rr=rng(0,o.n).filter(i=>p[i]===2);if(!L.length||!Rr.length)return E.toast('İki kefeye de mercek koy.');
 const wt=a=>a.length*10+(a.includes(o.real)?1:0),d=Math.sign(wt(L)-wt(Rr));s.st.tres=d;s.st.tw.push({L,R:Rr,d});SFX.stamp();E.renderUI();E.panel()}
function tPick(i){const s=S(),o=P().tz;if(s.done.oda)return;if(+i===o.real){s.done.oda=1;E.pts(100,300,300);E.gain(['m3'],"Gerçek mercek bulundu! Kutusunun dibinde bir kâğıt parçası.");E.card('damga',1);E.render();return}
 SFX.bad();E.pts(-15,300,300);s.st.tw=[];s.st.tres=null;s.st.tp=s.st.tp.map(()=>0);E.toast(`${+i+1}. mercek sahte. Tartılar sıfırlandı, yeniden dene.`);E.render()}
// ---------- göl: buzda kayma ----------
const DIRS={u:[-1,0],d:[1,0],l:[0,-1],r:[0,1]};
function slide(g,pos,d){const N=g.N;let [r,c]=pos;const [dr,dc]=DIRS[d];for(;;){const nr=r+dr,nc=c+dc;if(nr<0||nr>=N||nc<0||nc>=N||g.rock.includes(nr*N+nc))break;r=nr;c=nc;if(r*N+c===g.goal)break}return [r,c]}
function iMove(d){const s=S(),g=P().gl;if(s.done.gol)return;const np=slide(g,s.st.ip,d);if(np[0]===s.st.ip[0]&&np[1]===s.st.ip[1])return SFX.bad();s.st.ip=np;s.st.im++;SFX.tone(700,.25,'triangle',.05,300);
 if(np[0]*g.N+np[1]===g.goal){s.done.gol=1;if(s.st.im<=g.best)s.st.ibest=1;E.pts(100,300,400);E.gain(['m2'],`Karşı kıyıya vardın (${s.st.im} hamle${s.st.im<=g.best?', en kısa yol!':''}). Buzun kenarında bir kâğıt parçası.`);E.card('iz',1);E.render();return}
 E.renderUI()}
// ---------- kulübe: donmuş kelimeler ----------
function fzPick(b){const s=S(),o=P();if(s.done.kulube)return;const L=o.fz[s.st.fq];if(b===L.ok){SFX.good();s.st.fq++;E.toast(`${up(L.ok)}: buz çözüldü.`);
  if(s.st.fq>=o.fz.length){s.done.kulube=1;E.pts(100,300,300);E.gain(['defter'],"Dede Halil'in defteri tamamen çözüldü.");E.card('defter',1);E.render();return}E.renderUI()}
 else{SFX.bad();E.pts(-15,300,560);E.toast(o.usta&&FZX.some(x=>x.w===L.w)?'Tek heceli bazı kelimeler yumuşamaz.':'Ünlüyle başlayan ek gelince sondaki p, ç, t, k yumuşar: b, c, d, ğ.');E.renderUI()}}
// ---------- tepe: ışık alfabesi ----------
let playing=0;
function tPlay(){if(playing)return;const o=P().tp,seq=[];[...o.word].forEach((ch,li)=>{[...MC[ch]].forEach((m,j)=>{seq.push([1,m==='.'?170:450]);seq.push([0,j===MC[ch].length-1?(li===o.word.length-1?0:560):170])})});
 playing=1;let t=400;const sig=()=>document.getElementById('sig');seq.forEach(([on,d])=>{setTimeout(()=>{const e=sig();if(e)e.setAttribute('opacity',on?1:.15);if(on)SFX.tone(880,d/1000,'sine',.06)},t);t+=d});
 setTimeout(()=>{playing=0;const e=sig();if(e)e.setAttribute('opacity',.15);S().st.tseen=1;if(S().scene==='tepe')E.renderUI()},t+200)}
function tKey(L){const s=S(),o=P().tp;if(s.done.tepe)return;if(s.st.ta.length>=8)return;s.st.ta+=L;SFX.click();E.renderUI();E.panel()}
function tOk(){const s=S(),o=P().tp;if(s.done.tepe)return;if(s.st.ta===o.word){s.done.tepe=1;E.pts(100,300,440);E.gain(['isik'],`Işık "${o.word}" diyor!`);E.card('isik',1);E.render();return}
 SFX.bad();E.pts(-15,300,440);E.toast(`"${s.st.ta||'…'}" değil. Işığı yeniden izle.`);s.st.ta='';E.renderUI();E.panel()}
// ---------- final: gezegen kilidi ----------
function mmAdd(i){const s=S(),o=P().mm;if(s.done.sandik)return;if(s.st.mg.length>=o.len)return;s.st.mg.push(+i);SFX.note(+i%4);E.renderUI()}
function mmGo(){const s=S(),o=P().mm;if(s.done.sandik)return;if(s.st.mg.length<o.len)return E.toast(`${o.len} sembol seç.`);const r=fb(o.code,s.st.mg);s.st.mh.push({g:[...s.st.mg],r});s.st.mg=[];
 if(r[0]===o.len){s.done.sandik=1;SFX.good();E.pts(100,300,400);E.render();setTimeout(()=>E.go('son'),1700);return}
 SFX.stamp();if(s.st.mh.length>=o.max){SFX.bad();E.pts(-15,300,400);s.st.mh=[];E.toast('Kilit dondu! Hakların bitti, baştan dene.')}E.renderUI();E.panel()}

const scenes={
 map:{dark:.1,sky:['#a8c4e8','#d8e4f4','#fff0dc'],
  hid:()=>[{id:'cizme',card:'cizme',x:80,y:720,kind:'card',lens:'kirmizi',art:`<g transform="translate(80,720)" fill="#ff8a5a">${[[-14,0],[12,-8]].map(([x,y])=>`<path d="M${x-6} ${y-12} h12 v20 h-12Z"/>${[0,1,2].map(i=>`<circle cx="${x-3+i*3}" cy="${y+11}" r="1.4" fill="#fff"/>`).join('')}`).join('')}</g>`},
   {id:'kartal',x:540,y:770,kind:'secret',art:`<g transform="translate(540,770)"><path d="M-30 0 Q-14 -14 0 -4 Q14 -14 30 0 Q14 -6 0 4 Q-14 -6 -30 0Z" fill="${INK}"/></g>`},{id:'yag1',x:40,y:160,kind:'oil',art:OILART(40,160)}],
  sound:()=>({wind:[900,.03],drone:[110,164.8],ev:[['bell',14,26],['crow',9,18]]}),
  art:()=>sky+`<circle cx="470" cy="150" r="60" fill="#fff4d8" opacity=".6"/>`+mtn(560,200,'#b8c8e4',1)+snowCap(560,200,1)+mtn(700,150,'#8aa0c8',3)+snowCap(700,150,3)+`<rect x="0" y="700" width="600" height="100" fill="#eef6ff"/>`+flakes(26,1),
  ui:mapLens,
  panel:()=>{const s=S(),n=LOC.filter(l=>s.done[l[0]]).length;
   const t=qsDone()?`Üç çıkarım tamam. Çalınan mercek <b>${HN[P().hide].toLocaleLowerCase('tr')}</b> içindeki kilitli sandıkta. Teleskobun altındaki yazıya dokun.`:
    allDone()?"Dağın bütün sırlarını topladın. <b>Pano</b>'yu aç: merceği kim, ne zaman aldı, nereye sakladı? Kanıtın eksikse konuş.":
    'Rasathanenin büyük teleskobunun merceği çalınmış; yerine sahtesi konmuş. Küçük teleskopla dağı tara: oklarla çevir, mercekte gördüğün yere dokun.';
   return `<h2>Rasathane dağı</h2><p>${t}</p><p class="muted">${n}/5 yer çözüldü · Şafak: kar ışığı yansıtır, fener az yağ yakar.</p><div class="row">${TP.map((p,i)=>`<button class="btn amb" data-k="talk:${i}">${p}</button>`).join('')}</div><div class="row" style="margin-top:8px"><button class="btn amb" data-k="board">Panoyu aç</button><button class="btn" data-k="book">Defteri aç</button>${s.oil<70?`<button class="btn" data-k="refill"${s.ff<1?' disabled':''}>Yağ doldur (1 ateş böceği)</button>`:''}</div>`}},

 kubbe:{dark:.18,sky:['#14204a','#2a4078','#6a88c0'],
  sound:()=>({drone:[98,146.8,196],ev:[['tick',2,4],['creak',8,14]]}),
  hid:()=>[{id:'kuyruklu',x:520,y:200,kind:'secret',lens:'mavi',art:sym(5,520,200,26)}],
  art:()=>sky+`<path d="M0 0 H600 V800 H0Z M90 120 H510 V570 H90Z" fill="#2a3450" fill-rule="evenodd"/><path d="M0 0 Q300 -60 600 0 V120 H0Z" fill="#3a4a70"/><rect x="0" y="570" width="600" height="230" fill="#3a4a70"/>`,
  ui:()=>{const s=S(),o=P().ky,ok=s.done.kubbe;let u='';
   o.st.forEach((p,i)=>{const sel=s.st.ys.includes(i)||(ok&&o.ans.includes(i)),r=p[2];u+=`<g data-k="ys:${i}" style="cursor:pointer"><circle cx="${p[0]}" cy="${p[1]}" r="22" fill="transparent"/>${sel?`<circle cx="${p[0]}" cy="${p[1]}" r="${r+9}" fill="none" stroke="${GOLD}" stroke-width="2.5"/>`:''}<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="#fff8e0"/><circle cx="${p[0]}" cy="${p[1]}" r="${r*2.4}" fill="#fff8e0" opacity=".18"/></g>`});
   if(ok){const A=o.ans.map(i=>o.st[i]);u=`<path d="M${A.map(p=>p[0]+' '+p[1]).join(' L')}" stroke="${GOLD}" stroke-width="2" fill="none" opacity=".8"/>`+u}
   const cx=300,cy=680,sc=.55,sh=o.shape;u+=`<rect x="150" y="590" width="300" height="180" rx="8" fill="#f4ecd8" stroke="${BRASS}" stroke-width="2"/><text x="300" y="612" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="14" fill="#5a4a30">Yıldız kataloğu · s. 41</text>`;
   u+=`<path d="M${sh.map(p=>(cx+(p[0]-80)*sc).toFixed(1)+' '+(cy+8+(p[1]-80)*sc).toFixed(1)).join(' L')}" stroke="#8a6a40" stroke-width="1.5" fill="none" stroke-dasharray="3 3"/>`+sh.map(p=>`<circle cx="${(cx+(p[0]-80)*sc).toFixed(1)}" cy="${(cy+8+(p[1]-80)*sc).toFixed(1)}" r="5" fill="${INK}"/>`).join('');
   if(o.rot)u+=`<text x="300" y="764" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="12" fill="#7a2a3a">kuzey ↑ (bu gece gök dönmüş)</text>`;
   return u},
  panel:()=>{const s=S(),o=P().ky;return s.done.kubbe?`<h2>Rasathane kubbesi</h2><p>Teleskop takımyıldıza dönünce gözlem defteri açıldı: son kayıt <b>Ay tutulmasının başladığı an</b>. Sonra kubbe zifiri karanlık kalmış; defter orada bitiyor.</p><div class="row">${back}</div>`:
   `<h2>Rasathane kubbesi</h2><p>Nüket Hanım'ın kataloğunda, hırsızın kaçarken düşürdüğü sayfa: bir takımyıldız çizimi. Gökyüzünde bu şekli oluşturan <b>${o.n} yıldızı</b> bul ve dokun.${o.rot?' Dikkat: katalog kuzeye göre çizilmiş, bu gece gökyüzü <b>dönmüş</b> görünüyor.':''}</p><div class="row"><button class="btn" data-k="yclr">Seçimi temizle</button>${E.hintBtn('kubbe')}${back}</div>`}},

 oda:{dark:.12,sky:['#c8d4e8','#e4eaf4','#fff8ec'],
  sound:()=>({drone:[130.8,196],ev:[['tick',1,1.02],['creak',9,16]]}),
  hid:()=>[{id:'yag2',x:550,y:760,kind:'oil',art:OILART(550,760)}],
  art:()=>sky+`<rect x="0" y="0" width="600" height="800" fill="#e8dcc8" opacity=".35"/>${rng(0,6).map(i=>`<rect x="${20+i*96}" y="60" width="80" height="60" fill="${['#7a2a3a','#2a5a7a','#5a7a2a'][i%3]}" opacity=".5"/>`).join('')}<rect x="0" y="560" width="600" height="240" fill="#a88a68"/>`,
  ui:()=>{const s=S(),o=P().tz,p=s.st.tp,d=s.st.tres??0,ang=d*-8,ok=s.done.oda;let u='';
   u+=`<path d="M300 380 V180" stroke="${BRASS}" stroke-width="8"/><path d="M260 390 H340" stroke="${BRASS}" stroke-width="10"/><g transform="rotate(${ang} 300 180)"><path d="M140 180 H460" stroke="${BRASS}" stroke-width="7" stroke-linecap="round"/>`;
   [[-1,140],[1,460]].forEach(([side,x])=>{const lst=rng(0,o.n).filter(i=>p[i]===(side<0?1:2));u+=`<g transform="rotate(${-ang} ${x} 180)"><path d="M${x} 180 L${x-50} 280 M${x} 180 L${x+50} 280" stroke="${BRASS}" stroke-width="2"/><path d="M${x-62} 280 Q${x} 312 ${x+62} 280Z" fill="${BRASS}"/>${lst.map((i,j)=>`<circle cx="${x-40+(j%5)*20}" cy="${270-Math.floor(j/5)*18}" r="9" fill="#cfeaff" stroke="${INK}"/>`).join('')}</g>`});
   u+=`</g><circle cx="300" cy="180" r="10" fill="${BRASS}"/>`;
   if(s.st.tres!=null)u+=`<text x="300" y="360" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="20" fill="${INK}">${d<0?'Sol kefe ağır':d>0?'Sağ kefe ağır':'Kefeler eşit'}</text>`;
   const w=Math.min(60,520/o.n);rng(0,o.n).forEach(i=>{const x=300-o.n*w/2+i*w+w/2,isR=ok&&i===o.real;u+=`<g data-k="tl:${i}" style="cursor:pointer"><circle cx="${x}" cy="450" r="${w*.4}" fill="${isR?GOLD:'#cfeaff'}" stroke="${INK}" stroke-width="2"/><circle cx="${x-w*.12}" cy="${450-w*.12}" r="${w*.1}" fill="#fff"/><text x="${x}" y="${450+w*.62+14}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${INK}">${i+1}</text><text x="${x}" y="${450-w*.5-8}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="13" fill="${p[i]===1?'#2a5a7a':'#7a2a3a'}">${['','Sol','Sağ'][p[i]]}</text></g>`});
   s.st.tw.forEach((t,j)=>u+=`<text x="40" y="${600+j*30}" font-family="Inter" font-size="16" fill="#2a1a10">${j+1}. tartı: ${t.L.map(i=>i+1).join(',')} ⟷ ${t.R.map(i=>i+1).join(',')} → ${t.d<0?'sol ağır':t.d>0?'sağ ağır':'eşit'}</text>`);
   return u},
  panel:()=>{const s=S(),o=P().tz;if(s.done.oda)return `<h2>Nüket Hanım'ın odası</h2><p>Gerçek mercek <b>${o.real+1}. mercek</b>. Sahtelerinin altında küçük bir damga var: <b>"R. Ticaret"</b>. Gezgin tüccarın damgası!</p><div class="row">${back}</div>`;
   const left=o.w-s.st.tw.length;return `<h2>Nüket Hanım'ın odası</h2><p>Hırsız kaçarken yedek merceklerin arasına sahtelerini karıştırmış. ${o.n} mercekten yalnız biri gerçek ve ötekilerden <b>biraz ağır</b>. Merceğe dokunarak sol ya da sağ kefeye koy. <b>${o.w} tartı</b> hakkın var.</p><p class="muted">Kalan tartı: ${left}</p>
<div class="row"><button class="btn pri" data-k="tw"${left<1?' disabled':''}>Tart</button><button class="btn" data-k="tclr">Kefeleri boşalt</button>${E.hintBtn('oda')}</div><p class="muted" style="margin-top:8px">Gerçek mercek hangisi?</p><div class="row">${rng(0,o.n).map(i=>`<button class="btn amb" data-k="tpk:${i}">${i+1}</button>`).join('')}</div><div class="row" style="margin-top:8px">${back}</div>`}},

 gol:{dark:.08,sky:['#b8d8f0','#e0f0fa','#ffffff'],
  sound:()=>({wind:[1100,.035],drone:[146.8,220],ev:[['creak',6,11],['crow',12,20]]}),
  hid:()=>[{id:'balik',x:540,y:740,kind:'secret',lens:'mavi',art:`<g transform="translate(540,740)"><path d="M-18 0 Q0 -12 14 0 Q0 12 -18 0Z M14 0 L24 -8 V8Z" fill="#3aa0ff"/></g>`}],
  art:()=>sky+mtn(170,90,'#c8d8ec',5)+snowCap(170,90,5)+`<rect x="0" y="170" width="600" height="630" fill="#f4faff"/>`+flakes(18,4),
  ui:()=>{const s=S(),g=P().gl,N=g.N,cs=Math.min(76,500/N),gx=300-N*cs/2,gy=200,ok=s.done.gol;let u=`<rect x="${gx-6}" y="${gy-6}" width="${N*cs+12}" height="${N*cs+12}" rx="14" fill="#bfe4f8" stroke="#fff" stroke-width="4"/>`;
   for(let r=0;r<N;r++)for(let c=0;c<N;c++){const id=r*N+c,x=gx+c*cs,y=gy+r*cs;if(g.rock.includes(id))u+=`<path d="M${x+cs*.12} ${y+cs*.85} L${x+cs*.3} ${y+cs*.2} L${x+cs*.62} ${y+cs*.12} L${x+cs*.88} ${y+cs*.8}Z" fill="#6a7a9a" stroke="${INK}" stroke-width="1.5"/><path d="M${x+cs*.3} ${y+cs*.2} L${x+cs*.62} ${y+cs*.12} L${x+cs*.55} ${y+cs*.3}Z" fill="#fff"/>`;
    else if(id===g.goal)u+=`<rect x="${x+3}" y="${y+3}" width="${cs-6}" height="${cs-6}" rx="8" fill="#fff" stroke="${GOLD}" stroke-width="3"/><text x="${x+cs/2}" y="${y+cs/2+6}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="${cs*.28}" fill="${INK}">KIYI</text>`;
    else u+=`<path d="M${x+cs*.25} ${y+cs*.3} L${x+cs*.45} ${y+cs*.5}" stroke="#fff" stroke-width="1.5" opacity=".7"/>`}
   const [pr,pc]=s.st.ip;u+=`<g transform="translate(${gx+(pc+.5)*cs},${gy+(pr+.5)*cs}) scale(${cs/76})"><circle r="26" fill="${GOLD}" opacity=".35"/><path d="M-12 22 Q-14 -6 0 -10 Q14 -6 12 22Z" fill="${INK}"/><circle cy="-18" r="9" fill="${INK}"/><path d="M-10 -22 H10" stroke="#c05040" stroke-width="5"/></g>`;
   if(!ok){const by=Math.min(gy+N*cs+30,690);[['u',300,by,'▲'],['l',220,by+44,'◀'],['r',380,by+44,'▶'],['d',300,by+44,'▼']].forEach(([d,x,y,t])=>u+=`<g data-k="ig:${d}" style="cursor:pointer"><rect x="${x-36}" y="${y-20}" width="72" height="40" rx="10" fill="${INK}" stroke="${BRASS}" stroke-width="2"/><text x="${x}" y="${y+8}" text-anchor="middle" font-size="22" fill="#fff4d8">${t}</text></g>`)}
   u+=`<text x="${gx}" y="${gy-16}" font-family="Inter" font-weight="700" font-size="16" fill="${INK}">Hamle: ${s.st.im}</text>`;
   return u},
  panel:()=>{const s=S(),g=P().gl;return s.done.gol?`<h2>Buzlu göl</h2><p>Karşı kıyıda, karın içinde <b>çivili çizme izleri</b>: buzda kaymamak için tüccarların giydiği türden. İzler göle inip kubbeye doğru gidiyor.</p><div class="row">${back}</div>`:
   `<h2>Buzlu göl</h2><p>Göl donmuş; buzda bir kez kaymaya başlayınca bir kayaya çarpana kadar duramazsın. Yönü seç, <b>karlı kıyıda</b> dur. Kıyıya basınca kayma biter.</p><p class="muted">En kısa yol ${g.best} hamle.</p><div class="row"><button class="btn" data-k="ir">Baştan başla</button>${E.hintBtn('gol')}${back}</div>`}},

 kulube:{dark:.12,sky:['#d8c0a0','#ecdcc4','#fff4e4'],
  sound:()=>({wind:[800,.03],drone:[110,146.8],ev:[['creak',5,9],['owl',14,24]]}),
  hid:()=>[{id:'keci',x:540,y:150,kind:'secret',art:`<g transform="translate(540,150)" fill="${INK}"><path d="M-20 6 Q-18 -8 0 -8 H14 L20 -18 L24 -14 L20 -4 L16 6Z"/><path d="M-16 6 V18 M-8 6 V18 M6 6 V18 M12 6 V18" stroke="${INK}" stroke-width="3"/><path d="M18 -18 Q24 -28 30 -24" stroke="${INK}" stroke-width="2" fill="none"/></g>`}],
  art:()=>sky+`<rect x="0" y="0" width="600" height="800" fill="#6a4a30" opacity=".25"/>${rng(0,8).map(i=>`<path d="M0 ${i*100+40} H600" stroke="#5a3a20" stroke-width="3" opacity=".4"/>`).join('')}<rect x="420" y="560" width="160" height="200" fill="#3a2a1a"/><path d="M450 700 Q500 620 550 700Z" fill="#ff9a40"/><circle cx="500" cy="680" r="50" fill="#ffb060" opacity=".25"/>`+person('halil',90,800,1,'#ffd8a0'),
  ui:()=>{const s=S(),o=P(),ok=s.done.kulube;let u=`<rect x="60" y="140" width="480" height="${80+o.fz.length*70}" rx="6" fill="#fffaf0" stroke="#8a6a40" stroke-width="2"/><text x="300" y="176" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="16" fill="#5a4a30">Dede Halil'in defteri</text>`;
   o.fz.forEach((L,i)=>{const y=226+i*70,done=ok||i<s.st.fq,cur=i===s.st.fq&&!ok;u+=`<foreignObject x="76" y="${y-24}" width="448" height="60"><div xmlns="http://www.w3.org/1999/xhtml" style="font:${cur?'700 ':''}20px/1.35 Georgia,serif;color:${done?'#1a5a3a':cur?'#1e2a4a':'#8aa0c8'};${done||cur?'':'filter:blur(2px);'}">${L.p} ${done?`<b>${L.ok}</b>`:cur?`<span style="color:#3a7ac8">❄ ${L.w}-?</span>`:'❄❄❄'} ${L.q}</div></foreignObject>`});
   if(!ok){const L=o.fz[s.st.fq],w=Math.min(170,520/L.opts.length);L.opts.forEach((b,i)=>u+=tile(300-L.opts.length*w/2+i*w+5,600,w-10,66,b,{k:'fz:'+b,fs:22,ff:'Georgia,serif'}))}
   return u},
  panel:()=>{const s=S();return s.done.kulube?`<h2>Çoban kulübesi</h2><p>Defterin son satırı da çözüldü: <i>"Tutulma gecesi yabancı katırını ${HDIR[P().hide]} sürdü. Yükü ağırdı."</i></p><div class="row">${back}</div>`:
   `<h2>Çoban kulübesi</h2><p>Dede Halil'in defteri ıslanıp donmuş; kelimelerin ekleri buz tutmuş. Ocağın başında her satırdaki kelimenin <b>doğru hâlini</b> seç: <i>kitap → kitabı</i>, ama <i>at → atı</i>.</p><div class="row">${E.hintBtn('kulube')}${back}</div>`}},

 tepe:{dark:.2,sky:['#6a80c0','#a8b8e4','#f0d8cc'],
  sound:()=>({wind:[700,.04],drone:[98,146.8],ev:[['crow',10,18]]}),
  art:()=>sky+mtn(330,110,'#5a6aa0',7)+snowCap(330,110,7)+`<path d="M0 800 V600 Q300 520 600 600 V800Z" fill="#eef4ff"/>`+person('kerem',90,800,.95),
  ui:()=>{const s=S(),o=P().tp,ok=s.done.tepe,show=o.show===2||(o.show===1&&s.st.tseen);let u=`<circle cx="300" cy="200" r="60" fill="${GOLD}" opacity=".12"/><circle id="sig" cx="300" cy="200" r="22" fill="${GOLD}" opacity=".15" filter="url(#gl)"/>`;
   u+=`<rect x="120" y="270" width="360" height="56" rx="10" fill="#fff8ec" stroke="${INK}" stroke-width="2"/><text x="300" y="308" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="28" fill="${INK}" letter-spacing="6">${ok?o.word:(s.st.ta||'…')}</text>`;
   if(show){const W=[...o.word].map(ch=>[...MC[ch]].reduce((a,c)=>a+(c==='.'?12:22),0)+22),tot=W.reduce((a,b)=>a+b,0);let x=300-tot/2;[...o.word].forEach((ch,li)=>{let xx=x;[...MC[ch]].forEach(c=>{u+=c==='.'?`<circle cx="${xx+4}" cy="360" r="4.5" fill="${INK}"/>`:`<rect x="${xx}" y="356" width="17" height="8" rx="3" fill="${INK}"/>`;xx+=c==='.'?12:22});x+=W[li]})}
   else u+=`<text x="300" y="366" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="16" fill="${INK}">${o.show===1?'Işığı izle; işaretler buraya yazılacak.':'Işığı izle ve işaretleri aklında tut.'}</text>`;
   const T=o.table,cols=4,cw=130;u+=`<rect x="34" y="400" width="532" height="${30+Math.ceil(T.length/cols)*40}" rx="8" fill="#fff8ec" opacity=".92" stroke="${BRASS}"/>`;
   T.forEach((L,i)=>{const x=50+(i%cols)*cw,y=432+Math.floor(i/cols)*40;u+=`<text x="${x}" y="${y}" font-family="Cinzel,serif" font-weight="700" font-size="20" fill="${INK}">${L}</text>`;{let xx=x+28;[...MC[L]].forEach(c=>{u+=c==='.'?`<circle cx="${xx+3.5}" cy="${y-7}" r="3.5" fill="${INK}"/>`:`<rect x="${xx}" y="${y-10.5}" width="14" height="7" rx="2.5" fill="${INK}"/>`;xx+=c==='.'?10:18})}});
   return u},
  panel:()=>{const s=S(),o=P().tp;if(s.done.tepe)return `<h2>Işık tepesi</h2><p>Kerem şaşkın: "Her şafak karşı yamaçtan biri bu ışıkla haber veriyor. Demek <b>${o.word}</b>…" Biri saklandığı yeri birine bildiriyor.</p><div class="row">${back}</div>`;
   return `<h2>Işık tepesi</h2><p>Karşı yamaçta yanıp sönen bir ışık. Kerem rasathanenin <b>ışık alfabesini</b> gösteriyor: kısa yanma nokta, uzun yanma çizgi. Işığı izle, harfleri çöz, kelimeyi yaz.</p><div class="row"><button class="btn pri" data-k="tplay">Işığı izle</button><button class="btn" data-k="tdel">Sil</button><button class="btn pri" data-k="tok">Gönder</button></div><div class="row" style="margin-top:8px">${o.keys.map(L=>`<button class="btn" data-k="tk:${L}" style="min-width:44px">${L}</button>`).join('')}</div><div class="row" style="margin-top:8px">${E.hintBtn('tepe')}${back}</div>`}},

 saklanma:{dark:.25,sky:['#4a5a7a','#7a8aaa','#b0bccc'],
  sound:()=>({wind:[600,.03],drone:[73.4,110],ev:[['drip',2,5],['creak',8,14]]}),
  art:()=>{const h=P().hide;let s=sky;s+=h==='magara'?`<path d="M0 0 H600 V800 H0Z M60 800 Q40 200 300 140 Q560 200 540 800Z" fill="#2a3450" fill-rule="evenodd"/>`:h==='agil'?`<path d="M0 160 L300 60 L600 160 V800 H0Z" fill="#5a4a3a"/>${rng(0,10).map(i=>`<path d="M${i*64} 160 V800" stroke="#3a2a1a" stroke-width="6"/>`).join('')}`:
    h==='siginak'?`<path d="M0 800 V300 Q300 60 600 300 V800Z" fill="#dfeaf6"/><path d="M60 800 V340 Q300 130 540 340 V800" fill="#b8c8dc"/>`:`<path d="M0 800 L80 200 L260 120 L420 180 L600 140 V800Z" fill="#5a6a8a"/><path d="M240 120 Q270 100 300 118 Q330 100 360 120" stroke="${INK}" stroke-width="4" fill="none"/>`;
   return s+`<rect x="0" y="700" width="600" height="100" fill="#3a3a4a"/><rect x="150" y="590" width="300" height="110" rx="6" fill="${WOOD}" stroke="${BRASS}" stroke-width="3"/>`+person('rifat',530,800,.9,'#e05040')},
  ui:()=>{const s=S(),o=P().mm,ok=s.done.sandik;let u='';const rows=s.st.mh,y0=160,rh=Math.min(48,340/o.max);
   rows.forEach((h,j)=>{const y=y0+j*rh;h.g.forEach((c,i)=>u+=sym(c,170+i*52,y+rh/2,rh*.36));let q=0;for(let b=0;b<h.r[0];b++,q++)u+=`<circle cx="${410+(q%3)*18}" cy="${y+rh/2-8+Math.floor(q/3)*16}" r="6" fill="${GOLD}" stroke="${INK}"/>`;for(let w=0;w<h.r[1];w++,q++)u+=`<circle cx="${410+(q%3)*18}" cy="${y+rh/2-8+Math.floor(q/3)*16}" r="6" fill="#d8e0ec" stroke="${INK}"/>`});
   if(ok)return u+`<text x="300" y="560" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="26" fill="#fff4d8">SANDIK AÇILDI</text>`;
   const cy=545;u+=`<rect x="120" y="${cy-34}" width="${o.len*60+20}" height="68" rx="12" fill="#1e2a4a" stroke="${BRASS}" stroke-width="2"/>`;for(let i=0;i<o.len;i++){const c=s.st.mg[i];u+=`<circle cx="${160+i*60}" cy="${cy}" r="24" fill="#2a3a60" stroke="#8aa0c8"/>`+(c!=null?sym(c,160+i*60,cy,19):'')}
   u+=`<text x="${150+o.len*60}" y="${cy+8}" font-family="Inter" font-size="15" fill="#fff4d8">${rows.length}/${o.max}</text>`;
   const n=o.k,bw=Math.min(92,540/n);rng(0,n).forEach(i=>{const x=300-n*bw/2+i*bw+bw/2;u+=`<g data-k="mm:${i}" style="cursor:pointer"><rect x="${x-bw/2+4}" y="612" width="${bw-8}" height="74" rx="12" fill="#1e2a4a" stroke="${BRASS}" stroke-width="2"/>${sym(i,x,649,22)}</g>`});
   return u},
  panel:()=>`<h2>${HN[P().hide]}</h2><p>Gezgin Rıfat burada, kilitli bir sandığın başında! Mercek içeride. Sandığın kilidi <b>gök sembolleriyle</b> açılıyor. Bir sıra dene: <b>altın düğme</b> doğru sembol doğru yerde, <b>gümüş düğme</b> sembol var ama yeri yanlış demek.</p><div class="row"><button class="btn" data-k="mmdel">Sil</button><button class="btn pri" data-k="mmgo">Dene</button>${E.hintBtn('sandik')}</div>`},

 son:{noDark:1,sky:['#ffd0a8','#ffe8d4','#fff8f0'],
  sound:()=>({drone:[130.8,164.8,196],ev:[['bell',3,6]]}),
  art:()=>sky+`<circle cx="300" cy="300" r="90" fill="#fff4d8"/>`+mtn(560,160,'#c8d4ec',2)+snowCap(560,160,2)+`<rect x="0" y="640" width="600" height="160" fill="#f4faff"/>`+person('nuket',230,800,1,'#ffd890')+person('kerem',340,800,.95,'#ffd890')+person('halil',120,800,1,'#ffd890')+person('rifat',520,800,.9,'#e05040'),
  ui:()=>`<rect x="240" y="420" width="120" height="110" fill="${INK}"/><path d="M226 424 A74 74 0 0 1 374 424Z" fill="#e8eef8" stroke="${INK}" stroke-width="4"/><path d="M300 380 L430 260" stroke="${BRASS}" stroke-width="14" stroke-linecap="round"/><circle cx="436" cy="254" r="14" fill="#cfeaff" stroke="${INK}" stroke-width="3"/>`,
  panel:()=>`<h2>Şafak</h2><p>Gerçek mercek büyük teleskoba geri takıldı. Nüket Hanım ilk ışıkla birlikte kubbeyi açtı; Rıfat'ın sahte mercekleri jandarmaya teslim edildi.</p><div class="row"><button class="btn pri" data-k="end">Vakayı kapat</button></div>`}
};

// ---------- kanıt kartları, sorular, konuşmalar ----------
const CARDS_={
 kayit:{t:'Gözlem defteri',x:'Son kayıt Ay tutulmasının başladığı an; sonra kubbe karanlıkta kalmış.',src:'Rasathane kubbesi',sup:{q2:'tutulma'}},
 damga:{t:'"R. Ticaret" damgası',x:'Sahte merceklerin altında gezgin tüccar Rıfat\'ın ticaret damgası.',src:"Nüket Hanım'ın odası",sup:{q1:'rifat'}},
 iz:{t:'Çivili çizme izleri',x:'Buzlu gölün kıyısında tüccarların giydiği çivili çizmelerin izleri.',src:'Buzlu göl',sup:{q1:'rifat'}},
 defter:{t:"Halil'in defteri",x:o=>`"Tutulma gecesi yabancı katırını ${HDIR[o.hide]} sürdü."`,src:'Çoban kulübesi',sup:{q3:o=>o.hide}},
 isik:{t:'Şafak ışığı',x:o=>`Karşı yamaçtan her şafak aynı ışık: "${HW[o.hide]}".`,src:'Işık tepesi',sup:{q3:o=>o.hide}},
 cizme:{t:'Kırmızı ışıkta izler',x:o=>`Çivili çizme izleri kar altında ${HDIR[o.hide]} gidiyor.`,src:'Dağ yolu (kırmızı cam)',sup:{q1:'rifat',q3:o=>o.hide}},
 mektup:{t:"Rıfat'ın mektubu",x:'"Mercek elimde; tutulma gecesi kubbe karanlıktı."',src:'Defter',sup:{q1:'rifat',q2:'tutulma'}},
 sahte:{t:'Sahte mercek',x:'Teleskoba merceğin sahtesi takılmış; Nüket Hanım ancak sabah fark etmiş.',src:'Nüket Hanım'},
 karanlik:{t:'Söndürülen lambalar',x:'Tutulma başlayınca bütün lambalar söndürülmüş, kubbe zifiri karanlık.',src:'Nüket Hanım',sup:{q2:'tutulma'}},
 kapi:{t:'Açık kapı',x:'Kerem: "Kubbenin kapısı bütün gece açıktı."',src:'Kerem'},
 civi:{t:'Kimin çizmesi?',x:"Kerem: \"Çivili çizme Gezgin Rıfat'ta var.\"",src:'Kerem',sup:{q1:'rifat'}},
 firtina:{t:'Çarpan kapı',x:'Halil: "Fırtına gecesi kapı çarptı."',src:'Dede Halil',sup:{q2:'firtina'}},
 katir:{t:'Ağır yük',x:'Halil: "Tutulma gecesi çivili çizmeli biri ağır bir katır yükü indirdi."',src:'Dede Halil',sup:{q1:'rifat',q2:'tutulma'}},
 gelis:{t:'"Sonra geldim"',x:'Rıfat: "Köye tutulmadan sonra geldim."',src:'Gezgin Rıfat'},
 borc:{t:"Kerem'in borcu",x:'Rıfat: "Yardımcı Kerem\'in borçları var."',src:'Gezgin Rıfat',sup:{q1:'kerem'}},
 senlik:{t:'Köy şenliği',x:'Rıfat: "O gece köyde şenlik vardı, kubbe boştu."',src:'Gezgin Rıfat',sup:{q2:'senlik'}},
 yalan:{t:'Çelişki',x:'Rıfat önce "tutulmadan sonra geldim" dedi, katır sorulunca "belki önce" dedi.',src:'Gezgin Rıfat',sup:{q1:'rifat'}}};
const QUESTIONS=[
 {id:'q1',q:'Merceği kim çaldı?',need:2,opts:()=>[['kerem','Yardımcı Kerem'],['halil','Dede Halil'],['rifat','Gezgin Rıfat'],['nuket','Nüket Hanım (sigorta için)']],answer:()=>'rifat',ok:'Gezgin Rıfat: damgası, çizmesi ve yalanı onu ele veriyor.',
  wrong:a=>({kerem:'Borç dedikodusunu kim yaydı? Kanıt başka birini gösteriyor.',halil:'Halil yabancıyı gören kişi; onun katırı yok.',nuket:'Nüket Hanım sahteyi kendisi fark edip haber verdi.'})[a]},
 {id:'q2',q:'Hırsız kubbeye ne zaman girdi?',need:2,opts:()=>[['tutulma','Ay tutulmasında, kubbe karanlıkken'],['firtina','Fırtına gecesi'],['senlik','Köy şenliğinde'],['gunduz','Gün ortasında']],answer:()=>'tutulma',ok:'Tutulmada bütün lambalar sönükken.',
  wrong:a=>({firtina:'Fırtına başka bir geceydi; kapı rüzgârdan çarpmış.',senlik:'Şenlik hikâyesini kim anlattı? O gece kubbede herkes tutulmayı izliyordu.',gunduz:'Gündüz kubbede herkes vardı.'})[a]},
 {id:'q3',q:'Mercek nerede saklanıyor?',need:2,opts:()=>HIDES.map(k=>[k,HN[k]]),answer:o=>o.hide,ok:'Yer belli. Teleskobun altındaki yazıya dokun.',wrong:()=>'Kanıtların başka bir yeri gösteriyor. Işık, defter ve izler ne diyor?'}];
const TP=['Nüket','Kerem','Halil','Rıfat'];
const TPF=['Nüket Hanım','Yardımcı Kerem','Dede Halil','Gezgin Rıfat'];
const TALK=[
 [{id:'mercek',q:'Ne çalındı?',a:'Büyük teleskobun merceği! Yerine sahtesini koymuşlar; bu sabah gökyüzüne bakınca fark ettim.',card:'sahte'},
  {id:'tutulma',q:'Son gözlem ne zamandı?',a:'Ay tutulması gecesi. Tutulma başlayınca bütün lambaları söndürdük; kubbe zifiri karanlıktı.',card:'karanlik'}],
 [{id:'gece',q:'O gece neredeydin?',a:'Tutulmayı izliyordum. Kubbenin kapısı bütün gece açıktı; karanlıkta kim girdi bilmem.',card:'kapi'},
  {id:'civi',need:'iz',q:'Çivili çizme kimde var?',a:"Buzda kaymamak için tüccarlar giyer. Gezgin Rıfat'ınkiler tam öyle.",card:'civi'}],
 [{id:'firtina',q:'Kubbede bir ses duydun mu?',a:'Fırtınalı gece kapı çarptı, ondandır. Ama o başka geceydi galiba…',card:'firtina'},
  {id:'katir',q:'Yabancı gördün mü?',a:'Tutulma gecesi biri dağdan katır yükü indirdi. Yük ağırdı; adamın çizmeleri çivili, buzda tık tık ses ediyordu.',card:'katir'}],
 [{id:'kim',q:'Sen kimsin?',a:'Gezgin bir tüccarım, yıldızlara meraklıyım. Köye tutulmadan sonra geldim.',card:'gelis'},
  {id:'kerem',q:'Şüphelendiğin biri var mı?',a:"Yardımcı Kerem'in borçları var, bilmez misiniz?",card:'borc'},
  {id:'senlik',q:'O gece kubbe boş muydu?',a:'Köyde şenlik vardı, herkes aşağıdaydı. Kubbe bomboştu herhalde.',card:'senlik'},
  {id:'yalan',need:'katir',q:'Tutulma gecesi katırla ne taşıdın?',a:'Katır mı? … Belki tutulmadan önce gelmişimdir. Hatırlamıyorum.',card:'yalan'}]];
let lastSaid=null;
function talk(i){const s=S();const tp=TALK[i].filter(t=>!t.need||s.cards[t.need]);
 E.overlay(`<h2>${TPF[i]}</h2>${lastSaid&&lastSaid[0]===i?`<p class="talkq">"${lastSaid[1]}"</p>`:'<p class="muted">Ne sormak istersin?</p>'}
<div class="menu">${tp.map(t=>{const k=i+':'+t.id,done=s.st.asked[k];return `<button class="btn ${done?'':'amb'}" data-k="ask:${k}">${t.q}${done?'<small>Soruldu</small>':t.need?'<small>Yeni: elindeki kanıtla açıldı</small>':''}</button>`}).join('')}</div>
<div class="row" style="margin-top:12px">${TPF.map((n,j)=>j===i?'':`<button class="btn" data-k="talk:${j}">${TP[j]}</button>`).join('')}<button class="btn pri" data-k="close">Kapat</button></div>`)}
function ask(b){const [i,id]=b.split(':');const t=TALK[+i].find(x=>x.id===id);S().st.asked[b]=1;lastSaid=[+i,t.a];SFX.page();talk(+i);if(t.card)E.card(t.card)}

// ---------- bölüm girişi resimleri ----------
const OPA=`<rect width="300" height="170" fill="#f9cf8c"/><rect x="60" y="20" width="180" height="120" fill="#fff2d0" stroke="#6a4028" stroke-width="4"/><g transform="translate(150,80)"><path d="M-30 30 L-24 0 Q0 -6 24 0 L30 30Z" fill="#2a1608"/><circle cy="-14" r="10" fill="#2a1608"/></g><path d="M200 46 L230 28" stroke="${BRASS}" stroke-width="6" stroke-linecap="round"/><text x="150" y="160" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="11" fill="#2a1608">"Dağdaki rasathaneden…"</text>`;
const OPB=`<rect width="300" height="170" fill="#cfe0f4"/>${mtn(150,80,'#8aa0c8',2).replace('V800','V170')}<rect y="130" width="300" height="40" fill="#fff"/><g transform="translate(200,80)"><rect x="-30" y="0" width="60" height="50" fill="${INK}"/><path d="M-36 4 A36 36 0 0 1 36 4Z" fill="#c8d4e8" stroke="${INK}" stroke-width="3"/><path d="M0 -10 L30 -40" stroke="${BRASS}" stroke-width="6"/></g>${rng(0,12).map(i=>`<circle cx="${(i*53)%300}" cy="${(i*37)%120}" r="1.6" fill="#fff"/>`).join('')}`;
const OPC=`<rect width="300" height="170" fill="#14204a"/><circle cx="210" cy="60" r="34" fill="#c05040" opacity=".85"/><circle cx="222" cy="54" r="30" fill="#14204a" opacity=".6"/>${person('nuket',100,168,.85,'#ffd890')}`;

EK.add({
 id:'vaka5',title:'Vaka 5 · Rasathane',start:'map',scenes,
 thumb:`<rect width="80" height="80" fill="#cfe0f4"/><path d="M0 58 L20 36 L34 46 L52 26 L80 52 V80 H0Z" fill="#8aa0c8"/><path d="M48 30 L52 26 L56 30Z" fill="#fff"/><rect x="26" y="44" width="22" height="16" fill="${INK}"/><path d="M23 46 A14 14 0 0 1 51 46Z" fill="#e8eef8" stroke="${INK}" stroke-width="1.5"/><path d="M37 40 L50 28" stroke="${BRASS}" stroke-width="3"/><rect y="60" width="80" height="20" fill="#fff"/><circle cx="62" cy="14" r="6" fill="#fff4d8"/>`,
 blurb:'Dağdaki rasathanenin büyük teleskobunun merceği çalınmış, yerine sahtesi konmuş. Ay tutulması gecesi kubbede ne oldu?',
 region:'Karlı dağ ve rasathane',color:'#a8d0f0',dark:.15,
 badges:[{id:'buz',n:'Buz Patencisi',d:'Buzlu gölü en kısa yoldan geç.',g:'snow',t:s=>!!s.st.ibest}],
 opening:[{art:OPA,t:'Hayalî Bekir sana eski bir tasvir uzattı: "Bunu dağdaki <b>rasathaneden</b> aldım. Orada da gölgeler tuhaf…"'},
  {art:OPB,t:'Karlı yoldan tırmanıp şafakta rasathaneye vardın. Kubbe açıktı ama büyük teleskop gökyüzüne bakmıyordu.'},
  {art:OPC,t:'Gökbilimci <b>Nüket Hanım</b>: "Ay tutulması gecesi teleskobun merceğini çalmışlar, yerine sahtesini koymuşlar. Sen Fenerci\'sin; bu dağda saklanan ışığı bul."'}],
 fragments:['m1','m2','m3','defter','isik'],
 PL:LOC,puzzles:['kubbe','oda','gol','kulube','tepe','q1','q2','q3','sandik'],
 runes:[],letterFr:['m1','m2','m3'],letterTitle:"Rıfat'ın mektubu",
 cards:CARDS_,questions:QUESTIONS,
 startLenses:['mavi','kirmizi'],
 onLetter:()=>E.card('mektup'),
 onEnter:n=>{if(n==='map')return;setTimeout(()=>{const st=document.getElementById('stage');if(!st)return;const c=document.createElement('div');c.className='iris';st.appendChild(c);setTimeout(()=>c.remove(),1200)},0)},
 fixState:s=>{s.st.asked=s.st.asked||{}},
 lenses:{mavi:{name:'Mavi cam',desc:'Mavi ışık buzun altını ve gökteki soluk şeyleri gösterir.'},kirmizi:{name:'Kırmızı cam',desc:'Kırmızı ışık karın altındaki izleri gösterir.'}},
 inkLens:'mavi',oilRate:.17,oilPanelAt:70,
 soundKey:s=>s.done.sandik?'d':'',
 secrets:{kartal:{name:'Kartal',msg:'Karın üstünde süzülen bir kartalın gölgesi.'},kuyruklu:{name:'Kuyruklu yıldız',msg:'Mavi ışıkta gökte soluk bir kuyruklu yıldız!'},balik:{name:'Buzun altındaki balık',msg:'Mavi ışıkta buzun altında yüzen bir balık.'},keci:{name:'Damdaki keçi',msg:'Kulübenin damında bir keçi: +1 ateş böceği.',reward:s=>s.ff+=1}},
 ranks:[[1500,'Efsane Fenerci'],[1000,'Usta Fenerci'],[-1e9,'Çırak Fenerci']],
 endText:'Büyük teleskop yeniden gökyüzüne bakıyor. Nüket Hanım ilk gözlemini sana adadı: kataloğa yeni bir yıldız, "Fenerci" adıyla yazıldı.',
 teaser:'Rıfat\'ın sandığında bir harita daha vardı: deniz kıyısında, sisin içinde bir deniz feneri. Yeni vaka yakında.',
 next:'Sisli Fener',
 generate(R,lv='normal'){const o={};o.hide=R.pick(HIDES);o.easy=lv==='kolay'?1:0;o.usta=lv==='usta'?1:0;const li={kolay:0,normal:1,usta:2}[lv];
  // takımyıldız
  const n=[4,5,5][li],nd=[8,11,14][li],rot=li===2?1+R.int(3):0;let shape;
  do{shape=[];let g=0;while(shape.length<n&&g++<500){const p=[R.int(161),R.int(161)];if(shape.every(q=>Math.hypot(p[0]-q[0],p[1]-q[1])>=46))shape.push(p)}}while(shape.length<n);
  const rp=p=>{let [x,y]=[p[0]-80,p[1]-80];for(let k=0;k<rot;k++)[x,y]=[-y,x];return [x+80,y+80]};
  const ox=110+R.int(220),oy=150+R.int(230),stars=shape.map(p=>{const q=rp(p);return [q[0]+ox,q[1]+oy]});
  let g=0;while(stars.length<n+nd&&g++<4000){const p=[110+R.int(381),140+R.int(411)];if(stars.every(q=>Math.hypot(p[0]-q[0],p[1]-q[1])>=38))stars.push(p)}
  const idx=R.shuffle(rng(0,stars.length));o.ky={n,rot,shape,st:idx.map(i=>[...stars[i],2.4+R.int(3)*.9]),ans:idx.map((v,j)=>v<n?j:-1).filter(j=>j>=0)};
  // terazi
  const tn=[4,8,9][li];o.tz={n:tn,w:2,real:R.int(tn)};
  // buzlu göl
  const N=[5,6,7][li],minM=[3,5,6][li];
  for(let t=0;t<3000;t++){const rock=R.shuffle(rng(0,N*N)).slice(0,Math.round(N*N*(.16+R.int(3)*.02)));const free=rng(0,N*N).filter(i=>!rock.includes(i));const s0=R.pick(free);let best=null;
   for(const goal of R.shuffle(free)){if(goal===s0)continue;const G={N,rock,goal},dist={[s0]:0},Q=[s0],par={};while(Q.length){const c=Q.shift();if(c===goal)break;for(const d of 'udlr'){const [r,cc]=slide(G,[Math.floor(c/N),c%N],d),id=r*N+cc;if(dist[id]==null){dist[id]=dist[c]+1;par[id]=[c,d];Q.push(id)}}}
    if(dist[goal]!=null&&dist[goal]>=minM&&dist[goal]<=minM+4){const path=[];let c=goal;while(c!==s0){path.unshift(par[c][1]);c=par[c][0]}best={N,rock,goal,start:[Math.floor(s0/N),s0%N],best:dist[goal],path};break}}
   if(best){o.gl=best;break}}
  // donmuş kelimeler
  const reg=R.shuffle(FZ),exc=R.shuffle(FZX),cnt=[[3,0],[3,1],[3,2]][li];
  o.fz=R.shuffle([...reg.slice(0,cnt[0]),...exc.slice(0,cnt[1])]).map(x=>({...x,opts:R.shuffle([x.ok,...x.bad.slice(0,li===2?2:1)])}));
  // ışık alfabesi
  const word=HW[o.hide],used=[...new Set(Object.values(HW).join(''))];
  o.tp={word,show:[2,1,0][li],table:li===0?used.sort():[...new Set([...used,...R.shuffle(['B','D','E','O','T','U']).slice(0,li===1?2:6)])].sort((a,b)=>a.localeCompare(b,'tr')),keys:[]};o.tp.keys=[...o.tp.table];
  // gezegen kilidi
  const k=[4,5,6][li],len=[3,4,4][li];let code;do{code=rng(0,len).map(()=>R.int(k))}while(li<2&&new Set(code).size<len);
  o.mm={k,len,code,max:[10,8,7][li]};
  do{o.ltrOrd=R.shuffle([0,1,2])}while(o.ltrOrd.join()==='0,1,2');do{o.ltrFlip=[0,1,2].map(()=>R.int(2))}while(!o.ltrFlip.some(Boolean));
  return o},
 freshState:o=>({mi:0,ys:[],tp:rng(0,o.tz.n).map(()=>0),tw:[],tres:null,ip:[...o.gl.start],im:0,ibest:0,fq:0,ta:'',tseen:0,mg:[],mh:[],asked:{}}),
 letter:()=>['"Mercek elimde; tutulma gecesi kubbe karanlıktı."','"Sahtesini yerine taktım, kimse sabaha kadar fark etmez."','"Kar dinince karşı köye inerim. Parayı hazırla."'],
 ink:o=>`Sandık ${HN[o.hide].toLocaleLowerCase('tr')} içinde, şifre gökte. — R.`,
 evidence:(o,s)=>`<h3>Işık tepesi</h3><p>${s.done.tepe?`<i>${o.tp.word}</i>`:'<span class="muted">Henüz çözülmedi.</span>'}</p><h3>Terazi</h3><p>${s.st.tw.length?s.st.tw.map((t,j)=>`${j+1}. ${t.L.map(i=>i+1).join(',')} ⟷ ${t.R.map(i=>i+1).join(',')}: ${t.d<0?'sol ağır':t.d>0?'sağ ağır':'eşit'}`).join('<br>'):'<span class="muted">Henüz tartılmadı.</span>'}</p>`,
 hints:{kubbe:o=>{const a=o.ky.ans.map(i=>o.ky.st[i]),x=Math.min(...a.map(p=>p[0])),y=Math.min(...a.map(p=>p[1]));return `Aradığın yıldızlar gökyüzünün ${y<300?'üst':'alt'} ${x<250?'sol':x>350?'sağ':'orta'} kısmında.${o.ky.rot?' Katalogdaki şekli '+o.ky.rot*90+' derece döndür.':''}`},
  oda:o=>`Merceği üç gruba böl: ikisini tart. Hangi grup ağırsa gerçek orada; eşitse dışarıda kalan grupta. Gerçek mercek: ${o.tz.real+1}.`,
  gol:o=>`En kısa yol: ${o.gl.path.map(d=>({u:'yukarı',d:'aşağı',l:'sol',r:'sağ'})[d]).join(', ')}. ("Baştan başla" ile başlangıca dön.)`,
  kulube:o=>{const L=o.fz[Math.min(S().st.fq,o.fz.length-1)];return `Doğru hâl: ${L.ok}. Çok heceli kelimelerde sondaki p, ç, t, k ünlüyle başlayan ek gelince b, c, d, ğ olur; at, top, süt, saç gibi tek hecelilerin çoğu değişmez.`},
  tepe:o=>`Kelime ${o.tp.word.length} harfli, ilk harfi ${o.tp.word[0]}.`,
  sandik:o=>`İlk sembol: ${SYM[o.mm.code[0]]}. Altın düğme sayısını artıran denemeyi koru, tek tek değiştir.`,
  pano:'Kim sorusu için damga, çizme izleri, katır ve Rıfat\'ın çelişkisi. Ne zaman sorusu için gözlem defteri ve söndürülen lambalar. Yer için ışık, Halil\'in defteri ve kırmızı camdaki izler. Borç, fırtına ve şenlik hikâyeleri yanıltmak için var.'},
 actions:{mp:b=>{const s=S();s.st.mi=(s.st.mi+(+b)+LOC.length)%LOC.length;SFX.click();E.renderUI()},mj:b=>{S().st.mi=+b;SFX.click();E.renderUI()},
  ys:ySel,yclr:()=>{S().st.ys=[];E.renderUI()},tl:b=>tPlace(+b),tw:tWeigh,tclr:()=>{const s=S();s.st.tp=s.st.tp.map(()=>0);s.st.tres=null;E.renderUI()},tpk:tPick,
  ig:iMove,ir:()=>{const s=S();if(s.done.gol)return;s.st.ip=[...P().gl.start];s.st.im=0;E.renderUI()},fz:fzPick,
  tplay:tPlay,tk:tKey,tdel:()=>{const s=S();s.st.ta=s.st.ta.slice(0,-1);E.renderUI()},tok:tOk,
  mm:mmAdd,mmdel:()=>{S().st.mg.pop();E.renderUI()},mmgo:mmGo,
  hideout:()=>{if(!qsDone())return;E.go('saklanma');setTimeout(()=>E.toast(`${HN[P().hide]}… Karın içinde kilitli bir sandık!`),700)},
  talk:b=>talk(+b),ask}
});
})();
