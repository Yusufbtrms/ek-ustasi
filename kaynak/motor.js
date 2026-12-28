// Ek Ustası: oyun motoru. Vakadan bağımsız: durum, kayıt, ses, fener, sahne çizimi, defter, puan, menü.
window.EK=(()=>{
const $=i=>document.getElementById(i);
const W=600,H=800,G='#04060f',RIM='#5fb3c0';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
// Olay yolu: rehber (öğretici), görev listesi gibi eklentiler motoru değiştirmeden dinler.
const HOOK={},XA={};const emit=(n,a)=>{(HOOK[n]||[]).forEach(f=>{try{f(a)}catch(e){console.error(e)}})};

// ---------- tohumlu rastgele ----------
function hash(s){let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function mulberry(a){return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function RNG(seed){const r=mulberry(hash(seed));return{f:r,int:n=>Math.floor(r()*n),pick:a=>a[Math.floor(r()*a.length)],
 shuffle:a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}}}
const CH='ABCDEFGHJKLMNPRSTUVYZ23456789';
const newCode=()=>Array.from({length:5},()=>CH[Math.floor(Math.random()*CH.length)]).join('');
const ymd=()=>{const d=new Date();return d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')};
const dailyCode=()=>'G'+ymd();

// ---------- çizim kütüphanesi ----------
let as=1;const arnd=()=>(as=as*16807%2147483647)/2147483647;
const RUNE={su:'M-15 -5 q7.5 -9 15 0 t15 0 M-15 8 q7.5 -9 15 0 t15 0',ates:'M0 -17 Q13 0 7 12 Q0 19 -7 12 Q-13 0 0 -17Z M0 -2 Q5 5 0 11 Q-5 5 0 -2',ay:'M5 -15 A16 16 0 1 0 5 15 A12 12 0 1 1 5 -15Z',yildiz:'M0 -16 L4 -5 L16 -5 L6 2 L10 14 L0 7 L-10 14 L-6 2 L-16 -5 L-4 -5Z',tas:'M0 -16 L14 0 L0 16 L-14 0Z M0 -8 L7 0 L0 8 L-7 0Z'};
const RNAME={su:'Su',ates:'Ateş',ay:'Ay',yildiz:'Yıldız',tas:'Taş'};
const WP='M352 262 L354 230 Q340 226 330 220 L316 214 Q314 208 322 206 L338 200 L346 186 L344 164 L356 178 L364 168 L368 186 L374 188 L380 194 L386 186 L392 194 L398 188 L404 196 Q440 192 468 202 Q490 210 496 228 Q512 222 530 204 Q526 228 502 240 L500 262 L490 262 L486 242 Q468 248 452 246 L448 262 L438 262 L436 244 Q414 242 398 238 L394 262 L384 262 L380 236 Q370 234 364 232 L362 262Z';
const Art={G,RIM,W,H,
 stars(n,s,h=430){as=s;let o='';for(let i=0;i<n;i++){const x=(arnd()*W).toFixed(0),y=(arnd()*h).toFixed(0),r=(arnd()*1.2+.3).toFixed(2),op=(arnd()*.6+.3).toFixed(2),t=arnd()<.3;o+=`<circle cx="${x}" cy="${y}" r="${r}" fill="#e8f4ff" opacity="${op}"${t?` class="tw" style="animation-delay:${(-arnd()*3).toFixed(1)}s"`:''}/>`}return o},
 moon:(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r*3.4}" fill="url(#moonG)"/><circle cx="${x}" cy="${y}" r="${r}" fill="#f6eed4"/><circle cx="${x-r*.3}" cy="${y-r*.2}" r="${r*.18}" fill="#e4d9b6"/><circle cx="${x+r*.3}" cy="${y+r*.3}" r="${r*.24}" fill="#e4d9b6"/>`,
 sky:(s=3,mx=470,my=100)=>`<rect width="${W}" height="${H}" fill="url(#sky)"/>${Art.stars(80,s)}${Art.moon(mx,my,32)}`,
 fog:(y,h,o=1)=>`<rect class="drift" x="-80" y="${y}" width="${W+160}" height="${h}" fill="url(#fog)" opacity="${o}"/>`,
 pine:(x,y,h,c)=>`<path d="M${x} ${y-h} L${x+h*.22} ${y-h*.6} L${x+h*.12} ${y-h*.6} L${x+h*.3} ${y-h*.3} L${x+h*.16} ${y-h*.3} L${x+h*.36} ${y} L${x-h*.36} ${y} L${x-h*.16} ${y-h*.3} L${x-h*.3} ${y-h*.3} L${x-h*.12} ${y-h*.6} L${x-h*.22} ${y-h*.6}Z" fill="${c}"/>`,
 pines(y,n,c,s,a=40,b=90){as=s;let o='';for(let i=0;i<n;i++)o+=Art.pine(+(i*(W/n)+arnd()*24).toFixed(0),y,+(a+arnd()*(b-a)).toFixed(0),c);return o},
 hills(y,amp,c,s){as=s;let d=`M0 ${y}`;for(let x=0;x<W;x+=75)d+=` Q${x+37} ${(y-amp*arnd()).toFixed(0)} ${x+75} ${(y-amp*.3*arnd()).toFixed(0)}`;return `<path d="${d} V${H} H0Z" fill="${c}"/>`},
 ground:(y,c=G)=>`<path d="M0 ${y} Q150 ${y-10} 300 ${y} T600 ${y-4} V${H} H0Z" fill="${c}"/>`,
 grass(y,n,s){as=s;let o='';for(let i=0;i<n;i++){const x=(arnd()*W).toFixed(0);o+=`<path d="M${x} ${y+4} l${(arnd()*6-3).toFixed(1)} -${(8+arnd()*12).toFixed(0)} l3 ${(8+arnd()*10).toFixed(0)}Z" fill="${G}"/>`}return o},
 house:(x,y,w,h,lit=1)=>`<path d="M${x} ${y} V${y-h} L${x+w/2} ${y-h-w*.45} L${x+w} ${y-h} V${y}Z" fill="${G}" stroke="${RIM}" stroke-width=".8" stroke-opacity=".5"/><path d="M${x+w*.7} ${y-h-w*.2} v-${w*.25} h${w*.12} v${w*.12}" fill="${G}"/>${lit?`<rect x="${x+w*.28}" y="${y-h*.66}" width="${w*.2}" height="${h*.26}" fill="#ffcf6b" filter="url(#gl)" class="flick"/>`:''}`,
 flies(n,s,x0,y0,w,h){as=s;let o='';for(let i=0;i<n;i++)o+=`<circle class="tw" style="animation-delay:${(-arnd()*3).toFixed(1)}s" cx="${(x0+arnd()*w).toFixed(0)}" cy="${(y0+arnd()*h).toFixed(0)}" r="1.8" fill="#ffe08a" filter="url(#gl)"/>`;return o},
 rune:(k,c='#9ff3ff',w=2.4)=>`<path d="${RUNE[k]}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
 wolf:(tx,ty,s)=>`<g transform="translate(${tx},${ty}) scale(${s}) translate(-420,-262)"><path d="${WP}" fill="${G}"/><path d="M344 164 L356 178 L364 168 L368 186 L374 188 L380 194 L386 186 L392 194 L398 188 L404 196 Q440 192 468 202 Q490 210 496 228 Q512 222 530 204" fill="none" stroke="${RIM}" stroke-width="1.6" opacity=".7"/><circle cx="338" cy="199" r="2.8" fill="#ff5a3a" filter="url(#gl)" class="blink"/></g>`,
 word:(x,y,w,on)=>`<text x="${x}" y="${y+9}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="26" fill="${on?'#ffe08a':'#c8f7ff'}" filter="url(#gl)" letter-spacing="2">${w}</text><path d="M${x-50} ${y+18} H${x+50}" stroke="${on?'#ffb547':'#7fd8e6'}" stroke-width="1.2" opacity=".7"/>`,
 tag:(k,x,y,w,on)=>`<g data-k="${k}" style="cursor:pointer"><rect x="${x-75}" y="${y-30}" width="150" height="60" fill="transparent"/>${Art.word(x,y,w,on)}</g>`,
 RUNE,RNAME
};

// ---------- durum ----------
let C=null,P=null,S=null,LB=[],SET={snd:1,q:1,amb:1,solved:{}},busy=0,MC=null;
const CASES={},ORDER=[];
// Seviyeler: her bölüm bir seviyeye aittir (Çırak / Kalfa / Usta). Zorluk ve puan çarpanı seviyeden gelir.
// Kalfa bölümleri bitince aynı vaka "Usta denemesi" olarak (diff:'usta') yeniden oynanabilir.
const TIERS=[['cirak','Çırak',.7,'Yeni başlayanlar için kısa vakalar'],['kalfa','Kalfa',1,'Oyunun asıl vakaları'],['usta','Usta',1.5,'Lonca Arşivi: en zorlu dosyalar']];
const TM=k=>TIERS.find(t=>t[0]===k)||TIERS[1];
const tierOf=id=>(CASES[id]&&CASES[id].tier)||'kalfa';
const inTier=t=>ORDER.filter(id=>tierOf(id)===t);
const isSolved=id=>!!(SET.solved&&SET.solved[id]);
const OPENALL=true; // DENEME: bütün bölümler açık. Yayından önce false yap.
// Sezonlar (sezon.js): görünen sıra ve bölüm numarası buradan gelir; seviye yalnız zorluk ve kilit içindir.
const SEZ=window.SEZON||[];
const sezOf=id=>SEZ.find(s=>s.ids.includes(id))||SEZ[0],inSez=k=>SEZ.find(s=>s.k===k).ids.filter(id=>CASES[id]),sezNo=s=>SEZ.indexOf(s)+1,bolNo=id=>inSez(sezOf(id).k).indexOf(id)+1;
const SEQ=()=>SEZ.flatMap(s=>s.ids).filter(id=>CASES[id]),sezPos=id=>`${sezNo(sezOf(id))}. sezon · Bölüm ${bolNo(id)}`,sezBit=s=>s.ids.length>0&&!s.dev&&inSez(s.k).every(isSolved);
const kalfaOpen=()=>{if(OPENALL)return true;const c=inTier('cirak').slice(0,5);return !!SET.skipC||c.every(isSolved)};
const ustaOpen=()=>OPENALL||inTier('kalfa').filter(isSolved).length>=5;
const unlocked=id=>{if(OPENALL)return true;const d=CASES[id],t=tierOf(id);if(t==='kalfa'&&!kalfaOpen())return false;if(t==='usta'&&inTier('kalfa').filter(isSolved).length<ustaNeed(id))return false;return !d.requires||isSolved(d.requires)};
const lockMsg=id=>{const t=tierOf(id),d=CASES[id];if(t==='kalfa'&&!kalfaOpen())return `Bu sezon, ${SEZ[0].ad} sezonunun ilk 5 bölümü bitince açılır.`;if(t==='usta'&&inTier('kalfa').filter(isSolved).length<ustaNeed(id))return `Bu dosya, 2, 3 ve 4. sezonlardan ${ustaNeed(id)} vaka çözünce açılır.`;return d.requires?`Kilitli. Önce şunu çöz: ${CASES[d.requires].title.split(' · ')[1]||CASES[d.requires].title}.`:'Bu vaka kilitli.'};
// Puan çarpanı ve seviye adı: Usta denemesi ×1,5; yoksa bölümün seviyesi. (Eski kayıtlardaki "kolay" ×0,7 kalır.)
// Denge: rütbe eşikleri bölümün azami puanından (bulmaca×100 + mektup 50 + gizli×150) hesaplanır.
// Çırak: en üst = azami, orta = azami×0,75. Kalfa/Usta: en üst = azami−50, orta = azami×0,65.
function autoRanks(d){if(!d.ranks||d.ranks.length<2)return;const mx=d.puzzles.length*100+((d.letterFr||[]).length?50:0)+Object.keys(d.secrets||{}).length*150,ci=(d.tier||'kalfa')==='cirak',r50=x=>Math.round(x/50)*50;
 d.maxPts=mx;d.ranks=d.ranks.map((r,i,a)=>[i===a.length-1?-1e9:i===0?mx+(ci?0:-50):r50(mx*(ci?.75:.65)),r[1]])}
// Süre puanı: her bölümün bir hedef süresi var (bulmaca sayısı × seviye katsayısı dakika; Usta denemesinde ×1,2).
// Tam süre puanı bölümün azami puanının %12'si (TBP). Basamaklar hedefe oranla: ≤%50 tam, ≤%75 ¾, ≤%100 yarım, ≤%125 ¼, sonrası 0.
const TBP=.12,PARM={cirak:1.25,kalfa:1.8,usta:2.1},TBST=[[.5,1],[.75,.75],[1,.5],[1.25,.25]];
const maxPts=d=>d.maxPts||d.puzzles.length*100+((d.letterFr||[]).length?50:0)+Object.keys(d.secrets||{}).length*150;
const parMs=(id,dz)=>{const d=CASES[id];return Math.max(3,Math.round(d.puzzles.length*(PARM[tierOf(id)]||2.2)*(dz==='usta'?1.2:1)+(d.pathPar||0)))*60000};
const tbMax=id=>Math.round(maxPts(CASES[id])*TBP/10)*10;
const tbSteps=(id,dz)=>{const p=parMs(id,dz),m=tbMax(id);return TBST.map(([f,v])=>[Math.round(p*f/60000*2)/2*60000,Math.round(m*v/5)*5])};
const tbAt=(ms,id,dz)=>{for(const [t,v] of tbSteps(id,dz))if(ms<=t)return v;return 0};
const tbNext=(ms,id,dz)=>tbSteps(id,dz).find(([t])=>ms<=t)||null;
const fmtM=ms=>{const m=ms/60000;return (Number.isInteger(m)?m:m.toFixed(1).replace('.',','))+' dk'};
const bestT=id=>{const T=SET.times||{},v=Object.keys(T).filter(k=>k.split(':')[0]===id).map(k=>T[k]);return v.length?Math.min(...v):0};
const CLK='<svg viewBox="-8 -8 16 16" width="11" height="11" aria-hidden="true"><circle r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M0 -3.5 V0 L2.6 1.8" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>';
// Seviye kuralları. Usta (Lonca Arşivi): az ateş böceği, pahalı ipucu, Pano'da yanlış çıkarım daha çok kaybettirir.
const TRULE={cirak:{ff:3,hint:25,wq:30,we:15},kalfa:{ff:3,hint:25,wq:30,we:15},usta:{ff:2,hint:50,wq:60,we:30}};
const TR=id=>TRULE[tierOf(id)]||TRULE.kalfa;
// Usta dosyaları Kalfa ilerlemesiyle açılır: n. dosya için en az 4+n Kalfa vakası çözülmüş olmalı (ve önceki dosya).
const ustaNeed=id=>Math.min(10,4+inTier('usta').indexOf(id)+1);
const MUL=(id,z)=>z==='usta'?1.5:z==='kolay'?.7:TM(tierOf(id))[2];
const DL=(id,z)=>z==='usta'&&tierOf(id)!=='usta'?'Usta denemesi':z==='kolay'?'Kolay':{cirak:'Başlangıç',kalfa:'Normal',usta:'Zor'}[tierOf(id)];
const bestN=id=>{const st=SET.stars||{};return Math.max(st[id+':normal']||0,st[id+':kolay']||0)};
const hot=window.claude&&window.claude.hot;
const KEY='ek-ustasi-v2';
let NOSAVE=0;const save=()=>{if(NOSAVE)return;try{localStorage.setItem(KEY,JSON.stringify({S,LB,SET}))}catch(e){}};
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){return{}}};
// Zorluk: [anahtar, ad, puan çarpanı, yağ tüketimi, açıklama]
const DIFF=[['kolay','Kolay',.7,.6,'Rahat bulmacalar'],['normal','Normal',1,1,'Dengeli'],['usta','Usta',1.5,1.4,'Zorlu bulmacalar']];
const DF=k=>DIFF.find(d=>d[0]===k)||DIFF[1];
const gen=(code,d='normal')=>{const o=C.generate(RNG(C.id+':'+code+(d==='normal'?'':':'+d)),d);o.diff=d;return o};
const setSub=()=>{$('hSub').textContent=C.title+(S&&S.diff&&S.diff!=='normal'?' · '+DL(C.id,S.diff):'')};
let NEWD='normal';function fresh(code){const dk=NEWD||'normal';P=gen(code,dk);const L={};(C.startLenses||[]).forEach(k=>L[k]=1);return{case:C.id,diff:dk,tools:{},code,started:0,scene:C.start,score:0,pen:0,ff:TR(C.id).ff,fr:{},done:{},sec:{},miss:0,hints:0,t0:Date.now(),hinted:{},sel:null,final:null,cards:{},bd:{q:null,ans:{},ev:{},seen:0},lens:'normal',lenses:L,oil:100,got:{},
 ltr:{ord:[...P.ltrOrd],flip:[...P.ltrFlip],ok:0,ink:0},st:C.freshState(P)}}

// ---------- ses ----------
let AC=null;
// iPhone: web sesi normalde "ortam" sesidir ve sessiz modda kısılır. Sesi "çalma" türüne çevirip
// sessiz bir HTML ses döngüsü başlatıyoruz; böylece sessiz modda da duyulur. Hepsi bir dokunuşun içinde olmalı.
let HA=null;
function silentUrl(){const n=800,b=new ArrayBuffer(44+n),v=new DataView(b),w=(o,t)=>{for(let i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i))};
 w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);for(let i=0;i<n;i++)v.setUint8(44+i,128);
 return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))}
function unlock(){if(!SET.snd)return;try{
 try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
 if(!HA){HA=new Audio(silentUrl());HA.loop=true;HA.setAttribute('playsinline','');HA.volume=.01}
 if(HA.paused)HA.play().catch(()=>{});
 const was=!!AC;AC=AC||new(window.AudioContext||window.webkitAudioContext)();
 if(AC.state!=='running')AC.resume().catch(()=>{});
 if(!was){const src=AC.createBufferSource();src.buffer=AC.createBuffer(1,1,22050);src.connect(AC.destination);src.start(0)}
 if(!was&&S)ambFor(true)}catch(e){}}
