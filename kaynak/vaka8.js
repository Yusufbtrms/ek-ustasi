// Vaka 8: Cam Sera. Botanik bahçesinin camlı serası: bahar yeşili, gül pembesi ve cam mavisi.
// Harita serayı dışarıdan gösterir: camlar buğulu. Fenerin sıcaklığını camın üstünde gezdirdikçe buğu silinir, içerisi görünür.
// Sahnelere girişte yapraklar iki yana açılır.
(()=>{
const E=EK,SFX=E.SFX,K=E.kit,up=K.up,rng=K.rng;
const S=()=>E.S,P=()=>E.P;
const INK='#24402a',GREEN='#5a9a5a',LEAF='#7ab870',PINK='#e88aa8',ROSE='#c8507a',GLASS='#d8eef0',CREAM='#fbfaf2',GOLD='#f0c040';
const sky=`<rect width="600" height="800" fill="url(#sky)"/>`;
const tile=(x,y,w,h,ch,o={})=>K.tile(x,y,w,h,ch,{st:'#5a8a5a',c:INK,bg:CREAM,...o});
const back=`<button class="btn" data-k="go:map">Seraya dön</button>`;

const HIDES=['depo','kompost','limonluk','tunel'];
const HN={depo:'Su deposu',kompost:'Kompost yığını',limonluk:'Eski limonluk',tunel:'Sarmaşık tüneli'};
const RES={depo:'su deposunun pası',kompost:'kompost lekesi',limonluk:'limon yaprağı',tunel:'sarmaşık yaprağı'};
const HDIR={depo:'su deposuna',kompost:'kompost yığınına',limonluk:'eski limonluğa',tunel:'sarmaşık tüneline'};

// ---------- çizim ----------
const leaf=(x,y,a,s=1,c=LEAF)=>`<path transform="translate(${x},${y}) rotate(${a}) scale(${s})" d="M0 0 Q14 -18 0 -40 Q-14 -18 0 0Z" fill="${c}"/>`;
const flower=(x,y,s=1,c=PINK)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 0 V40" stroke="${GREEN}" stroke-width="3"/>${rng(0,6).map(i=>`<ellipse cx="0" cy="-9" rx="5" ry="9" fill="${c}" transform="rotate(${i*60})"/>`).join('')}<circle r="4" fill="${GOLD}"/></g>`;
const hyacinth=(x,y,s=1,c='#8a6ad0')=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 0 V60" stroke="${GREEN}" stroke-width="5"/>${leaf(-4,60,-30,1.2,GREEN)}${leaf(4,60,30,1.2,GREEN)}${rng(0,9).map(i=>`<circle cx="${(i%3-1)*9}" cy="${-Math.floor(i/3)*12}" r="7" fill="${c}" stroke="#fff" stroke-width="1"/>`).join('')}<circle cx="0" cy="-36" r="6" fill="${c}"/></g>`;
function person(k,x,y,s=1,glow){const st=`stroke="${glow||'#e8ffe0'}" stroke-width="1.2"`,F=INK;
 const head={husnu:`<path d="M-22 -108 Q0 -130 22 -108 L26 -104 H-26Z" fill="${F}" ${st}/>`,lale:`<path d="M-17 -96 Q-20 -124 0 -124 Q20 -124 17 -96 Q12 -110 0 -112 Q-12 -110 -17 -96Z" fill="${F}"/><circle cx="-6" cy="-100" r="5" fill="none" stroke="${GLASS}" stroke-width="1.5"/><circle cx="6" cy="-100" r="5" fill="none" stroke="${GLASS}" stroke-width="1.5"/>`,
  sevgi:`<path d="M-20 -104 Q0 -128 20 -104 V-86 H-20Z" fill="${F}" ${st}/><path d="M-20 -100 H20 M-20 -94 H20" stroke="${GOLD}" stroke-width="1.5"/>`,cemil:`<path d="M-16 -112 H16 L13 -128 H-13Z" fill="${F}" ${st}/><path d="M-22 -112 H22" stroke="${F}" stroke-width="3"/><circle cx="8" cy="-60" r="5" fill="${ROSE}"/>`}[k]||'';
 return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-26 0 Q-32 -60 -14 -84 Q0 -94 14 -84 Q32 -60 26 0Z" fill="${F}" ${st}/><circle cx="0" cy="-100" r="15" fill="${F}" ${st}/>${head}</g>`}

// ---------- harita: buğulu camlar ----------
const PANE=[['tohum','Tohum tablası',60,190,150,210],['sulama','Sulama odası',225,160,150,240],['arilik','Arılık',390,190,150,210],['etiket','Etiket masası',90,440,195,190],['saat','Çiçek saati',315,440,195,190]];
const allDone=()=>PANE.every(l=>S().done[l[0]]);
const qsDone=()=>{const d=S().done;return d.q1&&d.q2&&d.q3};
function paneArt(k,x,y,w,h){const cx=x+w/2,cy=y+h/2;const g={tohum:`${rng(0,9).map(i=>`<rect x="${cx-45+(i%3)*32}" y="${cy-30+Math.floor(i/3)*26}" width="26" height="20" fill="#8a6a40"/>${leaf(cx-32+(i%3)*32,cy-12+Math.floor(i/3)*26,0,.4)}`).join('')}`,
 sulama:`<path d="M${cx-50} ${cy-60} V${cy} H${cx+40} V${cy+50}" stroke="#5a7a8a" stroke-width="10" fill="none"/><circle cx="${cx-50}" cy="${cy-60}" r="12" fill="#5a7a8a"/>${flower(cx+40,cy+30,.8)}`,
 arilik:`${[[-30,0],[10,-10],[30,20]].map(([a,b])=>`<path d="M${cx+a-16} ${cy+b+20} V${cy+b-6} Q${cx+a} ${cy+b-22} ${cx+a+16} ${cy+b-6} V${cy+b+20}Z" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>`).join('')}`,
 etiket:`<rect x="${cx-60}" y="${cy-10}" width="120" height="50" fill="#a8805a"/>${[-40,-10,20].map(v=>`<rect x="${cx+v}" y="${cy-40}" width="24" height="32" fill="${CREAM}" stroke="${INK}"/>`).join('')}`,
 saat:`<circle cx="${cx}" cy="${cy}" r="56" fill="none" stroke="${GREEN}" stroke-width="3"/>${rng(0,12).map(i=>flower(cx+46*Math.sin(i*Math.PI/6),cy-46*Math.cos(i*Math.PI/6)-6,.35,i%2?PINK:GOLD)).join('')}<path d="M${cx} ${cy} V${cy-32} M${cx} ${cy} H${cx+22}" stroke="${INK}" stroke-width="3"/>`}[k];return g}
function paneFog(i){const s=S(),[k,,x,y,w,h]=PANE[i],f=s.done[k]?0:s.st.fog[i];return `<g id="fog${i}" opacity="${(f*.86).toFixed(2)}" pointer-events="none"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#f4f8f6"/>${rng(0,5).map(j=>`<path d="M${x+15+j*w/5} ${y+20+(j*37)%60} v${30+(j*23)%40}" stroke="#d8e4e0" stroke-width="3" stroke-linecap="round"/>`).join('')}</g>`}
function mapUI(){const s=S();let u='';
 PANE.forEach(([k,n,x,y,w,h],i)=>{const clear=s.done[k]||s.st.fog[i]<=0;u+=`<g data-k="${clear?'go:'+k:'wipe:'+i}" style="cursor:pointer"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${GLASS}" opacity=".6"/>${paneArt(k,x,y,w,h)}${paneFog(i)}<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="none" stroke="${INK}" stroke-width="4"/>${clear?`<rect x="${x+8}" y="${y+h-36}" width="${w-16}" height="28" rx="14" fill="${s.done[k]?GREEN:INK}" opacity=".92"/><text x="${x+w/2}" y="${y+h-17}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="14" fill="#fff">${n}${s.done[k]?' ✓':''}</text>`:''}</g>`});
 if(qsDone())u+=`<g data-k="hideout" style="cursor:pointer" class="bob"><rect x="120" y="680" width="360" height="52" rx="10" fill="${ROSE}" stroke="${INK}" stroke-width="2"/><text x="300" y="713" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="19" fill="#fff">${HN[P().hide]}: sümbül orada</text></g>`;
 return u}
function fogLamp(lx,ly){const s=S();if(!s||s.scene!=='map')return;PANE.forEach(([k,,x,y,w,h],i)=>{if(s.done[k]||s.st.fog[i]<=0)return;if(lx<x||lx>x+w||ly<y||ly>y+h)return;
 s.st.fog[i]=Math.max(0,s.st.fog[i]-.035);const el=document.getElementById('fog'+i);if(el)el.setAttribute('opacity',(s.st.fog[i]*.86).toFixed(2));if(s.st.fog[i]<=0){SFX.tone(660,.3,'sine',.05);E.renderUI()}})}
function wipe(i){const s=S();i=+i;s.st.fog[i]=Math.max(0,s.st.fog[i]-.34);if(s.st.fog[i]<.05)s.st.fog[i]=0;SFX.tone(500+i*40,.1,'sine',.03);E.renderUI()}

// ---------- tohum tablası: resimli bulmaca (nonogram) ----------
const runs=a=>{const r=[];let c=0;for(const v of a){if(v)c++;else if(c){r.push(c);c=0}}if(c)r.push(c);return r.length?r:[0]};
function lineSolve(cl,cur){const n=cur.length,opts=[];const rec=(i,ri,arr)=>{if(ri===cl.length){for(let j=i;j<n;j++)arr[j]=0;if(arr.every((v,j)=>cur[j]<0||cur[j]===v))opts.push([...arr]);return}
  const L=cl[ri];for(let st=i;st+L<=n;st++){let ok=true;for(let j=i;j<st;j++){arr[j]=0;if(cur[j]===1){ok=false;break}}if(!ok)break;let ok2=true;for(let j=st;j<st+L;j++){arr[j]=1;if(cur[j]===0)ok2=false}if(st+L<n){arr[st+L]=0;if(cur[st+L]===1)ok2=false}if(ok2)rec(st+L+(st+L<n?1:0),ri+1,arr)}};
 if(cl.length===1&&cl[0]===0){return cur.map(()=>0)}rec(0,0,Array(n).fill(0));if(!opts.length)return null;return cur.map((v,j)=>opts.every(o=>o[j]===opts[0][j])?opts[0][j]:-1)}
function nonoUnique(N,g){const rc=rng(0,N).map(r=>runs(g.slice(r*N,r*N+N))),cc=rng(0,N).map(c=>runs(rng(0,N).map(r=>g[r*N+c])));let cur=Array(N*N).fill(-1),ch=true;
 while(ch){ch=false;for(let r=0;r<N;r++){const l=lineSolve(rc[r],cur.slice(r*N,r*N+N));if(!l)return null;l.forEach((v,c)=>{if(v>=0&&cur[r*N+c]<0){cur[r*N+c]=v;ch=true}})}
  for(let c=0;c<N;c++){const l=lineSolve(cc[c],rng(0,N).map(r=>cur[r*N+c]));if(!l)return null;l.forEach((v,r)=>{if(v>=0&&cur[r*N+c]<0){cur[r*N+c]=v;ch=true}})}}
 return cur.every(v=>v>=0)?{rc,cc}:null}
function nTap(id){const s=S(),o=P().nn,st=s.st;if(s.done.tohum)return;id=+id;st.nv[id]=(st.nv[id]+1)%3;SFX.tone(st.nv[id]===1?420:260,.06,'triangle',.03);
 if(o.g.every((v,i)=>(st.nv[i]===1)===!!v)){s.done.tohum=1;E.pts(100,300,300);E.gain(['m1'],'Tohum tablası düzeldi! Tablanın altında bir eldiven ve bir kâğıt parçası.');E.card('eldiven',1);E.render();return}E.renderUI()}
// ---------- sulama: borular ----------
const rotM=(m,r)=>{for(let i=0;i<r;i++)m=((m<<1)|(m>>3))&15;return m};
function pConn(o,rot){const W=o.W,H=o.H,seen=new Set([o.src]),Q=[o.src],D=[[1,-W,4],[2,1,8],[4,W,1],[8,-1,2]];while(Q.length){const c=Q.shift(),m=rotM(o.m[c],rot[c]);for(const [b,dl,ob] of D){if(!(m&b))continue;const nc=c+dl;if((b===2&&c%W===W-1)||(b===8&&c%W===0)||nc<0||nc>=W*H)continue;if(rotM(o.m[nc],rot[nc])&ob&&!seen.has(nc)){seen.add(nc);Q.push(nc)}}}return seen}
function pTap(i){const s=S(),o=P().pp,st=s.st;if(s.done.sulama)return;i=+i;st.pr[i]=(st.pr[i]+1)%4;st.pm++;SFX.tone(340,.06,'square',.02);
 if(pConn(o,st.pr).size===o.W*o.H){s.done.sulama=1;SFX.tone(520,.5,'sine',.05);E.pts(100,300,300);E.gain(['m2'],'Su bütün saksılara ulaştı! Vananın yanında bir kâğıt parçası.');E.card('alarm',1);E.render();return}E.renderUI()}
// ---------- arılık: arı dansı ----------
function bPick(i){const s=S(),o=P().bd;if(s.done.arilik)return;if(+i===o.ans){s.done.arilik=1;E.pts(100,300,300);E.gain(['polen'],'Arıların peşinden gittin: sümbül poleni!');E.card('polen',1);E.render();return}
 SFX.bad();E.pts(-15,300,500);s.st.bmiss++;s.st.bbad.push(+i);E.toast('Arılar oraya gitmedi. Dansın açısını güneşe göre çevir.');E.renderUI()}
// ---------- etiket masası: fiilden isim ----------
function ePick(b){const s=S(),o=P().ek,st=s.st;if(s.done.etiket)return;const W=o.w[st.eq];if(b===W.s){SFX.good();E.toast(`${up(W.r)} + ${up(W.s)} = ${up(W.r+W.s)}`);st.eq++;
  if(st.eq>=o.w.length){s.done.etiket=1;E.pts(100,300,300);E.gain(['katalog'],"Etiketler yerine kondu. Masanın çekmecesinde Dr. Lale'nin defteri.");E.card('katalog',1);E.render();return}}
 else{SFX.bad();E.pts(-15,300,600);E.toast(`${up(W.r+b)} olmaz.`)}E.renderUI()}
// ---------- çiçek saati ----------
const FL=[['Gündüzsefası',5,11,'#6a8ae8'],['Hindiba',6,12,'#7ab0f0'],['Nilüfer',7,15,'#f0f0f0'],['Papatya',9,17,'#fff4a0'],['Kadife',11,18,'#f0a030'],['Akşamsefası',16,22,'#e870b0'],['Ayyıldız',18,23,'#f0e8c0'],['Gece sefası',20,24,'#a080e0']];
const isOpen=(f,h)=>FL[f][1]<=h&&h<FL[f][2];
function sPick(i){const s=S(),o=P().fs;if(s.done.saat)return;if(+i===o.ans){s.done.saat=1;E.pts(100,300,300);E.gain(['m3'],`Saat ${o.h}:00! Çiçek saatinin ortasında bir kâğıt parçası.`);E.card('saat',1);E.render();return}
 SFX.bad();E.pts(-15,300,500);s.st.sbad.push(+i);E.toast('O saatte çiçekler başka türlü olurdu.');E.renderUI();E.panel()}
// ---------- final: boya karışımı ----------
const PG=[['Kırmızı',[214,40,60]],['Sarı',[250,210,40]],['Mavi',[40,90,200]],['Beyaz',[255,255,255]]];
const mix=c=>{const n=c.reduce((a,b)=>a+b,0);if(!n)return [235,235,230];return [0,1,2].map(k=>Math.round(c.reduce((a,v,i)=>a+v*PG[i][1][k],0)/n))};
const rgb=c=>`rgb(${c.join(',')})`;
const ratioEq=(a,b)=>a.every((x,i)=>a.every((y,j)=>x*b[j]===y*b[i]))&&a.some(Boolean);
function dAdd(i,d){const s=S(),o=P().bm,st=s.st;if(s.done.final)return;i=+i;st.dc[i]=Math.max(0,Math.min(o.max*2,st.dc[i]+d));SFX.tone(d>0?520:300,.08,'sine',.04);
 if(ratioEq(st.dc,o.t)){s.done.final=1;SFX.good();E.pts(100,300,400);E.render();setTimeout(()=>E.go('son'),1600);return}E.renderUI()}

const scenes={
 map:{dark:.06,sky:['#dcf0d4','#eef8ea','#fff6f4'],
  hid:()=>[{id:'kartvizit',card:'kartvizit',x:540,y:650,kind:'card',lens:'kirmizi',art:`<g transform="translate(540,650) rotate(8)"><rect x="-22" y="-14" width="44" height="28" fill="#ffb0a0" stroke="#ff5a4a"/><path d="M-14 -4 H14 M-14 4 H6" stroke="#ff5a4a"/></g>`},
   {id:'kelebek',x:60,y:120,kind:'secret',art:`<g transform="translate(60,120)" fill="${ROSE}"><ellipse cx="-8" cy="-4" rx="8" ry="11" transform="rotate(-20 -8 -4)"/><ellipse cx="8" cy="-4" rx="8" ry="11" transform="rotate(20 8 -4)"/><path d="M0 -10 V8" stroke="${INK}" stroke-width="2"/></g>`},{id:'yag1',x:40,y:760,kind:'oil',art:K.oil(40,760)}],
  sound:()=>({wind:[1200,.015],drone:[130.8,196],ev:[['bird',5,10],['drip',4,8]]}),
  art:()=>sky+`<path d="M30 650 V170 Q300 60 570 170 V650Z" fill="${GLASS}" opacity=".5" stroke="${INK}" stroke-width="5"/><rect x="0" y="650" width="600" height="150" fill="#a8c890"/>${rng(0,14).map(i=>leaf(20+i*42,660,(i%2?20:-20),.7,GREEN)).join('')}${flower(560,700,.9)}${flower(30,690,.8,GOLD)}`,
  ui:mapUI,onLamp:fogLamp,
  panel:()=>{const s=S(),n=PANE.filter(l=>s.done[l[0]]).length;
   const t=qsDone()?`Üç çıkarım tamam. Gece Sümbülü <b>${HN[P().hide].toLocaleLowerCase('tr')}</b> içinde. Aşağıdaki yazıya dokun.`:
    allDone()?"Seranın bütün köşelerini gezdin. <b>Pano</b>'yu aç: sümbülü kim kesti, neden, nerede?":
    'Yılda tek gece açan <b>Gece Sümbülü</b>, açtığı gece saksısından kesilmiş. Seranın camları buğulu: fenerini camın üstünde gezdir, sıcaklığı buğuyu siler. (Cama dokunarak da silebilirsin.) İçerisi görününce gir.';
   return `<h2>Cam Sera</h2><p>${t}</p><p class="muted">${n}/5 köşe çözüldü · Nemli hava fenerin yağını yavaş yakar.</p><div class="row">${K.talkRow(T)}</div><div class="row" style="margin-top:8px"><button class="btn amb" data-k="board">Panoyu aç</button><button class="btn" data-k="book">Defteri aç</button>${s.oil<70?`<button class="btn" data-k="refill"${s.ff<1?' disabled':''}>Yağ doldur (1 ateş böceği)</button>`:''}</div>`}},

 tohum:{dark:.08,sky:['#d4ecc8','#e8f4e0','#f8fcf4'],
  sound:()=>({drone:[146.8,220],ev:[['drip',3,6]]}),
  hid:()=>[{id:'ugur',x:550,y:740,kind:'secret',lens:'mavi',art:`<g transform="translate(550,740)"><circle r="11" fill="#3aa0ff"/><path d="M0 -11 V11" stroke="#fff" stroke-width="1.5"/><circle cx="-4" cy="-3" r="2" fill="#fff"/><circle cx="5" cy="4" r="2" fill="#fff"/></g>`}],
  art:()=>sky+`<rect x="0" y="690" width="600" height="110" fill="#8a6a40"/>${rng(0,8).map(i=>leaf(30+i*76,700,i%2?15:-15,.8,GREEN)).join('')}`,
  ui:()=>{const s=S(),o=P().nn,st=s.st,N=o.N,ml=Math.max(...o.rc.map(r=>r.length)),mc=Math.max(...o.cc.map(c=>c.length)),cs=Math.min(52,Math.floor(470/(N+ml*.6))),gx=Math.round(300-(N*cs-ml*cs*.6)/2),gy=200+mc*20,ok=s.done.tohum;let u='';
   u+=`<rect x="${gx-ml*cs*.6-10}" y="${gy-mc*20-10}" width="${N*cs+ml*cs*.6+20}" height="${N*cs+mc*20+20}" rx="8" fill="${CREAM}" opacity=".92"/>`;
   o.rc.forEach((r,i)=>r.forEach((v,k)=>u+=`<text x="${gx-10-(r.length-1-k)*cs*.5}" y="${gy+i*cs+cs/2+6}" text-anchor="end" font-family="Inter" font-weight="700" font-size="${Math.min(18,cs*.4)}" fill="${INK}">${v}</text>`));
   o.cc.forEach((c,j)=>c.forEach((v,k)=>u+=`<text x="${gx+j*cs+cs/2}" y="${gy-8-(c.length-1-k)*20}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="${Math.min(18,cs*.4)}" fill="${INK}">${v}</text>`));
   for(let r=0;r<N;r++)for(let c=0;c<N;c++){const id=r*N+c,v=ok?(o.g[id]?1:0):st.nv[id],x=gx+c*cs,y=gy+r*cs;
    u+=`<g data-k="nn:${id}" style="cursor:pointer"><rect x="${x+1}" y="${y+1}" width="${cs-2}" height="${cs-2}" rx="4" fill="${v===1?'#6a4a2a':'#f4ecd8'}" stroke="#c8b890"/>${v===1?leaf(x+cs/2,y+cs*.78,0,cs/70,LEAF):v===2?`<path d="M${x+cs*.3} ${y+cs*.3} L${x+cs*.7} ${y+cs*.7} M${x+cs*.7} ${y+cs*.3} L${x+cs*.3} ${y+cs*.7}" stroke="#b0a080" stroke-width="2"/>`:''}</g>`}
   for(let i=5;i<N;i+=5)u+=`<path d="M${gx+i*cs} ${gy} V${gy+N*cs} M${gx} ${gy+i*cs} H${gx+N*cs}" stroke="${INK}" stroke-width="2"/>`;
   return u},
  panel:()=>{const s=S();return s.done.tohum?`<h2>Tohum tablası</h2><p>Tabla düzeldi. Altından ince bir lastik eldiven çıktı; bileğinde işlenmiş iki harf: <b>L.Ç.</b> Üstünde ${RES[P().hide]} var.</p><div class="row">${back}</div>`:
   `<h2>Tohum tablası</h2><p>Biri tohum tablasını devirmiş. Hüsnü'nün ekim planı yalnız sayılardan ibaret: her satırın ve sütunun yanındaki sayılar, art arda kaç saksıya tohum ekildiğini söyler. Ekili saksılara dokun (ikinci dokunuş "boş" işareti koyar).</p><div class="row">${E.hintBtn('tohum')}${back}</div>`}},

 sulama:{dark:.12,sky:['#c8e0e0','#e0f0ee','#f4faf8'],
  sound:()=>({drone:[110,164.8],ev:[['drip',1,3]]}),
  hid:()=>[{id:'salyangoz',x:540,y:170,kind:'secret',art:`<g transform="translate(540,170)"><path d="M-20 10 H14 Q22 10 20 2" stroke="${INK}" stroke-width="5" fill="none"/><circle cx="-2" cy="-2" r="12" fill="#a8805a" stroke="${INK}" stroke-width="2"/><path d="M-2 -2 m-6 0 a6 6 0 1 0 6 -6" stroke="${INK}" fill="none"/></g>`},{id:'yag2',x:40,y:770,kind:'oil',art:K.oil(40,770)}],
  art:()=>sky+`<rect x="0" y="0" width="600" height="800" fill="#b8d0d0" opacity=".3"/>`,
  ui:()=>{const s=S(),o=P().pp,st=s.st,W=o.W,H=o.H,cs=Math.min(88,500/W),gx=300-W*cs/2,gy=200,ok=s.done.sulama,con=pConn(o,ok?o.sol:st.pr);let u=`<rect x="${gx-8}" y="${gy-8}" width="${W*cs+16}" height="${H*cs+16}" rx="10" fill="#e8f0ec" stroke="${INK}" stroke-width="2"/>`;
   for(let i=0;i<W*H;i++){const x=gx+(i%W)*cs,y=gy+Math.floor(i/W)*cs,m=rotM(o.m[i],ok?o.sol[i]:st.pr[i]),wet=con.has(i),c=wet?'#3a8ac8':'#8a9a9a',h=cs/2;
    u+=`<g data-k="pt:${i}" style="cursor:pointer"><rect x="${x+2}" y="${y+2}" width="${cs-4}" height="${cs-4}" rx="8" fill="${CREAM}" stroke="#c8d8d0"/>${[[1,0,-h],[2,h,0],[4,0,h],[8,-h,0]].filter(([b])=>m&b).map(([b,dx,dy])=>`<path d="M${x+h} ${y+h} l${dx} ${dy}" stroke="${c}" stroke-width="${cs*.2}" stroke-linecap="round"/>`).join('')}<circle cx="${x+h}" cy="${y+h}" r="${cs*.12}" fill="${c}"/>${i===o.src?`<rect x="${x+h-cs*.22}" y="${y+h-cs*.22}" width="${cs*.44}" height="${cs*.44}" rx="6" fill="#5a7a8a"/><path d="M${x+h-6} ${y+h} h12 M${x+h} ${y+h-6} v12" stroke="#fff" stroke-width="3"/>`:o.lf.includes(i)?flower(x+h,y+h-6,cs/110,wet?PINK:'#c8b8b8'):''}</g>`}
   return u},
  panel:()=>{const s=S();return s.done.sulama?`<h2>Sulama odası</h2><p>Su yeniden akıyor. Sulama kesilince seranın nem alarmı çalmalıydı, ama alarm <b>şifreyle susturulmuş</b>. Şifreyi bilen tek kişi baş botanikçi.</p><div class="row">${back}</div>`:
   `<h2>Sulama odası</h2><p>Gece biri boruları söküp ters takmış; saksılar susuz kaldı. Boru parçalarına dokunarak çevir: su musluktan bütün saksılara ulaşsın.</p><p class="muted">Dönüş: ${s.st.pm}</p><div class="row">${E.hintBtn('sulama')}${back}</div>`}},

 arilik:{dark:.06,sky:['#f4ecc0','#faf4dc','#fffcf0'],
  sound:()=>({drone:[220,330],ev:[['bird',6,12]]}),
  art:()=>sky+`<rect x="0" y="0" width="600" height="800" fill="#fff8d8" opacity=".3"/>`,
  ui:()=>{const s=S(),o=P().bd,ok=s.done.arilik;let u='';
   // petek ve dans
   const px=150,py=320;u+=`<rect x="${px-110}" y="${py-130}" width="220" height="260" rx="12" fill="#f0c860" stroke="${INK}" stroke-width="2"/>`;
   for(let r=0;r<6;r++)for(let c=0;c<5;c++)u+=`<path transform="translate(${px-88+c*44+(r%2)*22},${py-108+r*42})" d="M0 -14 L12 -7 V7 L0 14 L-12 7 V-7Z" fill="#e8b040" stroke="#c89030"/>`;
   u+=`<path d="M${px+96} ${py-110} V${py-70}" stroke="${INK}" stroke-width="2"/><path d="M${px+90} ${py-100} L${px+96} ${py-112} L${px+102} ${py-100}" stroke="${INK}" stroke-width="2" fill="none"/><text x="${px+90} " y="${py-116}" text-anchor="end" font-family="Inter" font-size="11" fill="${INK}">yukarı</text>`;
   const L=o.far?90:50,zz=o.far?9:4;u+=`<g transform="translate(${px},${py}) rotate(${o.da})"><path d="M0 ${L/2} C${-L} ${L/2} ${-L} ${-L/2} 0 ${-L/2} M0 ${L/2} C${L} ${L/2} ${L} ${-L/2} 0 ${-L/2}" stroke="${INK}" stroke-width="2" stroke-dasharray="5 4" fill="none"/><path d="M0 ${L/2} ${rng(0,zz).map(i=>`L${i%2?6:-6} ${L/2-(i+1)*L/zz}`).join(' ')} L0 ${-L/2}" stroke="${ROSE}" stroke-width="3.5" fill="none"/><path d="M-8 ${-L/2+10} L0 ${-L/2-4} L8 ${-L/2+10}" stroke="${ROSE}" stroke-width="3.5" fill="none"/><g transform="translate(0,${-L/2-18})"><ellipse rx="6" ry="9" fill="${GOLD}" stroke="${INK}" stroke-width="1.5"/><path d="M-6 -2 H6 M-6 3 H6" stroke="${INK}"/></g></g>`;
   u+=`<text x="${px}" y="${py+156}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="15" fill="${INK}">Arının dansı</text>`;
   // tarla haritası
   const mx=430,my=330,R=140;u+=`<circle cx="${mx}" cy="${my}" r="${R}" fill="#d8ecc0" stroke="${INK}" stroke-width="2"/><path d="M${mx} ${my-R-14} V${my-R+6}" stroke="${INK}" stroke-width="2"/><text x="${mx}" y="${my-R-18}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="13" fill="${INK}">K</text>`;
   const sx=mx+(R+16)*Math.sin(o.sb*Math.PI/180),sy=my-(R+16)*Math.cos(o.sb*Math.PI/180);u+=`<circle cx="${sx}" cy="${sy}" r="15" fill="#ffd040" stroke="#e89a20" stroke-width="3"/>${rng(0,8).map(i=>`<path transform="translate(${sx},${sy}) rotate(${i*45})" d="M0 -18 V-24" stroke="#e89a20" stroke-width="2.5"/>`).join('')}`;
   u+=`<path transform="translate(${mx},${my})" d="M-12 8 V-6 Q0 -18 12 -6 V8Z" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>`;
   o.pt.forEach(([b,d],i)=>{const r=d?R*.82:R*.42,x=mx+r*Math.sin(b*Math.PI/180),y=my-r*Math.cos(b*Math.PI/180),bad=s.st.bbad.includes(i),fin=ok&&i===o.ans;
    u+=`<g data-k="bp:${i}" style="cursor:pointer" opacity="${bad?.35:1}"><circle cx="${x}" cy="${y}" r="22" fill="${fin?'#fff4c0':'#fff'}" stroke="${fin?ROSE:GREEN}" stroke-width="${fin?4:2}"/>${flower(x,y-4,.55,o.pc[i])}<text x="${x}" y="${y+18}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="11" fill="${INK}">${String.fromCharCode(65+i)}</text></g>`});
   u+=`<text x="${mx}" y="${my+R+28}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="15" fill="${INK}">Bahçenin haritası</text>`;
   u+=`<rect x="40" y="540" width="520" height="${o.far!=null&&o.dist?118:92}" rx="10" fill="${CREAM}" stroke="${GREEN}"/><text x="60" y="570" font-family="Inter" font-size="15" fill="${INK}">• Peteğin <tspan font-weight="700">yukarısı</tspan> güneşin yönüdür.</text><text x="60" y="598" font-family="Inter" font-size="15" fill="${INK}">• Sallanarak yürünen çizginin yukarıyla açısı,</text><text x="74" y="620" font-family="Inter" font-size="15" fill="${INK}">çiçeklerin güneşe göre açısıdır.</text>${o.dist?`<text x="60" y="646" font-family="Inter" font-size="15" fill="${INK}">• Uzun sallantı uzak, kısa sallantı yakın demektir.</text>`:''}`;
   return u},
  panel:()=>{const s=S();return s.done.arilik?`<h2>Arılık</h2><p>Arılar gece sümbül poleniyle dönmüş. Polenin izi ${HDIR[P().hide]} çıkıyor: sümbül orada saklanıyor.</p><div class="row">${back}</div>`:
   `<h2>Arılık</h2><p>Arıcı Sevgi: "Arılarım dün gece bir yere üşüştü, döndüklerinde peteğin üstünde hep aynı dansı yaptılar." Dansı çöz ve arıların gittiği çiçek öbeğine dokun.</p><div class="row">${E.hintBtn('arilik')}${back}</div>`}},

 etiket:{dark:.1,sky:['#ecdcd0','#f6ece4','#fffaf6'],
  sound:()=>({drone:[130.8,196],ev:[['tick',3,6]]}),
  hid:()=>[{id:'kurbaga',x:540,y:760,kind:'secret',art:`<g transform="translate(540,760)"><ellipse rx="18" ry="11" fill="${GREEN}"/><circle cx="-8" cy="-10" r="5" fill="${GREEN}"/><circle cx="8" cy="-10" r="5" fill="${GREEN}"/><circle cx="-8" cy="-11" r="2" fill="${INK}"/><circle cx="8" cy="-11" r="2" fill="${INK}"/></g>`}],
  art:()=>sky+`<rect x="20" y="520" width="560" height="280" fill="#a8805a"/><path d="M20 520 H580" stroke="${INK}" stroke-width="4"/>${[80,180,420,520].map((x,i)=>`<rect x="${x-22}" y="470" width="44" height="50" fill="#c87850"/>${flower(x,450,.6,[PINK,GOLD,'#8a6ad0',ROSE][i])}`).join('')}`,
  ui:()=>{const s=S(),o=P().ek,st=s.st,ok=s.done.etiket;let u='';
   if(!ok){const W=o.w[st.eq];u+=`<g transform="translate(300,300) rotate(-2)"><rect x="-210" y="-100" width="420" height="190" rx="8" fill="${CREAM}" stroke="${INK}" stroke-width="2"/><circle cx="-190" cy="-80" r="6" fill="none" stroke="${INK}" stroke-width="2"/><text x="0" y="-50" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="18" fill="${INK}">"${W.d}"</text><text x="0" y="30" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="44" fill="${INK}">${up(W.r)}<tspan fill="${ROSE}">___</tspan></text><text x="0" y="72" text-anchor="middle" font-family="Inter" font-size="14" fill="#5a6a5a">${st.eq+1}/${o.w.length} · fiil kökü</text></g>`;
    W.o.forEach((b,i)=>u+=tile(70+i*118,620,104,62,'-'+up(b),{k:'et:'+b,fs:22}))}
   else o.w.forEach((W,i)=>u+=`<text x="300" y="${230+i*40}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="22" fill="${INK}">${up(W.r)} → ${up(W.r+W.s)}</text>`);
   return u},
  panel:()=>{const s=S();return s.done.etiket?`<h2>Etiket masası</h2><p>Çekmecede Dr. Lale'nin defteri: <i>"Gece Sümbülü: alıcı C., fiyat: bir servet. Açtığı gece kes."</i></p><div class="row">${back}</div>`:
   `<h2>Etiket masası</h2><p>Saksı etiketlerinin sonu yırtılmış. Her etikette bir açıklama ve bir <b>fiil kökü</b> var: köke hangi ek gelirse açıklamadaki isim olur?</p><div class="row">${E.hintBtn('etiket')}${back}</div>`}},

 saat:{dark:.06,sky:['#e4f0d8','#f0f8e8','#fffcf4'],
  sound:()=>({drone:[146.8,220],ev:[['bird',4,9],['tick',1,1.02]]}),
  art:()=>sky+`<rect x="0" y="0" width="600" height="800" fill="#c8e0b0" opacity=".25"/>`,
  ui:()=>{const s=S(),o=P().fs,ok=s.done.saat,x0=170,x1=560,hx=h=>x0+(h-4)/20*(x1-x0);let u=`<rect x="30" y="180" width="540" height="${o.fl.length*44+56}" rx="10" fill="${CREAM}" stroke="${GREEN}" stroke-width="2"/>`;
   for(let h=4;h<=24;h+=2)u+=`<path d="M${hx(h)} 196 V${200+o.fl.length*44}" stroke="#e0e8d8"/><text x="${hx(h)}" y="${222+o.fl.length*44}" text-anchor="middle" font-family="Inter" font-size="12" fill="${INK}">${h}</text>`;
   o.fl.forEach((f,i)=>{const [n,a,b,c]=FL[f],y=214+i*44;u+=`${flower(52,y+6,.42,c)}<text x="70" y="${y+12}" font-family="Inter" font-weight="700" font-size="14" fill="${INK}">${n}</text><rect x="${hx(a)}" y="${y-4}" width="${hx(b)-hx(a)}" height="20" rx="10" fill="${c}" stroke="${INK}" stroke-width="1"/>`});
   if(ok)u+=`<path d="M${hx(o.h)} 192 V${206+o.fl.length*44}" stroke="${ROSE}" stroke-width="3"/>`;
   const wy=270+o.fl.length*44;u+=`<rect x="30" y="${wy}" width="540" height="${o.cl.length*28+50}" rx="10" fill="#fff" stroke="${ROSE}" stroke-width="2"/><text x="50" y="${wy+30}" font-family="Georgia" font-style="italic" font-size="16" fill="${INK}">Bekçinin notu: hırsız çiçek saatinin yanından geçerken…</text>`+o.cl.map(([f,op],i)=>`<text x="66" y="${wy+58+i*28}" font-family="Georgia" font-style="italic" font-size="16" fill="${INK}">• ${FL[f][0]} ${op?'açıktı':'kapalıydı'}.</text>`).join('');
   return u},
  panel:()=>{const s=S(),o=P().fs;return s.done.saat?`<h2>Çiçek saati</h2><p>Hırsız serayı saat <b>${o.h}:00</b> sularında geçmiş. Kapı kaydına göre o saatte içeride yalnız bir kişinin kartı var: <b>Dr. Lale</b>.</p><div class="row">${back}</div>`:
   `<h2>Çiçek saati</h2><p>Seranın ortasındaki çiçek saatinde her çiçek günün belli saatlerinde açar. Bekçi Hüsnü hırsızı görmemiş ama çiçekleri not etmiş. Hırsız saat kaçta geçti?</p><div class="row">${o.opts.map((h,i)=>`<button class="btn ${s.st.sbad.includes(i)?'':'amb'}" data-k="sp:${i}"${s.st.sbad.includes(i)?' disabled':''}>${h}:00</button>`).join('')}</div><div class="row" style="margin-top:8px">${E.hintBtn('saat')}${back}</div>`}},

 saklanma:{dark:.12,sky:['#c8d8c0','#dce8d4','#f0f4ec'],
  sound:()=>({drone:[98,146.8],ev:[['drip',3,6]]}),
  art:()=>sky+`<rect x="0" y="560" width="600" height="240" fill="#8a7a5a"/>`+person('lale',540,560,.6,ROSE),
  ui:()=>{const s=S(),o=P().bm,st=s.st,ok=s.done.final,cur=mix(st.dc),tg=mix(o.t),n=o.p;let u='';
   u+=`<g transform="translate(180,290)"><circle r="78" fill="${rgb(tg)}" stroke="${INK}" stroke-width="3"/><text y="112" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="16" fill="${INK}">Kilit rengi</text></g>`;
   u+=`<g transform="translate(420,290)"><circle r="78" fill="${rgb(cur)}" stroke="${INK}" stroke-width="3"/>${ok?hyacinth(0,-10,.7,rgb(tg)):''}<text y="112" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="16" fill="${INK}">Senin karışımın</text></g>`;
   if(E.cb&&!ok){const sa=st.dc.reduce((x,y)=>x+y,0),sb=o.t.reduce((x,y)=>x+y,0),dd=sa?st.dc.reduce((x,v,i)=>x+Math.abs(v/sa-o.t[i]/sb),0):2,pc=Math.round(100*(1-dd/2)**2);u+=`<g transform="translate(420,290)" pointer-events="none"><text y="8" text-anchor="middle" font-family="Inter" font-weight="800" font-size="26" fill="${INK}" stroke="#fff" stroke-width="5" paint-order="stroke">%${pc}</text><text y="30" text-anchor="middle" font-family="Inter" font-weight="700" font-size="12" fill="${INK}" stroke="#fff" stroke-width="4" paint-order="stroke">yakınlık</text></g>`}
   const w=520/n;rng(0,n).forEach(i=>{const x=40+w*(i+.5),[nm,c]=PG[i];u+=`<g><path d="M${x-30} 470 h60 l-6 80 h-48Z" fill="${rgb(c)}" stroke="${INK}" stroke-width="2"/><text x="${x}" y="456" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${INK}">${nm}</text><text x="${x}" y="520" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="24" fill="${i===3||i===1?INK:'#fff'}">${st.dc[i]}</text>
    <g data-k="dm:${i}" style="cursor:pointer"><circle cx="${x-30}" cy="590" r="22" fill="${INK}"/><text x="${x-30}" y="598" text-anchor="middle" font-size="24" fill="#fff">−</text></g><g data-k="dp:${i}" style="cursor:pointer"><circle cx="${x+30}" cy="590" r="22" fill="${INK}"/><text x="${x+30}" y="598" text-anchor="middle" font-size="24" fill="#fff">+</text></g></g>`});
   return u},
  panel:()=>`<h2>${HN[P().hide]}</h2><p>Sümbül burada, ama Cemil'e gönderilmek üzere bir koleksiyon kutusuna kilitlenmiş. Kutunun kilidi renkli bir mühür: içine <b>aynı rengi</b> damlatırsan açılır. Boyaları damla damla karıştır; damlaların <b>oranı</b> tutunca kilit açılır.</p><div class="row"><button class="btn" data-k="dclr">Kabı boşalt</button>${E.hintBtn('final')}</div>`},

 son:{noDark:1,sky:['#ffe4ec','#fff0f4','#fffaf8'],
  sound:()=>({drone:[130.8,164.8,196],ev:[['bird',2,5]]}),
  art:()=>sky+`<path d="M30 560 V200 Q300 90 570 200 V560Z" fill="${GLASS}" opacity=".6" stroke="${INK}" stroke-width="4"/>`+hyacinth(300,420,1.6)+`<rect x="0" y="560" width="600" height="240" fill="#a8c890"/>`+person('husnu',150,800,1,GOLD)+person('sevgi',260,800,.95,GOLD)+person('lale',450,800,.9,ROSE)+person('cemil',550,800,.9,ROSE),
  ui:()=>'',
  panel:()=>`<h2>Sümbül yeniden saksısında</h2><p>Gece Sümbülü cam serasına döndü; kesik sapı Hüsnü'nün elinde yeniden kök saldı. Dr. Lale ile koleksiyoncu Cemil, botanik bahçesinin kapısında beklenmedik misafirlerle karşılaştı.</p><div class="row"><button class="btn pri" data-k="end">Vakayı kapat</button></div>`}
};

// ---------- kanıtlar ----------
const CARDS_={
 eldiven:{t:'L.Ç. eldiveni',x:o=>`Tohum tablasının altında ince bir lastik eldiven; bileğinde "L.Ç." işlemesi, üstünde ${RES[o.hide]}.`,src:'Tohum tablası',sup:{q1:'lale',q3:o=>o.hide}},
 alarm:{t:'Susturulan alarm',x:'Sulama kesilince çalması gereken nem alarmı şifreyle susturulmuş. Şifreyi yalnız baş botanikçi bilir.',src:'Sulama odası',sup:{q1:'lale'}},
 polen:{t:'Sümbül poleni',x:o=>`Arılar gece sümbül poleniyle dönmüş; polenin izi ${HDIR[o.hide]} çıkıyor.`,src:'Arılık',sup:{q3:o=>o.hide}},
 katalog:{t:"Lale'nin defteri",x:'"Gece Sümbülü: alıcı C., fiyat: bir servet. Açtığı gece kes."',src:'Etiket masası',sup:{q1:'lale',q2:'satis'}},
 saat:{t:'Kapı kaydı',x:o=>`Hırsız serayı saat ${o.fs.h}:00 sularında geçti; o saatte kapı kaydında yalnız Dr. Lale'nin kartı var.`,src:'Çiçek saati',sup:{q1:'lale'}},
 kartvizit:{t:"Cemil'in kartviziti",x:'Kırmızı ışıkta okunan not: "Sümbül için fiyatınızı söyleyin. — Koleksiyoncu Cemil"',src:'Sera (kırmızı cam)',sup:{q2:'satis'}},
 mektup:{t:"Lale'nin mektubu",x:'"Çiçek açar açmaz keseceğim; parayı Ferhat\'ın yolladığı adrese gönderin."',src:'Defter',sup:{q1:'lale',q2:'satis'}},
 kesinti:{t:'Gece kesintisi',x:'Hüsnü: "Sulama gece kendiliğinden kesildi, ben uyuyordum."',src:'Bahçıvan Hüsnü'},
 gec:{t:'Geç saate kadar',x:'Hüsnü: "Dr. Lale çiçeğin açtığı gece geç saate kadar serada çalıştı."',src:'Bahçıvan Hüsnü',sup:{q1:'lale'}},
 arastirma:{t:'"Araştırma için"',x:'Lale: "Çiçeği araştırma için kesecektim; hırsız benden önce davrandı."',src:'Dr. Lale',sup:{q2:'arastirma'}},
 kiskanc:{t:'"Hüsnü kıskanırdı"',x:'Lale: "Hüsnü çiçeği kıskanırdı; hep \'benim emeğim\' derdi."',src:'Dr. Lale',sup:{q1:'husnu'}},
 dost:{t:'Eski dost',x:'Lale, defterdeki "C."nin kim olduğu sorulunca "sadece bir müşteri" dedi; sonra sustu.',src:'Dr. Lale',sup:{q2:'satis'}},
 ari:{t:'Huzursuz arılar',x:'Sevgi: "Arılarım dün gece huzursuzdu, bir yere üşüştüler."',src:'Arıcı Sevgi'},
 bakti:{t:'Seraya bakan adam',x:'Sevgi: "Koleksiyoncu Cemil gün boyu seraya bakıp durdu."',src:'Arıcı Sevgi',sup:{q1:'cemil'}},
 teklif:{t:'Yasal teklif',x:'Cemil: "Evet, çiçeği satın almak istedim. Yasal yoldan!"',src:'Koleksiyoncu Cemil',sup:{q2:'satis'}},
 rakip:{t:'"Rakip koleksiyoncu"',x:'Cemil: "Kıskanç bir rakip koleksiyoncu yapmıştır."',src:'Koleksiyoncu Cemil',sup:{q2:'kiskanclik'}}};
const QUESTIONS=[
 {id:'q1',q:'Sümbülü kim kesti?',need:2,opts:()=>[['husnu','Bahçıvan Hüsnü'],['lale','Dr. Lale'],['sevgi','Arıcı Sevgi'],['cemil','Koleksiyoncu Cemil']],answer:()=>'lale',ok:'Dr. Lale: eldiven, alarm şifresi ve kapı kaydı onu gösteriyor.',
  wrong:a=>({husnu:'Hüsnü\'yü suçlayan kim? Alarm şifresini o bilmiyor.',sevgi:'Sevgi arıların peşinde; kapı kaydında adı yok.',cemil:'Cemil çiçeği istedi, ama kapı kaydında o saatte onun kartı yok.'})[a]},
 {id:'q2',q:'Neden kesti?',need:2,opts:()=>[['satis','Bir koleksiyoncuya satmak'],['arastirma','Bilimsel araştırma'],['kiskanclik','Kıskançlık'],['kurtarma','Çiçeği hastalıktan kurtarmak']],answer:()=>'satis',ok:'Satış: defterde alıcı ve fiyat yazıyor, kartvizit de teklifi gösteriyor.',
  wrong:a=>({arastirma:'Araştırma için çiçek gizlice saklanmaz.',kiskanclik:'Kıskançlık hikâyesini kim anlattı?',kurtarma:'Çiçek hasta değildi; açmıştı.'})[a]},
 {id:'q3',q:'Sümbül nerede?',need:2,opts:()=>HIDES.map(k=>[k,HN[k]]),answer:o=>o.hide,ok:'Yer belli. Seranın altındaki yazıya dokun.',wrong:()=>'Polen izi başka bir yeri gösteriyor.'}];
const T={TP:['Hüsnü','Lale','Sevgi','Cemil'],TPF:['Bahçıvan Hüsnü','Dr. Lale','Arıcı Sevgi','Koleksiyoncu Cemil'],TALK:[
 [{id:'gece',q:'Gece ne oldu?',a:'Sulama gece kendiliğinden kesildi. Ben uyuyordum, sabah saksıları kupkuru buldum.',card:'kesinti'},{id:'lale',q:'Gece serada kim vardı?',a:'Dr. Lale. Çiçek açtığı gece geç saate kadar çalıştı, "ölçüm yapacağım" dedi.',card:'gec'}],
 [{id:'arastirma',q:'Çiçek hakkında ne düşünüyorsun?',a:'Onu araştırma için kesmeye niyetliydim zaten. Hırsız benden önce davrandı.',card:'arastirma'},{id:'husnu',q:'Kimden şüpheleniyorsun?',a:'Hüsnü çiçeği hep kıskanırdı. "Benim emeğim" derdi durmadan.',card:'kiskanc'},{id:'alici',need:'katalog',q:'Defterindeki "C." kim?',a:'C. mi? Eski bir… Sadece bir müşteri. Başka bir şey söylemeyeceğim.',card:'dost'}],
 [{id:'ari',q:'Arıların nasıl?',a:'Dün gece huzursuzdular. Bir yere üşüştüler, sabah polen dolu döndüler.',card:'ari'},{id:'cemil',q:'Seraya yabancı biri geldi mi?',a:'Koleksiyoncu Cemil. Gün boyu seraya bakıp durdu.',card:'bakti'}],
 [{id:'teklif',q:'Seraya neden geldin?',a:'Çiçeği satın almak istedim. Yasal yoldan, tabii ki!',card:'teklif'},{id:'rakip',q:'Sence kim yaptı?',a:'Kıskanç bir rakip koleksiyoncu. Bu işte herkes birbirini kıskanır.',card:'rakip'}]]};

// ---------- üreticiler ----------
const EKW=[['ek','im','Tohum toprağa ne zaman atılır? … zamanı.'],['sula','ma','Bitkilere düzenli su verme işi.'],['bak','ım','Bitkiye gösterilen özen.'],['kok','u','Çiçeğin burnuna gelen hoş şey.'],['ölç','ü','Toprağa ne kadar gübre? Bir … kadar.'],['süz','geç','Suyu toprağından ayıran delikli kap.'],['büyü','me','Fidanın boyunun uzaması.'],['kaz','ma','Toprağı kazmaya yarayan alet.'],['koru','yucu','Bitkiyi böcekten koruyan ilaç.'],['tut','kal','İki şeyi birbirine yapıştıran madde.'],['sev','gi','Hüsnü\'nün çiçeklerine beslediği duygu.'],['yap','ı','Seranın cam ve demirden … sı.'],['aç','ık','Kapısı kapalı olmayan.'],['böl','üm','Seranın bir kısmı, bir …'],['kes','ici','Dalları budayan … alet.'],['dol','u','Gökten yağan buz taneleri.']];
const SURF=['im','ma','ım','u','ü','geç','me','yucu','kal','gi','ı','ık','üm','ici','ış','ak','gın','ki'];

EK.add({
 id:'vaka8',title:'Vaka 8 · Cam Sera',start:'map',scenes,
 thumb:`<rect width="80" height="80" fill="#e4f4dc"/><path d="M6 76 V28 Q40 4 74 28 V76Z" fill="${GLASS}" stroke="${INK}" stroke-width="2"/><path d="M40 12 V76 M6 46 H74" stroke="${INK}" stroke-width="1.5"/>${hyacinth(24,48,.35)}<circle cx="58" cy="60" r="6" fill="${PINK}"/>`,
 blurb:'Yılda tek gece açan Gece Sümbülü, açtığı gece camlı seradan kesilip götürüldü.',
 region:'Botanik bahçesi ve cam sera',color:'#e88aa8',dark:.06,
 badges:[{id:'ari',n:'Arı Dostu',d:'Arıların dansını ilk denemede çöz.',g:'leaf',t:s=>!s.st.bmiss}],
 opening:[{art:`<rect width="300" height="170" fill="#f4e8d8"/><rect x="50" y="20" width="200" height="130" fill="#fffaf0" stroke="#8a6a40" stroke-width="2"/><text x="150" y="72" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="13" fill="${INK}">"Sıradaki iş:</text><text x="150" y="94" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="13" fill="${INK}">cam serada büyüyen çiçek."</text>`,t:"Ferhat'ın heybesinden çıkan not seni bir botanik bahçesinin cam serasına getirdi."},
  {art:`<rect width="300" height="170" fill="#e4f4dc"/><path d="M40 170 V60 Q150 0 260 60 V170Z" fill="${GLASS}" stroke="${INK}" stroke-width="3"/>${hyacinth(150,110,.7)}`,t:'Serada yılda tek gece açan <b>Gece Sümbülü</b> büyür. Dün gece açtı; sabah saksıda yalnız kesik bir sap kaldı.'},
  {art:`<rect width="300" height="170" fill="#dcecd0"/><path d="M60 170 V120 H120 V170" fill="#c87850"/><path d="M90 120 V90" stroke="${GREEN}" stroke-width="4"/>${person('husnu',220,168,.85,GOLD)}`,t:'Bahçıvan <b>Hüsnü</b>: "Kırk yıl o çiçeğe baktım, Fenerci. Kim kesti, neden, nereye götürdü?"'}],
 fragments:['m1','m2','m3','polen','katalog'],
 PL:PANE,puzzles:['tohum','sulama','arilik','etiket','saat','q1','q2','q3','final'],
 runes:[],letterFr:['m1','m2','m3'],letterTitle:"Lale'nin mektubu",
 cards:CARDS_,questions:QUESTIONS,
 startLenses:['mavi','kirmizi'],
 onLetter:()=>E.card('mektup'),
 onEnter:n=>{if(n!=='map')K.entry('leafin',1300)},
 fixState:s=>{s.st.asked=s.st.asked||{}},
 lenses:{mavi:{name:'Mavi cam',desc:'Mavi ışık yaprakların altındaki gölgeyi gösterir.'},kirmizi:{name:'Kırmızı cam',desc:'Kırmızı ışık buğudaki yazıyı gösterir.'}},
 inkLens:'mavi',oilRate:.17,oilPanelAt:70,
 soundKey:s=>s.done.final?'d':'',
 secrets:{kelebek:{name:'Kelebek',msg:'Seranın dışında bir kelebek.'},ugur:{name:'Uğur böceği',msg:'Mavi ışıkta yaprağın altında bir uğur böceği.'},salyangoz:{name:'Salyangoz',msg:'Boruların üstünde ağır ağır giden bir salyangoz: +1 ateş böceği.',reward:s=>s.ff+=1},kurbaga:{name:'Kurbağa',msg:'Masanın altında bir kurbağa vıraklıyor.'}},
 ranks:[[1500,'Efsane Fenerci'],[1000,'Usta Fenerci'],[-1e9,'Çırak Fenerci']],
 endText:'Sümbül yeniden saksısında. Cemil\'in cebinden çıkan kâğıtta ebru desenli bir zarf vardı: "Kâğıt atölyesine, Usta\'ya."',
 teaser:'Ebru desenli zarf seni eski bir kâğıt atölyesine çağırıyor. Yeni vaka yakında.',
 next:'Ebru Atölyesi',
 generate(R,lv='normal'){const o={};o.hide=R.pick(HIDES);const li={kolay:0,normal:1,usta:2}[lv];
  // nonogram
  {const N=[5,7,8][li];for(let t=0;t<3000&&!o.nn;t++){const g=rng(0,N*N).map(()=>R.f()<.58?1:0);if(g.every(v=>v)||!rng(0,N).every(r=>g.slice(r*N,r*N+N).some(Boolean)))continue;const u=nonoUnique(N,g);if(u)o.nn={N,g,...u}}}
  // borular
  {const W=[4,5,5][li],H=[4,5,6][li],m=Array(W*H).fill(0),src=Math.floor(H/2)*W,seen=new Set([src]),fr=[src];
   while(seen.size<W*H){const c=R.pick(fr),nb=[[1,-W,4],[2,1,8],[4,W,1],[8,-1,2]].filter(([b,d])=>{const n=c+d;if(b===2&&c%W===W-1)return false;if(b===8&&c%W===0)return false;return n>=0&&n<W*H&&!seen.has(n)});
    if(!nb.length){fr.splice(fr.indexOf(c),1);continue}const [b,d,ob]=R.pick(nb);m[c]|=b;m[c+d]|=ob;seen.add(c+d);fr.push(c+d)}
   const lf=rng(0,W*H).filter(i=>i!==src&&[1,2,4,8].includes(m[i])),pr=m.map(()=>R.int(4));const sol=m.map(()=>0);
   const oo={W,H,m,src,lf,sol};if(pConn(oo,pr).size===W*H)pr[(src+1)%(W*H)]=(pr[(src+1)%(W*H)]+1)%4;oo.pr=pr;o.pp=oo}
  // arı dansı
  {const sb=li===0?0:R.int(12)*30,dist=li===2,n=[4,5,6][li];let pt=[];for(let t=0;t<500&&pt.length<n;t++){const b=R.int(12)*30,d=R.int(2);if(pt.some(([bb,dd])=>dist?(bb===b&&dd===d)||(Math.abs(((bb-b+540)%360)-180)<60&&bb!==b):Math.abs(((bb-b+540)%360)-180)<40))continue;pt.push([b,dist?d:1])}
   if(dist&&!pt.some(([b],i)=>pt.some(([bb],j)=>j!==i&&bb===b))){const [b,d]=pt[0];pt[pt.length-1]=[b,1-d]}
   const ans=R.int(pt.length),PC=[PINK,GOLD,'#8a6ad0','#f0f0f0',ROSE,'#7ab0f0'];o.bd={sb,pt,ans,dist,far:pt[ans][1]===1&&dist?1:0,da:(pt[ans][0]-sb+360)%360,pc:PC.slice(0,pt.length)};if(!dist)o.bd.far=0}
  // etiketler
  {const n=[4,5,6][li];o.ek={w:R.shuffle(EKW).slice(0,n).map(([r,s,d])=>{const others=R.shuffle(SURF.filter(x=>x!==s));return {r,s,d,o:R.shuffle([s,...others.slice(0,3)])}})}}
  // çiçek saati
  for(let t=0;t<800&&!o.fs;t++){const h=6+R.int(17),nf=[5,6,8][li],fl=R.shuffle(rng(0,8)).slice(0,nf).sort((a,b)=>a-b),cl=[],mx=[3,4,5][li];let cand=rng(5,24);
   for(const f of R.shuffle(fl)){const op=isOpen(f,h),nc=cand.filter(x=>isOpen(f,x)===op);if(nc.length<cand.length){cl.push([f,op]);cand=nc}if(cand.length===1||cl.length>=mx)break}
   if(cand.length!==1||cl.length<2)continue;const opts=new Set([h]);let tt=0;while(opts.size<4&&tt++<100){const x=5+R.int(19);if(Math.abs(x-h)>=1)opts.add(x)}const so=R.shuffle([...opts]);o.fs={h,fl,cl,opts:so,ans:so.indexOf(h)}}
  // boya
  {const p=[2,3,4][li],max=[3,3,4][li];let t;do{t=rng(0,p).map(()=>R.int(max+1))}while(t.filter(Boolean).length<2||(li>0&&t.filter(Boolean).length<Math.min(3,p))||(()=>{const g=t.reduce((a,b)=>{const G=(x,y)=>y?G(y,x%y):x;return G(a,b)});return g>1})());o.bm={p,max,t}}
  do{o.ltrOrd=R.shuffle([0,1,2])}while(o.ltrOrd.join()==='0,1,2');do{o.ltrFlip=[0,1,2].map(()=>R.int(2))}while(!o.ltrFlip.some(Boolean));
  return o},
 freshState:o=>({fog:PANE.map(()=>1),nv:Array(o.nn.N*o.nn.N).fill(0),pr:[...o.pp.pr],pm:0,bbad:[],bmiss:0,eq:0,sbad:[],dc:Array(o.bm.p).fill(0),asked:{}}),
 letter:()=>['"Çiçek açar açmaz keseceğim."','"Alarmın şifresini yalnız ben bilirim."','"Parayı Ferhat\'ın yolladığı adrese gönderin."'],
 ink:o=>`Sümbül ${HN[o.hide].toLocaleLowerCase('tr')} içinde. — L.`,
 evidence:(o,s)=>`<h3>Çiçek saati</h3><p>${s.done.saat?`Hırsız ${o.fs.h}:00 sularında geçti.`:'<span class="muted">Henüz çözülmedi.</span>'}</p>`,
 hints:{tohum:o=>{const N=o.nn.N,r=rng(0,N).find(r=>o.nn.g.slice(r*N,r*N+N).join('')!==S().st.nv.slice(r*N,r*N+N).map(v=>v===1?1:0).join(''));return r==null?'Tablo doğru görünüyor.':`${r+1}. satırın doğrusu: `+o.nn.g.slice(r*N,r*N+N).map(v=>v?'■':'□').join(' ')},
  sulama:'Önce kenar ve köşelerdeki parçaları çevir: duvara bakan ucu olan parça yanlıştır. Tek uçlu parçalar saksıdır, musluğa bir yoldan bağlanmalı.',
  arilik:o=>`Dans çizgisi yukarıdan saat yönünde ${o.bd.da}° dönük. Güneş haritada ${o.bd.sb}° yönünde; ${o.bd.sb}+${o.bd.da} = ${(o.bd.sb+o.bd.da)%360}°. Cevap: ${String.fromCharCode(65+o.bd.ans)} öbeği.`,
  etiket:o=>{const W=o.ek.w[Math.min(S().st.eq,o.ek.w.length-1)];return `${up(W.r)} + ${up(W.s)} = ${up(W.r+W.s)}.`},
  saat:o=>`Not edilen çiçeklerin hepsine uyan tek saat ${o.fs.h}:00.`,
  final:o=>`Damla sayıları: ${o.bm.t.map((v,i)=>`${PG[i][0]} ${v}`).join(', ')} (ya da aynı oranda).`,
  pano:'Kim için eldiven, susturulan alarm, kapı kaydı ve "geç saate kadar". Neden için defter, kartvizit ve teklif. Yer için polen ve eldivendeki iz. "Araştırma", "Hüsnü kıskanırdı" ve "rakip koleksiyoncu" yanıltmak için.'},
 actions:{wipe,nn:nTap,pt:pTap,bp:bPick,et:ePick,sp:sPick,dp:i=>dAdd(i,1),dm:i=>dAdd(i,-1),dclr:()=>{const s=S();if(s.done.final)return;s.st.dc=s.st.dc.map(()=>0);E.renderUI()},
  hideout:()=>{if(!qsDone())return;E.go('saklanma');setTimeout(()=>E.toast(`${HN[P().hide]}… Renkli mühürlü bir kutu!`),700)},
  talk:b=>K.talk(+b,T),ask:b=>K.ask(b,T)}
});
})();
