// Vaka 2: Kuyudaki Ses. Sazlık ve eski kuyular bölgesi. Motor motor.js içinde.
(()=>{
const E=EK,A=E.Art,{G,RIM}=A,SFX=E.SFX;
const S=()=>E.S,P=()=>E.P;
const GR='#7fe0b8',GRD='#2f7a6a';
const CHECK='M-7 0 L-2 6 L8 -6';
const cap=s=>s[0].toLocaleUpperCase('tr')+s.slice(1);

// ---------- kuyular ----------
const WELLS=['sogut','tas','konak','cesme'];
const WN={hatice:'Hatice',sogut:'Söğüt',tas:'Taş',konak:'Konak',cesme:'Çeşme'};
const WU={sogut:'SÖĞÜT',tas:'TAŞ',konak:'KONAK',cesme:'ÇEŞME'};
const WMAP={sogut:[540,420],tas:[64,372],konak:[262,566],cesme:[330,694]};

// ---------- şifre ----------
const AB='ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ';
const shiftTxt=(t,k)=>[...t].map(c=>{const i=AB.indexOf(c);return i<0?c:AB[(i+k+290)%29]}).join('');
const plainMsg=o=>['BEN CEMİL.',`${WU[o.well]} KUYUSUNUN`,'ALTINDAYIM.','SU YÜKSELİYOR.'];

// ---------- çizelge (mantık ızgarası) ----------
const PPL=['Muhtar','Hatice','Bekçi','Rıza','Ebe Nine'];
const PLC=['Eski kuyu','Han','Değirmen','Çeşme','Sazlık'];
const LDE=['eski kuyuda','handa','değirmende','çeşmede','sazlıkta'];
const LDI=['eski kuyudaydı','handaydı','değirmendeydi','çeşmedeydi','sazlıktaydı'];
const rng=(a,b)=>Array.from({length:b-a},(_,i)=>a+i);
const PERMS={};for(const n of [3,4,5]){const out=[];const rec=(a,r)=>{if(!r.length)return out.push(a);r.forEach((x,i)=>rec([...a,x],r.filter((_,j)=>j!==i)))};rec([],rng(0,n));PERMS[n]=out}
const NUMW={3:'Üç',4:'Dört',5:'Beş'};
function ctrue(c,p){switch(c.t){case 'not':return p[c.p]!==c.l;case 'is':return p[c.p]===c.l;case 'either':return p[c.p]===c.a||p[c.p]===c.b;case 'pair':return p[c.p1]===c.l||p[c.p2]===c.l}}
const nsol=(cl,n)=>PERMS[n].filter(p=>cl.every(c=>ctrue(c,p))).length;
function genGrid(R,o,N=4){const BND={3:[2,4,2],4:[4,6,3],5:[5,9,5]}[N];o.n=N;for(let n=0;n<800;n++){const sol=[0,...R.shuffle(rng(1,N))],cands=[];
  for(let p=0;p<N;p++)for(let l=0;l<N;l++){if(p===0)continue;
   if(sol[p]!==l)cands.push({t:'not',p,l});
   else{cands.push({t:'is',p,l});for(let b=0;b<N;b++)if(b!==l)cands.push(R.f()<.5?{t:'either',p,a:l,b}:{t:'either',p,a:b,b:l})}}
  for(let l=1;l<N;l++){const p1=sol.indexOf(l);for(let p2=0;p2<N;p2++)if(p2!==p1)cands.push(R.f()<.5?{t:'pair',l,p1,p2}:{t:'pair',l,p1:p2,p2:p1})}
  const pool=R.shuffle(cands),cl=[];for(const c of pool){if(c.t==='is'&&cl.some(x=>x.t==='is'))continue;cl.push(c);if(nsol(cl,N)===1)break}
  if(nsol(cl,N)!==1)continue;
  for(let i=cl.length-1;i>=0;i--){const t=cl.filter((_,j)=>j!==i);if(nsol(t,N)===1)cl.splice(i,1)}
  if(cl.length<BND[0]||cl.length>BND[1]||cl.filter(c=>c.t==='not').length>BND[2])continue;
  o.sol=sol;o.clues=R.shuffle(cl);return}
 if(N!==4){o.sol=rng(0,N);o.clues=rng(1,N).map(p=>({t:'is',p,l:p}));return}
 o.sol=[0,2,1,3];o.clues=[{t:'not',p:1,l:2},{t:'either',p:2,a:1,b:3},{t:'pair',l:3,p1:3,p2:1},{t:'not',p:1,l:3},{t:'not',p:2,l:0}]}
const clueTxt=c=>{switch(c.t){case 'not':return `${PPL[c.p]} ${LDE[c.l]} değildi.`;case 'is':return `${PPL[c.p]} ${LDI[c.l]}.`;
 case 'either':return `${PPL[c.p]} ya ${LDI[c.a]} ya da ${LDI[c.b]}.`;case 'pair':return `${cap(LDE[c.l])} ya ${PPL[c.p1]} ya da ${PPL[c.p2]} vardı.`}};

// ---------- kanal haritası ----------
const KM={hatice:[-130,-140],sogut:[135,-95],tas:[-155,55],konak:[30,-10],cesme:[120,135],cikis:[-45,165]};
const KC=[300,505];

// ---------- sazlık kelimeleri ----------
const WORDS={kuyuculuk:{seg:['kuyu','cu','luk'],x:150,y:300},ekmekcilik:{seg:['ekmek','çi','lik'],x:445,y:370},sazlik:{seg:['saz','lık'],x:420,y:250},
 kurbaga:{seg:['kurbağa','cık'],x:440,y:520},anahtar:{seg:['anahtar','lık','sız'],x:215,y:640,lens:'mavi'}};
const word=k=>{const w=WORDS[k],n=S().st.cut[k]||0;return w.seg.slice(0,w.seg.length-n).join('')};
const atRoot=k=>(S().st.cut[k]||0)>=WORDS[k].seg.length-1;
const ink=()=>P().ink||7;

// ---------- çizim yardımcıları ----------
function reeds(y,n,s,c='#06140f',h=90){let o='',a=s;const r=()=>(a=a*16807%2147483647)/2147483647;for(let i=0;i<n;i++){const x=(r()*600).toFixed(0),hh=(h*.5+r()*h).toFixed(0),b=(r()*16-8).toFixed(0);
 o+=`<path d="M${x} ${y} q${b/2} -${hh/2} ${b} -${hh}" stroke="${c}" stroke-width="3" fill="none"/>`;if(r()<.4)o+=`<rect x="${+x+ +b-3}" y="${y-hh-4}" width="6" height="18" rx="3" fill="#1a120a" stroke="${c}"/>`}return o}
const wellIcon=(x,y,s=1,lit)=>`<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="4" rx="34" ry="8" fill="#000" opacity=".45"/><path d="M-28 2 L-26 -24 Q0 -30 26 -24 L28 2Z" fill="#142a26" stroke="${lit?GR:RIM}" stroke-width="1.2"/><ellipse cx="0" cy="-24" rx="26" ry="6" fill="#000" stroke="${lit?GR:RIM}" stroke-width="1"/><path d="M-20 -24 V-58 M20 -24 V-58 M-30 -54 L0 -72 L30 -54" stroke="${G}" stroke-width="5" fill="none"/></g>`;
const frog=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-14 0 Q-16 -12 -6 -14 Q0 -20 6 -14 Q16 -12 14 0Z" fill="${G}"/><circle cx="-6" cy="-15" r="3" fill="${G}"/><circle cx="6" cy="-15" r="3" fill="${G}"/><circle cx="-6" cy="-15" r="1.2" fill="#d8ff8a"/><circle cx="6" cy="-15" r="1.2" fill="#d8ff8a"/></g>`;
function person(k,x,y,s=1,glow){const st=glow?`stroke="${glow}" stroke-width="1.3"`:`stroke="${RIM}" stroke-width="1"`;
 const head={hatice:`<path d="M-17 -92 Q-20 -122 0 -124 Q20 -122 17 -92 L22 -78 H-22Z" fill="${G}" ${st}/>`,
  muhtar:`<path d="M-14 -112 L-12 -128 H12 L14 -112Z" fill="#5a1a1a" ${st}/><path d="M-8 -96 q8 5 16 0" stroke="#cfd6e0" stroke-width="2" fill="none"/>`,
  ebe:`<path d="M30 -110 Q40 -116 38 -100 M34 -102 V0" stroke="${G}" stroke-width="4" fill="none"/><path d="M-16 -108 Q0 -126 16 -108Z" fill="#cfd6e0" opacity=".8"/>`,
  bekci:`<path d="M-18 -116 H18 L14 -126 H-14Z" fill="${G}"/><path d="M24 -60 v18" stroke="#6a5a40" stroke-width="1.5"/><rect x="18" y="-42" width="12" height="16" rx="2" fill="#ffcf6b" filter="url(#gl)" class="flick"/>`,
  cemil:`<path d="M-15 -110 Q0 -122 15 -110 L20 -106 H-15Z" fill="${G}"/>`}[k]||'';
 return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-24 0 Q-30 -60 -14 -84 Q0 -94 14 -84 Q30 -60 24 0Z" fill="${G}" ${st}/><circle cx="0" cy="-100" r="15" fill="${G}" ${st}/>${head}</g>`}
const OILART=(x,y)=>`<g transform="translate(${x},${y})"><path d="M-12 8 Q-14 -6 0 -8 Q14 -6 12 8Z" fill="#5a4020" stroke="#ffcf6b" stroke-width="1"/><path d="M10 -2 L22 -8" stroke="#ffcf6b" stroke-width="3" stroke-linecap="round"/><circle cx="23" cy="-9" r="3" fill="#ffcf6b" filter="url(#gl)"/></g>`;
const WAVES=(x,y)=>`<g transform="translate(${x},${y})" fill="none" stroke="${GR}" stroke-width="2"><circle r="6" fill="${GR}"/><path d="M12 -12 a17 17 0 0 1 0 24 M-12 -12 a17 17 0 0 0 0 24" opacity=".9"/><path d="M20 -20 a28 28 0 0 1 0 40 M-20 -20 a28 28 0 0 0 0 40" opacity=".6"/><text y="44" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="14" fill="${GR}" stroke="none">"su… su…" (öhö)</text></g>`;
const back=`<button class="btn" data-k="go:map">Haritaya dön</button>`;
const tag=(k,x,y,w,on,col)=>`<g data-k="${k}" style="cursor:pointer"><rect x="${x-95}" y="${y-30}" width="190" height="60" fill="transparent"/><text x="${x}" y="${y+9}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="25" fill="${on?'#ffe08a':col||'#c8f7e8'}" filter="url(#gl)" letter-spacing="1.5">${w}</text><path d="M${x-55} ${y+18} H${x+55}" stroke="${on?'#ffb547':GR}" stroke-width="1.2" opacity=".7"/></g>`;

// ---------- harita ----------
const LOC=[['hkuyu',"Hatice'nin kuyusu",150,712],['sazlik','Sazlık',470,770],['cesme','Çeşme başı',440,590],['konak','Muhtar konağı',150,505],['eski','Eski kuyu',385,392]];
const allDone=()=>LOC.every(l=>S().done[l[0]]);
const qsDone=()=>{const d=S().done;return d.q1&&d.q2&&d.q3};

// ---------- sahneler ----------
let drop=null;
const PX=42; // saniye başına çubuk uzunluğu
const scenes={
 map:{sky:['#020f0c','#0b3a34','#2f7a6a'],
  hid:()=>{const [x,y]=WMAP[P().well];return [{id:'ses',card:'ses',x,y:y-24,kind:'card',tool:'boru',art:WAVES(x,y-24)},{id:'yag1',x:566,y:560,kind:'oil',art:OILART(566,560)}]},
  voice:()=>{const [x,y]=WMAP[P().well];return{x,y:y-24,r:330}},
  sound:()=>({wind:[380,.03],water:[1100,.018],drone:[98,146.8],ev:[['frog',.8,2.6],['cricket',.6,2],['owl',12,22]]}),
  art:()=>A.sky(7,110,96)+A.hills(330,60,'#0f332e',4)+A.fog(250,90,.9)+A.pines(380,14,'#0a2622',6,40,90)+A.fog(330,80,.7)+A.ground(392,'#04110e')+
   `<path d="M0 720 Q150 690 300 716 T600 700 V800 H0Z" fill="#06231f"/><path d="M0 730 q30 -6 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" stroke="#4aa08a" stroke-width="1.2" fill="none" opacity=".45" class="drift"/>`+
   `<path d="M300 800 C140 760 470 700 360 640 S130 560 300 500 S470 430 390 360" stroke="#0a1f1b" stroke-width="24" fill="none"/>`+
   `${A.house(18,470,90,62)}${A.house(470,550,70,50)}${A.house(250,640,50,34,0)}${A.house(500,330,56,40)}`+
   `<g transform="translate(560,420)"><path d="M-4 0 Q-8 -50 0 -80 M0 -80 Q-30 -60 -40 -10 M0 -80 Q-14 -50 -20 0 M0 -80 Q20 -50 24 0 M0 -80 Q34 -60 40 -12" stroke="${G}" stroke-width="5" fill="none"/></g>`+
   WELLS.map(k=>{const [x,y]=WMAP[k];return wellIcon(x,y,.62)+`<text x="${x}" y="${y+22}" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="13" fill="#9fd8c4">${WN[k]} kuyusu</text>`}).join('')+
   reeds(800,40,11,'#04110e',70)+A.flies(10,9,0,420,600,300),
  ui:()=>{let o='';
   for(const [k,n,x,y] of LOC){const d=S().done[k];o+=`<g data-k="go:${k}" style="cursor:pointer"${d?'':' class="bob"'}><circle cx="${x}" cy="${y-50}" r="44" fill="transparent"/><circle cx="${x}" cy="${y-50}" r="${d?14:22}" fill="${d?'#0f332e':'#ffb547'}" opacity="${d?.9:.3}" filter="url(#gl)"/><circle cx="${x}" cy="${y-50}" r="${d?12:8}" fill="${d?'#0a1f1b':'#ffcf6b'}" stroke="${d?GR:'none'}" stroke-width="1.5"/>${d?`<path d="${CHECK}" transform="translate(${x},${y-50})" stroke="${GR}" stroke-width="2.5" fill="none"/>`:''}<text x="${x}" y="${y-12}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="18" fill="${d?'#7fb8a8':'#e8fff6'}">${n}</text></g>`}
   if(qsDone()){const [x,y]=WMAP[P().well];o+=`<g data-k="descend" style="cursor:pointer" class="bob"><circle cx="${x}" cy="${y-30}" r="44" fill="transparent"/><circle cx="${x}" cy="${y-30}" r="26" fill="${GR}" opacity=".3" filter="url(#gl)"/><circle cx="${x}" cy="${y-30}" r="9" fill="#d8fff0"/><text x="300" y="250" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="22" fill="#d8fff0" filter="url(#gl)">${WN[P().well]} kuyusundan kanala in</text></g>`}
   return o},
  panel:()=>{const s=S(),n=LOC.filter(l=>s.done[l[0]]).length;
   const t=qsDone()?`Pano'daki üç çıkarım tamam. Cemil <b>${WN[P().well]} kuyusunun</b> altındaki kanallarda ve su yükseliyor. Kuyuya dokun ve aşağı in.`:
    allDone()?'Bütün yerleri gezdin. Şimdi <b>Pano</b>\'yu aç: ses kimin, Cemil hangi kuyunun altında, kim saklıyor? Kanıtın eksikse çeşme başında köylülerle konuş.':
    s.tools.boru?'Dinleme borusu sende. <b>Fenerini kuyuların üstünde gezdir</b>: ses yaklaştıkça yükselir, sol üstteki gösterge dolar. Sonra kalan yerleri çöz.':
    "Kuyucu Hatice'nin kuyusundan iki gecedir bir ses geliyor: \"Su… su…\" Köy cin diyor. Hatice'nin çırağı Cemil de iki gündür yok. Önce Hatice'ye git.";
   return `<h2>Sazlık köyü, gece</h2><p>${t}</p><p class="muted">${n}/5 yer çözüldü · Parmağını sahnede sürükle: fener gizli şeyleri gösterir.</p><div class="row"><button class="btn amb" data-k="board">Panoyu aç</button><button class="btn" data-k="book">Defteri aç</button>${s.oil<70?`<button class="btn" data-k="refill"${s.ff<1?' disabled':''}>Yağ doldur (1 ateş böceği)</button>`:''}</div>`}},

 hkuyu:{sky:['#03120f','#0f4038','#3a8a72'],
  voice:()=>({x:300,y:470,r:520}),
  sound:()=>({wind:[300,.02],drone:[98,146.8],ev:[['drip',1.2,3.4],['frog',2,5]]}),
  hid:()=>[{id:'kedi',x:528,y:258,kind:'secret',art:`<g transform="translate(528,258)"><path d="M-16 14 Q-18 -6 -10 -12 L-12 -24 L-3 -14 H3 L12 -24 L10 -12 Q18 -6 16 14Z" fill="#0a1a16"/><ellipse cx="-6" cy="-4" rx="3.4" ry="2.4" fill="#d8ff6a"/><ellipse cx="6" cy="-4" rx="3.4" ry="2.4" fill="#d8ff6a"/><path d="M14 12 Q30 8 26 -6" stroke="#0a1a16" stroke-width="4" fill="none"/></g>`}],
  art:()=>A.sky(17,480,90)+A.hills(380,50,'#0f332e',8)+A.fog(300,80)+A.ground(560,'#04110e')+
   `${A.house(400,560,170,150)}<path d="M380 290 H600" stroke="${G}" stroke-width="5"/>`+
   `<ellipse cx="300" cy="555" rx="132" ry="18" fill="#000" opacity=".4"/><path d="M186 555 L190 470 Q300 455 410 470 L414 555Z" fill="#142a26"/><path d="M186 555 L190 470 Q300 455 410 470 L414 555Z" fill="url(#stone)" opacity=".7"/><ellipse cx="300" cy="470" rx="110" ry="14" fill="#08140f" stroke="${RIM}" stroke-width="1.5"/><ellipse cx="300" cy="472" rx="92" ry="9" fill="#000"/><path d="M206 470 V330 M394 470 V330" stroke="${G}" stroke-width="12"/><path d="M170 342 L300 285 L430 342 L420 352 L300 299 L180 352Z" fill="${G}" stroke="${RIM}" stroke-width="1.2"/>`+
   `<path d="M0 640 H600" stroke="#5a4a30" stroke-width="10"/>`+[90,230,370,510].map(x=>`<path d="M${x-10} 640 V690 Q${x-10} 700 ${x-20} 702 H${x+20} Q${x+10} 700 ${x+10} 690 V640" fill="#6a5430" stroke="#c9a46a" stroke-width="1.2"/>`).join('')+
   person('hatice',95,550,1.05,'#ffcf6b')+A.grass(560,30,5)+A.flies(8,3,40,360,520,200),
  ui:()=>{const s=S(),o=P(),dep=s.st.dep;let u='';
   const bar=(k,x,y,w)=>{const live=drop&&drop.k===k,t=live?Math.min(drop.d,(performance.now()-drop.t0)/1000):dep[k];if(t!=null&&!live&&o.hide)return `<text x="${x}" y="${y+5}" text-anchor="middle" font-family="Inter" font-size="12" fill="#7fb8a8">ölçüldü</text>`;if(t==null)return `<text x="${x}" y="${y+5}" text-anchor="middle" font-family="Inter" font-size="12" fill="#7fb8a8">—</text>`;
    return `<rect x="${x-w/2}" y="${y-5}" width="${w}" height="10" rx="5" fill="#ffffff14"/><rect x="${x-w/2}" y="${y-5}" width="${(t*PX).toFixed(0)}" height="10" rx="5" fill="${live?'#ffe08a':GR}"/>`};
   u+=`<g data-k="drop:hatice" style="cursor:pointer"><rect x="190" y="440" width="220" height="120" fill="transparent"/>${drop&&drop.k==='hatice'?'<circle cx="300" cy="472" r="5" fill="#cfe" class="fall"/>':''}</g>${bar('hatice',300,592,120)}<text x="300" y="620" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="15" fill="#d8fff0">Hatice'nin kuyusu</text>`;
   WELLS.forEach((k,i)=>{const x=[90,230,370,510][i];u+=`<g data-k="drop:${k}" style="cursor:pointer"><rect x="${x-60}" y="630" width="120" height="110" fill="transparent"/><circle cx="${x}" cy="702" r="${drop&&drop.k===k?14:9}" fill="#000" stroke="${drop&&drop.k===k?'#ffe08a':'#c9a46a'}" stroke-width="1.5"/></g><text x="${x}" y="738" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="15" fill="#e8fff6">${WN[k]}</text>${bar(k,x,764,120)}`});
   if(s.done.hkuyu){const x=[90,230,370,510][WELLS.indexOf(o.well)];u+=`<circle cx="${x}" cy="702" r="30" fill="${GR}" opacity=".3" filter="url(#gl)"/>`}
   return u},
  panel:()=>{const s=S();if(s.done.hkuyu)return `<h2>Hatice'nin kuyusu</h2><p>Hatice'nin kuyusuyla aynı derinlikte tek kuyu var: <b>${WN[P().well]}</b>. Kanallar düz akar; ses oradan buraya taşınıyor. Kuyunun dibindeki kovada <b>Cemil'in ilk notu</b> vardı.</p><div class="row">${back}</div>`;
   return `<h2>Hatice'nin kuyusu</h2><p>Kuyucu Hatice titriyor: "Bütün kuyuları ben kazdım. Altlarından eski kanallar geçer; <b>kanallar düz akar</b>, ses ancak <b>aynı derinlikteki</b> bir kuyudan buraya gelir." Bahçedeki dört pirinç boru köyün dört kuyusuna iniyor.</p><p class="muted">Kuyuya ya da bir borunun ağzına dokun: taş düşer, suya çarpana kadar geçen süre çubukta görünür${P().hide?' ama ölçüm kalmaz: sıçrama sesini dinle, çubuğu gözünle takip et':''}. Sonra sesin geldiği kuyuyu seç.</p><div class="row">${WELLS.map(k=>`<button class="btn amb" data-k="pickwell:${k}">${WN[k]}</button>`).join('')}</div><div class="row" style="margin-top:8px">${E.hintBtn('hkuyu')}${back}</div>`}},

 eski:{sky:['#05100c','#1a3328','#4a6a50'],
  sound:()=>({wind:[170,.06],drone:[73.4,110],ev:[['owl',8,16],['creak',6,12]]}),
  hid:()=>[{id:'para',x:96,y:752,kind:'secret',lens:'kirmizi',art:`<g transform="translate(96,752)" fill="#ff8a5a" stroke="#ffd0a0" stroke-width="1"><ellipse cx="-8" cy="0" rx="11" ry="5"/><ellipse cx="6" cy="-4" rx="11" ry="5"/><ellipse cx="2" cy="6" rx="11" ry="5"/></g>`}],
  art:()=>A.sky(27,500,80)+A.hills(300,50,'#152a22',12)+A.fog(230,70)+A.ground(330,'#050d0a')+
   `<rect x="60" y="128" width="480" height="200" rx="10" fill="#2a1e10" stroke="#6a5430" stroke-width="2"/><rect x="72" y="140" width="456" height="176" rx="6" fill="#1e150a"/>`+
   `<circle cx="300" cy="560" r="212" fill="#000" opacity=".4"/><circle cx="300" cy="555" r="205" fill="#1a2420" stroke="#3a4a40" stroke-width="3"/><circle cx="300" cy="555" r="205" fill="url(#stone)" opacity=".5"/><circle cx="300" cy="555" r="88" fill="#000" stroke="#3a4a40" stroke-width="2"/><circle cx="300" cy="555" r="60" fill="#020403"/>`,
  ui:()=>{const s=S(),o=P(),sh=s.st.sh,ok=s.done.eski,ln=plainMsg(o).map((l,i)=>ok||(o.easy&&i===0)?l:o.fixed?shiftTxt(l,o.shift):shiftTxt(shiftTxt(l,o.shift),-sh));let u='';
   ln.forEach((l,i)=>u+=`<text x="300" y="${178+i*40}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="24" fill="${ok?'#ffe08a':'#e9dcbc'}" letter-spacing="2"${ok?' filter="url(#gl)"':''}>${l}</text>`);
   for(let j=0;j<29;j++){const a=(j/29)*Math.PI*2-Math.PI/2,x1=(300+Math.cos(a)*180).toFixed(1),y1=(555+Math.sin(a)*180).toFixed(1),x2=(300+Math.cos(a)*126).toFixed(1),y2=(555+Math.sin(a)*126).toFixed(1),top=j===0;
    u+=`<text x="${x1}" y="${+y1+6}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="${top?20:16}" fill="${top?'#ffe08a':'#c8f0e0'}">${AB[j]}</text><text x="${x2}" y="${+y2+6}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="${top?20:15}" fill="${top?'#ffb547':'#ff9a7a'}">${AB[(j+sh)%29]}</text>`}
   u+=`<path d="M300 352 v-14 M294 344 l6 -8 l6 8" stroke="#ffe08a" stroke-width="2" fill="none"/>`;
   if(!ok)u+=`<g data-k="rot:-1" style="cursor:pointer"><circle cx="52" cy="555" r="34" fill="#0a1a16" stroke="${GR}" stroke-width="1.5"/><path d="M60 540 L42 555 L60 570" stroke="${GR}" stroke-width="3" fill="none"/></g><g data-k="rot:1" style="cursor:pointer"><circle cx="548" cy="555" r="34" fill="#0a1a16" stroke="${GR}" stroke-width="1.5"/><path d="M540 540 L558 555 L540 570" stroke="${GR}" stroke-width="3" fill="none"/></g>`;
   return u},
  panel:()=>S().done.eski?`<h2>Eski kuru kuyu</h2><p>Taştaki yazı okundu: Cemil yaşıyor ve <b>${WN[P().well]} kuyusunun</b> altında. Taşın arkasındaki kovukta Cemil'in ikinci notu vardı.</p><div class="row">${back}</div>`:
   `<h2>Eski kuru kuyu</h2><p>Kuyunun başındaki tahtaya biri bıçakla harfler kazımış, ama okunmuyor. Kuyunun ağzında iki halka var: dıştaki gerçek harfler, içteki taş halka dönüyor. Her kazınmış harf, iç halkada bulunduğu yerin dışındaki harfe karşılık gelir.</p>${P().fixed?`<p class="muted">Usta seviye: tahtadaki yazı değişmez. Halkayı ◀ ▶ ile çevirip harf harf çöz, sonra mesajdaki kuyuyu seç. Yanlış seçim puan kaybettirir.</p><div class="row"><button class="btn" data-k="rot:-1">◀</button><button class="btn" data-k="rot:1">▶</button></div><div class="row" style="margin-top:8px">${WELLS.map(k=>`<button class="btn amb" data-k="readw:${k}">${WN[k]}</button>`).join('')}</div>`:`<p class="muted">Halkayı ◀ ▶ ile çevir; tahtadaki yazı da değişir.${P().easy?' İlk satırı Hatice çözdü.':''} Okunur hâle gelince "Okudum"a bas. (Kaydırma: ${S().st.sh})</p><div class="row"><button class="btn" data-k="rot:-1">◀</button><button class="btn" data-k="rot:1">▶</button><button class="btn pri" data-k="read">Okudum</button></div>`}<div class="row" style="margin-top:8px">${E.hintBtn('eski')}${back}</div>`},

 konak:{sky:['#0a0a14','#2a2440','#5a5070'],
  sound:()=>S().fr.anahtar?{drone:[87.3,130.8],ev:[['tick',1,1.02],['creak',5,11]]}:{wind:[260,.03],drone:[87.3,130.8],ev:[['frog',2,5],['owl',9,18]]},
  hid:()=>[{id:'leylek',x:470,y:112,kind:'secret',art:`<g transform="translate(470,112)"><ellipse cx="0" cy="10" rx="30" ry="9" fill="#3a2a14" stroke="#8a6a3a"/><path d="M-6 6 Q-10 -14 0 -20 Q10 -24 12 -16 L30 -12 L12 -12 Q8 -2 8 6Z" fill="#e8eef0"/><circle cx="6" cy="-18" r="1.4" fill="#000"/></g>`}],
  art:()=>{if(!S().fr.anahtar)return A.sky(37,110,90)+A.hills(380,40,'#1a1a30',2)+A.fog(320,80)+A.ground(640,'#06060c')+
    `<path d="M120 640 V330 L300 210 L480 330 V640Z" fill="${G}" stroke="${RIM}" stroke-width="1.2"/><rect x="440" y="120" width="40" height="110" fill="${G}"/><rect x="250" y="470" width="100" height="170" rx="6" fill="#140e08" stroke="#6a5430" stroke-width="2"/><circle cx="330" cy="560" r="9" fill="#c9a46a"/><rect x="160" y="380" width="60" height="70" fill="#ffcf6b" opacity=".12"/><rect x="380" y="380" width="60" height="70" fill="#ffcf6b" opacity=".22" class="flick"/>`+A.grass(640,40,6);
   let s=`<rect width="600" height="800" fill="#0c0a10"/>`;for(let x=0;x<600;x+=60)s+=`<rect x="${x}" y="0" width="58" height="800" fill="#14101a"/>`;
   s+=`<rect x="400" y="40" width="150" height="150" fill="#1a2440" stroke="#5a4a30" stroke-width="6"/><circle cx="440" cy="80" r="16" fill="#f6eed4" opacity=".8"/><path d="M475 40 V190 M400 115 H550" stroke="#5a4a30" stroke-width="5"/>`;
   s+=`<rect x="40" y="260" width="520" height="500" rx="10" fill="#2a1a0c" stroke="#5a4020" stroke-width="3"/><rect x="${KC[0]-215}" y="${KC[1]-215}" width="430" height="430" rx="6" fill="#d9c9a0"/>`;
   s+=`<path d="M${KC[0]-215} ${KC[1]+150} Q${KC[0]-60} ${KC[1]+190} ${KC[0]+215} ${KC[1]+160}" stroke="#7aa08a" stroke-width="16" fill="none" opacity=".5"/>`;
   for(const [k,[dx,dy]] of Object.entries(KM)){const x=KC[0]+dx,y=KC[1]+dy;s+=k==='cikis'?`<path d="M${x-12} ${y} h24 M${x} ${y-12} v24" stroke="#3a6a5a" stroke-width="3"/>`:`<circle cx="${x}" cy="${y}" r="10" fill="#3a2a14"/>`;s+=`<text x="${x}" y="${y+28}" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="14" fill="#3a2a14">${k==='cikis'?'sazlık':WN[k]}</text>`}
   s+=`<g transform="translate(70,720)"><rect x="0" y="-30" width="80" height="44" rx="4" fill="#3a2410" stroke="#c9a46a"/><ellipse cx="30" cy="-34" rx="9" ry="4" fill="#c97a3a"/><ellipse cx="46" cy="-36" rx="9" ry="4" fill="#c97a3a"/><path d="M24 -30 q6 6 14 2" stroke="#3a2a14" stroke-width="3"/></g>`;return s},
  ui:()=>{if(!S().fr.anahtar)return '';const s=S(),{r,m}=s.st.ko,ok=s.done.konak,o=P();
   const line=(a,b,c,w,d)=>`<path d="M${KM[a][0]} ${KM[a][1]} L${KM[b][0]} ${KM[b][1]}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"${d?' stroke-dasharray="6 7"':''}/>`;
   const others=WELLS.filter(k=>k!==o.well);
   let u=`<g transform="translate(${KC[0]},${KC[1]}) rotate(${r*90}) scale(${m?-1:1},1)"${ok?'':' class="sway"'}><rect x="-205" y="-205" width="410" height="410" rx="8" fill="#9fe0ff" opacity=".16" stroke="#bfefff" stroke-width="2"/>`;
   u+=line('hatice',o.well,'#1a4a8a',6)+line(o.well,'cikis','#1a4a8a',6)+`<path d="M${KM.hatice[0]} ${KM.hatice[1]} L${(KM.hatice[0]+KM[others[0]][0])/2} ${(KM.hatice[1]+KM[others[0]][1])/2}" stroke="#1a4a8a" stroke-width="4" stroke-dasharray="6 7"/><path d="M${KM[o.well][0]} ${KM[o.well][1]} L${(KM[o.well][0]+KM[others[1]][0])/2} ${(KM[o.well][1]+KM[others[1]][1])/2}" stroke="#1a4a8a" stroke-width="4" stroke-dasharray="6 7"/>`;
   for(const [k,[x,y]] of Object.entries(KM))u+=`<circle cx="${x}" cy="${y}" r="13" fill="none" stroke="${ok?'#ffb547':'#1a4a8a'}" stroke-width="3"/>`;
   if(o.decoy)for(const [x,y] of [[70,-175],[-175,-45],[175,40]])u+=`<circle cx="${x}" cy="${y}" r="13" fill="none" stroke="#1a4a8a" stroke-width="3"/>`;u+=`<path d="M-150 -185 L-120 -185 L-135 -205Z" fill="#1a4a8a"/></g>`;
   if(!ok)u+=`<g data-k="kr" style="cursor:pointer"><circle cx="200" cy="770" r="28" fill="#1a1020" stroke="#bfefff"/><path d="M188 770 a12 12 0 1 1 12 12" stroke="#bfefff" stroke-width="3" fill="none"/><path d="M196 778 l4 5 l4 -5" stroke="#bfefff" stroke-width="2" fill="none"/></g>${o.easy?'':`<g data-k="km" style="cursor:pointer"><circle cx="400" cy="770" r="28" fill="#1a1020" stroke="#bfefff"/><path d="M385 770 h30 M391 762 l-6 8 l6 8 M409 762 l6 8 l-6 8" stroke="#bfefff" stroke-width="2.5" fill="none"/></g>`}`;
   return u},
  panel:()=>{const s=S();if(!s.fr.anahtar)return `<h2>Muhtar konağı</h2><p>Muhtar evde yok; arka kapı kilitli. Pencereden masanın üstünde eski bir harita ve bir sandık görünüyor. Bir anahtar lazım. Sazlıkta kaybolmuş bir anahtardan söz ediliyordu…</p><div class="row">${back}</div>`;
   if(s.done.konak)return `<h2>Muhtarın çalışma odası</h2><p>Şeffaf kâğıt yerine oturdu: eski kanal Hatice'nin kuyusundan <b>${WN[P().well]} kuyusunun</b> altına, oradan sazlığa iniyor. Masanın altındaki sandıkta <b>çamuru kurumamış bakır paralar</b> var.</p><div class="row">${back}</div>`;
   return `<h2>Muhtarın çalışma odası</h2><p>Masada köyün haritası, üstünde şeffaf, yağlı bir kâğıt: eski kanalların çizimi. Ama kâğıt yamuk duruyor. Kâğıttaki delikler kuyuların yerini gösteriyor olmalı.</p><p class="muted">↻ kâğıdı 90° döndürür${P().easy?'':', ⇋ ters çevirir'}.${P().decoy?' Dikkat: kâğıtta kuyu olmayan delikler de var.':''} Delikler kuyulara oturunca kanallar okunur.</p><div class="row"><button class="btn" data-k="kr">↻ Döndür</button>${P().easy?'':'<button class="btn" data-k="km">⇋ Ters çevir</button>'}${E.hintBtn('konak')}${back}</div>`}},

 cesme:{sky:['#02100f','#0d3a3a','#3a8a80'],
  sound:()=>({water:[1500,.035],drone:[110,164.8],ev:[['cricket',.6,2],['frog',2,5]]}),
  art:()=>A.sky(41,480,70)+A.hills(200,40,'#0d2f2c',3)+A.ground(220,'#041010')+
   `<g transform="translate(300,200)"><rect x="-70" y="-90" width="140" height="90" fill="#142a26" stroke="${RIM}"/><path d="M-80 -90 Q0 -130 80 -90" fill="${G}" stroke="${RIM}"/><path d="M0 -40 v18" stroke="#9fd8e6" stroke-width="3" class="flick"/><ellipse cx="0" cy="0" rx="90" ry="10" fill="#0a1a1a" stroke="${RIM}"/></g>`+
   `<rect x="18" y="236" width="564" height="420" rx="14" fill="#06120f" opacity=".85" stroke="#1f3a34"/>`,
  ui:()=>{const s=S(),g=s.st.g,ok=s.done.cesme,o=P(),N=o.n||4,cw=432/N,ch=352/N,w=cw-8,h=ch-8,fs=N>4?12.5:14.5;let u='';
   PLC.slice(0,N).forEach((n,c)=>u+=`<text x="${(135+c*cw+w/2).toFixed(0)}" y="270" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="${fs}" fill="#bfe8d8">${n}</text>`);
   PPL.slice(0,N).forEach((n,r)=>{const y=290+r*ch;u+=`<text x="30" y="${(y+h/2+6).toFixed(0)}" font-family="Cinzel,serif" font-weight="700" font-size="${N>4?14:17}" fill="#e8fff6">${n}</text>`;
    PLC.slice(0,N).forEach((_,c)=>{const v=ok?(o.sol[r]===c?2:1):g[r*N+c],x=135+c*cw;u+=`<g data-k="gc:${r*N+c}" style="cursor:pointer"><rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" rx="10" fill="${v===2?'#2f7a6a55':'#ffffff07'}" stroke="${v===2?GR:'#ffffff22'}" stroke-width="${v===2?2:1}"/>${v===1?`<path d="M${x+w/2-12} ${y+h/2-12} l24 24 M${x+w/2+12} ${y+h/2-12} l-24 24" stroke="#ff8a7a" stroke-width="3"/>`:v===2?`<path d="${CHECK}" transform="translate(${x+w/2},${y+h/2}) scale(2)" stroke="${GR}" stroke-width="2" fill="none"/>`:''}</g>`})});
   [['hatice',90],['muhtar',230],['ebe',370],['bekci',510]].forEach(([k,x],i)=>u+=`<g data-k="talk:${i}" style="cursor:pointer"><rect x="${x-50}" y="668" width="100" height="132" fill="transparent"/>${person(k,x,800,.72)}<text x="${x}" y="690" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="13" fill="#ffe08a">${TP[i]}</text></g>`);
   return u},
  panel:()=>{const s=S(),o=P();
   return `<h2>Çeşme başı</h2><p>Cemil'in kaybolduğu gece kim neredeydi? ${NUMW[o.n||4]} kişi, ${NUMW[o.n||4].toLocaleLowerCase('tr')} yer: <b>herkes başka bir yerdeydi</b>. Çeşme başında duyulanlar:</p><ul class="say">${o.clues.map(c=>`<li>${clueTxt(c)}</li>`).join('')}</ul>`+
    (s.done.cesme?`<p><b>Çizelge tamam.</b> O gece eski kuyunun başında olan tek kişi <b>Muhtar</b>. Ama Muhtar "evdeydim" diyor…</p>`:`<p class="muted">Kareye dokun: ✗ → ✓ → boş. Her satırda bir ✓ olunca "Çizelgeyi kontrol et".</p><div class="row"><button class="btn pri" data-k="gcheck">Çizelgeyi kontrol et</button><button class="btn" data-k="gclear">Temizle</button>${E.hintBtn('cesme')}</div>`)+
    `<p class="muted" style="margin-top:10px">Köylülerle konuş: elindeki kanıtlara göre yeni sorular açılır.</p><div class="row">${TP.map((n,i)=>`<button class="btn amb" data-k="talk:${i}">${n}</button>`).join('')}</div><div class="row" style="margin-top:8px">${back}</div>`}},

 sazlik:{sky:['#020c0a','#0a3a2a','#4a8a5a'],
  sound:()=>({water:[700,.03],wind:[500,.03],drone:[98,130.8],ev:[['frog',.5,1.6],['cricket',1,3]]}),
  hid:()=>[{id:'kayik',x:470,y:712,kind:'secret',lens:'mavi',art:`<g transform="translate(470,712)"><path d="M-60 0 Q0 26 60 0 L50 -8 H-50Z" fill="#3aa0ff" opacity=".5" stroke="#bfe8ff"/><path d="M-20 -8 V-40 M-20 -40 L10 -14" stroke="#bfe8ff" stroke-width="2" fill="none"/></g>`},
   {id:'yag2',x:70,y:500,kind:'oil',art:OILART(70,500)},
   {id:'suyazi',x:215,y:640,kind:'clue',lens:'mavi',art:`<ellipse cx="215" cy="640" rx="110" ry="26" fill="#3aa0ff" opacity=".22"/>`}],
  art:()=>A.sky(53,470,80)+A.hills(330,40,'#0a2a1e',14)+A.fog(300,90)+`<path d="M0 430 Q300 410 600 432 V800 H0Z" fill="#06231c"/>`+
   [470,520,580,640,700,760].map((y,i)=>`<path d="M0 ${y} q40 -6 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0" stroke="#4aa08a" stroke-width="1.2" fill="none" opacity="${.35-i*.04}" class="drift"/>`).join('')+
   reeds(450,26,5,'#04110e',140)+`<path d="M150 330 V420" stroke="#5a4020" stroke-width="7"/>`+frog(520,560,1.1)+frog(90,610,.9)+`<ellipse cx="440" cy="560" rx="44" ry="9" fill="#0f3a28"/>`+reeds(800,30,21,'#020a08',120)+A.flies(14,13,0,300,600,400),
  ui:()=>{const s=S();let u='';
   for(const k of Object.keys(WORDS)){const w=WORDS[k];if(w.lens&&s.lens!==w.lens)continue;const root=atRoot(k),good=root&&(k==='kuyuculuk'||k==='anahtar'||k==='ekmekcilik');u+=tag('sil:'+k,w.x,w.y,word(k),good,w.lens?'#bfe8ff':null)}
   if(atRoot('kuyuculuk'))u+=`<g transform="translate(150,420)">${wellIcon(0,0,.7,1)}</g>`;
   if(atRoot('anahtar'))u+=`<g transform="translate(215,690) rotate(-20)" filter="url(#gl)"><circle cx="-16" cy="0" r="10" fill="none" stroke="#ffe08a" stroke-width="4"/><path d="M-6 0 H26 M18 0 v8 M24 0 v6" stroke="#ffe08a" stroke-width="4"/></g>`;
   if(atRoot('ekmekcilik'))u+=`<path d="M425 405 q20 -16 40 0 q-20 8 -40 0Z" fill="#c98a3a" filter="url(#gl)"/>`;
   const N=ink(),left=N-s.st.ink;u+=`<g transform="translate(300,770)">${[...Array(N)].map((_,i)=>`<circle cx="${((i-(N-1)/2)*26).toFixed(0)}" cy="0" r="9" fill="${i<left?'#9ff3d0':'#ffffff14'}" stroke="#9ff3d0" stroke-width="1"/>`).join('')}</g>`;return u},
  panel:()=>{const s=S(),left=ink()-s.st.ink;if(s.done.sazlik)return `<h2>Sazlık</h2><p>Sazların arasından eski bir kuyu ağzı ve suyun dibinden <b>muhtarın konağının anahtarı</b> çıktı. Kuyunun içinde Cemil'in üçüncü notu vardı.</p><div class="row">${back}</div>`;
   return `<h2>Sazlık</h2><p>Sazlıkta kelimeler suyun üstünde salınıyor. Hatice'nin <b>silgisi</b> kelimenin <b>sonundaki eki</b> siler; kelime değişince sazlıkta da bir şey değişir. Silginin mürekkebi az: <b>${left}/${ink()}</b>.</p><p class="muted">Bir kelimeye dokun: son eki silinir. Bazı kelimeler suyun altında, ancak mavi ışıkta görünür.</p><div class="row">${left<1?`<button class="btn amb" data-k="ink">Mürekkep doldur (${s.ff>0?'1 ateş böceği':'−30 puan'})</button>`:''}${E.hintBtn('sazlik')}${back}</div>`}},

 kanal:{
  voice:()=>{const s=S();if(s.done.kanal)return null;return{x:[120,300,480][P().route[s.st.j]],y:330,r:P().vr||300}},
  hid:()=>[{id:'yag3',x:60,y:170,kind:'oil',art:OILART(60,170)},{id:'yag4',x:545,y:610,kind:'oil',art:OILART(545,610)}],
  sound:()=>({water:[900,.03+S().st.water*.006],drone:[65.4,98],ev:[['drip',.8,2.4]],heart:()=>{const w=S().st.water;return S().done.kanal?0:w>=8?.5:w>=6?.8:0}}),
  art:()=>{let s=`<rect width="600" height="800" fill="#060a0a"/>`;for(let y=0;y<800;y+=34)for(let x=(y/34%2)*30-30;x<600;x+=60)s+=`<rect x="${x+2}" y="${y+2}" width="56" height="30" rx="3" fill="#0e1614" stroke="#16221f"/>`;
   [120,300,480].forEach(x=>s+=`<path d="M${x-66} 470 V280 Q${x} 190 ${x+66} 280 V470Z" fill="#010202" stroke="#2a3a36" stroke-width="5"/>`);
   const w=S().st.water;s+=`<rect x="0" y="${800-w*34-70}" width="600" height="${w*34+70}" fill="#0f3a34" opacity=".85"/><path d="M0 ${800-w*34-70} q30 -6 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0" stroke="#7fd8c0" stroke-width="1.5" fill="none" class="drift"/>`;return s},
  ui:()=>{const s=S();let u=`<text x="300" y="180" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="20" fill="#d8fff0">Kavşak ${Math.min(P().route.length,s.st.j+1)} / ${P().route.length}</text>`;
   [120,300,480].forEach((x,i)=>u+=`<g data-k="kx:${i}" style="cursor:pointer"><rect x="${x-66}" y="220" width="132" height="250" fill="transparent"/>${s.st.dead===i?`<path d="M${x-30} 330 l60 40 M${x+30} 330 l-60 40" stroke="#ff7a5a" stroke-width="4"/>`:''}</g>`);
   u+=`<g transform="translate(560,240)"><rect x="-10" y="0" width="20" height="340" rx="10" fill="#ffffff10" stroke="#7fd8c0"/><rect x="-8" y="${338-s.st.water*33.8}" width="16" height="${s.st.water*33.8}" rx="8" fill="${s.st.water>=7?'#ff7a5a':'#7fd8c0'}"/></g>`;return u},
  panel:()=>{const s=S();return `<h2>Kanallar</h2><p>Dizine kadar sudasın. Önünde üç ağız var; ikisi çıkmaz. Su her adımda yükseliyor, çıkmaza girersen daha da hızlı. Uzaktan bir ses: "Su… su… Hatço abla…"</p><p class="muted">Su: ${s.st.water}/10 · Fenerini ağızların önünde gezdir; ses göstergesi doğru ağızda dolar. Sonra ağza dokun.</p><div class="row">${E.hintBtn('kanal')}</div>`}},

 son:{noDark:1,sky:['#1a1030','#6a4a5a','#e0a070'],
  sound:()=>({drone:[130.8,164.8,196],ev:[['frog',2,5],['cricket',1,3]]}),
  art:()=>A.sky(61,470,640)+A.hills(560,40,'#2a2030',9)+A.ground(640,'#0a0810')+wellIcon(300,640,1.6)+
   person('hatice',150,780,1.1,'#ffcf6b')+person('cemil',270,790,1.1,'#ffcf6b')+person('muhtar',470,780,1,'#ff7a5a'),
  ui:()=>`<text x="300" y="270" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="30" fill="#fff3cf" filter="url(#gl)">Cemil kurtuldu</text>`,
  panel:()=>`<h2>Şafak</h2><p>Cemil'i ipe bağlayıp yukarı çektiniz. Sırılsıklam, titriyor ama gülüyor: "Hatço abla! Biliyordum, sesimi duyarsın." Köylüler toplandı. Muhtar başını öne eğiyor: "Define var sandım… Kanal çöktü, korktum, kimseye söyleyemedim."</p><div class="row"><button class="btn pri" data-k="end">Vakayı kapat</button></div>`}
};

// ---------- eylemler ----------
function dropStone(k){const s=S();if(drop||s.scene!=='hkuyu')return;const d=P().dep[k];drop={k,t0:performance.now(),d};SFX.plop();E.renderUI();
 const iv=setInterval(()=>{if(!drop){clearInterval(iv);return}const t=(performance.now()-drop.t0)/1000;if(t>=d){clearInterval(iv);drop=null;s.st.dep[k]=d;SFX.splash();if(S().scene==='hkuyu')E.render()}else if(S().scene==='hkuyu')E.renderUI()},50)}
function pickWell(k){const s=S();if(s.done.hkuyu)return;if(s.st.dep.hatice==null||s.st.dep[k]==null){SFX.bad();return E.toast('Önce ölç: Hatice\'nin kuyusuna ve o kuyunun borusuna taş at.')}
 if(k===P().well){s.done.hkuyu=1;E.pts(100,300,470);E.gain(['yanki','m1'],"Yankı ölçümü ve Cemil'in 1. notu Defter'e eklendi.");E.card('yanki',1);E.render()}
 else{SFX.bad();E.pts(-20,300,700);E.toast(`${WN[k]} kuyusunun derinliği Hatice'ninkini tutmuyor.`)}}
function rotWheel(d){const s=S();if(s.done.eski)return;s.st.sh=(s.st.sh+d+29)%29;SFX.click();E.render()}
function readMsg(w){const s=S();if(s.done.eski)return;if(w?w===P().well:s.st.sh===P().shift){s.done.eski=1;E.pts(100,300,200);E.gain(['mesaj','m2'],"Taştaki mesaj ve Cemil'in 2. notu Defter'e eklendi.");E.card('mesaj',1);E.render()}
 else{SFX.bad();E.pts(-15,300,200);E.toast(w?'Mesaj o kuyuyu söylemiyor. Harfleri halkadan tek tek çöz.':'Bu hâliyle yazı bir şey söylemiyor. Halkayı çevirmeye devam et.')}}
function konakMove(t){const s=S();if(s.done.konak||!s.fr.anahtar)return;const k=s.st.ko;if(t==='r')k.r=(k.r+1)%4;else k.m^=1;SFX.page();
 if(k.r===0&&!k.m){s.done.konak=1;E.render();E.pts(100,300,500);E.gain(['kanal'],'Kanal haritası yerine oturdu!');E.card('kanal',1);setTimeout(()=>E.card('define'),2600);return}E.render()}
function gcell(i){const s=S();if(s.done.cesme)return;s.st.g[+i]=(s.st.g[+i]+1)%3;SFX.click();E.renderUI()}
function gcheck(){const s=S(),g=s.st.g,o=P(),N=o.n||4;if(s.done.cesme)return;
 const rows=rng(0,N).map(r=>g.slice(r*N,r*N+N));if(rows.some(r=>r.filter(v=>v===2).length!==1)){SFX.bad();return E.toast('Her satırda tam bir ✓ olmalı.')}
 if(rows.every((r,i)=>r.indexOf(2)===o.sol[i])){s.done.cesme=1;E.pts(100,300,450);E.gain(['cizelge'],'Gece çizelgesi tamam.');E.card('cizelge',1);E.render()}
 else{SFX.bad();E.pts(-25,300,450);E.toast('Çizelge söylenenlerle çelişiyor. Her cümleyi tek tek kontrol et.')}}
function erase(k){const s=S();if(s.done.sazlik&&atRoot(k))return;if(atRoot(k)){SFX.click();return E.toast(`"${word(k)}": silinecek ek kalmadı.`)}
 if(s.st.ink>=ink()){SFX.bad();return E.toast('Silginin mürekkebi bitti.')}
 const before=word(k);s.st.ink++;s.st.cut[k]=(s.st.cut[k]||0)+1;SFX.stamp();const after=word(k);
 if(atRoot(k)){
  if(k==='kuyuculuk'){SFX.good();E.toast(`${before} → ${after.toLocaleUpperCase('tr')}. Sazların arasında bir kuyu ağzı belirdi; içinde bir not!`);s.fr.m3=1}
  else if(k==='anahtar'){SFX.good();E.toast(`${before} → ${after.toLocaleUpperCase('tr')}. Suyun dibinde bir anahtar parlıyor: muhtar konağının anahtarı!`);s.fr.anahtar=1}
  else if(k==='ekmekcilik'){SFX.good();s.ff++;E.toast(`${before} → EKMEK. Kırıntılara ateş böcekleri toplandı: +1 ateş böceği.`)}
  else E.toast(`${before} → ${after.toLocaleUpperCase('tr')}. ${k==='sazlik'?'Saz sazdır… Bir şey değişmedi.':'Bir kurbağa vıraklayıp suya atladı. Bir şey değişmedi.'}`)}
 else E.toast(`${before} → ${after}`);
 if(s.fr.m3&&s.fr.anahtar&&!s.done.sazlik){s.done.sazlik=1;E.pts(100,300,500);E.gain(['m3','anahtar'],"Anahtar ve Cemil'in 3. notu Defter'e eklendi.")}
 E.render()}
function inkRefill(){const s=S();if(s.st.ink<ink())return;if(s.ff>0)s.ff--;else E.pts(-30,300,770);s.st.ink=ink()-4;SFX.good();E.toast('Silgi doldu: 4 kullanım.');E.render()}
function junction(i){const s=S(),o=P();if(s.done.kanal||E.busy)return;
 if(i===o.route[s.st.j]){s.st.water++;s.st.dead=-1;s.st.j++;SFX.splash();
  if(s.st.j>=o.route.length){s.done.kanal=1;E.pts(100,300,330);SFX.good();E.toast('Işık! Cemil karşında, suyun içinde bir taşa tutunmuş.');E.render();setTimeout(()=>E.go('son'),1800);return}
  E.toast(`Doğru ağız. Ses yaklaşıyor… (${s.st.j}/${o.route.length})`)}
 else{s.st.water+=o.ww||2;s.st.dead=i;s.st.deads=(s.st.deads||0)+1;SFX.bad();E.toast('Çıkmaz! Geri dönerken su hızla yükseldi.')}
 if(s.st.water>=10){E.busy=1;E.pts(-40,300,400);E.toast('Su boğazına geldi! Kanalın başına geri çekildin.');setTimeout(()=>{s.st.water=0;s.st.j=0;s.st.dead=-1;E.busy=0;E.render()},1500)}
 E.render()}

// ---------- kanıt kartları, sorular, konuşmalar ----------
const CARDS_={
 ses:{t:'Borudan gelen ses',x:o=>`Dinleme borusu: ses en çok ${WN[o.well]} kuyusunda. Arada öksürüyor. Cin öksürmez.`,src:'Köy (dinleme borusu)',sup:{q1:'cemil',q2:o=>o.well}},
 yanki:{t:'Yankı ölçümü',x:o=>`Hatice'nin kuyusuyla aynı derinlikte tek kuyu var: ${WN[o.well]}. Kanallar düz akar.`,src:"Hatice'nin kuyusu",sup:{q2:o=>o.well}},
 mesaj:{t:'Taştaki şifre',x:o=>`"BEN CEMİL. ${WU[o.well]} KUYUSUNUN ALTINDAYIM. SU YÜKSELİYOR."`,src:'Eski kuyu',sup:{q1:'cemil',q2:o=>o.well}},
 kanal:{t:'Kanal haritası',x:o=>`Eski kanal Hatice'nin kuyusundan ${WN[o.well]} kuyusunun altına, oradan sazlığa iniyor.`,src:'Muhtar konağı',sup:{q2:o=>o.well}},
 define:{t:'Çamurlu paralar',x:'Muhtarın sandığında eski bakır paralar. Üstlerindeki çamur daha kurumamış.',src:'Muhtar konağı',sup:{q3:'muhtar'}},
 cizelge:{t:'Gece çizelgesi',x:'O gece eski kuyunun başında olan tek kişi Muhtar.',src:'Çeşme başı',sup:{q3:'muhtar'}},
 notlar:{t:"Cemil'in notları",x:'"Muhtar beni gece yarısı eski kuyuya yolladı, kimseye söyleme dedi."',src:'Defter',sup:{q3:'muhtar'}},
 ad:{t:'Hatço abla',x:'Ses Hatice\'ye "Hatço abla" demiş. Ona böyle yalnızca çırağı Cemil seslenir.',src:'Hatice',sup:{q1:'cemil'}},
 ana:{t:'Bekleyen ana',x:'Cemil\'in anası her gün yolunu gözlüyor. Şehre gitse haber verirdi.',src:'Ebe Nine',sup:{q1:'cemil'}},
 gizli:{t:'Muhtarın sorusu',x:'Muhtar geçen ay Hatice\'ye eski kuyuyu sormuş: "Altında define var mı?"',src:'Hatice',sup:{q3:'muhtar'}},
 yalan:{t:'Muhtarın yalanı',x:'Muhtar "o gece evdeydim" diyor. Çizelge başka şey söylüyor.',src:'Muhtar',sup:{q3:'muhtar'}},
 kurek:{t:'Kürekli gölge',x:'Bekçi gece yarısı eski kuyuya kürekle giden birini görmüş: başında muhtarın fesi.',src:'Bekçi',sup:{q3:'muhtar'}},
 sehir:{t:'Şehir yolu',x:'Muhtar: "Cemil şehre gitti, işi bitince döner."',src:'Muhtar'},
 vantrilok:{t:"Hatice'nin oyunu",x:'Muhtar: "Hatice müşteri çekmek için kuyuya kendisi konuşuyor."',src:'Muhtar',sup:{q1:'hatice'}},
 cin:{t:'Cin hikâyesi',x:'Ebe Nine: "Yeni kazılan kuyuda su cini uyanır, insanı adıyla çağırır."',src:'Ebe Nine',sup:{q1:'cin'}},
 ruzgar:{t:'Rüzgâr',x:'Bekçi: "Rüzgâr boş kuyuda uğuldar. Ses dediğiniz o."',src:'Bekçi',sup:{q1:'ruzgar'}},
 riza:{t:'Gece yürüyüşü',x:'Bekçi: "Değirmenci Rıza geceleri hâlâ dolaşıyor. Lanet tam geçmedi bence."',src:'Bekçi',sup:{q3:'riza'}}};
const QUESTIONS=[
 {id:'q1',q:'Kuyudaki ses kimin?',need:2,opts:()=>[['cin','Kuyuda uyanan bir cin'],['ruzgar','Boş kuyuda uğuldayan rüzgâr'],['hatice','Hatice\'nin kendisi'],['cemil','Kayıp çırak Cemil']],answer:()=>'cemil',
  ok:'Ses Cemil\'in. Yaşıyor ve yardım istiyor.',wrong:a=>({cin:'Cinler öksürmez, kimseye "abla" demez. Kanıtların başka bir şey söylüyor.',ruzgar:'Rüzgâr sözcük söylemez. Sesi dinleme borusuyla dinledin mi?',hatice:'Hatice\'yi suçlayan tek kişi Muhtar. Neden acaba?'})[a]},
 {id:'q2',q:'Cemil hangi kuyunun altında?',need:2,opts:()=>WELLS.map(k=>[k,WN[k]+' kuyusu']),answer:o=>o.well,ok:'Kuyu belli. Kanala oradan inebilirsin.',wrong:()=>'Kanıtların bu kuyuyu göstermiyor. Derinlik, şifre ve harita ne diyor?'},
 {id:'q3',q:'Gerçeği kim saklıyor?',need:2,opts:()=>[['muhtar','Muhtar: define için Cemil\'i kuyuya yolladı'],['hatice','Hatice: çırağını kendisi sakladı'],['riza','Değirmenci Rıza: lanet geri döndü'],['bekci','Bekçi: nöbette uyudu, görmezden geldi']],answer:()=>'muhtar',
  ok:'Muhtar. Cemil\'i define için kuyuya yolladı, kanal çöktü ve sustu.',wrong:a=>({hatice:'Hatice sesi ilk duyan ve yardım isteyen kişi. Saklayan o değil.',riza:'Rıza\'nın laneti geçen vakada kırıldı. Bekçi\'nin dedikodusu seni yanıltmasın.',bekci:'Bekçi bir şey gördüyse anlatıyor. Saklayan başka biri.'})[a]}];
const TP=['Hatice','Muhtar','Ebe Nine','Bekçi'];
const TALK=[
 [{id:'ses',q:'Sesi anlat',a:'Gece yarısı kuyudan geldi: "Su… su…" Sonra bir şey daha… "Hatço abla" dedi. Bana öyle bir tek çırağım Cemil der!',card:'ad'},
  {id:'para',need:'define',q:'Çamurlu paraları sor',a:'Bakır paralar mı? Muhtar geçen ay bana eski kuyuyu sordu: "Altında define var mı?" diye. Ben de "orası eski kanalların üstü, kazma" dedim.',card:'gizli'}],
 [{id:'cemil',q:'Cemil nerede?',a:'Cemil şehre gitti, ben yolladım. İşi bitince döner. Boş yere köyü telaşa vermeyin.',card:'sehir'},
  {id:'ses',q:'Kuyudaki ses ne?',a:'Hatice kuyusuna müşteri çekmek için kendisi konuşuyor. Kuyucu kadın, ne bekliyordun?',card:'vantrilok'},
  {id:'gece',need:'cizelge',q:'O gece neredeydin?',a:'Evdeydim! Kim ne derse desin, evdeydim. Bu soruları sormak sana mı kaldı?',card:'yalan'}],
 [{id:'ses',q:'Bu ses ne, nine?',a:'Yeni kazılan kuyuda su cini uyanır evladım. İnsanı adıyla çağırır, gidersen dönemezsin.',card:'cin'},
  {id:'ana',need:'ad',q:'"Hatço abla" sözünü anlat',a:'Hatço abla mı dedi? O Cemil\'dir! Anası her gün yolunu gözlüyor; şehre gitse haber verirdi o çocuk.',card:'ana'}],
 [{id:'ses',q:'Kuyudaki ses ne?',a:'Rüzgâr, rüzgâr! Boş kuyuda uğuldar. Ben bu köyde kırk yıl bekçilik yaptım.',card:'ruzgar'},
  {id:'gece',q:'Gece kimi gördün?',a:'Değirmenci Rıza geceleri hâlâ dolaşıyor. Lanet tam geçmedi bence.',card:'riza'},
  {id:'kurek',need:'cizelge',q:'Eski kuyunun başında kimi gördün?',a:'Gece yarısı biri elinde kürekle eski kuyuya gidiyordu. Yüzünü görmedim ama başındaki fes… muhtarın fesiydi.',card:'kurek'}]];
let lastSaid=null;
function talk(i){const s=S();const tp=TALK[i].filter(t=>!t.need||s.cards[t.need]);
 E.overlay(`<h2>${TP[i]}</h2>${lastSaid&&lastSaid[0]===i?`<p class="talkq">"${lastSaid[1]}"</p>`:'<p class="muted">Ne sormak istersin?</p>'}
<div class="menu">${tp.map(t=>{const k=i+':'+t.id,done=s.st.asked[k];return `<button class="btn ${done?'':'amb'}" data-k="ask:${k}">${t.q}${done?'<small>Soruldu</small>':t.need?'<small>Yeni: elindeki kanıtla açıldı</small>':''}</button>`}).join('')}</div>
<div class="row" style="margin-top:12px">${TP.map((n,j)=>j===i?'':`<button class="btn" data-k="talk:${j}">${n}</button>`).join('')}<button class="btn pri" data-k="close">Kapat</button></div>`)}
function ask(b){const [i,id]=b.split(':');const t=TALK[+i].find(x=>x.id===id);S().st.asked[b]=1;lastSaid=[+i,t.a];SFX.page();talk(+i);if(t.card)E.card(t.card)}

EK.add({
 id:'vaka2',title:'Vaka 2 · Kuyudaki Ses',start:'map',scenes,
 thumb:`<rect width="80" height="80" fill="#0b3a34"/><circle cx="18" cy="16" r="7" fill="#f6eed4"/><path d="M0 60 Q40 52 80 62 V80 H0Z" fill="#04110e"/><path d="M26 62 L27 46 Q40 43 53 46 L54 62Z" fill="#142a26" stroke="#7fe0b8" stroke-width="1"/><path d="M30 46 V30 M50 46 V30 M24 32 L40 22 L56 32" stroke="#04110e" stroke-width="3" fill="none"/><path d="M62 72 q2 -14 0 -22 M68 74 q-1 -16 2 -26 M8 74 q1 -12 -2 -20" stroke="#04110e" stroke-width="2" fill="none"/><text x="40" y="76" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="9" fill="#9fe0c8">su… su…</text>`,
 blurb:`Kuyucu Hatice'nin kuyusundan bir ses yükseliyor: "Su… su…" Çırağı Cemil iki gündür yok. Dinleme borusuyla sesin peşine düş.`,
 region:'Sazlık ve eski kuyular',color:'#7fe0b8',
 badges:[{id:'kanal',n:'Sesin İzinde',d:'Kanallarda hiç çıkmaza girmeden Cemil\'e ulaş.',g:'su',t:s=>!s.st.deads}],
 // Geliştirme sürecinde bütün vakalar açık. Kilit için: requires:'vaka1'
 fragments:['m1','m2','m3','boru','anahtar','yanki','mesaj','kanal','cizelge'],
 PL:LOC,puzzles:['hkuyu','eski','konak','cesme','sazlik','q1','q2','q3','kanal'],
 runes:[],letterFr:['m1','m2','m3'],letterTitle:"Cemil'in notları",
 cards:CARDS_,questions:QUESTIONS,
 startLenses:['mavi','kirmizi'],
 tools:{boru:{name:'Dinleme borusu',desc:'Fenerini gezdir: sesin kaynağına yaklaştıkça ses yükselir, sol üstteki gösterge dolar.'}},
 onLetter:()=>E.card('notlar'),
 fixState:s=>{s.st.asked=s.st.asked||{}},
 lenses:{mavi:{name:'Mavi cam',desc:'Mavi ışık sudaki ve mürekkepteki gizli şeyleri gösterir.'},kirmizi:{name:'Kırmızı cam',desc:'Kırmızı ışık kan, pas ve bakırı gösterir.'}},
 inkLens:'mavi',oilRate:.17,oilPanelAt:70,
 soundKey:s=>(s.st.water>=6?'h':'')+(s.done.kanal?'k':'')+(s.fr.anahtar?'a':''),
 secrets:{kedi:{name:'Çatıdaki kedi',msg:'Hatice\'nin kedisi bütün gece kuyuyu izliyormuş.'},para:{name:'Kırmızı ışıkta bakır',msg:'Kırmızı ışıkta toprağın altında parlayan bakır paralar.'},
  leylek:{name:'Leylek yuvası',msg:'Konağın bacasında uyuyan bir leylek.'},kayik:{name:'Batık kayık',msg:'Mavi ışıkta suyun dibinde eski bir kayık: +1 ateş böceği.',reward:s=>s.ff+=1}},
 ranks:[[1500,'Efsane Fenerci'],[1000,'Usta Fenerci'],[-1e9,'Çırak Fenerci']],
 endText:'Cemil anasına kavuştu, Hatice\'nin kuyusu sustu. Muhtar köy meclisine hesap verecek.',
 teaser:'Bakır paraların üstünde tuhaf harfler var. Hiçbiri alfabede yok… "Kayıp Harfler" yakında.',
 opening:[{art:`<rect width="300" height="170" fill="#0e2a2a"/><circle cx="60" cy="38" r="14" fill="#e8fff4"/><path d="M0 170 V128 H300 V170Z" fill="#06181a"/>${[20,40,60,240,262,284].map((x,i)=>`<path d="M${x} 132 Q${x+(i%2?6:-6)} 100 ${x+2} 80" stroke="#1a4a3a" stroke-width="3" fill="none"/>`).join('')}<g transform="translate(150,128)"><ellipse cy="0" rx="46" ry="12" fill="#1a3a36" stroke="#7fe0b8"/><path d="M-46 0 V-30 H46 V0" fill="#24443e"/><ellipse cy="-30" rx="46" ry="12" fill="#06181a" stroke="#7fe0b8"/><path d="M-40 -30 V-80 H40 V-30" stroke="#4a3020" stroke-width="4" fill="none"/><path d="M-44 -80 H44" stroke="#4a3020" stroke-width="5"/></g><text x="150" y="70" text-anchor="middle" fill="#7fe0b8" font-size="14" font-family="Georgia" font-style="italic">"Su… su…"</text>`,t:'Kuyucu <b>Hatice</b>\'nin kuyusundan iki gecedir bir ses yükseliyor: <i>"Su… su…"</i> Köylüler cin diyor.'},
 {art:`<rect width="300" height="170" fill="#123a34"/><rect y="120" width="300" height="50" fill="#06181a"/><g transform="translate(110,120)"><path d="M-18 0 Q-22 -46 -10 -62 Q0 -70 10 -62 Q22 -46 18 0Z" fill="#06181a" stroke="#7fe0b8"/><circle cy="-76" r="11" fill="#06181a" stroke="#7fe0b8"/></g><g transform="translate(200,90) rotate(-20)"><path d="M-30 6 L20 -4 Q34 -8 38 4 Q34 14 20 10 L-30 12Z" fill="#c9a46a" stroke="#ffe8b0"/><circle cx="36" cy="4" r="12" fill="#c9a46a" opacity=".3"/></g><text x="230" y="50" fill="#9ff3d0" font-size="18" font-family="Georgia">♪</text>`,t:'Hatice\'nin çırağı Cemil iki gündür yok. Bu vakada elinde bir <b>Dinleme borusu</b> var: fenerini gezdirerek sesin nereden geldiğini bulursun. Kulaklıkla daha iyi.'}],
 next:'Kayıp Harfler',
 intro:`<h2>Kuyudaki Ses</h2><p>Kuyucu Hatice'nin kuyusundan iki gecedir bir ses yükseliyor: <i>"Su… su…"</i> Köylüler cin diyor. Hatice'nin çırağı Cemil iki gündür ortada yok; Muhtar "şehre gitti" diyor.</p><p>Bu vakada <b>Dinleme borusu</b> var: fenerini gezdirerek sesin nereden geldiğini bulursun. Kulaklıkla daha iyi.</p>`,
 generate(R,lv='normal'){const o={};o.well=R.pick(WELLS);
  const dv=R.shuffle({kolay:[1.0,1.6,2.2,2.8,3.4],normal:[1.0,1.4,1.8,2.2,2.6],usta:[1.2,1.45,1.7,1.95,2.2]}[lv]);o.dep={hatice:dv[0],[o.well]:dv[0]};WELLS.filter(k=>k!==o.well).forEach((k,i)=>o.dep[k]=dv[i+1]);
  o.shift=3+R.int(24);
  if(lv==='kolay')o.ko={r:1+R.int(3),m:0};else do{o.ko={r:R.int(4),m:R.int(2)}}while(o.ko.r===0&&!o.ko.m);
  genGrid(R,o,{kolay:3,normal:4,usta:5}[lv]);
  o.route=rng(0,{kolay:3,normal:4,usta:6}[lv]).map(()=>R.int(3));
  do{o.ltrOrd=R.shuffle([0,1,2])}while(o.ltrOrd.join()==='0,1,2');do{o.ltrFlip=[0,1,2].map(()=>R.int(2))}while(!o.ltrFlip.some(Boolean));
  Object.assign(o,{kolay:{ink:9,vr:360,ww:2,easy:1},normal:{ink:7,vr:300,ww:2},usta:{ink:5,vr:240,ww:3,hide:1,fixed:1,decoy:1}}[lv]);
  return o},
 freshState:o=>({dep:{},sh:0,ko:{...o.ko},g:Array((o.n||4)**2).fill(0),cut:{},ink:0,j:0,water:0,dead:-1,asked:{}}),
 letter:()=>['"Muhtar beni gece yarısı eski kuyuya yolladı, \'kimseye söyleme\' dedi."','"Kazdıkça bakır paralar çıktı. Hepsini muhtara verdim."','"Altımdan su sesi geliyor, toprak oynuyor. Korkuyorum."'],
 ink:()=>'Kaybolursam sesimi takip et, suyun sesini değil.',
 evidence:(o,s)=>`<h3>Ölçümler</h3><p>${o.hide&&s.st.dep.hatice!=null?'Usta seviyede ölçümler deftere yazılmaz.':s.st.dep.hatice!=null?`Hatice'nin kuyusu: ${s.st.dep.hatice.toFixed(1)} sn. `+WELLS.filter(k=>s.st.dep[k]!=null).map(k=>`${WN[k]}: ${s.st.dep[k].toFixed(1)} sn`).join(' · '):'<span class="muted">Henüz ölçüm yok.</span>'}</p>
<h3>Taştaki mesaj</h3><p>${s.done.eski?`<i>${plainMsg(o).join(' ')}</i>`:'<span class="muted">Henüz okunmadı.</span>'}</p>`,
 hints:{hkuyu:o=>`Taşın suya düşme süresi derinliği söyler. Önce Hatice'nin kuyusuna, sonra borulara taş at ve çubukları karşılaştır. Bir kuyuyu eleyeyim: ses ${WN[WELLS.find(k=>k!==o.well)]} kuyusundan gelmiyor.`,
  eski:'Tahtadaki son kelime imza olmalı: CEMİL. Halkayı, son kelime CEMİL okunana kadar çevir.',
  konak:'Kâğıttaki halkalar kuyuların yeri; köşedeki küçük üçgen kâğıdın üst kenarını gösterir. Üçgen yukarıda, solda olmalı. Gerekirse ters çevir.',
  cesme:o=>{const p=rng(1,o.n||4).find(i=>!o.clues.some(c=>c.t==='is'&&c.p===i))||1;return `Muhtarın yerini kimse söylemiyor: önce diğer üç kişiyi yerleştir, Muhtar boş kalan yere gider. Bir bilgi: ${PPL[p]} ${LDI[o.sol[p]]}.`},
  sazlik:'Silgi kelimenin sonundaki eki siler. İşe yarayan kökler: kuyu ve anahtar. Anahtar suyun altında, mavi ışıkta görünür. Sazlık ve kurbağacık mürekkebini boşa harcar.',
  pano:'Ses sorusu için Cemil\'i gösteren iki kart seç: taştaki şifre, "Hatço abla", borudan gelen ses. Kuyu sorusu için derinlik ölçümü, şifre ya da kanal haritası. Saklayan kişi için çizelge, çamurlu paralar, Cemil\'in notları. Cin, rüzgâr ve vantrilok hikâyeleri seni yanıltmak için orada. Haritada dinleme borusuyla kuyuların üstünde fenerini gezdirmeyi unutma.',
  kanal:o=>`Fenerini her ağzın önünde gezdir: Cemil'in sesi doğru ağızdan gelir, ses göstergesi orada dolar. Bu kavşakta doğru ağız: ${['sol','orta','sağ'][o.route[S().st.j]||0]}.`},
 onEnter:n=>{const s=S();if(n==='hkuyu'&&!s.tools.boru){s.fr.boru=1;setTimeout(()=>{E.gainTool('boru');E.hud()},900)}},
 actions:{drop:dropStone,pickwell:pickWell,rot:b=>rotWheel(+b),read:()=>readMsg(),readw:readMsg,kr:()=>konakMove('r'),km:()=>konakMove('m'),
  gc:gcell,gcheck,gclear:()=>{const N=P().n||4;S().st.g=Array(N*N).fill(0);E.render()},
  sil:erase,ink:inkRefill,kx:b=>junction(+b),
  descend:()=>{if(!qsDone())return;E.go('kanal');setTimeout(()=>E.toast('İpe tutunup kuyuya indin. Aşağıda dizine kadar su var…'),600)},
  talk:b=>talk(+b),ask}
});
})();