['touchend','click','keydown'].forEach(t=>document.addEventListener(t,unlock,{passive:true,capture:true}));
document.addEventListener('visibilitychange',()=>{if(!AC)return;if(document.hidden){AC.suspend().catch(()=>{});HA&&HA.pause()}});
function tone(f,d,type='sine',g=.18,to){if(!AC||!SET.snd)return;const n=AC.currentTime,o=AC.createOscillator(),v=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,n);if(to)o.frequency.exponentialRampToValueAtTime(to,n+d);v.gain.setValueAtTime(.0001,n);v.gain.exponentialRampToValueAtTime(g,n+.02);v.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(v).connect(AC.destination);o.start(n);o.stop(n+d+.05)}
const NOTES=[262,330,392,494];
const SFX={tone,note:i=>{tone(NOTES[i],1.1,'sine',.2);tone(NOTES[i]*2,.8,'sine',.05)},good:()=>[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,.6,'triangle',.12),i*110)),
 bad:()=>{tone(180,.5,'sawtooth',.06,90);tone(120,.6,'sine',.15,70)},click:()=>tone(900,.06,'square',.03),stamp:()=>tone(140,.25,'sine',.35,50),
 secret:()=>[880,1175,1568,2093].forEach((f,i)=>setTimeout(()=>tone(f,.7,'sine',.07),i*80)),howl:()=>{tone(300,1.6,'sine',.08,520);setTimeout(()=>tone(520,1.2,'sine',.06,260),900)},page:()=>tone(2400,.15,'triangle',.02),
 plop:()=>tone(620,.3,'sine',.07,180),
 splash:()=>{if(!AC||!SET.snd)return;const n=AC.currentTime,b=AC.createBufferSource();b.buffer=noise();const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(2400,n);f.frequency.exponentialRampToValueAtTime(300,n+.5);const v=AC.createGain();v.gain.setValueAtTime(.35,n);v.gain.exponentialRampToValueAtTime(.001,n+.6);b.connect(f).connect(v).connect(AC.destination);b.start(n);b.stop(n+.7);tone(140,.35,'sine',.18,60)}};

// ---------- ortam sesi ----------
// Her sahne kendi sesini tanımlar: rüzgâr, su ve ara ara gelen olaylar (cırcır, baykuş, damla...). Müzik ayrı dosyada: muzik.js.
let AMB=null,ambKey=null,NB=null;
const rnd=(a,b)=>a+Math.random()*(b-a);
function noise(){if(NB)return NB;NB=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return NB}
function blip(out,f,d,type,g,to,at=0){const n=AC.currentTime+at,o=AC.createOscillator(),v=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,n);if(to)o.frequency.exponentialRampToValueAtTime(to,n+d);v.gain.setValueAtTime(.0001,n);v.gain.exponentialRampToValueAtTime(g,n+.015);v.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(v).connect(out);o.start(n);o.stop(n+d+.05)}
const EV={
 bird:o=>{for(let i=0;i<3;i++)blip(o,2600+i*300,.08,'sine',.035,3400,i*.12)},
 cricket:o=>{for(let i=0;i<3;i++)blip(o,4300,.035,'sine',.03,0,i*.07)},
 owl:o=>{blip(o,420,.45,'sine',.09,360);blip(o,400,.6,'sine',.08,340,.6)},
 drip:o=>{blip(o,1500,.12,'sine',.09,500);blip(o,1500,.12,'sine',.035,500,.28)},
 crow:o=>{blip(o,720,.22,'sawtooth',.04,480);blip(o,690,.22,'sawtooth',.035,470,.32)},
 creak:o=>{blip(o,190,.7,'sawtooth',.035,270);blip(o,380,.5,'sawtooth',.015,520)},
 wheel:o=>{blip(o,140,.35,'triangle',.12,80);blip(o,900,.08,'square',.02,500,.05)},
 howl:o=>{blip(o,300,1.6,'sine',.05,520);blip(o,520,1.3,'sine',.04,260,1)},
 frog:o=>{blip(o,210,.16,'square',.025,160);blip(o,190,.2,'square',.022,150,.22)},
 tick:o=>blip(o,2200,.03,'square',.02),
 laterna:o=>{[523,659,784,659,587,698].forEach((f,i)=>blip(o,f,.2,'triangle',.028,0,i*.22))},
 clap:o=>{for(let i=0;i<6;i++)blip(o,1700+i*120,.05,'square',.01,500,i*.1+Math.random()*.05)},
 bell:o=>{blip(o,660,2.2,'sine',.07);blip(o,990,1.6,'sine',.03);blip(o,1320,1.2,'sine',.015)},
 coo:o=>{blip(o,340,.28,'sine',.06,280);blip(o,320,.4,'sine',.05,260,.34)},
 clack:o=>{blip(o,140,.08,'square',.05,90);blip(o,180,.06,'square',.04,100,.14)},
 heart:o=>{blip(o,58,.14,'sine',.2,40);blip(o,170,.1,'triangle',.12,90);blip(o,52,.14,'sine',.15,38,.24);blip(o,150,.1,'triangle',.09,80,.24)}};
function ambStop(){if(!AMB)return;const A=AMB;AMB=null;A.timers.forEach(clearTimeout);try{A.g.gain.cancelScheduledValues(AC.currentTime);A.g.gain.setTargetAtTime(0,AC.currentTime,.3)}catch(e){}setTimeout(()=>A.nodes.forEach(n=>{try{n.stop()}catch(e){}}),1500)}
function ambStart(sp){ambStop();if(!AC||!SET.snd||!SET.amb||!sp)return;const g=AC.createGain();g.gain.value=0;g.connect(AC.destination);g.gain.setTargetAtTime(1,AC.currentTime,.6);const A={g,nodes:[],timers:[]};AMB=A;
 const nz=(type,f,v,q,lfo)=>{const n=AC.createBufferSource();n.buffer=noise();n.loop=true;const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.value=f;if(q)fl.Q.value=q;const vg=AC.createGain();vg.gain.value=v;n.connect(fl).connect(vg).connect(g);n.start();A.nodes.push(n);if(lfo){const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=lfo;lg.gain.value=v*.7;l.connect(lg).connect(vg.gain);l.start();A.nodes.push(l)}};
 if(sp.wind)nz('lowpass',sp.wind[0]*1.6,sp.wind[1]*1.8,0,.07);
 if(sp.water)nz('bandpass',sp.water[0],sp.water[1]*1.8,.8,.3);
 for(const [t,a,b,cond] of sp.ev||[]){const loop=()=>{A.timers.push(setTimeout(()=>{if(AMB!==A)return;if(!cond||cond())EV[t](g);loop()},rnd(a,b)*1000))};loop()}
 if(sp.heart){const beat=()=>{if(AMB!==A)return;const iv=sp.heart();if(iv)EV.heart(g);A.timers.push(setTimeout(beat,(iv||.4)*1000))};beat()}}
function ambFor(force){if(!S)return;const k=S.scene+(SET.snd&&SET.amb?'1':'0')+(C.soundKey?C.soundKey(S):'');if(!force&&k===ambKey)return;ambKey=k;const s=sc();ambStart(s.sound&&s.sound())}

