// Büyük oyunlar ve Kalfa 26'nın bulmacaları.
// Büyük oyun, vakanın bir yeridir: önceki bulmacaların cevabı (o.iz, o.kiremit) oyunun içinde işe yarar, ganimeti sonraki yeri açar.
// Koşu sabit adımla (1/60 sn) ilerler ve hamleleri kaydeder (g.log): aynı kod + aynı hamleler = aynı koşu.
(()=>{
const E=EK,K=E.kit,rng=K.rng,SFX=E.SFX,{M,T,COL,H}=E.kx,{Z,tick,plate,SHP}=H;
const good=()=>SFX.tone(780,.22,'sine',.07);
const lines=(L,y,C,s=19)=>L.map((t,i)=>T(300,y+i*26,t,{s,c:C.LT||C.INK})).join('');
const tile=(x,y,w,h,k,bg,C,sw=3,st)=>`<g ${k===''?'':Z(k)}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${bg}" stroke="${st||C.INK}" stroke-width="${sw}"/></g>`;
// Çatı işaretleri (±24)
const SYM=[['kedi','<path d="M-18 20 V-6 L-20 -22 L-8 -14 H8 L20 -22 L18 -6 V20 Q0 28 -18 20Z" fill="#3a3050"/><circle cx="-7" cy="0" r="4" fill="#ffe066"/><circle cx="7" cy="0" r="4" fill="#ffe066"/><path d="M-3 9 H3 L0 12Z" fill="#f08aa0"/>'],
 ['bayrak','<path d="M-14 24 V-22" stroke="#6a4a30" stroke-width="5"/><path d="M-12 -21 Q2 -28 20 -18 V4 Q2 -6 -12 3Z" fill="#e0403a"/>'],
 ['saksı','<path d="M-14 4 H14 L10 24 H-10Z" fill="#c8683a"/><path d="M0 4 Q-20 -4 -14 -18 Q0 -14 0 4 Q2 -18 16 -20 Q20 -4 0 4Z" fill="#3a9a4a"/>'],
 ['fener','<path d="M-12 -10 H12 L9 20 H-9Z" fill="#ffd84a" stroke="#5a4020" stroke-width="4"/><path d="M-14 -10 L0 -20 L14 -10Z M-12 20 H12" fill="#5a4020" stroke="#5a4020" stroke-width="4"/>'],
 ['çorap','<path d="M-10 -22 H8 V4 L20 12 Q22 24 8 22 L-8 12 Q-12 8 -10 -22Z" fill="#4a8ad8"/><path d="M-10 -22 H8 V-13 H-10Z" fill="#fff"/><path d="M-10 -5 H8" stroke="#fff" stroke-width="4"/>'],
 ['kova','<path d="M-16 -8 H16 L11 22 H-11Z" fill="#8a98a8"/><path d="M-16 -8 Q0 -32 16 -8" stroke="#5a6674" stroke-width="4" fill="none"/>']];
const sym=(i,x,y,s=1)=>`<g pointer-events="none" transform="translate(${x},${y}) scale(${s})">${SYM[i][1]}</g>`;
const Up=s=>s[0].toLocaleUpperCase('tr')+s.slice(1);

// ---------- gölgenin sevdiği yollar: ikili seçimlerden sıra çıkar ----------
M.tercih={gen(R,li){const n=[4,5,6][li],s=R.shuffle(rng(0,6)).slice(0,n);const q=R.shuffle(rng(0,n-1).map(i=>R.int(2)?[s[i],s[i+1],0]:[s[i+1],s[i],1]));return {n,s,q,b:R.shuffle([...s])}},
 init:()=>({g:[]}),
 ui(o,st,ok,C){let u='';o.q.forEach(([a,b,w],i)=>{const x=36+i%2*270+(i===o.q.length-1&&i%2===0?135:0),y=156+Math.floor(i/2)*92;u+=`<rect x="${x}" y="${y}" width="258" height="84" rx="14" fill="${C.CREAM}" stroke="${C.INK}" stroke-width="3"/><rect x="${x+(w?176:6)}" y="${y+6}" width="76" height="72" rx="10" fill="#ffe08a"/>`+sym(a,x+44,y+42,1.15)+sym(b,x+214,y+42,1.15)+`<path d="M${x+129} ${y+42} ${w?'h30':'h-30'}" stroke="${C.ACC}" stroke-width="7"/><path d="M${x+(w?176:82)} ${y+42} l${w?-18:18} -13 v26Z" fill="${C.ACC}"/>`});
  const y=156+Math.ceil(o.q.length/2)*92+30,cs=Math.min(96,540/o.n),x0=300-o.n*cs/2;u+=T(300,y,ok?'Gölgenin sevdiği sıra':'En çok sevdiğinden en aza diz',{s:20,c:C.LT||C.INK});
  const g=ok?o.s:st.g;rng(0,o.n).forEach(i=>{const v=g[i];u+=tile(x0+i*cs+3,y+14,cs-6,84,v==null?'':'g'+i,ok?'#b8f0c0':'#fff',C)+(v==null?T(x0+i*cs+cs/2,y+66,i+1,{s:28,c:'#b8b0c8'}):sym(v,x0+i*cs+cs/2,y+56,1.2))});
  if(!ok)o.b.forEach((v,i)=>{const e=st.g.includes(v);u+=`<g opacity="${e?.3:1}">`+tile(x0+i*cs+3,y+120,cs-6,88,'p'+v,C.CREAM,C)+sym(v,x0+i*cs+cs/2,y+164,1.25)+'</g>'});return u},
 tap(a,o,st){const v=+a.slice(1);if(a[0]==='g'){st.g.splice(v,1);return tick(300)}if(st.g.includes(v))return;st.g.push(v);tick(420+st.g.length*50);if(st.g.length<o.n)return;if(st.g.join()===o.s.join())return 'win';st.g=[];E.toast('Bir geceye uymuyor. Okların gösterdiği işaret önde olmalı.');return 'bad'},
 hint(o,st){let i=st.g.findIndex((v,i)=>v!==o.s[i]);if(i<0)i=st.g.length;i=Math.min(i,o.n-1);return i?`${Up(SYM[o.s[i-1]][0])} işaretinden hemen sonra ${SYM[o.s[i]][0]} gelir.`:`En sevdiği işaret: ${SYM[o.s[0]][0]}. Ona karşı hiçbiri kazanamamış.`}};

// ---------- çürük kiremit: hangi tür çatıyı çökertiyor ----------
const kiN=(n,k,t)=>{const r=[];for(let m=0;m<1<<n;m++){const s=rng(0,n).filter(i=>m>>i&1);if(s.length===k&&t.every(([a,c])=>a.some(i=>s.includes(i))===!!c))r.push(s)}return r};
M.kiremit={gen(R,li){const n=[4,5,6][li],k=[1,2,2][li],mx=[3,5,6][li];for(;;){const bad=R.shuffle(rng(0,n)).slice(0,k).sort((a,b)=>a-b),t=[];const seen=new Set();for(let q=0;q<40&&kiN(n,k,t).length>1&&t.length<mx+3;q++){const a=R.shuffle(rng(0,n)).slice(0,2+R.int(2)).sort((x,y)=>x-y),key=a.join();if(seen.has(key))continue;seen.add(key);t.push([a,a.some(i=>bad.includes(i))?1:0])}
   if(kiN(n,k,t).length!==1)continue;for(let i=t.length-1;i>=0;i--){const u=t.filter((_,j)=>j!==i);if(kiN(n,k,u).length===1)t.splice(i,1)}const c=t.filter(x=>x[1]).length;if(t.length>mx||t.length<[2,3,4][li]||!c||c===t.length)continue;const co=R.shuffle(rng(0,6)).slice(0,n);return {n,k,bad,t:R.shuffle(t),co}}},
 kir:(o,i,x,y,s=1)=>`<g pointer-events="none" transform="translate(${x},${y}) scale(${s})"><path d="M-26 -22 H26 V10 Q26 28 0 28 Q-26 28 -26 10Z" fill="${COL[o.co[i]][1]}" stroke="#0006" stroke-width="3"/>${T(0,13,SHP[i],{s:32,c:'#fff'})}</g>`,
 init:()=>({m:[]}),
 ui(o,st,ok,C){let u='';o.t.forEach(([a,c],i)=>{const x=36+i%2*270+(i===o.t.length-1&&i%2===0?135:0),y=156+Math.floor(i/2)*118;u+=`<rect x="${x}" y="${y}" width="258" height="108" rx="14" fill="${C.CREAM}" stroke="${c?'#d83a2a':'#2e9a5a'}" stroke-width="5"/>`+a.map((v,j)=>M.kiremit.kir(o,v,x+129+(j-(a.length-1)/2)*70,y+38,.95)).join('')+`<rect x="${x+54}" y="${y+74}" width="150" height="27" rx="8" fill="${c?'#d83a2a':'#2e9a5a'}"/>`+T(x+129,y+94,c?'ÇÖKTÜ':'SAĞLAM',{s:17,c:'#fff'})});
  const y=156+Math.ceil(o.t.length/2)*118+24,cs=Math.min(104,540/o.n),x0=300-o.n*cs/2,m=ok?o.bad:st.m;u+=T(300,y,ok?'Çürük kiremitler':`${o.k===1?'Bir tür':'İki tür'} çürük. Hangisi?`,{s:20,c:C.LT||C.INK});rng(0,o.n).forEach(i=>{const on=m.includes(i);u+=tile(x0+i*cs+3,y+14,cs-6,96,i,on?'#ffc0b0':'#fff',C,on?6:3,on?'#d83a2a':C.INK)+M.kiremit.kir(o,i,x0+i*cs+cs/2,y+60,1.1)+(on?`<path pointer-events="none" d="M${x0+i*cs+16} ${y+28} L${x0+i*cs+cs-16} ${y+96} M${x0+i*cs+cs-16} ${y+28} L${x0+i*cs+16} ${y+96}" stroke="#d83a2a" stroke-width="7"/>`:'')});
  if(!ok)u+=H.btn(200,y+124,200,54,'Tamam','ok',C,{bg:st.m.length===o.k?'#ffe08a':'#fff',op:st.m.length===o.k?1:.5});return u},
 tap(a,o,st){if(a==='ok'){if(st.m.length!==o.k)return E.toast(`Tam ${o.k} tür seç.`);if([...st.m].sort((x,y)=>x-y).join()===o.bad.join())return 'win';E.toast('Sağlam çatıda çürük kiremit olamaz. Çöken her çatıda en az bir tane var.');return 'bad'}a=+a;if(st.m.includes(a))st.m=st.m.filter(x=>x!==a);else{if(st.m.length>=o.k)st.m.shift();st.m.push(a)}tick(430)},
 hint(o,st){const w=st.m.find(i=>!o.bad.includes(i));if(w!=null)return `${Up(COL[o.co[w]][0])} kiremit sağlam.`;const i=o.bad.find(i=>!st.m.includes(i));return i==null?'İşaretlerin doğru.':`Sağlam çatılardakileri ele. ${Up(COL[o.co[i]][0])} kiremit çürük.`}};

// ---------- büyük oyun: çatı koşusu ----------
const V=10,HOR=300,GR=400,F=6;
const pr=(X,z,h=0)=>{const s=F/(z+F);return [300+X*150*s,HOR+GR*s-h*s,s]};
const f1=v=>v.toFixed(1);
const q4=(x0,x1,z0,z1)=>{const a=pr(x0,z0),b=pr(x1,z0),c=pr(x1,z1),d=pr(x0,z1);return `M${f1(a[0])} ${f1(a[1])} L${f1(b[0])} ${f1(b[1])} L${f1(c[0])} ${f1(c[1])} L${f1(d[0])} ${f1(d[1])}Z`};
const MSG={b:'Bacaya çarptın! Yana kaç.',k:'Takıldın! Önünde zıpla.',i:'İpe takıldın! Eğilmen gerekirdi.',g:'Boşluğa düştün! Tam kenarda zıpla.',p:'Çürük kiremit çöktü!',f:'İzini kaybettin! Gölge öbür yola saptı.',w:'Duvara çarptın! Çatalda sağı ya da solu seç.'};
const LEN={b:.8,k:.7,i:.5,g:2.4,p:9,f:1};
M.kosu={
 gen(R,li,p,o){const sg=[4,5,6][li],r=[],pr=o.iz.s,ki=o.kiremit,fo=[];let z=16,s=1;
  const add=(t,a,sf,dz)=>{r.push({z:+z.toFixed(1),t,a,s:sf});s=sf;z+=dz};
  // Çatal soruları: önce uzak, sonra yakın çiftler; hiçbiri doğrudan görülen çiftle sınırlı değil
  const ps=R.shuffle(rng(0,pr.length).flatMap(i=>rng(i+1,pr.length).map(j=>[i,j])));
  for(let g=0;g<sg;g++){const L=g?R.shuffle(['b','b','b2','k','i','g']).slice(0,[3,4,4][li]):['b','k','i','g'];
   L.forEach(t=>{if(t==='b'){const n=R.pick([0,1,2].filter(l=>l!==s)),a=[1,1,1];a[n]=0;add('b',a,n,14)}else if(t==='b2'){const n=R.int(3),a=[1,1,1];a[n]=2;add('b',a,n,14)}else add(t,[],s,13.5)});
   z+=6;{const n=ki.n,ok=rng(0,n).filter(i=>!ki.bad.includes(i)),sf=R.int(3),a=rng(0,3).map(l=>l===sf?R.pick(ok):R.pick(ki.bad));if(R.int(3)===0){const l=R.pick([0,1,2].filter(l=>l!==sf));a[l]=R.pick(ok)}add('p',a,sf,LEN.p+17)}
   const [i,j]=ps[g%ps.length],lf=R.int(2);fo.push(r.length);add('f',lf?[pr[i],pr[j]]:[pr[j],pr[i]],lf?0:2,19)}
  const ty=[];r.forEach((w,i)=>{if(w.t==='f'||w.t==='p'||!i)return;const y=r[i-1].z+LEN[r[i-1].t];rng(0,3).forEach(k=>{const t=y+4+k*1.7;if(t<w.z-2)ty.push([+t.toFixed(1),w.s])})});
  return {r,fo,ty,end:z-8,v:[.84,1,1.13][li],not:li===0?1:0,pr,ki}},
 init:()=>({cp:0,n:0,k:0,ty:0}),
 ui(o,st,ok,C){if(ok)return runner(300,470,1.5,0,{})+`<g transform="translate(300,610) rotate(-6)"><path d="M-130 -50 L-90 -62 L-40 -48 L10 -60 L70 -46 L128 -58 L134 40 L80 56 L20 44 L-50 58 L-126 46Z" fill="#fff4d8" stroke="${C.INK}" stroke-width="4"/><path d="M-60 20 L-20 -20 L20 20 L60 -16" stroke="${C.ACC}" stroke-width="6" stroke-dasharray="4 9" fill="none"/></g>`+T(300,712,'Gölge kaçtı ama planı düşürdü!',{s:22,c:C.LT});
  if(B.on)return `<g id="gatel">${draw(B.g,o,C)}</g>`;
  const p=Math.round(st.cp/o.end*100),ar=(x,t,n)=>`<rect x="${x-58}" y="292" width="116" height="112" rx="16" fill="${C.INK}" stroke="${C.ACC2}" stroke-width="3"/>${T(x,346,t,{s:44,c:'#fff'})}${T(x,388,n,{s:18,c:'#fff'})}`;
  let u=`<rect x="24" y="150" width="552" height="600" rx="22" fill="#1a1238d8" stroke="${C.ACC2}" stroke-width="3"/>`+T(300,196,st.k?`Yolun %${p} kadarı tamam`:'Gölge kaçıyor!',{s:27,c:'#ffd98a',f:'Cinzel,serif'})+lines([st.k?'Kaldığın çataldan devam edersin.':'Parmağını kaydır (ya da ok tuşları)'],232,{LT:'#fff'},18)+`<rect x="110" y="250" width="380" height="14" rx="7" fill="#fff2"/><rect x="110" y="250" width="${Math.max(1,3.8*p)}" height="14" rx="7" fill="#ffd98a"/>`+ar(102,'◀','Sola')+ar(234,'▲','Zıpla')+ar(366,'▼','Eğil')+ar(498,'▶','Sağa');
  u+=T(300,444,'Çatalda önce gelen işarete sap',{s:19,c:'#fff'})+rng(0,o.pr.length).map(i=>{const n=o.pr.length,cs=78,x=300+(i-(n-1)/2)*cs;return `<rect x="${x-33}" y="458" width="66" height="66" rx="12" fill="${C.CREAM}"/>`+sym(o.pr[i],x,491,1)+(i<n-1?T(x+39,499,'›',{s:26,c:'#ffd98a'}):'')}).join('');
  u+=T(300,562,'Bu kiremitlere basma',{s:19,c:'#fff'})+o.ki.bad.map((b,i)=>M.kiremit.kir(o.ki,b,300+(i-(o.ki.bad.length-1)/2)*76,604)).join('');
  u+=`<g ${Z('git')}><rect x="${st.k>=2?60:150}" y="660" width="300" height="72" rx="18" fill="${C.ACC}" stroke="#fff" stroke-width="3"/>${T(st.k>=2?210:300,706,st.k?'Devam et':'Koş!',{s:28,c:'#fff'})}</g>`;if(st.k>=2)u+=`<g ${Z('gec')}><rect x="376" y="660" width="164" height="72" rx="18" fill="#2a2450" stroke="#fff" stroke-width="2"/>${T(458,692,'Kolay geç',{s:19,c:'#fff'})}${T(458,716,'−30 puan',{s:15,c:'#cfc8ea'})}</g>`;return u},
 tap(a,o,st){if(a==='git'){if(!B.on)start(o,st);return}if(a==='gec'&&st.k>=2){B.on=0;E.pts(-30,300,400);return 'win'}if(a==='_ok')return 'win';if(a==='_bad')return 'bad'},
 hint(o,st){const f=o.fo.map(i=>o.r[i]).find(r=>r.z>st.cp);if(!f)return 'Son düzlük: engellerden kaç.';return `Sıradaki çatalda ${SYM[f.a[f.s?1:0]][0]} işaretine sap (${f.s?'sağ':'sol'}).`}};
const B={on:0,g:null};E.buyuk=B;
const fresh=(cp,ty)=>({D:cp,n:0,l:1,x:1,h:0,j:0,s:0,b:'',bt:0,i:0,dead:0,why:'',ty,got:{},log:[],sx:1});
// Tek sabit adım. Dönüş: 'win', 'lose' ya da boş.
const DT=1/60;
function act(g,a){if(g.dead)return;g.log.push([g.n,a]);if(a==='l'||a==='r'){const t=g.l+(a==='l'?-1:1);if(t<0||t>2)return;g.l=t;SFX.tone(260,.05,'triangle',.03)}else{g.b=a;g.bt=.16}}
function step(g,o){g.n++;const v=V*o.v*(1+Math.min(.18,g.D/2600)),d=v*DT;
 if(g.dead){g.dead+=DT;if(g.why==='g'||g.why==='p')g.h-=520*DT*g.dead*2;return g.dead>.85?'lose':undefined}
 g.D+=d;const dx=g.l-g.x;g.x+=Math.sign(dx)*Math.min(Math.abs(dx),DT*7.5);
 if(g.bt>0){g.bt-=DT;if(g.b==='u'&&!g.j){g.j=DT;g.s=0;g.b='';g.bt=0;SFX.tone(380,.14,'sine',.05,640)}else if(g.b==='d'){if(g.j&&g.j<.5)g.j=Math.max(g.j,.5);if(!g.j){g.s=.62;g.b='';g.bt=0;SFX.tone(200,.12,'triangle',.05,120)}}}
 if(g.j){g.j+=DT;const p=g.j/.68;if(p>=1){g.j=0;g.h=0;SFX.tone(130,.05,'triangle',.05)}else g.h=100*4*p*(1-p)}if(g.s>0)g.s-=DT;
 if(!g.j&&g.n%17===0)SFX.tone(96,.03,'triangle',.03);
 const at=l=>Math.abs(l-g.x)<.62,die=w=>{g.dead=DT;g.why=w};
 while(g.i<o.r.length&&o.r[g.i].z+LEN[o.r[g.i].t]<g.D-.01)g.i++;
 const w=o.r[g.i];if(w&&g.D>=w.z){const k=Math.round(g.x);
  if(w.t==='b'){const c=w.a[k];if(c===1&&at(k))die('b');else if(c===2&&g.h<26)die('k')}
  else if(w.t==='k'){if(g.h<26)die('k')}else if(w.t==='i'){if(!(g.s>0))die('i')}else if(w.t==='g'){if(g.h<8)die('g')}
  else if(w.t==='p'){if(g.h<4&&o.ki.bad.includes(w.a[k])&&g.D>w.z+.6)die('p')}
  else if(w.t==='f'){if(k===1)die('w');else if(k!==w.s)die('f');else if(!g.got['f'+g.i]){g.got['f'+g.i]=1;g.cp=w.z+LEN.f;g.ok=1.2;good()}}}
 if(g.ok>0)g.ok-=DT;o.ty.forEach(([z,l],i)=>{if(!g.got[i]&&Math.abs(z-g.D)<.5&&at(l)){g.got[i]=1;g.ty++;SFX.tone(880+(g.ty%5)*70,.06,'sine',.035)}});
 if(g.dead)SFX.bad();return g.D>=o.end?'win':undefined}
B.fresh=fresh;B.step=step;B.act=(...a)=>B.on&&B.mod.act(B.g,...a);
// Hayalet/tekrar: kayıtlı hamlelerle koşuyu görüntüsüz oynatır.
B.replay=(o,log,cp=0)=>{const g=fresh(cp,0);let i=0,r;while(!r&&g.n<20000){while(i<log.length&&log[i][0]===g.n){const a=log[i++][1];act(g,a)}r=step(g,o)}return {r,D:g.D,n:g.n,ty:g.ty}};
// Ortak döngü. mod: {step(g,o), draw(g,o,C), msg, kayip(st,g)}. g: mod'un taze durumu.
B.baslat=(mod,o,st,g)=>{const sc=E.S.scene,cs=E.S.case,z=a=>E.CASES[cs].actions.z(a);B.on=1;B.g=g;B.mod=mod;let last=performance.now(),acc=0;SFX.tone(520,.2,'sine',.06,780);
 const C=E.CASES[cs].kc,fin=r=>{B.on=0;if(r==='win'){mod.kazan&&mod.kazan(st,g);return z('_ok')}mod.kayip(st,g);st.k++;E.toast(mod.msg[g.why]);z('_bad')};
 const f=now=>{if(!B.on||B.g!==g)return;if(E.S.scene!==sc||E.S.case!==cs){B.on=0;return}const dt=Math.min(.1,(now-last)/1000);last=now;
  if(document.getElementById('ov').hidden&&!document.body.classList.contains('touring')){acc+=dt;while(acc>=DT){acc-=DT;const r=mod.step(g,o);if(r)return fin(r)}const el=document.getElementById('gatel');if(el)el.innerHTML=mod.draw(g,o,C)}requestAnimationFrame(f)};requestAnimationFrame(f)};
const KOS={step,draw,msg:MSG,kaydir:1,act,kazan:(st,g)=>st.ty=g.ty,kayip:(st,g)=>{st.ty=g.ty;st.cp=g.cp||st.cp}};
const start=(o,st)=>B.baslat(KOS,o,st,fresh(st.cp,st.ty));
B.DT=DT;

// ---- çizim ----
const leg=(t,p)=>Math.sin(t*16+p)*13;
const runner=(x,y,s,t,o)=>{const a=o.air,sl=o.slide;return `<g transform="translate(${f1(x)},${f1(y)}) scale(${s.toFixed(3)}) rotate(${o.rot||0})">${sl?`<path d="M-46 0 Q-40 -34 6 -38 L34 -30 L44 0Z" fill="#6a4a2a" stroke="#fff" stroke-width="3"/><circle cx="24" cy="-44" r="16" fill="#e8b888"/><path d="M2 -48 H48 M8 -50 Q24 -72 40 -50Z" fill="#4a3018" stroke="#4a3018" stroke-width="6"/>`:`<path d="M-9 -34 L${f1(-10+(a?-10:leg(t,0)*.4))} ${f1(a?-14:Math.min(0,-6+leg(t,0)*.8))} M9 -34 L${f1(10+(a?12:leg(t,3.14)*.4))} ${f1(a?-22:Math.min(0,-6+leg(t,3.14)*.8))}" stroke="#2a2038" stroke-width="13" stroke-linecap="round"/><path d="M-26 -26 Q-24 -84 -12 -92 H12 Q24 -84 26 -26 Q${f1(leg(t,1)*.6)} -14 -26 -26Z" fill="#8a5a30" stroke="#fff" stroke-width="3"/><path d="M-22 -80 L-36 ${f1(-52+leg(t,2)*.5)} M22 -80 L38 ${f1(-56-leg(t,2)*.5)}" stroke="#8a5a30" stroke-width="12" stroke-linecap="round"/><path d="M-14 -90 Q0 -82 14 -90" stroke="#e0403a" stroke-width="9" fill="none"/><circle cy="-106" r="16" fill="#5a3a20"/><path d="M-27 -110 H27 M-17 -112 Q-16 -134 0 -134 Q16 -134 17 -112Z" fill="#4a3018" stroke="#4a3018" stroke-width="6" stroke-linecap="round"/><circle cx="42" cy="-46" r="10" fill="#ffe28a"/><circle cx="42" cy="-46" r="20" fill="#ffe28a" opacity=".3"/>`}</g>`};
const shadow=(x,y,s,t,o)=>`<g opacity="${o.op}" transform="translate(${f1(x)},${f1(y)}) scale(${s.toFixed(3)})"><path d="M-8 -30 L${f1(-9+leg(t,0)*.5)} 0 M8 -30 L${f1(9+leg(t,3.14)*.5)} 0" stroke="#0a0618" stroke-width="13" stroke-linecap="round"/><path d="M-28 -20 Q-22 -88 0 -92 Q22 -88 28 -20 Q${f1(14+leg(t,1)*.5)} -34 0 -20 Q-14 -34 -28 -20Z" fill="#0a0618" stroke="#c8a8ff" stroke-width="3"/><circle cy="-102" r="17" fill="#0a0618" stroke="#c8a8ff" stroke-width="3"/><path d="M22 -84 Q56 -92 50 -52 Q30 -40 18 -60Z" fill="#4a3a78" stroke="#c8a8ff" stroke-width="3"/></g>`;
const box=(X0,X1,z,h,c,e='')=>{const [x0,y0,s]=pr(X0,z),[x1]=pr(X1,z);return `<rect x="${f1(x0)}" y="${f1(y0-h*s)}" width="${f1(x1-x0)}" height="${f1(h*s)}" fill="${c}" stroke="#1a1030" stroke-width="${f1(Math.max(1,4*s))}" ${e}/>`};
const BC=['#8a4a3a','#7a4058','#94603a'];
function draw(g,o,C){const D=g.D,t=g.n/60,L=[],vis=(z)=>z-D>-2.2&&z-D<34;let u='';
 // yan binalar
 for(let k=Math.floor((D+34)/5);k*5>D-3;k--){const z=k*5-D;[-1,1].forEach(sd=>{const v=Math.abs(Math.sin(k*12.9+sd*4.1)),h=-150+v*330,x0=sd<0?-3.9:2.05,[a,b,s]=pr(x0,z),[c]=pr(x0+1.85,z);if(z<-1.5)return;u+=(`<rect x="${f1(a)}" y="${f1(b-h*s)}" width="${f1(c-a)}" height="${f1(Math.max(0,820-b+h*s))}" fill="${['#3a2a5c','#46305e','#33285a'][Math.floor(v*3)%3]}"/>${s>.2?[0,1].map(i=>`<rect x="${f1(a+(c-a)*(.18+i*.42))}" y="${f1(b-h*s+34*s)}" width="${f1((c-a)*.2)}" height="${f1(46*s)}" fill="${(k+i)%3?'#ffcf6a':'#241a44'}"/>`).join(''):''}`)})}
 // çatı zemini
 u+=`<path d="${q4(-1.62,1.62,-1.6,34)}" fill="#b85a44"/>`;let b='';for(let k=Math.floor((D-1.6)/2);k*2<D+34;k++)if(k%2===0)b+=q4(-1.62,1.62,Math.max(-1.6,k*2-D),Math.min(34,k*2+2-D));u+=`<path d="${b}" fill="#a84c3c"/><path d="${q4(-1.7,-1.6,-1.6,34)}${q4(1.6,1.7,-1.6,34)}" fill="#f0a868"/><path d="${q4(-.51,-.49,-1.6,34)}${q4(.49,.51,-1.6,34)}" fill="#ffffff28"/>`;
 let sg=null;o.r.forEach((w,i)=>{const z=w.z-D;if(z>34||z+LEN[w.t]<-2.2)return;const n=Math.max(-1.6,z);
  if(w.t==='g'){L.push([z+LEN.g,`<path d="${q4(-1.72,1.72,n,Math.min(34,z+LEN.g))}" fill="#160e30"/><path d="${q4(-1.72,1.72,Math.min(34,z+LEN.g-.12),Math.min(34,z+LEN.g))}" fill="#7a3428"/>${z>-1.5?`<path d="${q4(-1.7,1.7,Math.max(-1.6,z-.45),z)}" fill="#ffd23a"/>`:''}`]);return}
  if(w.t==='p'){[0,1,2].forEach(l=>{const e=Math.min(34,z+LEN.p),c=COL[o.ki.co[w.a[l]]][1];L.push([z+LEN.p,`<path d="${q4(l-1.46,l-.54,n,e)}" fill="${c}" stroke="#1a1030" stroke-width="2"/>`]);[.8,4,7].forEach(q=>{const zz=z+q;if(zz<-1||zz>33)return;const [x,y,s]=pr(l-1,zz);L.push([zz+.01,`<g transform="translate(${f1(x)},${f1(y)}) scale(${f1(s*2.6)},${(s*1.5).toFixed(2)})">${T(0,8,SHP[w.a[l]],{s:34,c:'#fff'})}</g>`])});if(g.why==='p'&&g.dead&&l===Math.round(g.x)){L.push([.05,`<path d="${q4(l-1.4,l-.6,-.9,1.3)}" fill="#160e30"/>`])}});if(z>-4&&z<30&&!sg)sg=w;return}
  if(z<-1.2)return;
  if(w.t==='b'||w.t==='k')[0,1,2].forEach(l=>{const c=w.t==='k'?2:w.a[l];if(!c)return;const h=c===1?190:44,[x,y,s]=pr(l-1,z);L.push([z,c===1?box(l-1.42,l-.58,z,h,BC[(i+l)%3])+`<path d="M${f1(x-63*s)} ${f1(y-60*s)} h${f1(126*s)} M${f1(x-63*s)} ${f1(y-120*s)} h${f1(126*s)}" stroke="#0004" stroke-width="${f1(4*s)}"/>`+`<rect x="${f1(x-74*s)}" y="${f1(y-212*s)}" width="${f1(148*s)}" height="${f1(26*s)}" fill="#e8a878" stroke="#1a1030" stroke-width="2"/>`:box(l-1.48,l-.52,z,h,'#f0c070')+`<path d="M${f1(x-70*s)} ${f1(y-22*s)} h${f1(140*s)}" stroke="#a8743a" stroke-width="${f1(8*s)}"/>`])});
  if(w.t==='i'){const [a,y,s]=pr(-1.6,z),[c]=pr(1.6,z),H1=120*s;L.push([z,`<path d="M${f1(a)} ${f1(y)} V${f1(y-H1)} M${f1(c)} ${f1(y)} V${f1(y-H1)}" stroke="#5a3a28" stroke-width="${f1(12*s)}"/><path d="M${f1(a)} ${f1(y-H1)} H${f1(c)}" stroke="#fff" stroke-width="${f1(4*s)}"/>${[0,1,2,3,4].map(k=>`<path d="M${f1(a+(c-a)*(.05+k*.19))} ${f1(y-H1)} h${f1((c-a)*.15)} v${f1(62*s)} h${f1(-(c-a)*.15)}Z" fill="${['#fff','#f08aa0','#8ad0f0','#ffe08a','#b8e0a0'][k]}" stroke="#1a1030" stroke-width="1.5"/>`).join('')}`])}
  if(w.t==='f'){const [x,y,s]=pr(0,z);L.push([z,box(-.56,.56,z,330,'#6a3a50')+`<path d="M${f1(x)} ${f1(y-300*s)} V${f1(y-30*s)}" stroke="#fff3" stroke-width="${f1(10*s)}"/>`+w.a.map((v,j)=>{const [X]=pr(j?1:-1,z),q=Math.max(s,.3);return `<path d="M${f1(X)} ${f1(y)} V${f1(y-150*s)}" stroke="#5a3a28" stroke-width="${f1(10*s)}"/><rect x="${f1(X-50*q)}" y="${f1(y-150*s-96*q)}" width="${f1(100*q)}" height="${f1(96*q)}" rx="${f1(12*q)}" fill="#fff4d8" stroke="#1a1030" stroke-width="3"/>${sym(v,f1(X),f1(y-150*s-48*q),(1.6*q).toFixed(2))}`}).join('')]);if(z>-1&&z<28&&!sg)sg=w}});
 o.ty.forEach(([z,l],i)=>{if(g.got[i]||!vis(z)||z<D-.5)return;const [x,y,s]=pr(l-1,z-D,46);L.push([z-D,`<path transform="translate(${f1(x)},${f1(y)}) scale(${s.toFixed(2)}) rotate(${f1(Math.sin(t*4+i)*20)})" d="M0 26 Q-22 0 0 -30 Q22 0 0 26Z M0 34 V-20" fill="#fff" stroke="#8ac8ff" stroke-width="5"/>`])});
 // gölge
 {const Z0=12.5,P=D+Z0;let w=null,op=1,h=0;for(const r of o.r)if(r.z+LEN[r.t]>P-1){w=r;break}const fk=o.r.find(r=>r.t==='f'&&Math.abs(r.z+1-P)<9);if(fk)op=Math.max(0,(Math.abs(fk.z+1-P)-5)/4);const tx=w&&w.t!=='p'&&w.t!=='f'?w.s:1;g.sx+=(tx-g.sx)*.09;
  if(w){const d=P-w.z,ln=LEN[w.t],hop=w.t==='p'?[-2,ln+2,170]:w.t==='g'||w.t==='k'||w.t==='b'&&w.a[w.s]===2?[-2,ln+2,95]:null;if(hop&&d>hop[0]&&d<hop[1]){const p=(d-hop[0])/(hop[1]-hop[0]);h=hop[2]*4*p*(1-p)}}
  const [x,y,s]=pr(g.sx-1,Z0,h);if(op>0&&P<o.end+6)L.push([Z0,shadow(x,y,s*1.5,t,{op:op.toFixed(2)})]);if(fk&&op<1&&fk.z-D>0){const [a,b,c]=pr(0,fk.z-D-.3);L.push([fk.z-D-.3,`<g fill="#d8c8f0" opacity="${(.75*(1-op)).toFixed(2)}"><circle cx="${f1(a-60*c)}" cy="${f1(b-30*c)}" r="${f1(60*c)}"/><circle cx="${f1(a+60*c)}" cy="${f1(b-30*c)}" r="${f1(60*c)}"/><circle cx="${f1(a)}" cy="${f1(b-60*c)}" r="${f1(70*c)}"/></g>`])}}
 // oyuncu
 {const [x,y]=pr(g.x-1,0,g.h);L.push([.02,(g.h>-5?`<ellipse cx="${f1(x)}" cy="${HOR+GR+4}" rx="${f1(40-Math.min(20,Math.max(0,g.h)*.2))}" ry="9" fill="#0005"/>`:'')+runner(x,y,1.16,t,{air:g.j>0,slide:g.s>0,rot:g.dead&&'bkiwf'.includes(g.why)?-Math.min(80,g.dead*260):f1((g.l-g.x)*14)})])}
 u+=L.sort((a,b)=>b[0]-a[0]).map(l=>l[1]).join('');
 // üst bilgi
 u+=`<rect x="110" y="150" width="380" height="14" rx="7" fill="#0008"/><rect x="110" y="150" width="${f1(380*Math.min(1,D/o.end))}" height="14" rx="7" fill="#ffd98a"/>${o.fo.map(i=>`<circle cx="${f1(110+380*o.r[i].z/o.end)}" cy="157" r="8" fill="${D>o.r[i].z?'#5af09a':'#fff'}" stroke="#1a1030" stroke-width="2"/>`).join('')}`+T(54,166,`Tüy ${g.ty}`,{s:18,c:'#fff'});
 if(sg&&sg.t==='f')u+=[0,1].map(j=>`<rect x="${j?424:56}" y="184" width="120" height="112" rx="18" fill="#fff4d8" stroke="${C.ACC}" stroke-width="5"/>${sym(sg.a[j],j?484:116,240,1.8)}`).join('')+`<rect x="186" y="196" width="228" height="88" rx="18" fill="#1a1238d0"/>`+T(300,236,'Hangi yol?',{s:27,c:'#fff',f:'Cinzel,serif'})+T(300,264,'◀  ya da  ▶',{s:19,c:'#ffd98a'});
 else if(sg)u+=`<rect x="140" y="180" width="320" height="92" rx="18" fill="#1a1238d0"/>`+[0,1,2].map(l=>M.kiremit.kir(o.ki,sg.a[l],300+(l-1)*100,226,1.15)).join('');
 else if(D<62){const w=o.r[g.i],k=w&&{b:w.a&&(w.s<g.l?'◀ Sola kaydır':w.s>g.l?'Sağa kaydır ▶':''),k:'▲ Yukarı kaydır, zıpla',i:'▼ Aşağı kaydır, eğil',g:'▲ Zıpla!'}[w.t];if(k)u+=`<rect x="130" y="186" width="340" height="56" rx="16" fill="#1a1238d0"/>`+T(300,222,k,{s:23,c:'#ffd98a'})}
 if(g.ok>0&&!(sg))u+=`<rect x="190" y="190" width="220" height="54" rx="16" fill="#1a1238d0"/>`+T(300,226,'Doğru yol!',{s:30,c:'#8affb0',f:'Cinzel,serif'});
 if(o.not)u+=`<rect x="0" y="752" width="600" height="48" fill="#1a1238d0"/>`+o.pr.map((v,i)=>sym(v,40+i*52,776,.72)+(i<o.pr.length-1?T(66+i*52,783,'›',{s:20,c:'#ffd98a'}):'')).join('')+T(410,783,'Çürük:',{s:18,c:'#fff'})+o.ki.bad.map((b,i)=>M.kiremit.kir(o.ki,b,474+i*50,775,.62)).join('');
 return u}
// ---- kontroller: kaydırma, dokunma ya da ok tuşları ----
let sw=null;const stg=()=>document.getElementById('stage');
document.addEventListener('pointerdown',e=>{if(!B.on||!B.mod.kaydir||!stg().contains(e.target))return;if(e.cancelable)e.preventDefault();sw={x:e.clientX,y:e.clientY,d:0}});
document.addEventListener('pointermove',e=>{if(!B.on||!sw)return;const x=e.clientX-sw.x,y=e.clientY-sw.y;if(Math.hypot(x,y)<22)return;if(sw.d&&Math.hypot(x,y)<46)return;B.act(Math.abs(x)>Math.abs(y)?(x<0?'l':'r'):(y<0?'u':'d'));sw={x:e.clientX,y:e.clientY,d:1}});
document.addEventListener('pointerup',e=>{if(!B.on||!sw){sw=null;return}if(!sw.d){const r=stg().getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;B.act(x<.33?'l':x>.67?'r':y<.62?'u':'d')}sw=null});
document.addEventListener('pointercancel',()=>sw=null);
addEventListener('keydown',e=>{const a={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d',a:'l',d:'r',w:'u',s:'d',' ':'u'}[e.key];if(!B.on||!B.mod.kaydir||!a||!document.getElementById('ov').hidden)return;e.preventDefault();e.repeat||B.act(a)});

// ---------- yırtık plan: parçaları yer değiştir, döndür ----------
const PLAN=`<rect width="480" height="480" fill="#fff4d8"/><circle cx="392" cy="86" r="52" fill="#ffd87a" stroke="#c89a3a" stroke-width="5"/><circle cx="378" cy="74" r="9" fill="#e8b850"/><circle cx="404" cy="104" r="12" fill="#e8b850"/><path d="M20 60 q18 -26 40 -6 q24 -20 40 8 q20 2 14 20 H20 q-14 -10 0 -22Z" fill="#c8e0f4" stroke="#7a98b8" stroke-width="4"/><path d="M196 40 l16 10 l16 -14 M246 76 l14 9 l14 -12" stroke="#3a3050" stroke-width="5" fill="none"/>
<path d="M0 330 L90 236 L180 330 V480 H0Z" fill="#d8785a" stroke="#6a3020" stroke-width="5"/><path d="M180 480 V300 L270 210 L360 300 V480Z" fill="#8ab0d8" stroke="#34506e" stroke-width="5"/><path d="M360 480 V350 L420 290 L480 350 V480Z" fill="#a8c878" stroke="#4a6a2a" stroke-width="5"/>
<path d="M244 236 V176 H296 V236" fill="#b8604a" stroke="#6a3020" stroke-width="5"/><path d="M222 178 Q270 150 318 178 Q300 200 240 198Z" fill="#a8783a" stroke="#5a3a18" stroke-width="5"/><path d="M262 160 Q262 112 290 116 Q306 120 296 138 L330 144 L296 146 Q300 164 284 166Z" fill="#fff" stroke="#3a3050" stroke-width="4"/><path d="M296 134 L336 142 L296 146Z" fill="#e8502a"/>
<g transform="translate(90,196)"><path d="M0 44 V-14 M-30 14 H30" stroke="#3a3050" stroke-width="6"/><path d="M-26 -14 Q-20 -48 6 -40 L18 -58 L22 -38 L34 -32 L20 -26 Q16 -8 -6 -8Z" fill="#e8a83a" stroke="#6a4a10" stroke-width="4"/><path d="M-42 -62 L42 30 M42 -62 L-42 30" stroke="#d82a2a" stroke-width="9"/></g>
<rect x="40" y="370" width="38" height="44" fill="#ffe08a" stroke="#6a3020" stroke-width="4"/><rect x="108" y="370" width="38" height="44" fill="#6a3020"/><circle cx="270" cy="306" r="26" fill="#fff" stroke="#34506e" stroke-width="5"/><path d="M270 290 V306 L282 312" stroke="#34506e" stroke-width="4" fill="none"/><path d="M238 480 V400 Q270 370 302 400 V480Z" fill="#34506e"/><path d="M400 480 V420 H440 V480Z" fill="#4a6a2a"/><circle cx="420" cy="372" r="16" fill="#ffe08a" stroke="#4a6a2a" stroke-width="4"/>
<path d="M126 220 Q180 120 226 160" stroke="#d82a2a" stroke-width="6" stroke-dasharray="12 10" fill="none"/><path d="M340 170 Q420 190 424 276" stroke="#d82a2a" stroke-width="6" stroke-dasharray="12 10" fill="none"/><path d="M412 262 L424 284 L438 264" stroke="#d82a2a" stroke-width="6" fill="none"/><path d="M12 440 H60 M350 20 H320 M20 20 V12 H60" stroke="#c8a870" stroke-width="5"/>`;
M.yirtik={gen(R,li){const N=li===2?4:3,n=N*N;let p;do p=R.shuffle(rng(0,n));while(p.filter((v,i)=>v===i).length>1);return {N,p,r:rng(0,n).map(()=>li?R.int(4):0)}},
 init:o=>({p:[...o.p],r:[...o.r],sel:-1}),
 ui(o,st,ok,C){const N=o.N,cs=480/N,g=ok?0:3;let u=`<rect x="50" y="146" width="500" height="500" rx="14" fill="${C.INK}" stroke="${C.ACC2}" stroke-width="4"/>`;rng(0,N*N).forEach(i=>{const v=ok?i:st.p[i],r=ok?0:st.r[i],x=60+i%N*cs,y=156+Math.floor(i/N)*cs,s=st.sel===i;u+=`<g pointer-events="none" transform="rotate(${r*90} ${x+cs/2} ${y+cs/2})"><svg x="${x+g}" y="${y+g}" width="${cs-2*g}" height="${cs-2*g}" viewBox="${v%N*cs} ${Math.floor(v/N)*cs} ${cs} ${cs}">${PLAN}</svg></g>`+(ok?'':`<rect ${Z('c'+i)} x="${x+3}" y="${y+3}" width="${cs-6}" height="${cs-6}" rx="4" fill="${s?'#ffd23a55':'transparent'}" stroke="${s?C.ACC:'#fff0'}" stroke-width="7"/>`)});return u+(ok?'':lines(o.r.some(Boolean)?['İki parçaya dokun: yer değiştirir','Seçili parçaya bir daha dokun: döner']:['İki parçaya dokun: yer değiştirir'],674,C))},
 tap(a,o,st){const i=+a.slice(1);if(st.sel<0){st.sel=i;return tick()}if(st.sel===i){if(o.r.some(Boolean)){st.r[i]=(st.r[i]+1)%4;st.rt=1;tick(600)}else st.sel=-1}else if(st.rt){st.rt=0;st.sel=i;return tick()}else{const j=st.sel;[st.p[i],st.p[j]]=[st.p[j],st.p[i]];[st.r[i],st.r[j]]=[st.r[j],st.r[i]];st.sel=-1;tick(520)}if(st.p.every((v,k)=>v===k)&&st.r.every(v=>!v))return 'win'},
 hint(o,st){const N=o.N,at=i=>`${Math.floor(i/N)+1}. satır, ${i%N+1}. sütun`,i=st.p.findIndex((v,k)=>v!==k);if(i>=0)return `${at(st.p.indexOf(i))}: buradaki parça şuraya gider: ${at(i)}.`;const k=st.r.findIndex(Boolean);return k<0?'Hepsi yerinde.':`${at(k)}: bu parçayı ${4-st.r[k]} kez döndür.`}};

// ---------- rüzgâr horozları: dokununca komşular da döner ----------
const hzN=i=>[i,i%3?i-1:-1,i%3<2?i+1:-1,i-3,i+3].filter(j=>j>=0&&j<9);
M.horoz={gen(R,li){const k=Array(9).fill(0),c=[2,3,5][li];R.shuffle(rng(0,9)).slice(0,c).forEach((i,j)=>k[i]=li===2&&j<2?2:li&&!j?2:1);const d=Array(9).fill(0);k.forEach((n,i)=>hzN(i).forEach(j=>d[j]=(d[j]+4-n)%4));return {d,k}},
 init:o=>({d:[...o.d],k:[...o.k]}),
 ui(o,st,ok,C){let u=`<path d="M300 152 l18 28 h-36Z" fill="${C.ACC}"/>`+T(300,206,'KUZEY',{s:18,c:C.LT});rng(0,9).forEach(i=>{const x=60+i%3*162,y=222+Math.floor(i/3)*146,r=ok?0:st.d[i];u+=`<g ${ok?'':Z(i)}><rect x="${x}" y="${y}" width="154" height="138" rx="16" fill="${r?C.CREAM:'#ffe49a'}" stroke="${C.INK}" stroke-width="4"/><g pointer-events="none" transform="translate(${x+77},${y+69}) rotate(${r*90})"><path d="M0 52 V-46" stroke="${C.INK}" stroke-width="7"/><path d="M0 -62 L16 -36 H-16Z" fill="${C.ACC}"/><path d="M-6 30 Q-34 26 -30 -4 Q-24 -16 -14 -4 Q-6 6 6 -8 Q8 -26 22 -24 L34 -18 L24 -10 Q28 22 8 30Z" fill="#c8842a" stroke="${C.INK}" stroke-width="4"/><path d="M12 -24 q2 -14 8 -8 q6 -8 8 4" fill="#e0403a"/></g></g>`});return u+(ok?'':T(300,696,'Dokunduğun horozla yanındakiler çeyrek tur döner',{s:18,c:C.LT}))},
 tap(a,o,st){a=+a;hzN(a).forEach(j=>st.d[j]=(st.d[j]+1)%4);st.k[a]=(st.k[a]+3)%4;SFX.tone(300+a*30,.14,'triangle',.05,420);if(st.d.every(v=>!v))return 'win'},
 hint(o,st){const i=st.k.findIndex(Boolean);return i<0?'Hepsi kuzeye bakıyor.':`${Math.floor(i/3)+1}. satır, ${i%3+1}. sütundaki horoza ${st.k[i]} kez dokun.`}};
E.kx.catiSym=sym;
})();
