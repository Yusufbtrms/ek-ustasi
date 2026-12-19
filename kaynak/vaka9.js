// Vaka 9: Ebru Atölyesi. Eski kâğıt ve ebru atölyesi: su yeşili, leylak ve şeftali, mermer desenli pastel tonlar.
// Harita katlanmış bir kâğıt: kıvrımlara dokundukça kâğıt açılır ve yeni köşeler görünür. Sahnelere girişte kâğıt ortadan açılır.
(()=>{
const E=EK,SFX=E.SFX,K=E.kit,up=K.up,rng=K.rng;
const S=()=>E.S,P=()=>E.P;
const INK='#1e3448',AQUA='#3aa0b0',LILAC='#b8a0d8',PEACH='#f0b898',PAPER='#fbf6ea',ROSE='#d87890',GOLD='#e8b850';
const sky=`<rect width="600" height="800" fill="url(#sky)"/>`;
const tile=(x,y,w,h,ch,o={})=>K.tile(x,y,w,h,ch,{st:'#5a7a8a',c:INK,bg:PAPER,...o});
const back=`<button class="btn" data-k="go:map">Haritaya dön</button>`;

const HIDES=['kurutma','kazan','mahzen','cati'];
const HN={kurutma:'Kurutma ipleri',kazan:'Boya kazanı',mahzen:'Kâğıt mahzeni',cati:'Çatı arası'};
const HDIR={kurutma:'kurutma iplerine',kazan:'boya kazanına',mahzen:'kâğıt mahzenine',cati:'çatı arasına'};
const RES={kurutma:'kurutma ipinin mandal izi',kazan:'kazan isi',mahzen:'mahzen rutubeti',cati:'çatı arasının tozu'};

// ---------- çizim ----------
const EC=['#d85a5a','#3a7ad8','#e8c040','#3aa070','#8a5ac8','#f4f0e8','#e88a3a'];
const ECN=['Kırmızı','Çivit','Sarı','Yeşil','Mor','Beyaz','Turuncu'];
function marble(x,y,w,h,seed=1){let g=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f4ecdc"/>`;for(let i=0;i<7;i++){const cx=x+((i*97+seed*53)%w),cy=y+((i*61+seed*29)%h),r=18+(i*13+seed)%26,c=[AQUA,LILAC,PEACH,ROSE,GOLD][(i+seed)%5];g+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}" opacity=".55"/><circle cx="${cx}" cy="${cy}" r="${r*.55}" fill="#fff" opacity=".5"/>`}
 return `<g><clipPath id="mc${seed}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#mc${seed})">${g}${rng(0,6).map(i=>`<path d="M${x} ${y+i*h/6+8} Q${x+w/3} ${y+i*h/6-8} ${x+w/2} ${y+i*h/6+6} T${x+w} ${y+i*h/6}" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/>`).join('')}</g></g>`}
function person(k,x,y,s=1,glow){const st=`stroke="${glow||'#e0f4f4'}" stroke-width="1.2"`,F=INK;
 const head={nuri:`<path d="M-17 -110 Q0 -128 17 -110 V-104 H-17Z" fill="${F}" ${st}/><path d="M-10 -88 Q0 -70 10 -88 Q0 -60 -10 -88Z" fill="#e8e8e0"/>`,melek:`<path d="M-18 -96 Q-20 -124 0 -124 Q20 -124 18 -96 Q22 -80 16 -70 L-16 -70 Q-22 -80 -18 -96Z" fill="${F}" ${st}/><circle cx="14" cy="-112" r="5" fill="${ROSE}"/>`,
  rustem:`<path d="M-18 -110 H18 L14 -126 H-14Z" fill="${F}" ${st}/><rect x="-30" y="-70" width="16" height="44" fill="${PAPER}" stroke="${F}"/>`,sinan:`<path d="M-16 -112 Q0 -136 16 -112 Z" fill="${F}" ${st}/><path d="M18 -70 L36 -98" stroke="${F}" stroke-width="3"/><path d="M36 -98 L38 -104" stroke="${GOLD}" stroke-width="3"/>`}[k]||'';
 return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-26 0 Q-32 -60 -14 -84 Q0 -94 14 -84 Q32 -60 26 0Z" fill="${F}" ${st}/><circle cx="0" cy="-100" r="15" fill="${F}" ${st}/>${head}</g>`}

// ---------- harita: katlanmış kâğıt ----------
const CELL=[['katlama','Kâğıt odası'],['ebru','Ebru teknesi'],['boya','Boya rafı'],['parca','Kesim masası'],['cilt','Cilt tezgâhı'],['kapi','Atölye kapısı']];
const CW=250,CH=165,CX=50,CY=200,cellXY=i=>[CX+(i%2)*CW,CY+Math.floor(i/2)*CH];
const allDone=()=>CELL.slice(0,5).every(l=>S().done[l[0]]);
const qsDone=()=>{const d=S().done;return d.q1&&d.q2&&d.q3};
const adj=(a,b)=>(Math.abs(a%2-b%2)+Math.abs(Math.floor(a/2)-Math.floor(b/2)))===1;
function cellArt(k,x,y){const cx=x+CW/2,cy=y+CH/2-10;const g={katlama:`<path d="M${cx-50} ${cy-36} H${cx+20} L${cx+50} ${cy-6} V${cy+34} H${cx-50}Z" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M${cx+20} ${cy-36} V${cy-6} H${cx+50}" fill="${PEACH}" stroke="${INK}" stroke-width="2"/><circle cx="${cx-20}" cy="${cy}" r="7" fill="${INK}"/>`,
 ebru:`<ellipse cx="${cx}" cy="${cy+10}" rx="80" ry="34" fill="#7a5a3a"/><ellipse cx="${cx}" cy="${cy+4}" rx="72" ry="26" fill="#cfe8ec"/>${[[-30,0,'#d85a5a'],[10,6,'#3a7ad8'],[36,-2,'#e8c040']].map(([a,b,c])=>`<circle cx="${cx+a}" cy="${cy+b}" r="12" fill="${c}"/><circle cx="${cx+a}" cy="${cy+b}" r="6" fill="#fff" opacity=".6"/>`).join('')}`,
 boya:`<path d="M${cx-80} ${cy+30} H${cx+80}" stroke="#8a6a4a" stroke-width="6"/>${[-60,-30,0,30,60].map((v,i)=>`<rect x="${cx+v-11}" y="${cy-6}" width="22" height="34" rx="4" fill="${EC[i]}" stroke="${INK}"/>`).join('')}`,
 parca:`<path d="M${cx-60} ${cy-30} L${cx+30} ${cy-34} L${cx+40} ${cy-10} L${cx+20} ${cy+4} L${cx+50} ${cy+30} L${cx-60} ${cy+30}Z" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M${cx+40} ${cy-46} L${cx+70} ${cy+10} M${cx+70} ${cy-46} L${cx+40} ${cy+10}" stroke="${INK}" stroke-width="3"/>`,
 cilt:`<rect x="${cx-60}" y="${cy-30}" width="120" height="60" fill="#8a4a3a" stroke="${INK}" stroke-width="2"/><path d="M${cx} ${cy-30} V${cy+30}" stroke="${GOLD}" stroke-width="3"/><path d="M${cx-50} ${cy-38} H${cx+50}" stroke="${INK}" stroke-width="2" stroke-dasharray="4 4"/>`,
 kapi:`<path d="M${cx-36} ${cy+36} V${cy-20} Q${cx} ${cy-56} ${cx+36} ${cy-20} V${cy+36}Z" fill="#6a4a3a" stroke="${INK}" stroke-width="2"/><circle cx="${cx+20}" cy="${cy+6}" r="4" fill="${GOLD}"/>`}[k];return g}
function mapUI(){const s=S(),op=s.st.op;let u=`<rect x="${CX-8}" y="${CY-8}" width="${CW*2+16}" height="${CH*3+16}" fill="#000" opacity=".06" rx="6"/>`;
 CELL.forEach(([k,n],i)=>{const [x,y]=cellXY(i),open=op.includes(i),can=!open&&op.some(j=>adj(i,j)),done=s.done[k];
  if(open){const fresh=s.st.fresh===i;u+=`<g data-k="${k==='kapi'?(qsDone()?'hideout':'kapi'):'go:'+k}" style="cursor:pointer"${fresh?` transform-origin="${x+CW/2} ${y+CH/2}"`:''}>${fresh?`<animateTransform attributeName="transform" type="scale" from="1 0.05" to="1 1" dur=".45s" additive="sum" fill="freeze" calcMode="spline" keySplines=".2 .8 .3 1" keyTimes="0;1"/>`:''}<g${fresh?` transform="translate(0,0)"`:''}>${marble(x,y,CW,CH,i+2)}<rect x="${x}" y="${y}" width="${CW}" height="${CH}" fill="${PAPER}" opacity=".55"/>${cellArt(k,x,y)}<rect x="${x+20}" y="${y+CH-34}" width="${CW-40}" height="26" rx="13" fill="${done?AQUA:INK}" opacity=".9"/><text x="${x+CW/2}" y="${y+CH-16}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="14" fill="#fff">${k==='kapi'&&qsDone()?HN[P().hide]+' →':n}${done?' ✓':''}</text></g><rect x="${x}" y="${y}" width="${CW}" height="${CH}" fill="none" stroke="#c8b898" stroke-width="1.5"/></g>`}
  else u+=`<g${can?` data-k="uf:${i}" style="cursor:pointer"`:''}><rect x="${x}" y="${y}" width="${CW}" height="${CH}" fill="${can?'#e8dcc4':'#d8ccb4'}" stroke="#b8a888" stroke-width="1.5"/><path d="M${x} ${y} L${x+CW} ${y+CH} M${x+CW} ${y} L${x} ${y+CH}" stroke="#c8b898" stroke-width="1" opacity=".6"/>${can?`<g class="bob"><circle cx="${x+CW/2}" cy="${y+CH/2}" r="24" fill="${PEACH}" stroke="${INK}" stroke-width="2"/><path d="M${x+CW/2-10} ${y+CH/2+4} L${x+CW/2} ${y+CH/2-8} L${x+CW/2+10} ${y+CH/2+4}" stroke="${INK}" stroke-width="3" fill="none"/></g>`:''}</g>`});
 return u}
function unfold(i){const s=S();i=+i;if(s.st.op.includes(i)||!s.st.op.some(j=>adj(i,j)))return;s.st.op.push(i);s.st.fresh=i;SFX.page();E.renderUI();setTimeout(()=>{S().st.fresh=null},600)}

// ---------- kâğıt odası: katla ve del ----------
const FN={L:'Sağ yarıyı sola katla',R:'Sol yarıyı sağa katla',T:'Alt yarıyı yukarı katla',B:'Üst yarıyı aşağı katla'};
function unfoldHoles(fd,holes){let H=holes.map(h=>[...h]);for(let k=fd.length-1;k>=0;k--){const [t,a]=fd[k];const add=H.map(([r,c])=>t==='L'||t==='R'?[r,2*a-1-c]:[2*a-1-r,c]);H=[...H,...add]}const k=new Set(H.map(h=>h.join()));return [...k].sort()}
function paper(x,y,s,rect,holes,n=4){const [c0,c1,r0,r1]=rect;let g=`<rect x="${x+c0*s}" y="${y+r0*s}" width="${(c1-c0)*s}" height="${(r1-r0)*s}" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
 for(let i=1;i<n;i++){if(i>c0&&i<c1)g+=`<path d="M${x+i*s} ${y+r0*s} V${y+r1*s}" stroke="#e0d8c8" stroke-dasharray="3 3"/>`;if(i>r0&&i<r1)g+=`<path d="M${x+c0*s} ${y+i*s} H${x+c1*s}" stroke="#e0d8c8" stroke-dasharray="3 3"/>`}
 holes.forEach(h=>{const [r,c]=typeof h==='string'?h.split(',').map(Number):h;g+=`<circle cx="${x+(c+.5)*s}" cy="${y+(r+.5)*s}" r="${s*.22}" fill="${INK}"/>`});return g}
function kPick(i){const s=S(),o=P().kt;if(s.done.katlama)return;if(+i===o.ans){s.done.katlama=1;E.pts(100,300,300);E.gain(['m1'],'Doğru açılım! Kâğıdın arasından bir parça düştü.');E.card('delik',1);E.render();return}
 SFX.bad();E.pts(-15,300,500);s.st.kbad.push(+i);E.toast('Açınca delikler böyle olmaz. Her katı tersinden aç.');E.renderUI()}
// ---------- ebru teknesi: renk sırası ----------
function eTap(c){const s=S(),o=P().eb,st=s.st;if(s.done.ebru)return;c=+c;if(st.es.includes(c))return;const want=o.seq[st.es.length];
 if(c===want){st.es.push(c);SFX.tone(300+st.es.length*80,.2,'sine',.05);if(st.es.length===o.seq.length){s.done.ebru=1;E.pts(100,300,300);E.gain(['tekne'],'Renk sırası doğru! Teknenin dibinde silinmiş bir hesap belirdi.');E.card('tekne',1);E.render();return}}
 else{st.es=[];st.emiss++;SFX.bad();E.pts(-15,300,500);E.toast(`${ECN[c]} o sırada damlatılmamış. Baştan dene.`)}E.renderUI()}
// ---------- boya rafı: pekiştirme eşleştirme ----------
function bTap(side,i){const s=S(),o=P().pk,st=s.st;if(s.done.boya)return;i=+i;
 if(side==='a'){if(st.pm.includes(i))return;st.pa=i;SFX.click();return E.renderUI()}
 if(st.pa==null)return E.toast('Önce soldan bir kelime seç.');const W=o.w[st.pa];if(o.pre[i]===W[1]){st.pm.push(st.pa);st.pl.push([st.pa,i]);st.pa=null;SFX.good();
  if(st.pm.length===o.w.length){s.done.boya=1;E.pts(100,300,300);E.gain(['boya'],'Bütün kavanozlar etiketlendi; biri eksik!');E.card('boya',1);E.render();return}}
 else{SFX.bad();E.pts(-15,300,600);E.toast(`${up(o.pre[i]+W[0])} olmaz.`);st.pa=null}E.renderUI()}
// ---------- kesim masası: parçayı bul ----------
const rotP=(cs,k)=>{let p=cs.map(([r,c])=>[r,c]);for(let i=0;i<k;i++)p=p.map(([r,c])=>[c,-r]);const mr=Math.min(...p.map(x=>x[0])),mc=Math.min(...p.map(x=>x[1]));return p.map(([r,c])=>[r-mr,c-mc]).sort((a,b)=>a[0]-b[0]||a[1]-b[1])};
const mirP=cs=>rotP(cs.map(([r,c])=>[r,-c]),0);
const keyP=cs=>rotP(cs,0).map(x=>x.join()).join('|');
const canon=cs=>[0,1,2,3].map(k=>keyP(rotP(cs,k))).sort()[0];
function shape(x,y,s,cs,fill,st=INK){return cs.map(([r,c])=>`<rect x="${x+c*s}" y="${y+r*s}" width="${s}" height="${s}" fill="${fill}" stroke="${st}" stroke-width="1.5"/>`).join('')}
function pPick(i){const s=S(),o=P().pc;if(s.done.parca)return;if(+i===o.ans){s.done.parca=1;E.pts(100,300,300);E.gain(['m2'],'Parça yerine oturdu! Sayfanın arkasında bir kâğıt parçası.');E.card('yirtik',1);E.render();return}
 SFX.bad();E.pts(-15,300,500);s.st.pbad.push(+i);E.toast('Bu parça boşluğa oturmuyor. Çevirince nasıl görünür, düşün.');E.renderUI()}
// ---------- cilt tezgâhı: forma ----------
function cPick(i){const s=S(),o=P().ct;if(s.done.cilt)return;if(+i===o.ans){s.done.cilt=1;E.pts(100,300,300);E.gain(['m3'],'Yaprak bulundu! Arasında bir kâğıt parçası.');E.card('cilt',1);E.render();return}
 SFX.bad();E.pts(-15,300,500);s.st.cbad.push(+i);E.toast('Bu sayfalar aynı yaprakta değil. Yaprağı katlayıp düşün.');E.renderUI();E.panel()}
// ---------- final: kayan parçalar ----------
function sMove(i){const s=S(),o=P().sl,st=s.st;if(s.done.final)return;i=+i;const N=o.N,e=st.sb.indexOf(0);if(Math.abs(Math.floor(i/N)-Math.floor(e/N))+Math.abs(i%N-e%N)!==1)return;
 [st.sb[i],st.sb[e]]=[st.sb[e],st.sb[i]];st.sm++;SFX.tone(260+(i%N)*40,.06,'triangle',.03);
 if(st.sb.every((v,j)=>v===(j+1)%(N*N))){s.done.final=1;SFX.good();E.pts(100,300,400);E.render();setTimeout(()=>E.go('son'),1800);return}E.renderUI()}

const scenes={
 map:{dark:.06,sky:['#d4ecec','#ecf6f4','#fcf8f0'],
  hid:()=>[{id:'imza',card:'imza',x:560,y:740,kind:'card',lens:'kirmizi',art:`<g transform="translate(560,740) rotate(-10)"><rect x="-20" y="-14" width="40" height="28" fill="#ffb0a0" stroke="#ff5a4a"/><path d="M-12 -2 Q-4 -10 4 -2 T14 -2" stroke="#ff5a4a" fill="none"/></g>`},
   {id:'guvercin',x:540,y:150,kind:'secret',art:`<g transform="translate(540,150)" fill="${INK}"><ellipse rx="14" ry="9"/><circle cx="12" cy="-6" r="6"/><path d="M-12 0 L-24 -6 L-18 4Z"/><path d="M16 -6 L22 -4 L16 -3Z" fill="${GOLD}"/></g>`},{id:'yag1',x:40,y:770,kind:'oil',art:K.oil(40,770)}],
  sound:()=>({drone:[130.8,196],ev:[['drip',4,8],['tick',6,10]]}),
  art:()=>sky+`<rect x="0" y="720" width="600" height="80" fill="#c8b898"/>${marble(0,0,600,170,9)}<rect x="0" y="0" width="600" height="170" fill="${PAPER}" opacity=".45"/>`,
  ui:mapUI,
  panel:()=>{const s=S(),n=CELL.slice(0,5).filter(l=>s.done[l[0]]).length;
   const t=qsDone()?`Üç çıkarım tamam. Defter <b>${HN[P().hide].toLocaleLowerCase('tr')}</b> içinde. Atölye kapısına dokun.`:
    allDone()?"Atölyenin bütün köşelerini gezdin. <b>Pano</b>'yu aç: defteri kim aldı, neden, nerede?":
    'İki yüz yıllık <b>Ebru Defteri</b> atölyeden kayboldu. Atölyenin planı katlanmış bir kâğıtta: açık bir köşenin yanındaki kıvrıma dokunarak kâğıdı aç, köşelere gir.';
   return `<h2>Katlanmış harita</h2><p>${t}</p><p class="muted">${n}/5 köşe çözüldü · Kâğıt tozu fenerin yağını yavaşça yakar.</p><div class="row">${K.talkRow(T)}</div><div class="row" style="margin-top:8px"><button class="btn amb" data-k="board">Panoyu aç</button><button class="btn" data-k="book">Defteri aç</button>${s.oil<70?`<button class="btn" data-k="refill"${s.ff<1?' disabled':''}>Yağ doldur (1 ateş böceği)</button>`:''}</div>`}},

 katlama:{dark:.08,sky:['#f0e4d4','#f8f0e4','#fffaf4'],
  sound:()=>({drone:[146.8,220],ev:[['tick',4,8]]}),
  hid:()=>[{id:'yag2',x:560,y:760,kind:'oil',art:K.oil(560,760)}],
  art:()=>sky+`<rect x="0" y="660" width="600" height="140" fill="#b89870"/>`,
  ui:()=>{const s=S(),o=P().kt,ok=s.done.katlama;let u='';const n=o.fd.length,w=Math.min(150,520/(n+1)),sc=w/4.6;
   let rect=[0,4,0,4];const steps=[rect];for(const [t,a] of o.fd){rect=[...rect];if(t==='L')rect[1]=a;if(t==='R')rect[0]=a;if(t==='T')rect[3]=a;if(t==='B')rect[2]=a;steps.push(rect)}
   steps.forEach((r,i)=>{const x=300-(n+1)*w/2+i*w+6;u+=`<g>${paper(x,200,sc,r,i===n?o.holes:[])}${i<n?`<text x="${x+w-6}" y="214" text-anchor="middle" font-size="18" fill="${INK}">➜</text><text x="${x+2*sc}" y="${200+4*sc+22}" text-anchor="middle" font-family="Inter" font-size="12" fill="${INK}">${i+1}. kat</text>`:`<text x="${x+2*sc}" y="${200+4*sc+22}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="12" fill="${ROSE}">delindi</text>`}</g>`});
   u+=`<text x="300" y="${200+4*sc+70}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="17" fill="${INK}">Açınca hangisi olur?</text>`;
   o.opts.forEach((H,i)=>{const x=60+i*124,y=200+4*sc+90,bad=s.st.kbad.includes(i),fin=ok&&i===o.ans;u+=`<g data-k="kp:${i}" style="cursor:pointer" opacity="${bad?.35:1}"><rect x="${x-6}" y="${y-6}" width="116" height="116" rx="8" fill="${fin?'#e0f4e8':'transparent'}" stroke="${fin?AQUA:'none'}" stroke-width="3"/>${paper(x,y,26,[0,4,0,4],H)}<text x="${x+52}" y="${y+130}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="15" fill="${INK}">${String.fromCharCode(65+i)}</text></g>`});
   return u},
  panel:()=>{const s=S(),o=P().kt;return s.done.katlama?`<h2>Kâğıt odası</h2><p>Açılan kâğıttaki delikler bir desen çiziyor: <b>Kâğıtçı Rüstem</b>'in kâğıt mührünün deseni. Biri onun kalıbıyla kâğıt delmiş.</p><div class="row">${back}</div>`:
   `<h2>Kâğıt odası</h2><p>Masada bir delikli kâğıt kalıbı ve nasıl yapıldığını gösteren çizim var: kâğıt sırayla katlanmış, sonra delinmiş. Kâğıdı açınca delikler nerede olur?</p><p class="muted">${o.fd.map(([t])=>FN[t]).join(' → ')}</p><div class="row">${E.hintBtn('katlama')}${back}</div>`}},

 ebru:{dark:.06,sky:['#d4ecee','#eaf6f6','#fbfaf4'],
  sound:()=>({drone:[110,164.8],ev:[['drip',2,4]]}),
  hid:()=>[{id:'balik9',x:520,y:640,kind:'secret',lens:'mavi',art:`<g transform="translate(520,640)" fill="#3aa0ff"><ellipse rx="16" ry="8"/><path d="M14 0 L26 -8 L26 8Z"/></g>`}],
  art:()=>sky+`<rect x="40" y="170" width="520" height="400" rx="16" fill="#7a5a3a"/><rect x="56" y="186" width="488" height="368" rx="10" fill="#d8eef0"/>`,
  ui:()=>{const s=S(),o=P().eb,st=s.st,ok=s.done.ebru;let u='';
   o.sites.forEach(([x,y,cs])=>{const rr=Math.min(150,30+cs.length*26);cs.forEach((c,k)=>{const r=rr*(1-k/(cs.length));u+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${EC[c]}" stroke="#fff" stroke-width="1.5" opacity=".95"/>`});
    for(let k=0;k<5;k++)u+=`<path d="M${x-rr} ${y-rr+k*rr*.5} Q${x} ${y-rr+k*rr*.5-14} ${x+rr} ${y-rr+k*rr*.5}" stroke="#fff" stroke-width="1" fill="none" opacity=".35"/>`});
   u+=`<text x="300" y="600" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${INK}">Damlatma sırası: ${st.es.map(c=>ECN[c]).join(' → ')||'…'}</text>`;
   const cl=o.cols,w=Math.min(96,520/cl.length);cl.forEach((c,i)=>{const x=300-cl.length*w/2+i*w+w/2,used=st.es.includes(c)||ok;u+=`<g data-k="et:${c}" style="cursor:pointer" opacity="${used?.35:1}"><path d="M${x-22} 640 h44 l-4 56 h-36Z" fill="${EC[c]}" stroke="${INK}" stroke-width="2"/><text x="${x}" y="718" text-anchor="middle" font-family="Inter" font-weight="700" font-size="13" fill="${INK}">${ECN[c]}</text></g>`});
   return u},
  panel:()=>{const s=S();return s.done.ebru?`<h2>Ebru teknesi</h2><p>Teknenin dibinde silinmiş bir hesap belirdi: <i>"Mahir: ödendi. Ferhat: ödendi. Lale: ödendi."</i> Defterin arka sayfalarında şebekenin hesapları varmış.</p><div class="row">${back}</div>`:
   `<h2>Ebru teknesi</h2><p>Teknede son yapılan ebru duruyor. Ebrucu Nuri Usta: "Her yeni damla öncekileri <b>dışa iter</b>; en dıştaki halka ilk damladır." Boyaları damlatıldıkları sırayla seç.</p><div class="row"><button class="btn" data-k="eclr">Baştan</button>${E.hintBtn('ebru')}${back}</div>`}},

 boya:{dark:.08,sky:['#f0dcd8','#f8ece8','#fffaf6'],
  sound:()=>({drone:[130.8,196],ev:[['tick',5,9]]}),
  hid:()=>[{id:'fare',x:540,y:760,kind:'secret',art:`<g transform="translate(540,760)" fill="${INK}"><ellipse rx="14" ry="8"/><circle cx="-12" cy="-6" r="5"/><path d="M14 2 Q26 6 30 -4" stroke="${INK}" stroke-width="2" fill="none"/></g>`}],
  art:()=>sky+`${[250,480].map(y=>`<path d="M20 ${y} H580" stroke="#8a6a4a" stroke-width="8"/>`).join('')}`,
  ui:()=>{const s=S(),o=P().pk,st=s.st,n=o.w.length,m=o.pre.length;let u='';
   const ay=i=>200+i*(440/n),by=i=>200+i*(440/m);
   st.pl.forEach(([a,b])=>u+=`<path d="M220 ${ay(a)+20} L380 ${by(b)+20}" stroke="${AQUA}" stroke-width="4"/>`);
   o.w.forEach(([w],i)=>{const sel=st.pa===i,done=st.pm.includes(i);u+=`<g data-k="pa:${i}" style="cursor:pointer"><rect x="40" y="${ay(i)}" width="180" height="40" rx="8" fill="${done?'#e0f4ec':sel?'#fff4c0':PAPER}" stroke="${sel?ROSE:INK}" stroke-width="${sel?3:1.5}"/><text x="130" y="${ay(i)+27}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="20" fill="${INK}">${up(w)}</text></g>`});
   o.pre.forEach((p,i)=>{u+=`<g data-k="pb:${i}" style="cursor:pointer"><rect x="380" y="${by(i)}" width="180" height="40" rx="8" fill="${PAPER}" stroke="${INK}" stroke-width="1.5"/><text x="470" y="${by(i)+27}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="20" fill="${INK}">${up(p)}-</text></g>`});
   if(s.done.boya)u+=`<text x="300" y="700" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="18" fill="${INK}">${o.w.map(([w,p])=>up(p+w)).join(' · ')}</text>`;
   return u},
  panel:()=>{const s=S();return s.done.boya?`<h2>Boya rafı</h2><p>Kavanozların hepsi yerinde, biri hariç: <b>masmavi çivit</b>. Rafta bıraktığı halka izi ${HDIR[P().hide]} doğru damlamış.</p><div class="row">${back}</div>`:
   `<h2>Boya rafı</h2><p>Kalfa Melek boya kavanozlarının etiketlerini <b>pekiştirmeli</b> yazar: beyaz değil <b>bem</b>beyaz, mavi değil <b>mas</b>mavi. Soldaki kelimeye, sonra ona gelen başa dokun.</p><div class="row">${E.hintBtn('boya')}${back}</div>`}},

 parca:{dark:.08,sky:['#e8e4f0','#f2f0f6','#fcfaf8'],
  sound:()=>({drone:[146.8,220],ev:[['tick',4,8]]}),
  art:()=>sky+`<rect x="0" y="640" width="600" height="160" fill="#a88a6a"/>`,
  ui:()=>{const s=S(),o=P().pc,ok=s.done.parca,cs=46;let u='';
   const gx=300-o.W*cs/2,gy=190;u+=`<rect x="${gx-12}" y="${gy-12}" width="${o.W*cs+24}" height="${o.H*cs+24}" fill="#fff" stroke="${INK}" stroke-width="2"/>${marble(gx,gy,o.W*cs,o.H*cs,4)}`;
   u+=o.hole.map(([r,c])=>`<rect x="${gx+c*cs}" y="${gy+r*cs}" width="${cs}" height="${cs}" fill="${ok?'none':'#5a4a3a'}"/>`).join('');
   o.opts.forEach((p,i)=>{const x=40+i*136,y=520,bad=s.st.pbad.includes(i),pw=Math.max(...p.map(q=>q[1]))+1,ph=Math.max(...p.map(q=>q[0]))+1,ss=Math.min(26,100/Math.max(pw,ph));
    u+=`<g data-k="pp:${i}" style="cursor:pointer" opacity="${bad?.35:1}"><rect x="${x}" y="${y}" width="120" height="130" rx="10" fill="${PAPER}" stroke="${INK}"/>${shape(x+60-pw*ss/2,y+60-ph*ss/2,ss,p,PEACH)}<text x="${x+60}" y="${y+124}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="14" fill="${INK}">${String.fromCharCode(65+i)}</text></g>`});
   return u},
  panel:()=>{const s=S(),o=P().pc;return s.done.parca?`<h2>Kesim masası</h2><p>Yırtık parça yerine oturdu. Kâğıdı ışığa tutunca filigran görünüyor: <b>Rüstem'in kâğıthanesi</b>.</p><div class="row">${back}</div>`:
   `<h2>Kesim masası</h2><p>Ebru Defteri'nden yırtılmış bir sayfa masada. Kopan parça yere saçılan kırpıntıların arasında. Hangisi boşluğa tam oturur?${o.rot?' Parçaları <b>çevirebilirsin</b> ama ters yüz edemezsin: ebrulu yüz hep üstte.':''}</p><div class="row">${E.hintBtn('parca')}${back}</div>`}},

 cilt:{dark:.1,sky:['#e0d4c8','#efe6dc','#fbf6f0'],
  sound:()=>({drone:[110,164.8],ev:[['creak',6,12]]}),
  hid:()=>[{id:'orumcek',x:60,y:180,kind:'secret',lens:'mavi',art:`<g transform="translate(60,180)"><circle r="7" fill="#3aa0ff"/><path d="M-6 -2 L-16 -10 M-6 2 L-16 8 M6 -2 L16 -10 M6 2 L16 8 M0 -7 V-30" stroke="#3aa0ff" stroke-width="2"/></g>`}],
  art:()=>sky+`<rect x="0" y="600" width="600" height="200" fill="#8a5a3a"/>`,
  ui:()=>{const s=S(),o=P().ct;let u='';const n=o.n;
   // katlanmış yaprak şeması
   u+=`<g transform="translate(300,${o.n<=2?300:290})"><text y="-96" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="17" fill="${INK}">${n} yaprak iç içe katlanıp dikilmiş · ${4*n} sayfa</text>`;
   for(let i=0;i<n;i++){const w=60+i*30,h=40+i*14;u+=`<path d="M0 ${-h} Q${-w} ${-h} ${-w-10} 0 Q${-w} ${h} 0 ${h}" fill="none" stroke="${INK}" stroke-width="2"/><path d="M0 ${-h} Q${w} ${-h} ${w+10} 0 Q${w} ${h} 0 ${h}" fill="none" stroke="${INK}" stroke-width="2"/>`}
   u+=`<path d="M0 -70 V70" stroke="${ROSE}" stroke-width="3" stroke-dasharray="6 4"/>`;
   if(o.n<=2)u+=`<text x="${-(60+(n-1)*30)-30}" y="6" text-anchor="end" font-family="Inter" font-size="13" fill="${INK}">dış yaprak: 1, 2 … ${4*n-1}, ${4*n}</text>`;
   u+='</g>';
   u+=`<rect x="80" y="440" width="440" height="80" rx="10" fill="${PAPER}" stroke="${INK}"/><text x="300" y="474" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="17" fill="${INK}">Defterden kopan yaprakta</text><text x="300" y="502" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="17" fill="${INK}"><tspan font-weight="700">${o.p}.</tspan> sayfa var. Aynı yaprakta başka hangileri var?</text>`;
   return u},
  panel:()=>{const s=S(),o=P().ct;return s.done.cilt?`<h2>Cilt tezgâhı</h2><p>Defterin cildi sökülmüş; kopan yaprağın ${o.opts[o.ans]}. sayfalarında şebekenin hesapları yazıyor. Dikiş ipliğinde ${RES[P().hide]} var.</p><div class="row">${back}</div>`:
   `<h2>Cilt tezgâhı</h2><p>Defter, iç içe katlanmış yapraklardan dikilmiş. Bir yaprak katlanınca dört sayfa olur: iki önde, iki arkada. Kopan yaprakta ${o.p}. sayfa var; diğer üç sayfası hangileri?</p><div class="row">${o.opts.map((t,i)=>`<button class="btn ${s.st.cbad.includes(i)?'':'amb'}" data-k="cp:${i}"${s.st.cbad.includes(i)?' disabled':''}>${t}</button>`).join('')}</div><div class="row" style="margin-top:8px">${E.hintBtn('cilt')}${back}</div>`}},

 kapi:{dark:.1,sky:['#d8e4e4','#ecf2f0','#faf8f2'],art:()=>sky+`<path d="M200 700 V320 Q300 220 400 320 V700Z" fill="#6a4a3a" stroke="${INK}" stroke-width="4"/>`,ui:()=>'',
  panel:()=>`<h2>Atölye kapısı</h2><p>Kapı kilitli değil, ama ardında ne aradığını bilmiyorsun. Önce panoda üç soruyu çöz.</p><div class="row">${back}</div>`},

 saklanma:{dark:.12,sky:['#c8d8dc','#dce8e8','#f0f4f0'],
  sound:()=>({drone:[98,146.8],ev:[['creak',5,9]]}),
  art:()=>sky+`<rect x="0" y="640" width="600" height="160" fill="#8a7a6a"/>`+person('rustem',540,640,.55,ROSE),
  ui:()=>{const s=S(),o=P().sl,st=s.st,N=o.N,cs=Math.min(130,420/N),gx=300-N*cs/2,gy=200,ok=s.done.final;let u=`<rect x="${gx-10}" y="${gy-10}" width="${N*cs+20}" height="${N*cs+20}" rx="8" fill="#5a4a3a"/><defs><clipPath id="slc"><rect width="${N*cs}" height="${N*cs}"/></clipPath></defs>`;
   const full=`<g clip-path="url(#slc)">${marble(0,0,N*cs,N*cs,7)}<path d="M${N*cs*.15} ${N*cs*.8} Q${N*cs*.4} ${N*cs*.3} ${N*cs*.85} ${N*cs*.2}" stroke="${INK}" stroke-width="5" fill="none" stroke-dasharray="10 8"/><path d="M${N*cs*.85-14} ${N*cs*.2-14} l28 28 M${N*cs*.85+14} ${N*cs*.2-14} l-28 28" stroke="${ROSE}" stroke-width="6"/><text x="${N*cs/2}" y="${N*cs*.55}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="${N*cs*.08}" fill="${INK}">USTA</text></g>`;
   st.sb.forEach((v,j)=>{if(!v&&!ok)return;const tv=v?v-1:N*N-1,tx=(tv%N)*cs,ty=Math.floor(tv/N)*cs,x=gx+(j%N)*cs,y=gy+Math.floor(j/N)*cs;
    u+=`<g data-k="sm:${j}" style="cursor:pointer"><svg x="${x}" y="${y}" width="${cs}" height="${cs}" viewBox="${tx} ${ty} ${cs} ${cs}">${full}</svg><rect x="${x}" y="${y}" width="${cs}" height="${cs}" fill="none" stroke="#fff" stroke-width="${ok?0:2}"/>${o.num&&!ok?`<text x="${x+10}" y="${y+22}" font-family="Inter" font-weight="700" font-size="16" fill="${INK}">${v}</text>`:''}</g>`});
   return u},
  panel:()=>{const s=S();return `<h2>${HN[P().hide]}</h2><p>Ebru Defteri burada, ama Rüstem son anda arka sayfalarını yırtıp karıştırmış! Parçaları kaydırarak ebrulu sayfayı birleştir: boşluğun yanındaki parçaya dokun.</p><p class="muted">Hamle: ${s.st.sm}</p><div class="row">${E.hintBtn('final')}</div>`}},

 son:{noDark:1,sky:['#e0f4f4','#f0f8f6','#fffaf4'],
  sound:()=>({drone:[130.8,164.8,196],ev:[['drip',3,6]]}),
  art:()=>sky+marble(80,150,440,300,3)+`<rect x="80" y="150" width="440" height="300" fill="none" stroke="${INK}" stroke-width="4"/><rect x="0" y="560" width="600" height="240" fill="#c8b898"/>`+person('nuri',160,800,1,GOLD)+person('melek',260,800,.95,GOLD)+person('sinan',360,800,.95,GOLD)+person('rustem',530,800,.9,ROSE),
  ui:()=>'',
  panel:()=>`<h2>Defter yerinde</h2><p>Ebru Defteri atölyeye döndü. Ama arka sayfalardaki hesap, bütün vakaları birbirine bağlıyor: Mahir, Ferhat, Lale, Rüstem… hepsi tek bir kişiye çalışıyormuş. Sayfanın altında yalnız bir imza var: <b>Usta</b>.</p><div class="row"><button class="btn pri" data-k="end">Vakayı kapat</button></div>`}
};

// ---------- kanıtlar ----------
const CARDS_={
 delik:{t:'Mühür kalıbı',x:"Delikli kâğıt kalıbı Kâğıtçı Rüstem'in kâğıt mührünün desenini çiziyor.",src:'Kâğıt odası',sup:{q1:'rustem'}},
 tekne:{t:'Silinmiş hesap',x:'Teknenin dibinde: "Mahir: ödendi. Ferhat: ödendi. Lale: ödendi." Defterin arka sayfaları şebekenin hesabı.',src:'Ebru teknesi',sup:{q2:'iz'}},
 boya:{t:'Eksik çivit',x:o=>`Masmavi çivit kavanozu eksik; damlaları ${HDIR[o.hide]} gidiyor.`,src:'Boya rafı',sup:{q3:o=>o.hide}},
 yirtik:{t:'Filigran',x:"Yırtık sayfanın filigranı Rüstem'in kâğıthanesinin.",src:'Kesim masası',sup:{q1:'rustem'}},
 cilt:{t:'Sökülen cilt',x:o=>`Defterin hesap sayfaları sökülmüş; dikiş ipliğinde ${RES[o.hide]} var.`,src:'Cilt tezgâhı',sup:{q2:'iz',q3:o=>o.hide}},
 imza:{t:"Usta'nın notu",x:'Kırmızı ışıkta okunan not: "Defteri yok et, iz kalmasın. — Usta"',src:'Harita (kırmızı cam)',sup:{q2:'iz'}},
 mektup:{t:"Rüstem'in mektubu",x:'"Defterin arka sayfalarını yakacağım, Usta. İz kalmayacak."',src:'Defter',sup:{q1:'rustem',q2:'iz'}},
 yabanci:{t:'Yabancı hesaplar',x:'Nuri: "Defterin son sayfalarına birileri yabancı hesaplar yazmış."',src:'Nuri Usta',sup:{q2:'iz'}},
 uzun:{t:'Uzun ziyaret',x:'Nuri: "Rüstem dün kâğıt getirdi, her zamankinden çok uzun kaldı."',src:'Nuri Usta',sup:{q1:'rustem'}},
 begeni:{t:'"Sinan beğenirdi"',x:'Melek: "Hattat Sinan defteri çok beğenirdi, kopyasını çıkarmak istedi."',src:'Kalfa Melek',sup:{q1:'sinan'}},
 servet:{t:'"Bir servet eder"',x:'Melek: "Rüstem bana \'bu defter bir servet eder\' dedi."',src:'Kalfa Melek',sup:{q2:'para'}},
 koleksiyon:{t:'"Koleksiyoncu"',x:'Rüstem: "Bir koleksiyoncu için almışlardır."',src:'Kâğıtçı Rüstem',sup:{q2:'koleksiyon'}},
 gecekalfa:{t:'"Kalfa geceyi geçirdi"',x:'Rüstem: "Kalfa kız gece atölyede kaldı."',src:'Kâğıtçı Rüstem',sup:{q1:'melek'}},
 usta:{t:'"Hangi usta?"',x:'Rüstem "Usta" adı geçince kekeledi: "Ben… kimseyi tanımam."',src:'Kâğıtçı Rüstem',sup:{q1:'rustem'}},
 kopya:{t:'Kopya isteği',x:'Sinan: "Kopyasını çıkarmak istedim, doğru. Ama defter benden önce kayboldu."',src:'Hattat Sinan'},
 filigran:{t:'Hattatın gözü',x:'Sinan: "Yırtık sayfadaki filigranı tanırım: Rüstem\'in kâğıdı."',src:'Hattat Sinan',sup:{q1:'rustem'}}};
const QUESTIONS=[
 {id:'q1',q:'Ebru Defteri\'ni kim aldı?',need:2,opts:()=>[['nuri','Ebrucu Nuri Usta'],['melek','Kalfa Melek'],['rustem','Kâğıtçı Rüstem'],['sinan','Hattat Sinan']],answer:()=>'rustem',ok:'Kâğıtçı Rüstem: mühür kalıbı, filigran ve uzun ziyaret onu gösteriyor.',
  wrong:a=>({nuri:'Nuri Usta defterin sahibi; kaybolduğunu o haber verdi.',melek:'Melek\'i suçlayan kim?',sinan:'Sinan kopya istedi, ama filigranı tanıyan da o.'})[a]},
 {id:'q2',q:'Neden aldı?',need:2,opts:()=>[['iz','Şebekenin hesap kayıtlarını yok etmek'],['para','Satıp zengin olmak'],['koleksiyon','Bir koleksiyoncuya vermek'],['intikam','Nuri Usta\'dan intikam almak']],answer:()=>'iz',ok:'İz silmek: defterin arka sayfaları bütün şebekenin hesabı.',
  wrong:a=>({para:'"Bir servet eder" lafını kim yaydı?',koleksiyon:'Koleksiyoncu hikâyesini anlatan Rüstem\'in kendisi.',intikam:'Nuri Usta ile Rüstem\'in bir kavgası yok.'})[a]},
 {id:'q3',q:'Defter nerede?',need:2,opts:()=>HIDES.map(k=>[k,HN[k]]),answer:o=>o.hide,ok:'Yer belli. Atölye kapısına dokun.',wrong:()=>'Çivit damlaları ve dikiş ipliği başka yeri gösteriyor.'}];
const T={TP:['Nuri','Melek','Rüstem','Sinan'],TPF:['Ebrucu Nuri Usta','Kalfa Melek','Kâğıtçı Rüstem','Hattat Sinan'],TALK:[
 [{id:'defter',q:'Defterde ne vardı?',a:'İki yüz yıllık ebru desenleri… Ama son sayfalarına birileri yabancı hesaplar yazmış. Ben görmezden geldim.',card:'yabanci'},{id:'rustem',q:'Dün atölyeye kim geldi?',a:'Kâğıtçı Rüstem kâğıt getirdi. Her zamankinden çok uzun kaldı.',card:'uzun'}],
 [{id:'sinan',q:'Defteri kim çok severdi?',a:'Hattat Sinan. Kopyasını çıkarmak istiyordu, her gün sorardı.',card:'begeni'},{id:'servet',need:'yirtik',q:'Rüstem defter hakkında ne dedi?',a:'"Bu defter bir servet eder" dedi bana. Gözleri parlıyordu.',card:'servet'}],
 [{id:'koleksiyon',q:'Sence kim aldı?',a:'Bir koleksiyoncu için almışlardır. Bu devirde eski kâğıt altın değerinde.',card:'koleksiyon'},{id:'melek',q:'Gece atölyede kim vardı?',a:'Kalfa kız gece atölyede kaldı. Ben olsam ona sorardım.',card:'gecekalfa'},{id:'usta',need:'tekne',q:'"Usta" kim?',a:'Usta mı? Hangi usta? Nuri Usta mı? Ben… kimseyi tanımam.',card:'usta'}],
 [{id:'kopya',q:'Defteri neden istiyordun?',a:'Kopyasını çıkarmak istedim, doğru. Ama defter benden önce kayboldu.',card:'kopya'},{id:'filigran',need:'yirtik',q:'Bu yırtık sayfaya bakar mısın?',a:'Filigranı tanırım: bu Rüstem\'in kâğıthanesinin kâğıdı.',card:'filigran'}]]};

// ---------- üreticiler ----------
const PEK=[['beyaz','bem'],['kara','kap'],['yeşil','yem'],['mavi','mas'],['sarı','sap'],['kırmızı','kıp'],['mor','mos'],['uzun','up'],['düz','düm'],['temiz','ter'],['yeni','yep'],['sıkı','sım'],['yalnız','yapa'],['sıcak','sım']];

EK.add({
 id:'vaka9',title:'Vaka 9 · Ebru Atölyesi',start:'map',scenes,
 thumb:`<rect width="80" height="80" fill="#e8f4f2"/>${'<g>'}<circle cx="28" cy="34" r="20" fill="${AQUA}" opacity=".7"/><circle cx="28" cy="34" r="12" fill="${LILAC}"/><circle cx="28" cy="34" r="5" fill="#fff"/><circle cx="56" cy="52" r="16" fill="${PEACH}"/><circle cx="56" cy="52" r="8" fill="${ROSE}"/></g><path d="M0 64 Q20 56 40 64 T80 62" stroke="#fff" stroke-width="2" fill="none"/>`,
 blurb:'İki yüz yıllık Ebru Defteri atölyeden kayboldu. Arka sayfalarında birinin saklamak istediği hesaplar var.',
 region:'Eski kâğıt ve ebru atölyesi',color:'#7ac0c8',dark:.06,
 badges:[{id:'ebrucu',n:'Ebrucu',d:'Ebrunun renk sırasını ilk denemede bul.',g:'drop2',t:s=>!s.st.emiss}],
 opening:[{art:`<rect width="300" height="170" fill="#f0e8dc"/><rect x="70" y="24" width="160" height="122" fill="#fff" stroke="#8a6a40" stroke-width="2"/>${marble(80,34,140,50,5)}<text x="150" y="112" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="13" fill="${INK}">"Kâğıt atölyesine, Usta'ya."</text>`,t:"Cemil'in cebinden çıkan ebru desenli zarf seni eski bir kâğıt atölyesine getirdi."},
  {art:`<rect width="300" height="170" fill="#d8eef0"/><rect x="40" y="40" width="220" height="110" rx="10" fill="#7a5a3a"/><rect x="50" y="50" width="200" height="90" rx="6" fill="#cfe8ec"/><circle cx="120" cy="95" r="26" fill="#d85a5a"/><circle cx="120" cy="95" r="16" fill="#3a7ad8"/><circle cx="120" cy="95" r="7" fill="#e8c040"/>`,t:'Atölyenin en değerli hazinesi iki yüz yıllık <b>Ebru Defteri</b>. Dün gece rafından kayboldu.'},
  {art:`<rect width="300" height="170" fill="#e8f0ee"/>${person('nuri',220,168,.85,GOLD)}<rect x="40" y="90" width="90" height="70" fill="#8a4a3a"/><path d="M85 90 V160" stroke="${GOLD}" stroke-width="2"/>`,t:'Ebrucu <b>Nuri Usta</b>: "Defterin son sayfalarında bana ait olmayan hesaplar vardı, Fenerci. Sanırım biri onları gömmek istiyor."'}],
 fragments:['m1','m2','m3','tekne','boya'],
 PL:CELL,puzzles:['katlama','ebru','boya','parca','cilt','q1','q2','q3','final'],
 runes:[],letterFr:['m1','m2','m3'],letterTitle:"Rüstem'in mektubu",
 cards:CARDS_,questions:QUESTIONS,
 startLenses:['mavi','kirmizi'],
 onLetter:()=>E.card('mektup'),
 onEnter:n=>{if(n!=='map')K.entry('foldin',1200)},
 fixState:s=>{s.st.asked=s.st.asked||{};s.st.fresh=null},
 lenses:{mavi:{name:'Mavi cam',desc:'Mavi ışık ıslak boyanın altını gösterir.'},kirmizi:{name:'Kırmızı cam',desc:'Kırmızı ışık kâğıttaki gizli mürekkebi gösterir.'}},
 inkLens:'mavi',oilRate:.17,oilPanelAt:70,
 soundKey:s=>s.done.final?'d':'',
 secrets:{guvercin:{name:'Güvercin',msg:'Pencerenin pervazında bir güvercin.'},balik9:{name:'Tekne balığı',msg:'Mavi ışıkta teknenin suyunda küçük bir balık.'},fare:{name:'Kâğıt faresi',msg:'Rafın altında kâğıt kemiren bir fare: +1 ateş böceği.',reward:s=>s.ff+=1},orumcek:{name:'Örümcek',msg:'Mavi ışıkta tezgâhın köşesinde bir örümcek ağı.'}},
 ranks:[[1500,'Efsane Fenerci'],[1000,'Usta Fenerci'],[-1e9,'Çırak Fenerci']],
 endText:'Defter atölyesine döndü. Arka sayfadaki imza bütün vakaları tek bir kişiye bağlıyor: Usta.',
 teaser:'Usta kim? Bütün izler ilk vakanın köyüne, eski değirmene çıkıyor. Son vaka yakında.',
 next:'Son Fener',
 generate(R,lv='normal'){const o={};o.hide=R.pick(HIDES);const li={kolay:0,normal:1,usta:2}[lv];
  // katla-del
  for(let t=0;t<400&&!o.kt;t++){const nf=[1,2,3][li],fd=[];let rect=[0,4,0,4];for(let k=0;k<nf;k++){const vert=k===0?R.int(2)===0:!fd[k-1][0].match(/[LR]/);const w=rect[1]-rect[0],h=rect[3]-rect[2];let t2;
    if((vert&&w>1)||h<=1){const m=rect[0]+w/2;t2=R.int(2)?['L',m]:['R',m]}else{const m=rect[2]+h/2;t2=R.int(2)?['T',m]:['B',m]}fd.push(t2);const [ty,a]=t2;if(ty==='L')rect[1]=a;if(ty==='R')rect[0]=a;if(ty==='T')rect[3]=a;if(ty==='B')rect[2]=a}
   const cells=[];for(let r=rect[2];r<rect[3];r++)for(let c=rect[0];c<rect[1];c++)cells.push([r,c]);const nh=1;if(cells.length<nh)continue;const holes=R.shuffle(cells).slice(0,nh);
   const ans=unfoldHoles(fd,holes),kk=a=>a.join('|');const dset=new Map();dset.set(kk(ans),ans);
   const tries=[()=>unfoldHoles(fd.slice(0,-1),holes),()=>unfoldHoles(fd.slice(1),holes),()=>unfoldHoles(fd.map(([t,a])=>[{L:'T',R:'B',T:'L',B:'R'}[t],a]),holes),()=>unfoldHoles(fd,holes.map(([r,c])=>[r,(c+1)%4])),()=>unfoldHoles(fd,holes.map(([r,c])=>[(r+1)%4,c])),()=>ans.map(h=>{const [r,c]=h.split(',').map(Number);return [3-r,c].join()}).sort(),()=>ans.map(h=>{const [r,c]=h.split(',').map(Number);return [r,3-c].join()}).sort(),()=>ans.slice(0,Math.max(1,ans.length-1))];
   for(const f of R.shuffle(tries)){if(dset.size>=4)break;const d=f();if(!d.length||d.some(h=>h.split(',').some(v=>+v<0||+v>3)))continue;if(!dset.has(kk(d)))dset.set(kk(d),d)}if(dset.size<4)continue;
   const opts=R.shuffle([...dset.values()]);o.kt={fd,holes,opts,ans:opts.findIndex(x=>kk(x)===kk(ans))}}
  // ebru
  for(let t=0;t<500&&!o.eb;t++){const nc=[3,4,5][li],ns=[1,2,3][li],cols=R.shuffle(rng(0,7)).slice(0,nc),seq=cols,sites=rng(0,ns).map(()=>[]);
   seq.forEach((c,i)=>{const k=ns===1?[0]:R.shuffle(rng(0,ns)).slice(0,1+R.int(Math.min(2,ns)));k.forEach(j=>sites[j].push(c))});
   if(sites.some(s=>s.length<2))continue;let ok=true;for(let i=0;i+1<nc;i++)if(!sites.some(s=>s.includes(seq[i])&&s.includes(seq[i+1])))ok=false;if(!ok)continue;
   const pos=[[[300,370]],[[200,330],[410,420]],[[170,290],[420,290],[300,450]]][ns-1];o.eb={seq,cols:R.shuffle(cols),sites:sites.map((cs,j)=>[pos[j][0],pos[j][1],cs])}}
  // pekiştirme
  {const n=[4,5,6][li];const pool=R.shuffle(PEK.filter((p,i,a)=>a.findIndex(q=>q[1]===p[1])===i));const w=pool.slice(0,n);const pre=R.shuffle([...w.map(x=>x[1]),...(li===2?[pool[n][1]]:[])]);o.pk={w,pre}}
  // parça
  for(let t=0;t<800&&!o.pc;t++){const sz=[4,5,6][li],cs=[[0,0]];while(cs.length<sz){const [r,c]=R.pick(cs),[dr,dc]=R.pick([[1,0],[-1,0],[0,1],[0,-1]]),n=[r+dr,c+dc];if(!cs.some(x=>x[0]===n[0]&&x[1]===n[1]))cs.push(n)}
   const base=rotP(cs,0),k=canon(base),rot=li>0;const rk=rot?1+R.int(3):0,good=rotP(base,rk);const opts=[good],seen=new Set([k]);
   if(li===2){const m=mirP(base);if(canon(m)!==k){opts.push(rotP(m,R.int(4)));seen.add(canon(m))}}
   let tt=0;while(opts.length<4&&tt++<200){const v=base.map(x=>[...x]);const i=R.int(v.length),[r,c]=R.pick(v),[dr,dc]=R.pick([[1,0],[-1,0],[0,1],[0,-1]]),n=[r+dr,c+dc];if(v.some(x=>x[0]===n[0]&&x[1]===n[1]))continue;v.splice(i,1,n);
    const keys=new Set(v.map(x=>x.join())),con=(()=>{const st=[v[0]],sn=new Set([v[0].join()]);while(st.length){const [a,b]=st.pop();for(const [dr2,dc2] of [[1,0],[-1,0],[0,1],[0,-1]]){const q=[a+dr2,b+dc2].join();if(keys.has(q)&&!sn.has(q)){sn.add(q);st.push(q.split(',').map(Number))}}}return sn.size===v.length})();
    if(!con)continue;const ck=canon(v),mk=canon(mirP(v));if(seen.has(ck)||seen.has(mk))continue;seen.add(ck);opts.push(rotP(v,rot?R.int(4):0))}
   if(opts.length<4)continue;const so=R.shuffle(opts);const W=7,H=5,ph=Math.max(...base.map(x=>x[0]))+1,pw=Math.max(...base.map(x=>x[1]))+1;if(pw>W-2||ph>H-1)continue;const or=1+R.int(H-ph),oc=1+R.int(W-pw-1);
   o.pc={W,H,hole:base.map(([r,c])=>[r+or,c+oc]),opts:so,ans:so.indexOf(good),rot}}
  // cilt
  {const n=[2,4,6][li],P4=4*n,p=1+R.int(P4),q=p%2?p+1:p-1,sheet=[p,q,P4+1-p,P4+1-q].sort((a,b)=>a-b),others=sheet.filter(x=>x!==p).join(', ');
   const fmt=a=>a.filter(x=>x!==p).sort((x,y)=>x-y).join(', ');const ds=new Set([others]);const cand=[[p%2?p-1:p+1,P4+1-p,P4-p],[q,P4-p,P4+1-q+ (p%2?1:-1)],[q,p+2,P4+1-p],[P4+1-p,P4+2-p,q],[q,P4+1-q,P4-q],[p+1,p+2,p+3],[q,P4/2,P4/2+1]];
   for(const c of R.shuffle(cand)){if(ds.size>=4)break;if(c.some(x=>x<1||x>P4||x===p)||new Set(c).size<3)continue;const f=fmt(c);if(!ds.has(f))ds.add(f)}
   let tt=0;while(ds.size<4&&tt++<100){const c=R.shuffle(rng(1,P4+1).filter(x=>x!==p)).slice(0,3);ds.add(fmt(c))}
   const opts=R.shuffle([...ds]);o.ct={n,p,opts,ans:opts.indexOf(others)}}
  // kayan parçalar
  {const N=li===2?4:3,mv=[12,30,40][li];let b=[...rng(1,N*N),0],e=N*N-1,prev=-1;const walk=[e];for(let k=0;k<mv||b.every((v,j)=>v===(j+1)%(N*N));k++){const nb=[e-N,e+N,(e%N)?e-1:-1,(e%N<N-1)?e+1:-1].filter(x=>x>=0&&x<N*N&&x!==prev);const n=R.pick(nb);[b[e],b[n]]=[b[n],b[e]];prev=e;e=n;walk.push(e)}
   o.sl={N,b,num:li<2,walk}}
  do{o.ltrOrd=R.shuffle([0,1,2])}while(o.ltrOrd.join()==='0,1,2');do{o.ltrFlip=[0,1,2].map(()=>R.int(2))}while(!o.ltrFlip.some(Boolean));
  return o},
 freshState:o=>({op:[0],fresh:null,kbad:[],es:[],emiss:0,pa:null,pm:[],pl:[],pbad:[],cbad:[],sb:[...o.sl.b],sm:0,asked:{}}),
 letter:()=>['"Defterin arka sayfalarını yakacağım, Usta."','"Kalıbımı ve kâğıdımı kimse tanımaz."','"İz kalmayacak; değirmende buluşalım."'],
 ink:o=>`Defter ${HN[o.hide].toLocaleLowerCase('tr')} içinde. — R.`,
 evidence:(o,s)=>`<h3>Kopan yaprak</h3><p>${s.done.cilt?`${o.ct.p}. sayfanın yaprağında: ${o.ct.opts[o.ct.ans]}.`:'<span class="muted">Henüz çözülmedi.</span>'}</p>`,
 hints:{katlama:o=>`Katları tersinden aç: her açılışta delikler kat çizgisine göre aynalanır. Cevap: ${String.fromCharCode(65+o.kt.ans)}.`,
  ebru:o=>{const st=S().st;return `Sıradaki renk: ${ECN[o.eb.seq[st.es.length]||o.eb.seq[0]]}. Her halkada dıştan içe doğru sıra korunur.`},
  boya:o=>{const st=S().st,i=o.pk.w.findIndex((_,j)=>!st.pm.includes(j));return i<0?'Hepsi eşleşti.':`${up(o.pk.w[i][0])} → ${up(o.pk.w[i][1]+o.pk.w[i][0])}.`},
  parca:o=>`Doğru parça: ${String.fromCharCode(65+o.pc.ans)}.${o.pc.rot?' Onu çevirince boşluğa oturur.':''}`,
  cilt:o=>`Bir yaprakta yan yana iki sayfa vardır (tek sayı ve bir sonraki çift), karşılarında da toplamı ${4*o.ct.n+1} olan sayfalar. Cevap: ${o.ct.opts[o.ct.ans]}.`,
  final:'Önce üst satırı yerleştir, sonra sol sütunu; kalan küçük kareyi en sona bırak. Köşeye bir parçayı oturturken komşusunu bir adım önce yan tarafına getir.',
  pano:'Kim için mühür kalıbı, filigran, uzun ziyaret ve "Hangi usta?". Neden için silinmiş hesap, sökülen cilt ve Usta\'nın notu. Yer için çivit ve dikiş ipliği. "Sinan beğenirdi", "kalfa geceyi geçirdi", "bir servet eder" ve "koleksiyoncu" yanıltmak için.'},
 actions:{uf:unfold,kp:kPick,et:eTap,eclr:()=>{const s=S();if(s.done.ebru)return;s.st.es=[];E.renderUI()},pa:i=>bTap('a',i),pb:i=>bTap('b',i),pp:pPick,cp:cPick,sm:sMove,
  kapi:()=>E.go('kapi'),
  hideout:()=>{if(!qsDone())return;E.go('saklanma');setTimeout(()=>E.toast(`${HN[P().hide]}… Yırtılmış sayfalar!`),700)},
  talk:b=>K.talk(+b,T),ask:b=>K.ask(b,T)}
});
})();