// ---------- puan, bildirim ----------
let toastT;function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),3600)}
function pts(n,x=300,y=400){S.score+=n;if(n<0){S.miss++;S.pen-=n}const d=document.createElement('div');d.className='pts '+(n>=0?'p':'n');d.textContent=(n>0?'+':'')+n;d.style.left=x/W*100+'%';d.style.top=y/H*100+'%';$('float').append(d);setTimeout(()=>d.remove(),1300);hud();save()}
const HV={};function hset(id,v){const e=$(id);v=String(v);if(!e)return;if(HV.cid===C.id&&HV[id]!==undefined&&HV[id]!==v&&e.parentNode){const c=e.parentNode;c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump')}HV[id]=v;e.textContent=v}
function hud(){document.body.classList.toggle('yol',!!sc().noDark&&C.start==='yol');const ob=$('hOil');if(ob){ob.style.width=Math.round(S.oil)+'%';ob.parentNode.parentNode.classList.toggle('low',S.oil<25)}lensBar();const nc=Object.keys(S.cards||{}).length,bb=$('bBoard');bb.innerHTML=nc?`Pano<span class="bdg">${nc}</span>`:'Pano';bb.classList.toggle('new',nc>(S.bd?S.bd.seen:0));hset('hScore',S.score);hset('hFf',S.ff);hset('hFr',C.fragments.filter(k=>S.fr[k]).length+'/'+C.fragments.length);hset('hSe',Object.keys(S.sec).length+'/'+Object.keys(C.secrets).length);HV.cid=C.id;
 $('bBook').hidden=!!C.noBook;bb.hidden=!(C.questions&&C.questions.length);$('hFr').parentNode.hidden=!C.fragments.length;emit('hud')}
function gain(keys,msg){keys.forEach(k=>S.fr[k]=1);SFX.good();setTimeout(()=>toast(msg),300);hud();save();emit('gain',keys)}

// ---------- sahne ----------
const svg=$('svg');
svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
svg.innerHTML=`<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050820"/><stop offset=".4" stop-color="#14305a"/><stop offset=".7" stop-color="#3f7c88"/></linearGradient>
<radialGradient id="moonG"><stop offset="0" stop-color="#fff3cf" stop-opacity=".45"/><stop offset="1" stop-color="#fff3cf" stop-opacity="0"/></radialGradient>
<linearGradient id="fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8e0ea" stop-opacity="0"/><stop offset=".5" stop-color="#a8e0ea" stop-opacity=".16"/><stop offset="1" stop-color="#a8e0ea" stop-opacity="0"/></linearGradient>
<radialGradient id="lamp"><stop offset="0" stop-color="#ffcf6b" stop-opacity=".32"/><stop offset=".6" stop-color="#ffb547" stop-opacity=".1"/><stop offset="1" stop-color="#ffb547" stop-opacity="0"/></radialGradient>
<linearGradient id="stone" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset=".5" stop-color="#3a4a6a" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></linearGradient>
<radialGradient id="lh"><stop offset="0" stop-color="#000"/><stop offset=".55" stop-color="#000"/><stop offset="1" stop-color="#fff"/></radialGradient>
<radialGradient id="lglowG"><stop offset="0" stop-color="#ffcf6b" stop-opacity=".22"/><stop offset="1" stop-color="#ffb547" stop-opacity="0"/></radialGradient>
<mask id="lm"><rect width="${W}" height="${H}" fill="#fff"/><circle id="lc" cx="300" cy="450" r="140" fill="url(#lh)"/></mask>
<filter id="gl" x="-80%" y="-80%" width="260%" height="260%"></filter>
<filter id="bl" x="-100%" y="-100%" width="300%" height="300%"></filter>
</defs><g id="bg"></g><circle id="lglow" cx="300" cy="450" r="160" fill="url(#lglowG)" pointer-events="none"/><g id="hid"></g><rect id="dark" width="${W}" height="${H}" fill="#01020a" opacity=".5" mask="url(#lm)" pointer-events="none"/><circle id="vring" r="20" fill="none" stroke="#9ff3d0" stroke-width="2" opacity="0" pointer-events="none"/><g id="ui"></g>`;
function applyQ(){$('gl').innerHTML=SET.q?'<feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>':'<feMerge><feMergeNode in="SourceGraphic"/></feMerge>';
 $('bl').innerHTML=`<feGaussianBlur stdDeviation="${SET.q?14:6}"/>`;document.body.classList.toggle('low',!SET.q);
 const bc=document.body.classList;bc.toggle('fz1',SET.fz===1);bc.toggle('fz2',SET.fz===2);bc.toggle('cb',!!SET.cb);bc.toggle('rm',!!SET.rm);bc.toggle('light',SET.thm==='light');const tc=document.querySelector('meta[name=theme-color]');if(tc)tc.content=SET.thm==='light'?'#f6ecd9':'#05070f';const ob=$('ovbg');if(ob&&ob.innerHTML&&ob.dataset.thm!==SET.thm){ob.innerHTML=titleBg()}if(ob)ob.dataset.thm=SET.thm}
let lx=300,ly=450,curH=[];
const sc=()=>C.scenes[S.scene];
function renderUI(){const s=sc();$('ui').innerHTML=s.ui?s.ui():''}
function render(){const s=sc();$('bg').innerHTML=s.art();renderUI();curH=s.hid?s.hid():[];
 $('hid').innerHTML=curH.map(h=>{const open=isOpen(h);return `<g data-h="${h.id}"${open?` data-k="sec:${h.id}" style="cursor:pointer"`:''}>${open?`<circle cx="${h.x}" cy="${h.y}" r="36" fill="transparent"/>`:''}${h.art}</g>`}).join('');
 const pal=s.sky||['#050820','#14305a','#3f7c88'];document.querySelectorAll('#sky stop').forEach((e,i)=>e.setAttribute('stop-color',pal[i]));ambFor();
 const dark=!s.noDark;$('dark').style.display=dark?'':'none';$('dark').setAttribute('opacity',s.dark??C.dark??.5);$('lglow').style.display=dark?'':'none';lamp();
 $('panel').innerHTML=s.panel();hud();save()}
function panel(){$('panel').innerHTML=sc().panel()}
const isOpen=h=>(h.kind==='find'&&!S.got[h.id])||(h.kind==='secret'&&!S.sec[h.id])||(h.kind==='card'&&!S.cards[h.card])||(h.kind==='oil'&&!S.got[h.id])||(h.kind==='lens'&&!S.lenses[h.give]);
const isFound=h=>(h.kind==='secret'&&S.sec[h.id])||(h.kind==='card'&&S.cards[h.card]);
let lr=145;
const LCOL={normal:['#ffcf6b','#ffb547'],mavi:['#8fe3ff','#3aa0ff'],kirmizi:['#ff8a6b','#ff3a2a']};
function lamp(){lr=60+85*Math.max(0,S.oil)/100;$('lc').setAttribute('r',lr.toFixed(0));$('lglow').setAttribute('r',(lr+20).toFixed(0));const lc=LCOL[S.lens]||LCOL.normal,st=document.querySelectorAll('#lglowG stop');st[0].setAttribute('stop-color',lc[0]);st[1].setAttribute('stop-color',lc[1]);
 $('lc').setAttribute('cx',lx);$('lc').setAttribute('cy',ly);$('lglow').setAttribute('cx',lx);$('lglow').setAttribute('cy',ly);
 for(const h of curH){const el=$('hid').querySelector(`[data-h="${h.id}"]`);if(!el)continue;const found=isFound(h),R=lr*.78,d=Math.hypot(h.x-lx,h.y-ly),b=h.base||0,lensOk=(!h.lens||S.lens===h.lens)&&(!h.tool||(S.tools&&S.tools[h.tool])),o=!lensOk?0:found?.9:Math.min(1,b+(1-b)*Math.max(0,1-(d-R*.3)/R));el.setAttribute('opacity',o.toFixed(2));el.dataset.vis=o>.5?1:0}voiceUpdate();const _s=C&&S&&C.scenes[S.scene];_s&&_s.onLamp&&_s.onLamp(lx,ly)}
// ---------- Dinleme Borusu ----------
// Sahne bir ses kaynağı tanımlar (voice). Boru sendeyse fener kaynağa yaklaştıkça ses yükselir ve
// sağdan ya da soldan duyulur. Duymayanlar için: sağ üstte ses göstergesi, fenerin etrafında halka.
let VO=null;
function voiceNodes(){if(VO)return VO;const m=AC.createGain();m.gain.value=0;const p=AC.createStereoPanner?AC.createStereoPanner():null;if(p)m.connect(p).connect(AC.destination);else m.connect(AC.destination);
 const V={m,p,t:0};VO=V;
 const say=at=>{const n=AC.currentTime+at,ns=AC.createBufferSource();ns.buffer=noise();const hp=AC.createBiquadFilter();hp.type='highpass';hp.frequency.value=3800;const g1=AC.createGain();g1.gain.setValueAtTime(0,n);g1.gain.linearRampToValueAtTime(.3,n+.06);g1.gain.linearRampToValueAtTime(0,n+.24);ns.connect(hp).connect(g1).connect(m);ns.start(n);ns.stop(n+.3);
  const o=AC.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(200,n+.2);o.frequency.linearRampToValueAtTime(150,n+1);const g2=AC.createGain();g2.gain.setValueAtTime(0,n+.2);g2.gain.linearRampToValueAtTime(.8,n+.32);g2.gain.linearRampToValueAtTime(0,n+1.05);
  for(const [f,q] of [[340,5],[870,7]]){const bp=AC.createBiquadFilter();bp.type='bandpass';bp.frequency.value=f;bp.Q.value=q;o.connect(bp).connect(g2)}g2.connect(m);o.start(n+.2);o.stop(n+1.1)};
 const loop=()=>{if(VO!==V)return;say(0);say(1.3);V.t=setTimeout(loop,rnd(3.8,5.6)*1000)};loop();return V}
function stopVoice(){if(!VO)return;const V=VO;VO=null;clearTimeout(V.t);try{V.m.gain.setTargetAtTime(0,AC.currentTime,.15)}catch(e){}setTimeout(()=>{try{V.m.disconnect()}catch(e){}},900)}
function voiceUpdate(){if(!S)return;const s=sc(),v=s.voice&&s.voice(),on=!!(v&&S.tools&&S.tools.boru);let g=0;if(on){const d=Math.hypot(v.x-lx,v.y-ly);g=Math.max(0,1-d/(v.r||420))}
 const mt=$('vmeter');if(mt){mt.hidden=!on;if(on)$('vbar').style.width=Math.round(g*100)+'%'}
 const vr=$('vring');if(vr){vr.setAttribute('cx',lx);vr.setAttribute('cy',ly);vr.setAttribute('r',(18+g*46).toFixed(0));vr.setAttribute('opacity',on?(g*.9).toFixed(2):0)}
 if(!on||!AC||!SET.snd||!$('ov').hidden||document.hidden)return stopVoice();
 const V=voiceNodes();V.m.gain.setTargetAtTime(.04+g*g*.55,AC.currentTime,.12);if(V.p)V.p.pan.setTargetAtTime(Math.max(-1,Math.min(1,(v.x-lx)/220)),AC.currentTime,.12)}
function gainTool(k,quiet){S.tools[k]=1;if(!quiet){SFX.secret();setTimeout(()=>toast(C.tools[k].name+' sende! '+C.tools[k].desc),400)}save();lamp()}

function toSvg(e){const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())}
// Fare: fener imleçte. Dokunmatik: sürüklerken fener parmağın biraz üstünde durur, dokunmak feneri oynatmaz.
let downAt=null;
function setLamp(e,off){const p=toSvg(e);lx=p.x;ly=Math.max(0,p.y-off);lamp()}
svg.addEventListener('pointerdown',e=>{unlock();if(e.pointerType==='mouse')setLamp(e,0);else downAt=[e.clientX,e.clientY]});
svg.addEventListener('pointermove',e=>{if(e.pointerType==='mouse')return setLamp(e,0);if(!(e.buttons||e.pressure))return;if(downAt&&Math.hypot(e.clientX-downAt[0],e.clientY-downAt[1])<10)return;downAt=null;setLamp(e,95)});
svg.addEventListener('pointerup',()=>downAt=null);
function go(n){if(C.redirect){const r=C.redirect(n);if(r)n=r}S.scene=n;S.sel=null;C.onEnter&&C.onEnter(n);lx=300;ly=450;render();window.scrollTo({top:0,behavior:'smooth'});const pn=$('panel');pn.classList.remove('pgo');void pn.offsetWidth;pn.classList.add('pgo');emit('go',n)}
function overlay(h,full){setTimeout(voiceUpdate,0);const ov=$('ov');ov.classList.toggle('full',!!full);ov.classList.toggle('dim',!!full&&!h.includes('class="title'));if(full&&!$('ovbg').innerHTML){$('ovbg').innerHTML=titleBg();$('ovbg').dataset.thm=SET.thm}const bx=$('box'),same=!$('ov').hidden,st=bx.scrollTop;bx.innerHTML=h;$('ov').hidden=false;if(same)bx.scrollTop=st;else{bx.scrollTop=0;bx.focus({preventScroll:true});bx.classList.remove('enter');void bx.offsetWidth;bx.classList.add('enter')}emit('ov')}
const fmtT=ms=>{const t=Math.floor((ms||0)/1000),h=Math.floor(t/3600),m=Math.floor(t/60)%60,x=t%60;return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(x).padStart(2,'0')};
function paused(){if(document.body.classList.contains('touring'))return true;const ov=$('ov');if(ov.hidden)return false;return ov.classList.contains('full')||!!$('box').querySelector('.pause,.op')}
function tickT(){const el=$('hTime');if(!S||!el)return;if(S.started&&!S.final&&document.visibilityState==='visible'&&!paused()){S.pt=(S.pt||0)+1000}el.textContent=fmtT(S.final&&S.final.ms!=null?S.final.ms:S.pt);const tbe=$('hTb');if(tbe&&C){const v=S.final?S.final.tb:tbAt(S.pt||0,C.id,S.diff);tbe.textContent=v?'+'+v:'';tbe.parentNode.classList.toggle('nob',!v)}}
setInterval(tickT,1000);
function closeOv(){if(!S.started)return;$('ov').hidden=true;gecKapat();voiceUpdate();emit('close')}
function secret(id){const el=$('hid').querySelector(`[data-h="${id}"]`);if(!el||el.dataset.vis!=='1')return toast('Burada bir şey var gibi… Fenerini tam üstüne getir.');
 const hh=curH.find(x=>x.id===id);if(hh&&hh.kind==='card'){card(hh.card);return render()}
 if(hh&&hh.kind==='find'){S.got[id]=1;SFX.secret();hh.on&&hh.on();return render()}
 if(hh&&hh.kind==='oil'){S.got[id]=1;S.oil=Math.min(100,S.oil+35);SFX.good();toast('Yağ kandili buldun: fenerin yeniden parlıyor.');return render()}
 if(hh&&hh.kind==='lens'){S.lenses[hh.give]=1;setLens(hh.give);SFX.secret();toast(C.lenses[hh.give].name+' buldun! '+C.lenses[hh.give].desc);return render()}
 const d=C.secrets[id];S.sec[id]=1;d.reward&&d.reward(S);toast('Gizli nokta! '+d.msg);SFX.secret();const h=curH.find(x=>x.id===id);pts(150,h.x,h.y);render();emit('secret',id)}

// ---------- camlar ve yağ ----------
function lensBar(){const b=$('lensbar');if(!b)return;const ks=Object.keys(S.lenses||{});if(!ks.length||!S.started||sc().noDark){b.innerHTML='';return}
 b.innerHTML=['normal',...ks].map(k=>`<button class="lens${S.lens===k?' on':''}" data-k="lens:${k}" style="--c:${(LCOL[k]||LCOL.normal)[1]}" aria-label="${k==='normal'?'Normal ışık':C.lenses[k].name}" title="${k==='normal'?'Normal ışık':C.lenses[k].name}"><span class="lg" aria-hidden="true">${LSYM[k]||'◆'}</span></button>`).join('')}
const LSYM={normal:'○',mavi:'▲',kirmizi:'■'};
function setLens(k){if(k!=='normal'&&!S.lenses[k])return;S.lens=k;lamp();lensBar();save()}
function gainLens(k,quiet){S.lenses[k]=1;if(!quiet){SFX.secret();setTimeout(()=>toast(C.lenses[k].name+' sende! '+C.lenses[k].desc),400)}lensBar();save()}
let oilWarn=0;
setInterval(()=>{if(!S||!S.started||S.final||!$('ov').hidden||document.hidden||sc().noDark)return;const was=S.oil;S.oil=Math.max(0,S.oil-(C.oilRate||.25)*(tierOf(C.id)==='cirak'&&S.diff==='normal'?.6:DF(S.diff)[3]));
 if(was>=25&&S.oil<25){toast('Fenerin yağı azalıyor. Işık daralıyor…');oilWarn=1}if(C.oilPanelAt&&was>=C.oilPanelAt&&S.oil<C.oilPanelAt)panel();if(was>0&&S.oil<=0)S.dark=1,toast('Fenerin yağı bitti! Yağ kandili ara ya da ateş böceğiyle doldur.');lamp();hud();if(Math.round(S.oil)%5===0)save()},1000);
document.addEventListener('visibilitychange',()=>voiceUpdate());
function refill(){if(S.ff<1||S.oil>=95)return;S.ff--;S.oil=Math.min(100,S.oil+50);SFX.good();toast('Ateş böcekleri fenerine konup ışığı tazeledi.');render()}

// ---------- ipucu ----------
const hintBtn=k=>`<button class="btn amb" data-k="hint:${k}"${S.ff<1&&!S.hinted[k]?' disabled':''}>${S.hinted[k]?'İpucunu göster':`İpucu (1 ateş böceği${tierOf(C.id)==='usta'?` · −${TR(C.id).hint}`:''})`}</button>`;
function hint(k){if(!S.hinted[k]){if(S.ff<1)return;S.ff--;S.hints++;S.hinted[k]=1;S.score-=TR(C.id).hint;C.onHint&&C.onHint(k,S);hud();save()}
 const t=C.hints[k];overlay(`<h2>İpucu</h2><p>${typeof t==='function'?t(P,S):t}</p><button class="btn pri" data-k="close">Tamam</button>`);panel()}

// ---------- defter ----------
function book(){SFX.page();const f=S.fr,L=S.ltr,LT=C.letter(P),have=C.letterFr.map(k=>f[k]),all=have.every(Boolean);
 const runes=C.runes.map(k=>`<div class="rune ${f[k]?'on':''}"><svg viewBox="-22 -22 44 44">${f[k]?Art.rune(k,'#9ff3ff',2.2):'<text x="0" y="8" text-anchor="middle" fill="#55657a" font-size="22">?</text>'}</svg>${f[k]?RNAME[k]+' rünü':'—'}</div>`).join('');
 let letter='';
 if(!C.letterFr.length)letter='';else if(!all)letter=`<p class="muted">Mektup parçaları: ${have.filter(Boolean).length}/${have.length}. Hepsini bulunca burada birleştirebilirsin.</p>`+L.ord.filter(i=>have[i]).map(i=>`<div class="strip ${L.flip[i]?'flip':''}" style="opacity:.75;cursor:default"><span>${LT[i]}</span></div>`).join('');
 else if(!L.ok)letter=`<p class="muted">Parçaları doğru sıraya koy, ters olanları çevir: parçaya dokunursan döner, ▲ yukarı taşır.</p>`+L.ord.map((i,p)=>`<div class="row" style="gap:6px;flex-wrap:nowrap"><button class="strip ${L.flip[i]?'flip':''}" data-k="lflip:${i}"><span>${LT[i]}</span></button><button class="mv" data-k="lup:${p}"${p?'':' disabled'} aria-label="Yukarı taşı">▲</button></div>`).join('');
 else{const IL=C.inkLens,needL=IL&&S.lens!==IL;letter=`<div class="letter" id="letter">${LT.map(t=>`<div>${t}</div>`).join('')}<div class="ink ${L.ink?'on':''}" id="ink"><i>${C.ink(P)}</i></div></div><p class="muted" style="margin-top:6px">${L.ink?'Görünmez mürekkep belirdi.':needL?(S.lenses[IL]?`Kağıdın alt kenarında bir şey var ama normal ışıkta görünmüyor. <button class="btn amb" data-k="lens:${IL}:book" style="margin-top:6px">Feneri ${C.lenses[IL].name.toLocaleLowerCase('tr')}a çevir</button>`:'Kağıdın alt kenarında bir şey var ama fenerin ışığı göstermiyor. Belki renkli bir cam gerekir…'):'Fenerin ışığı kağıdın alt kenarında bir şey gösteriyor… Parmağını ya da fareni üstünde gezdir.'}</p>`}
 const sec=Object.keys(S.sec);
 overlay(`<h2>Defter</h2><p class="muted">Vaka kodu: <b>${S.code}</b></p>${C.runes.length?`<h3>Rünler</h3><div class="runes">${runes}</div>`:''}${C.letterFr.length?`<h3>${C.letterTitle||'Mektup'}</h3>${letter}`:''}${C.evidence(P,S)}
<h3>Gizli noktalar · ${sec.length}/${Object.keys(C.secrets).length}</h3><p class="muted">${sec.length?sec.map(k=>C.secrets[k].name).join(' · '):'Fenerin ışığı bazı şeyleri ancak tam üstlerine gelince gösterir.'}</p>
<button class="btn pri" data-k="close">Kapat</button>`);
 const ink=$('ink');if(ink&&!L.ink&&!(C.inkLens&&S.lens!==C.inkLens)){let acc=0;const mv=e=>{const r=ink.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;ink.style.setProperty('--x',x+'px');ink.style.setProperty('--y',y+'px');if(x>0&&x<r.width&&y>-24&&y<r.height+24){acc++;if(acc>25&&!L.ink){L.ink=1;SFX.secret();C.onInk&&C.onInk();save();setTimeout(book,600)}}};$('letter').addEventListener('pointermove',mv);$('letter').addEventListener('pointerdown',mv)}}
function lcheck(){const L=S.ltr;if(L.ord.join()===L.ord.map((_,i)=>i).join()&&L.flip.every(v=>!v)){L.ok=1;SFX.good();pts(50,300,300);toast('Mektup birleşti!');C.onLetter&&C.onLetter()}save();book()}

// ---------- kanıt kartları ve Çıkarım Panosu ----------
const val=v=>typeof v==='function'?v(P):v;
function card(id,quiet){if(S.cards[id])return;S.cards[id]=1;if(!quiet){SFX.secret();setTimeout(()=>toast((C.cardMsg||'Yeni kanıt kartı: ')+C.cards[id].t),350)}hud();save();emit('card',id)}
function board(){const B=S.bd,have=Object.keys(C.cards).filter(k=>S.cards[k]);B.seen=have.length;hud();
 const qs=C.questions.map(q=>{const done=S.done[q.id],act=B.q===q.id,ans=B.ans[q.id],ev=B.ev[q.id]||[];
  if(done)return `<div class="q done"><div class="qq">✓ ${q.q}</div><div class="qa">${val(q.opts).find(o=>o[0]===q.answer(P))[1]}</div></div>`;
  if(!act)return `<button class="q" data-k="bq:${q.id}"><div class="qq">${q.q}</div><div class="muted">Dokun ve çöz</div></button>`;
  return `<div class="q act"><div class="qq">${q.q}</div><div class="row">${val(q.opts).map(([k,l])=>`<button class="opt${ans===k?' sel':''}" data-k="bans:${q.id}:${k}">${l}</button>`).join('')}</div>
<p class="muted" style="margin:8px 0">Kanıt: ${ev.length}/${q.need} kart seçildi. Aşağıdaki panodan kartlara dokun.</p><button class="btn pri" data-k="bsub:${q.id}"${ans&&ev.length===q.need?'':' disabled'}>Çıkarımı sabitle</button></div>`}).join('');
 const sel=B.q?(B.ev[B.q]||[]):[];
 const cards=have.length?have.map((k,i)=>{const c=C.cards[k],n=sel.indexOf(k);return `<button class="ev${n>=0?' sel':''}" style="--r:${(i%3-1)*1.2}deg" data-k="bev:${k}"${B.q?'':' disabled'}>${n>=0?`<span class="pin">${n+1}</span>`:'<span class="pin o"></span>'}<b>${c.t}</b>${val(c.x)}<small>${c.src}</small></button>`}).join(''):'<p class="muted" style="grid-column:1/-1;color:#e9dcbc">Henüz kanıt kartın yok. Bulmacaları çöz, fenerle ara, köylülerle konuş.</p>';
 overlay(`<h2>Çıkarım Panosu</h2><p class="muted">Bir soruya dokun, cevabını seç, sonra onu kanıtlayan ${C.questions[0].need} kartı işaretle. Bazı kartlar yanıltıcı.</p>${qs}
<h3>Kanıt kartları · ${have.length}</h3><div class="cork">${cards}</div><div class="row" style="margin-top:12px">${hintBtn('pano')}<button class="btn" data-k="close">Kapat</button></div>`)}
function bsub(qid){const q=C.questions.find(x=>x.id===qid),B=S.bd,ans=B.ans[qid],ev=B.ev[qid]||[],right=q.answer(P);
 if(S.done[qid]||!ans||ev.length!==q.need)return;
 if(ans!==right){SFX.bad();pts(-TR(C.id).wq);toast((q.wrong&&q.wrong(ans,S,P))||'Bu çıkarım tutmuyor.');B.ans[qid]=null;B.ev[qid]=[];return board()}
 if(!ev.every(c=>C.cards[c].sup&&val(C.cards[c].sup[qid])===right)){SFX.bad();pts(-TR(C.id).we);toast('Doğru düşünüyorsun ama bu kartlar bunu kanıtlamıyor.');B.ev[qid]=[];return board()}
 S.done[qid]=1;B.q=null;pts(100);SFX.good();toast(q.ok);panel();renderUI();board()}

// ---------- seçimli son ----------
// Vaka 'choices' tanımlarsa, dosya kapanmadan önce oyuncu bir karar verir. Puanı değiştirmez; müzede ve sonraki dosyalarda hatırlanır.
const chq=d=>typeof d.choices.q==='function'?d.choices.q(P):d.choices.q;
function choose(){SFX.page();const D=C.choices;
 overlay(`<div class="cho"><p class="muted" style="margin:0">Dosyayı kapatmadan önce</p><h2>Karar senin</h2><p>${chq(C)}</p><div class="menu">${D.opts.map(x=>`<button class="btn mode" data-k="cho:${x.k}"><span>${x.n}<small>${x.d}</small></span></button>`).join('')}</div><p class="muted">Kararın puanını değiştirmez ama Lonca bunu unutmaz.</p><div class="row"><button class="btn ghost" data-k="close">Biraz daha düşün</button></div></div>`)}
function chosen(k){const x=C.choices.opts.find(o=>o.k===k);if(!x)return;S.cho=k;SET.choices=SET.choices||{};SET.choices[C.id]=k;save();SFX.secret();
 overlay(`<div class="cho"><p class="muted" style="margin:0">Kararın: ${x.n}</p><h2>${x.h||'Böyle bitti'}</h2><p>${x.t(P)}</p><div class="row"><button class="btn pri" data-k="end">Dosyayı kapat</button></div></div>`)}
// ---------- Lonca Müzesi ----------
let MZT=null;
const muzName=id=>CASES[id].title.split(' · ')[1];
function muze(t){SFX.page();MZT=t||MZT||sezOf(C.id).k;const sec=SET.secs||{},ch=SET.choices||{};
 const nv=ORDER.filter(isSolved).length,ns=Object.values(sec).reduce((a,v)=>a+v.length,0),nc=Object.keys(ch).filter(k=>CASES[k]).length;
 const tabs=`<div class="tabs d3 tiers">${SEZ.filter(x=>x.ids.length).map(({k,ad})=>`<button class="tab${MZT===k?' on':''}" data-k="muzt:${k}">${ad}<small>${inSez(k).filter(isSolved).length}/${inSez(k).length}</small></button>`).join('')}</div>`;
 const L=inSez(MZT);
 const vit=L.map((id,i)=>{const d=CASES[id],ok=isSolved(id),ck=d.choices&&ch[id],sv=(sec[id]||[]).length,nsec=Object.keys(d.secrets||{}).length;
  return `<button class="vit${ok?'':' off'}" data-k="${ok?'muz:'+id:'muzx'}"><span class="vg"><svg class="th" viewBox="0 0 80 80">${d.thumb||DEFTH}</svg>${ok?'':'<em>?</em>'}</span><b>${ok?muzName(id):'???'}</b><small>${ok?`${sec[id]?`${sv}/${nsec} gizli`:'vitrinde'}${d.choices?(ck?' · karar verildi':' · karar bekliyor'):''}`:`Bölüm ${i+1} · kapalı`}</small></button>`}).join('');
 overlay(`<h2>Lonca Müzesi</h2><p class="muted">Kapattığın her dosya buraya bir vitrin olarak girer. Karanlık vitrinler henüz çözülmemiş dosyalar.</p><div class="mzs"><span><b>${nv}</b>vitrin</span><span><b>${ns}</b>gizli nokta</span><span><b>${nc}</b>karar</span></div>${tabs}<div class="vits">${vit}</div><div class="row" style="margin-top:12px"><button class="btn pri" data-k="menu">Menüye dön</button></div>`,1)}
function muzOne(id){const d=CASES[id];if(!d||!isSolved(id))return;SFX.page();const st=SET.stars||{},sec=(SET.secs||{})[id],ch=(SET.choices||{})[id],B=SET.badges||{};
 const best=Math.max(0,...DIFF.map(x=>st[id+':'+x[0]]||0)),R=(d.ranks||[]).find(r=>best>=r[0]);
 const sc=DIFF.filter(x=>st[id+':'+x[0]]).map(x=>`<span>${x[1]}</span><span>${st[id+':'+x[0]]} puan</span>`).join('');
 const S2=Object.entries(d.secrets||{}).map(([k,v])=>sec&&sec.includes(k)?`<li>${v.name}</li>`:`<li class="off">???</li>`).join('');
 const bd=(d.badges||[]).map(b=>{const bb={...b,id:id+':'+b.id};return `<div class="bdgc${B[bb.id]?'':' off'}">${medal(bb,B[bb.id],38)}<div><b>${B[bb.id]?b.n:'???'}</b><small>${b.d}</small></div></div>`}).join('');
 let cho='';if(d.choices){const x=ch&&d.choices.opts.find(o=>o.k===ch);cho=`<h3>Karar</h3>${x?`<p><b>${x.n}.</b> ${x.d}</p>`:'<p class="muted">Bu dosyada henüz karar vermedin. Dosyayı yeniden oynayıp sonunda seçebilirsin.</p>'}`}
 overlay(`<div class="sh"><svg class="th" viewBox="0 0 80 80">${d.thumb||DEFTH}</svg><div><small>${sezPos(id)} · ${d.region||''}</small><h2>${muzName(id)}</h2></div></div>
 ${d.endText?`<p class="plq">${d.endText}</p>`:''}
 <div class="score">${R?`<span>Unvan</span><span>${R[1]}</span>`:''}${sc}${bestT(id)?`<span>En iyi süre</span><span>${fmtT(bestT(id))}</span>`:''}</div>
 <h3>Gizli noktalar</h3>${sec?'':'<p class="muted">Bu dosyayı müze açılmadan önce kapattın. Yeniden oynarsan bulduğun noktalar buraya işlenir.</p>'}<ul class="mzl">${S2}</ul>
 ${bd?`<h3>Rozet</h3><div class="bdgs">${bd}</div>`:''}${cho}
 <div class="row" style="margin-top:12px"><button class="btn pri" data-k="muzt:${sezOf(id).k}">Vitrinlere dön</button><button class="btn" data-k="case:${id}">Yeniden oyna</button></div>`,1)}
// ---------- son ----------
// Merak kartı: sıradaki bölümün silueti ve merak sorusu. Bölüm bitince bir sonrakini merak ettirir.
function hookCard(id){const d=CASES[id],ok=unlocked(id),q=MQ(id)||d.blurb||'';
 return `<button class="hook${ok?'':' lk'}" data-k="case:${id}"><span class="hs"><svg class="th" viewBox="0 0 80 80">${d.thumb||DEFTH}</svg></span><span class="hi"><small>Sıradaki · ${d.title.split(' · ')[1]||d.title}</small><b>${q}</b><em>${ok?'Öğrenmek için oyna ›':lockMsg(id)}</em></span></button>`}
function ending(){const mins=Math.max(1,Math.round((S.pt||0)/60000)),sec=Object.keys(S.sec).length,ns=Object.keys(C.secrets).length,np=C.puzzles.filter(k=>S.done[k]).length;
 const dz=DF(S.diff);
 if(!S.final){const tb=tbAt(S.pt||0,C.id,dz[0]),raw=S.score+tb,mu=MUL(C.id,dz[0]),tot=Math.round(raw*mu);S.score=tot;S.final={tb,mins,ms:S.pt||0,raw,mult:mu,total:tot};SET.solved[C.id]=1;SET.secs=SET.secs||{};{const sv=SET.secs[C.id]=SET.secs[C.id]||[];Object.keys(S.sec).forEach(k=>{if(!sv.includes(k))sv.push(k)})}if(S.cho){SET.choices=SET.choices||{};SET.choices[C.id]=S.cho}prof().games=(prof().games||0)+1;SET.stars=SET.stars||{};const sk=C.id+':'+dz[0];SET.stars[sk]=Math.max(SET.stars[sk]||0,tot);SET.times=SET.times||{};if(S.pt&&(!SET.times[sk]||S.pt<SET.times[sk]))SET.times[sk]=S.pt;
  LB.forEach(e=>delete e.me);LB.push({s:tot,c:S.code,k:C.id,z:dz[0],d:new Date().toLocaleDateString('tr-TR'),t:Date.now(),n:prof().name||'',me:1});LB.sort((a,b)=>b.s-a.s);const lk=e=>(e.k||'vaka1')+(e.z||'normal'),old=Date.now()-40*864e5;LB=LB.filter((e,i,a)=>a.filter(x=>lk(x)===lk(e)).indexOf(e)<8||lbT(e)>old).slice(0,400)}
 if(!S.final.badges){S.final.badges=checkBadges();if(S.final.badges.length)setTimeout(()=>{SFX.secret();toast('Yeni rozet!')},500)}
 const NB=allBadges().filter(b=>S.final.badges.includes(b.id));
 const LBC=LB.filter(e=>(e.k||'vaka1')===C.id&&(e.z||'normal')===dz[0]).slice(0,8),SQ=SEQ(),nx=SQ[SQ.indexOf(C.id)+1],SZ=sezOf(C.id),sbit=sezBit(SZ);
 const F=S.final,T=F.total,R=C.ranks.find(r=>(F.raw||T)>=r[0])[1];hud();save();
 const unl=[];if(tierOf(C.id)==='cirak'&&inTier('cirak').indexOf(C.id)===4)unl.push('Yeni sezonlar açıldı!');if(tierOf(C.id)==='kalfa'&&dz[0]!=='usta')unl.push('Bu vakanın Usta denemesi açıldı.');
 const best=(SET.stars||{})[C.id+':'+dz[0]]||T,bmsg=best>T?`En iyin: ${best}`:'Yeni en iyi puanın!';
 overlay(`<div class="endv"><p class="muted" style="margin:0">Vaka çözüldü · ${C.title.split(' · ')[1]}</p><div class="rank">${R}</div>
 <div class="etot"><b>${T}</b><span>puan · ${bmsg}</span></div>
 <p class="esum">${np} bulmaca · ${sec}/${ns} gizli nokta · süre ${fmtT(F.ms!=null?F.ms:F.mins*60000)}${S.miss?` · ${S.miss} hata`:''}${S.hints?` · ${S.hints} ipucu`:''}</p>
 ${NB.length?`<div class="echips">${NB.slice(0,3).map(b=>`<span class="echip">${medal(b,1,26)}${b.n}</span>`).join('')}${NB.length>3?`<span class="echip more">+${NB.length-3} rozet</span>`:''}</div>`:''}
 ${S.cho&&C.choices?`<p class="echo"><b>Kararın:</b> ${(C.choices.opts.find(x=>x.k===S.cho)||{}).n||''}</p>`:''}
 ${unl.length?`<p class="eunl">${unl.join(' ')}</p>`:''}${XA.endExtra?XA.endExtra(C,S):''}${sezKazan(C.id)}
 ${sec===ns&&ns?`<p class="esec"><b>Gizli sayfa:</b> ${C.teaser}</p>`:''}
 ${sbit?`<button class="btn pri sbit" data-k="sezson:${SZ.k}">Sezonun sonunu gör<small>${SZ.ad} tamamlandı</small></button>`:''}${nx?hookCard(nx):''}
 <div class="row ebtn"><button class="btn ${nx&&unlocked(nx)?'':'pri'}" data-k="sez:${SZ.k}">Bölümler</button><button class="btn" data-k="menu">Menü</button></div>
 <details class="code"><summary>Puan dökümü</summary><div class="score"><span>Çözülen bulmacalar (${np})</span><span>+${np*100}</span>${C.letterFr.length?`<span>Birleşen mektup</span><span>+${S.ltr.ok?50:0}</span>`:''}<span>Gizli noktalar (${sec}/${ns})</span><span>+${sec*150}</span><span>Hatalar (${S.miss})</span><span>−${S.pen}</span><span>İpuçları (${S.hints})</span><span>−${S.hints*TR(C.id).hint}</span><span>Süre puanı (${fmtT(F.ms!=null?F.ms:F.mins*60000)} · hedef ${fmtM(parMs(C.id,dz[0]))})</span><span>+${F.tb}</span>${F.raw?`<span>Seviye: ${DL(C.id,dz[0])}</span><span>×${String(F.mult).replace('.',',')}</span>`:''}<span class="t">Toplam</span><span class="t">${T}</span></div>${NB.length?`<p class="muted">${NB.map(b=>`<b>${b.n}:</b> ${b.d}`).join('<br>')}</p>`:''}${sec===ns?'':'<p class="muted">Bütün gizli noktaları bulursan gizli bir sayfa açılır.</p>'}<p class="muted tbst">Süre basamakları: ${tbSteps(C.id,dz[0]).map(([t,v])=>`${fmtM(t)} içinde +${v}`).join(' · ')} · sonrası 0.</p></details>
 <details class="code"><summary>Sıralama (bu cihaz)</summary><table class="lb"><tr><th>#</th><th>Kod</th><th>Tarih</th><th>Puan</th></tr>${LBC.map((e,i)=>`<tr class="${e.me?'me':''}"><td>${i+1}</td><td>${e.c||'—'}</td><td>${e.d}</td><td>${e.s}</td></tr>`).join('')}</table><p class="muted">Vaka kodun <b>${S.code}</b>. Arkadaşına ver, aynı vakayı o da çözsün; puanlarınızı karşılaştırın.</p><div class="row"><button class="btn" data-k="new">Aynı vakayı yeni kodla oyna</button></div></details></div>`)}

// ---------- rozetler, rütbe, vaka haritası ----------
// Rozetler vaka bitince kontrol edilir. Vakalar kendi rozetlerini C.badges ile ekleyebilir.
const BG={compass:'M0 -14 L5 0 L0 14 L-5 0Z M-14 0 H-7 M7 0 H14',glass:'M-6 -14 H6 L4 -2 Q12 4 0 14 Q-12 4 -4 -2Z',leaf:'M-12 12 Q-12 -12 12 -12 Q12 12 -12 12Z M-12 12 L6 -6',drop2:'M0 -14 Q10 0 0 12 Q-10 0 0 -14Z M-14 6 Q-4 14 6 8',sun2:'M0 -6 A6 6 0 1 0 0.1 -6 M0 -14 V-10 M0 10 V14 M-14 0 H-10 M10 0 H14 M-10 -10 L-7 -7 M7 7 L10 10 M10 -10 L7 -7 M-7 7 L-10 10',snow:'M0 -14 V14 M-12 -7 L12 7 M-12 7 L12 -7 M-4 -11 L0 -7 L4 -11 M-4 11 L0 7 L4 11',mask:'M-12 -11 Q0 -15 12 -11 Q13 5 0 13 Q-13 5 -12 -11Z M-7 -3 Q-4.5 -6 -2 -3 M2 -3 Q4.5 -6 7 -3 M-5 5 Q0 9 5 5',star:'M0 -14 L4 -4 L14 -4 L6 2 L9 13 L0 7 L-9 13 L-6 2 L-14 -4 L-4 -4Z',eye:'M-14 0 Q0 -12 14 0 Q0 12 -14 0Z M0 -4 a4 4 0 1 0 0.1 0',
 check:'M-10 0 L-3 8 L11 -8',clock:'M0 -13 a13 13 0 1 0 0.1 0 M0 -8 V0 L6 4',crown:'M-13 8 L-13 -6 L-6 1 L0 -10 L6 1 L13 -6 L13 8Z',sun:'M0 -6 a6 6 0 1 0 0.1 0 M0 -14 V-10 M0 10 V14 M-14 0 H-10 M10 0 H14 M-10 -10 L-7 -7 M7 7 L10 10 M10 -10 L7 -7 M-7 7 L-10 10',
 drop:'M0 -14 Q10 0 7 7 Q0 14 -7 7 Q-10 0 0 -14Z',map:'M-12 -10 L-4 -13 L4 -10 L12 -13 V10 L4 13 L-4 10 L-12 13Z M-4 -13 V10 M4 -10 V13',three:'M-10 6 a4 4 0 1 0 0.1 0 M0 -6 a4 4 0 1 0 0.1 0 M10 6 a4 4 0 1 0 0.1 0',
 ...RUNE};
const daily=c=>/^G\d{8}$/.test(c||'');
const BADGES=[
 {id:'ilk',n:'İlk Fener',d:'İlk vakanı çöz.',g:'ates',t:()=>1},
 {id:'ipucusuz',n:'Kendi Işığı',d:'Hiç ipucu almadan bir vaka çöz.',g:'sun',t:s=>!s.hints},
 {id:'hatasiz',n:'Kusursuz',d:'Hiç hata yapmadan bir vaka çöz.',g:'check',t:s=>!s.miss},
 {id:'gizli',n:'Gölge Avcısı',d:'Bir vakada bütün gizli noktaları bul.',g:'eye',t:s=>Object.keys(C.secrets).length>0&&Object.keys(s.sec).length===Object.keys(C.secrets).length},
 {id:'hizli',n:'Rüzgâr Gibi',d:'Bir vakayı 15 dakikadan kısa sürede çöz.',g:'clock',t:s=>s.final.mins<15},
 {id:'yag',n:'Hiç Sönmeyen',d:'Fenerin yağı hiç bitmeden bir vaka çöz.',g:'drop',t:s=>!s.dark},
 {id:'usta',n:'Usta Eli',d:'Bir vakayı Usta denemesinde çöz.',g:'tas',t:s=>s.diff==='usta'},
 {id:'efsane',n:'Efsane',d:'Bir vakada Efsane Fenerci rütbesi al.',g:'crown',t:s=>tierOf(C.id)!=='cirak'&&(s.final.raw||s.final.total)>=C.ranks[0][0]},
 {id:'uc',n:'İki Fener',d:'Bir vakayı hem normal hem Usta denemesinde çöz.',g:'three',t:()=>!!(bestN(C.id)&&SET.stars[C.id+':usta'])},
 {id:'karar',n:'Vicdan Defteri',d:'Lonca Arşivi’nde karar isteyen bütün dosyalarda bir karar ver.',g:'eye',t:()=>{const L=inTier('usta').filter(id=>CASES[id].choices);return L.length>0&&L.every(id=>(SET.choices||{})[id])}},
 {id:'hepsi',n:'Bütün Yollar',d:'Açık olan bütün vakaları çöz.',g:'map',t:()=>ORDER.every(id=>SET.solved[id])}];
const allBadges=()=>[...BADGES,...ORDER.flatMap(id=>(CASES[id].badges||[]).map(b=>({...b,id:id+':'+b.id,cs:CASES[id].title.split(' · ')[0]})))];
function checkBadges(){SET.badges=SET.badges||{};const got=[];for(const b of allBadges()){if(SET.badges[b.id])continue;if(b.id.includes(':')&&!b.id.startsWith(C.id+':'))continue;let ok=0;try{ok=b.t(S)}catch(e){}if(ok){SET.badges[b.id]=new Date().toLocaleDateString('tr-TR');got.push(b.id)}}return got}
const medal=(b,on,sz=46)=>`<svg viewBox="-24 -24 48 48" width="${sz}" height="${sz}" aria-hidden="true"><circle r="21" fill="${on?'#3a2a10':'#111827'}" stroke="${on?'#ffb547':'#3a4a5a'}" stroke-width="2"/><circle r="16" fill="none" stroke="${on?'#ffcf6b55':'#ffffff10'}"/><path d="${BG[b.g]||BG.star}" fill="none" stroke="${on?'#ffe08a':'#55657a'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function badges(){const B=SET.badges||{},L=allBadges(),n=L.filter(b=>B[b.id]).length;SFX.page();
 overlay(`<h2>Rozetler · ${n}/${L.length}</h2><p class="muted">Rozetler vaka bitince kazanılır. Her vakanın kendine özel bir rozeti de var.</p><div class="bdgs">${L.map(b=>`<div class="bdgc${B[b.id]?'':' off'}">${medal(b,B[b.id])}<div><b>${b.n}</b>${b.cs?`<i>${b.cs}</i>`:''}<small>${b.d}</small>${B[b.id]?`<em>${B[b.id]}</em>`:''}</div></div>`).join('')}</div><div class="row" style="margin-top:12px"><button class="btn pri" data-k="menu">Menüye dön</button></div>`,1)}
const LVL=[[0,'Çırak'],[3000,'Kalfa'],[12000,'Usta'],[28000,'Baş Usta'],[45000,'Ek Ustası']];
function lvl(){const st=SET.stars||{},tot=ORDER.reduce((a,id)=>a+Math.max(0,...DIFF.map(d=>st[id+':'+d[0]]||0)),0);let i=0;while(LVL[i+1]&&tot>=LVL[i+1][0])i++;const nx=LVL[i+1];return{tot,name:LVL[i][1],nx,p:nx?(tot-LVL[i][0])/(nx[0]-LVL[i][0]):1}}
const A_STARS=y0=>{as=7;let o='';for(let i=0;i<40;i++)o+=`<circle cx="${(arnd()*340).toFixed(0)}" cy="${(y0+arnd()*(500-y0)).toFixed(0)}" r="${(arnd()+.4).toFixed(1)}" fill="#e8f4ff" opacity="${(arnd()*.5+.2).toFixed(2)}"/>`;return o};
const NPOS=[[95,395],[245,300],[105,200],[240,100],[110,10],[245,-90],[105,-190],[240,-290],[110,-390],[245,-490],[110,-590],[245,-690],[105,-790],[240,-890],[110,-990],[245,-1090],[105,-1190],[240,-1290],[110,-1390],[245,-1490],[110,-1590],[240,-1690],[105,-1790],[245,-1890],[110,-1990],[240,-2090],[105,-2190],[240,-2290]];
function caseMap(){SFX.page();const st=SET.stars||{},L=lvl(),SZ=sezOf(MC||C.id),TT=tierOf(SZ.ids[0]),N=inSez(SZ.k).map(id=>({id,d:CASES[id]})).slice(0,NPOS.length);
 const y0=NPOS[N.length-1][1]-50;
 let path='';N.forEach((_,i)=>{if(i){const [a,b]=NPOS[i-1],[c,d]=NPOS[i];path+=`<path d="M${a} ${b} Q${(a+c)/2+(i%2?40:-40)} ${(b+d)/2} ${c} ${d}" stroke="#ffcf6b55" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round" fill="none"/>`}});
 const nodes=N.map((n,i)=>{const [x,y]=NPOS[i];if(n.soon)return `<g opacity=".6"><circle cx="${x}" cy="${y}" r="26" fill="#0b1020" stroke="#55657a" stroke-dasharray="4 4"/><text x="${x}" y="${y+7}" text-anchor="middle" font-size="20" fill="#7f8fa8" font-family="Cinzel,serif">?</text><text x="${x}" y="${y+44}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="13" fill="#9fb0c8">${n.soon}</text><text x="${x}" y="${y+59}" text-anchor="middle" font-size="11" fill="#7f8fa8" font-family="Inter">yakında</text></g>`;
  const u=unlocked(n.id),col=n.d.color||'#7fd8e6',cur=n.id===MC;
  return `<g data-k="case:${n.id}" style="cursor:pointer"${u?'':' opacity=".5"'}><circle cx="${x}" cy="${y}" r="40" fill="transparent"/><circle cx="${x}" cy="${y}" r="${cur?34:30}" fill="${col}" opacity=".18"/><circle cx="${x}" cy="${y}" r="24" fill="#0b1020" stroke="${col}" stroke-width="${cur?3:2}"/><text x="${x}" y="${y+7}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="19" fill="${col}">${i+1}</text>
<text x="${x}" y="${y+44}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="13.5" fill="#e8f2ff">${n.d.title.split(' · ')[1]}</text><text x="${x}" y="${y+58}" text-anchor="middle" font-family="Inter" font-size="10.5" fill="#9fb0c8">${n.d.region||''}</text>
${(TT==='kalfa'?['normal','usta']:['normal']).map((d,j,A)=>{const on=d==='normal'?bestN(n.id):st[n.id+':'+d];return `<g transform="translate(${x-(A.length-1)*11+j*22},${y+72})"><circle r="${on?7:5}" fill="${on?'#ffcf6b':'#1a2236'}" stroke="${on?'#fff3cf':'#3a4a5a'}"${on?' filter="url(#gl)"':''}/></g>`}).join('')}${u?'':`<text x="${x+30}" y="${y-22}" font-size="16">🔒</text>`}</g>`}).join('');
 overlay(`<h2>Harita · ${SZ.ad}</h2><div class="lvl"><div><b>Unvanın: ${L.name}</b><small>${L.tot} puan${L.nx?` · ${L.nx[1]} için ${L.nx[0]-L.tot} puan daha`:''}</small></div><span class="lb2"><i style="width:${Math.round(L.p*100)}%"></i></span></div>
<svg class="cmap" viewBox="0 ${y0} 340 ${500-y0}"><defs><radialGradient id="cmg"><stop offset="0" stop-color="#1a2a4a"/><stop offset="1" stop-color="#060a18"/></radialGradient></defs><rect x="0" y="${y0}" width="340" height="${500-y0}" rx="14" fill="url(#cmg)"/>${A_STARS(y0)}${path}${nodes}</svg>
<p class="muted">${TT==='kalfa'?'Her vakanın altındaki iki fener: vakayı çözünce ilki, Usta denemesini çözünce ikincisi yanar.':'Vakayı çözünce altındaki fener yanar.'} Unvanın her vakadaki en iyi puanınla yükselir. Bir vakaya dokun, seç.</p><div class="row"><button class="btn pri" data-k="menu">Menüye dön</button><button class="btn" data-k="badges">Rozetler</button></div>`,1)}

