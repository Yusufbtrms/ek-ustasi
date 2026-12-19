// Vaka 4: Gölge Tiyatrosu. Göl kıyısındaki panayır: açık kehribar, şeftali ve krem tonları.
// Harita koca bir aydınlık perde: yerler perdedeki gölge siluetleri, çözülünce renkli tasvire dönüşür.
// Her yere girerken tiyatro perdesi açılır. Bu vakada fener ışık kaynağıdır: gölgeler fenere göre oynar.
(()=>{
const E=EK,SFX=E.SFX;
const S=()=>E.S,P=()=>E.P;
const SH='#2a1608',CREAM='#fff2d0',WOOD='#6a4028',GOLD='#ffd890',RED='#b8403a';
const TINT=['#e0503a','#2aa08a','#e8a830','#5a70d0','#c050a0'];
const up=s=>s.toLocaleUpperCase('tr');
const rng=(a,b)=>Array.from({length:b-a},(_,i)=>a+i);
const CHECK='M-7 0 L-2 6 L8 -6';
const sky=`<rect width="600" height="800" fill="url(#sky)"/>`;

// ---------- saklanma yerleri ----------
const HIDES=['vagon','ambar','dolap','kayik'];
const HN={vagon:'Kumpanya vagonu',ambar:'Saman ambarı',dolap:'Dönme dolap',kayik:'Kayıkhane'};
const HDIR={vagon:'kumpanya vagonlarına',ambar:'saman ambarına',dolap:'dönme dolaba',kayik:'göl kenarındaki kayıkhaneye'};
const HROOT={vagon:'vagon',ambar:'ambar',dolap:'dolap',kayik:'kayık'};
const HW={vagon:[['vagon','da'],['vagon','lar','da'],['vagon','lar','da','ki']],ambar:[['ambar','da'],['ambar','lar','dan'],['ambar','lar','ımız','dan']],
 dolap:[['dolap','ta'],['dolap','lar','da'],['dolap','lar','ımız','da']],kayik:[['kayık','ta'],['kayık','çı','lar'],['kayık','çı','lar','dan']]};

// ---------- falcı: ek soyma ----------
const FW2=[['perde','ci','ler'],['fener','ci','nin'],['kukla','cı','lık'],['gölge','ler','imiz'],['at','lı','lar'],['kalem','lik','te'],['oyuncak','çı','dan']];
const FW3=[['kitap','çı','lar','dan'],['göz','lük','çü','ye'],['ev','ler','imiz','den'],['çadır','lar','da','ki'],['yol','cu','lar','a'],['şeker','ci','ler','den']];
function mean(x){const M=[[['lar','ler'],'çoğul'],[['da','de','ta','te'],'bulunma: nerede?'],[['dan','den','tan','ten'],'ayrılma: nereden?'],[['a','e','ya','ye'],'yönelme: nereye?'],[['nin','nın','in','ın'],'ilgi: kimin?'],[['ki'],'aitlik'],[['cı','ci','cu','cü','çı','çi','çu','çü'],'meslek'],[['lık','lik','luk','lük'],'iş, eşya'],[['lı','li','lu','lü'],'sahiplik'],[['imiz','ımız'],'bizim']];return (M.find(m=>m[0].includes(x))||[0,''])[1]}

// ---------- son oyun: cümle ekleri ----------
const SENT=[{p:'Ağa eşyaları',r:'atlıkarınca',a:'ya',b:['a','e','ya','ye'],q:'sakladı.'},{p:'Anahtar her gece',r:'kemer',a:'de',b:['da','de','ta','te'],q:'asılıydı.'},
 {p:'Çalınan saat',r:'sepet',a:'ten',b:['dan','den','tan','ten'],q:'çıktı.'},{p:'Bekir',r:'perde',a:'nin',b:['ın','in','nın','nin'],q:'arkasından gerçeği anlattı.'},
 {p:'Ağa korkup',r:'göl',a:'e',b:['a','e','ya','ye'],q:'doğru kaçtı.'},{p:'Bütün ganimet',r:'atlıkarınca',a:'da',b:['da','de','ta','te'],q:'saklıydı.'}];

// ---------- çizim ----------
const horse=(x,y,s=1,f=SH,r=0)=>`<g transform="translate(${x},${y}) rotate(${r}) scale(${s})" fill="${f}"><path d="M-15 4 Q-14 -6 -4 -7 L6 -7 L10 -16 L15 -15 L17 -10 L12 -8 L11 3 Z"/><path d="M-12 3 V13 M-5 3 V13 M5 3 V13 M10 3 V13" stroke="${f}" stroke-width="2.2"/><path d="M0 -20 V22" stroke="${GOLD}" stroke-width="1.5" opacity=".8"/></g>`;
// kukla (tasvir): f={h şapka 0-2, n burun 0-1, i eşya 0-2, b sakal 0-1, d yön 0-1}
function pup(f,x,y,s,fill,stroke,flip){const sx=((f.d?-1:1)*(flip?-1:1))*s,A=`stroke="${fill}" fill="none"`;
 return `<g transform="translate(${x},${y}) scale(${sx},${s})" fill="${fill}" stroke="${stroke}" stroke-width="1.4" stroke-linejoin="round"><path d="M0 58 V96" stroke-width="2.5"/><path d="M-20 58 L-14 4 Q0 -6 14 4 L20 58Z"/><rect x="-5" y="-12" width="10" height="10"/><circle cx="0" cy="-22" r="13"/>
${f.n?'<path d="M10 -27 L28 -20 L10 -15Z"/>':'<path d="M11 -25 L17 -21 L11 -17Z"/>'}${f.h===1?'<path d="M-10 -32 L-8 -54 H8 L10 -32Z"/>':f.h===2?'<ellipse cx="0" cy="-33" rx="23" ry="5"/><rect x="-9" y="-49" width="18" height="16" rx="3"/>':''}${f.b?'<path d="M4 -12 Q16 -4 8 12 Q2 0 -7 -10Z"/>':''}
<path d="M8 6 L24 16 L28 13" ${A} stroke-width="6"/>${f.i===1?`<path d="M27 13 L34 66" ${A} stroke-width="4"/>`:f.i===2?`<path d="M28 13 L33 -2" ${A} stroke-width="3"/><rect x="27" y="-2" width="15" height="17" rx="3"/>`:''}</g>`}
function person(k,x,y,s=1,glow){const st=`stroke="${glow||'#ffd8a0'}" stroke-width="1.2"`;
 const head={bekir:`<path d="M-17 -108 Q0 -126 17 -108 Q14 -100 -14 -100Z" fill="${SH}" ${st}/><path d="M6 -92 Q14 -76 4 -66 Q-2 -80 -8 -88Z" fill="${SH}"/>`,
  mert:`<path d="M-16 -110 Q0 -122 16 -110 L24 -106 H-16Z" fill="${SH}"/>`,
  gulsum:`<path d="M-18 -96 Q-20 -124 0 -124 Q20 -124 18 -96 L24 -60 H-24Z" fill="${SH}" ${st}/>${[-12,-4,4,12].map(x=>`<circle cx="${x}" cy="-104" r="2.4" fill="${GOLD}"/>`).join('')}`,
  kadri:`<path d="M-11 -112 L-9 -130 H9 L11 -112Z" fill="#8a2020" ${st}/><path d="M-4 -92 Q-16 -86 -20 -94 M4 -92 Q16 -86 20 -94" stroke="${SH}" stroke-width="4" fill="none"/>`,
  leyla:`<circle cx="-10" cy="-114" r="8" fill="${SH}"/><path d="M-60 -40 H60" stroke="${WOOD}" stroke-width="3"/>`}[k]||'';
 const w=k==='kadri'?34:24;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-${w} 0 Q-${w+6} -60 -14 -84 Q0 -94 14 -84 Q${w+6} -60 ${w} 0Z" fill="${SH}" ${st}/><circle cx="0" cy="-100" r="15" fill="${SH}" ${st}/>${head}</g>`}
const bunting=(y,s=0)=>{let o=`<path d="M-10 ${y} Q150 ${y+30} 300 ${y} T610 ${y}" stroke="${SH}" stroke-width="1.2" fill="none" opacity=".7"/>`;for(let i=0;i<16;i++){const x=10+i*38,yy=y+Math.sin((x/600)*Math.PI*2)*-6+14*Math.sin(x/600*Math.PI);o+=`<path d="M${x-9} ${yy} L${x+9} ${yy} L${x} ${yy+18}Z" fill="${TINT[(i+s)%5]}" opacity=".85"/>`}return o};
const OILART=(x,y)=>`<g transform="translate(${x},${y})"><path d="M-12 8 Q-14 -6 0 -8 Q14 -6 12 8Z" fill="#5a4020" stroke="#ffcf6b" stroke-width="1"/><path d="M10 -2 L22 -8" stroke="#ffcf6b" stroke-width="3" stroke-linecap="round"/><circle cx="23" cy="-9" r="3" fill="#ffcf6b" filter="url(#gl)"/></g>`;
const tile=(x,y,w,h,ch,o={})=>`<g${o.k?` data-k="${o.k}" style="cursor:pointer"`:''}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${o.bg||'#fff2d0'}" stroke="${o.st||'#8a5a2a'}" stroke-width="${o.sw||1.3}"/><text x="${x+w/2}" y="${y+h/2+(o.fs||22)*.36}" text-anchor="middle" font-family="${o.ff||'Cinzel,serif'}" font-weight="700" font-size="${o.fs||22}" fill="${o.c||'#3a2410'}">${ch}</text></g>`;
const back=`<button class="btn" data-k="go:map">Panayıra dön</button>`;
const screen=(x,y,w,h)=>`<rect x="${x-10}" y="${y-10}" width="${w+20}" height="${h+20}" rx="4" fill="${WOOD}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${CREAM}"/><ellipse cx="${x+w/2}" cy="${y+h/2}" rx="${w*.45}" ry="${h*.42}" fill="#ffd890" opacity=".45"/>`;

// ---------- harita: aydınlık perde ve gölge siluetleri ----------
const LOC=[['perde','Perde arkası',300,350],['falci','Falcı çadırı',150,235],['karinca','Atlıkarınca',450,235],['ayna','Aynalı çadır',150,500],['sandik','Kukla sandığı',450,500]];
const allDone=()=>LOC.every(l=>S().done[l[0]]);
const qsDone=()=>{const d=S().done;return d.q1&&d.q2&&d.q3};
function sil(k,x,y,done,i){const f=done?TINT[i]:SH,op=done?.75:.92,st=done?SH:'none',hole=`fill="${CREAM}"`;let g='';
 if(k==='falci')g=`<path d="M-62 52 L-4 -50 L4 -50 L62 52Z"/><path d="M0 -50 V-68" stroke="${SH}" stroke-width="3"/><path d="M0 -68 L18 -62 L0 -56Z"/><path d="M-16 52 Q0 14 16 52Z" ${hole}/><path d="M-30 20 a6 6 0 1 0 8 -8 a5 5 0 1 1 -8 8Z" ${hole}/>`;
 else if(k==='karinca')g=`<path d="M-68 -14 L0 -60 L68 -14Z"/><rect x="-64" y="-14" width="128" height="8"/><path d="M-46 -6 V40 M0 -6 V40 M46 -6 V40" stroke="${f}" stroke-width="3"/><rect x="-68" y="44" width="136" height="9"/>`+horse(-46,22,1,f)+horse(0,28,1,f)+horse(46,18,1,f);
 else if(k==='ayna')g=`<path d="M-60 52 V-18 L0 -54 L60 -18 V52Z"/><path d="M-32 6 l12 -16 l12 16 l-12 16Z M8 6 l12 -16 l12 16 l-12 16Z" ${hole}/><path d="M-10 52 V30 H10 V52Z" ${hole}/>`;
 else if(k==='sandik')g=`<rect x="-58" y="-4" width="116" height="56" rx="4"/><path d="M-58 -4 Q0 -36 58 -4Z" transform="rotate(-14 -58 -4)"/><path d="M-40 18 H40" stroke="${CREAM}" stroke-width="3"/>`+pup({h:1,n:1,i:0,b:0,d:0},18,-44,.55,f,st);
 else g=pup({h:2,n:1,i:2,b:1,d:0},-24,-40,.8,f,st)+pup({h:1,n:0,i:1,b:0,d:1},30,-36,.75,f,st);
 return `<g data-k="go:${k}" style="cursor:pointer"><rect x="${x-80}" y="${y-80}" width="160" height="160" fill="transparent"/><g transform="translate(${x},${y})" fill="${f}" opacity="${op}" stroke="${st}" stroke-width="1.5">${g}</g>${done?`<circle cx="${x+58}" cy="${y-58}" r="13" fill="${SH}"/><path d="${CHECK}" transform="translate(${x+58},${y-58}) scale(.8)" stroke="#9ff3d0" stroke-width="2.6" fill="none"/>`:''}</g>`}
function lbl(n,x,y,done){return `<text x="${x}" y="${y+80}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="18" fill="${SH}" opacity="${done?.55:.9}">${n}</text>`}

// ---------- perde arkası: gölge hizalama ----------
function frags(o){return o.fr.map(f=>{const [lx,ly]=E.L,dx=lx-o.L[0],dy=ly-o.L[1];return [f.x+f.kx*dx,f.y+f.ky*dy]})}
function perdeDraw(){const s=S(),o=P().pd,done=s.done.perde,[lx,ly]=E.L,d=done?0:Math.hypot(lx-o.L[0],ly-o.L[1]),op=done?1:.25+.7*Math.max(0,1-d/230);
 const pos=done?o.fr.map(f=>[f.x,f.y]):frags(o);
 return o.fr.map((f,i)=>`<text x="${pos[i][0].toFixed(1)}" y="${pos[i][1].toFixed(1)}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="40" fill="${SH}" opacity="${op.toFixed(2)}">${f.c}</text>`).join('')}
let holdT=null;
function perdeLamp(lx,ly){const g=document.getElementById('pfr');if(!g)return;g.innerHTML=perdeDraw();const s=S(),o=P().pd;if(s.done.perde||holdT)return;
 if(Math.hypot(lx-o.L[0],ly-o.L[1])<o.tol)holdT=setTimeout(()=>{holdT=null;const [x,y]=E.L;if(S().scene==='perde'&&!S().done.perde&&Math.hypot(x-o.L[0],y-o.L[1])<o.tol*1.3)perdeSolve()},450)}
function perdeSolve(){const s=S();s.done.perde=1;E.pts(100,300,280);E.gain(['m1'],"Gölgeler birleşti! Bir not parçası Defter'e eklendi.");E.card('perde',1);E.render()}

// ---------- atlıkarınca ----------
function kLever(j){const s=S(),o=P().kr;if(s.done.karinca)return;o.lev[j].forEach(i=>s.st.kr[i]=(s.st.kr[i]+1)%8);SFX.click();
 if(s.st.kr.every(v=>v===0)){s.done.karinca=1;E.pts(100,300,340);E.gain(['m2'],"Bütün altın atlar çanın altında! Atlıkarıncanın göbeği açıldı.");E.card('ganimet',1);setTimeout(()=>E.render(),50)}else E.renderUI()}

// ---------- aynalı çadır ----------
function trace(a,cfg){const N=a.N;let r=a.r0,c=-1,dr=0,dc=1,hits=0;const pts=[[r,c]];for(let s=0;s<200;s++){r+=dr;c+=dc;
 if(r<0||r>=N||c<0||c>=N){pts.push([r,c]);return{exit:r<0?'t'+c:r>=N?'b'+c:c<0?'l'+r:'r'+r,pts,hits}}
 const id=r*N+c;if(a.blk.includes(id)){pts.push([r,c]);return{exit:null,pts,hits}}const mi=a.mir.indexOf(id);if(mi>=0){hits++;pts.push([r,c]);if(cfg[mi]===0)[dr,dc]=[-dc,-dr];else[dr,dc]=[dc,dr]}}return{exit:null,pts,hits}}
const aGeo=a=>{const cs=Math.min(84,440/a.N);return{cs,gx:300-a.N*cs/2,gy:236}};
const exitXY=(a,e)=>{const {cs,gx,gy}=aGeo(a),k=e[0],i=+e.slice(1),N=a.N;return k==='t'?[gx+(i+.5)*cs,gy-cs*.5]:k==='b'?[gx+(i+.5)*cs,gy+N*cs+cs*.5]:k==='l'?[gx-cs*.5,gy+(i+.5)*cs]:[gx+N*cs+cs*.5,gy+(i+.5)*cs]};
function aTap(i){const s=S(),a=P().ay;if(s.done.ayna)return;s.st.ac[i]=1-s.st.ac[i];s.st.amv++;SFX.click();
 if(trace(a,s.st.ac).exit===a.exit){s.done.ayna=1;E.pts(100,300,400);E.gain(['m3'],"Işık gizli aynaya ulaştı! Arkasında bir not parçası.");E.card('not',1);setTimeout(()=>E.render(),50)}else E.renderUI()}

// ---------- kukla sandığı ----------
function kPick(i){const s=S(),o=P(),R=o.kk[s.st.kq];if(s.done.sandik||s.st.kbad.includes(+i))return;
 if(+i===R.ans){SFX.good();s.st.kq++;s.st.kbad=[];if(s.st.kq>=o.kk.length){s.done.sandik=1;E.pts(100,300,400);E.gain(['tasvir'],'Bütün gölgelerin kuklası bulundu.');E.card('tasvir',1);E.render();return}E.toast('Doğru kukla!');E.renderUI()}
 else{SFX.bad();E.pts(-15,300,560);s.st.kmiss++;if(o.easy)s.st.kbad.push(+i);E.toast(o.usta?'Bu kukla değil. Perdenin arkasındasın, unutma.':'Gölgeye bir daha bak: şapka, burun, sakal, elindeki.');E.renderUI()}}

// ---------- falcı ----------
function fTap(j){const s=S(),o=P(),W=o.fw[s.st.fq];if(s.done.falci||!W)return;const left=W.length-1-s.st.fp,bd=W.slice(0,left).join('').length;
 if(+j===bd){SFX.stamp();s.st.fp++;s.st.fbad=null;if(s.st.fp>=W.length-1){SFX.good();E.toast(`Kök: ${up(W[0])}`);s.st.fdone.push(W[0]);s.st.fq++;s.st.fp=0;
   if(s.st.fq>=o.fw.length){s.done.falci=1;E.pts(100,300,300);E.gain(['fal'],'Fal açıldı!');E.card('fal',1);E.render();return}}E.renderUI()}
 else{SFX.bad();E.pts(-15,300,300);if(o.easy)s.st.fbad=bd;E.toast(o.easy?'Sarı harften kes.':'Ek orada başlamıyor. Sondaki eki bul.');E.renderUI()}}

// ---------- son oyun ----------
function oPick(b){const s=S(),o=P(),L=o.ol[s.st.oq];if(s.done.oyun||!L)return;
 if(b===L.a){SFX.good();s.st.oq++;E.toast(`${up(L.r+L.a)}: doğru!`);if(s.st.oq>=o.ol.length){s.done.oyun=1;E.pts(100,300,300);E.render();setTimeout(()=>E.go('son'),1600);return}E.renderUI()}
 else{SFX.bad();E.pts(-15,300,560);s.st.omiss++;E.toast(`"${up(L.r+b)}" olmaz. Kökün sonuna bak.`);E.renderUI()}}

const scenes={
 map:{dark:.12,sky:['#f2a560','#f9cf8c','#fff0c8'],
  hid:()=>[{id:'iz',card:'iz',x:300,y:700,kind:'card',lens:'kirmizi',art:`<g transform="translate(300,700)" fill="#ff8a5a">${[[-30,6],[-10,-4],[10,6],[30,-4]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="5" ry="9" transform="rotate(70 ${x} ${y})"/>`).join('')}</g>`},
   {id:'balon',x:572,y:300,kind:'secret',art:`<g transform="translate(572,300)"><ellipse rx="14" ry="17" fill="#e0503a"/><path d="M0 17 Q-4 30 2 44" stroke="${SH}" fill="none"/></g>`},{id:'yag1',x:40,y:756,kind:'oil',art:OILART(40,756)}],
  sound:()=>({wind:[700,.015],drone:[146.8,220],ev:[['laterna',9,16],['clap',14,26]]}),
  art:()=>{let s=sky+`<circle cx="300" cy="100" r="120" fill="#fff" opacity=".18"/>`+bunting(50)+screen(40,110,520,540)+`<path d="M30 100 H570" stroke="${RED}" stroke-width="14"/><path d="M30 100 Q60 200 36 660 H30Z M570 100 Q540 200 564 660 H570Z" fill="${RED}"/>`;
   s+=`<rect x="0" y="660" width="600" height="140" fill="#c8804a"/>`;for(let i=0;i<14;i++){const x=10+i*45,h=26+(i*37%14);s+=`<circle cx="${x}" cy="${712-h/3}" r="${15+i%3*2}" fill="${SH}"/><path d="M${x-24} 800 Q${x-22} ${740-h/3} ${x} ${730-h/3} Q${x+22} ${740-h/3} ${x+24} 800Z" fill="${SH}"/>`}
   return s},
  ui:()=>{const s=S();let o=LOC.map(([k,n,x,y],i)=>sil(k,x,y,s.done[k],i)+lbl(n,x,y,s.done[k])).join('');
   if(qsDone())o+=`<g data-k="hideout" style="cursor:pointer" class="bob"><rect x="130" y="598" width="340" height="50" rx="10" fill="${SH}" stroke="${GOLD}" stroke-width="2"/><text x="300" y="626" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="20" fill="${GOLD}" dy="2">${HN[P().hide]}: Bekir orada</text></g>`;
   return o},
  panel:()=>{const s=S(),n=LOC.filter(l=>s.done[l[0]]).length;
   const t=qsDone()?`Üç çıkarım tamam. Hayalî Bekir <b>${HN[P().hide].toLocaleLowerCase('tr')}</b> içinde saklanıyor. Perdenin altındaki yazıya dokun.`:
    allDone()?"Panayırın bütün sırlarını topladın. <b>Pano</b>'yu aç: perdenin arkasında kim oynuyor, hırsız kim, Bekir nerede? Kanıtın eksikse panayırdakilerle konuş.":
    'Panayırın ortasındaki dev perdede gölgeler oynuyor. Gitmek istediğin yerin gölgesine dokun; çözdüğün yerler renkli tasvire dönüşür.';
   return `<h2>Göl kıyısı panayırı</h2><p>${t}</p><p class="muted">${n}/5 yer çözüldü · Perdenin önü aydınlık; fener burada gölgeleri oynatır.</p><div class="row">${TP.map((p,i)=>`<button class="btn amb" data-k="talk:${i}">${p}</button>`).join('')}</div><div class="row" style="margin-top:8px"><button class="btn amb" data-k="board">Panoyu aç</button><button class="btn" data-k="book">Defteri aç</button>${s.oil<70?`<button class="btn" data-k="refill"${s.ff<1?' disabled':''}>Yağ doldur (1 ateş böceği)</button>`:''}</div>`}},

 perde:{dark:.3,sky:['#3a2414','#5a3820','#7a4a28'],
  sound:()=>({drone:[110,164.8],ev:[['creak',6,12],['laterna',18,30]]}),
  hid:()=>[{id:'yag2',x:540,y:740,kind:'oil',art:OILART(540,740)}],
  art:()=>{let s=sky+screen(40,110,520,320);for(let i=0;i<7;i++)s+=`<path d="M${80+i*72} 470 V560" stroke="${WOOD}" stroke-width="3"/>`;
   s+=`<rect x="40" y="462" width="520" height="12" fill="${WOOD}"/><rect x="0" y="600" width="600" height="200" fill="#4a2c18"/>`;
   s+=pup({h:1,n:1,i:1,b:0,d:0},110,500,.5,'#c8804a',SH)+pup({h:2,n:0,i:0,b:1,d:1},490,500,.5,'#c8804a',SH);return s},
  onLamp:perdeLamp,
  ui:()=>`<g id="pfr">${perdeDraw()}</g>`+(S().done.perde?'':`<text x="300" y="580" text-anchor="middle" font-family="Inter" font-size="16" fill="#ffe8c0">Feneri perdenin altında gezdir · harfler netleşince bekle</text>`),
  panel:()=>{const s=S(),o=P().pd;return s.done.perde?`<h2>Perde arkası</h2><p>Kesik harfler hizalandı, perdede bir yazı belirdi: <b>${o.phrase}</b>. Gece oyununu kim oynatıyorsa seyirciye bunu söylemek istemiş.</p><div class="row">${back}</div>`:
   `<h2>Perde arkası</h2><p>Gece oyunundan kalan kesik harfler sırıklarda asılı. Her biri perdeye farklı uzaklıkta; fenerin yerine göre gölgeleri başka yere düşüyor. Feneri gezdir: hepsi <b>tek bir noktada</b> birleşip yazıya dönüşür.</p>${o.easy?'<p class="muted">Gölgeler netleştikçe yaklaşıyorsun.</p>':''}<div class="row">${E.hintBtn('perde')}${back}</div>`}},

 falci:{dark:.25,sky:['#1e5a5a','#5aa898','#f0e0b0'],
  sound:()=>({drone:[98,146.8,196],ev:[['bell',10,18],['tick',3,6]]}),
  art:()=>{let s=sky+`<path d="M0 0 L300 -40 L600 0 V800 H0Z" fill="#0e3a3a" opacity=".35"/>`;for(let i=0;i<9;i++)s+=`<path d="M${i*75} 0 Q${i*75+37} 120 ${i*75+75} 0" fill="none" stroke="${GOLD}" stroke-width="1" opacity=".35"/>`;
   s+=`<ellipse cx="300" cy="700" rx="300" ry="90" fill="#0e3a3a"/><circle cx="300" cy="640" r="38" fill="#c8f0ff" opacity=".35" stroke="${GOLD}"/>`+person('gulsum',90,800,1.1,'#9ff3d0');return s},
  ui:()=>{const s=S(),o=P(),st=s.st,ok=s.done.falci;let u='';const W=o.fw[Math.min(st.fq,o.fw.length-1)];
   u+=`<g transform="rotate(-2 300 330)"><rect x="70" y="150" width="460" height="290" rx="14" fill="#fff2d0" stroke="${GOLD}" stroke-width="3"/><rect x="84" y="164" width="432" height="262" rx="10" fill="none" stroke="#c8a060" stroke-dasharray="4 4"/><text x="300" y="196" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="18" fill="#1e5a5a">${ok?'Fal açıldı':`Fal kartı ${st.fq+1}/${o.fw.length}`}</text></g>`;
   if(ok){u+=`<text x="300" y="290" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="30" fill="${SH}">${st.fdone.map(up).join(' · ')}</text>`;return u}
   const left=W.length-1-st.fp,word=W.slice(0,left+1).join(''),L=[...word],tw=Math.min(40,420/L.length),x0=300-L.length*tw/2;
   L.forEach((ch,j)=>u+=tile(x0+j*tw+1,226,tw-2,58,up(ch),{k:'fc:'+j,fs:tw>34?28:22,bg:j===st.fbad?'#ffe0a0':'#fff8e8',st:j===st.fbad?'#e0503a':'#8a5a2a',sw:j===st.fbad?3:1.3}));
   const peeled=W.slice(left+1).reverse();peeled.forEach((p,i)=>u+=`<g transform="translate(${120+i*120},320)"><rect x="-54" y="0" width="108" height="64" rx="8" fill="#1e5a5a"/><text x="0" y="28" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="22" fill="${GOLD}">-${up(p)}</text><text x="0" y="50" text-anchor="middle" font-family="Inter" font-size="11.5" fill="#e0fff4">${mean(p)}</text></g>`);
   if(!peeled.length)u+=`<text x="300" y="356" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="18" fill="#6a4a2a">Sondaki ekin ilk harfine dokun</text>`;
   return u},
  panel:()=>{const s=S();return s.done.falci?`<h2>Falcı çadırı</h2><p>Gülsüm son kartın köküne bakıp fısıldıyor: <i>"${up(HROOT[P().hide])}… Aradığın kişi orada, evladım."</i></p><div class="row">${back}</div>`:
   `<h2>Falcı çadırı</h2><p>Falcı Gülsüm'ün kartlarındaki kelimelere ekler yapışmış. Falın açılması için kelimeyi <b>köküne kadar soy</b>: en sondaki ekin başladığı harfe dokun, ek düşer. Sonra bir öncekine.</p><div class="row">${E.hintBtn('falci')}${back}</div>`}},

 karinca:{dark:.1,sky:['#f09a6a','#f8c890','#fff0d0'],
  sound:()=>({wind:[600,.02],drone:[130.8,196],ev:[['laterna',5,9],['wheel',4,8]]}),
  hid:()=>[{id:'at',x:540,y:110,kind:'secret',lens:'mavi',art:horse(540,110,1.6,'#3aa0ff')}],
  art:()=>sky+bunting(40,2)+`<rect x="0" y="640" width="600" height="160" fill="#c8804a"/><path d="M0 640 H600" stroke="${SH}" stroke-width="3"/>`,
  ui:()=>{const s=S(),a=P().kr,n=a.n,ok=s.done.karinca;let u='';const cx=300,cy=360;
   for(let i=n-1;i>=0;i--){const r=72+i*44;u+=`<circle cx="${cx}" cy="${cy}" r="${r+18}" fill="${i%2?'#fbe0b0':'#f6cf98'}" stroke="${SH}" stroke-width="1.2"/>`}
   u+=`<circle cx="${cx}" cy="${cy}" r="52" fill="${ok?GOLD:SH}"/>${ok?`<text x="${cx}" y="${cy+8}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="20" fill="${SH}">AÇIK</text>`:''}`;
   for(let i=0;i<n;i++){const r=72+i*44;for(let k=0;k<8;k++){const ang=(k+s.st.kr[i])*45,rad=ang*Math.PI/180,x=cx+Math.sin(rad)*r,y=cy-Math.cos(rad)*r;u+=k?horse(x,y,.75,TINT[i],0):`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="15" fill="${GOLD}" stroke="${SH}" stroke-width="1.5"/>`+horse(x,y,.75,SH,0)}}
   const top=cy-(72+(n-1)*44)-40;u+=`<path d="M${cx-12} ${top-18} L${cx+12} ${top-18} L${cx} ${top}Z" fill="${SH}"/><circle cx="${cx}" cy="${top-26}" r="9" fill="${GOLD}" stroke="${SH}"/>`;
   if(!ok){const bw=Math.min(130,540/n);a.lev.forEach((L,j)=>{const x=300-a.lev.length*bw/2+j*bw;u+=`<g data-k="kl:${j}" style="cursor:pointer"><rect x="${x+4}" y="650" width="${bw-8}" height="76" rx="12" fill="#fff2d0" stroke="${SH}" stroke-width="2"/><text x="${x+bw/2}" y="680" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="18" fill="${SH}">Kol ${j+1}</text>${L.map((i,q)=>`<circle cx="${x+bw/2+(q-(L.length-1)/2)*20}" cy="704" r="7" fill="${TINT[i]}" stroke="${SH}"/>`).join('')}</g>`})}
   return u},
  panel:()=>{const s=S();return s.done.karinca?`<h2>Atlıkarınca</h2><p>Altın atlar çanın altına gelince atlıkarıncanın göbeği açıldı: içinde panayırdan çalınan saatler, kolyeler, harf kalıpları! Atlıkarınca <b>Kadri Ağa</b>'nın.</p><div class="row">${back}</div>`:
   `<h2>Atlıkarınca</h2><p>Atlıkarıncanın göbeği kilitli. Her halkada bir <b>altın at</b> var; hepsi aynı anda tepedeki çanın altına gelince kilit açılır. Her kol birden çok halkayı bir adım döndürür: kolun üstündeki renkler hangi halkaları çevirdiğini gösterir.</p><div class="row"><button class="btn" data-k="kreset">Baştan al</button>${E.hintBtn('karinca')}${back}</div>`}},

 ayna:{dark:.3,sky:['#3a4a7a','#7a90c0','#d8e4f0'],
  sound:()=>({drone:[174.6,261.6],ev:[['bell',8,14],['tick',4,7]]}),
  hid:()=>[{id:'yansima',x:540,y:720,kind:'secret',lens:'kirmizi',art:`<g transform="translate(540,720)"><ellipse rx="22" ry="28" fill="#c8d8f0" stroke="#ff8a6a" stroke-width="2"/><circle cx="-6" cy="-4" r="2.5" fill="#ff3a2a"/><circle cx="6" cy="-4" r="2.5" fill="#ff3a2a"/><path d="M-6 8 Q0 13 6 8" stroke="#ff3a2a" fill="none"/></g>`}],
  art:()=>{let s=sky;for(let i=0;i<8;i++)s+=`<path d="M${i*80} 0 L${i*80+40} 800" stroke="#fff" stroke-width="1" opacity=".15"/>`;return s+`<rect x="0" y="690" width="600" height="110" fill="#2a3a5a"/>`},
  ui:()=>{const s=S(),a=P().ay,ok=s.done.ayna,{cs,gx,gy}=aGeo(a),N=a.N,cfg=s.st.ac,tr=trace(a,cfg);let u=`<rect x="${gx}" y="${gy}" width="${N*cs}" height="${N*cs}" fill="#1a2440" stroke="#c8d8f0" stroke-width="2"/>`;
   for(let r=0;r<N;r++)for(let c=0;c<N;c++){const id=r*N+c,x=gx+c*cs,y=gy+r*cs;u+=`<rect x="${x}" y="${y}" width="${cs}" height="${cs}" fill="none" stroke="#3a4a70"/>`;
    if(a.blk.includes(id))u+=`<rect x="${x+cs*.15}" y="${y+cs*.15}" width="${cs*.7}" height="${cs*.7}" rx="6" fill="${WOOD}" stroke="${SH}"/>`;
    const mi=a.mir.indexOf(id);if(mi>=0){const m=.18*cs,d=cfg[mi]===0?`M${x+m} ${y+cs-m} L${x+cs-m} ${y+m}`:`M${x+m} ${y+m} L${x+cs-m} ${y+cs-m}`;u+=`<g${ok?'':` data-k="am:${mi}" style="cursor:pointer"`}><rect x="${x}" y="${y}" width="${cs}" height="${cs}" fill="#ffffff08"/><path d="${d}" stroke="#e8f0ff" stroke-width="7" stroke-linecap="round"/><path d="${d}" stroke="#7a90c0" stroke-width="2" stroke-linecap="round"/></g>`}}
   const pt=([r,c])=>`${(gx+(c+.5)*cs).toFixed(1)} ${(gy+(r+.5)*cs).toFixed(1)}`;const bp=`M${tr.pts.map(pt).join(' L')}`;u+=`<path d="${bp}" stroke="#ffcf6b" stroke-width="14" fill="none" stroke-linejoin="round" stroke-linecap="round" opacity=".35"/><path d="${bp}" stroke="#fff4c0" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
   const [ex,ey]=exitXY(a,a.exit);u+=`<g transform="translate(${ex},${ey})"><circle r="${cs*.36}" fill="${ok?GOLD:'#2a3a5a'}" stroke="${GOLD}" stroke-width="3"/><path d="M-9 -4 Q0 -14 9 -4 Q0 6 -9 -4Z" fill="${ok?SH:GOLD}"/></g>`;
   const [sx,sy]=[gx-cs*.5,gy+(a.r0+.5)*cs];u+=`<circle cx="${sx}" cy="${sy}" r="22" fill="#ffcf6b" opacity=".35"/>`+OILART(sx-4,sy+6);
   return u},
  panel:()=>{const s=S();return s.done.ayna?`<h2>Aynalı çadır</h2><p>Işık gizli aynaya değince ayna döndü; arkasında katlanmış bir kâğıt: Bekir'in el yazısı, <b>dün gece</b> tarihli. Kaybolduktan sonra yazılmış!</p><div class="row">${back}</div>`:
   `<h2>Aynalı çadır</h2><p>Kandilin ışığını çadırın öbür ucundaki <b>göz işaretli gizli aynaya</b> ulaştır. Aynalara dokununca yönleri değişir.${P().ay.blk.length?' Tahta sandıklar ışığı keser.':''}</p><div class="row">${E.hintBtn('ayna')}${back}</div>`}},

 sandik:{dark:.22,sky:['#5a3018','#a0602a','#e8a060'],
  sound:()=>({drone:[87.3,130.8],ev:[['creak',4,9],['clap',20,34]]}),
  hid:()=>[{id:'fare',x:560,y:680,kind:'secret',art:`<g transform="translate(560,680)"><ellipse rx="14" ry="8" fill="${SH}"/><circle cx="12" cy="-4" r="5" fill="${SH}"/><path d="M-14 0 Q-28 -6 -30 6" stroke="${SH}" fill="none" stroke-width="2"/></g>`}],
  art:()=>sky+screen(150,104,300,230)+`<rect x="0" y="640" width="600" height="160" fill="#4a2a14"/>`,
  ui:()=>{const s=S(),o=P(),ok=s.done.sandik;if(ok)return `<text x="300" y="230" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="24" fill="${SH}">Bütün tasvirler bulundu</text>`+[0,1,2].map(i=>pup(o.kk[Math.min(i,o.kk.length-1)].t,200+i*100,470,.9,TINT[i],SH)).join('');
   const R=o.kk[s.st.kq];let u=pup(R.t,300,200,1.05,SH,SH,o.usta)+`<text x="300" y="352" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="16" fill="#fff0c8">Gölge ${s.st.kq+1}/${o.kk.length}</text>`;
   R.c.forEach((f,i)=>{const x=82+i*145,y=470,bad=s.st.kbad.includes(i);u+=`<g data-k="kp:${i}" style="cursor:pointer" opacity="${bad?.3:1}"><rect x="${x-64}" y="${y-110}" width="128" height="250" rx="12" fill="#fff2d022" stroke="${GOLD}" stroke-width="1.5"/>${pup(f,x,y,.95,TINT[(i+s.st.kq)%5]+'cc',SH)}</g>`});
   return u},
  panel:()=>{const s=S(),o=P();return s.done.sandik?`<h2>Kukla sandığı</h2><p>Geceki oyunda perdede oynayan kuklalar, Bekir'in <b>kendi elleriyle</b> yaptığı en eski tasvirler. Sandığın anahtarı Bekir'den başkasında yok.</p><div class="row">${back}</div>`:
   `<h2>Kukla sandığı</h2><p>Perdede geceki oyunun gölgesi duruyor. Sandıktaki kuklalardan hangisi bu gölgeyi verir? Şapkaya, buruna, sakala ve elindekine dikkat.${o.usta?' <b>Perdenin arkasındasın:</b> gölge ayna gibi ters görünür.':''}</p><div class="row">${E.hintBtn('sandik')}${back}</div>`}},

 saklanma:{dark:.3,sky:['#4a3a24','#7a5a34','#b08a54'],
  sound:()=>({drone:[73.4,110],ev:[['creak',5,10],['laterna',14,24]]}),
  art:()=>{const h=P().hide;let s=sky;
   s+=h==='vagon'?`<path d="M0 120 Q300 40 600 120 V700 H0Z" fill="#5a3a20"/>${[0,1,2,3].map(i=>`<rect x="${40+i*140}" y="140" width="100" height="70" rx="8" fill="#f8d090" opacity=".4"/>`).join('')}`:
     h==='ambar'?`<path d="M0 140 L300 40 L600 140 V700 H0Z" fill="#6a4a24"/>${[0,1,2,3,4].map(i=>`<ellipse cx="${60+i*120}" cy="640" rx="80" ry="50" fill="#d8b060"/>`).join('')}`:
     h==='dolap'?`<circle cx="300" cy="140" r="260" fill="none" stroke="${SH}" stroke-width="10"/>${[0,1,2,3,4,5].map(i=>`<path d="M300 140 L${300+Math.cos(i)*260} ${140+Math.sin(i)*260}" stroke="${SH}" stroke-width="4"/>`).join('')}`:
     `<rect x="0" y="560" width="600" height="140" fill="#4a7a8a"/>${[0,1].map(i=>`<path d="M${60+i*300} 600 Q${160+i*300} 650 ${260+i*300} 600 Z" fill="${WOOD}"/>`).join('')}`;
   return s+screen(80,120,440,250)+`<rect x="0" y="700" width="600" height="100" fill="#3a2a14"/>`+person('bekir',520,800,.9)},
  ui:()=>{const s=S(),o=P(),st=s.st,L=o.ol[Math.min(st.oq,o.ol.length-1)],ok=s.done.oyun;let u='';
   u+=pup({h:1,n:1,i:0,b:1,d:0},126,240,.7,SH,SH)+pup({h:2,n:0,i:1,b:0,d:1},474,240,.7,SH,SH);
   if(ok)return u+`<text x="300" y="250" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="28" fill="${SH}">SON</text>`;
   u+=`<text x="300" y="150" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="16" fill="#8a2020">Son oyun · ${st.oq+1}/${o.ol.length}</text><foreignObject x="164" y="166" width="272" height="200"><div xmlns="http://www.w3.org/1999/xhtml" style="font:italic 25px/1.3 Georgia,serif;color:#2a1608;text-align:center">${L.p} <b style="font-style:normal">${up(L.r)}<span style="color:#b8403a">___</span></b> ${L.q}</div></foreignObject>`;
   L.b.forEach((b,i)=>u+=tile(48+i*130,560,118,70,'-'+up(b),{k:'os:'+b,fs:26}));
   return u},
  panel:()=>{const s=S();return `<h2>${HN[P().hide]}</h2><p>Hayalî Bekir burada! "Fenerci, beni buldun. Kadri Ağa panayırdaki herkesi soyuyor; konuşursam beni susturacaktı. Ben de gerçeği her gece gölgelerle anlattım." Şimdi son oyunu birlikte oynayın: bütün panayır seyrediyor. Cümlelerdeki <b>eksik ekleri</b> doğru seç.</p><p class="muted">Kökün son ünlüsüne ve son harfine bak.</p><div class="row">${E.hintBtn('oyun')}</div>`}},

 son:{noDark:1,sky:['#ffb070','#ffd8a0','#fff4d8'],
  sound:()=>({drone:[130.8,164.8,196],ev:[['clap',2,4],['laterna',3,6]]}),
  art:()=>sky+bunting(46,1)+screen(60,120,480,330)+`<rect x="0" y="640" width="600" height="160" fill="#c8804a"/>`+person('bekir',220,800,1.05,'#ffd890')+person('mert',320,800,.95,'#ffd890')+person('gulsum',110,800,1,'#ffd890')+person('leyla',420,800,1,'#ffd890')+person('kadri',540,800,.9,'#b8403a'),
  ui:()=>[0,1,2,3].map(i=>pup({h:i%3,n:i%2,i:(i+1)%3,b:(i+1)%2,d:i%2},150+i*100,290,.8,TINT[i]+'cc',SH)).join(''),
  panel:()=>`<h2>Alkış</h2><p>Son oyun biter bitmez panayır ayağa kalktı. Kadri Ağa göle doğru kaçmaya çalıştı ama Cambaz Leyla ipten atlayıp yolunu kesti. Çalınan eşyalar sahiplerine döndü; Bekir ile Mert perdeyi yeniden kurdu.</p><div class="row"><button class="btn pri" data-k="end">Vakayı kapat</button></div>`}
};

// ---------- kanıt kartları, sorular, konuşmalar ----------
const CARDS_={
 perde:{t:'Perdedeki yazı',x:o=>`Gölgeler hizalanınca perdede: "${o.pd.phrase}"`,src:'Perde arkası',sup:{q2:'kadri'}},
 ganimet:{t:'Atlıkarıncanın göbeği',x:"Çalınan eşyalar atlıkarıncanın göbeğinde saklı. Atlıkarınca Kadri Ağa'nın.",src:'Atlıkarınca',sup:{q2:'kadri'}},
 not:{t:'Aynanın arkasındaki not',x:"Bekir'in el yazısıyla bir not, dün gece tarihli: kaybolduktan sonra yazılmış.",src:'Aynalı çadır',sup:{q1:'bekir'}},
 tasvir:{t:'Eski tasvirler',x:"Geceki oyunda oynatılan kuklalar Bekir'in kendi yaptığı eski tasvirler; sandığın anahtarı yalnız onda.",src:'Kukla sandığı',sup:{q1:'bekir'}},
 fal:{t:'Falın kökü',x:o=>`Son fal kartının kökü: ${up(HROOT[o.hide])}. Gülsüm: "Aradığın kişi orada."`,src:'Falcı çadırı',sup:{q3:o=>o.hide}},
 mektup:{t:"Bekir'in notu",x:'"Ağa beni susturmak istedi. Perde konuşsun."',src:'Defter',sup:{q1:'bekir',q2:'kadri'}},
 iz:{t:'Tozlu ayak izleri',x:o=>`Kırmızı ışıkta, perde tozu bulaşmış ayak izleri ${HDIR[o.hide]} gidiyor.`,src:'Panayır (kırmızı cam)',sup:{q3:o=>o.hide}},
 cirak:{t:'Hevesli çırak',x:'Mert, ustası kaybolunca kumpanyanın başına geçti.',src:'Çırak Mert',sup:{q1:'mert'}},
 yemek:{t:'Yenen yemekler',x:o=>`Mert'in ustasına bıraktığı yemek her sabah yenmiş; izler ${HDIR[o.hide]} gidiyor.`,src:'Çırak Mert',sup:{q1:'bekir',q3:o=>o.hide}},
 bilet:{t:'Bilet defteri',x:'Mert parasını bilet satarak kazanmış; defteri tutuyor.',src:'Çırak Mert'},
 ruh:{t:'Ruh hikâyesi',x:'Gülsüm: "Perdeyi Bekir\'in ruhu oynatıyor."',src:'Falcı Gülsüm'},
 vergi:{t:'Koruma parası',x:'Kadri Ağa her çadırdan para alıyor; vermeyenin eşyası o gece kayboluyor.',src:'Falcı Gülsüm',sup:{q2:'kadri'}},
 miras:{t:'Annesinin kolyesi',x:'Gülsüm: "Bu kolye annemden kaldı, bütün panayır bilir."',src:'Falcı Gülsüm'},
 para:{t:'Çırağın parası',x:'Kadri Ağa: "Çırağın yeni parası var, sorun bakalım nereden!"',src:'Kadri Ağa',sup:{q2:'mert'}},
 kolye:{t:'Falcının kolyesi',x:'Kadri Ağa: "Falcının boynundaki kolye çalıntı."',src:'Kadri Ağa',sup:{q2:'gulsum'}},
 anahtar:{t:'Tek anahtar',x:"Atlıkarıncanın anahtarı yalnız Kadri Ağa'da.",src:'Kadri Ağa',sup:{q2:'kadri'}},
 yuzuk:{t:'Yüzüklü el',x:"Leyla: \"Perdenin arkasında tek kişi vardı; elinde Bekir'in kırık mühür yüzüğü.\"",src:'Cambaz Leyla',sup:{q1:'bekir'}},
 korku:{t:'Korkan Ağa',x:'Perdedeki yazıyı görünce Kadri Ağa gösteriyi kesip perdeyi indirtmeye çalıştı.',src:'Cambaz Leyla',sup:{q2:'kadri'}}};
const QUESTIONS=[
 {id:'q1',q:'Perdenin arkasında her gece kim oynuyor?',need:2,opts:()=>[['mert','Çırak Mert'],['gulsum','Falcı Gülsüm'],['kadri','Kadri Ağa'],['bekir',"Hayalî Bekir'in kendisi"]],answer:()=>'bekir',ok:'Bekir yaşıyor ve saklanıyor! Gece oyunlarını o oynatıyor.',
  wrong:a=>({mert:'Mert ustasının eski tasvirlerini açamaz bile; sandığın anahtarı onda değil.',gulsum:'Gülsüm ruhlardan söz ediyor ama perdenin arkasında hiç görülmemiş.',kadri:'Kadri Ağa perdeyi indirtmeye çalıştı; oyunu oynatan o olamaz.'})[a]},
 {id:'q2',q:'Panayırdaki hırsızlıkları kim yapıyor?',need:2,opts:()=>[['kadri','Kadri Ağa'],['mert','Çırak Mert'],['gulsum','Falcı Gülsüm'],['leyla','Cambaz Leyla']],answer:()=>'kadri',ok:'Kadri Ağa: çalınanlar onun atlıkarıncasında, anahtar onda.',
  wrong:a=>({mert:'Bu suçlamayı kim yapıyor? Mert\'in bilet defteri parasını açıklıyor.',gulsum:'Kolye çalıntı değil, miras. Bunu söyleyen de kim?',leyla:'Leyla gece ipte çalışıyordu; herkes onu gördü.'})[a]},
 {id:'q3',q:'Bekir nerede saklanıyor?',need:2,opts:()=>HIDES.map(k=>[k,HN[k]]),answer:o=>o.hide,ok:'Yer belli. Perdenin altında beliren yazıya dokun.',wrong:()=>'Kanıtların başka bir yeri gösteriyor. Fal, ayak izleri ve yemekler ne diyor?'}];
const TP=['Mert','Gülsüm','Kadri Ağa','Leyla'];
const TPF=['Çırak Mert','Falcı Gülsüm','Kadri Ağa','Cambaz Leyla'];
const TALK=[
 [{id:'usta',q:'Ustan nerede?',a:'Üç gece önce gösteriden sonra kayboldu. Kumpanya bana kaldı… Ama perde her gece yine oynuyor ve ben oynatmıyorum, yemin ederim!',card:'cirak'},
  {id:'yemek',q:'Çadırda tuhaf bir şey var mı?',a:o=>`Ustama bıraktığım yemek her sabah yenmiş oluyor. Bir de tozlu ayak izleri: hep ${HDIR[o.hide]} doğru.`,card:'yemek'},
  {id:'para',need:'para',q:'Yeni paran nereden?',a:'Bilet sattım! İşte defterim, her bilet yazılı. Ağa bunu herkese söylüyor, değil mi?',card:'bilet'}],
 [{id:'ruh',q:'Perdeyi kim oynatıyor?',a:'Ruhlar, evladım. Bekir\'in ruhu perdeden ayrılamıyor.',card:'ruh'},
  {id:'vergi',q:'Panayırda neler oluyor?',a:'Kadri Ağa her çadırdan "koruma parası" alıyor. Vermeyenin eşyası o gece kayboluyor. Benim de kristal küremi aldılar.',card:'vergi'},
  {id:'kolye',need:'kolye',q:'Kolyen çalıntı mı?',a:'Çalıntı mı? Annemden kaldı! Bütün panayır bilir bu kolyeyi.',card:'miras'}],
 [{id:'hirsiz',q:'Hırsızlar kim?',a:'Kumpanyanın çırağı! Yeni parası var, sorun bakalım nereden.',card:'para'},
  {id:'kolye',q:'Başka şüphelendiğin var mı?',a:'Falcının boynundaki kolyeye bakın. Bir falcı o kadar altını nereden bulur?',card:'kolye'},
  {id:'anahtar',need:'ganimet',q:'Atlıkarıncanın anahtarı kimde?',a:'Bende tabii, panayır benim! … Ne demek istiyorsun sen?',card:'anahtar'}],
 [{id:'gece',q:'Gece ne gördün?',a:"İpte çalışırken yukarıdan gördüm: perdenin arkasında tek bir kişi vardı. Elinde Bekir'in kırık mühür yüzüğü parlıyordu.",card:'yuzuk'},
  {id:'korku',need:'perde',q:'Perdedeki yazıyı kim gördü?',a:'Herkes! Ama Kadri Ağa oyunu yarıda kesip perdeyi indirtmeye çalıştı. Korkmuş gibiydi.',card:'korku'}]];
let lastSaid=null;
function talk(i){const s=S(),o=P();const tp=TALK[i].filter(t=>!t.need||s.cards[t.need]);
 E.overlay(`<h2>${TPF[i]}</h2>${lastSaid&&lastSaid[0]===i?`<p class="talkq">"${lastSaid[1]}"</p>`:'<p class="muted">Ne sormak istersin?</p>'}
<div class="menu">${tp.map(t=>{const k=i+':'+t.id,done=s.st.asked[k];return `<button class="btn ${done?'':'amb'}" data-k="ask:${k}">${t.q}${done?'<small>Soruldu</small>':t.need?'<small>Yeni: elindeki kanıtla açıldı</small>':''}</button>`}).join('')}</div>
<div class="row" style="margin-top:12px">${TPF.map((n,j)=>j===i?'':`<button class="btn" data-k="talk:${j}">${TP[j]}</button>`).join('')}<button class="btn pri" data-k="close">Kapat</button></div>`)}
function ask(b){const [i,id]=b.split(':');const t=TALK[+i].find(x=>x.id===id);S().st.asked[b]=1;lastSaid=[+i,typeof t.a==='function'?t.a(P()):t.a];SFX.page();talk(+i);if(t.card)E.card(t.card)}

// ---------- bölüm girişi resimleri ----------
const OPA=`<rect width="300" height="170" fill="#f2d8a8"/><rect x="40" y="14" width="220" height="146" fill="#fff6e0" stroke="#c8a060"/><path d="M150 14 V160" stroke="#d8c09a"/>${[30,44,58,72].map(y=>`<path d="M54 ${y} H136" stroke="#c8b08a"/>`).join('')}<rect x="164" y="40" width="80" height="60" fill="#ffe8b0"/>${pup({h:1,n:1,i:1,b:0,d:0},188,64,.35,SH,SH)}${pup({h:2,n:0,i:0,b:1,d:1},222,66,.33,SH,SH)}<text x="204" y="122" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="10" fill="#7a2a9a">göl kıyısı panayırı</text>`;
const OPB=`<rect width="300" height="170" fill="#f9cf8c"/>${bunting(10)}<rect x="50" y="30" width="200" height="100" fill="${CREAM}" stroke="${WOOD}" stroke-width="5"/>${pup({h:2,n:1,i:2,b:1,d:0},120,70,.45,SH,SH)}${pup({h:1,n:0,i:1,b:0,d:1},180,72,.45,SH,SH)}${[0,1,2,3,4,5,6,7].map(i=>`<circle cx="${20+i*38}" cy="160" r="14" fill="${SH}"/>`).join('')}`;
const OPC=`<rect width="300" height="170" fill="#7a4a28"/><rect y="130" width="300" height="40" fill="#4a2c18"/><circle cx="220" cy="60" r="40" fill="#ffd890" opacity=".3"/>${person('mert',150,168,.9,'#ffd890')}`;

EK.add({
 id:'vaka4',title:'Vaka 4 · Gölge Tiyatrosu',start:'map',scenes,
 thumb:`<rect width="80" height="80" fill="#f9cf8c"/><rect x="10" y="12" width="60" height="50" fill="${CREAM}" stroke="${WOOD}" stroke-width="3"/>${pup({h:2,n:1,i:2,b:1,d:0},40,34,.3,SH,SH)}<path d="M8 10 Q14 40 10 64 H6 V10Z M72 10 Q66 40 70 64 H74 V10Z" fill="${RED}"/><rect y="64" width="80" height="16" fill="#c8804a"/>${[8,24,40,56,72].map(x=>`<circle cx="${x}" cy="72" r="6" fill="${SH}"/>`).join('')}`,
 blurb:'Panayırın gölge oyuncusu Hayalî Bekir kayıp, ama perdede her gece gölgeler oynuyor. Sabah olunca da bir şey çalınmış oluyor.',
 region:'Göl kıyısı panayırı',color:'#ffb060',dark:.2,
 badges:[{id:'keskin',n:'Keskin Göz',d:'Kukla sandığında hiç yanlış kukla seçmeden bölümü bitir.',g:'mask',t:s=>!s.st.kmiss}],
 opening:[{art:OPA,t:"Kâtip Ferit'in defterinin son sayfasında bir çizim vardı: perdenin arkasında oynayan gölgeler. Altında bir not: <b>göl kıyısı panayırı</b>."},
  {art:OPB,t:'Panayıra vardığında gösteri başlamıştı. Perdede gölgeler oynuyordu, ama gölge oyuncusu <b>Hayalî Bekir</b> üç gecedir kayıptı.'},
  {art:OPC,t:'Çırak Mert fısıldadı: "Perdeyi ben oynatmıyorum… Ustam kayıp ama gölgeler her gece oynuyor. Sabah olunca da panayırdan bir şey çalınmış oluyor."'}],
 fragments:['m1','m2','m3','fal','tasvir'],
 PL:LOC,puzzles:['perde','falci','karinca','ayna','sandik','q1','q2','q3','oyun'],
 runes:[],letterFr:['m1','m2','m3'],letterTitle:"Bekir'in notu",
 cards:CARDS_,questions:QUESTIONS,
 startLenses:['mavi','kirmizi'],
 onLetter:()=>E.card('mektup'),
 onEnter:n=>{if(n==='map')return;holdT&&clearTimeout(holdT);holdT=null;setTimeout(()=>{const st=document.getElementById('stage');if(!st)return;const c=document.createElement('div');c.className='curtain';c.innerHTML='<i></i><i></i>';st.appendChild(c);setTimeout(()=>c.remove(),1300)},0)},
 fixState:s=>{s.st.asked=s.st.asked||{}},
 lenses:{mavi:{name:'Mavi cam',desc:'Mavi ışık mürekkebi ve suyu gösterir.'},kirmizi:{name:'Kırmızı cam',desc:'Kırmızı ışık bakırı, tozu ve mühür mumunu gösterir.'}},
 inkLens:'mavi',oilRate:.17,oilPanelAt:70,
 soundKey:s=>s.done.oyun?'d':'',
 secrets:{balon:{name:'Kaçan balon',msg:'Perdenin kenarına takılmış kırmızı bir balon.'},at:{name:'Tahta at',msg:'Mavi ışıkta tepedeki direkte küçük, oyma bir tahta at.'},yansima:{name:'Aynadaki yüz',msg:'Kırmızı ışıkta aynada biri sana göz kırpıyor…'},fare:{name:'Sandık faresi',msg:'Kuklaların arasında bir fare: +1 ateş böceği.',reward:s=>s.ff+=1}},
 ranks:[[1500,'Efsane Fenerci'],[1000,'Usta Fenerci'],[-1e9,'Çırak Fenerci']],
 endText:'Panayırda çalınan her şey sahibine döndü. Kadri Ağa göl kıyısının yeni muhtarına hesap verecek; Bekir\'in perdesi yeniden kuruldu.',
 teaser:'Bekir sana eski bir tasvir uzatıyor: "Bunu dağdaki rasathaneden aldım. Orada da gölgeler tuhaf…" Yeni vaka yakında.',
 next:'Rasathane',
 generate(R,lv='normal'){const o={};o.hide=R.pick(HIDES);o.easy=lv==='kolay'?1:0;o.usta=lv==='usta'?1:0;const li={kolay:0,normal:1,usta:2}[lv];
  // perde: gölge hizalama
  const PH=[['AĞAYA BAK','AĞA HIRSIZ','ATA BAK AĞA'],['ANAHTAR AĞADA','AĞANIN ATLARI','AĞAYA DİKKAT'],['ANAHTAR AĞADA SAKLI','GANİMET ATLARIN İÇİNDE','HIRSIZ AĞA ORADA']][li];
  const phrase=R.pick(PH),words=phrase.split(' '),lines=[];let cur='';for(const w of words){if((cur+' '+w).trim().length>13){lines.push(cur);cur=w}else cur=(cur+' '+w).trim()}lines.push(cur);
  const KP=[[.25,.4],[.3,.5,.7],[.45,.7,1]][li],fr=[];
  lines.forEach((ln,r)=>{const cw=36,L=[...ln],y=(lines.length>1?240+r*70:290);L.forEach((c,j)=>{if(c===' ')return;fr.push({c,x:300-L.length*cw/2+j*cw+cw/2,y,kx:R.pick(KP)*(R.int(2)?1:-1),ky:R.pick(KP)*(R.int(2)?1:-1)})})});
  o.pd={phrase,fr,L:[140+R.int(33)*10,500+R.int(15)*10],tol:[42,30,22][li],easy:o.easy};
  // falcı
  const w2=R.shuffle(FW2),w3=R.shuffle(FW3);o.fw=[[w2[0]],[w2[0],w3[0]],[w3[0],w3[1]]][li].concat([HW[o.hide][li]]);
  // atlıkarınca
  const LEV=[[[0,1],[1]],[[0,1],[1,2],[2]],[[0,1,2],[1,2],[2,3],[0,3]]][li],n=li+2;let kc,k0;
  do{kc=LEV.map(()=>1+R.int(7));k0=rng(0,n).map(i=>{let t=0;LEV.forEach((L,j)=>{if(L.includes(i))t+=kc[j]});return (8-t%8)%8})}while(k0.some(v=>v===0));
  o.kr={n,lev:LEV,kc,k0};
  // aynalı çadır
  const N=[4,5,6][li],K=[3,5,7][li],NB=li===2?2:0,minHit=[2,3,4][li];
  for(let g=0;g<5000;g++){const cells=R.shuffle(rng(0,N*N)),mir=cells.slice(0,K),blk=cells.slice(K,K+NB),a={N,mir,blk,r0:R.int(N)};const sol=mir.map(()=>R.int(2)),tr=trace(a,sol);
   if(!tr.exit||tr.exit[0]==='l'||tr.hits<minHit-(g>2500?1:0))continue;let init=null;
   for(let t=0;t<60&&!init;t++){const c=mir.map(()=>R.int(2));if(c.filter((v,i)=>v!==sol[i]).length>=2&&trace(a,c).exit!==tr.exit)init=c}
   if(!init)continue;o.ay={...a,sol,init,exit:tr.exit};break}
  // kukla sandığı
  const FN={h:3,n:2,i:3,b:2},FK=Object.keys(FN),same=(a,b)=>FK.every(k=>a[k]===b[k])&&a.d===b.d;
  o.kk=rng(0,li?3:2).map(()=>{const t={h:R.int(3),n:R.int(2),i:R.int(3),b:R.int(2),d:R.int(2)},c=[t];if(o.usta)c.push({...t,d:1-t.d});
   while(c.length<4){const g={...t};R.shuffle(FK).slice(0,li?1:2).forEach(k=>g[k]=(g[k]+1+R.int(FN[k]-1))%FN[k]);if(!c.some(x=>same(x,g)))c.push(g)}
   const cs=R.shuffle(c);return{t,c:cs,ans:cs.indexOf(t)}});
  // son oyun
  o.ol=li===0?R.shuffle([SENT[0],SENT[4],SENT[5]]).slice(0,2):li===1?R.shuffle([SENT[0],SENT[1],SENT[3],SENT[4],SENT[5]]).slice(0,3):R.shuffle([SENT[2],SENT[3],SENT[1],SENT[0]]);
  do{o.ltrOrd=R.shuffle([0,1,2])}while(o.ltrOrd.join()==='0,1,2');do{o.ltrFlip=[0,1,2].map(()=>R.int(2))}while(!o.ltrFlip.some(Boolean));
  return o},
 freshState:o=>({kr:[...o.kr.k0],ac:[...o.ay.init],amv:0,kq:0,kbad:[],kmiss:0,fq:0,fp:0,fbad:null,fdone:[],oq:0,omiss:0,asked:{}}),
 letter:()=>['"Ağa beni susturmak istedi; saklanmak zorundayım."','"Perde konuşsun: her gece gerçeği gölgelerle anlatıyorum."','"Çalınanların hepsi atlıkarıncanın göbeğinde."'],
 ink:o=>`Fenerci, beni ${HN[o.hide].toLocaleLowerCase('tr')} tarafında ara. — B.`,
 evidence:(o,s)=>`<h3>Perdedeki yazı</h3><p>${s.done.perde?`<i>${o.pd.phrase}</i>`:'<span class="muted">Henüz okunmadı.</span>'}</p><h3>Fal kartlarının kökleri</h3><p>${s.st.fdone.length?s.st.fdone.map(up).join(' · '):'<span class="muted">Henüz yok.</span>'}</p>`,
 hints:{perde:o=>{const [x,y]=o.pd.L;return `Feneri perdenin altında ${x<240?'sol':x>360?'sağ':'orta'} tarafa, ${y<560?'kalasın hemen altına':'zemine yakın'} götür. Harfler en koyu olduğunda olduğun yerde bekle.`},
  falci:o=>{const W=o.fw[Math.min(S().st.fq,o.fw.length-1)];return `Bu kelime: ${W.map(up).join(' + ')}. Sondan başla: önce -${up(W[W.length-1])}.`},
  karinca:o=>`"Baştan al"a bas, sonra kolları şu kadar çek: ${o.kr.kc.map((c,j)=>`Kol ${j+1}: ${c} kez`).join(', ')}.`,
  ayna:o=>{const a=o.ay;return `Aynaların doğru yönleri (yukarıdan aşağı, soldan sağa okunur): ${[...a.mir.map((id,i)=>[id,a.sol[i]])].sort((x,y)=>x[0]-y[0]).map(([,v])=>v?'\\':'/').join(' ')}`},
  sandik:o=>{const R=o.kk[Math.min(S().st.kq,o.kk.length-1)],f=R.t;return `Doğru kuklada ${['şapka yok','uzun külah','geniş kenarlı şapka'][f.h]}, ${f.n?'uzun':'küçük'} burun, ${f.b?'sakal var':'sakal yok'}, elinde ${['bir şey yok','baston','fener'][f.i]}.${o.usta?' Kukla gölgenin ters yönüne bakar.':''}`},
  pano:'Kim sorusu için Bekir\'in yaşadığını gösteren izler: aynanın arkasındaki not, eski tasvirler, yüzüklü el, yenen yemekler. Hırsız için perdedeki yazı, atlıkarıncanın göbeği, tek anahtar, koruma parası. Yer için fal, ayak izleri ve yemekler. Çırağın parası ve falcının kolyesi yanıltmak için var.',
  oyun:'Kalın ünlüyle (a, ı, o, u) biten kök -a/-da/-dan/-ın alır, ince ünlüyle (e, i, ö, ü) biten -e/-de/-den/-in. Kök ünlüyle bitiyorsa araya y ya da n girer: atlıkarıncaya, perdenin. Kök ç, f, h, k, p, s, ş, t ile bitiyorsa d yerine t gelir: sepetten.'},
 actions:{fc:fTap,kl:b=>kLever(+b),kreset:()=>{const s=S();if(s.done.karinca)return;s.st.kr=[...P().kr.k0];SFX.click();E.renderUI()},am:b=>aTap(+b),kp:kPick,os:oPick,
  hideout:()=>{if(!qsDone())return;E.go('saklanma');setTimeout(()=>E.toast(`${HN[P().hide]}… İçeride bir kandil ışığı!`),700)},
  talk:b=>talk(+b),ask}
});
})();
