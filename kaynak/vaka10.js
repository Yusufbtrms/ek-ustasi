// Vaka 10: Son Fener. Final: şafak altını, gül kurusu ve gece mavisinden sabaha.
// Harita bir yıldız haritası: eski vakaların yerleri yıldız olur; gittiğin her yer takımyıldıza bir çizgi ekler ve gökyüzü şafağa döner.
// Sahnelere girişte şafak ışığı yayılır.
(()=>{
const E=EK,SFX=E.SFX,K=E.kit,up=K.up,rng=K.rng;
const S=()=>E.S,P=()=>E.P;
const INK='#2a2440',GOLD='#f4c050',DAWN='#ffb070',ROSE='#e07a8a',NIGHT='#24305a',CREAM='#fff8ec';
const sky=`<rect width="600" height="800" fill="url(#sky)"/>`;
const tile=(x,y,w,h,ch,o={})=>K.tile(x,y,w,h,ch,{st:'#8a6a5a',c:INK,bg:CREAM,...o});
const back=`<button class="btn" data-k="go:map">Haritaya dön</button>`;

const HIDES=['degirmen','okul','kule','mahzen'];
const HN={degirmen:'Eski değirmen',okul:'Köy okulu',kule:'Saat kulesi',mahzen:'Hanın mahzeni'};
const HDIR={degirmen:'eski değirmene',okul:'köy okuluna',kule:'saat kulesine',mahzen:'hanın mahzenine'};

// ---------- çizim ----------
function person(k,x,y,s=1,glow){const st=`stroke="${glow||'#ffe8d0'}" stroke-width="1.2"`,F=INK;
 const head={hayri:`<path d="M-16 -112 H16 L13 -126 H-13Z" fill="${F}" ${st}/><path d="M-10 -90 Q0 -82 10 -90" stroke="${F}" stroke-width="4" fill="none"/>`,nazim:`<circle cx="-6" cy="-100" r="5" fill="none" stroke="${CREAM}" stroke-width="1.5"/><circle cx="6" cy="-100" r="5" fill="none" stroke="${CREAM}" stroke-width="1.5"/><path d="M22 -70 L40 -92" stroke="${CREAM}" stroke-width="3"/>`,
  riza:`<path d="M-17 -110 Q0 -124 17 -110 V-104 H-17Z" fill="#e8e0d0"/><path d="M-26 -40 H26" stroke="#e8e0d0" stroke-width="6"/>`,saadet:`<path d="M-19 -94 Q-22 -126 0 -126 Q22 -126 19 -94 L24 -60 H-24Z" fill="${F}" ${st}/><path d="M-19 -112 H19" stroke="${ROSE}" stroke-width="3"/>`}[k]||'';
 return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-26 0 Q-32 -60 -14 -84 Q0 -94 14 -84 Q32 -60 26 0Z" fill="${F}" ${st}/><circle cx="0" cy="-100" r="15" fill="${F}" ${st}/>${head}</g>`}
const mill=(x,y,s=1,c=INK)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-30 0 L-20 -90 H20 L30 0Z" fill="${c}"/><g transform="translate(0,-80)">${[0,90,180,270].map(a=>`<path transform="rotate(${a})" d="M-4 0 L-10 -70 H10 L4 0Z" fill="${c}"/>`).join('')}</g></g>`;
const lamp=(x,y,on,s=1)=>`<g transform="translate(${x},${y}) scale(${s})">${on?`<circle r="34" fill="${GOLD}" opacity=".35"/>`:''}<path d="M-12 -18 H12 L16 14 H-16Z" fill="${on?'#fff2b0':'#5a5470'}" stroke="${INK}" stroke-width="2"/><path d="M-14 -18 L0 -30 L14 -18" fill="${INK}"/><rect x="-18" y="14" width="36" height="6" fill="${INK}"/></g>`;

// ---------- harita: takımyıldız ve şafak ----------
const STAR=[['meydan','Köy meydanı',150,560,'Vaka 1'],['kuyu','Eski kuyu',90,350,'Vaka 2'],['panayir','Göl panayırı',300,250,'Vaka 4'],['rasat','Rasathane',500,330,'Vaka 5'],['fener','Sisli fener',450,560,'Vaka 6']];
const allDone=()=>STAR.every(l=>S().done[l[0]]);
const qsDone=()=>{const d=S().done;return d.q1&&d.q2&&d.q3};
const mixC=(a,b,t)=>'#'+[0,2,4].map(i=>Math.round(parseInt(a.substr(1+i,2),16)*(1-t)+parseInt(b.substr(1+i,2),16)*t).toString(16).padStart(2,'0')).join('');
function mapUI(){const s=S(),n=STAR.filter(l=>s.done[l[0]]).length,t=n/5,tr=s.st.trail;let u='';
 u+=`<rect width="600" height="800" fill="${mixC('#1a2040','#ffd8a8',t)}" opacity="${(.55-t*.4).toFixed(2)}"/>`;
 for(let i=1;i<tr.length;i++){const a=STAR.find(x=>x[0]===tr[i-1]),b=STAR.find(x=>x[0]===tr[i]);u+=`<path d="M${a[2]} ${a[3]} L${b[2]} ${b[3]}" stroke="${GOLD}" stroke-width="3" opacity=".8"/>`}
 if(n===5&&tr.length)u+=`<path d="M${STAR.find(x=>x[0]===tr[tr.length-1]).slice(2,4).join(' ')} L${STAR.find(x=>x[0]===tr[0]).slice(2,4).join(' ')}" stroke="${GOLD}" stroke-width="3" stroke-dasharray="6 6"/>`;
 STAR.forEach(([k,nm,x,y,v])=>{const done=s.done[k];u+=`<g data-k="go:${k}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="46" fill="transparent"/><circle cx="${x}" cy="${y}" r="${done?26:20}" fill="${done?GOLD:'#fff8e0'}" opacity="${done?.35:.2}"/><path transform="translate(${x},${y}) scale(${done?1.3:1})" d="M0 -14 L4 -4 L14 -4 L6 2 L9 13 L0 7 L-9 13 L-6 2 L-14 -4 L-4 -4Z" fill="${done?GOLD:'#fff8e0'}" stroke="${INK}" stroke-width="1"/><rect x="${x-70}" y="${y+24}" width="140" height="40" rx="10" fill="${INK}" opacity=".85"/><text x="${x}" y="${y+41}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="14" fill="#fff4dc">${nm}${done?' ✓':''}</text><text x="${x}" y="${y+57}" text-anchor="middle" font-family="Inter" font-size="11" fill="#d8c8b0">${v}</text></g>`});
 if(qsDone())u+=`<g data-k="hideout" style="cursor:pointer" class="bob"><rect x="120" y="690" width="360" height="52" rx="10" fill="${ROSE}" stroke="${INK}" stroke-width="2"/><text x="300" y="723" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="19" fill="#fff">${HN[P().hide]}: Usta orada</text></g>`;
 return u}

// ---------- köy meydanı: ek zinciri ----------
function zTap(b){const s=S(),o=P().zn,st=s.st;if(s.done.meydan)return;const W=o.w[st.zq];if(st.zw.length>=W.p.length)return;st.zw.push(b);SFX.click();
 if(st.zw.length===W.p.length){if(st.zw.join('|')===W.p.join('|')){SFX.good();E.toast(`${up(W.r+W.p.join(''))}!`);st.zq++;st.zw=[];
   if(st.zq>=o.w.length){s.done.meydan=1;E.pts(100,300,300);E.gain(['m1'],'Tabelalar yeniden tamam! Tabelanın arkasında bir kâğıt parçası.');E.card('tabela',1);E.render();return}}
  else{SFX.bad();E.pts(-15,300,600);E.toast(`"${up(W.r+st.zw.join(''))}" olmadı.`);st.zw=[]}}E.renderUI()}
// ---------- eski kuyu: yankı ----------
const KN=[262,330,392,494],KC=['#e07a8a','#f4c050','#6ab0a0','#7a8ad8'];
let echoT=[];
function kPlay(){const s=S(),o=P().yk;if(s.done.kuyu||s.st.kplay)return;s.st.kplay=1;s.st.kin=[];E.renderUI();const sp=o.sp;echoT.forEach(clearTimeout);echoT=[];
 o.seq.forEach((c,i)=>{echoT.push(setTimeout(()=>{SFX.tone(KN[c],sp*.0008,'sine',.08);const st=S().st;st.klit=c;E.renderUI();echoT.push(setTimeout(()=>{S().st.klit=-1;E.renderUI()},sp*.7))},i*sp))});
 echoT.push(setTimeout(()=>{const st=S().st;st.kplay=0;st.kheard=1;E.renderUI();E.panel()},o.seq.length*sp+100))}
function kTap(c){const s=S(),o=P().yk,st=s.st;if(s.done.kuyu||st.kplay)return;if(!st.kheard)return E.toast('Önce kuyuya seslen.');c=+c;SFX.tone(KN[c],.25,'sine',.08);
 if(o.seq[st.kin.length]!==c){SFX.bad();E.pts(-15,300,500);st.kin=[];E.toast('Yankı başka türlüydü. Yeniden dinle.');return E.renderUI()}
 st.kin.push(c);if(st.kin.length===o.seq.length){s.done.kuyu=1;E.pts(100,300,300);E.gain(['yanki'],'Kuyu yankıyı tekrarladı ve dipteki taş yerinden oynadı!');E.card('yanki',1);E.render();return}E.renderUI()}
// ---------- göl panayırı: bardak oyunu ----------
let cupT=null;
function cStart(){const s=S(),o=P().bg,st=s.st;if(s.done.panayir||st.cmov)return;st.cpos=[0,1,2];st.cshow=1;st.cpick=null;E.renderUI();
 setTimeout(()=>{st.cshow=0;st.cmov=1;let i=0;E.renderUI();clearInterval(cupT);cupT=setInterval(()=>{if(S().scene!=='panayir'){clearInterval(cupT);st.cmov=0;return}
  if(i>=o.sw.length){clearInterval(cupT);st.cmov=0;st.cready=1;E.renderUI();E.panel();return}const [a,b]=o.sw[i++];const pa=st.cpos.indexOf(a),pb=st.cpos.indexOf(b);[st.cpos[pa],st.cpos[pb]]=[st.cpos[pb],st.cpos[pa]];SFX.tone(300+i*10,.05,'triangle',.03);E.renderUI()},o.ms)},1100)}
function cPick(j){const s=S(),o=P().bg,st=s.st;if(s.done.panayir||!st.cready)return;j=+j;st.cpick=j;const cup=st.cpos[j];
 if(cup===o.ball){s.done.panayir=1;E.pts(100,300,300);E.gain(['bardak'],'Bilye bu bardağın altında! Altında katlanmış bir not var.');E.card('bardak',1);E.render();return}
 SFX.bad();E.pts(-15,300,500);st.cready=0;st.cbad++;E.toast('Boş! Bilye başka bardakta. Yeniden oyna.');E.renderUI();E.panel()}
// ---------- rasathane: gök karesi (sudoku) ----------
const GL=['☉','☽','★','♁','♄','♃'];
function gTap(i){const s=S(),o=P().sd,st=s.st;if(s.done.rasat)return;i=+i;if(o.giv[i])return;st.gsel=i;SFX.click();E.renderUI()}
function gSet(v){const s=S(),o=P().sd,st=s.st;if(s.done.rasat||st.gsel==null)return;st.gv[st.gsel]=+v;SFX.tone(300+(+v)*40,.06,'sine',.04);
 if(st.gv.every((x,i)=>x===o.sol[i])){s.done.rasat=1;E.pts(100,300,300);E.gain(['m2'],'Gök karesi tamam! Teleskobun kutusundan bir kâğıt parçası.');E.card('gozlem',1);E.render();return}
 if(st.gv.every(x=>x>=0))E.toast('Kare doldu ama bir yerde tekrar var. Kırmızılara bak.');E.renderUI()}
// ---------- sisli fener: kod kilidi ----------
function lTap(d){const s=S(),o=P().kd,st=s.st;if(s.done.fener)return;if(d==='del'){st.lw.pop();return E.renderUI()}if(d==='ok'){if(st.lw.length<o.n)return;
  if(st.lw.join('')===o.code.join('')){s.done.fener=1;E.pts(100,300,300);E.gain(['m3'],'Kasa açıldı! İçinde Usta\'nın listesi ve bir kâğıt parçası.');E.card('kasa',1);E.render();return}
  SFX.bad();E.pts(-15,300,500);st.lbad++;E.toast('Kilit açılmadı. İpuçlarını tek tek dene.');st.lw=[];return E.renderUI()}
 if(st.lw.length>=o.n)return;st.lw.push(+d);SFX.tone(400+(+d)*30,.06,'square',.02);E.renderUI()}
// ---------- final: fenerleri yak ----------
function fTap(i){const s=S(),o=P().lo,st=s.st;if(s.done.final)return;i=+i;const N=o.N,r=Math.floor(i/N),c=i%N;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(([dr,dc])=>{const rr=r+dr,cc=c+dc;if(rr>=0&&rr<N&&cc>=0&&cc<N)st.lv[rr*N+cc]^=1});st.lm++;
 SFX.tone(360+st.lv.filter(Boolean).length*30,.08,'triangle',.04);if(st.lv.every(Boolean)){s.done.final=1;SFX.good();E.pts(100,300,400);E.render();setTimeout(()=>E.go('son'),1800);return}E.renderUI()}

const scenes={
 map:{dark:.1,sky:['#2a3060','#8a6a8a','#ffc890'],
  hid:()=>[{id:'tebesir',card:'tebesir',x:300,y:470,kind:'card',lens:'kirmizi',art:`<g transform="translate(300,470)"><path d="M-24 6 L24 -6" stroke="#ff5a4a" stroke-width="6" stroke-linecap="round"/><path d="M-16 14 Q0 4 16 14" stroke="#ff5a4a" stroke-width="2" fill="none"/></g>`},
   {id:'baykus',x:560,y:140,kind:'secret',art:`<g transform="translate(560,140)" fill="${INK}"><ellipse rx="14" ry="18"/><path d="M-12 -14 L-8 -24 L-4 -16 M12 -14 L8 -24 L4 -16"/><circle cx="-5" cy="-6" r="4" fill="${GOLD}"/><circle cx="5" cy="-6" r="4" fill="${GOLD}"/></g>`},{id:'yag1',x:40,y:770,kind:'oil',art:K.oil(40,770)}],
  sound:()=>({drone:[110,164.8],ev:[['owl',12,22],['cricket',4,8]]}),
  art:()=>sky+rng(0,40).map(i=>`<circle cx="${(i*137)%600}" cy="${(i*71)%420}" r="${1+i%3*.6}" fill="#fff" opacity="${.3+i%4*.12}"/>`).join('')+`<path d="M0 800 V680 Q150 640 300 670 T600 650 V800Z" fill="${INK}"/>`+mill(90,690,.7)+`<path d="M480 690 L486 620 H500 L506 690Z" fill="${INK}"/>`,
  ui:mapUI,
  panel:()=>{const s=S(),n=STAR.filter(l=>s.done[l[0]]).length;
   const t=qsDone()?`Üç çıkarım tamam. Usta <b>${HN[P().hide].toLocaleLowerCase('tr')}</b> içinde. Aşağıdaki yazıya dokun.`:
    allDone()?"Bütün yıldızlar yandı; şafak söküyor. <b>Pano</b>'yu aç: Usta kim, ne istiyordu, nerede saklanıyor?":
    'Bütün izler başladığın yere, Değirmen köyüne çıkıyor. Haritadaki her yıldız eski bir vakanın yeri: Usta oralara birer iz bırakmış. Bir yıldıza dokun; her yolculuk takımyıldıza bir çizgi ekler, gökyüzü şafağa döner.';
   return `<h2>Son gece</h2><p>${t}</p><p class="muted">${n}/5 yıldız yandı · Son gece fenerin yağını hızlı yakar.</p><div class="row">${K.talkRow(T)}</div><div class="row" style="margin-top:8px"><button class="btn amb" data-k="board">Panoyu aç</button><button class="btn" data-k="book">Defteri aç</button>${s.oil<70?`<button class="btn" data-k="refill"${s.ff<1?' disabled':''}>Yağ doldur (1 ateş böceği)</button>`:''}</div>`}},

 meydan:{dark:.12,sky:['#3a3a6a','#9a7a8a','#ffd0a0'],
  sound:()=>({drone:[110,164.8],ev:[['owl',8,14],['creak',6,12]]}),
  hid:()=>[{id:'kurt',x:550,y:720,kind:'secret',art:`<g transform="translate(550,720)" fill="${INK}"><path d="M-30 10 Q-28 -10 -6 -12 L4 -26 L8 -12 L16 -26 L18 -8 Q30 0 22 10Z"/><circle cx="12" cy="-8" r="2" fill="${GOLD}"/></g>`}],
  art:()=>sky+`<path d="M0 800 V600 H600 V800Z" fill="${INK}"/>`+mill(480,600,1)+`<rect x="40" y="150" width="520" height="${'0'}" />`,
  ui:()=>{const s=S(),o=P().zn,st=s.st,ok=s.done.meydan;let u=`<rect x="50" y="150" width="500" height="${60+o.w.length*56}" rx="8" fill="#8a6a4a" stroke="${INK}" stroke-width="3"/><text x="300" y="182" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="17" fill="${CREAM}">Köy tabelaları</text>`;
   o.w.forEach((W,i)=>{const y=226+i*56,done=ok||i<st.zq,cur=!ok&&i===st.zq;u+=`<text x="70" y="${y}" font-family="Cinzel,serif" font-weight="700" font-size="22" fill="${done?'#c8ffd8':CREAM}">${up(W.r)}${done?up(W.p.join('')):cur?`<tspan fill="${GOLD}">${up(st.zw.join(''))}</tspan>___`:'___'}</text><text x="70" y="${y+20}" font-family="Inter" font-size="13" fill="#f0e0c8">${W.m}</text>`});
   if(!ok){const B=o.w[st.zq].bank,bw=Math.min(110,520/B.length);B.forEach((b,i)=>u+=tile(300-B.length*bw/2+i*bw+4,640,bw-8,60,'-'+up(b),{k:'zt:'+b,fs:21}))}
   return u},
  panel:()=>{const s=S();return s.done.meydan?`<h2>Köy meydanı</h2><p>Tabelalar tamam. Silinen harfleri yeniden yazan tebeşirin eli tanıdık: Kâtip Ferit'in sahte tapularındaki el yazısıyla aynı. Ve okulun tebeşiri.</p><div class="row">${back}</div>`:
   `<h2>Köy meydanı</h2><p>Her şeyin başladığı meydan. Tabelalardaki kelimelerin ekleri yine silinmiş. Her kökün altındaki anlamı oku ve ekleri <b>doğru sırayla</b> diz.</p><div class="row"><button class="btn" data-k="zundo">Son eki sil</button>${E.hintBtn('meydan')}${back}</div>`}},

 kuyu:{dark:.18,sky:['#2a3a5a','#5a6a7a','#a8b0a8'],
  sound:()=>({drone:[73.4,110],ev:[['drip',2,5],['frog',6,12]]}),
  hid:()=>[{id:'kurbaga10',x:80,y:720,kind:'secret',lens:'mavi',art:`<g transform="translate(80,720)"><ellipse rx="18" ry="11" fill="#3aa0ff"/><circle cx="-8" cy="-10" r="5" fill="#3aa0ff"/><circle cx="8" cy="-10" r="5" fill="#3aa0ff"/></g>`}],
  art:()=>sky+`<ellipse cx="300" cy="420" rx="220" ry="70" fill="${INK}"/><path d="M80 420 V600 Q300 680 520 600 V420" fill="#5a5a6a" stroke="${INK}" stroke-width="3"/><ellipse cx="300" cy="420" rx="190" ry="55" fill="#0a0a1a"/>`,
  ui:()=>{const s=S(),o=P().yk,st=s.st;let u='';
   [[160,300],[260,250],[360,250],[460,300]].forEach(([x,y],c)=>{const lit=st.klit===c;u+=`<g data-k="kt:${c}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="${lit?46:40}" fill="${KC[c]}" opacity="${lit?1:.55}" stroke="${INK}" stroke-width="3"/>${lit?`<circle cx="${x}" cy="${y}" r="60" fill="none" stroke="${KC[c]}" stroke-width="4" opacity=".6"/>`:''}${E.cb?`<text x="${x}" y="${y+11}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="30" fill="${INK}" pointer-events="none">${['●','▲','■','◆'][c]}</text>`:''}</g>`});
   u+=`<text x="300" y="420" text-anchor="middle" font-family="Inter" font-weight="700" font-size="16" fill="#e8e0d0">${s.done.kuyu?'Taş yerinden oynadı':st.kplay?'Dinle…':`${st.kin.length}/${o.seq.length}`}</text>`;
   return u},
  panel:()=>{const s=S(),o=P().yk;return s.done.kuyu?`<h2>Eski kuyu</h2><p>Dipteki taşın altında bir not: <i>"Toplantı değirmende değil; ${HN[P().hide].toLocaleLowerCase('tr')}."</i> Mektuplardaki "değirmen" bir tuzakmış.</p><div class="row">${back}</div>`:
   `<h2>Eski kuyu</h2><p>Kuyudaki Ses vakasının kuyusu. Kuyuya seslenince yankı ${o.seq.length} notalık bir ezgi döndürüyor; dört taş aynı notaları çalar. Yankıyı taşlarla aynen tekrarla.</p><div class="row"><button class="btn pri" data-k="kplay"${s.st.kplay?' disabled':''}>Kuyuya seslen</button>${E.hintBtn('kuyu')}${back}</div>`}},

 panayir:{dark:.1,sky:['#4a3a6a','#b07a8a','#ffd8a8'],
  sound:()=>({drone:[146.8,220],ev:[['laterna',8,16],['clap',10,20]]}),
  art:()=>sky+`<path d="M0 260 Q150 200 300 230 T600 210 V800 H0Z" fill="#c8a088" opacity=".4"/><rect x="60" y="430" width="480" height="40" rx="8" fill="#8a4a3a"/><path d="M60 300 L300 200 L540 300Z" fill="${ROSE}" opacity=".7"/>`,
  ui:()=>{const s=S(),o=P().bg,st=s.st,ok=s.done.panayir;let u='';const X=[170,300,430];
   [0,1,2].forEach(cup=>{const j=st.cpos.indexOf(cup),x=X[j],lift=st.cshow&&cup===o.ball||ok&&cup===o.ball||(st.cpick===j&&!st.cready&&!st.cmov&&st.cbad);
    if(cup===o.ball&&(st.cshow||ok))u+=`<circle cx="${x}" cy="418" r="12" fill="${GOLD}" stroke="${INK}" stroke-width="2"/>`;
    u+=`<g data-k="cp:${j}" style="cursor:pointer;transition:transform ${o.ms*.9}ms" transform="translate(${x},${lift?340:400})"><path d="M-44 30 L-34 -50 H34 L44 30Z" fill="#c85a4a" stroke="${INK}" stroke-width="3"/><path d="M-38 -10 H38" stroke="#f0c0a0" stroke-width="5"/></g>`});
   u+=`<text x="300" y="530" text-anchor="middle" font-family="Inter" font-weight="700" font-size="16" fill="${INK}">${ok?'Bulundu!':st.cmov?'Gözünü ayırma…':st.cready?'Bilye hangi bardakta?':'Oyunu başlat'}</text>`;
   return u},
  panel:()=>{const s=S(),o=P().bg;return s.done.panayir?`<h2>Göl panayırı</h2><p>Bardağın altındaki not Kadri Ağa'ya yazılmış: <i>"Göl kıyısındaki tarlaların tapuları artık bende. — Usta"</i></p><div class="row">${back}</div>`:
   `<h2>Göl panayırı</h2><p>Gölge Tiyatrosu'nun panayırında bir bardak oyuncusu: "Bilyeyi bulursan sana bir sır veririm." Bilye ${o.sw.length} kez yer değiştirecek.</p><div class="row"><button class="btn pri" data-k="cstart"${s.st.cmov?' disabled':''}>${s.st.cbad?'Yeniden oyna':'Oyunu başlat'}</button>${E.hintBtn('panayir')}${back}</div>`}},

 rasat:{dark:.12,sky:['#3a4a7a','#8a9ac0','#e8e8f0'],
  sound:()=>({wind:[600,.03],drone:[98,146.8],ev:[['bell',10,18]]}),
  hid:()=>[{id:'kuyruklu10',x:540,y:160,kind:'secret',lens:'mavi',art:`<g transform="translate(540,160)"><circle r="6" fill="#3aa0ff"/><path d="M-4 4 L-40 30" stroke="#3aa0ff" stroke-width="3"/></g>`},{id:'yag2',x:560,y:770,kind:'oil',art:K.oil(560,770)}],
  art:()=>sky+`<path d="M0 800 V680 L200 600 L400 640 L600 590 V800Z" fill="#e8eef4"/>`,
  ui:()=>{const s=S(),o=P().sd,st=s.st,N=o.N,cs=Math.min(70,440/N),gx=300-N*cs/2,gy=190,ok=s.done.rasat;let u=`<rect x="${gx-8}" y="${gy-8}" width="${N*cs+16}" height="${N*cs+16}" rx="8" fill="${INK}"/>`;
   const dup=i=>{const v=st.gv[i];if(v<0)return false;const r=Math.floor(i/N),c=i%N,br=Math.floor(r/o.bh)*o.bh,bc=Math.floor(c/o.bw)*o.bw;for(let j=0;j<N*N;j++){if(j===i||st.gv[j]!==v)continue;const r2=Math.floor(j/N),c2=j%N;if(r2===r||c2===c||(Math.floor(r2/o.bh)*o.bh===br&&Math.floor(c2/o.bw)*o.bw===bc))return true}return false};
   for(let i=0;i<N*N;i++){const r=Math.floor(i/N),c=i%N,x=gx+c*cs,y=gy+r*cs,v=st.gv[i],sel=st.gsel===i,d=!ok&&dup(i);
    u+=`<g data-k="gc:${i}" style="cursor:pointer"><rect x="${x+1}" y="${y+1}" width="${cs-2}" height="${cs-2}" fill="${o.giv[i]?'#d8dcf0':sel?'#fff4c0':CREAM}"/>${v>=0?`<text x="${x+cs/2}" y="${y+cs*.68}" text-anchor="middle" font-size="${cs*.5}" fill="${d?'#d83a3a':o.giv[i]?INK:'#3a5aa8'}">${GL[v]}</text>`:''}</g>`}
   for(let r=0;r<=N;r+=o.bh)u+=`<path d="M${gx} ${gy+r*cs} H${gx+N*cs}" stroke="${INK}" stroke-width="3"/>`;for(let c=0;c<=N;c+=o.bw)u+=`<path d="M${gx+c*cs} ${gy} V${gy+N*cs}" stroke="${INK}" stroke-width="3"/>`;
   if(!ok){const y=gy+N*cs+30,w=Math.min(80,520/N);rng(0,N).forEach(v=>u+=tile(300-N*w/2+v*w+4,y,w-8,60,GL[v],{k:'gs:'+v,fs:30,ff:'serif'}));u+=tile(250,y+72,100,44,'Sil',{k:'gs:-1',fs:16,ff:'Inter'})}
   return u},
  panel:()=>{const s=S(),o=P().sd,N=o.N;return s.done.rasat?`<h2>Rasathane</h2><p>Teleskobun kutusunda Rıfat'ın gözlem defteri: "Usta" adının yerine çizilmiş küçük bir tebeşir ve <b>okul</b> kelimesi.</p><div class="row">${back}</div>`:
   `<h2>Rasathane</h2><p>Rasathanenin kilitli dolabı bir gök karesiyle açılıyor: her satırda, her sütunda ve her kalın çizgili bölmede ${N} gök cisminin her biri <b>bir kez</b> bulunmalı. Bir kareye, sonra bir cisme dokun.</p><div class="row">${E.hintBtn('rasat')}${back}</div>`}},

 fener:{dark:.15,sky:['#5a6a7a','#a8b8bc','#e8ece8'],
  sound:()=>({wind:[600,.03],drone:[98,146.8],ev:[['bell',12,24],['drip',5,9]]}),
  art:()=>sky+`<rect x="80" y="160" width="440" height="460" rx="12" fill="#5a5a68" stroke="${INK}" stroke-width="4"/><circle cx="460" cy="390" r="24" fill="#8a8a98" stroke="${INK}" stroke-width="3"/>`,
  ui:()=>{const s=S(),o=P().kd,st=s.st,ok=s.done.fener;let u='';
   o.cl.forEach(([g,t],i)=>{const y=200+i*48;u+=`<g>${g.map((d,j)=>`<rect x="${110+j*44}" y="${y}" width="38" height="38" rx="6" fill="${CREAM}" stroke="${INK}"/><text x="${129+j*44}" y="${y+27}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="22" fill="${INK}">${d}</text>`).join('')}<text x="${120+o.n*44}" y="${y+25}" font-family="Inter" font-weight="700" font-size="16" fill="${CREAM}">${t}</text></g>`});
   const y0=210+o.cl.length*48;u+=rng(0,o.n).map(j=>`<rect x="${300-o.n*30+j*60}" y="${y0}" width="52" height="60" rx="8" fill="${ok?'#c8ffd8':'#2a2a38'}" stroke="${GOLD}" stroke-width="2"/><text x="${326-o.n*30+j*60}" y="${y0+42}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="30" fill="${ok?INK:GOLD}">${ok?o.code[j]:st.lw[j]??''}</text>`).join('');
   if(!ok){const ky=y0+80;rng(0,10).forEach(d=>u+=tile(70+(d%5)*94,ky+Math.floor(d/5)*58,86,50,String(d),{k:'lk:'+d,fs:24}));u+=tile(70,ky+120,180,46,'Sil',{k:'lk:del',fs:16,ff:'Inter'})+tile(350,ky+120,180,46,'Aç',{k:'lk:ok',fs:16,ff:'Inter',bg:'#fff2c0'})}
   return u},
  panel:()=>{const s=S(),o=P().kd;return s.done.fener?`<h2>Sisli fener</h2><p>Kasada Usta'nın listesi: bütün köylerin tarlaları, her birinin yanında bir sahte tapu numarası. Listenin altında işaretli bir yer: <b>${HN[P().hide]}</b>.</p><div class="row">${back}</div>`:
   `<h2>Sisli fener</h2><p>Fener odasında ${o.n} haneli kilitli bir kasa. Kapağına kazınmış ipuçları: her satır bir deneme ve sonucu. <b>Yerinde</b>: rakam doğru ve doğru yerde. <b>Yanlış yerde</b>: rakam kodda var ama başka yerde. Rakamlar birbirinden farklı.</p><div class="row">${E.hintBtn('fener')}${back}</div>`}},

 saklanma:{dark:.25,sky:['#1a1a3a','#3a3050','#6a5060'],
  sound:()=>({drone:[73.4,110],ev:[['creak',4,8]]}),
  art:()=>sky+`<rect x="0" y="660" width="600" height="140" fill="#2a2430"/>`+person('nazim',540,660,.6,ROSE),
  ui:()=>{const s=S(),o=P().lo,st=s.st,N=o.N,cs=Math.min(100,460/N),gx=300-N*cs/2,gy=200;let u='';
   for(let i=0;i<N*N;i++){const x=gx+(i%N)*cs+cs/2,y=gy+Math.floor(i/N)*cs+cs/2;u+=`<g data-k="lt:${i}" style="cursor:pointer"><rect x="${x-cs/2+3}" y="${y-cs/2+3}" width="${cs-6}" height="${cs-6}" rx="10" fill="#3a3448" opacity=".6"/>${lamp(x,y,st.lv[i],cs/90)}</g>`}
   return u},
  panel:()=>{const s=S(),o=P().lo;return `<h2>${HN[P().hide]}</h2><p>Usta buradaydı… ama içerisi karanlık ve fenerler birbirine bağlı: birini yakınca kendisi ve <b>dört komşusu</b> değişir (yanan söner, sönen yanar). Bütün fenerleri yak: Usta kaçacak gölge bulamasın!</p><p class="muted">Hamle: ${s.st.lm}</p><div class="row"><button class="btn" data-k="lreset">Baştan</button>${E.hintBtn('final')}</div>`}},

 son:{noDark:1,sky:['#ffc890','#ffe4c8','#fff8ec'],
  sound:()=>({drone:[130.8,164.8,196,261.6],ev:[['bell',3,6]]}),
  art:()=>sky+`<circle cx="300" cy="420" r="120" fill="#fff0b0"/>${rng(0,12).map(i=>`<path transform="translate(300,420) rotate(${i*30})" d="M0 -140 V-190" stroke="#ffd890" stroke-width="6" stroke-linecap="round"/>`).join('')}<path d="M0 800 V600 Q150 560 300 590 T600 570 V800Z" fill="#c8a080"/>`+mill(90,600,.9,'#8a6a5a')+person('hayri',200,800,.95,GOLD)+person('riza',290,800,1,GOLD)+person('saadet',380,800,.95,GOLD)+person('nazim',530,800,.9,ROSE),
  ui:()=>'',
  panel:()=>`<h2>Şafak</h2><p>Fenerlerin ışığında Öğretmen Nazım'ın kaçacak gölgesi kalmadı. Bütün sahte tapular yakıldı; Mahir'in, Ferhat'ın, Lale'nin, Rüstem'in yaptıkları ortaya çıktı. Değirmen köyünde güneş doğarken tabelalardaki son harfler de yerine yazıldı.</p><p>Sen hâlâ Fenerci'sin. Ama artık köyün anlattığı bir hikâyesin.</p><div class="row"><button class="btn pri" data-k="end">Vakayı kapat</button></div>`}
};

// ---------- kanıtlar ----------
const CARDS_={
 tabela:{t:'Tebeşir el yazısı',x:"Silinen tabelaları yeniden yazan el, Kâtip Ferit'in sahte tapularındaki yazıyla aynı; tebeşir de okulun.",src:'Köy meydanı',sup:{q1:'nazim',q2:'tapu'}},
 yanki:{t:'Kuyudaki not',x:o=>`Kuyunun dibindeki taşın altında: "Toplantı değirmende değil; ${HN[o.hide].toLocaleLowerCase('tr')}."`,src:'Eski kuyu',sup:{q3:o=>o.hide}},
 bardak:{t:'Kadri Ağa\'ya not',x:'"Göl kıyısındaki tarlaların tapuları artık bende. — Usta"',src:'Göl panayırı',sup:{q2:'tapu'}},
 gozlem:{t:'Rıfat\'ın defteri',x:'"Usta" adının yerine çizilmiş bir tebeşir ve "okul" kelimesi.',src:'Rasathane',sup:{q1:'nazim'}},
 kasa:{t:'Usta\'nın listesi',x:o=>`Bütün köylerin tarlaları ve sahte tapu numaraları; altında işaretli yer: ${HN[o.hide]}.`,src:'Sisli fener',sup:{q2:'tapu',q3:o=>o.hide}},
 tebesir:{t:'Tebeşir izi',x:'Kırmızı ışıkta görünen tebeşir izi: her olay yerinde aynı okul tebeşiri.',src:'Harita (kırmızı cam)',sup:{q1:'nazim'}},
 mektup:{t:"Usta'nın mektubu",x:'"Tapuların hepsi bende olunca köy de bende olacak. — Usta"',src:'Defter',sup:{q1:'nazim',q2:'tapu'}},
 toplanti:{t:'"Değirmende toplantı"',x:'Hayri: "Rıza değirmende gizli toplantılar yapıyor dediler."',src:'Muhtar Hayri',sup:{q1:'riza'}},
 eldegis:{t:'El değiştiren tapular',x:'Hayri: "Son bir yılda köyün yarısının tapusu el değiştirdi; alıcılar hep başka isimler."',src:'Muhtar Hayri',sup:{q2:'tapu'}},
 rizasuc:{t:'"Rıza\'dan şüphelen"',x:'Nazım: "Mektuplar hep değirmeni gösteriyor; Rıza\'dan şüphelenirim."',src:'Öğretmen Nazım',sup:{q1:'riza'}},
 cete:{t:'"Sıradan bir çete"',x:'Nazım: "Belki de hepsi para içindir, sıradan bir çete."',src:'Öğretmen Nazım',sup:{q2:'para'}},
 herkes:{t:'"Tebeşiri herkes kullanır"',x:'Nazım tebeşir sorulunca kızardı: "Köyde tebeşiri herkes kullanır…" Ama köyde tebeşir yalnız okulda var.',src:'Öğretmen Nazım',sup:{q1:'nazim'}},
 kilit:{t:'Okul damgalı anahtar',x:'Rıza: "Beni değirmene biri kilitledi; kilidin anahtarında okul damgası vardı."',src:'Değirmenci Rıza',sup:{q1:'nazim'}},
 bulusma:{t:'Buluşma yalanı',x:'Rıza: "Değirmen benim, ben orada kimseyle buluşmadım."',src:'Değirmenci Rıza'},
 misafir:{t:'Handaki misafirler',x:'Saadet: "Handa kalan yabancıların hepsini aynı kişi ziyaret etti: öğretmen."',src:'Hancı Saadet',sup:{q1:'nazim'}},
 kavga:{t:'"Muhtar kavgalı"',x:'Saadet: "Muhtar herkesle kavgalı; intikam için yapmıştır."',src:'Hancı Saadet',sup:{q2:'intikam'}}};
const QUESTIONS=[
 {id:'q1',q:'Usta kim?',need:2,opts:()=>[['hayri','Muhtar Hayri'],['nazim','Öğretmen Nazım'],['riza','Değirmenci Rıza'],['saadet','Hancı Saadet']],answer:()=>'nazim',ok:'Öğretmen Nazım: tebeşir, okul damgalı anahtar ve handaki ziyaretler onu gösteriyor.',
  wrong:a=>({hayri:'Muhtar tapuların el değiştirdiğini ilk söyleyen kişi.',riza:'Rıza\'yı değirmene biri kilitledi; mektuplardaki "değirmen" bir tuzak.',saadet:'Saadet misafirleri gören tanık.'})[a]},
 {id:'q2',q:'Usta ne istiyordu?',need:2,opts:()=>[['tapu','Bölgenin bütün topraklarını ele geçirmek'],['para','Çalıntıları satıp zengin olmak'],['intikam','Köyden intikam almak'],['unvan','Muhtar olmak']],answer:()=>'tapu',ok:'Toprak: her işten gelen parayla tapuları topladı, silinen harflerle kayıtları değiştirdi.',
  wrong:a=>({para:'Para bir araçtı; liste neyi topladığını gösteriyor.',intikam:'İntikam hikâyesini kim anlattı?',unvan:'Muhtarlık değil, toprakların hepsi.'})[a]},
 {id:'q3',q:'Usta nerede saklanıyor?',need:2,opts:()=>HIDES.map(k=>[k,HN[k]]),answer:o=>o.hide,ok:'Yer belli. Haritadaki yazıya dokun.',wrong:()=>'Kuyudaki not ve listedeki işaret başka yeri gösteriyor.'}];
const T={TP:['Hayri','Nazım','Rıza','Saadet'],TPF:['Muhtar Hayri','Öğretmen Nazım','Değirmenci Rıza','Hancı Saadet'],TALK:[
 [{id:'deg',q:'Köyde neler konuşuluyor?',a:'Rıza değirmende gizli toplantılar yapıyormuş, öyle dediler. Ben görmedim.',card:'toplanti'},{id:'tapu',q:'Köyde bir şey değişti mi?',a:'Son bir yılda köyün yarısının tapusu el değiştirdi. Alıcılar hep başka isimler, hiçbirini tanımıyorum.',card:'eldegis'}],
 [{id:'riza',q:'Sence Usta kim?',a:'Mektuplar hep değirmeni gösteriyor. Ben Rıza\'dan şüphelenirim.',card:'rizasuc'},{id:'para',q:'Bu işler neden yapıldı?',a:'Belki de hepsi para içindir. Sıradan bir çete.',card:'cete'},{id:'tebesir',need:'tebesir',q:'Olay yerlerindeki tebeşir kimin?',a:'Tebeşir mi? Köyde tebeşiri… herkes kullanır.',card:'herkes'}],
 [{id:'kayip',q:'İlk vakada nereye kayboldun?',a:'Kaybolmadım ki! Biri beni değirmene kilitledi. Kilidin anahtarında okulun damgası vardı.',card:'kilit'},{id:'mektup',q:'Değirmende kiminle buluşuyordun?',a:'Değirmen benim! Ben orada kimseyle buluşmadım.',card:'bulusma'}],
 [{id:'misafir',q:'Handa kimler kaldı?',a:'Yabancılar… Kaptan, tüccar, bir botanikçi. Hepsini aynı kişi ziyaret etti: öğretmen.',card:'misafir'},{id:'intikam',q:'Kimden şüpheleniyorsun?',a:'Muhtar herkesle kavgalı. İntikam için yapmıştır.',card:'kavga'}]]};

// ---------- üreticiler ----------
const ZN=[['göz',['lük','çü','lük'],'gözlük satma işi'],['yol',['cu','luk'],'yolda olma hâli'],['iş',['çi','lik'],'işçinin emeği'],['balık',['çı','lık'],'balık tutma mesleği'],['kitap',['çı','lık'],'kitap satma işi'],['el',['çi','lik'],'elçinin görev yeri'],['kömür',['cü','lük'],'kömür satma işi'],
 ['bil',['gi','siz','lik'],'bilgisi olmama hâli'],['ses',['siz','lik'],'hiç ses olmaması'],['yaz',['ı','cı'],'yazı yazan alet'],['sev',['gi','li'],'çok sevilen kişi'],['tuz',['lu','luk'],'tuzlu olma hâli'],['su',['suz','luk'],'su olmaması']];
const ALTZ={lük:'luk',luk:'lük',çü:'çu',cu:'cü',cü:'cu',çi:'çı',çı:'çi',lik:'lık',lık:'lik',gi:'gı',siz:'sız',ı:'i',cı:'ci',li:'lı',lu:'lü',suz:'süz'};

EK.add({
 id:'vaka10',title:'Vaka 10 · Son Fener',start:'map',scenes,
 thumb:`<rect width="80" height="80" fill="#3a3a6a"/><rect y="40" width="80" height="40" fill="#ffb070" opacity=".7"/><circle cx="40" cy="58" r="14" fill="#fff0b0"/><path d="M0 80 V66 Q40 58 80 66 V80Z" fill="${INK}"/>${mill(18,74,.22)}<path d="M20 20 L40 12 L60 24 L52 40" stroke="${GOLD}" stroke-width="1.5" fill="none"/>${[[20,20],[40,12],[60,24],[52,40]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.5" fill="${GOLD}"/>`).join('')}`,
 blurb:'Bütün vakaları tek bir kişi yönetiyordu: Usta. İzler ilk vakanın köyüne, şafaktan önceki son geceye çıkıyor.',
 region:'Değirmen köyüne dönüş',color:'#ffb070',dark:.12,
 badges:[{id:'safak',n:'Şafak Fenercisi',d:'Son vakayı Usta seviyesinde çöz.',g:'sun2',t:s=>s.diff==='usta'},{id:'kilit',n:'Kilit Ustası',d:'Fenerdeki kasayı ilk denemede aç.',g:'star',t:s=>!s.st.lbad}],
 opening:[{art:`<rect width="300" height="170" fill="#3a3a6a"/><rect x="60" y="24" width="180" height="122" fill="#fffaf0" stroke="#8a6a40" stroke-width="2"/><text x="150" y="70" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="12" fill="${INK}">Mahir: ödendi · Ferhat: ödendi</text><text x="150" y="92" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="12" fill="${INK}">Lale: ödendi · Rüstem: ödendi</text><text x="200" y="126" font-family="Georgia" font-size="13" fill="${INK}">— Usta</text>`,t:'Ebru Defteri\'nin arka sayfası bütün vakaları birbirine bağladı: hepsi tek bir kişiye çalışıyordu. <b>Usta</b>.'},
  {art:`<rect width="300" height="170" fill="#2a3060"/>${rng(0,20).map(i=>`<circle cx="${(i*67)%300}" cy="${(i*41)%100}" r="1.2" fill="#fff"/>`).join('')}<path d="M0 170 V130 Q150 110 300 128 V170Z" fill="${INK}"/>${mill(220,140,.45)}`,t:'Bütün izler başladığın yere çıkıyor: <b>Değirmen köyü</b>. Fenerini aldığın gece gibi, gökyüzü yine kapkara.'},
  {art:`<rect width="300" height="170" fill="#3a3a6a"/>${person('riza',150,168,.85,GOLD)}`,t:'Değirmenci <b>Rıza</b> seni köyün girişinde karşılıyor: "Şafak sökmeden onu bulmalıyız, Fenerci. Sabah olunca bütün tapular onun adına geçecek."'}],
 fragments:['m1','m2','m3','yanki','bardak'],
 puzzles:['meydan','kuyu','panayir','rasat','fener','q1','q2','q3','final'],
 runes:[],letterFr:['m1','m2','m3'],letterTitle:"Usta'nın mektubu",
 cards:CARDS_,questions:QUESTIONS,
 startLenses:['mavi','kirmizi'],
 onLetter:()=>E.card('mektup'),
 onEnter:n=>{if(n==='map')return;K.entry('dawnin',1400);const st=S().st;if(STAR.some(x=>x[0]===n)&&st.trail[st.trail.length-1]!==n&&!st.trail.includes(n))st.trail.push(n)},
 fixState:s=>{s.st.asked=s.st.asked||{};s.st.kplay=0;s.st.cmov=0;s.st.cshow=0;s.st.klit=-1},
 lenses:{mavi:{name:'Mavi cam',desc:'Mavi ışık suyun ve gecenin altını gösterir.'},kirmizi:{name:'Kırmızı cam',desc:'Kırmızı ışık tebeşir izlerini gösterir.'}},
 inkLens:'mavi',oilRate:.17,oilPanelAt:70,
 soundKey:s=>s.done.final?'d':'',
 secrets:{baykus:{name:'Baykuş',msg:'Değirmenin üstünde ilk gecedeki baykuş.'},kurt:{name:'Kurt',msg:'İlk vakadaki "kurt": aslında köyün yaşlı köpeği. +1 ateş böceği.',reward:s=>s.ff+=1},kurbaga10:{name:'Kuyu kurbağası',msg:'Mavi ışıkta kuyunun kenarında bir kurbağa.'},kuyruklu10:{name:'Kuyruklu yıldız',msg:'Mavi ışıkta şafaktan önce son bir kuyruklu yıldız.'}},
 ranks:[[1500,'Efsane Fenerci'],[1000,'Usta Fenerci'],[-1e9,'Çırak Fenerci']],
 endText:'Şafak söktü. Usta yakalandı, sahte tapular yakıldı ve Değirmen köyünün tabelalarındaki son harfler de yerine yazıldı. Bütün vakalar çözüldü.',
 teaser:'Rıza\'nın değirmeninin çarkında yeni bir harf kazınmış: başka bir dilde. Fenerci\'nin yolculuğu belki başka ülkelerde sürer…',
 generate(R,lv='normal'){const o={};o.hide=R.pick(HIDES);const li={kolay:0,normal:1,usta:2}[lv];
  // ek zinciri
  {const n=[3,4,4][li],nd=[0,1,2][li];o.zn={w:R.shuffle(ZN).slice(0,n).map(([r,p,m])=>{const dec=[];p.forEach(x=>{const a=ALTZ[x];if(a&&!p.includes(a)&&!dec.includes(a))dec.push(a)});return {r,p,m,bank:R.shuffle([...p,...R.shuffle(dec).slice(0,nd)])}})}}
  // yankı
  {const L=[4,6,8][li];o.yk={seq:rng(0,L).map(()=>R.int(4)),sp:[700,560,440][li]}}
  // bardak
  {const ns=[5,8,12][li];const sw=rng(0,ns).map(()=>{const a=R.int(3);return [a,(a+1+R.int(2))%3]});o.bg={sw,ball:R.int(3),ms:[650,480,340][li]}}
  // gök karesi
  {const N=li===2?6:4,bh=2,bw=N/2,base=rng(0,N*N).map(i=>{const r=Math.floor(i/N),c=i%N;return (bw*(r%bh)+Math.floor(r/bh)+c)%N});
   const perm=R.shuffle(rng(0,N));let sol=base.map(v=>perm[v]);const bandsR=R.shuffle(rng(0,N/bh)),rows=bandsR.flatMap(b=>R.shuffle(rng(0,bh)).map(x=>b*bh+x));sol=rows.flatMap(r=>sol.slice(r*N,r*N+N));
   const count=(g,lim)=>{let c=0;const rec=()=>{const i=g.indexOf(-1);if(i<0){c++;return}const r=Math.floor(i/N),cc=i%N,br=Math.floor(r/bh)*bh,bc=Math.floor(cc/bw)*bw;for(let v=0;v<N&&c<lim;v++){let ok=true;for(let j=0;j<N&&ok;j++){if(g[r*N+j]===v||g[j*N+cc]===v)ok=false}for(let a=0;a<bh&&ok;a++)for(let b=0;b<bw;b++)if(g[(br+a)*N+bc+b]===v)ok=false;if(ok){g[i]=v;rec();g[i]=-1}}};rec();return c};
   const g=[...sol],target=[[8,6,0][li],[6,5,0][li],[0,0,16][li]],keep=N===4?[10,7,0][li]:16;for(const i of R.shuffle(rng(0,N*N))){if(g.filter(v=>v>=0).length<=keep)break;const v=g[i];g[i]=-1;if(count([...g],2)!==1)g[i]=v}
   o.sd={N,bh,bw,sol,giv:g.map(v=>v>=0),g0:g}}
  // kod kilidi
  for(let t=0;t<2000&&!o.kd;t++){const n=3,code=rng(0,n).map(()=>R.int(10));if(new Set(code).size<n)continue;const all=[];for(let a=0;a<10;a++)for(let b=0;b<10;b++)for(let c=0;c<10;c++)if(a!==b&&b!==c&&a!==c)all.push([a,b,c]);
   const fb=(g,s)=>{let p=0,w=0;g.forEach((d,i)=>{if(s[i]===d)p++;else if(s.includes(d))w++});return [p,w]};
   const txt=([p,w])=>p+w===0?'Hiçbiri yok':[p?`${p} yerinde`:'',w?`${w} yanlış yerde`:''].filter(Boolean).join(', ');
   let left=all,cl=[];const mx=[6,5,5][li];for(let k=0;k<40&&left.length>1&&cl.length<mx;k++){const g=R.pick(all);const f=fb(g,code);if(f[0]===3)continue;if(li<2&&f[0]+f[1]===0&&cl.some(c=>c[1]==='Hiçbiri yok'))continue;const nl=left.filter(s=>{const q=fb(g,s);return q[0]===f[0]&&q[1]===f[1]});if(nl.length<left.length){cl.push([g,txt(f)]);left=nl}}
   if(left.length===1&&cl.length>=3)o.kd={n,code,cl}}
  // fenerleri yak
  {const N=[3,4,5][li],k=[3,5,8][li],lv=Array(N*N).fill(1),pr=R.shuffle(rng(0,N*N)).slice(0,k);pr.forEach(i=>{const r=Math.floor(i/N),c=i%N;[[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(([dr,dc])=>{const rr=r+dr,cc=c+dc;if(rr>=0&&rr<N&&cc>=0&&cc<N)lv[rr*N+cc]^=1})});
   if(lv.every(Boolean))lv[0]=0;o.lo={N,lv,pr}}
  do{o.ltrOrd=R.shuffle([0,1,2])}while(o.ltrOrd.join()==='0,1,2');do{o.ltrFlip=[0,1,2].map(()=>R.int(2))}while(!o.ltrFlip.some(Boolean));
  return o},
 freshState:o=>({trail:[],zq:0,zw:[],kin:[],kplay:0,kheard:0,klit:-1,cpos:[0,1,2],cshow:0,cmov:0,cready:0,cpick:null,cbad:0,gv:[...o.sd.g0],gsel:null,lw:[],lbad:0,lv:[...o.lo.lv],lm:0,asked:{}}),
 letter:()=>['"Kuyunun, panayırın, rasathanenin parasıyla tapuları topladım."','"Silinen harfler kayıtları değiştirdi."','"Tapuların hepsi bende olunca köy de bende olacak."'],
 ink:o=>`Toplantı ${HN[o.hide].toLocaleLowerCase('tr')}. — Usta`,
 evidence:(o,s)=>`<h3>Yolculuk</h3><p>${s.st.trail.length?s.st.trail.map(k=>STAR.find(x=>x[0]===k)[1]).join(' → '):'<span class="muted">Henüz yola çıkmadın.</span>'}</p>`,
 hints:{meydan:o=>{const W=o.zn.w[Math.min(S().st.zq,o.zn.w.length-1)];return `${up(W.r)} + ${W.p.map(p=>'-'+up(p)).join(' + ')}.`},
  kuyu:o=>`Yankının taşları sırayla: ${o.yk.seq.map(c=>['kırmızı','sarı','yeşil','mavi'][c]).join(', ')}.`,
  panayir:o=>{let pos=[0,1,2];for(const [a,b] of o.bg.sw){const pa=pos.indexOf(a),pb=pos.indexOf(b);[pos[pa],pos[pb]]=[pos[pb],pos[pa]]}return `Oyun bitince bilye ${['soldaki','ortadaki','sağdaki'][pos.indexOf(o.bg.ball)]} bardakta.`},
  rasat:o=>{const st=S().st,i=o.sd.sol.findIndex((v,j)=>!o.sd.giv[j]&&st.gv[j]!==v);return i<0?'Hepsi doğru.':`${Math.floor(i/o.sd.N)+1}. satır, ${i%o.sd.N+1}. sütun: ${GL[o.sd.sol[i]]}.`},
  fener:o=>`İlk rakam ${o.kd.code[0]}.`,
  final:o=>{const N=o.lo.N,i=o.lo.pr[0];return `İlk olarak ${Math.floor(i/N)+1}. satır, ${i%N+1}. sütundaki fenere dokun. (Sorun çıkarsa "Baştan" de.)`},
  pano:'Kim için tebeşir, okul damgalı anahtar, Rıfat\'ın defteri ve handaki ziyaretler. Ne için tapu notu, el değiştiren tapular ve Usta\'nın listesi. Yer için kuyudaki not ve listedeki işaret. "Değirmende toplantı", "sıradan bir çete" ve "muhtar kavgalı" yanıltmak için.'},
 actions:{zt:zTap,zundo:()=>{S().st.zw.pop();E.renderUI()},kplay:kPlay,kt:kTap,cstart:cStart,cp:cPick,gc:gTap,gs:gSet,lk:lTap,lt:fTap,lreset:()=>{const s=S();if(s.done.final)return;s.st.lv=[...P().lo.lv];s.st.lm=0;E.renderUI()},
  hideout:()=>{if(!qsDone())return;E.go('saklanma');setTimeout(()=>E.toast(`${HN[P().hide]}… Karanlıkta bir gölge kımıldıyor!`),700)},
  talk:b=>K.talk(+b,T),ask:b=>K.ask(b,T)}
});
})();