// ---------- menü ----------
// ---------- giriş ekranı ve bölümler ----------
// Menü ekranları tam ekran açılır: arkada gece köyü manzarası.
const LOGO=`<svg viewBox="0 0 200 130" width="150" aria-hidden="true"><defs><radialGradient id="lgG"><stop offset="0" stop-color="#ffcf6b" stop-opacity=".6"/><stop offset="1" stop-color="#ffb547" stop-opacity="0"/></radialGradient></defs>
<circle cx="100" cy="76" r="58" fill="url(#lgG)"/><path d="M100 8 v14 M86 22 h28" stroke="#c9a46a" stroke-width="3" fill="none"/><path d="M84 22 Q100 14 116 22 L120 32 H80Z" fill="#2a1d0e" stroke="#ffb547" stroke-width="1.5"/>
<path d="M82 32 H118 L114 96 H86Z" fill="#ffcf6b" opacity=".92" class="flick"/><path d="M82 32 H118 L114 96 H86Z M100 32 V96 M84 64 H116" fill="none" stroke="#2a1d0e" stroke-width="3"/><path d="M80 96 H120 L116 106 H84Z" fill="#2a1d0e" stroke="#ffb547" stroke-width="1.5"/></svg>`;
function titleBg(){const A=Art,day=SET.thm==='light';return `<svg viewBox="0 0 600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="tbS" x1="0" y1="0" x2="0" y2="1">${day?'<stop offset="0" stop-color="#8cc6e4"/><stop offset=".5" stop-color="#cfe8ee"/><stop offset=".8" stop-color="#f8dcb4"/>':'<stop offset="0" stop-color="#03061a"/><stop offset=".55" stop-color="#10284e"/><stop offset=".8" stop-color="#2f6a78"/>'}</linearGradient><radialGradient id="tbSun"><stop offset="0" stop-color="#fff6d0" stop-opacity=".9"/><stop offset="1" stop-color="#ffe8a0" stop-opacity="0"/></radialGradient></defs>
<rect width="600" height="1000" fill="url(#tbS)"/>${day?'<circle cx="462" cy="110" r="110" fill="url(#tbSun)"/><circle cx="462" cy="110" r="34" fill="#fff2c0"/>':A.stars(120,91,620)+A.moon(462,96,28)}${A.hills(640,80,day?'#7fa8bc':'#132a4c',33)}${A.fog(560,120,day?.5:.9)}${A.pines(700,14,day?'#4e7488':'#0c1c38',35,50,120)}
<g transform="translate(150,760)"><path d="M-24 0 L-18 -110 L18 -110 L24 0Z" fill="${G}" stroke="${RIM}" stroke-width="1"/><g>${[45,135,225,315].map(r=>`<rect x="-6" y="-200" width="12" height="90" fill="${G}" stroke="${RIM}" stroke-width=".8" transform="rotate(${r} 0 -110)"/>`).join('')}</g><circle cy="-110" r="8" fill="${G}" stroke="${RIM}"/></g>
${A.house(230,800,90,70)}${A.house(340,790,70,50)}${A.house(440,810,110,90)}
<g transform="translate(330,850)"><ellipse rx="40" ry="8" fill="#000" opacity=".5"/><path d="M-34 0 L-32 -30 Q0 -36 32 -30 L34 0Z" fill="#142a26" stroke="${RIM}"/><path d="M-26 -30 V-74 M26 -30 V-74 M-38 -70 L0 -96 L38 -70" stroke="${G}" stroke-width="6" fill="none"/></g>
${A.ground(830,day?'#2c3c46':'#04060f')}${A.fog(840,120,day?.3:.6)}${A.grass(835,60,37)}${day?'':A.flies(22,39,0,560,600,380)}
${day?'':'<rect width="600" height="1000" fill="#02040c" opacity=".35"/>'}</svg>`}
const statusOf=id=>S.started&&!S.final&&S.case===id?['Devam ediyor','go']:SET.solved&&SET.solved[id]?['Çözüldü','ok']:!unlocked(id)?['Kilitli','lock']:['Yeni','new'];
const DEFTH=`<rect width="80" height="80" fill="#0b1328"/><text x="40" y="52" text-anchor="middle" font-family="Cinzel,serif" font-size="34" fill="#55657a">?</text>`;
let BACK='menu';
function pause(){BACK='pause';const nc=Object.keys(S.cards||{}).length;
 overlay(`<div class="pause"><p class="muted" style="margin:0">${C.title.replace(' · ',': ')} · ${DL(C.id,S.diff)}</p><h2>Duraklatıldı</h2><p class="pstat">Puan <b>${S.score}</b></p>
<div class="menu"><button class="btn pri" data-k="close">Devam et</button>
<div class="hrow">${C.noBook?'':'<button class="btn" data-k="pbook">Defter</button>'}${(C.questions||[]).length?`<button class="btn" data-k="pboard">Pano${nc?` · ${nc}`:''}</button>`:''}</div>
<div class="hrow"><button class="btn" data-k="pmus">Müzik: ${EK.muzik.label()}</button><button class="btn" data-k="psnd">Ses: ${SET.snd?'açık':'kapalı'}</button></div>
<div class="hrow"><button class="btn" data-k="sets">Ayarlar</button></div>
<div class="hrow"><button class="btn" data-k="play">Bölümler</button><button class="btn" data-k="menu">Ana menü</button></div>
<button class="btn ghost" data-k="pguide">Nasıl oynanır?</button></div>
<p class="muted" style="text-align:center;margin-top:10px">İlerlemen kendiliğinden kaydediliyor.</p></div>`)}
const NFACE=`<svg viewBox="-20 -20 40 40" aria-hidden="true"><circle r="19" fill="#2a2440" stroke="#ffcf6b" stroke-width="1.5"/><circle cy="-2" r="9" fill="#e8d8c0"/><path d="M-9 -6 Q0 -16 9 -6 Q6 -12 0 -12 Q-6 -12 -9 -6Z" fill="#7a6a5a"/><circle cx="-4" cy="-2" r="3" fill="none" stroke="#2a2440" stroke-width="1.2"/><circle cx="4" cy="-2" r="3" fill="none" stroke="#2a2440" stroke-width="1.2"/><path d="M-1 -2 H1" stroke="#2a2440" stroke-width="1"/><path d="M-3 4 Q0 6 3 4" stroke="#2a2440" stroke-width="1" fill="none"/><path d="M-14 19 Q-12 8 0 8 Q12 8 14 19" fill="#4a5a7a"/></svg>`;
const SOZ=['Fenerin ışığı tam üstüne gelmeden saklı şey görünmez. Yavaş gez.','Bir ipucu tek başına az şey söyler. İkisini yan yana koy.','Herkes doğruyu söylemez. Sözü bir kanıtla sına.','Ekler kelimenin yolunu gösterir: -de nerede, -den nereden, -e nereye.','Takıldığında Görevler kutusuna bak; sıradaki adım orada yazar.','Yağın azalırsa ateş böceklerini ara. Karanlıkta acele etme.','Mektup parçalarını sıraya dizmeden önce kenarlarına bak.','Hızlı bitirmek puan getirir, ama dikkatli bitirmek vakayı çözer.','Renkli camlar başka şeyler gösterir. Her camı her yerde dene.','Pano\'da en az kanıtla en sağlam cevabı ver.','Gizli noktalar zorunlu değil, ama Müze\'de vitrinini parlatır.','Usta dosyalarında her ayrıntı önemlidir; tarihleri ve saatleri not et.'];
const MI={muze:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9 L12 3.5 L21 9Z" fill="currentColor"/><rect x="5" y="10.5" width="2.6" height="8" fill="currentColor"/><rect x="10.7" y="10.5" width="2.6" height="8" fill="currentColor"/><rect x="16.4" y="10.5" width="2.6" height="8" fill="currentColor"/><rect x="3" y="19.5" width="18" height="2.2" fill="currentColor"/></svg>',sc:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10v3a5 5 0 0 1-10 0z M4 5h3v2a3 3 0 0 1-3-2z M17 5h3a3 3 0 0 1-3 2z" fill="currentColor"/><rect x="10.5" y="12" width="3" height="4" fill="currentColor"/><rect x="7.5" y="16.5" width="9" height="3" rx="1" fill="currentColor"/></svg>',
 map:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 4v14M15 6v14" stroke="currentColor" stroke-width="1.5"/></svg>',
 bd:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="6" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M8.5 14l-2 7 5.5-3 5.5 3-2-7" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="12" cy="9" r="2.4" fill="currentColor"/></svg>',
 set:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></svg>'};
const MQ=id=>((window.MERAK||{})[id]||{}).q||'',MR=id=>((window.MERAK||{})[id]||{}).r||'';
const prevOf=id=>{const L=SEQ(),i=L.indexOf(id);return i>0?L[i-1]:null};
// Sıradaki vaka: oynadığın sezonda kaldığın yer, yoksa baştan ilk çözülmemiş vaka.
function nextCase(){const f=id=>!isSolved(id)&&unlocked(id),L=SEQ();if(isSolved(C.id)){const Z=inSez(sezOf(C.id).k),n=Z.slice(Z.indexOf(C.id)+1).find(f)||Z.find(f);if(n)return n}return L.find(f)}
function menu(){BACK='menu';MC=MC||C.id;const cur=S.started&&!S.final,L=lvl(),nb=Object.keys(SET.badges||{}).length,tp=Object.values(SET.stars||{}).reduce((a,b)=>a+b,0),ns=ORDER.filter(isSolved).length;
 const pp=prof(),nx=nextCase(),day=Math.floor(Date.now()/864e5),soz=SOZ[day%SOZ.length];
 const big=(k,d,ey,tt,sub,cta)=>`<button class="nextc" data-k="${k}"><svg class="th" viewBox="0 0 80 80">${d.thumb||DEFTH}</svg><span class="ni"><small>${ey}</small><b>${tt}</b><em>${sub}</em></span><span class="go">${cta}<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span></button>`;
 const tierPos=sezPos;
 const hero=cur?big('close',C,'Yarım kaldı · Bölüm '+bolNo(C.id),C.title.split(' · ')[1]||C.title,`${DL(C.id,S.diff)} · ${S.score||0} puan`,'Devam')
  :nx?big('next:'+nx,CASES[nx],ns?tierPos(nx):'İlk vakan',CASES[nx].title.split(' · ')[1],MQ(nx)||CASES[nx].region||TM(tierOf(nx))[3],ns?'Başla':'Oyna')
  :`<button class="nextc done" data-k="play"><span class="ni"><small>Bütün vakalar çözüldü</small><b>Usta zorluğunda yeniden dene</b><em>Daha yüksek puan, yeni kodlar</em></span></button>`;
 const rk=`<div class="rank" data-k="cmap" role="button" tabindex="0"><span class="rn">${L.name}</span><span class="bar"><i style="width:${Math.round(L.p*100)}%"></i></span><span class="rx">${L.nx?`${L.tot} / ${L.nx[0]} · ${L.nx[1]}`:L.tot+' puan · en yüksek unvan'}</span></div>`;
 overlay(`<div class="title nt"><button class="pchip" data-k="prof">${avSvg(pp.av,34)}<span>${pp.name?escH(pp.name):'Profil'}<small>${L.name}</small></span></button><div class="logo">${LOGO}<h1>Ek Ustası</h1><p>Fenerin ışığında gizemler, kelimelerde sırlar.</p>${rk}</div>
<div class="soz"><span class="f">${NFACE}</span><p><b>Öğretmen Nazım:</b> ${soz}</p></div>
<div class="menu msheet">${hero}
<button class="modec" data-k="play"><span class="mi">${MODEI.solo}</span><span class="ni"><small>Tek başına</small><b>Sezonlar</b><em>${ns}/${ORDER.length} vaka çözüldü</em></span><span class="go"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span></button><button class="modec soon" data-k="multi"><span class="mi">${MODEI.multi}</span><span class="ni"><small>Arkadaşlarınla</small><b>Çok oyunculu</b><em>Düello ve ortak vaka</em></span><span class="st lock">Yakında</span></button>
<div class="hrow dock"><button class="btn" data-k="muze">${MI.muze}<b>Müze</b><small>${ns} vitrin</small></button><button class="btn" data-k="scores">${MI.sc}<b>Puan</b><small>${tp}</small></button><button class="btn" data-k="cmap">${MI.map}<b>Harita</b><small>${L.name}</small></button><button class="btn" data-k="badges">${MI.bd}<b>Rozetler</b><small>${nb}/${allBadges().length}</small></button><button class="btn" data-k="sets">${MI.set}<b>Ayarlar</b><small>Ses, tema</small></button></div>
<div class="mfoot"><button class="btn ghost" data-k="guide">Nasıl oynanır?</button></div></div></div>`,1);emit('menu')}
const MODEI={muze:'<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M4 14 L20 5 L36 14Z" fill="#9ff3d0"/><rect x="7" y="16" width="4" height="15" fill="#9ff3d0"/><rect x="18" y="16" width="4" height="15" fill="#9ff3d0"/><rect x="29" y="16" width="4" height="15" fill="#9ff3d0"/><rect x="4" y="32" width="32" height="4" fill="#9ff3d0"/></svg>',solo:'<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="13" r="7" fill="#ffcf6b"/><path d="M7 36 Q8 22 20 22 Q32 22 33 36Z" fill="#ffcf6b"/></svg>',
 multi:'<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="13" cy="14" r="6" fill="#8fa3b8"/><circle cx="27" cy="14" r="6" fill="#8fa3b8"/><path d="M2 36 Q3 23 13 23 Q20 23 21 30 Q22 23 27 23 Q37 23 38 36Z" fill="#8fa3b8"/></svg>'};
function multi(){overlay(`<div style="height:8vh"></div><h2>Çok oyunculu mod</h2><div class="emptyb">${MODEI.multi}<b>Yakında</b><p>Bu mod henüz açık değil. Burada arkadaşlarınla aynı vakayı çözüp yarışabileceksin.</p></div><div class="menu"><button class="btn mode" disabled><span>Düello<small>İki oyuncu, aynı kod, kim önce çözecek?</small></span><em class="st lock">Yakında</em></button><button class="btn mode" disabled><span>Ortak vaka<small>Birlikte ipucu topla</small></span><em class="st lock">Yakında</em></button><button class="btn pri" data-k="menu">Geri</button></div>`,1)}
// Puan tablosu: bölüm puanları + haftalık/aylık sıralama (şimdilik bu cihazda).
const lbT=e=>{if(e.t)return e.t;const m=String(e.d||'').match(/(\d+)\.(\d+)\.(\d+)/);return m?new Date(+m[3],m[2]-1,+m[1],12).getTime():0};
function since(p){const d=new Date();d.setHours(0,0,0,0);if(p==='hafta')d.setDate(d.getDate()-((d.getDay()+6)%7));else d.setDate(1);return d.getTime()}
// Puan tablosu. Bölümler: kendi bölüm puanların + genel sıralamadaki yerin. Genel: toplam puana göre ilk 10.
// Haftalık / Aylık: yalnızca çok oyunculu modda kazanılan puanlar (LB kaydında m:1).
// GENEL: çevrimiçi sıralama servisinden gelecek oyuncular [{n,s,av,id}]; şimdilik boş, yalnızca bu cihazdaki oyuncu var.
let GENEL=[];
function genel(tot){const p=prof(),me={n:p.name||'Sen',s:tot,av:p.av||0,id:p.id,me:1};const L=[...GENEL.filter(e=>e.id!==p.id),me].sort((a,b)=>b.s-a.s);return {L,rank:L.indexOf(me)+1}}
function scores(tab){tab=tab||'bolum';const st=SET.stars||{},nm=id=>CASES[id]?CASES[id].title.split(' · ')[1]:id,tot=Object.values(st).reduce((x,y)=>x+y,0),G=genel(tot);let body='';
 const tabs=`<div class="tabs d4">${[['bolum','Bölümler','Bölüm puanı'],['genel','Genel','İlk 10'],['hafta','Haftalık','Çoklu mod'],['ay','Aylık','Çoklu mod']].map(([k,n,t])=>`<button class="tab${k===tab?' on':''}" data-k="scores:${k}">${n}<small>${t}</small></button>`).join('')}</div>`;
 const online=GENEL.length>0,solo=`<p class="muted">${online?'':'Genel sıralama çevrimiçi olunca bütün oyuncularla dolacak; şimdilik yalnızca sen varsın.'}</p>`;
 if(tab==='bolum'){let rows='';
  for(const {k:sk,ad:tn} of SEZ){const L=inSez(sk),tk=L.length?tierOf(L[0]):'';if(!L.length)continue;rows+=`<tr class="th2"><td colspan="5">${tn}</td></tr>`+L.map((id,i)=>{const a=bestN(id),u=st[id+':usta']||0;return `<tr class="${a||u?'':'off'}"><td>${i+1}</td><td>${nm(id)}</td><td class="tt">${bestT(id)?fmtT(bestT(id)):'—'}</td><td>${a||'—'}</td><td>${tk==='kalfa'?(u||'—'):''}</td></tr>`}).join('')}
  body=`<div class="sumb"><div><b>${tot}</b><small>toplam puan</small></div><div><b>${ORDER.filter(isSolved).length}/${ORDER.length}</b><small>çözülen vaka</small></div><div><b>${Object.keys(st).filter(k=>st[k]&&k.endsWith(':usta')).length}</b><small>Usta denemesi</small></div></div>
<button class="srank" data-k="scores:genel"><span>Sıralama</span><b>${G.rank}.</b><small>genel sıralamada · ${tot} puan</small><i aria-hidden="true">›</i></button>
<table class="lb sc"><tr><th>#</th><th>Bölüm</th><th>Süre</th><th>Puan</th><th>Usta</th></tr>${rows}</table><p class="muted">Her bölümdeki en iyi puanın tutulur; Usta denemesinin puanı ayrı yazılır. Puan çarpanı: 1. sezon ×0,7 · 2, 3 ve 4. sezon ×1 · 5. sezon ×1,5.</p>`}
 else if(tab==='genel'){const top=G.L.slice(0,10),row=(e,i)=>`<tr class="${e.me?'me':''}${i<3?' top':''}"><td>${i+1}</td><td><span class="gn">${avSvg(e.av||0,24)}${escH(e.n)}</span></td><td>${e.s}</td></tr>`;
  body=`<p class="muted" style="margin-top:0">Bütün bölümlerdeki en iyi puanlarının toplamına göre ilk 10 oyuncu.</p><table class="lb gl"><tr><th>#</th><th>Oyuncu</th><th>Puan</th></tr>${top.map(row).join('')}${G.rank>10?`<tr class="gap"><td colspan="3">…</td></tr>`+row(G.L[G.rank-1],G.rank-1):''}</table>${solo}`}
 else{const t0=since(tab),E=LB.filter(e=>e.m&&lbT(e)>=t0).sort((a,b)=>b.s-a.s),sum=E.reduce((a,e)=>a+e.s,0),per=tab==='hafta'?'Bu hafta':'Bu ay';
  body=E.length?`<div class="sumb"><div><b>${sum}</b><small>${per.toLocaleLowerCase('tr')} toplam</small></div><div><b>${E.length}</b><small>çoklu oyun</small></div><div><b>${E[0].s}</b><small>en iyi oyun</small></div></div>
<table class="lb"><tr><th>#</th><th>Bölüm</th><th>Tarih</th><th>Puan</th></tr>${E.slice(0,15).map((e,i)=>`<tr class="${i<3?'top':''}"><td>${i+1}</td><td>${nm(e.k||'vaka1')}</td><td>${(e.d||'').slice(0,5)}</td><td>${e.s}</td></tr>`).join('')}</table>`
  :`<div class="emptyb">${MODEI.multi}<b>${tab==='hafta'?'Haftalık':'Aylık'} sıralama çok oyunculu modla gelecek</b><p>Bu sıralamaya yalnızca çok oyunculu modda kazandığın puanlar girer (${tab==='hafta'?'her pazartesi':'her ayın başında'} sıfırlanır). Tekli moddaki bölüm puanların «Bölümler» ve «Genel» sekmelerinde.</p></div>`}
 overlay(`<h2>Puan tablosu</h2><p class="muted" style="margin-top:-6px">${escH(prof().name||'İsimsiz Fenerci')} · ${lvl().name}</p>${tabs}${body}<div class="row"><button class="btn" data-k="menu">Geri</button></div>`,1)}
// ---------- sezonlar ----------
const sezAcik=s=>s.ids.length>0&&(tierOf(s.ids[0])==='cirak'||(tierOf(s.ids[0])==='kalfa'?kalfaOpen():ustaOpen()));
const sezArt=s=>`<svg class="sart" viewBox="0 0 360 150" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">${s.art}</svg>`;
// Sezon kapakları
function pick(t){MC=MC||C.id;if(t)return sezon(t);const cur=S&&S.started&&!S.final?sezOf(S.case).k:(nextCase()?sezOf(nextCase()).k:'');
 overlay(`<h2>Sezonlar</h2><div class="sezl">${SEZ.map((s,i)=>{const L=inSez(s.k),n=L.filter(isSolved).length,a=sezAcik(s);
  return `<button class="sezc${s.yakin?' yak':a?'':' kil'}${s.k===cur?' on':''}" style="--sc:${s.c}" data-k="${s.yakin?'sezyak':'sez:'+s.k}">${sezArt(s)}<span class="sci"><small>${i+1}. sezon${s.k===cur?' · buradasın':''}</small><b>${s.ad}</b><em>${s.alt}</em>${s.yakin?'':`<span class="sbar"><i style="width:${Math.round(n/L.length*100)}%"></i></span>`}</span><span class="scs">${s.yakin?'Yakında':a?s.dev?(n?'Deneme ✓':'Deneme'):`${n}/${L.length}${n===L.length?' ✓':''}`:'Kilitli'}</span></button>`}).join('')}</div><div class="row" style="margin-top:12px"><button class="btn" data-k="menu">Geri</button></div>`,1);
 $('box').scrollTop=0;const on=document.querySelector('#ov .sezc.on');on&&on.scrollIntoView&&on.scrollIntoView({block:'nearest'})}
// Sezon boyunca toplananlar: davetiyenin sözleri ya da makinenin parçaları
function sezTop(s,yeni){const L=inSez(s.k);if(s.soz)return `<div class="stop soz">${s.soz.map((w,i)=>`<span class="${isSolved(L[i])?'on':''}${L[i]===yeni?' yeni':''}">${isSolved(L[i])?w:'···'}</span>`).join(' ')}</div>`;
 if(s.par)return `<div class="stop par">${s.par.map(([k,n],i)=>{const o=isSolved(L[i]);return `<span class="${o?'on':''}${L[i]===yeni?' yeni':''}"><svg viewBox="-26 -26 52 52" aria-hidden="true">${SEZ.parca(k,o?s.c:'#5a6a80')}</svg><small>${o?n:'?'}</small></span>`}).join('')}</div>`;return ''}
function sezKazan(id){const s=sezOf(id);if(s.dev&&EK.ej)return EK.ej.kart();const i=inSez(s.k).indexOf(id);if(!s.soz&&!s.par)return '';return `<div class="skaz"><small>${s.soz?`Davetiyenin yeni sözü: <b>${s.soz[i]}</b>`:`Makinenin yeni parçası: <b>${s.par[i][1]}</b>`}</small>${sezTop(s,id)}</div>`}
function sezon(k){const s=SEZ.find(x=>x.k===k);if(!s||!s.ids.length)return pick();const st=SET.stars||{},L=inSez(k),kal=tierOf(L[0])==='kalfa',a=sezAcik(s),n=L.filter(isSolved).length;
 const cards=L.map((id,i)=>{const d=CASES[id],[stt,sk]=statusOf(id),sel=id===MC&&unlocked(id),a=bestN(id),u=st[id+':usta']||0;
  const lamps=`<i class="${a?'on':''}" title="Çözüldü"></i>${kal?`<i class="${u?'on':''}" title="Usta denemesi"></i>`:''}`;
  return `<button class="chap${sel?' on':''}${sk==='lock'?' lock':''}" data-k="case:${id}"><svg class="th" viewBox="0 0 80 80">${d.thumb||DEFTH}</svg><span class="ci"><small>Bölüm ${i+1} · ${d.region||''}</small><b>${d.title.split(' · ')[1]}</b><span class="lamps">${lamps}${a||u?`<em class="bp">${Math.max(a,u)} puan</em>`:''}${bestT(id)?`<em class="bt" title="En iyi süre">${CLK}${fmtT(bestT(id))}</em>`:''}</span></span><em class="st ${sk}">${stt}</em></button>`}).join('');
 const note=a?'':kal?`<div class="emptyb small">${SEZ[0].ad} sezonunun ilk 5 bölümü bitince açılır.<br><button class="btn" style="margin-top:10px" data-k="skipc">Bu türü biliyorum, şimdi aç</button></div>`:`<div class="emptyb small">İlk dosya, 2, 3 ve 4. sezonlardan 5 vaka çözünce açılır. Sonraki her dosya için bir vaka daha.</div>`;
 overlay(`<div class="sezp" style="--sc:${s.c}"><div class="sezh">${sezArt(s)}<span class="sci"><small>${sezNo(s)}. sezon · ${n}/${L.length}</small><b>${s.ad}</b></span></div><p class="shik">${s.hik}</p>${sezTop(s)}${s.dev&&EK.ej?EK.ej.kart():''}${sezBit(s)?`<button class="btn pri sbit" data-k="sezson:${k}">Sezonun sonu</button>`:''}${note}<div class="chaps">${cards}</div></div><div class="row" style="margin-top:12px"><button class="btn" data-k="play">Sezonlar</button><button class="btn" data-k="menu">Menü</button></div>`,1);
 $('box').scrollTop=0;const on=document.querySelector('#ov .chap.on');if(on&&on.scrollIntoView&&L.indexOf(MC)>1)on.scrollIntoView({block:'center'});emit('pick',tierOf(L[0]))}
// Kart çizimi: geçiş kartı ve sezon sonu aynı kâğıdı kullanır.
const kart=(s,ust,bas,alt,met)=>`<div class="gkart" style="--sc:${s.c}"><div class="gart">${sezArt(s)}</div><div class="gkag"><svg class="gamb" viewBox="-64 -64 128 128" aria-hidden="true"><g class="gdon">${s.amb('#8a5a24')}</g>${s.ik}</svg><small>${ust}</small><h2>${bas}</h2><i class="gciz"></i><small class="gk2">${alt}</small><p>${met}</p></div></div>`;
function sezSon(k){const s=SEZ.find(x=>x.k===k);if(!s||!sezBit(s))return pick();SFX.secret();const i=SEZ.indexOf(s),nx=SEZ[i+1];
 overlay(`${kart(s,`${i+1}. sezonun sonu`,s.ad,s.soz?s.soz.join(' '):s.par?'Makine tamamlandı':'Bir perde kapandı',s.son)}<div class="menu" style="margin-top:14px">${nx?`<button class="btn pri" data-k="${nx.yakin?'play':'sez:'+nx.k}">${nx.yakin?'Sezonlara dön':'Sıradaki sezon'}<small>${nx.ad}${nx.yakin?' yakında':''}</small></button>`:''}<button class="btn" data-k="sez:${k}">Bölümlere dön</button></div>`,1)}
// Geçiş kartı: bölüm başlarken kısa bir an görünür, dokununca geçilir. Süre sayacı bu sırada durur (#ov açık sayılır).
let GEC=null;
function gecis(id,son){const s=sezOf(id),i=bolNo(id)-1,g=document.createElement('button');g.id='gecis';g.dataset.k='close';g.setAttribute('aria-label','Kartı geç');
 g.innerHTML=kart(s,`${s.ad} · Bölüm ${i+1}`,CASES[id].title.split(' · ')[1],s.kart,`“${s.f[i]}”`)+'<span class="gbar"><i></i></span>';document.body.appendChild(g);$('box').innerHTML='';$('ov').hidden=false;SFX.page();
 GEC={g,son,t:setTimeout(()=>GEC&&GEC.g===g&&act('close'),4200)}}
function gecKapat(){if(!GEC)return;const {g,son,t}=GEC;GEC=null;clearTimeout(t);g.removeAttribute('id');g.className='gecson';delete g.dataset.k;setTimeout(()=>g.remove(),350);son()}
// İlk kez Tekli mod: yeni mi, deneyimli mi?
function firstRun(){overlay(`<div style="height:8vh"></div><h2>Oyuna yeni misin?</h2><p>Ek Ustası'nda haritada dolaşıp bulmacalar çözer, ipuçlarını birleştirip gizemi çıkarırsın. İlk sezon bunu adım adım öğretir.</p>
<div class="menu"><button class="btn pri" data-k="yeni:c">1. sezondan başla<small>Önerilen: kısa, kolay vakalarla ısın</small></button><button class="btn" data-k="yeni:k">Bu türü biliyorum, 2. sezondan başla<small>İlk sezona istediğin zaman dönebilirsin</small></button></div>`,1)}
// Bölüme dokununca: tanıtım ve başlat. Kalfa vakası çözüldüyse Usta denemesi de açılır.
let CODED='normal';
function sheet(id){MC=id;CODED='normal';const d=CASES[id],t=tierOf(id),st=SET.stars||{},[,sk]=statusOf(id),a=bestN(id),u=st[id+':usta']||0,canU=t==='kalfa'&&isSolved(id);
 const go=sk==='go';
 overlay(`<div class="sh"><svg class="th" viewBox="0 0 80 80">${d.thumb||DEFTH}</svg><div><small>${sezPos(id)} · ${d.region||''}</small><h2>${d.title.split(' · ')[1]}</h2></div></div>${(()=>{const pv=prevOf(id);return pv&&isSolved(pv)&&MR(id)?`<p class="recap"><small>Önceki bölümde</small>${MR(id)}</p>`:''})()}<p>${d.blurb||''}</p>${XA.sheetExtra?XA.sheetExtra(id):''}
${a||u?`<p class="sline">${a?`En iyi puanın: <b>${a}</b>`:''}${u?` · Usta: <b>${u}</b>`:''}</p>`:''}
<div class="menu">${go?`<button class="btn pri" data-k="close">Devam et<small>${DL(id,S.diff)} · kod ${S.code}</small></button>`:''}<button class="btn ${go?'':'pri'}" data-k="new">${go||a?'Baştan başla':'Başla'}${a?'':`<small>${sezOf(id).ad}</small>`}</button>
${canU?`<button class="btn amb" data-k="newu">Usta denemesi<small>Aynı vaka, daha zor bulmacalar · puan ×1,5</small></button>`:''}
<details class="code"><summary>Arkadaşından vaka kodu mu aldın?</summary><div class="row" style="flex-wrap:nowrap;margin-top:8px"><input id="codeIn" maxlength="10" placeholder="Vaka kodu" autocomplete="off" autocapitalize="characters" aria-label="Vaka kodu"><button class="btn" data-k="code">Kodla oyna</button></div><p class="muted">Aynı kodla herkes aynı bulmacaları çözer.</p></details>
<button class="btn" data-k="sez:${sezOf(id).k}">Bölümlere dön</button></div>`,1);emit('sheet',id)}
// ---------- oyuncu profili ----------
// Takma ad + simge, istatistikler ve kayıt yedeği (kod ile dışa/içe aktarma). Hepsi SET.prof içinde.
const escH=t=>String(t??'').replace(/[&<>"'`]/g,c=>'&#'+c.charCodeAt(0)+';');
const AVS=[['fener','#ffcf6b','<path d="M0 -26 v6 M-8 -20 h16 l3 6 h-22z M-10 -14 h20 l-3 30 h-14z M-12 16 h24 l-2 6 h-20z" stroke="#2a1d0e" stroke-width="2.4" stroke-linejoin="round"/><rect x="-6" y="-9" width="12" height="20" fill="#fff6d6"/>'],
 ['baykus','#c9a46a','<path d="M-16 -20 l8 8 h16 l8 -8 v26 q0 20 -16 22 q-16 -2 -16 -22z"/><circle cx="-7" cy="-4" r="6" fill="#fff6d6"/><circle cx="7" cy="-4" r="6" fill="#fff6d6"/><circle cx="-7" cy="-4" r="2.6"/><circle cx="7" cy="-4" r="2.6"/><path d="M-3 4 l3 5 l3 -5z" fill="#ffb547"/>'],
 ['kedi','#9fb0c8','<path d="M-18 24 q-2 -22 4 -32 l-2 -16 l10 10 q6 -2 12 0 l10 -10 l-2 16 q6 10 4 32z"/><circle cx="-6" cy="-2" r="2.6" fill="#ffe08a"/><circle cx="6" cy="-2" r="2.6" fill="#ffe08a"/>'],
 ['tilki','#ff9a5a','<path d="M-22 -22 l12 8 h20 l12 -8 l-6 22 l-16 20 l-16 -20z"/><path d="M-10 4 l10 16 l10 -16 l-10 4z" fill="#fff6d6"/><circle cx="-8" cy="-4" r="2.4" fill="#1a1208"/><circle cx="8" cy="-4" r="2.4" fill="#1a1208"/>'],
 ['ay','#cfe0f0','<path d="M6 -24 a24 24 0 1 0 14 38 a20 20 0 1 1 -14 -38z"/>'],
 ['yildiz','#ffe08a','<path d="M0 -25 l7 16 l17 2 l-13 11 l4 17 l-15 -9 l-15 9 l4 -17 l-13 -11 l17 -2z"/>'],
 ['anahtar','#d8b06a','<circle cx="-10" cy="-10" r="11" fill="none" stroke="currentColor" stroke-width="6"/><path d="M-2 -2 l20 20 m-6 -6 l5 -5 m1 11 l5 -5" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>'],
 ['pusula','#7fd8e6','<circle r="22" fill="none" stroke="currentColor" stroke-width="4"/><path d="M0 -16 l6 16 l-6 16 l-6 -16z"/><path d="M0 -16 l6 16 h-12z" fill="#ff6a5a"/>']];
const avSvg=(i,sz=56)=>{const a=AVS[i]||AVS[0];return `<svg class="av" viewBox="-32 -32 64 64" width="${sz}" height="${sz}" aria-hidden="true"><circle r="31" fill="#0a1226" stroke="${a[1]}" stroke-width="2"/><g fill="${a[1]}" color="${a[1]}">${a[2]}</g></svg>`};
const prof=()=>{if(!SET.prof)SET.prof={};const p=SET.prof;if(!p.id){const A='ABCDEFGHJKLMNPRSTUVYZ23456789';p.id=Array.from({length:6},()=>A[Math.floor(Math.random()*A.length)]).join('');p.t0=Date.now();p.av=p.av||0}return p};
const BADL=['orospu','yarak','pezevenk','gerizekal','kahpe','fuck','bitch','shit','amcık','siktir'],BADS=['amk','aq','sik','göt','piç','mal','oç','ibne','salak','aptal','gay','ass'];
function nameErr(n){if(n.length<3)return 'Takma ad en az 3 harf olmalı.';if(n.length>16)return 'Takma ad en çok 16 karakter olabilir.';if(!/^[\p{L}\p{N} _.-]+$/u.test(n))return 'Yalnız harf, rakam, boşluk, nokta, tire ve alt çizgi kullan.';
 const l=n.toLocaleLowerCase('tr'),tk=l.split(/[ _.-]+/),j=tk.join('');if(BADL.some(w=>j.includes(w))||tk.some(t=>BADS.includes(t)))return 'Bu takma adı kullanamazsın, başka bir ad seç.';return ''}
let PE=null;
function profEdit(first){const p=prof();if(!PE)PE={n:p.name||'',av:p.av||0,first};
 overlay(`<div style="height:4vh"></div><h2>${PE.first?'Hoş geldin, Fenerci':'Profili düzenle'}</h2><p class="muted">${PE.first?'Bir takma ad ve simge seç. Puan tablosunda ve ileride çevrimiçi sıralamada bu adla görüneceksin.':'Takma adını ve simgeni değiştirebilirsin.'}</p>
<div class="pf">${avSvg(PE.av,72)}<div style="flex:1"><label class="muted" for="pnIn">Takma ad</label><input id="pnIn" maxlength="16" value="${escH(PE.n)}" placeholder="ör. GeceKuşu" autocomplete="off" aria-label="Takma ad"><p class="perr" id="pErr"></p></div></div>
<h3>Simge</h3><div class="avg">${AVS.map((a,i)=>`<button class="avb${i===PE.av?' on':''}" data-k="pav:${i}" aria-label="${a[0]}">${avSvg(i,48)}</button>`).join('')}</div>
<div class="menu"><button class="btn pri" data-k="psave">Kaydet</button>${PE.first?'<button class="btn ghost" data-k="pskip">Şimdi değil</button>':'<button class="btn" data-k="prof">Vazgeç</button>'}</div>`,1)}
function profSave(){const n=($('pnIn').value||'').trim().replace(/\s+/g,' '),e=nameErr(n);if(e){SFX.bad();$('pErr').textContent=e;return}
 const p=prof(),first=PE.first;p.name=n;p.av=PE.av;PE=null;save();SFX.good();toast('Profil kaydedildi.');return first?act('play'):profile()}
function profile(){const p=prof(),L=lvl(),st=SET.stars||{},tp=Object.values(st).reduce((a,b)=>a+b,0),best=Math.max(0,...Object.values(st)),nb=Object.keys(SET.badges||{}).length,ns=ORDER.filter(id=>SET.solved&&SET.solved[id]).length;
 overlay(`<div style="height:3vh"></div><div class="pf">${avSvg(p.av,84)}<div><h2 style="margin:0">${p.name?escH(p.name):'İsimsiz Fenerci'}</h2><p class="muted" style="margin:2px 0">${L.name} · oyuncu no ${p.id}</p>${L.nx?`<span class="lb2"><i style="width:${Math.round(L.p*100)}%"></i></span><small class="muted">${L.nx[1]} rütbesine ${L.nx[0]-L.tot} puan</small>`:''}</div></div>
<div class="sumb"><div><b>${tp}</b><small>toplam puan</small></div><div><b>${ns}/${ORDER.length}</b><small>çözülen vaka</small></div><div><b>${nb}</b><small>rozet</small></div></div>
<div class="sumb"><div><b>${p.games||0}</b><small>bitirilen oyun</small></div><div><b>${best}</b><small>en iyi oyun</small></div><div><b>${p.t0?new Date(p.t0).toLocaleDateString('tr-TR',{month:'short',year:'numeric'}):'—'}</b><small>başlangıç</small></div></div>
<div class="menu"><button class="btn" data-k="pedit">Takma ad ve simge<small>${p.name?'Değiştir':'Henüz seçmedin'}</small></button>
<button class="btn" data-k="pexp">Kaydı yedekle<small>İlerlemeni bir koda çevir, başka cihaza taşı</small></button>
<button class="btn" data-k="pimp">Kaydı geri yükle<small>Yedek kodunu yapıştır</small></button>
<button class="btn pri" data-k="menu">Geri</button></div>`,1)}
// Kayıt yedeği: JSON → (sıkıştır) → base64 kodu. Başına sürüm eki konur.
const b64e=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s)};
const b64d=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
async function pipeZ(u,Z){const cs=new Z('deflate-raw'),w=cs.writable.getWriter();w.write(u);w.close();return new Uint8Array(await new Response(cs.readable).arrayBuffer())}
async function packSave(){const u=new TextEncoder().encode(JSON.stringify({v:2,S,LB,SET}));if(window.CompressionStream){try{return 'EKU2Z.'+b64e(await pipeZ(u,CompressionStream))}catch(e){}}return 'EKU2.'+b64e(u)}
async function unpackSave(t){t=String(t||'').replace(/\s+/g,'');const m=t.match(/^EKU2(Z?)\.([A-Za-z0-9+/=]+)$/);if(!m)throw 0;let u=b64d(m[2]);if(m[1]){if(!window.DecompressionStream)throw 0;u=await pipeZ(u,DecompressionStream)}return JSON.parse(new TextDecoder().decode(u))}
// Dışarıdan gelen kayıt: yazı alanlarında işaretleme karakteri olmamalı; yapı da kabaca doğru olmalı.
function cleanSave(d){const bad=v=>typeof v==='string'?/[<>"'`&\\]/.test(v):v&&typeof v==='object'?Object.keys(v).some(k=>bad(k)||bad(v[k])):false;
 if(!d||typeof d!=='object'||!d.SET||typeof d.SET!=='object'||bad(d))throw 0;if(d.LB&&!Array.isArray(d.LB))throw 0;if(d.SET.prof&&d.SET.prof.name&&nameErr(d.SET.prof.name))d.SET.prof.name='';return {S:d.S||null,LB:d.LB||[],SET:d.SET}}
let EXP='';
async function profExp(){overlay(`<h2>Kaydı yedekle</h2><p class="muted">Kod hazırlanıyor…</p>`,1);EXP=await packSave();
 overlay(`<div style="height:3vh"></div><h2>Kaydı yedekle</h2><p>Bu kod bütün ilerlemeni taşır: çözülen vakalar, puanlar, rozetler, profilin ve yarım kalan vakan. Kopyalayıp güvenli bir yere (ör. kendine bir not) kaydet. Başka cihazda <b>Profil › Kaydı geri yükle</b> ile aç.</p>
<textarea id="expT" class="sv" readonly rows="5">${EXP}</textarea><p class="muted">${EXP.length} karakter</p><div class="menu"><button class="btn pri" data-k="pcopy">Kodu kopyala</button><button class="btn" data-k="prof">Geri</button></div>`,1)}
function profCopy(){const t=$('expT');const ok=()=>{SFX.good();toast('Kod kopyalandı.')};const sel=()=>{t.focus();t.select();try{document.execCommand('copy')?ok():toast('Kodu seçtim: uzun basıp kopyala.')}catch(e){toast('Kodu seçtim: uzun basıp kopyala.')}};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(EXP).then(ok,sel);else sel()}
let IMP=null;
function profImp(){IMP=null;overlay(`<div style="height:3vh"></div><h2>Kaydı geri yükle</h2><p>Daha önce aldığın yedek kodunu buraya yapıştır.</p><textarea id="impT" class="sv" rows="5" placeholder="EKU2Z.…" aria-label="Yedek kodu"></textarea><p class="perr" id="pErr"></p><div class="menu"><button class="btn pri" data-k="pchk">Kodu kontrol et</button><button class="btn" data-k="prof">Geri</button></div>`,1)}
async function profChk(){let d;try{d=cleanSave(await unpackSave($('impT').value))}catch(e){SFX.bad();$('pErr').textContent='Bu kod okunamadı. Kodun tamamını kopyaladığından emin ol.';return}IMP=d;
 const ns=Object.keys(d.SET.solved||{}).length,tp=Object.values(d.SET.stars||{}).reduce((a,b)=>a+(+b||0),0),nm=d.SET.prof&&d.SET.prof.name;
 overlay(`<div style="height:3vh"></div><h2>Kaydı geri yükle</h2><div class="sumb"><div><b>${escH(nm||'—')}</b><small>takma ad</small></div><div><b>${ns}</b><small>çözülen vaka</small></div><div><b>${tp}</b><small>toplam puan</small></div></div>
<p><b>Dikkat:</b> Bu cihazdaki ilerlemenin yerine bu kayıt geçecek. Bu cihazdakini saklamak istiyorsan önce onu yedekle.</p><div class="menu"><button class="btn pri" data-k="pdo">Evet, bu kaydı yükle</button><button class="btn" data-k="prof">Vazgeç</button></div>`,1)}
function profDo(){if(!IMP)return;try{localStorage.setItem(KEY,JSON.stringify(IMP))}catch(e){return toast('Kayıt yazılamadı.')}IMP=null;NOSAVE=1;clearTimeout(asT);toast('Kayıt yüklendi.');setTimeout(()=>location.reload(),400)}
// Nasıl oynanır: oyunun döngüsünü anlatan resimli rehber. İlk vakada kendiliğinden açılır.
const GS='font-family="Inter,sans-serif"',GBG='<rect width="300" height="170" rx="10" fill="#0e1a34"/>';
const GUIDE=[
 {h:'Sen Fenercisin',t:'Her vaka bir gizem. Haritadaki yerlere dokunup dolaş; her yerde bir bulmaca, bir tanık ya da saklı bir ipucu var.',
  a:`${GBG}<path d="M20 150 Q90 120 150 132 T280 120" stroke="#2a4a6a" stroke-width="10" fill="none" stroke-linecap="round"/>${[[60,128,'Meydan'],[150,92,'Kuyu'],[236,118,'Ahır']].map(([x,y,n],i)=>`<g transform="translate(${x},${y})"><circle r="11" fill="${i===1?'#ffcf6b':'#5a6a7a'}" stroke="#fff3cf" stroke-width="2"/><text y="-17" text-anchor="middle" ${GS} font-size="12" font-weight="700" fill="#e8f2ff">${n}</text></g>`).join('')}<path d="M150 70 l-6 -12 h12z" fill="#ffcf6b"/><circle cx="150" cy="92" r="24" fill="none" stroke="#ffcf6b" stroke-width="1.5" stroke-dasharray="3 4"/>`},
 {h:'Fenerinle ara',t:'Parmağını ekranda sürükle (bilgisayarda fareyi gezdir). Işık saklı şeyleri ancak tam üstüne gelince gösterir: gizli noktalar, kanıt kartları, yağ kandilleri, renkli camlar. Fenerin yağı zamanla azalır.',
  a:`<rect width="300" height="170" rx="10" fill="#03060f"/><circle cx="170" cy="86" r="62" fill="#ffcf6b" opacity=".16"/><circle cx="170" cy="86" r="40" fill="#ffcf6b" opacity=".14"/><g transform="translate(178,84)"><path d="M-12 -14 h24 v22 h-24z" fill="#c9a46a"/><text y="4" text-anchor="middle" font-size="13" fill="#2a1d0e">✦</text></g><text x="60" y="60" ${GS} font-size="20" fill="#1a2236">?</text><path d="M210 140 q10 -16 24 -10" stroke="#e8f2ff" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="236" cy="130" r="9" fill="#e8f2ff" opacity=".85"/><rect x="18" y="14" width="80" height="10" rx="5" fill="#1a2236"/><rect x="18" y="14" width="52" height="10" rx="5" fill="#ffb547"/><text x="104" y="23" ${GS} font-size="10" fill="#cfdced">yağ</text>`},
 {h:'Bulmacaları çöz',t:'Her yerin kendi bulmacası var: harf, sıra, şekil, ses, mantık… Çözünce mektup parçası ya da kanıt kartı kazanırsın. Takılırsan ipucu al: bir ateş böceğine mal olur.',
  a:`${GBG}${'MEKTUP'.split('').map((c,i)=>`<g transform="translate(${42+i*38},58)"><rect width="32" height="40" rx="6" fill="${i<4?'#f8f4ec':'#2a3a5a'}" stroke="#5a6a7a"/><text x="16" y="28" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="20" fill="#1e2a3a">${i<4?c:''}</text></g>`).join('')}<g transform="translate(250,132)"><circle r="6" fill="#ffe08a"/><circle r="12" fill="#ffe08a" opacity=".25"/></g><text x="150" y="140" text-anchor="middle" ${GS} font-size="12" fill="#ffe08a">+100 puan</text>`},
 {h:'Defter: mektubu birleştir',t:'Bulduğun mektup parçaları Defter\'e gider. Hepsi toplanınca doğru sıraya diz, ters olanları çevir. Bazı mektuplarda görünmez mürekkep var: fenerle ya da doğru camla üstünü ov.',
  a:`${GBG}<rect x="70" y="18" width="160" height="134" rx="6" fill="#f3ead2"/>${[0,1,2].map(i=>`<g transform="translate(84,${32+i*38}) rotate(${[-3,4,-2][i]} 66 14)"><rect width="132" height="28" fill="#fffaf0" stroke="#c9b48a"/><path d="M10 10 h90 M10 18 h70" stroke="#6a5a4a" stroke-width="2"/></g>`).join('')}<text x="250" y="86" ${GS} font-size="22" fill="#ffcf6b">⟲</text>`},
 {h:'Pano: kanıtla çıkar',t:'Pano\'da bir soru seç, cevabını işaretle, sonra onu kanıtlayan kartları seç. Bazı kartlar yanıltıcı! Yanlış çıkarım puan kaybettirir. Bütün soruları çözünce son yer açılır ve suçluyla yüzleşirsin.',
  a:`<rect width="300" height="170" rx="10" fill="#6a4a2a"/><rect x="10" y="10" width="280" height="150" rx="6" fill="#a87a4a"/><path d="M155 24 L105 96" stroke="#e04a3a" stroke-width="2"/>${[[30,30,-4,'Ayak izi'],[120,24,3,'Un lekesi'],[210,34,-2,'Mektup'],[70,96,2,'Tanık'],[170,98,-3,'Saat']].map(([x,y,r,n],i)=>`<g transform="translate(${x},${y}) rotate(${r})"><rect width="70" height="44" fill="#f8f4ec"/><text x="35" y="28" text-anchor="middle" ${GS} font-size="11" fill="#1e2a3a">${n}</text><circle cx="35" cy="0" r="4" fill="${i===1||i===3?'#e04a3a':'#5a6a7a'}"/></g>`).join('')}`},
 {h:'Puan ve ödüller',t:'Bulmaca +100, mektup +50, gizli nokta +150. Hatalar ve ipuçları puan düşürür. <b>Süre puanı:</b> bölümü hızlı bitirirsen ek puan alırsın; ne kadar hızlıysan o kadar çok. Zorluk çarpanı: Kolay ×0,7, Normal ×1, Usta ×1,5. Her zorlukta bir fener yanar, rozetler toplanır.',
  a:`${GBG}${[0,1,2].map(i=>`<circle cx="${110+i*40}" cy="62" r="13" fill="${i<2?'#ffcf6b':'#1a2236'}" stroke="${i<2?'#fff3cf':'#3a4a5a'}" stroke-width="2"/>`).join('')}<text x="150" y="118" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="28" fill="#ffe08a">1760</text><text x="150" y="140" text-anchor="middle" ${GS} font-size="11" fill="#9fb0c8">puan</text>`}];
function guide(i,from){const o=GUIDE[i],n=GUIDE.length,last=i+1>=n;SFX.page();GFROM=from||GFROM;
 overlay(`<div class="op"><p class="muted" style="margin:0 0 6px">Nasıl oynanır · ${i+1}/${n}</p><svg viewBox="0 0 300 170" aria-hidden="true">${o.a}</svg><h3 style="margin:12px 0 4px">${o.h}</h3><p>${o.t}</p><div class="dots">${GUIDE.map((_,j)=>`<i class="${j===i?'on':''}"></i>`).join('')}</div><div class="row">${i?`<button class="btn" data-k="gd:${i-1}">Geri</button>`:''}${last?'':'<button class="btn" data-k="gdone">Atla</button>'}<button class="btn pri" data-k="${last?'gdone':'gd:'+(i+1)}">${last?(GFROM==='start'?'Vakaya başla':'Anladım'):'İleri'}</button></div></div>`,GFROM!=='start')}
let GFROM='menu';
function guideDone(){SET.tut=1;save();if(GFROM==='start'){GFROM='menu';return closeOv()}if(GFROM==='pause'){GFROM='menu';return pause()}menu()}
function sets(){const fz=SET.fz||0,seg=(k,v,opts)=>`<div class="seg">${opts.map(([x,n])=>`<button class="tab${v===x?' on':''}" data-k="${k}:${x}">${n}</button>`).join('')}</div>`;
 overlay(`<div style="height:4vh"></div><h2>Ayarlar</h2><p class="muted" style="margin:0 0 6px">Görünüm</p>${seg('thm',SET.thm||'dark',[['dark','Gece (koyu)'],['light','Gündüz (açık)']])}<div class="menu" style="margin-top:10px"><button class="btn" data-k="snd">Ses: ${SET.snd?'açık':'kapalı'}</button><button class="btn" data-k="mus">Müzik: ${EK.muzik.label()}</button><button class="btn" data-k="amb">Ortam sesi: ${SET.amb?'açık':'kapalı'}</button><button class="btn" data-k="stest">Sesi dene<small>Duymuyorsan telefonun ses düzeyini aç</small></button><button class="btn" data-k="q">Görüntü: ${SET.q?'yüksek':'düşük'}<small>Eski telefonlarda düşük seç</small></button></div>${XA.setsExtra?XA.setsExtra():''}
<h3>Erişilebilirlik</h3><p class="muted" style="margin:0 0 6px">Yazı boyutu</p>${seg('afz',fz,[[0,'Normal'],[1,'Büyük'],[2,'En büyük']])}
<div class="menu" style="margin-top:10px"><button class="btn" data-k="cb">Renk körü desteği: ${SET.cb?'açık':'kapalı'}<small>Renklerin yanına şekil ve numara koyar; boya karışımında yakınlık göstergesi açar</small></button>
<button class="btn" data-k="rm">Hareketi azalt: ${SET.rm?'açık':'kapalı'}<small>Titreyen, süzülen süs animasyonlarını durdurur</small></button><button class="btn" data-k="jump">Ani tuzak görüntüleri: ${SET.jump===0?'kapalı':'açık'}<small>Usta patikalarında tuzağa basınca ekranı kaplayan yaratık. Kapalıyken yalnız kırmızı bir parlama olur.</small></button></div>
<p class="muted">Ses gerektiren bulmacaların hepsinde görsel bir karşılık var (ışık, gösterge, halka); sesi kapalı da oynayabilirsin. İlerlemen her hamlede bu cihaza kendiliğinden kaydedilir.</p>
<div class="menu"><button class="btn pri" data-k="${BACK}">Geri</button></div>`,1)}
function startCase(code,dk){NEWD=dk||'normal';if(MC&&MC!==C.id){if(!unlocked(MC))return;C=CASES[MC]}stopVoice();S=fresh(code);S.started=1;S.t0=Date.now();setSub();$('ov').hidden=true;go(C.start);gecis(C.id,()=>{emit('start',C.id);if(!SET.tut&&C.start!=='yol'&&tierOf(C.id)!=='cirak'&&!Object.keys(SET.solved||{}).length)guide(0,'start')})}
// Bölüm girişi: her vakanın kendi resimli kısa hikâyesi.
function opening(i){const L=C.opening,o=L[i],n=L.length,last=i+1>=n;SFX.page();const pv=prevOf(C.id),rc=i===0&&pv&&isSolved(pv)&&MR(C.id);
 overlay(`<div class="op">${rc?`<p class="recap"><small>Önceki bölümde</small>${rc}</p>`:''}<svg viewBox="0 0 300 170" aria-hidden="true">${o.art}</svg><p>${o.t}</p><div class="dots">${L.map((_,j)=>`<i class="${j===i?'on':''}"></i>`).join('')}</div><div class="row">${last?'':'<button class="btn" data-k="close">Atla</button>'}<button class="btn pri" data-k="${last?'close':'op:'+(i+1)}">${last?'Başla':'İleri'}</button></div></div>`)}

// ---------- tıklamalar ----------
function act(k){unlock();const i=k.indexOf(':'),a=i<0?k:k.slice(0,i),b=i<0?'':k.slice(i+1);
 switch(a){
  case 'go':return go(b);
  case 'hint':return hint(b);case 'sec':return secret(b);
  case 'book':return book();case 'pause':return pause();case 'pbook':return book();case 'pboard':return board();case 'psnd':SET.snd^=1;save();if(SET.snd)unlock();else HA&&HA.pause();ambFor(true);return pause();case 'pmus':EK.muzik.cycle();return pause();case 'pguide':return guide(0,'pause');case 'close':return closeOv();case 'menu':return menu();
  case 'lflip':S.ltr.flip[+b]^=1;SFX.page();return lcheck();
  case 'lup':{const o=S.ltr.ord,p=+b;[o[p-1],o[p]]=[o[p],o[p-1]];SFX.page();return lcheck()}
  case 'card':S.sel=S.sel===b?null:b;SFX.click();return render();
  case 'end':if(C.choices&&!S.cho&&!S.final)return choose();return ending();
  case 'cho':return chosen(b);case 'muze':return muze();case 'muzt':return muze(b);case 'muz':return muzOne(b);case 'muzx':SFX.bad();return toast('Bu vitrin, dosyayı çözünce aydınlanır.');
  case 'board':return board();
  case 'bq':S.bd.q=b;SFX.click();return board();
  case 'bans':{const [q,v]=b.split(':');S.bd.ans[q]=v;SFX.click();return board()}
  case 'bev':{const q=S.bd.q;if(!q)return;const e=S.bd.ev[q]=S.bd.ev[q]||[],j=e.indexOf(b),need=C.questions.find(x=>x.id===q).need;if(j>=0)e.splice(j,1);else{if(e.length>=need)e.shift();e.push(b)}SFX.page();return board()}
  case 'bsub':return bsub(b);
  case 'case':{if(!unlocked(b)){SFX.bad();return toast(lockMsg(b))}SFX.page();return sheet(b)}
  case 'sez':SFX.page();return sezon(b);case 'sezson':return sezSon(b);case 'sezyak':SFX.click();return toast('Ejderha Çağı hazırlanıyor.');
  case 'skipc':SET.skipC=1;save();SFX.good();toast('Sezonlar açıldı.');return pick('s2');
  case 'yeni':SET.askedC=1;{const k=b==='k'?'s2':'s1';if(b==='k')SET.skipC=1;MC=inSez(k)[0];save();SFX.page();return sezon(k)}
  case 'newu':if(!isSolved(MC)||tierOf(MC)!=='kalfa')return;return startCase(newCode(),'usta');
  case 'cmap':return caseMap();case 'badges':return badges();
  case 'diff':CODED=b;return;
  case 'scores':SFX.page();return scores(b);case 'multi':SFX.page();return multi();
  case 'prof':SFX.page();PE=null;return profile();case 'pedit':PE=null;return profEdit(0);
  case 'pav':if(PE){PE.n=$('pnIn').value;PE.av=+b}SFX.click();return profEdit();
  case 'psave':return profSave();case 'pskip':prof().skip=1;PE=null;save();return act('play');
  case 'pexp':return profExp();case 'pcopy':return profCopy();case 'pimp':return profImp();case 'pchk':return profChk();case 'pdo':return profDo();
  case 'guide':return guide(0,'menu');case 'gd':return guide(+b);case 'gdone':return guideDone();
  case 'op':return opening(+b);
  case 'next':if(!unlocked(b))return pick();SFX.page();MC=b;return sheet(b);
  case 'play':SFX.page();{const p=prof();if(!p.name&&!p.skip){PE=null;return profEdit(1)}}if(inTier('cirak').length&&!SET.askedC&&!SET.skipC&&!ORDER.some(isSolved))return firstRun();return pick();case 'sets':SFX.page();return sets();
  case 'new':return startCase(newCode());
  case 'daily':return startCase(dailyCode());
  case 'code':{const v=($('codeIn').value||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,10);if(v.length<3)return toast('Vaka kodu en az 3 karakter olmalı.');return startCase(v,CODED)}
  case 'snd':SET.snd^=1;save();if(SET.snd)unlock();else HA&&HA.pause();ambFor(true);return sets();
  case 'stest':unlock();SFX.good();setTimeout(()=>{SFX.note(0);SFX.note(2)},600);return toast(SET.snd?'Ses çalınıyor… Duymuyorsan telefonun ses düzeyini aç.':'Ses kapalı: önce sesi aç.');
  case 'mus':EK.muzik.cycle();return sets();
  case 'amb':SET.amb^=1;save();ambFor(true);return sets();
  case 'lens':{const [l,ret]=b.split(':');SFX.click();setLens(l);return ret==='book'?book():render()}
  case 'refill':return refill();
  case 'q':SET.q^=1;applyQ();save();return sets();
  case 'afz':SET.fz=+b;applyQ();save();SFX.click();return sets();
  case 'cb':SET.cb^=1;applyQ();save();SFX.click();if(S&&S.started){lensBar();renderUI()}return sets();
  case 'thm':SET.thm=b==='light'?'light':'dark';applyQ();save();SFX.click();return sets();case 'rm':SET.rm^=1;applyQ();save();SFX.click();return sets();case 'jump':SET.jump=SET.jump===0?1:0;save();SFX.click();return sets();
  default:{const f=C.actions[a]||XA[a];if(f)return f(b)}
 }}
document.addEventListener('click',e=>{const t=e.target.closest('[data-k]');if(t&&!t.disabled){const k=t.dataset.k;act(k);autoSave();emit('act',k)}});
// Otomatik kayıt: oyuncu hiçbir şey yapmadan ilerleme saklanır.
let asT=0;function autoSave(){clearTimeout(asT);asT=setTimeout(save,250)}
addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});setInterval(()=>{if(S&&S.started&&!S.final)save()},15000);
$('bBook').onclick=()=>{unlock();book();emit('act','book')};$('bBoard').onclick=()=>{unlock();board();emit('act','board')};$('bMenu').onclick=()=>{unlock();(S&&S.started&&!S.final)?pause():menu()};
addEventListener('keydown',e=>{if(!$('ov').hidden){if(e.key==='Escape')closeOv();if(e.key==='Enter'&&e.target.id==='codeIn')act('code');if(e.key==='Enter'&&e.target.id==='pnIn')act('psave');return}C.onKey&&C.onKey(e);autoSave()});

