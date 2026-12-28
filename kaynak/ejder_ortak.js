// Ejderha Çağı'nın ortak parçaları: sahnede yürüyen kahraman, rün birleştirme, yumurta ve ejderha.
// Diğer sezonlardan farkı: harita yok. Dünya tek bir uzun sahnedir; kahraman yürür, önüne engel çıkar, engel rünle aşılır.
// EK.ej.yol(o): yürüme döngüsü. Çizim render() ile yapılır, döngü yalnız kaydırma ve küçük hareketleri günceller.
(()=>{
const E=EK,SFX=E.SFX,$=i=>document.getElementById(i),S=()=>E.S;
const INK='#1c0f1c',GR=500,DY=606; // GR: yerin yüksekliği, DY: rün tahtasının üst kenarı
const K='data-k="ej:',CUR='" style="cursor:pointer"';
// ---------- rünler ve birleşimleri ----------
const FX={
 ates:{n:'Ateş',c:'#ff8a3c',d:'<path d="M0 -26 Q20 -4 14 12 Q8 26 0 26 Q-8 26 -14 12 Q-18 0 -8 -8 Q-4 -14 0 -26Z" fill="#ff8a3c"/><path d="M0 0 Q9 10 5 18 Q0 24 -5 18 Q-9 10 0 0Z" fill="#ffe08a"/>'},
 su:{n:'Su',c:'#4ab4f0',d:'<path d="M0 -26 Q20 2 14 14 Q8 26 0 26 Q-8 26 -14 14 Q-20 2 0 -26Z" fill="#4ab4f0"/><path d="M-7 10 Q-6 18 2 19" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>'},
 ruzgar:{n:'Rüzgâr',c:'#a8e8d0',d:'<path d="M-26 -8 H8 Q20 -8 18 -18 Q14 -26 6 -20 M-26 4 H20 Q30 6 26 16 Q20 22 14 16 M-22 16 H2 Q10 18 6 25" stroke="#a8e8d0" stroke-width="6" fill="none" stroke-linecap="round"/>'},
 buhar:{n:'Buhar',c:'#e8eef8',d:'<path d="M-20 16 Q-30 12 -24 2 Q-22 -8 -12 -6 Q-8 -22 6 -18 Q18 -16 18 -4 Q30 0 24 12 Q22 18 14 17Z" fill="#e8eef8"/><path d="M-10 26 q4 -5 0 -9 M2 27 q4 -5 0 -9 M14 26 q4 -5 0 -9" stroke="#e8eef8" stroke-width="4" fill="none" stroke-linecap="round"/>'},
 buz:{n:'Buz',c:'#a8e4ff',d:'<g stroke="#a8e4ff" stroke-width="5" stroke-linecap="round" fill="none"><path d="M0 -26 V26 M-22 -13 L22 13 M-22 13 L22 -13 M-7 -22 L0 -15 L7 -22 M-7 22 L0 15 L7 22"/></g>'},
 koz:{n:'Köz yeli',c:'#ffb050',d:'<path d="M-26 8 Q-6 -4 6 8 T28 2" stroke="#ff8a3c" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-22 20 Q-4 10 8 20 T24 16" stroke="#ffcf6b" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="-12" cy="-12" r="5" fill="#ffcf6b"/><circle cx="4" cy="-20" r="4" fill="#ff8a3c"/><circle cx="16" cy="-9" r="5" fill="#ffcf6b"/>'}};
const BIR={'ates+su':'buhar','ruzgar+su':'buz','ates+ruzgar':'koz'};
const eff=sel=>sel.length<2?sel[0]||null:BIR[[...sel].sort().join('+')];
const ic=(k,x,y,s=1)=>`<g pointer-events="none" transform="translate(${x},${y}) scale(${s})">${FX[k].d}</g>`;
const yazi=(x,y,t,s=18,c='#fff4dc',f='Inter')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="${f}" font-weight="700" font-size="${s}" fill="${c}" pointer-events="none">${t}</text>`;
// Rün tahtası: solda rünler, sağda büyü çemberi. En çok iki rün seçilir; çemberde ne olacağı görünür.
const tahta=(own,sel,at)=>{const e=eff(sel),n=own.length,w=n>2?112:140;
 let u=`<rect y="${DY}" width="600" height="${800-DY}" fill="${INK}"/><path d="M0 ${DY} H600" stroke="#ffb050" stroke-width="3"/>`;
 own.forEach((k,i)=>{const x=22+w/2+i*w,on=sel.includes(k);u+=`<g ${K}r:${k}${CUR}><rect x="${x-w/2+5}" y="${DY+20}" width="${w-10}" height="150" rx="18" fill="${on?FX[k].c+'44':'#3a2232'}" stroke="${on?FX[k].c:'#6a4050'}" stroke-width="${on?5:2.5}"/>${ic(k,x,DY+76,1.35)}${yazi(x,DY+150,FX[k].n,19)}</g>`});
 const x=478,y=DY+84;u+=`<g ${K}cast${CUR}><circle cx="${x}" cy="${y}" r="80" fill="transparent"/><circle cx="${x}" cy="${y}" r="68" fill="${e?FX[e].c+'33':'#2a1826'}" stroke="${e?FX[e].c:'#6a4050'}" stroke-width="${e?5:3}"/><circle cx="${x}" cy="${y}" r="58" fill="none" stroke="#ffcf6b" stroke-width="1.5" opacity=".5"/><path d="M${x} ${y-58} L${x+50} ${y+29} H${x-50}Z M${x} ${y+58} L${x-50} ${y-29} H${x+50}Z" fill="none" stroke="#ffcf6b" stroke-width="1.2" opacity=".3"/>${e?ic(e,x,y-6,1.5)+(at?`<circle cx="${x}" cy="${y}" r="74" fill="none" stroke="${FX[e].c}" stroke-width="3" class="tw"/>`:''):yazi(x,y+6,'Rün seç',17,'#c8a8a0')}</g>${yazi(x,DY+182,e?`${FX[e].n} · Kullan`:'',19,'#ffe0a0')}`;return u};
// ---------- kahraman (0,0 = ayak) ----------
const kahraman=()=>`<path id="yA" d="M-6 -26 V-2 H4" stroke="${INK}" stroke-width="9" fill="none" stroke-linecap="round"/><path id="yB" d="M6 -26 V-2 H16" stroke="${INK}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-26 -18 Q-28 -62 -10 -80 H10 Q26 -62 24 -18Z" fill="#7a2a3a" stroke="${INK}" stroke-width="3"/><path d="M-10 -78 Q-34 -64 -40 -34 L-24 -40Z" fill="#a83a44"/><circle cy="-92" r="16" fill="#f0c8a0" stroke="${INK}" stroke-width="3"/><circle cx="7" cy="-92" r="2.4" fill="${INK}"/><path d="M-26 -100 H26 Q18 -106 14 -108 L4 -134 L-14 -108Z" fill="#3a2a4a" stroke="${INK}" stroke-width="3"/><g transform="translate(30,-52)"><path d="M-10 -8 L0 -14" stroke="${INK}" stroke-width="5"/><circle r="26" fill="#ffcf6b" opacity=".25"/><path d="M-7 -10 H7 L9 10 H-9Z" fill="#ffd86a" stroke="${INK}" stroke-width="3"/></g>`;
// Yumurta: c çatlak sayısı (0–3)
const yumurta=(c=0,g=.35)=>`<circle r="46" fill="#ffb050" opacity="${g}"/><path d="M0 -36 Q28 -6 24 14 Q18 34 0 34 Q-18 34 -24 14 Q-28 -6 0 -36Z" fill="#e8743a" stroke="${INK}" stroke-width="4"/><path d="M-14 -8 q7 7 14 0 q7 7 14 0 M-20 6 q10 9 20 0 q10 9 20 0 M-18 20 q9 8 18 0 q9 8 18 0" stroke="#8a2c18" stroke-width="3" fill="none"/>${['M-4 -32 L5 -20 L-3 -12 L6 -2','M6 -2 L18 4 L12 14','M6 -2 L-8 6 L-4 18 L-14 24'].slice(0,c).map(d=>`<path d="${d}" stroke="#fff2b0" stroke-width="4" fill="none" stroke-linejoin="round"/>`).join('')}`;
// Dört ejderha: yol boyunca yapılan iki seçime göre doğar.
const TUR={kor:{n:'Kor ejderhası',h:'Atılgan. Önce koşar, sonra bakar.',c:['#f0643a','#ffc04a','#a8302a'],ad:['Köz','Alaz','Kıvılcım']},
 buz:{n:'Ayaz ejderhası',h:'Sakin. Nefesi pencereyi buğulandırır.',c:['#5ab4e8','#d8f4ff','#2a6aa8'],ad:['Ayaz','Kırağı','Damla']},
 alaca:{n:'Alacakaranlık ejderhası',h:'Meraklı. Her deliğe burnunu sokar.',c:['#a070d8','#f0c8f0','#5a3a98'],ad:['Alaca','Duman','Menekşe']},
 orman:{n:'Orman ejderhası',h:'Sevecen. Çiçeklere hapşırır.',c:['#5ab868','#e8f0a0','#2a7848'],ad:['Filiz','Yosun','Yonca']}};
const ejderha=t=>{const [a,b,d]=TUR[t].c;return `<path d="M-30 -10 Q-78 -6 -76 -44 Q-88 -46 -78 -62 Q-62 -56 -64 -42 Q-60 -26 -30 -34Z" fill="${a}" stroke="${INK}" stroke-width="4"/><g class="yk"><path d="M-14 -52 Q-50 -96 -78 -86 Q-62 -74 -62 -62 Q-48 -66 -42 -52 Q-30 -56 -14 -40Z" fill="${d}" stroke="${INK}" stroke-width="4"/></g><path d="M-34 -4 Q-46 -48 -8 -58 Q26 -58 28 -22 Q28 0 14 0 H-26Z" fill="${a}" stroke="${INK}" stroke-width="4"/><path d="M4 -46 Q28 -36 20 -2 H0 Q14 -20 4 -46Z" fill="${b}"/><path d="M-22 0 V-12 M14 0 V-10" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M0 -92 L-14 -116 L8 -102 M20 -98 L20 -122 L32 -102" fill="${b}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M-12 -72 Q-8 -106 24 -104 Q46 -100 50 -82 Q66 -80 64 -66 Q60 -54 34 -52 Q-6 -46 -12 -72Z" fill="${a}" stroke="${INK}" stroke-width="4"/><ellipse cx="24" cy="-80" rx="10" ry="12" fill="#fff"/><circle cx="28" cy="-79" r="6.5" fill="${INK}"/><circle cx="30" cy="-82" r="2.2" fill="#fff"/><circle cx="57" cy="-72" r="2.4" fill="${INK}"/><path d="M36 -60 Q48 -56 56 -61" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`};
// ---------- yürüme döngüsü ----------
// o: {id, W, sinir(st), ys(x,st), adim(dt,T), ciz(T), renk:[[x,[a,b,c]]...]}
const hx=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));
function yol(o){const T={vx:0,ph:0,hold:null,tx:null,fx:null,run:0,t:0,ac:0};let raf=0,last=0,skyK='';
 const on=()=>{const s=S();return s&&E.C&&E.C.id===o.id&&s.started&&!s.final};
 T.kam=()=>Math.max(0,Math.min(o.W-600,S().st.x-150));
 const gok=()=>{const x=S().st.x,R=o.renk;let i=0;while(i<R.length-2&&x>R[i+1][0])i++;const [a,A]=R[i],[b,B]=R[i+1],k=Math.round(Math.max(0,Math.min(1,(x-a)/(b-a)))*40)/40,key=i+':'+k;if(key===skyK)return;skyK=key;document.querySelectorAll('#sky stop').forEach((e,j)=>{const p=hx(A[j]),q=hx(B[j]);e.setAttribute('stop-color',`rgb(${p.map((v,n)=>Math.round(v+(q[n]-v)*k))})`)})};
 T.boya=()=>{const st=S().st,c=T.kam(),g=(i,v)=>{const e=$(i);e&&e.setAttribute('transform',v)};g('yD',`translate(${-c},0)`);g('yU',`translate(${-c*.18},0)`);g('yO',`translate(${-c*.45},0)`);
  const y=o.ys(st.x,st,T),m=Math.abs(T.vx)>5?1:0,s=Math.sin(T.ph)*m;g('yH',`translate(${st.x},${y-Math.abs(s)*3}) scale(${T.vx<-5?-1:1},1)`);g('yA',`rotate(${s*28} -6 -26)`);g('yB',`rotate(${-s*28} 6 -26)`);gok();o.ciz&&o.ciz(T)};
 const step=dt=>{const st=S().st;T.t+=dt;if(!T.run){const lim=o.sinir(st);if(T.hold!=null)T.tx=T.kam()+T.hold;let tx=T.tx;T.vx=0;if(tx!=null){tx=Math.max(40,Math.min(lim,tx));const d=tx-st.x;if(Math.abs(d)>4){T.vx=Math.sign(d)*250;st.x+=Math.sign(d)*Math.min(Math.abs(d),250*dt)}else T.tx=null}}
  o.adim(dt,T);if(Math.abs(T.vx)>5)T.ph+=dt*11;if(T.fx){T.fx.t+=dt;if(T.fx.t>=.5){const f=T.fx;T.fx=null;const b=$('yF');if(b)b.innerHTML='';f.cb()}}};
 const loop=now=>{raf=0;if(!on())return;raf=requestAnimationFrame(loop);const dt=Math.min(.1,(now-last)/1000||0);last=now;if(document.hidden||!$('ov').hidden){T.hold=null;return}T.ac+=dt;while(T.ac>=1/60&&on()){T.ac-=1/60;step(1/60)}if(on())T.boya()};
 T.basla=()=>{skyK='';if(!raf){last=performance.now();raf=requestAnimationFrame(loop)}};
 // Büyü: çemberden çıkan rün hedefe uçar, sonra cb çalışır.
 T.at=(e,x,y,cb)=>{T.fx={t:0,cb};const b=$('yF');if(b)b.innerHTML=`<g><animateTransform attributeName="transform" type="translate" from="${S().st.x+30} ${GR-60}" to="${x} ${y}" dur=".45s" begin="indefinite" fill="freeze"/><circle r="44" fill="${FX[e].c}" opacity=".35"/>${ic(e,0,0,1.3)}</g>`;const a=b&&b.querySelector('animateTransform');a&&a.beginElement&&a.beginElement();[330,494,660].forEach((f,i)=>setTimeout(()=>SFX.tone(f*(e==='buz'?1.5:e==='ates'?.8:1),.16,'triangle',.06),i*90))};
 const P=e=>{const v=$('svg'),p=v.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(v.getScreenCTM().inverse())};
 let pid=null;const sv=$('svg');
 sv.addEventListener('pointerdown',e=>{if(!on())return;const p=P(e);T.bas=1;if(T.run||e.target.closest('[data-k]')||p.y>DY)return;pid=e.pointerId;T.hold=p.x;T.tx=T.kam()+p.x});
 sv.addEventListener('pointermove',e=>{if(on()&&pid===e.pointerId&&T.hold!=null){T.hold=P(e).x;T.tx=T.kam()+T.hold}});
 for(const n of ['pointerup','pointercancel','blur'])addEventListener(n,()=>{T.bas=0;pid=null;T.hold=null});
 addEventListener('keydown',e=>{if(!on()||!$('ov').hidden)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){T.tx=S().st.x+(e.key==='ArrowRight'?130:-130);e.preventDefault()}else if(e.key===' '&&!(e.target.closest&&e.target.closest('button'))){e.preventDefault();if(T.run)T.bas=1;else if(!e.repeat)E.act('ej:cast')}else if(!T.run&&/^[1-4]$/.test(e.key)){const k=S().st.own[e.key-1];k&&E.act('ej:r:'+k)}});
 addEventListener('keyup',e=>{if(e.key===' ')T.bas=0});
 return T}
// Sezon sayfası ve bitiş ekranı için ejderha kartı
const kart=()=>{const d=E.SET.ejder;return d&&TUR[d.t]?`<div class="stop" style="display:flex;align-items:center;gap:12px;text-align:left"><svg viewBox="-92 -128 164 136" style="width:104px;height:86px;flex:none" aria-hidden="true">${ejderha(d.t)}</svg><span style="flex:1"><b>${d.ad}</b><br><small>${TUR[d.t].n}. ${TUR[d.t].h}</small></span></div>`:''};
E.ej={FX,BIR,eff,ic,yazi,tahta,kahraman,yumurta,TUR,ejderha,yol,kart,INK,GR,DY,K,CUR};
})();
