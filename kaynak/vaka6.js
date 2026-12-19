// Vaka 6: Sisli Fener. Sisli kıyı: inci grisi, deniz köpüğü ve mercan tonları.
// Harita sisle kaplı: deniz fenerinin ışığını çevirdikçe yerler sisten çıkar. Sahnelere girişte sis dağılır.
(()=>{
const E=EK,SFX=E.SFX,K=E.kit,up=K.up,rng=K.rng;
const S=()=>E.S,P=()=>E.P;
const INK='#1e3a44',SEA='#7ab0bc',FOAM='#eef6f4',CORAL='#e8806a',SAND='#e8dcc4',GOLD='#ffd890',WOOD='#6a4a34';
const CHECK='M-7 0 L-2 6 L8 -6';
const sky=`<rect width="600" height="800" fill="url(#sky)"/>`;
const tile=(x,y,w,h,ch,o={})=>K.tile(x,y,w,h,ch,{st:'#3a6a74',c:INK,bg:'#f8fbfa',...o});
const back=`<button class="btn" data-k="go:map">Kıyıya dön</button>`;

// ---------- saklanma yerleri ----------
const HIDES=['kayalik','batik','adacik','magara'];
const HN={kayalik:'Martı kayalıkları',batik:'Eski batık',adacik:'Küçük ada',magara:'Deniz mağarası'};
const HDIR={kayalik:'Martı kayalıklarına',batik:'eski batığa',adacik:'küçük adaya',magara:'deniz mağarasına'};

// ---------- fiil ekleri (balıkçı kulübesi) ----------
const VB=[{r:'gör',p:['me','di','ler'],m:'onlar · olumsuz · geçmiş'},{r:'söndür',p:['dü','k'],m:'biz · geçmiş'},{r:'bak',p:['ma','mış','sın'],m:'sen · olumsuz · duyulan geçmiş'},
 {r:'gel',p:['ecek','ler'],m:'onlar · gelecek'},{r:'yak',p:['ıyor','du','m'],m:'ben · şimdiki zamanın hikâyesi'},{r:'kaç',p:['tı','lar'],m:'onlar · geçmiş'},
 {r:'sakla',p:['ma','dı','k'],m:'biz · olumsuz · geçmiş'},{r:'bil',p:['mi','yor','du'],m:'o · olumsuz · şimdiki zamanın hikâyesi'},{r:'taşı',p:['ya','cak','lar'],m:'onlar · gelecek'}];
const ALT={me:'ma',ma:'me',di:'dı',dı:'di',ler:'lar',lar:'ler',dü:'du',mış:'miş',sın:'sin',ecek:'acak',ıyor:'iyor',du:'dü',tı:'ti',dı2:'di',mi:'mı',yor:'yur',ya:'ye',cak:'cek',k:'m',m:'k'};

// ---------- çizim ----------
const sea=(y,c=SEA)=>`<path d="M0 ${y} ${rng(0,11).map(i=>`Q${i*60+30} ${y-6} ${i*60+60} ${y}`).join(' ')} V800 H0Z" fill="${c}"/>`;
const mist=(n,s)=>rng(0,n).map(i=>`<ellipse cx="${(i*131+s*47)%640-20}" cy="${120+(i*89+s*23)%560}" rx="${120+i%3*40}" ry="${26+i%2*10}" fill="#fff" opacity=".28"/>`).join('');
const lighthouse=(x,y,s=1,lit=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-22 0 L-14 -150 H14 L22 0Z" fill="#f8f4ec" stroke="${INK}" stroke-width="2"/><path d="M-19 -40 H19 M-17 -90 H17" stroke="${CORAL}" stroke-width="14"/><rect x="-18" y="-176" width="36" height="26" fill="${lit?GOLD:'#5a6a74'}" stroke="${INK}" stroke-width="2"/><path d="M-22 -176 L0 -194 L22 -176Z" fill="${INK}"/><path d="M-26 -150 H26" stroke="${INK}" stroke-width="3"/></g>`;
function person(k,x,y,s=1,glow){const st=`stroke="${glow||'#c8e0e0'}" stroke-width="1.2"`,F=INK;
 const head={yasar:`<path d="M-17 -110 Q0 -124 17 -110 L20 -106 H-20Z" fill="${F}"/><path d="M-8 -90 Q0 -80 8 -90 Q0 -70 -8 -90Z" fill="#c8d0d0"/>`,zehra:`<path d="M-18 -96 Q-20 -124 0 -124 Q20 -124 18 -96 L22 -70 H-22Z" fill="${F}" ${st}/>`,
  deniz:`<path d="M-15 -112 Q0 -120 15 -112 V-106 H-15Z" fill="${CORAL}"/>`,mahir:`<path d="M-20 -110 H20 L16 -124 H-16Z" fill="${F}" ${st}/><rect x="-20" y="-112" width="40" height="5" fill="${GOLD}"/><path d="M-4 -92 Q-14 -86 -18 -92 M4 -92 Q14 -86 18 -92" stroke="${F}" stroke-width="3" fill="none"/>`}[k]||'';
 return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-26 0 Q-32 -60 -14 -84 Q0 -94 14 -84 Q32 -60 26 0Z" fill="${F}" ${st}/><circle cx="0" cy="-100" r="15" fill="${F}" ${st}/>${head}</g>`}
const boat=(x,y,s=1,c=WOOD)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-30 -6 H30 L22 10 H-22Z" fill="${c}" stroke="${INK}" stroke-width="1.5"/><path d="M0 -6 V-40 L18 -12Z" fill="#f8f4ec" stroke="${INK}"/></g>`;

// ---------- harita: sis ve fener ışığı ----------
const LOC=[['yag','Fener odası',150,520],['iskele','İskele',265,640],['kulube','Balıkçı kulübesi',400,620],['gelgit','Kayalık geçit',500,480],['harita','Kaptan köşkü',90,400]];
const LH=[300,330];
const ang=(x,y)=>Math.atan2(x-LH[0],-(y-LH[1]+170))*180/Math.PI;
const allDone=()=>LOC.every(l=>S().done[l[0]]);
const qsDone=()=>{const d=S().done;return d.q1&&d.q2&&d.q3};
function placeArt(k,x,y){const g={yag:`<rect x="-40" y="-40" width="80" height="60" fill="#f8f4ec" stroke="${INK}" stroke-width="2"/><path d="M-48 -40 L0 -70 L48 -40Z" fill="${CORAL}" stroke="${INK}" stroke-width="2"/><rect x="-12" y="-20" width="24" height="40" fill="${INK}"/>`,
 iskele:`<path d="M-60 0 H60" stroke="${WOOD}" stroke-width="8"/>${[-50,-20,10,40].map(v=>`<path d="M${v} 0 V24" stroke="${WOOD}" stroke-width="5"/>`).join('')}`+boat(30,-10,.8),
 kulube:`<rect x="-40" y="-36" width="80" height="50" fill="${WOOD}"/><path d="M-48 -36 L0 -66 L48 -36Z" fill="${INK}"/><rect x="-10" y="-20" width="20" height="20" fill="${GOLD}"/><path d="M40 -10 h30 v30" stroke="${INK}" stroke-width="2" fill="none"/>`,
 gelgit:`<path d="M-60 20 L-40 -30 L-20 0 L0 -44 L24 -4 L46 -26 L62 20Z" fill="#6a7a84" stroke="${INK}" stroke-width="2"/><path d="M-60 20 Q0 4 62 20" stroke="#fff" stroke-width="3" fill="none"/>`,
 harita:`<rect x="-46" y="-30" width="92" height="50" fill="#f8f4ec" stroke="${INK}" stroke-width="2"/><path d="M-54 -30 H54 L44 -48 H-44Z" fill="${INK}"/><circle cx="-20" cy="-4" r="10" fill="${SEA}" stroke="${INK}" stroke-width="2"/><circle cx="20" cy="-4" r="10" fill="${SEA}" stroke="${INK}" stroke-width="2"/>`}[k];
 return `<g transform="translate(${x},${y})">${g}</g>`}
function mapUI(){const s=S(),bi=s.st.bi,[bk]=LOC[bi],bx=LOC[bi][2],by=LOC[bi][3],a=ang(bx,by);let u='';
 u+=`<g transform="rotate(${a} ${LH[0]} ${LH[1]-170})"><path d="M${LH[0]} ${LH[1]-170} L${LH[0]-110} ${LH[1]-720} L${LH[0]+110} ${LH[1]-720}Z" fill="#fff8d8" opacity=".6"/></g>`;
 LOC.forEach(([k,n,x,y],i)=>{const lit=i===bi,done=s.done[k],vis=lit||done;u+=`<g${vis?` data-k="go:${k}" style="cursor:pointer"`:''} opacity="${lit?1:done?.9:.32}"><rect x="${x-70}" y="${y-76}" width="140" height="120" fill="transparent"/>${placeArt(k,x,y)}${!vis?`<ellipse cx="${x}" cy="${y-14}" rx="80" ry="40" fill="#fff" opacity=".7"/>`:''}${vis?`<rect x="${x-74}" y="${y+28}" width="148" height="30" rx="8" fill="${INK}" opacity=".88"/><text x="${x}" y="${y+49}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="15" fill="${done?'#9ff3d0':'#fff4d8'}">${n}${done?' ✓':''}</text>`:''}</g>`});
 u+=lighthouse(LH[0],LH[1],1,1);
 [[-1,60],[1,540]].forEach(([d,x])=>u+=`<g data-k="bm:${d}" style="cursor:pointer"><circle cx="${x}" cy="230" r="32" fill="${INK}" stroke="${GOLD}" stroke-width="3"/><path d="M${x-d*8} 216 L${x+d*10} 230 L${x-d*8} 244" stroke="#fff4d8" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`);
 u+=`<text x="300" y="380" text-anchor="middle" font-family="Inter" font-weight="700" font-size="14" fill="${INK}">Fenerin ışığını çevir</text>`;
 if(qsDone())u+=`<g data-k="hideout" style="cursor:pointer" class="bob"><rect x="120" y="716" width="360" height="54" rx="10" fill="${CORAL}" stroke="${INK}" stroke-width="2"/><text x="300" y="750" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="20" fill="#fff">${HN[P().hide]}: yük orada</text></g>`;
 return u}

// ---------- fener odası: yağ ölçme ----------
function jAct(i){const s=S(),o=P().jg,st=s.st;if(s.done.yag)return;i=+i;
 if(st.jsel==null){st.jsel=i;SFX.click();return E.renderUI()}
 const a=st.jsel;st.jsel=null;if(a===i)return E.renderUI();if(!o.src&&(a<0||i<0))return E.renderUI();
 const v=st.jv;if(a===-1){v[i]=o.cap[i]}else if(i===-1){v[a]=0}else{const m=Math.min(v[a],o.cap[i]-v[i]);v[a]-=m;v[i]+=m}
 st.jm++;SFX.tone(300+v.reduce((x,y)=>x+y,0)*20,.2,'sine',.05);
 if(v.some(x=>x===o.t)){s.done.yag=1;E.pts(100,300,300);E.gain(['m1'],"Lambaya tam ölçü yağ kondu! Yağ deposunun dibinde bir kâğıt parçası.");E.card('vana',1);E.render();return}
 E.renderUI()}
// ---------- iskele: ip izleme ----------
function ropePath(o,i){const R=o.rp[i];let d=`M${R[0][0]} ${R[0][1]}`;for(let j=1;j<R.length;j++){const [x0,y0]=R[j-1],[x1,y1]=R[j],my=(y0+y1)/2;d+=` C${x0} ${my} ${x1} ${my} ${x1} ${y1}`}return d}
function iPick(j){const s=S(),o=P().ip,st=s.st;if(s.done.iskele)return;const q=o.q[st.iq];
 if(+j===o.perm[q]){SFX.good();st.iq++;if(st.iq>=o.q.length){s.done.iskele=1;E.pts(100,300,300);E.gain(['m2'],"İpler çözüldü! Filikanın içinde bir kâğıt parçası.");E.card('filika',1);E.render();return}E.toast('Doğru kayık!');E.renderUI()}
 else{SFX.bad();E.pts(-15,300,600);E.toast('Bu kayığa başka bir ip gidiyor. İpi gözünle takip et.');E.renderUI()}}
// ---------- kulübe: fiil ekleri ----------
function vTap(b){const s=S(),o=P(),st=s.st;if(s.done.kulube)return;const W=o.vb[st.vq];if(st.vw.length>=W.p.length)return;st.vw.push(b);SFX.click();
 if(st.vw.length===W.p.length){if(st.vw.join('|')===W.p.join('|')){SFX.good();E.toast(`${up(W.r+W.p.join(''))}: doğru!`);st.vq++;st.vw=[];
   if(st.vq>=o.vb.length){s.done.kulube=1;E.pts(100,300,300);E.gain(['sozler'],"Zehra'nın defteri tamamlandı.");E.card('sozler',1);E.render();return}}
  else{SFX.bad();E.pts(-15,300,600);E.toast(`"${up(W.r+st.vw.join(''))}" olmadı. Sıra: kök, olumsuzluk, zaman, kişi.`);st.vw=[]}}
 E.renderUI()}
// ---------- kayalık geçit: gelgit ----------
const tideH=(o,t)=>o.m+o.A*Math.cos(2*Math.PI*(t-o.t0)/12.4);
function gPick(i){const s=S(),o=P().gt;if(s.done.gelgit)return;if(+i===o.ans){s.done.gelgit=1;E.pts(100,300,300);E.gain(['m3'],"Geçidin açık olduğu saatleri buldun. Kayaların arasında bir kâğıt parçası.");E.card('gecit',1);E.render();return}
 SFX.bad();E.pts(-15,300,500);E.toast('O saatlerde su geçidi kapatıyordu. Eşik çizgisinin altına bak.');s.st.gbad.push(+i);E.renderUI();E.panel()}
// ---------- kaptan köşkü: pusula ----------
function hPick(c){const s=S(),o=P().hr;if(s.done.harita)return;if(+c===o.end){s.done.harita=1;E.pts(100,300,300);E.gain(['rota'],'Kaptanın rotası bulundu!');E.card('rota',1);E.render();return}
 SFX.bad();E.pts(-15,300,500);s.st.hmiss++;s.st.hbad.push(+c);E.toast('Rota oraya varmıyor. Yönergeleri adım adım izle.');E.renderUI()}
// ---------- final: sisli kayalıklar ----------
let showT=null;
function fShow(){const s=S(),o=P().fn;if(s.done.final)return;s.st.fshow=1;s.st.fp=[];E.renderUI();SFX.tone(520,.6,'sine',.05);clearTimeout(showT);showT=setTimeout(()=>{if(S().scene==='saklanma'){S().st.fshow=0;E.renderUI()}},o.ms)}
function fTap(c){const s=S(),o=P().fn,st=s.st;if(s.done.final||st.fshow)return;c=+c;const r=Math.floor(c/o.W),q=c%o.W;
 const last=st.fp[st.fp.length-1];if(last==null?q!==0:Math.abs(Math.floor(last/o.W)-r)+Math.abs(last%o.W-q)!==1)return E.toast(st.fp.length?'Kayık yalnız yan kareye gidebilir.':'Soldaki ilk sütundan başla.');
 if(st.fp.includes(c))return;
 if(o.rock.includes(c)){SFX.bad();E.pts(-15,300,500);st.fcrash=c;st.fp=[];E.toast('Kayaya çarptın! Feneri yeniden çevir, kayaları gör.');E.renderUI();setTimeout(()=>{S().st.fcrash=null;E.renderUI()},700);return}
 st.fp.push(c);SFX.tone(400+st.fp.length*30,.15,'triangle',.05);if(q===o.W-1){s.done.final=1;SFX.good();E.pts(100,300,400);E.render();setTimeout(()=>E.go('son'),1600);return}E.renderUI()}

const scenes={
 map:{dark:.1,sky:['#c4d4d8','#e2eaea','#f6f2ea'],
  hid:()=>[{id:'belge',card:'belge',x:520,y:330,kind:'card',lens:'kirmizi',art:`<g transform="translate(520,330) rotate(-12)"><rect x="-18" y="-24" width="36" height="46" fill="#ffb0a0" stroke="#ff5a4a"/><path d="M-10 -12 H10 M-10 -4 H10 M-10 4 H6" stroke="#ff5a4a"/></g>`},
   {id:'fok',x:560,y:690,kind:'secret',art:`<g transform="translate(560,690)"><path d="M-26 6 Q-20 -10 4 -10 Q20 -18 24 -6 Q20 2 10 2 L16 10 H-26Z" fill="${INK}"/><circle cx="18" cy="-10" r="1.5" fill="#fff"/></g>`},{id:'yag1',x:40,y:760,kind:'oil',art:K.oil(40,760)}],
  sound:()=>({wind:[600,.03],drone:[98,146.8],ev:[['bell',16,28],['drip',6,12]]}),
  art:()=>sky+sea(360,'#a8c8cc')+`<path d="M0 800 V560 Q150 520 300 560 Q450 600 600 540 V800Z" fill="${SAND}"/>`+mist(10,1),
  ui:mapUI,
  panel:()=>{const s=S(),n=LOC.filter(l=>s.done[l[0]]).length;
   const t=qsDone()?`Üç çıkarım tamam. Martı'nın yükü <b>${HN[P().hide].toLocaleLowerCase('tr')}</b> içinde. Kumsaldaki yazıya dokun.`:
    allDone()?"Kıyının bütün sırlarını topladın. <b>Pano</b>'yu aç: feneri kim söndürdü, neden, yük nerede?":
    'Sis kıyıyı yutmuş. Martı gemisi kayalıklara oturdu, ama yükünden tek sandık kıyıya vurmadı. Fenerin ışığını oklarla çevir: ışığın düştüğü yer sisten çıkar, ona dokun.';
   return `<h2>Sisli kıyı</h2><p>${t}</p><p class="muted">${n}/5 yer çözüldü · Sis fenerin yağını hızlı yakar.</p><div class="row">${K.talkRow(T)}</div><div class="row" style="margin-top:8px"><button class="btn amb" data-k="board">Panoyu aç</button><button class="btn" data-k="book">Defteri aç</button>${s.oil<70?`<button class="btn" data-k="refill"${s.ff<1?' disabled':''}>Yağ doldur (1 ateş böceği)</button>`:''}</div>`}},

 yag:{dark:.2,sky:['#9ab0b8','#c8d8dc','#eef2ee'],
  sound:()=>({wind:[500,.03],drone:[110,164.8],ev:[['creak',5,9],['drip',3,6]]}),
  hid:()=>[{id:'yag2',x:540,y:740,kind:'oil',art:K.oil(540,740)}],
  art:()=>sky+`<rect x="0" y="0" width="600" height="800" fill="#e8e4dc" opacity=".5"/>${rng(0,7).map(i=>`<path d="M${i*100} 0 V800" stroke="#c8c0b0" stroke-width="2"/>`).join('')}<rect x="0" y="640" width="600" height="160" fill="#b8a890"/><path d="M0 640 H600" stroke="${INK}" stroke-width="3"/>`,
  ui:()=>{const s=S(),o=P().jg,st=s.st,n=o.cap.length,w=Math.min(150,480/(n+1));let u='';
   const maxC=Math.max(...o.cap);
   const can=(x,i,lab,cap,v)=>{const h=60+cap/maxC*200,y=600-h,sel=st.jsel===i;return `<g data-k="jg:${i}" style="cursor:pointer"><rect x="${x-w*.4}" y="${y}" width="${w*.8}" height="${h}" rx="10" fill="#f8f4ec" stroke="${sel?CORAL:INK}" stroke-width="${sel?5:2.5}"/>${cap?`<rect x="${x-w*.4+4}" y="${600-4-(h-8)*v/cap}" width="${w*.8-8}" height="${(h-8)*v/cap}" rx="6" fill="#e8b040"/>`:`<path d="M${x-w*.3} ${y+40} Q${x} ${y+10} ${x+w*.3} ${y+40}" stroke="#e8b040" stroke-width="8" fill="none"/>`}<text x="${x}" y="${y-12}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="17" fill="${INK}">${lab}</text>${cap?`<text x="${x}" y="630" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="22" fill="${INK}">${v}/${cap}</text>`:''}</g>`};
   let x0=300-(n+(o.src?1:0))*w/2+w/2;if(o.src){u+=can(x0,-1,'Yağ deposu',0,0);x0+=w}
   o.cap.forEach((c,i)=>u+=can(x0+i*w,i,`${c} litrelik`,c,st.jv[i]));
   u+=`<text x="300" y="690" text-anchor="middle" font-family="Inter" font-size="15" fill="${INK}">Bir kaba dokun, sonra dökeceğin yere dokun · Hamle: ${st.jm}</text>`;
   return u},
  panel:()=>{const s=S(),o=P().jg;return s.done.yag?`<h2>Fener odası</h2><p>Lamba yeniden yanıyor. Yağ vanası birileri tarafından kapatılmış; vananın koluna bir <b>kaptan düğümü</b> atılmış. O düğümü ancak gemi kaptanları atar.</p><div class="row">${back}</div>`:
   `<h2>Fener odası</h2><p>Fenerin lambası tam <b>${o.t} litre</b> yağla yanar, ne eksik ne fazla. Elinde yalnız ${o.cap.join(' ve ')} litrelik kaplar var.${o.src?' Depodan istediğin kadar yağ alabilirsin; fazlasını depoya geri dökebilirsin.':' Depo yok: kaplardaki yağı birbirine aktararak ölç.'}</p><p class="muted">Bir kapta tam ${o.t} litre olunca lamba dolar.</p><div class="row"><button class="btn" data-k="jr">Baştan</button>${E.hintBtn('yag')}${back}</div>`}},

 iskele:{dark:.12,sky:['#b0c8d0','#d8e6e8','#f4f0e8'],
  sound:()=>({wind:[700,.03],drone:[130.8,196],ev:[['drip',2,5],['bell',14,24]]}),
  hid:()=>[{id:'yengec',x:560,y:160,kind:'secret',lens:'mavi',art:`<g transform="translate(560,160)" fill="#3aa0ff"><ellipse rx="14" ry="9"/><path d="M-12 -4 L-22 -14 M12 -4 L22 -14 M-10 6 L-18 12 M10 6 L18 12" stroke="#3aa0ff" stroke-width="3"/></g>`}],
  art:()=>sky+sea(200,'#8ab8c0')+`<rect x="0" y="120" width="600" height="40" fill="${WOOD}"/>${rng(0,10).map(i=>`<path d="M${i*64} 120 V200" stroke="${WOOD}" stroke-width="8"/>`).join('')}`,
  ui:()=>{const s=S(),o=P().ip,ok=s.done.iskele,q=ok?-1:o.q[s.st.iq];let u='';
   o.rp.forEach((R,i)=>{u+=`<path d="${ropePath(o,i)}" stroke="${o.col[i]}" stroke-width="5" fill="none" stroke-linecap="round" opacity="${ok?.6:.95}"/>`});
   o.rp.forEach((R,i)=>{const [x,y]=R[0];u+=`<circle cx="${x}" cy="${y}" r="${i===q?16:10}" fill="${i===q?CORAL:'#f8f4ec'}" stroke="${INK}" stroke-width="2"/>${E.cb&&i===q?`<text x="${x}" y="${y+6}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="16" fill="#fff">★</text>`:''}`});
   o.bx.forEach((x,j)=>u+=`<g data-k="ib:${j}" style="cursor:pointer"><rect x="${x-40}" y="640" width="80" height="90" fill="transparent"/>${boat(x,690,1,['#8a5a3a','#5a7a8a','#7a6a3a','#6a4a6a','#4a6a4a','#8a4a3a','#5a5a7a'][j])}<text x="${x}" y="726" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="18" fill="${INK}">${j+1}</text></g>`);
   return u},
  panel:()=>{const s=S();return s.done.iskele?`<h2>İskele</h2><p>İplerden biri Martı'nın <b>filikasına</b> bağlı. Filika batıştan <b>önce</b> denize indirilmiş ve içinde kuru erzak var: biri batışı önceden biliyormuş.</p><div class="row">${back}</div>`:
   `<h2>İskele</h2><p>Fırtınada iskeledeki ipler birbirine dolanmış. Kırmızı şamandıradan başlayan ipi gözünle izle ve bağlı olduğu kayığa dokun.</p><p class="muted">İp ${s.st.iq+1}/${P().ip.q.length}</p><div class="row">${E.hintBtn('iskele')}${back}</div>`}},

 kulube:{dark:.15,sky:['#d8ccb8','#ece4d4','#f8f4ec'],
  sound:()=>({wind:[600,.025],drone:[110,146.8],ev:[['creak',6,12],['drip',4,8]]}),
  hid:()=>[{id:'kedi',x:540,y:150,kind:'secret',art:`<g transform="translate(540,150)"><path d="M-16 14 Q-18 -6 -10 -12 L-12 -24 L-3 -14 H3 L12 -24 L10 -12 Q18 -6 16 14Z" fill="${INK}"/><ellipse cx="-6" cy="-4" rx="3" ry="2.2" fill="#d8ff6a"/><ellipse cx="6" cy="-4" rx="3" ry="2.2" fill="#d8ff6a"/></g>`}],
  art:()=>sky+`<rect x="0" y="0" width="600" height="800" fill="${WOOD}" opacity=".18"/>${rng(0,6).map(i=>`<path d="M${i*110} 0 Q${i*110+40} 400 ${i*110} 800" stroke="#c8b8a0" stroke-width="2" fill="none" opacity=".6"/>`).join('')}`+person('zehra',520,800,1),
  ui:()=>{const s=S(),o=P(),st=s.st,ok=s.done.kulube;let u=`<rect x="50" y="130" width="500" height="${70+o.vb.length*58}" rx="6" fill="#fffaf0" stroke="#8a7a60" stroke-width="2"/><text x="300" y="164" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="16" fill="#5a4a30">Zehra'nın defteri: silinmiş fiiller</text>`;
   o.vb.forEach((W,i)=>{const y=210+i*58,done=ok||i<st.vq,cur=!ok&&i===st.vq;u+=`<text x="70" y="${y}" font-family="Cinzel,serif" font-weight="700" font-size="22" fill="${done?'#1a6a4a':INK}">${up(W.r)}${done?up(W.p.join('')):cur?`<tspan fill="${CORAL}">${up(st.vw.join(''))}</tspan>___`:'___'}</text><text x="70" y="${y+20}" font-family="Inter" font-size="13" fill="#5a6a74">${W.m}</text>`});
   if(!ok){const W=o.vb[st.vq],B=W.bank,bw=Math.min(110,520/B.length);B.forEach((b,i)=>u+=tile(300-B.length*bw/2+i*bw+4,620,bw-8,62,'-'+up(b),{k:'vt:'+b,fs:22}))}
   return u},
  panel:()=>{const s=S();return s.done.kulube?`<h2>Balıkçı kulübesi</h2><p>Zehra'nın gece tuttuğu not çözüldü: <i>"Kaptan filikaya bindi, yükü önceden indirdiler; gemi kayalara bile bile sürüldü."</i></p><div class="row">${back}</div>`:
   `<h2>Balıkçı kulübesi</h2><p>Balıkçı Zehra o gece duyduklarını defterine yazmış, ama ıslanan sayfada fiillerin ekleri silinmiş. Her satırın altında ne anlattığı yazıyor: kökün arkasına ekleri <b>doğru sırayla</b> diz.</p><p class="muted">Sıra: kök → olumsuzluk → zaman → kişi</p><div class="row"><button class="btn" data-k="vundo">Son eki sil</button>${E.hintBtn('kulube')}${back}</div>`}},

 gelgit:{dark:.1,sky:['#a8c0cc','#d0e0e4','#f4f0e6'],
  sound:()=>({wind:[800,.04],drone:[98,146.8],ev:[['drip',2,4]]}),
  art:()=>sky+sea(620,'#8ab8c0')+`<path d="M0 640 L80 560 L160 620 L240 540 L330 610 L420 530 L520 600 L600 560 V800 H0Z" fill="#6a7a84"/>`,
  ui:()=>{const o=P().gt,s=S(),gx=60,gy=150,gw=480,gh=300,y=h=>gy+gh-(h/o.hmax)*gh;let u=`<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="#fbfaf6" stroke="${INK}" stroke-width="2"/>`;
   for(let t=0;t<=24;t+=2){const x=gx+t/24*gw;u+=`<path d="M${x} ${gy} V${gy+gh}" stroke="#c8d4d8" stroke-width="1"/><text x="${x}" y="${gy+gh+20}" text-anchor="middle" font-family="Inter" font-size="12" fill="${INK}">${String(t).padStart(2,'0')}</text>`}
   for(let h=0;h<=o.hmax;h+=.5){u+=`<path d="M${gx} ${y(h)} H${gx+gw}" stroke="#e0e8ea"/>`;if(o.labels||h%1===0)u+=`<text x="${gx-8}" y="${y(h)+4}" text-anchor="end" font-family="Inter" font-size="11" fill="${INK}">${h}</text>`}
   let d='';for(let t=0;t<=24.01;t+=.25)d+=(t?' L':'M')+(gx+t/24*gw).toFixed(1)+' '+y(tideH(o,t)).toFixed(1);u+=`<path d="${d}" stroke="#3a8aa0" stroke-width="3.5" fill="none"/>`;
   u+=`<path d="M${gx} ${y(o.th)} H${gx+gw}" stroke="${CORAL}" stroke-width="2.5" stroke-dasharray="8 5"/><text x="${gx+gw-4}" y="${y(o.th)-6}" text-anchor="end" font-family="Inter" font-weight="700" font-size="13" fill="${CORAL}">geçit eşiği ${o.thTxt}</text>`;
   if(o.storm)u+=`<text x="${gx+6}" y="${gy+18}" font-family="Inter" font-size="12" fill="${INK}">Çizelge fırtınasız güne göre</text>`;
   u+=`<text x="300" y="${gy-14}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="18" fill="${INK}">Gelgit çizelgesi · deniz seviyesi (m)</text>`;
   return u},
  panel:()=>{const s=S(),o=P().gt;return s.done.gelgit?`<h2>Kayalık geçit</h2><p>Geçit o gece yalnız <b>${o.opts[o.ans]}</b> arası açıktı. Yükü taşıyanlar tam o saatlerde geçmiş; geçidin öbür ucu ${HDIR[P().hide]} çıkıyor.</p><div class="row">${back}</div>`:
   `<h2>Kayalık geçit</h2><p>Kayalıklardaki geçit ancak deniz <b>eşik çizgisinin altındayken</b> yürünebiliyor. Yük gece yarısından sonra geçitten taşındı.${o.storm?' Ama Yaşar Reis uyarıyor: "O gece fırtına denizi <b>yarım metre</b> yükseltti."':''} Geçit hangi saatler arasında açıktı?</p><div class="row">${o.opts.map((t,i)=>`<button class="btn ${s.st.gbad.includes(i)?'':'amb'}" data-k="gp:${i}"${s.st.gbad.includes(i)?' disabled':''}>${t}</button>`).join('')}</div><div class="row" style="margin-top:8px">${E.hintBtn('gelgit')}${back}</div>`}},

 harita:{dark:.12,sky:['#d8d0c0','#ece6d8','#f8f4ec'],
  sound:()=>({drone:[130.8,196],ev:[['tick',1,1.02],['creak',8,14]]}),
  art:()=>sky+`<rect x="0" y="0" width="600" height="800" fill="${WOOD}" opacity=".2"/>`,
  ui:()=>{const s=S(),o=P().hr,N=o.N,cs=Math.min(64,460/N),gx=300-N*cs/2,gy=170,ok=s.done.harita;let u=`<rect x="${gx-10}" y="${gy-10}" width="${N*cs+20}" height="${N*cs+20}" fill="#f4ecd8" stroke="#8a6a40" stroke-width="3"/>`;
   for(let r=0;r<N;r++)for(let c=0;c<N;c++){const id=r*N+c,x=gx+c*cs,y=gy+r*cs,isl=o.isl.includes(id),bad=s.st.hbad.includes(id),fin=ok&&id===o.end;
    u+=`<g data-k="hc:${id}" style="cursor:pointer"><rect x="${x}" y="${y}" width="${cs}" height="${cs}" fill="${fin?GOLD:isl?'#c8b080':'#cfe4e8'}" stroke="#a8bcc0"/>${isl?`<path d="M${x+cs*.2} ${y+cs*.75} Q${x+cs*.5} ${y+cs*.15} ${x+cs*.8} ${y+cs*.75}Z" fill="#8a9a5a"/>`:''}${bad?`<path d="M${x+10} ${y+10} L${x+cs-10} ${y+cs-10} M${x+cs-10} ${y+10} L${x+10} ${y+cs-10}" stroke="${CORAL}" stroke-width="3"/>`:''}</g>`}
   const [sr,sc]=[Math.floor(o.start/N),o.start%N];u+=`<g transform="translate(${gx+(sc+.5)*cs},${gy+(sr+.5)*cs}) scale(.28)">${lighthouse(0,90,1,1)}</g>`;
   u+=`<g transform="translate(${gx+N*cs+4},${gy-4})"><path d="M0 -22 L6 0 L0 22 L-6 0Z" fill="${CORAL}"/><text y="-28" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="14" fill="${INK}">K</text></g>`;
   if(ok){let [r,c]=[sr,sc],d='M'+(gx+(c+.5)*cs)+' '+(gy+(r+.5)*cs);o.path.forEach(([rr,cc])=>d+=' L'+(gx+(cc+.5)*cs)+' '+(gy+(rr+.5)*cs));u+=`<path d="${d}" stroke="${CORAL}" stroke-width="4" fill="none" stroke-dasharray="6 5"/>`}
   const ly=gy+N*cs+40;u+=`<rect x="40" y="${ly-26}" width="520" height="${o.steps.length*26+24}" rx="8" fill="#fffaf0" stroke="#8a6a40"/>`+o.steps.map((t,i)=>`<text x="60" y="${ly+i*26}" font-family="Georgia" font-style="italic" font-size="17" fill="${INK}">${i+1}. ${t}</text>`).join('');
   return u},
  panel:()=>{const s=S(),o=P().hr;return s.done.harita?`<h2>Kaptan köşkü</h2><p>Kaptan Mahir'in seyir defterinde gizli rota: fenerden başlayıp ${HDIR[P().hide]} varan yol. Rotanın yanında Mahir'in kendi el yazısı.</p><div class="row">${back}</div>`:
   `<h2>Kaptan köşkü</h2><p>Kaptanın masasında bir harita ve fenerden başlayan yönergeler var. Yönergeleri izle ve rotanın <b>bittiği kareye</b> dokun.${o.rel?' Yönergeler gemiye göre: başta burun <b>kuzeye</b> bakıyor; "sağa dön" dersen burun da döner.':''}</p><div class="row">${E.hintBtn('harita')}${back}</div>`}},

 saklanma:{dark:.18,sky:['#8aa0a8','#b8c8cc','#dce4e0'],
  sound:()=>({wind:[600,.04],drone:[73.4,110],ev:[['drip',2,4],['bell',10,18]]}),
  art:()=>sky+sea(160,'#7aa0a8')+mist(8,3)+person('mahir',540,190,.6,CORAL),
  ui:()=>{const s=S(),o=P().fn,st=s.st,W=o.W,H=o.H,cs=Math.min(74,520/W),gx=300-W*cs/2,gy=230,ok=s.done.final;let u='';
   for(let r=0;r<H;r++)for(let c=0;c<W;c++){const id=r*W+c,x=gx+c*cs,y=gy+r*cs,rock=o.rock.includes(id),vis=st.fshow||ok||st.fcrash===id,inP=st.fp.includes(id);
    u+=`<g data-k="fc:${id}" style="cursor:pointer"><rect x="${x+1}" y="${y+1}" width="${cs-2}" height="${cs-2}" rx="6" fill="${inP?'#fff4c0':'#9ab8c0'}" opacity="${inP?1:.7}"/>${rock&&vis?`<path d="M${x+cs*.15} ${y+cs*.85} L${x+cs*.35} ${y+cs*.2} L${x+cs*.7} ${y+cs*.15} L${x+cs*.88} ${y+cs*.85}Z" fill="${st.fcrash===id?CORAL:'#4a5a64'}"/>`:''}</g>`}
   if(!st.fshow&&!ok)u+=`<rect x="${gx}" y="${gy}" width="${W*cs}" height="${H*cs}" fill="#fff" opacity=".35" pointer-events="none"/>`;
   const last=st.fp[st.fp.length-1];if(last!=null)u+=boat(gx+(last%W+.5)*cs,gy+(Math.floor(last/W)+.5)*cs,.7,CORAL);
   u+=`<text x="${gx}" y="${gy-12}" font-family="Inter" font-weight="700" font-size="15" fill="${INK}">▶ Başlangıç</text><text x="${gx+W*cs}" y="${gy-12}" text-anchor="end" font-family="Inter" font-weight="700" font-size="15" fill="${INK}">${HN[P().hide]} ▶</text>`;
   return u},
  panel:()=>{const s=S(),o=P().fn;return `<h2>${HN[P().hide]}</h2><p>Kaptan Mahir yükü sise saklanarak kaçırmaya çalışıyor! Kayıkla peşine düş. Feneri çevirince kayalar <b>${(o.ms/1000).toFixed(1)} saniye</b> görünür, sonra sis kapanır. Soldan başla, kayalara çarpmadan sağ kıyıya kadar yan yana kareleri seç.</p><div class="row"><button class="btn pri" data-k="fshow"${s.st.fshow?' disabled':''}>Feneri çevir</button>${E.hintBtn('final')}</div>`}},

 son:{noDark:1,sky:['#ffd8c0','#ffeede','#fff8f0'],
  sound:()=>({drone:[130.8,164.8,196],ev:[['bell',3,6]]}),
  art:()=>sky+`<circle cx="420" cy="240" r="70" fill="#fff4d8"/>`+sea(500,'#a8d0d8')+lighthouse(150,520,1.2,1)+`<path d="M0 800 V640 Q300 600 600 640 V800Z" fill="${SAND}"/>`+person('yasar',260,800,1,GOLD)+person('zehra',360,800,.95,GOLD)+person('deniz',450,800,.85,GOLD)+person('mahir',550,800,.9,CORAL),
  ui:()=>'',
  panel:()=>`<h2>Sis kalktı</h2><p>Martı'nın yükü sandık sandık iskeleye geri taşındı. Sigortacı Kaptan Mahir'in belgelerini yırttı; Yaşar Reis feneri bir daha hiç söndürmeyeceğine yemin etti.</p><div class="row"><button class="btn pri" data-k="end">Vakayı kapat</button></div>`}
};

// ---------- kanıt kartları, sorular, konuşmalar ----------
const CARDS_={
 vana:{t:'Kaptan düğümü',x:'Fenerin yağ vanası kapatılıp koluna bir kaptan düğümü atılmış.',src:'Fener odası',sup:{q1:'mahir'}},
 filika:{t:'Önceden indirilen filika',x:"Martı'nın filikası batıştan önce denize indirilmiş, içinde erzak var.",src:'İskele',sup:{q1:'mahir',q2:'sigorta'}},
 sozler:{t:"Zehra'nın notu",x:'"Kaptan filikaya bindi, yükü önceden indirdiler; gemi kayalara bile bile sürüldü."',src:'Balıkçı kulübesi',sup:{q2:'sigorta'}},
 gecit:{t:'Gece geçidi',x:o=>`Yük geçit açıkken taşındı; geçidin öbür ucu ${HDIR[o.hide]} çıkıyor.`,src:'Kayalık geçit',sup:{q3:o=>o.hide}},
 rota:{t:'Gizli rota',x:o=>`Kaptanın seyir defterinde fenerden ${HDIR[o.hide]} giden rota, Mahir'in el yazısıyla.`,src:'Kaptan köşkü',sup:{q1:'mahir',q3:o=>o.hide}},
 belge:{t:'Sigorta belgesi',x:"Kırmızı ışıkta kumda yarı gömülü belge: Martı'nın yükü batıştan bir hafta önce üç katı değere sigortalanmış.",src:'Kıyı (kırmızı cam)',sup:{q2:'sigorta'}},
 mektup:{t:"Mahir'in mektubu",x:'"Sigortacı gelince hepimiz zengin oluruz."',src:'Defter',sup:{q1:'mahir',q2:'sigorta'}},
 dolu:{t:'Dolu depo',x:'Yaşar: "Akşam depoyu ağzına kadar doldurmuştum!"',src:'Yaşar Reis'},
 ziyaret:{t:'Akşam ziyareti',x:'Yaşar: "Kaptan Mahir o akşam fenere çıktı, manzaraya bakacağım dedi."',src:'Yaşar Reis',sup:{q1:'mahir'}},
 yuk:{t:'Kaybolan yük',x:'Zehra: "Bir gemi batar da tek sandık kıyıya vurmaz mı?"',src:'Balıkçı Zehra',sup:{q2:'sigorta'}},
 uyku:{t:'Uyuyakalan çırak',x:'Zehra: "Çırak Deniz o gece uyuyakaldı."',src:'Balıkçı Zehra',sup:{q1:'deniz'}},
 serbet:{t:'Kaptanın şerbeti',x:'Deniz: "Kaptan bana bir şişe şerbet getirdi, içince uyumuşum!"',src:'Çırak Deniz',sup:{q1:'mahir'}},
 unutkan:{t:'"Yaşar unutmuştur"',x:'Deniz: "Yaşar Usta yaşlı, belki yağı unuttu."',src:'Çırak Deniz',sup:{q1:'yasar'}},
 kaza:{t:'"Kaza işte"',x:'Mahir: "Sis ve fırtına, kaza işte!"',src:'Kaptan Mahir',sup:{q2:'kaza'}},
 intikam:{t:'Eski kavga',x:'Mahir: "Yaşar beni sevmez; intikam için söndürmüştür."',src:'Kaptan Mahir',sup:{q2:'intikam'}},
 sigortali:{t:'Sigortalı yük',x:'Mahir sigortayı kabul etti, değeri sorulunca sustu.',src:'Kaptan Mahir',sup:{q2:'sigorta'}}};
const QUESTIONS=[
 {id:'q1',q:'Feneri kim söndürdü?',need:2,opts:()=>[['yasar','Fener bekçisi Yaşar'],['deniz','Çırak Deniz'],['zehra','Balıkçı Zehra'],['mahir','Kaptan Mahir']],answer:()=>'mahir',ok:'Kaptan Mahir: düğüm, şerbet ve rota onu gösteriyor.',
  wrong:a=>({yasar:'Yaşar depoyu doldurduğunu söylüyor; vanayı kapatan düğüm ise bir kaptanın.',deniz:'Deniz uyuyordu, ama neden uyudu?',zehra:'Zehra her şeyi defterine yazan tanık.'})[a]},
 {id:'q2',q:'Neden söndürdü?',need:2,opts:()=>[['sigorta','Gemiyi batırıp sigorta parasını almak'],['intikam','Yaşar Reis\'ten intikam'],['kaza','Bir kaza, kasıt yok'],['kacak','Kaçak mal saklamak']],answer:()=>'sigorta',ok:'Sigorta dolandırıcılığı: yük önceden indirildi, gemi bile bile batırıldı.',
  wrong:a=>({intikam:'İntikam hikâyesini kim anlattı?',kaza:'Önceden indirilen filika kaza olmadığını gösteriyor.',kacak:'Yük kaçak değil, kayıtlı; ama değeri şişirilmiş.'})[a]},
 {id:'q3',q:'Martı\'nın yükü nerede?',need:2,opts:()=>HIDES.map(k=>[k,HN[k]]),answer:o=>o.hide,ok:'Yer belli. Kumsaldaki yazıya dokun.',wrong:()=>'Geçit ve rota başka bir yeri gösteriyor.'}];
const T={TP:['Yaşar','Zehra','Deniz','Mahir'],TPF:['Fener bekçisi Yaşar Reis','Balıkçı Zehra','Çırak Deniz','Kaptan Mahir'],TALK:[
 [{id:'gece',q:'Fener neden söndü?',a:'Yağ bitti diyorlar ama ben akşam depoyu ağzına kadar doldurmuştum!',card:'dolu'},{id:'kaptan',q:'O akşam fenere kim geldi?',a:'Kaptan Mahir çıktı yukarı, "manzaraya bakacağım" dedi. Sisli havada manzara mı olur?',card:'ziyaret'}],
 [{id:'yuk',q:'Batıştan sonra ne gördün?',a:'Bir gemi batar da tek sandık kıyıya vurmaz mı? Yük sanki hiç gemide değildi.',card:'yuk'},{id:'deniz',q:'Fenerde kim nöbetteydi?',a:'Çırak Deniz. Ama o gece uyuyakalmış, sabah ağlayarak geldi.',card:'uyku'}],
 [{id:'uyku',need:'uyku',q:'Nasıl uyuyakaldın?',a:'Kaptan bana bir şişe şerbet getirdi, "nöbet uzun" dedi. İçince gözlerim kapandı!',card:'serbet'},{id:'yasar',q:'Sence ne oldu?',a:'Yaşar Usta yaşlandı, belki yağı unutmuştur…',card:'unutkan'}],
 [{id:'kaza',q:'Gemine ne oldu?',a:'Sis ve fırtına, kaza işte! Fener sönmeseydi batmazdık.',card:'kaza'},{id:'intikam',q:'Kim söndürmüş olabilir?',a:'Yaşar beni hiç sevmez. İntikam için söndürmüştür.',card:'intikam'},{id:'sigorta',need:'belge',q:'Yükün sigortası var mıydı?',a:'Her kaptan yükünü sigortalatır… Değeri mi? Bunu sana söylemek zorunda değilim.',card:'sigortali'}]]};

// ---------- bölüm girişi ----------
const OPA=`<rect width="300" height="170" fill="#ffd8a0"/><rect x="40" y="20" width="220" height="130" fill="#f8efd8" stroke="#8a6a40" stroke-width="3"/><path d="M60 120 Q150 90 240 120" stroke="#5a8aa0" stroke-width="3" fill="none"/>${lighthouse(200,110,.4,1)}<text x="110" y="70" font-family="Georgia" font-style="italic" font-size="12" fill="#5a4a30">sisli kıyı</text>`;
const OPB=`<rect width="300" height="170" fill="#c8d8dc"/>${sea(110,'#8ab8c0')}${mist(5,2)}<g transform="translate(150,110) rotate(-14)">${boat(0,0,1.3,'#6a4a34')}</g><path d="M100 140 L120 120 L140 140Z M180 146 L196 126 L212 146Z" fill="#4a5a64"/>`;
const OPC=`<rect width="300" height="170" fill="#9ab0b8"/>${lighthouse(220,168,.75,0)}${person('yasar',90,168,.85,GOLD)}`;

EK.add({
 id:'vaka6',title:'Vaka 6 · Sisli Fener',start:'map',scenes,
 thumb:`<rect width="80" height="80" fill="#d4e2e4"/><rect y="50" width="80" height="30" fill="#8ab8c0"/>${lighthouse(52,62,.3,1)}<ellipse cx="22" cy="40" rx="26" ry="6" fill="#fff" opacity=".7"/><ellipse cx="50" cy="56" rx="30" ry="5" fill="#fff" opacity=".6"/>`,
 blurb:'Sisli gecede fener söndü, Martı gemisi kayalıklara oturdu. Ama yükünden tek sandık bile kıyıya vurmadı.',
 region:'Sisli kıyı ve deniz feneri',color:'#e8a090',dark:.15,
 badges:[{id:'pusula',n:'Pusula Ustası',d:'Kaptanın rotasını ilk denemede bul.',g:'compass',t:s=>!s.st.hmiss}],
 opening:[{art:OPA,t:"Rıfat'ın sandığından çıkan harita seni sisli bir kıyıya, eski bir deniz fenerine götürdü."},
  {art:OPB,t:'Vardığın gece sis kıyıyı yutmuştu. Fener söndü ve <b>Martı</b> gemisi kayalıklara oturdu.'},
  {art:OPC,t:'Fener bekçisi <b>Yaşar Reis</b>: "Kırk yıldır bu feneri bir gece bile söndürmedim. Biri onu söndürdü, Fenerci. Kim, neden?"'}],
 fragments:['m1','m2','m3','sozler','rota'],
 PL:LOC,puzzles:['yag','iskele','kulube','gelgit','harita','q1','q2','q3','final'],
 runes:[],letterFr:['m1','m2','m3'],letterTitle:"Mahir'in mektubu",
 cards:CARDS_,questions:QUESTIONS,
 startLenses:['mavi','kirmizi'],
 onLetter:()=>E.card('mektup'),
 onEnter:n=>{if(n!=='map')K.entry('fogin',1500)},
 fixState:s=>{s.st.asked=s.st.asked||{}},
 lenses:{mavi:{name:'Mavi cam',desc:'Mavi ışık suyun altını gösterir.'},kirmizi:{name:'Kırmızı cam',desc:'Kırmızı ışık kumun altındaki mürekkebi gösterir.'}},
 inkLens:'mavi',oilRate:.17,oilPanelAt:70,
 soundKey:s=>s.done.final?'d':'',
 secrets:{fok:{name:'Kayadaki fok',msg:'Kıyıdaki kayada uyuyan bir fok.'},yengec:{name:'Yengeç',msg:'Mavi ışıkta iskelenin altında bir yengeç.'},kedi:{name:'Kulübe kedisi',msg:'Ağların arasında uyuklayan bir kedi: +1 ateş böceği.',reward:s=>s.ff+=1}},
 ranks:[[1350,'Efsane Fenerci'],[900,'Usta Fenerci'],[-1e9,'Çırak Fenerci']],
 endText:'Sis kalktı, fener yeniden yanıyor. Kaptan Mahir limana sahte sigorta belgeleriyle girdiği gün tutuklandı.',
 teaser:"Mahir'in defterinde bir not: çöldeki bir kervansaraydan gelecek \"kum saatli\" bir sandık. Yeni vaka yakında.",
 next:'Kum Saati',
 generate(R,lv='normal'){const o={};o.hide=R.pick(HIDES);o.easy=lv==='kolay'?1:0;o.usta=lv==='usta'?1:0;const li={kolay:0,normal:1,usta:2}[lv];
  // yağ ölçme
  const solveJ=(cap,src,t)=>{const n=cap.length,start=src?cap.map(()=>0):[cap[0],...cap.slice(1).map(()=>0)],key=v=>v.join(),seen={[key(start)]:0},Q=[start];
   while(Q.length){const v=Q.shift(),d=seen[key(v)];if(v.includes(t))return d;const nx=[];for(let i=0;i<n;i++){if(src){nx.push(v.map((x,j)=>j===i?cap[i]:x));nx.push(v.map((x,j)=>j===i?0:x))}for(let j=0;j<n;j++)if(i!==j){const m=Math.min(v[i],cap[j]-v[j]);if(m>0){const w=[...v];w[i]-=m;w[j]+=m;nx.push(w)}}}
    for(const w of nx){const k=key(w);if(seen[k]==null){seen[k]=d+1;Q.push(w)}}}return null};
  for(let g=0;g<500;g++){let cap,src,t;if(li<2){src=1;const a=3+R.int(4),b=a+2+R.int(5);cap=[a,b];t=1+R.int(b-1)}else{src=0;const c=[[8,5,3],[10,7,3],[12,7,5],[9,7,2],[11,6,5],[10,6,4]][R.int(6)];cap=c;t=1+R.int(c[0]-1)}
   if(cap.includes(t))continue;const d=solveJ(cap,src,t),rgx=[[4,6],[6,10],[7,14]][li];if(d!=null&&d>=rgx[0]&&d<=rgx[1]){o.jg={cap,src,t,best:d};break}}
  o.jg.v0=o.jg.src?o.jg.cap.map(()=>0):[o.jg.cap[0],...o.jg.cap.slice(1).map(()=>0)];
  // ipler
  const n=[4,5,6][li],lv2=[2,3,4][li],bx=rng(0,n).map(i=>300-(n-1)*90/2+i*90),perm=R.shuffle(rng(0,n));
  const rp=rng(0,n).map(i=>{const pts=[[bx[i],250]];for(let L=1;L<=lv2;L++)pts.push([70+R.int(461),250+L*(380/(lv2+1))]);pts.push([bx[perm[i]],640]);return pts});
  const COLS=[['#e8806a','#3a8aa0','#c8a030','#6a5a9a','#4a8a5a','#a85a7a'],['#7a5a3a','#5a6a7a','#7a5a3a','#5a6a7a','#7a5a3a','#5a6a7a'],['#6a5a4a','#6a5a4a','#6a5a4a','#6a5a4a','#6a5a4a','#6a5a4a']][li];
  o.ip={rp,perm,bx,col:COLS.slice(0,n),q:R.shuffle(rng(0,n)).slice(0,3)};
  // fiiller
  const cnt=[3,4,4][li],nd=[0,1,2][li];o.vb=R.shuffle(VB).slice(0,cnt).map(W=>{const dec=[];W.p.forEach(p=>{const a=ALT[p];if(a&&!W.p.includes(a)&&!dec.includes(a))dec.push(a)});return {...W,bank:R.shuffle([...W.p,...R.shuffle(dec).slice(0,nd)])}});
  // gelgit
  const fmt=h=>String(Math.floor(h)).padStart(2,'0')+':'+(h%1?String(Math.round(h%1*60)).padStart(2,'0'):'00'),rnd=h=>Math.round(h*2)/2;
  for(let g=0;g<500&&!o.gt;g++){const A=1+R.int(5)*.1,m=A+.3,t0=R.int(24)*.5,storm=li===2?.5:0,hmax=Math.ceil((m+A+storm)*2)/2+.5,th=[.8,1,1.2][R.int(3)];
   const open=[];for(let t=0;t<12;t+=.25)if(tideH({m:m+storm,A,t0},t)<th)open.push(t);if(!open.length)continue;
   let s0=open[0],e=open[0];for(const t of open){if(t-e>.26)break;e=t}if(s0===0)continue;const W0=[rnd(s0),rnd(e+.25)];if(W0[1]-W0[0]<1||W0[1]>=12)continue;
   if(storm){const op2=[];for(let t=0;t<12;t+=.25)if(tideH({m,A,t0},t)<th)op2.push(t);if(!op2.length||rnd(op2[0])===W0[0])continue}
   const opts=[W0];let tries=0;while(opts.length<4&&tries++<200){const sh=(2+R.int(10))*(R.int(2)?1:-1)*.5,c=[W0[0]+sh,W0[1]+sh];if(c[0]>=0&&c[1]<=12&&!opts.some(x=>Math.abs(x[0]-c[0])<1))opts.push(c)}
   if(opts.length<4)continue;const so=R.shuffle(opts);o.gt={m,A,t0,th,thTxt:th+' m',storm,hmax,labels:li===0,opts:so.map(([a,b])=>`${fmt(a)} – ${fmt(b)}`),ans:so.indexOf(W0)}}
  // pusula
  const N=[6,7,8][li],ns=[3,5,4][li],rel=li===2;let hr=null;
  for(let g=0;g<5000&&!hr;g++){const isl=R.shuffle(rng(0,N*N)).slice(0,Math.round(N*N*.15)),start=R.pick(rng(0,N*N).filter(i=>!isl.includes(i)));let [r,c]=[Math.floor(start/N),start%N],hd=0,pd=-9;const steps=[],path=[];let okk=true;
   const DN=['kuzey','doğu','güney','batı'],DV=[[-1,0],[0,1],[1,0],[0,-1]];
   for(let k=0;k<ns&&okk;k++){let dir,txt;if(rel){const turn=R.pick([-1,0,1]);hd=(hd+turn+4)%4;dir=hd;const kk=1+R.int(3);txt=(turn<0?'Sola dön, ':turn>0?'Sağa dön, ':'Düz devam, ')+kk+' kare ilerle';var dist=kk}else{dir=R.int(4);if(dir===pd){okk=false;break}pd=dir;var dist=1+R.int(3);txt=`${dist} kare ${DN[dir]}ya`.replace('kuzeyya','kuzeye').replace('doğuya','doğuya').replace('güneyya','güneye').replace('batıya','batıya')}
    for(let t=0;t<dist;t++){r+=DV[dir][0];c+=DV[dir][1];if(r<0||r>=N||c<0||c>=N||isl.includes(r*N+c)){okk=false;break}path.push([r,c])}steps.push(txt)}
   const end=r*N+c;if(okk&&end!==start&&new Set(path.map(p=>p.join())).size===path.length)hr={N,isl,start,steps,path,end,rel}}
  o.hr=hr;
  // final: sisli kayalıklar
  const W=7,H=[4,4,5][li];let fn=null;for(let g=0;g<2000&&!fn;g++){const rock=R.shuffle(rng(0,W*H)).slice(0,Math.round(W*H*[.3,.36,.4][li]));
   const seen=new Set(),Q=[];for(let r=0;r<H;r++)if(!rock.includes(r*W)){seen.add(r*W);Q.push(r*W)}let ok=false;while(Q.length){const c=Q.shift();if(c%W===W-1){ok=true;break}const r=Math.floor(c/W),q=c%W;for(const [dr,dq] of [[1,0],[-1,0],[0,1],[0,-1]]){const nr=r+dr,nq=q+dq,id=nr*W+nq;if(nr>=0&&nr<H&&nq>=0&&nq<W&&!rock.includes(id)&&!seen.has(id)){seen.add(id);Q.push(id)}}}
   if(ok)fn={W,H,rock,ms:[4000,2500,1500][li]}}
  o.fn=fn;
  do{o.ltrOrd=R.shuffle([0,1,2])}while(o.ltrOrd.join()==='0,1,2');do{o.ltrFlip=[0,1,2].map(()=>R.int(2))}while(!o.ltrFlip.some(Boolean));
  return o},
 freshState:o=>({bi:0,jv:[...o.jg.v0],jsel:null,jm:0,iq:0,vq:0,vw:[],gbad:[],hmiss:0,hbad:[],fshow:0,fp:[],fcrash:null,asked:{}}),
 letter:()=>['"Sis bastığında feneri ben hallederim."','"Yük geçitten taşınsın, gemi kayalara otursun."','"Sigortacı gelince hepimiz zengin oluruz."'],
 ink:o=>`Sandıklar ${HN[o.hide].toLocaleLowerCase('tr')} içinde. — M.`,
 evidence:(o,s)=>`<h3>Gelgit</h3><p>${s.done.gelgit?`Geçit ${o.gt.opts[o.gt.ans]} arası açıktı.`:'<span class="muted">Henüz çözülmedi.</span>'}</p>`,
 hints:{yag:o=>`En kısa çözüm ${o.jg.best} hamle. ${o.jg.src?'Büyük kabı doldurup küçük kaba aktar, küçük dolunca depoya boşalt; büyükteki kalanı ölç.':'Büyük kaptan ortancaya, ortancadan küçüğe aktar; küçük dolunca büyüğe geri dök.'}`,
  iskele:o=>{const q=o.ip.q[Math.min(S().st.iq,2)];return `Kırmızı şamandıralı ip ${o.ip.perm[q]+1}. kayığa gidiyor.`},
  kulube:o=>{const W=o.vb[Math.min(S().st.vq,o.vb.length-1)];return `Bu kelime: ${up(W.r)} + ${W.p.map(p=>'-'+up(p)).join(' + ')}.`},
  gelgit:o=>`Mavi çizginin ${o.gt.storm?'yarım metre yukarı kaydırılmış hâlinin ':''}kesikli kırmızı çizginin altında kaldığı, gece yarısından sonraki saatlere bak. Cevap: ${o.gt.opts[o.gt.ans]}.`,
  harita:o=>{const [r,c]=[Math.floor(o.hr.end/o.hr.N),o.hr.end%o.hr.N];return `Rota ${r+1}. satır, ${c+1}. sütunda bitiyor (sol üstten sayarak).`},
  final:'Feneri çevirince kayaların arasındaki açık su yolunu ezberle: önce soldaki sütunda kayasız kareyi bul, sonra sağa doğru ilerle. Çarparsan feneri yeniden çevir.',
  pano:'Kim sorusu için kaptan düğümü, şerbet, akşam ziyareti ve rota. Neden için önceden indirilen filika, Zehra\'nın notu ve sigorta belgesi. Yer için geçit ve rota. "Kaza", "intikam" ve "Yaşar unuttu" yanıltmak için.'},
 actions:{bm:b=>{const s=S();s.st.bi=(s.st.bi+(+b)+LOC.length)%LOC.length;SFX.tone(440,.2,'sine',.04);E.renderUI()},
  jg:jAct,jr:()=>{const s=S();if(s.done.yag)return;s.st.jv=[...P().jg.v0];s.st.jsel=null;E.renderUI()},ib:iPick,vt:vTap,vundo:()=>{S().st.vw.pop();E.renderUI()},gp:gPick,hc:hPick,fshow:fShow,fc:fTap,
  hideout:()=>{if(!qsDone())return;E.go('saklanma');setTimeout(()=>E.toast(`${HN[P().hide]}… Sisin içinde bir filika!`),700)},
  talk:b=>K.talk(+b,T),ask:b=>K.ask(b,T)}
});
})();
