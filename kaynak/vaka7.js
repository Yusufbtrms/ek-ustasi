// Vaka 7: Kum Saati. Çöl kervansarayı: kum altını, turkuaz ve kiremit tonları.
// Harita bir kervan yolu: kervana dokunduğun durağa kadar yol boyunca yürür. Sahnelere girişte kum savrulur.
(()=>{
const E=EK,SFX=E.SFX,K=E.kit,up=K.up,rng=K.rng;
const S=()=>E.S,P=()=>E.P;
const INK='#4a2a1a',TURQ='#2aa0a0',TERRA='#c8603a',SAND='#f0d8a8',DUNE='#e4bc80',GOLD='#f4c050',CREAM='#fff6e4';
const sky=`<rect width="600" height="800" fill="url(#sky)"/>`;
const tile=(x,y,w,h,ch,o={})=>K.tile(x,y,w,h,ch,{st:'#8a5a3a',c:INK,bg:CREAM,...o});
const back=`<button class="btn" data-k="go:map">Kervana dön</button>`;

const HIDES=['harabe','vaha','kumul','turbe'];
const HN={harabe:'Eski harabe',vaha:'Hurmalı vaha',kumul:'Büyük kumul',turbe:'Eski türbe'};
const HDIR={harabe:'eski harabeye',vaha:'hurmalı vahaya',kumul:'büyük kumula',turbe:'eski türbeye'};

// ---------- çizim ----------
const dunes=(y,c=DUNE,s=0)=>`<path d="M0 ${y} Q${120+s} ${y-50} ${240} ${y-10} T${480} ${y-20} T${640} ${y} V800 H0Z" fill="${c}"/>`;
const camel=(x,y,s=1,c=INK,load,fl)=>`<g transform="translate(${x},${y}) scale(${fl?-s:s},${s})"><path d="M-30 0 V-26 Q-34 -40 -20 -46 Q-12 -62 0 -46 Q8 -60 18 -44 L24 -46 L34 -64 Q40 -70 44 -62 L40 -56 L34 -40 Q30 -30 26 -26 V0 H20 V-22 H-22 V0Z" fill="${c}"/>${load?`<rect x="-14" y="-58" width="22" height="14" rx="3" fill="${load}" stroke="${INK}"/>`:''}</g>`;
function person(k,x,y,s=1,glow){const st=`stroke="${glow||'#ffe0b0'}" stroke-width="1.2"`,F=INK;
 const head={selim:`<path d="M-18 -104 Q0 -130 18 -104 Z" fill="${F}" ${st}/><path d="M-20 -104 H20" stroke="${TURQ}" stroke-width="4"/>`,nevin:`<path d="M-19 -94 Q-22 -126 0 -126 Q22 -126 19 -94 L26 -50 H-26Z" fill="${F}" ${st}/><path d="M-19 -112 H19" stroke="${TERRA}" stroke-width="3"/>`,
  ali:`<path d="M-16 -112 Q0 -124 16 -112 V-106 H-16Z" fill="${TERRA}"/><path d="M14 -60 L34 -20" stroke="${F}" stroke-width="3"/>`,ferhat:`<path d="M-16 -112 Q0 -132 16 -112 Z" fill="${F}" ${st}/><circle cx="0" cy="-122" r="4" fill="${GOLD}"/><path d="M-6 -90 Q0 -76 6 -90" stroke="${F}" stroke-width="4" fill="none"/>`}[k]||'';
 return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-28 0 Q-34 -60 -14 -84 Q0 -94 14 -84 Q34 -60 28 0Z" fill="${F}" ${st}/><circle cx="0" cy="-100" r="15" fill="${F}" ${st}/>${head}</g>`}
const serai=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-120" y="-70" width="240" height="70" fill="#e8c890" stroke="${INK}" stroke-width="2"/><path d="M-30 0 V-40 Q0 -70 30 -40 V0Z" fill="${INK}"/>${[-90,-60,60,90].map(v=>`<path d="M${v-8} -30 V-46 Q${v} -56 ${v+8} -46 V-30Z" fill="${INK}" opacity=".7"/>`).join('')}<path d="M-130 -70 H130" stroke="${TERRA}" stroke-width="6"/>${[-120,120].map(v=>`<rect x="${v-10}" y="-104" width="20" height="34" fill="#e8c890" stroke="${INK}" stroke-width="2"/><path d="M${v-12} -104 L${v} -118 L${v+12} -104Z" fill="${TURQ}"/>`).join('')}</g>`;

// ---------- harita: kervan yolu ----------
const STOP=[['hali','Kervansaray avlusu',110,690],['carsi','Baharat çarşısı',320,650],['kuyu','Eski kuyu',490,540],['ahir','Deve ahırı',320,440],['cadir','Tüccar çadırı',130,350]];
const allDone=()=>STOP.every(l=>S().done[l[0]]);
const qsDone=()=>{const d=S().done;return d.q1&&d.q2&&d.q3};
const cvPos=t=>{const i=Math.min(STOP.length-2,Math.floor(t)),f=t-i,[,, x0,y0]=STOP[i],[,, x1,y1]=STOP[i+1];return [x0+(x1-x0)*f,y0+(y1-y0)*f]};
let cvT=null;
function cvGo(j){const s=S(),st=s.st;j=+j;if(cvT)return;const key=STOP[j][0];if(Math.abs(st.cv-j)<.01){return E.go(key)}
 SFX.tone(220,.15,'triangle',.04);cvT=setInterval(()=>{const d=j-st.cv;if(Math.abs(d)<=.12){st.cv=j;clearInterval(cvT);cvT=null;E.renderUI();setTimeout(()=>E.go(key),180);return}st.cv+=Math.sign(d)*.12;if(Math.round(st.cv*100)%50===0)SFX.tone(160,.06,'sine',.03);E.renderUI()},30)}
function stopArt(k,x,y){const g={hali:serai(0,10,.55),
 carsi:`${[-50,0,50].map((v,i)=>`<path d="M${v-24} 0 V-34 L${v} -50 L${v+24} -34 V0Z" fill="${['#e8a060',TURQ,TERRA][i]}" stroke="${INK}" stroke-width="1.5"/>`).join('')}<circle cx="-50" cy="-10" r="8" fill="#c83a2a"/><circle cx="0" cy="-10" r="8" fill="${GOLD}"/>`,
 kuyu:`<ellipse cx="0" cy="0" rx="34" ry="10" fill="${INK}"/><rect x="-34" y="-24" width="68" height="24" fill="#d8b070" stroke="${INK}" stroke-width="2"/><path d="M-28 -24 V-60 H28 V-24 M0 -60 V-34" stroke="${INK}" stroke-width="4" fill="none"/>`,
 ahir:`<path d="M-60 0 V-40 H60 V0" fill="#d8a868" stroke="${INK}" stroke-width="2"/><path d="M-66 -40 L0 -64 L66 -40Z" fill="${TERRA}"/>`+camel(-10,0,.6),
 cadir:`<path d="M-56 0 L0 -64 L56 0Z" fill="${CREAM}" stroke="${INK}" stroke-width="2"/><path d="M-14 0 L0 -36 L14 0Z" fill="${INK}"/><path d="M0 -64 V-76" stroke="${INK}" stroke-width="2"/><path d="M0 -76 L16 -70 L0 -66Z" fill="${TERRA}"/>`}[k];
 return `<g transform="translate(${x},${y})">${g}</g>`}
function mapUI(){const s=S(),st=s.st;let u='';
 u+=`<path d="M${STOP.map(l=>l[2]+' '+l[3]).join(' L')}" stroke="#a87840" stroke-width="5" fill="none" stroke-dasharray="2 12" stroke-linecap="round"/>`;
 STOP.forEach(([k,n,x,y],j)=>{const done=s.done[k];u+=`<g data-k="cv:${j}" style="cursor:pointer"><rect x="${x-80}" y="${y-80}" width="160" height="110" fill="transparent"/>${stopArt(k,x,y-18)}<rect x="${x-80}" y="${y+8}" width="160" height="30" rx="15" fill="${done?TURQ:INK}" opacity=".9"/><text x="${x}" y="${y+29}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="14" fill="#fff6e4">${n}${done?' ✓':''}</text></g>`});
 const [cx,cy]=cvPos(st.cv);u+=`<g pointer-events="none">${camel(cx-14,cy+2,.7,INK,TERRA)}${camel(cx+26,cy+6,.55,INK,TURQ)}</g>`;
 if(qsDone())u+=`<g data-k="hideout" style="cursor:pointer" class="bob"><rect x="120" y="740" width="360" height="50" rx="10" fill="${TERRA}" stroke="${INK}" stroke-width="2"/><text x="300" y="772" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="19" fill="#fff">${HN[P().hide]}: kum saati orada</text></g>`;
 return u}

// ---------- avlu: halı simetrisi ----------
const HC=['#f6ecd8','#c8603a','#2a8a8a','#3a2a5a'];
const hTarget=(o,r,c)=>o.rot?o.g[(o.N-1-r)*o.N+(o.N-1-c)]:o.g[r*o.N+(o.N-1-c)];
function hTap(id){const s=S(),o=P().hl,st=s.st;if(s.done.hali)return;id=+id;const c=id%o.N;if(c<o.N/2)return E.toast('Sol yarı hazır; sağ yarıyı ör.');
 st.hv[id]=(st.hv[id]+1)%o.k;SFX.tone(300+st.hv[id]*120,.08,'triangle',.04);
 let ok=true;for(let r=0;r<o.N;r++)for(let cc=o.N/2;cc<o.N;cc++)if(st.hv[r*o.N+cc]!==hTarget(o,r,cc))ok=false;
 if(ok){s.done.hali=1;E.pts(100,300,300);E.gain(['m1'],'Halı tamamlandı! Desenin ortasında bir mühür ve halının altından çıkan kâğıt parçası.');E.card('hali',1);E.render();return}E.renderUI()}
// ---------- çarşı: takas ----------
function cPick(i){const s=S(),o=P().cs;if(s.done.carsi)return;if(+i===o.ans){s.done.carsi=1;E.pts(100,300,300);E.gain(['m2'],"Hesap tuttu! Camcının defterinden bir kâğıt parçası düştü.");E.card('cam',1);E.render();return}
 SFX.bad();E.pts(-15,300,500);s.st.cbad.push(+i);E.toast('Hesap tutmadı. Takasları sırayla zincirle.');E.renderUI();E.panel()}
// ---------- kuyu: ünlü düşmesi ----------
function kTap(b){const s=S(),o=P().ud,st=s.st;if(s.done.kuyu)return;const W=o.w[st.uq];const ok=b==='yok'?W.d<0:+b===W.d;
 if(ok){SFX.good();E.toast(`${up(W.w)} → ${up(W.f)}`);st.uq++;if(st.uq>=o.w.length){s.done.kuyu=1;E.pts(100,300,300);E.gain(['yazit'],'Kuyu taşındaki yazı okundu.');E.card('kum',1);E.render();return}}
 else{SFX.bad();E.pts(-15,300,600);E.toast(b==='yok'?`Düşer: ${up(W.f)}.`:W.d<0?`Bu kelimede harf düşmez: ${up(W.f)}.`:'O harf düşmüyor. Son hecedeki ünlüye bak.')}
 E.renderUI()}
// ---------- ahır: kervan dizilimi ----------
function aTap(i){const s=S(),st=s.st;if(s.done.ahir)return;i=+i;if(st.asel==null){st.asel=i;SFX.click();return E.renderUI()}
 const a=st.asel;st.asel=null;if(a!==i){[st.ao[a],st.ao[i]]=[st.ao[i],st.ao[a]];SFX.tone(260,.12,'triangle',.04)}E.renderUI()}
function aCheck(){const s=S(),o=P().dz,st=s.st;if(s.done.ahir)return;
 if(st.ao.join()===o.sol.join()){s.done.ahir=1;E.pts(100,300,300);E.gain(['deve'],'Kervan doğru dizildi: ama bir deve eksik!');E.card('deve',1);E.render();return}
 const bad=o.cl.findIndex(c=>!c.f(st.ao));st.amiss++;SFX.bad();E.pts(-15,300,500);E.toast(bad>=0?`Şu ipucu tutmuyor: ${bad+1}. satır.`:'Bütün ipuçları tutuyor ama dizilim tek değil; yeniden bak.');E.renderUI()}
// ---------- çadır: farkı bul ----------
const FT=[[0,-124,'Tepe süsü'],[-62,0,'Sol direk halkası'],[62,80,'Sağ direk topuzu'],[0,-62,'Üstteki kum'],[0,78,'Alttaki kum yığını'],[0,14,'Akan kum'],[0,103,'Alt tabla noktaları'],[-82,-74,'Püskül'],[0,-103,'Üst tabla yıldızı'],[30,-42,'Camdaki çatlak'],[-200,-14,'Kandilin alevi'],[230,70,'Fincan kulpu'],[200,-80,'Penceredeki ay']];
function hg(f){const v=i=>f[i];let g='';
 g+=`<rect x="-250" y="-130" width="500" height="250" rx="10" fill="#fbecd0" stroke="${INK}" stroke-width="2"/>`;
 g+=`<rect x="172" y="-112" width="56" height="64" rx="28" fill="#2a3a5a"/>${v(12)?`<circle cx="200" cy="-80" r="14" fill="#fff4c0"/>`:`<path d="M206 -94 A14 14 0 1 0 206 -66 A10 10 0 1 1 206 -94Z" fill="#fff4c0"/>`}`;
 g+=`<path d="M-212 30 H-188 L-194 4 H-206Z" fill="#a87840" stroke="${INK}"/><path d="M-188 18 Q-176 18 -178 30" stroke="${INK}" fill="none" stroke-width="2"/>${v(10)?'':`<path d="M-200 4 Q-206 -10 -200 -24 Q-194 -10 -200 4Z" fill="#ff9a30"/>`}`;
 g+=`<path d="M196 60 H226 L222 86 H200Z" fill="${TURQ}" stroke="${INK}"/>${v(11)?'':`<path d="M226 64 Q238 70 224 80" stroke="${INK}" stroke-width="3" fill="none"/>`}`;
 g+=`<rect x="-76" y="-110" width="152" height="14" rx="4" fill="#a8703a" stroke="${INK}" stroke-width="2"/><rect x="-76" y="96" width="152" height="14" rx="4" fill="#a8703a" stroke="${INK}" stroke-width="2"/>`;
 g+=v(0)?`<path d="M0 -134 L8 -124 L0 -114 L-8 -124Z" fill="${GOLD}" stroke="${INK}"/>`:`<circle cx="0" cy="-122" r="8" fill="${GOLD}" stroke="${INK}"/>`;
 g+=v(8)?'':`<path d="M0 -109 L2 -105 L6 -105 L3 -102 L4 -98 L0 -100 L-4 -98 L-3 -102 L-6 -105 L-2 -105Z" fill="${GOLD}"/>`;
 g+=(v(6)?[-12,12]:[-20,0,20]).map(x=>`<circle cx="${x}" cy="103" r="3" fill="${GOLD}"/>`).join('');
 g+=`<path d="M-62 -96 V96 M62 -96 V96" stroke="#8a5a2a" stroke-width="8"/>${v(1)?'':`<rect x="-68" y="-5" width="12" height="10" rx="3" fill="${GOLD}"/>`}${v(2)?'':`<circle cx="62" cy="80" r="7" fill="${GOLD}" stroke="${INK}"/>`}`;
 g+=v(7)?'':`<path d="M-76 -98 Q-82 -90 -82 -80" stroke="${TERRA}" stroke-width="2" fill="none"/><path d="M-86 -80 H-78 L-80 -64 H-84Z" fill="${TERRA}"/>`;
 g+=`<path d="M-40 -96 Q-40 -30 -4 -2 Q-40 30 -40 96 H40 Q40 30 4 -2 Q40 -30 40 -96Z" fill="#eaf6f6" stroke="${INK}" stroke-width="2" opacity=".95"/>`;
 g+=v(3)?`<path d="M-28 -40 Q-14 -18 -4 -6 H4 Q14 -18 28 -40Z" fill="${TERRA}"/>`:`<path d="M-36 -76 Q-34 -30 -4 -6 H4 Q34 -30 36 -76Z" fill="${TERRA}"/>`;
 g+=v(4)?`<path d="M-36 92 Q-36 74 -30 70 H30 Q36 74 36 92Z" fill="${TERRA}"/>`:`<path d="M-36 92 Q-20 50 0 46 Q20 50 36 92Z" fill="${TERRA}"/>`;
 g+=v(5)?'':`<path d="M0 -6 V46" stroke="${TERRA}" stroke-width="2.5"/>`;
 g+=v(9)?`<path d="M22 -56 L30 -44 L26 -36 L36 -28" stroke="${INK}" stroke-width="1.5" fill="none"/>`:'';
 return g}
function fTap(j){const s=S(),o=P().fk,st=s.st;if(s.done.cadir)return;j=+j;if(st.ff.includes(j))return;
 if(o.d.includes(j)){st.ff.push(j);SFX.good();E.toast(FT[j][2]+'!');if(st.ff.length>=o.d.length){s.done.cadir=1;E.pts(100,300,300);E.gain(['m3'],'Bütün farklar bulundu: avludaki kum saati sahte! Çizimin arkasında bir kâğıt parçası.');E.card('sahte',1);E.render();return}}
 else{SFX.bad();E.pts(-10,300,600);E.toast('Orası ikisinde de aynı.')}E.renderUI()}
// ---------- final: kum fırtınası labirenti ----------
function mzMove(d){const s=S(),o=P().mz,st=s.st;if(s.done.final)return;const [dr,dc]={u:[-1,0],d:[1,0],l:[0,-1],r:[0,1]}[d];const r=st.mr,c=st.mc,B=o.B,bw=2*o.W+1;
 if(B[(2*r+1+dr)*bw+(2*c+1+dc)]){SFX.tone(120,.1,'sawtooth',.03);return}st.mr+=dr;st.mc+=dc;st.msteps++;SFX.tone(300+((st.mr+st.mc)%5)*40,.06,'triangle',.03);
 if(st.mr===o.H-1&&st.mc===o.W-1){s.done.final=1;SFX.good();E.pts(100,300,400);E.render();setTimeout(()=>E.go('son'),1600);return}E.renderUI()}
const mzPath=(o,r0,c0)=>{const bw=2*o.W+1,prev={},Q=[[r0,c0]];prev[r0+','+c0]=null;while(Q.length){const [r,c]=Q.shift();if(r===o.H-1&&c===o.W-1)break;for(const [d,dr,dc] of [['u',-1,0],['d',1,0],['l',0,-1],['r',0,1]]){const nr=r+dr,nc=c+dc;if(nr<0||nc<0||nr>=o.H||nc>=o.W||o.B[(2*r+1+dr)*bw+(2*c+1+dc)])continue;const k=nr+','+nc;if(k in prev)continue;prev[k]=[r,c,d];Q.push([nr,nc])}}
 const p=[];let k=(o.H-1)+','+(o.W-1);while(prev[k]){p.unshift(prev[k][2]);k=prev[k][0]+','+prev[k][1]}return p};

const scenes={
 map:{dark:.08,sky:['#f4d0a0','#fae4c4','#fff4e0'],
  hid:()=>[{id:'muhur',card:'muhur',x:470,y:690,kind:'card',lens:'kirmizi',art:`<g transform="translate(470,690)"><circle r="14" fill="none" stroke="#ff5a4a" stroke-width="3"/><path d="M-6 -6 L6 6 M6 -6 L-6 6" stroke="#ff5a4a" stroke-width="2"/></g>`},
   {id:'akrep',x:560,y:420,kind:'secret',art:`<g transform="translate(560,420)" fill="${INK}"><ellipse rx="10" ry="6"/><path d="M8 0 Q20 -4 18 -16 Q14 -20 12 -14" stroke="${INK}" stroke-width="3" fill="none"/><path d="M-8 -4 L-16 -10 M-8 4 L-16 10" stroke="${INK}" stroke-width="2"/></g>`},{id:'yag1',x:40,y:560,kind:'oil',art:K.oil(40,560)}],
  sound:()=>({wind:[900,.04],drone:[110,164.8],ev:[['bell',14,26]]}),
  art:()=>sky+`<circle cx="470" cy="190" r="46" fill="#fff2c0"/>`+serai(300,290,.9)+dunes(330,'#ecc890',30)+dunes(420,DUNE,-20)+`<rect x="0" y="470" width="600" height="330" fill="${SAND}"/>`,
  ui:mapUI,
  panel:()=>{const s=S(),n=STOP.filter(l=>s.done[l[0]]).length;
   const t=qsDone()?`Üç çıkarım tamam. Gerçek kum saati <b>${HN[P().hide].toLocaleLowerCase('tr')}</b> içinde. Yolun sonundaki yazıya dokun.`:
    allDone()?"Kervanın bütün duraklarını gezdin. <b>Pano</b>'yu aç: kum saatini kim aldı, nasıl, nereye götürdü?":
    'Kervansarayın ünlü <b>Gümüş Kum Saati</b> yerinde duruyor, ama kumu akmıyor. Kervanbaşı onun sahte olduğundan şüpheleniyor. Bir durağa dokun: kervan yol boyunca oraya yürür.';
   return `<h2>Kervan yolu</h2><p>${t}</p><p class="muted">${n}/5 durak çözüldü · Çöl rüzgârı fenerin yağını kurutur.</p><div class="row">${K.talkRow(T)}</div><div class="row" style="margin-top:8px"><button class="btn amb" data-k="board">Panoyu aç</button><button class="btn" data-k="book">Defteri aç</button>${s.oil<70?`<button class="btn" data-k="refill"${s.ff<1?' disabled':''}>Yağ doldur (1 ateş böceği)</button>`:''}</div>`}},

 hali:{dark:.1,sky:['#f0c890','#f8e0b8','#fff4e0'],
  sound:()=>({drone:[130.8,196],ev:[['tick',3,5]]}),
  hid:()=>[{id:'yag2',x:560,y:760,kind:'oil',art:K.oil(560,760)}],
  art:()=>sky+`<rect x="0" y="560" width="600" height="240" fill="#e8c890"/>${[60,540].map(x=>`<path d="M${x-30} 800 V200 Q${x} 150 ${x+30} 200 V800" fill="#f0d4a0" stroke="${INK}" stroke-width="2"/>`).join('')}`,
  ui:()=>{const s=S(),o=P().hl,st=s.st,N=o.N,cs=Math.min(56,440/N),gx=300-N*cs/2,gy=200,ok=s.done.hali;let u=`<rect x="${gx-16}" y="${gy-16}" width="${N*cs+32}" height="${N*cs+32}" fill="#8a3a2a" rx="4"/>`;
   for(let r=0;r<N;r++)for(let c=0;c<N;c++){const id=r*N+c,x=gx+c*cs,y=gy+r*cs,left=c<N/2,v=left?o.g[id]:st.hv[id];
    u+=`<g${left?'':` data-k="ht:${id}" style="cursor:pointer"`}><rect x="${x+1}" y="${y+1}" width="${cs-2}" height="${cs-2}" fill="${HC[v]}" stroke="${left?'none':'#d8c4a0'}"/>${E.cb&&v?`<text x="${x+cs/2}" y="${y+cs/2+cs*.17}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="${cs*.46}" fill="${v===3?'#f6ecd8':'#1a1208'}" pointer-events="none">${['','●','▲','■'][v]}</text>`:''}</g>`}
   u+=`<path d="M300 ${gy-22} V${gy+N*cs+22}" stroke="${GOLD}" stroke-width="3" stroke-dasharray="6 5"/>`;
   for(let i=0;i<N+1;i++)u+=`<path d="M${gx-16+i*(N*cs+32)/N} ${gy+N*cs+16} v14" stroke="${GOLD}" stroke-width="3"/>`;
   if(ok)u+=`<text x="300" y="${gy+N*cs+64}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="20" fill="${INK}">Desenin kalbinde Ferhat'ın mührü</text>`;
   return u},
  panel:()=>{const s=S(),o=P().hl;return s.done.hali?`<h2>Kervansaray avlusu</h2><p>Kum saatinin durduğu sedirin halısı tamamlandı. Ortadaki desen bir ticaret mührü: <b>Tüccar Ferhat</b>'ın mührü. Halıyı birisi kaldırıp yeniden sermiş.</p><div class="row">${back}</div>`:
   `<h2>Kervansaray avlusu</h2><p>Kum saatinin sedirindeki halının sağ yarısı sökülmüş. Dokumacı Nevin: "Desen ${o.rot?'<b>ortadan döndürülünce</b> aynı kalır: sol üstteki ilmek sağ altta tekrar eder':'<b>ayna gibi</b>: sağ yarı, sol yarının yansıması'}." Sağdaki ilmeklere dokunarak rengini değiştir.</p><div class="row">${E.hintBtn('hali')}${back}</div>`}},

 carsi:{dark:.1,sky:['#f4c890','#fae0b8','#fff2dc'],
  sound:()=>({drone:[146.8,220],ev:[['bell',6,12],['tick',2,4]]}),
  hid:()=>[{id:'kedi7',x:70,y:720,kind:'secret',art:`<g transform="translate(70,720)"><path d="M-16 14 Q-18 -6 -10 -12 L-12 -24 L-3 -14 H3 L12 -24 L10 -12 Q18 -6 16 14Z" fill="${INK}"/><ellipse cx="-6" cy="-4" rx="3" ry="2.2" fill="#d8ff6a"/><ellipse cx="6" cy="-4" rx="3" ry="2.2" fill="#d8ff6a"/></g>`}],
  art:()=>sky+[0,1,2,3].map(i=>`<path d="M${i*150} 180 L${i*150+75} 130 L${i*150+150} 180Z" fill="${[TERRA,TURQ,'#e8a060',TERRA][i]}" opacity=".8"/>`).join('')+`<rect x="0" y="640" width="600" height="160" fill="#d8b078"/>`+person('nevin',520,800,.9),
  ui:()=>{const o=P().cs,s=S();let u=`<rect x="50" y="210" width="500" height="${70+o.rates.length*64}" rx="10" fill="${CREAM}" stroke="#8a5a3a" stroke-width="2"/><text x="300" y="246" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="19" fill="${INK}">Çarşının takas tablosu</text>`;
   o.rates.forEach(([a,A,b,B],i)=>{const y=296+i*64;u+=`<text x="300" y="${y}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="26" fill="${INK}">${a} ${A}  =  ${b} ${B}</text>`});
   const y=300+o.rates.length*64+30;u+=`<rect x="50" y="${y}" width="500" height="80" rx="10" fill="#fff" stroke="${TERRA}" stroke-width="2"/><text x="300" y="${y+34}" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="17" fill="${INK}">Camcının defteri: "Ferhat Efendi kum saati camına</text><text x="300" y="${y+60}" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="17" fill="${INK}">${o.q} ${o.from} verdi, ben de ${o.to} karşılığı saydım."</text>`;
   return u},
  panel:()=>{const s=S(),o=P().cs;return s.done.carsi?`<h2>Baharat çarşısı</h2><p>Camcı onayladı: Ferhat, gümüş kum saatiyle aynı boyda boş bir cam ve iki torba kırmızı kum almış. Bedeli <b>${o.opts[o.ans]} ${o.to}</b>.</p><div class="row">${back}</div>`:
   `<h2>Baharat çarşısı</h2><p>Camcı, Ferhat'ın ödemesini kaç <b>${o.to}</b> olarak saydığını hatırlamıyor. Takas tablosunu zincirle ve hesapla.</p><div class="row">${o.opts.map((v,i)=>`<button class="btn ${s.st.cbad.includes(i)?'':'amb'}" data-k="cp:${i}"${s.st.cbad.includes(i)?' disabled':''}>${v} ${o.to}</button>`).join('')}</div><div class="row" style="margin-top:8px">${E.hintBtn('carsi')}${back}</div>`}},

 kuyu:{dark:.14,sky:['#e8c090','#f4d8b0','#fcecd4'],
  sound:()=>({wind:[700,.03],drone:[98,146.8],ev:[['drip',2,5]]}),
  hid:()=>[{id:'kertenkele',x:530,y:300,kind:'secret',lens:'mavi',art:`<g transform="translate(530,300)" fill="#3aa0ff"><ellipse rx="16" ry="5"/><path d="M14 0 Q30 4 36 -4" stroke="#3aa0ff" stroke-width="3" fill="none"/><path d="M-8 -4 L-12 -12 M6 -4 L10 -12 M-8 4 L-12 12 M6 4 L10 12" stroke="#3aa0ff" stroke-width="2"/></g>`}],
  art:()=>sky+dunes(600,DUNE)+`<rect x="80" y="160" width="440" height="430" rx="16" fill="#d8b480" stroke="${INK}" stroke-width="3"/>${rng(0,6).map(i=>`<path d="M80 ${230+i*64} H520" stroke="#c0985c" stroke-width="2"/>`).join('')}`,
  ui:()=>{const s=S(),o=P().ud,st=s.st,ok=s.done.kuyu;let u=`<text x="300" y="200" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="18" fill="${INK}">Kuyu taşındaki yazıt</text>`;
   o.w.forEach((W,i)=>{if(i<st.uq||ok)u+=`<text x="300" y="${236+i*28}" text-anchor="middle" font-family="Cinzel,serif" font-size="18" fill="#6a4a2a">${up(W.w)} → ${up(W.f)}</text>`});
   if(!ok){const W=o.w[st.uq],L=[...W.w],cw=Math.min(66,420/(L.length+1));const x0=300-(L.length+1)*cw/2;
    L.forEach((ch,i)=>u+=tile(x0+i*cw+3,440,cw-6,76,up(ch),{k:'ku:'+i,fs:34}));u+=tile(x0+L.length*cw+3,440,cw-6,76,'+'+up(W.sfx),{fs:24,bg:'#f4d8a8',op:.85});
    u+=`<text x="300" y="420" text-anchor="middle" font-family="Inter" font-weight="700" font-size="16" fill="${INK}">${st.uq+1}/${o.w.length} · Ek gelince hangi harf düşer?</text>`;
    u+=tile(220,540,160,54,'Düşmez',{k:'ku:yok',fs:20,ff:'Inter',bg:'#e8f4f4',st:TURQ})}
   return u},
  panel:()=>{const s=S();return s.done.kuyu?`<h2>Eski kuyu</h2><p>Yazıtın sonu: <i>"Kırmızı kum yalnız ${HN[P().hide].toLocaleLowerCase('tr')} çevresinde bulunur."</i> Sahte kum saatinin kumu da kırmızı!</p><div class="row">${back}</div>`:
   `<h2>Eski kuyu</h2><p>Kuyu taşındaki eski yazı aşınmış. Bazı kelimeler ek alınca bir ünlüsünü kaybeder (<b>ağız → ağzı</b>), bazıları kaybetmez (<b>kadın → kadını</b>). Düşen harfe dokun; düşmüyorsa "Düşmez" de.</p><div class="row">${E.hintBtn('kuyu')}${back}</div>`}},

 ahir:{dark:.12,sky:['#ecc494','#f6dcb4','#fff0d8'],
  sound:()=>({drone:[110,164.8],ev:[['creak',5,10]]}),
  art:()=>sky+`<rect x="0" y="0" width="600" height="800" fill="#d8a868" opacity=".25"/><rect x="0" y="470" width="600" height="330" fill="#d8b078"/>${rng(0,7).map(i=>`<path d="M${i*100} 0 V470" stroke="#b88a50" stroke-width="3"/>`).join('')}`,
  ui:()=>{const s=S(),o=P().dz,st=s.st,n=o.n,w=520/n;let u=`<rect x="40" y="196" width="520" height="${o.cl.length*30+20}" rx="8" fill="${CREAM}" stroke="#8a5a3a"/>`;
   o.cl.forEach((c,i)=>u+=`<text x="56" y="${222+i*30}" font-family="Inter" font-size="${n>4?15:16}" fill="${INK}">${i+1}. ${c.t}</text>`);
   u+=`<text x="60" y="${o.cl.length*30+250}" font-family="Inter" font-weight="700" font-size="13" fill="${INK}">◀ kervanın önü</text>`;
   st.ao.forEach((L,i)=>{const x=40+w*(i+.5),sel=st.asel===i;u+=`<g data-k="as:${i}" style="cursor:pointer"><rect x="${x-w/2+4}" y="440" width="${w-8}" height="200" rx="10" fill="${sel?'#fff2c0':'transparent'}" stroke="${sel?TERRA:'none'}" stroke-width="3"/>${camel(x-6,600,Math.min(1.1,w/90),INK,o.col[L],1)}<text x="${x}" y="630" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${INK}">${up(o.L[L])}</text><text x="${x}" y="666" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="18" fill="${INK}">${i+1}.</text></g>`});
   return u},
  panel:()=>{const s=S();return s.done.ahir?`<h2>Deve ahırı</h2><p>Kervan defterine göre dizilim doğru, ama defterde bir deve daha var: <b>Ferhat'ın devesi</b>. Gece ahırdan çıkmış; izleri ${HDIR[P().hide]} gidiyor.</p><div class="row">${back}</div>`:
   `<h2>Deve ahırı</h2><p>Deveci Ali, kervan defterine göre develeri sıraya dizmeye çalışıyor. İpuçlarına uyacak şekilde iki deveye sırayla dokunup yerlerini değiştir.</p><div class="row"><button class="btn pri" data-k="acheck">Kervanı dizdim</button>${E.hintBtn('ahir')}${back}</div>`}},

 cadir:{dark:.12,sky:['#f0c898','#f8dcb8','#fff2e0'],
  sound:()=>({drone:[130.8,196],ev:[['tick',4,7]]}),
  hid:()=>[{id:'tilki',x:540,y:740,kind:'secret',art:`<g transform="translate(540,740)" fill="${INK}"><path d="M-20 10 Q-18 -8 0 -8 L6 -20 L10 -8 L16 -20 L18 -4 Q24 4 16 10Z"/><path d="M-20 6 Q-40 0 -36 -14 Q-28 -2 -20 0Z"/></g>`}],
  art:()=>sky+`<path d="M0 160 L300 90 L600 160 V800 H0Z" fill="${CREAM}" opacity=".7"/><rect x="0" y="720" width="600" height="80" fill="#c8603a" opacity=".4"/>`,
  ui:()=>{const s=S(),o=P().fk,st=s.st,F=o.f;let u='';const real=FT.map(()=>0),fake=FT.map((_,i)=>o.d.includes(i)?1:0);
   u+=`<text x="300" y="186" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="16" fill="${INK}">Eski çizim: gerçek kum saati</text><g transform="translate(300,330) scale(.9)">${hg(real)}${st.ff.map(j=>`<circle cx="${FT[j][0]}" cy="${FT[j][1]}" r="18" fill="none" stroke="${TURQ}" stroke-width="4"/>`).join('')}</g>`;
   u+=`<text x="300" y="486" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="16" fill="${INK}">Avludaki kum saati</text><g transform="translate(300,630) scale(.9)">${hg(fake)}${FT.map(([x,y],j)=>`<circle data-k="fd:${j}" cx="${x}" cy="${y}" r="16" fill="transparent" style="cursor:pointer"/>`).join('')}${st.ff.map(j=>`<circle cx="${FT[j][0]}" cy="${FT[j][1]}" r="18" fill="none" stroke="${TURQ}" stroke-width="4" pointer-events="none"/>`).join('')}</g>`;
   return u},
  panel:()=>{const s=S(),o=P().fk;return s.done.cadir?`<h2>Tüccar çadırı</h2><p>Avludaki kum saati gerçeğin kopyası: ${o.d.length} ayrıntı tutmuyor. Biri gerçeğini <b>sahtesiyle değiştirmiş</b>.</p><div class="row">${back}</div>`:
   `<h2>Tüccar çadırı</h2><p>Ferhat'ın çadırında kum saatinin eski bir çizimi asılı. Avludakiyle karşılaştır: alttaki resimde <b>${o.d.length}</b> fark var, farklı yere dokun. <span class="muted">${s.st.ff.length}/${o.d.length} bulundu</span></p><div class="row">${E.hintBtn('cadir')}${back}</div>`}},

 saklanma:{dark:.2,sky:['#d8a070','#e8bc8c','#f4d4a8'],
  sound:()=>({wind:[1100,.07],drone:[73.4,110],ev:[['bell',10,18]]}),
  art:()=>sky+`<rect width="600" height="800" fill="#e0b078" opacity=".35"/>`,
  ui:()=>{const s=S(),o=P().mz,st=s.st,bw=2*o.W+1,bh=2*o.H+1,cs=Math.min(520/bw,540/bh),gx=300-bw*cs/2,gy=180,ok=s.done.final,pr=2*st.mr+1,pc=2*st.mc+1,R=o.rad;let u=`<rect x="${gx}" y="${gy}" width="${bw*cs}" height="${bh*cs}" fill="#c8945c"/>`;
   for(let r=0;r<bh;r++)for(let c=0;c<bw;c++){const dd=Math.hypot(r-pr,c-pc),vis=ok||dd<=R;if(!vis)continue;const op=ok?1:Math.max(.25,1-dd/(R+1));
    u+=`<rect x="${gx+c*cs}" y="${gy+r*cs}" width="${cs+.5}" height="${cs+.5}" fill="${o.B[r*bw+c]?'#6a4028':'#f6e2bc'}" opacity="${op.toFixed(2)}"/>`}
   u+=`<g transform="translate(${gx+(bw-1.5)*cs},${gy+(bh-1.5)*cs})"><circle r="${cs*.45}" fill="${TURQ}"/><path d="M-${cs*.2} ${cs*.2} L0 -${cs*.25} L${cs*.2} ${cs*.2}Z" fill="${CREAM}"/></g>`;
   u+=`<circle cx="${gx+(pc+.5)*cs}" cy="${gy+(pr+.5)*cs}" r="${cs*.4}" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>`;
   return u},
  panel:()=>{return `<h2>Kum fırtınası</h2><p>Ferhat gerçek kum saatiyle ${HDIR[P().hide]} kaçıyor, ama kum fırtınası çıktı! Fenerin ışığı yalnız çevreni aydınlatıyor. Okları kullanarak sağ alttaki turkuaz işarete ulaş.</p><div class="row" style="justify-content:center"><button class="btn amb" data-k="mz:u" style="min-width:64px">▲</button></div><div class="row" style="justify-content:center;margin-top:6px"><button class="btn amb" data-k="mz:l" style="min-width:64px">◀</button><button class="btn amb" data-k="mz:d" style="min-width:64px">▼</button><button class="btn amb" data-k="mz:r" style="min-width:64px">▶</button></div><div class="row" style="margin-top:8px">${E.hintBtn('final')}</div>`}},

 son:{noDark:1,sky:['#ffc890','#ffe0b8','#fff4e4'],
  sound:()=>({drone:[130.8,164.8,196],ev:[['bell',3,6]]}),
  art:()=>sky+`<circle cx="300" cy="320" r="90" fill="#fff0c0"/>`+serai(300,470,1.1)+`<rect x="0" y="470" width="600" height="330" fill="${SAND}"/>`+camel(120,640,1.2,INK,TURQ)+person('selim',260,800,1,GOLD)+person('nevin',360,800,.95,GOLD)+person('ali',450,800,.9,GOLD)+person('ferhat',550,800,.9,TERRA),
  ui:()=>'',
  panel:()=>`<h2>Kum yeniden akıyor</h2><p>Gerçek Gümüş Kum Saati sedirine döndü; kumu, yüz yıldır olduğu gibi tam bir saatte akıyor. Ferhat'ın heybesinden Mahir'e yazılmış bir not çıktı.</p><div class="row"><button class="btn pri" data-k="end">Vakayı kapat</button></div>`}
};

// ---------- kanıtlar ----------
const CARDS_={
 hali:{t:'Halıdaki mühür',x:"Kum saatinin sedirindeki halının deseninde Ferhat'ın ticaret mührü; halı kaldırılıp yeniden serilmiş.",src:'Kervansaray avlusu',sup:{q1:'ferhat'}},
 cam:{t:'Camcının defteri',x:'Ferhat, kum saatiyle aynı boyda boş bir cam ve iki torba kırmızı kum almış.',src:'Baharat çarşısı',sup:{q1:'ferhat',q2:'degis'}},
 kum:{t:'Kırmızı kum',x:o=>`Kuyu yazıtı: kırmızı kum yalnız ${HN[o.hide].toLocaleLowerCase('tr')} çevresinde bulunur. Sahte saatin kumu da kırmızı.`,src:'Eski kuyu',sup:{q3:o=>o.hide}},
 deve:{t:'Eksik deve',x:o=>`Ferhat'ın devesi gece ahırdan çıkmış; izleri ${HDIR[o.hide]} gidiyor.`,src:'Deve ahırı',sup:{q1:'ferhat',q3:o=>o.hide}},
 sahte:{t:'Sahte kum saati',x:'Avludaki kum saati, eski çizimdeki gerçeğiyle aynı değil: bir kopya.',src:'Tüccar çadırı',sup:{q2:'degis'}},
 muhur:{t:'Mühür izi',x:"Kırmızı ışıkta kumda bir mühür yüzüğünün izi: Ferhat'ın mührü.",src:'Kervan yolu (kırmızı cam)',sup:{q1:'ferhat'}},
 mektup:{t:"Ferhat'ın mektubu",x:'"Gerçeğini aldım, yerine kopyasını koydum."',src:'Defter',sup:{q1:'ferhat',q2:'degis'}},
 akmiyor:{t:'Akmayan kum',x:'Selim: "Kum saati yerinde, ama kumu akmıyor; sanki başka bir kum."',src:'Kervanbaşı Selim',sup:{q2:'degis'}},
 tavsiye:{t:'Son anda katılan',x:'Selim: "Ferhat bu kervana son anda katıldı, Kaptan Mahir\'in tavsiyesiyle."',src:'Kervanbaşı Selim',sup:{q1:'ferhat'}},
 avlu:{t:'Avludaki deveci',x:'Nevin: "Gece Deveci Ali\'yi avluda gördüm."',src:'Dokumacı Nevin',sup:{q1:'ali'}},
 kutu:{t:'Ölçülü kutu',x:'Nevin: "Ferhat benden tam kum saati boyunda, keçe kaplı bir kutu istedi."',src:'Dokumacı Nevin',sup:{q1:'ferhat'}},
 su:{t:'Develere su',x:'Ali: "Ben avluda develere su veriyordum, o kadar."',src:'Deveci Ali'},
 dokme:{t:'Kum sesi',x:'Ali: "Gece bir çadırdan kum dökülür gibi bir ses geldi."',src:'Deveci Ali',sup:{q2:'degis'}},
 gece:{t:'"Gece çaldılar"',x:'Ferhat: "Hırsız gece gelip çalmış, sabah kaçıp gitmiştir."',src:'Tüccar Ferhat',sup:{q2:'gece'}},
 suphe:{t:'"Deveciden şüphelen"',x:'Ferhat: "Ben olsam deveciden şüphelenirim; hep avlunun çevresinde."',src:'Tüccar Ferhat',sup:{q1:'ali'}},
 bardak:{t:'Kırık bardaklar',x:'Ferhat camı "kırılan bardaklar için" aldığını söyledi; ama camcı bardak satmaz.',src:'Tüccar Ferhat',sup:{q1:'ferhat'}}};
const QUESTIONS=[
 {id:'q1',q:'Kum saatini kim aldı?',need:2,opts:()=>[['selim','Kervanbaşı Selim'],['nevin','Dokumacı Nevin'],['ali','Deveci Ali'],['ferhat','Tüccar Ferhat']],answer:()=>'ferhat',ok:"Tüccar Ferhat: mühür, camcının defteri ve eksik deve onu gösteriyor.",
  wrong:a=>({selim:'Selim kum saatinin sahte olduğunu ilk fark eden kişi.',nevin:'Nevin halıyı dokudu, ama mühür onun değil.',ali:'Ali\'yi avluda gören kim, onu suçlayan kim?'})[a]},
 {id:'q2',q:'Nasıl aldı?',need:2,opts:()=>[['degis','Sahtesiyle değiştirdi'],['gece','Gece çadırdan çaldı'],['gom','Kuma gömdü'],['sat','Çarşıda sattı']],answer:()=>'degis',ok:'Kum saati sahtesiyle değiştirildi: bu yüzden kimse kaybolduğunu fark etmedi.',
  wrong:a=>({gece:'Kum saati kaybolmadı; yerinde başka bir saat duruyor.',gom:'Avludaki saat duruyor, gömülen bir şey yok.',sat:'Çarşıda satılmadı; aksine çarşıdan cam alındı.'})[a]},
 {id:'q3',q:'Gerçek kum saati nerede?',need:2,opts:()=>HIDES.map(k=>[k,HN[k]]),answer:o=>o.hide,ok:'Yer belli. Yolun sonundaki yazıya dokun.',wrong:()=>'Kırmızı kum ve deve izleri başka yeri gösteriyor.'}];
const T={TP:['Selim','Nevin','Ali','Ferhat'],TPF:['Kervanbaşı Selim','Dokumacı Nevin','Deveci Ali','Tüccar Ferhat'],TALK:[
 [{id:'akmiyor',q:'Kum saatinde ne tuhaf?',a:'Yerinde duruyor ama kumu akmıyor. Yüz yıldır tam bir saatte akardı. Sanki başka bir kum.',card:'akmiyor'},{id:'ferhat',q:'Kervana yeni kim katıldı?',a:"Tüccar Ferhat. Son anda geldi, Kaptan Mahir'in tavsiye mektubuyla.",card:'tavsiye'}],
 [{id:'gece',q:'Gece bir şey gördün mü?',a:"Deveci Ali'yi avluda gördüm, sedirin yanından geçiyordu.",card:'avlu'},{id:'kutu',need:'cam',q:'Ferhat senden bir şey istedi mi?',a:'Tam kum saati boyunda, içi keçe kaplı bir kutu istedi. "Hediye" dedi.',card:'kutu'}],
 [{id:'avlu',q:'Gece avluda ne yapıyordun?',a:'Develere su veriyordum, o kadar. Kum saatine dokunmadım bile.',card:'su'},{id:'ses',q:'Gece bir ses duydun mu?',a:'Bir çadırdan kum dökülür gibi bir ses geldi. Hışır hışır.',card:'dokme'}],
 [{id:'cal',q:'Sence ne oldu?',a:'Hırsız gece gelip çalmış, sabah kaçıp gitmiştir. Çölde iz mi kalır?',card:'gece'},{id:'ali',q:'Kimden şüphelenirsin?',a:'Ben olsam deveciden şüphelenirim. Hep avlunun çevresinde.',card:'suphe'},{id:'cam',need:'cam',q:'Camcıdan ne aldın?',a:'Cam mı? Kervanda kırılan bardaklar için aldım… Evet, bardak.',card:'bardak'}]]};

// ---------- üreticiler ----------
const UD=[['ağız','ağzı',2,'ı'],['burun','burnu',3,'u'],['oğul','oğlu',2,'u'],['alın','alnı',2,'ı'],['beyin','beyni',3,'i'],['karın','karnı',3,'ı'],['boyun','boynu',3,'u'],['akıl','aklı',2,'ı'],['gönül','gönlü',3,'ü'],['şehir','şehri',3,'i'],['nehir','nehri',3,'i'],['ömür','ömrü',2,'ü'],['sabır','sabrı',3,'ı'],['fikir','fikri',3,'i']];
const UN=[['kadın','kadını','ı'],['okul','okulu','u'],['davul','davulu','u'],['bulut','bulutu','u'],['konum','konumu','u'],['ölüm','ölümü','ü'],['düğün','düğünü','ü'],['kumul','kumulu','u']];
const LOADS=['tuz','ipek','baharat','halı','su'],LCOL=['#f6f6f0','#c83a8a','#e87a2a','#8a3a2a','#3a8ac8'];
const cap=s=>s[0].toLocaleUpperCase('tr')+s.slice(1);
const ITEMS=['baharat','kumaş','hurma','tuz','ipek','lokum'];

EK.add({
 id:'vaka7',title:'Vaka 7 · Kum Saati',start:'map',scenes,
 thumb:`<rect width="80" height="80" fill="#fae0b8"/><circle cx="58" cy="22" r="10" fill="#fff2c0"/><path d="M0 56 Q20 44 40 52 T80 50 V80 H0Z" fill="${DUNE}"/><path d="M30 18 H50 M30 62 H50 M32 18 Q32 34 40 40 Q32 46 32 62 M48 18 Q48 34 40 40 Q48 46 48 62" stroke="${INK}" stroke-width="2.5" fill="none"/><path d="M34 58 Q40 48 46 58Z" fill="${TERRA}"/>`,
 blurb:'Kervansarayın yüz yıllık Gümüş Kum Saati yerinde duruyor, ama kumu akmıyor.',
 region:'Çöl kervansarayı',color:'#e8a050',dark:.1,
 badges:[{id:'kervan',n:'Kervanbaşı',d:'Develeri ilk denemede doğru diz.',g:'sun2',t:s=>!s.st.amiss}],
 opening:[{art:`<rect width="300" height="170" fill="#f4d8a8"/><rect x="50" y="20" width="200" height="130" fill="#fffaf0" stroke="#8a6a40" stroke-width="2"/><text x="150" y="70" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="13" fill="${INK}">"…kum saatli sandık</text><text x="150" y="92" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="13" fill="${INK}">kervansaraydan gelecek."</text><text x="220" y="130" font-family="Georgia" font-size="12" fill="${INK}">— M.</text>`,t:"Kaptan Mahir'in defterindeki not seni çölün ortasındaki eski bir kervansaraya getirdi."},
  {art:`<rect width="300" height="170" fill="#fae0b8"/><circle cx="240" cy="40" r="22" fill="#fff2c0"/>${serai(150,120,.7)}<rect y="120" width="300" height="50" fill="${SAND}"/>${camel(60,160,.6,INK,TURQ)}`,t:'Kervansarayın avlusunda yüz yıllık <b>Gümüş Kum Saati</b> durur. Kumu tam bir saatte akar; kervanlar yola onunla çıkar.'},
  {art:`<rect width="300" height="170" fill="#f0c890"/><g transform="translate(110,90) scale(.5)">${hg(FT.map(()=>0))}</g>${person('selim',240,168,.8,GOLD)}`,t:'Kervanbaşı <b>Selim</b>: "Bu sabah kum hiç akmadı, Fenerci. Bu bizim saatimiz değil. Kim aldı, nasıl, nereye?"'}],
 fragments:['m1','m2','m3','yazit','deve'],
 PL:STOP,puzzles:['hali','carsi','kuyu','ahir','cadir','q1','q2','q3','final'],
 runes:[],letterFr:['m1','m2','m3'],letterTitle:"Ferhat'ın mektubu",
 cards:CARDS_,questions:QUESTIONS,
 startLenses:['mavi','kirmizi'],
 onLetter:()=>E.card('mektup'),
 onEnter:n=>{if(n!=='map')K.entry('sandin',1300)},
 fixState:s=>{s.st.asked=s.st.asked||{};s.st.cv=Math.round(s.st.cv||0)},
 lenses:{mavi:{name:'Mavi cam',desc:'Mavi ışık serin gölgeleri ve suyu gösterir.'},kirmizi:{name:'Kırmızı cam',desc:'Kırmızı ışık kumdaki izleri gösterir.'}},
 inkLens:'mavi',oilRate:.17,oilPanelAt:70,
 onKey:e=>{if(S().scene!=='saklanma')return;const d={ArrowUp:'u',ArrowDown:'d',ArrowLeft:'l',ArrowRight:'r'}[e.key];if(d){e.preventDefault();mzMove(d)}},
 soundKey:s=>s.done.final?'d':'',
 secrets:{akrep:{name:'Akrep',msg:'Taşın gölgesinde bir akrep. Dikkat!'},kertenkele:{name:'Kertenkele',msg:'Mavi ışıkta kuyu taşında serinleyen bir kertenkele.'},kedi7:{name:'Çarşı kedisi',msg:'Baharat çuvallarının arasında bir kedi: +1 ateş böceği.',reward:s=>s.ff+=1},tilki:{name:'Çöl tilkisi',msg:'Çadırın dibinde kocaman kulaklı bir çöl tilkisi.'}},
 ranks:[[1500,'Efsane Fenerci'],[1000,'Usta Fenerci'],[-1e9,'Çırak Fenerci']],
 endText:'Kum yeniden akıyor. Ferhat\'ın heybesinden çıkan notta Mahir\'e bir sonraki iş yazıyordu: "Cam serada büyüyen çiçek."',
 teaser:'Ferhat\'ın notunda bir botanik bahçesinin camlı serası geçiyor. Yeni vaka yakında.',
 next:'Cam Sera',
 generate(R,lv='normal'){const o={};o.hide=R.pick(HIDES);const li={kolay:0,normal:1,usta:2}[lv];
  // halı
  {const N=[6,8,8][li],k=[2,3,3][li],rot=li===2,g=[];for(let r=0;r<N;r++)for(let c=0;c<N;c++)g.push(c<N/2?R.int(k):0);
   for(let r=0;r<N;r++)for(let c=N/2;c<N;c++)g[r*N+c]=rot?g[(N-1-r)*N+(N-1-c)]:g[r*N+(N-1-c)];
   const hv=g.map((v,i)=>i%N<N/2?v:0),right=[];for(let r=0;r<N;r++)for(let c=N/2;c<N;c++)right.push(r*N+c);
   const pre=R.shuffle(right).slice(0,Math.round(right.length*[.5,.5,.4][li]));pre.forEach(i=>hv[i]=g[i]);
   if(right.every(i=>hv[i]===g[i])){const i=right.find(i=>g[i]!==0)??right[0];hv[i]=(g[i]+1)%k}
   o.hl={N,k,rot,g,hv}}
  // çarşı
  for(let t=0;t<300&&!o.cs;t++){const n=[1,2,3][li],it=R.shuffle(ITEMS).slice(0,n+1),rates=[];let num=1,den=1;
   for(let i=0;i<n;i++){const a=li?1+R.int(3):1,b=a+1+R.int(4);rates.push([a,it[i],b,it[i+1]]);num*=b;den*=a}
   const q=[2,3,4,5,6,8,10,12][R.int(8)];if((q*num)%den)continue;const ans=q*num/den;if(ans>200||ans<4)continue;
   const opts=new Set([ans]);let tt=0;while(opts.size<4&&tt++<50){const d=R.pick([-2,-1,1,2,3]),v=Math.max(2,Math.round(ans+d*Math.max(1,Math.round(ans/(4+R.int(4))))));opts.add(v)}if(opts.size<4)continue;
   const so=R.shuffle([...opts]);o.cs={rates:li===2?R.shuffle(rates):rates,q,from:it[0],to:it[n],opts:so,ans:so.indexOf(ans)}}
  // kuyu
  {const nD=[3,3,4][li],nN=[1,2,2][li];const w=R.shuffle([...R.shuffle(UD).slice(0,nD).map(([w,f,d,s])=>({w,f,d,sfx:s})),...R.shuffle(UN).slice(0,nN).map(([w,f,s])=>({w,f,d:-1,sfx:s}))]);o.ud={w}}
  // ahır
  {const n=[3,4,5][li],L=R.shuffle(rng(0,5)).slice(0,n),perms=[];const perm=a=>a.length<2?[a]:a.flatMap((x,i)=>perm([...a.slice(0,i),...a.slice(i+1)]).map(p=>[x,...p]));
   const all=perm(L),sol=R.pick(all),pos=(p,x)=>p.indexOf(x),nm=x=>LOADS[x];
   const cand=[];for(const a of L)for(const b of L){if(a===b)continue;cand.push({t:`${cap(nm(a))} taşıyan deve, ${nm(b)} taşıyanın önünde.`,f:p=>pos(p,a)<pos(p,b)});
    cand.push({t:`${cap(nm(b))} taşıyan deve, ${nm(a)} taşıyanın hemen arkasında.`,f:p=>pos(p,b)===pos(p,a)+1});if(a<b)cand.push({t:`${cap(nm(a))} ve ${nm(b)} taşıyan develer yan yana.`,f:p=>Math.abs(pos(p,a)-pos(p,b))===1});
    if(a<b)cand.push({t:`${cap(nm(a))} ve ${nm(b)} taşıyan develer yan yana değil.`,f:p=>Math.abs(pos(p,a)-pos(p,b))>1})}
   for(const a of L){if(li<2)for(let k=0;k<n;k++)cand.push({t:`${cap(nm(a))} taşıyan deve ${k+1}. sırada.`,f:p=>pos(p,a)===k});if(n>2){cand.push({t:`${cap(nm(a))} taşıyan deve ne en önde ne en sonda.`,f:p=>pos(p,a)>0&&pos(p,a)<n-1});cand.push({t:`${cap(nm(a))} taşıyan deve en önde değil.`,f:p=>pos(p,a)>0})}}
   const good=R.shuffle(cand.filter(c=>c.f(sol)));let left=all,cl=[];for(const c of good){const nl=left.filter(c.f);if(nl.length<left.length){cl.push(c);left=nl}if(left.length===1)break}
   for(let i=cl.length-1;i>=0;i--){const rest=cl.filter((_,j)=>j!==i);if(all.filter(p=>rest.every(r=>r.f(p))).length===1)cl=rest}
   let ao;do{ao=R.shuffle(L)}while(ao.join()===sol.join());o.dz={n,L:LOADS,col:LCOL,sol,cl,ao}}
  // çadır
  {const easy=[0,3,4,5,10,12],nd=[3,5,6][li];o.fk={d:li===0?R.shuffle(easy).slice(0,nd):R.shuffle(rng(0,FT.length)).slice(0,nd)}}
  // labirent
  {const W=[6,8,9][li],H=[7,9,10][li],bw=2*W+1,bh=2*H+1,B=Array(bw*bh).fill(1),seen=new Set();const st=[[0,0]];seen.add('0,0');B[1*bw+1]=0;
   while(st.length){const [r,c]=st[st.length-1],nb=R.shuffle([[1,0],[-1,0],[0,1],[0,-1]]).map(([dr,dc])=>[r+dr,c+dc,dr,dc]).filter(([nr,nc])=>nr>=0&&nc>=0&&nr<H&&nc<W&&!seen.has(nr+','+nc));
    if(!nb.length){st.pop();continue}const [nr,nc,dr,dc]=nb[0];seen.add(nr+','+nc);B[(2*r+1+dr)*bw+(2*c+1+dc)]=0;B[(2*nr+1)*bw+(2*nc+1)]=0;st.push([nr,nc])}
   const extra=[3,5,6][li];let op=0,tr=0;while(op<extra&&tr++<500){const r=1+R.int(bh-2),c=1+R.int(bw-2);if(B[r*bw+c]&&((r%2===1&&c%2===0)||(r%2===0&&c%2===1))){B[r*bw+c]=0;op++}}
   o.mz={W,H,B,rad:[5.5,3.6,2.6][li]}}
  do{o.ltrOrd=R.shuffle([0,1,2])}while(o.ltrOrd.join()==='0,1,2');do{o.ltrFlip=[0,1,2].map(()=>R.int(2))}while(!o.ltrFlip.some(Boolean));
  return o},
 freshState:o=>({cv:0,hv:[...o.hl.hv],cbad:[],uq:0,ao:[...o.dz.ao],asel:null,amiss:0,ff:[],mr:0,mc:0,msteps:0,asked:{}}),
 letter:()=>['"Kum saatinin kopyasını camcıya yaptırdım."','"Gerçeğini aldım, yerine kopyasını koydum."','"Mahir\'e söyle: sıradaki iş cam serada."'],
 ink:o=>`Saat ${HN[o.hide].toLocaleLowerCase('tr')} içinde. — F.`,
 evidence:(o,s)=>`<h3>Takas tablosu</h3><p>${o.cs.rates.map(([a,A,b,B])=>`${a} ${A} = ${b} ${B}`).join(' · ')}</p>`,
 hints:{hali:o=>o.hl.rot?'Her ilmek, halının merkezine göre karşı köşedeki ilmekle aynı renk: sol üstteki ilmek sağ altta, sol alttaki sağ üstte.':'Her satır kendi içinde ayna: soldan 1. ilmek sağdan 1. ilmekle, soldan 2. sağdan 2. ile aynı renk.',
  carsi:o=>{const c=o.cs;let s=`${c.q} ${c.from}`;return `Zinciri sırayla izle: ${c.q} ${c.from} ile başla ve her takasta oranla çarp. Cevap: ${c.opts[c.ans]} ${c.to}.`},
  kuyu:o=>{const W=o.ud.w[Math.min(S().st.uq,o.ud.w.length-1)];return W.d<0?`${up(W.w)} ek alınca harf kaybetmez: ${up(W.f)}.`:`${up(W.w)} + ${W.sfx} = ${up(W.f)}: ${W.d+1}. harf düşer.`},
  ahir:o=>`Doğru dizilim önden arkaya: ${o.dz.sol.map(x=>o.dz.L[x]).join(', ')}.`,
  cadir:o=>{const left=o.fk.d.filter(j=>!S().st.ff.includes(j));return left.length?`Şuraya bak: ${FT[left[0]][2].toLocaleLowerCase('tr')}.`:'Hepsini buldun.'},
  final:o=>{const st=S().st,p=mzPath(o.mz,st.mr,st.mc).slice(0,6);return 'Sonraki adımlar: '+p.map(d=>({u:'yukarı',d:'aşağı',l:'sola',r:'sağa'})[d]).join(', ')+'.'},
  pano:'Kim için mühür izi, halıdaki mühür, camcının defteri ve eksik deve. Nasıl için akmayan kum, sahte kum saati ve kum sesi. Yer için kırmızı kum ve deve izleri. "Gece çaldılar" ve "deveciden şüphelen" yanıltmak için.'},
 actions:{cv:cvGo,ht:hTap,cp:cPick,ku:kTap,as:aTap,acheck:aCheck,fd:fTap,mz:mzMove,
  hideout:()=>{if(!qsDone())return;E.go('saklanma');setTimeout(()=>E.toast('Kum fırtınası! Fenerini yakın tut.'),700)},
  talk:b=>K.talk(+b,T),ask:b=>K.ask(b,T)}
});
})();