function boot(d){const nj=$('nojs');if(nj)nj.remove();d=d&&d.S?d:load();if(d.SET)SET=Object.assign(SET,d.SET);if(d.LB)LB=d.LB;if(!SET.solved)SET.solved={};if(SET.rm==null)SET.rm=matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches?1:0;if(LB.length&&!Object.keys(SET.solved).length)SET.solved.vaka1=1;applyQ();
 C=CASES[(d.S&&d.S.case)||ORDER[0]]||CASES[ORDER[0]];MC=C.id;
 if(d.S&&d.S.code&&d.S.st){try{P=gen(d.S.code,d.S.diff||'normal');S=d.S;if(!S.cards)S.cards={};if(!S.bd)S.bd={q:null,ans:{},ev:{},seen:0};if(S.oil==null){S.oil=100;S.lens='normal';S.lenses={};S.got={}}if(!S.tools)S.tools={};if(!S.case)S.case=C.id;C.fixState&&C.fixState(S,P)}catch(e){S=null}}
 if(!S)S=fresh(dailyCode());
 setSub();render();menu();hot&&hot.snapshot&&hot.snapshot(()=>({S,LB,SET}))}
// ---------- vakalar için ortak araçlar ----------
const kit={up:s=>s.toLocaleUpperCase('tr'),rng:(a,b)=>Array.from({length:b-a},(_,i)=>a+i),
 tile:(x,y,w,h,ch,o={})=>`<g${o.k?` data-k="${o.k}" style="cursor:pointer"`:''}${o.op!=null?` opacity="${o.op}"`:''}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx??8}" fill="${o.bg||'#f8f4ec'}" stroke="${o.st||'#5a6a7a'}" stroke-width="${o.sw||1.4}"/><text x="${x+w/2}" y="${y+h/2+(o.fs||22)*.36}" text-anchor="middle" font-family="${o.ff||'Cinzel,serif'}" font-weight="700" font-size="${o.fs||22}" fill="${o.c||'#1e2a3a'}">${ch}</text></g>`,
 oil:(x,y)=>`<g transform="translate(${x},${y})"><path d="M-12 8 Q-14 -6 0 -8 Q14 -6 12 8Z" fill="#5a4020" stroke="#ffcf6b" stroke-width="1"/><path d="M10 -2 L22 -8" stroke="#ffcf6b" stroke-width="3" stroke-linecap="round"/><circle cx="23" cy="-9" r="3" fill="#ffcf6b" filter="url(#gl)"/></g>`,
 entry:(cls,ms=1300)=>setTimeout(()=>{const st=$('stage');if(!st)return;const c=document.createElement('div');c.className=cls;c.innerHTML='<i></i><i></i>';st.appendChild(c);setTimeout(()=>c.remove(),ms)},0),
 said:null,
 talk(i,T){const tp=T.TALK[i].filter(t=>!t.need||S.cards[t.need]),ls=kit.said;
  overlay(`<h2>${T.TPF[i]}</h2>${ls&&ls[0]===i?`<p class="talkq">"${ls[1]}"</p>`:'<p class="muted">Ne sormak istersin?</p>'}
<div class="menu">${tp.map(t=>{const k=i+':'+t.id,done=S.st.asked[k];return `<button class="btn ${done?'':'amb'}" data-k="ask:${k}">${t.q}${done?'<small>Soruldu</small>':t.need?'<small>Yeni: elindeki kanıtla açıldı</small>':''}</button>`}).join('')}</div>
<div class="row" style="margin-top:12px">${T.TPF.map((n,j)=>j===i?'':`<button class="btn" data-k="talk:${j}">${T.TP[j]}</button>`).join('')}<button class="btn pri" data-k="close">Kapat</button></div>`)},
 ask(b,T){const [i,id]=b.split(':');const t=T.TALK[+i].find(x=>x.id===id);S.st.asked[b]=1;kit.said=[+i,typeof t.a==='function'?t.a(P):t.a];SFX.page();kit.talk(+i,T);if(t.card)card(t.card)},
 talkRow:T=>T.TP.map((p,i)=>`<button class="btn amb" data-k="talk:${i}">${p}</button>`).join('')};
return{kit,Art,SFX,sleep,toast,pts,gain,hud,card,board,gainLens,setLens,ambFor,gainTool,lamp,render,renderUI,panel,go,overlay,hintBtn,
 get S(){return S},get cb(){return !!SET.cb},get L(){return [lx,ly]},get P(){return P},get busy(){return busy},set busy(v){busy=v},
 add(def){autoRanks(def);CASES[def.id]=def;ORDER.push(def.id)},
 on(n,f){(HOOK[n]=HOOK[n]||[]).push(f)},emit,XA,save:()=>save(),act:k=>act(k),closeOv:()=>closeOv(),book:()=>book(),get C(){return C},paused:()=>paused(),isSolved:id=>isSolved(id),tierOf:id=>tierOf(id),inTier:t=>inTier(t),
 get CASES(){return CASES},get SET(){return SET},get AC(){return AC},RNG,DIFF, setGenel(L){GENEL=Array.isArray(L)?L:[]}, // çevrimiçi genel sıralama buraya gelecek // denge testi ve araçlar için
// Başlıkta sezon içindeki bölüm numarası görünsün
 start(){SEZ.forEach(s=>inSez(s.k).forEach((id,i)=>{const d=CASES[id];d.title=`${i+1}. Bölüm · ${d.title.split(' · ')[1]}`}));if(hot&&hot.ready)hot.ready(boot);else boot(null)}};
})();
