// Usta (Lonca Arşivi) dosyalarının ortak parçaları: silüetler, salon haritası, konuşma düzeni, mektup.
// Her dosyada dört kuşkulu var; suçlu (o.c), saklanma yeri (o.hide) ve yanıltıcı ışık yeri (o.yan) koda göre değişir.
// Konuşmalarda: suçlu başkasını gösterir (kart 'yalan'), bir tanık tartışmayı duyar ('tanik'), biri yanlış yerde ışık görür ('isik').
(()=>{
const E=EK,K=E.kit,rng=K.rng,S=()=>E.S,P=()=>E.P;
const U=EK.usta={PEN:25,INK:'#1c2430',PARCH:'#f6efe0',GOLD:'#d8a840',OX:'#8a2e2a',TEAL:'#2a6a6a'};
U.bad=(t,x=300,y=600)=>{E.SFX.bad();E.pts(-U.PEN,x,y);E.toast(t)};
U.back=`<button class="btn" data-k="go:map">Haritaya dön</button>`;
U.tile=(x,y,w,h,ch,o={})=>K.tile(x,y,w,h,ch,{st:'#6a5a44',c:U.INK,bg:U.PARCH,...o});
U.person=(x,y,s=1,glow,head='',F=U.INK)=>{const st=`stroke="${glow||'#e8dcc0'}" stroke-width="1.2"`;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-26 0 Q-32 -60 -14 -84 Q0 -94 14 -84 Q32 -60 26 0Z" fill="${F}" ${st}/><circle cx="0" cy="-100" r="15" fill="${F}" ${st}/>${head}</g>`};
U.arch=(k,n,x,y,done,glow,col=U.INK)=>`<g data-k="${k}" style="cursor:pointer"><path d="M${x-62} ${y+56} V${y-20} Q${x} ${y-86} ${x+62} ${y-20} V${y+56}Z" fill="${done?'#3a4a3a':'#1a1410'}" stroke="${glow?U.GOLD:'#8a6a4a'}" stroke-width="${glow?4:2.5}"/><circle cx="${x}" cy="${y-6}" r="14" fill="${done?'#8ac09a':U.GOLD}" opacity="${done?.9:.75}"/><rect x="${x-78}" y="${y+62}" width="156" height="28" rx="14" fill="${done?U.TEAL:col}" stroke="#8a6a4a"/><text x="${x}" y="${y+81}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="13" fill="#f6efe0">${n}${done?' ✓':''}</text></g>`;
// PL: [[anahtar,ad,x,y],…] (4 istasyon). HN: saklanma yeri adları.
U.mapUI=(PL,HN)=>()=>{const s=S();let u='';PL.forEach(([k,n,x,y])=>u+=U.arch('go:'+k,n,x,y,s.done[k],!s.done[k]));if(U.qs())u+=U.arch('hideout',HN[P().hide],300,690,s.done.final,!s.done.final);return u};
U.qs=()=>{const d=S().done;return d.q1&&d.q2&&d.q3};
U.mapPanel=(title,PL,T,intro,HL)=>()=>{const s=S(),n=PL.filter(l=>s.done[l[0]]).length,all=n===PL.length;
 const t=U.qs()?`Üç çıkarım tamam. Aradığın şey <b>${HL[P().hide]}</b>. Atlasın <b>son sayfası</b> açıldı: oradaki kapıya dokun.`:all?"Dört istasyonu da çözdün. <b>Pano</b>'yu aç: kim, neden, nerede? Usta dosyasında yanlış çıkarım pahalıdır.":intro;
 return `<h2>${title}</h2><p>${t}</p><p class="muted">Sayfayı kenarlardan çevir. Gizli yere girerken seni zorlu bir an bekliyor.</p><p class="muted">${n}/${PL.length} istasyon · Kanıt kartı: ${Object.keys(s.cards).length}</p><div class="row">${K.talkRow(T)}</div><div class="row" style="margin-top:8px"><button class="btn amb" data-k="board">Panoyu aç</button><button class="btn" data-k="book">Defteri aç</button>${s.oil<70?`<button class="btn" data-k="refill"${s.ff<1?' disabled':''}>Yağ doldur (1 ateş böceği)</button>`:''}</div>`};
// Konuşmalar. VS kısa ad, VN tam ad, VA belirtme hâli ("Hilmi'yi"). alibi[i]: masum cevabı. extra[i]: kişiye özel ikinci soru {id,q,a,card}. HNl: küçük harfli yer adı fonksiyonu.
U.talk=(VS,VN,VA,alibi,extra,place,ev='tartışıyordu')=>{const T={TP:VS,TPF:VN,TALK:[0,1,2,3].map(i=>{const rr=o=>(i-o.c+4)%4;
 const g={id:'gece',q:'O gece neredeydin?',a:o=>rr(o)===0?`Ben mi? Hiçbir yere gitmedim. Asıl ${VA[(o.c+2)%4]} sorun; o gece ortalıkta dolanıyordu.`:rr(o)===1?`Dışarıdaydım. Sesler duydum: ${VS[o.c]} biriyle ${ev}.`:alibi[i]};
 const l={id:'isik',q:'O gece bir ışık gördün mü?',a:o=>rr(o)===3?`Gece yarısı ${place(o.yan)} tarafında bir ışık gördüm.`:'Hayır, hiçbir şey görmedim.'};
 Object.defineProperty(g,'card',{get:()=>{const r=rr(P());return r===0?'yalan':r===1?'tanik':null}});Object.defineProperty(l,'card',{get:()=>rr(P())===3?'isik':null});
 return [g,extra[i],l]})};return T};
U.cards=(V,VS,VA,place,ev='tartışıyordu')=>({
 yalan:{t:'Parmakla gösterme',x:o=>`"Asıl ${VA[(o.c+2)%4]} sorun; o gece ortalıkta dolanıyordu."`,src:'Bir kuşkulu',sup:{q1:o=>V[(o.c+2)%4]}},
 tanik:{t:'Tanık',x:o=>`"Sesler duydum: ${VS[o.c]} biriyle ${ev}."`,src:'Bir tanık',sup:{q1:o=>V[o.c]}},
 isik:{t:'Gece ışığı',x:o=>`"Gece yarısı ${place(o.yan)} tarafında bir ışık gördüm."`,src:'Bir tanık',sup:{q3:o=>o.yan}}});
U.ltr=(R,o)=>{do{o.ltrOrd=R.shuffle([0,1,2])}while(o.ltrOrd.join()==='0,1,2');do{o.ltrFlip=[0,1,2].map(()=>R.int(2))}while(!o.ltrFlip.some(Boolean));return o};
U.base={tier:'usta',start:'map',runes:[],startLenses:['mavi','kirmizi'],inkLens:'mavi',oilRate:.2,oilPanelAt:70,fragments:['p1','p2','p3'],letterFr:['p1','p2','p3'],
 onInk:()=>E.card('murekkep'),onLetter:()=>E.card('mektup'),onEnter:n=>{if(n!=='map')K.entry('foldin',1200)},fixState:s=>{s.st.asked=s.st.asked||{}},
 lenses:{mavi:{name:'Mavi cam',desc:'Mavi ışık görünmez mürekkebi gösterir.'},kirmizi:{name:'Kırmızı cam',desc:'Kırmızı ışık izleri gösterir.'}}};
// Haritadaki kırmızı camla görünen iz.
U.iz=()=>{const [x,y]=P().izp;return {id:'iz',card:'iz',x,y,kind:'card',lens:'kirmizi',art:`<g transform="translate(${x},${y})"><ellipse rx="18" ry="7" fill="#ff7060" opacity=".85"/><path d="M-10 -2 Q0 -8 10 -2" stroke="#ffd0c0" stroke-width="2" fill="none"/></g>`}};
U.IZP=[[120,700],[300,620],[480,700],[220,760]];


// Her dosyanın kendi istasyon işareti (kemer yerine): kitap, çan, zarf, pusula, pencere.
const lbl=(x,y,n,done,col=U.INK)=>`<rect x="${x-82}" y="${y}" width="164" height="28" rx="6" fill="${done?U.TEAL:col}" stroke="#8a6a4a"/><text x="${x}" y="${y+19}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="13" fill="#f6efe0">${n}${done?' ✓':''}</text>`;
const wrap=(k,body)=>`<g data-k="${k}" style="cursor:pointer">${body}</g>`;
U.MARK={
 kitap:(k,n,x,y,done,glow)=>wrap(k,`${glow?`<ellipse cx="${x}" cy="${y}" rx="84" ry="56" fill="${U.GOLD}" opacity=".18"/>`:''}<path d="M${x-74} ${y-34} Q${x-36} ${y-54} ${x} ${y-34} Q${x+36} ${y-54} ${x+74} ${y-34} V${y+40} Q${x+36} ${y+22} ${x} ${y+40} Q${x-36} ${y+22} ${x-74} ${y+40}Z" fill="${done?'#d8ecd8':U.PARCH}" stroke="${glow?U.GOLD:'#8a6a4a'}" stroke-width="${glow?4:2.5}"/><path d="M${x} ${y-34} V${y+40}" stroke="#8a6a4a" stroke-width="2"/>${[0,1,2,3].map(i=>`<path d="M${x-62} ${y-18+i*13} Q${x-34} ${y-28+i*13} ${x-10} ${y-18+i*13} M${x+10} ${y-18+i*13} Q${x+34} ${y-28+i*13} ${x+62} ${y-18+i*13}" stroke="#a89878" stroke-width="2" fill="none"/>`).join('')}<path d="M${x+40} ${y-44} V${y-8} l8 -8 l8 8 V${y-44}" fill="${U.OX}"/>${lbl(x,y+52,n,done,'#3a2a1a')}`),
 can:(k,n,x,y,done,glow)=>wrap(k,`${glow?`<circle cx="${x}" cy="${y}" r="66" fill="${U.GOLD}" opacity=".18"/>`:''}<path d="M${x} ${y-62} V${y-46}" stroke="#5a4a3a" stroke-width="5"/><path d="M${x-50} ${y+34} Q${x-50} ${y-48} ${x} ${y-48} Q${x+50} ${y-48} ${x+50} ${y+34} L${x+58} ${y+42} H${x-58}Z" fill="${done?'#8ac09a':'#c89a40'}" stroke="${glow?'#ffe08a':'#5a4a3a'}" stroke-width="${glow?4:2.5}"/><path d="M${x-30} ${y-20} Q${x-34} ${y+10} ${x-36} ${y+30}" stroke="#ffffff66" stroke-width="5" fill="none"/><circle cx="${x}" cy="${y+46}" r="9" fill="#3a2a1a"/>${lbl(x,y+60,n,done,'#2a2426')}`),
 zarf:(k,n,x,y,done,glow)=>wrap(k,`${glow?`<rect x="${x-86}" y="${y-56}" width="172" height="112" rx="20" fill="${U.GOLD}" opacity=".16"/>`:''}<rect x="${x-72}" y="${y-44}" width="144" height="90" rx="4" fill="${done?'#e0f0e4':'#f0ece0'}" stroke="${glow?U.GOLD:'#8a8aa0'}" stroke-width="${glow?4:2.5}"/><path d="M${x-72} ${y-44} L${x} ${y+8} L${x+72} ${y-44}" fill="none" stroke="#8a8aa0" stroke-width="2.5"/><circle cx="${x}" cy="${y+8}" r="15" fill="${done?'#3a9a5a':'#c83a3a'}" stroke="#00000044" stroke-width="3"/><path d="M${x-56} ${y+30} H${x-20}" stroke="#a0a0b0" stroke-width="2"/>${lbl(x,y+54,n,done,'#1a2438')}`),
 pusula:(k,n,x,y,done,glow)=>wrap(k,`${glow?`<circle cx="${x}" cy="${y}" r="66" fill="${U.GOLD}" opacity=".18"/>`:''}<circle cx="${x}" cy="${y}" r="50" fill="${done?'#d8ecd8':'#e8dcc0'}" stroke="${glow?U.GOLD:'#6a5a44'}" stroke-width="${glow?4:2.5}"/><circle cx="${x}" cy="${y}" r="40" fill="none" stroke="#8a7a5a" stroke-dasharray="3 5"/><path d="M${x} ${y-44} L${x+9} ${y} L${x} ${y+44} L${x-9} ${y}Z" fill="${U.OX}"/><path d="M${x-44} ${y} L${x} ${y+9} L${x+44} ${y} L${x} ${y-9}Z" fill="${U.INK}" opacity=".75"/><circle cx="${x}" cy="${y}" r="5" fill="${U.GOLD}"/><text x="${x}" y="${y-52}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="13" fill="${U.PARCH}">K</text>${lbl(x,y+58,n,done,'#14303a')}`)};
// ================= Atlas, patika, tuzak =================
// Harita sayfalara bölünür (sayfa çevirerek gezilir). İstasyonlara doğrudan girilir.
// Gizli yere girmeden önce dosyaya özgü bir aksiyon anı (kapı) oynanır. Kaybedince ekranı bir yaratık kaplar, −25 puan.
const CREA={
 hayalet:`<svg viewBox="0 0 400 400"><defs><radialGradient id="jg1"><stop offset="0" stop-color="#d8f0ff"/><stop offset="1" stop-color="#d8f0ff" stop-opacity="0"/></radialGradient></defs><path d="M200 30 Q300 40 320 170 Q330 260 360 330 L330 310 L310 370 L280 320 L250 385 L220 325 L190 390 L165 322 L130 380 L115 318 L80 368 L72 300 L40 330 Q80 250 82 170 Q100 40 200 30Z" fill="#0a0c14" stroke="#4a5a7a" stroke-width="3"/><path d="M130 160 Q200 100 270 160 Q270 250 200 270 Q130 250 130 160Z" fill="#000"/><ellipse cx="170" cy="185" rx="22" ry="12" fill="url(#jg1)"/><ellipse cx="230" cy="185" rx="22" ry="12" fill="url(#jg1)"/><circle cx="170" cy="185" r="6" fill="#fff"/><circle cx="230" cy="185" r="6" fill="#fff"/><path d="M60 230 L10 200 M60 240 L5 250 M60 250 L20 290 M340 230 L390 200 M340 240 L395 250 M340 250 L380 290" stroke="#0a0c14" stroke-width="9" stroke-linecap="round"/></svg>`,
 ruh:`<svg viewBox="0 0 400 400"><path d="M70 140 Q80 40 200 36 Q320 40 330 140 Q350 260 290 340 Q200 400 110 340 Q50 260 70 140Z" fill="#141418" stroke="#3a3a44" stroke-width="4"/><path d="M110 100 Q200 50 290 100 L280 70 Q200 30 120 70Z" fill="#2a2a30"/><circle cx="200" cy="72" r="20" fill="#ffe08a"/><circle cx="200" cy="72" r="40" fill="#ffe08a" opacity=".25"/><path d="M120 180 L180 200 L120 215Z M280 180 L220 200 L280 215Z" fill="#ff5a2a"/><path d="M130 270 Q200 230 270 270 Q250 340 200 345 Q150 340 130 270Z" fill="#000"/><path d="M145 272 L160 300 L175 268 L190 302 L205 266 L220 302 L235 268 L250 298 L258 274" stroke="#d8c8a8" stroke-width="5" fill="none"/><path d="M90 150 l-20 -10 M310 150 l20 -10 M100 240 l-30 6 M300 240 l30 6" stroke="#3a3a44" stroke-width="4"/></svg>`,
 kurt:`<svg viewBox="0 0 400 400"><path d="M70 40 L140 150 L200 130 L260 150 L330 40 L320 190 Q370 250 300 320 L240 390 L200 360 L160 390 L100 320 Q30 250 80 190Z" fill="#0c1018" stroke="#8ab0d0" stroke-width="3"/><path d="M95 80 L135 150 M305 80 L265 150" stroke="#8ab0d0" stroke-width="3"/><path d="M130 210 L185 228 L135 240Z M270 210 L215 228 L265 240Z" fill="#9ff0ff"/><circle cx="160" cy="226" r="4" fill="#fff"/><circle cx="240" cy="226" r="4" fill="#fff"/><path d="M150 300 Q200 280 250 300 L238 352 Q200 368 162 352Z" fill="#300"/><path d="M160 302 L170 336 L180 300 M220 300 L230 336 L240 302 M172 352 L180 322 L188 354 M212 354 L220 322 L228 352" stroke="#f0f0f0" stroke-width="5" fill="none"/><ellipse cx="200" cy="282" rx="18" ry="10" fill="#000"/></svg>`,
 sis:`<svg viewBox="0 0 400 400"><g fill="#0a1a20" stroke="#4a8a8a" stroke-width="3">${[0,1,2,3,4,5,6,7].map(i=>{const a=i/8*Math.PI*2,x=200+Math.cos(a)*190,y=210+Math.sin(a)*180;return `<path d="M200 210 Q${200+Math.cos(a+.6)*120} ${210+Math.sin(a+.6)*110} ${x.toFixed(0)} ${y.toFixed(0)} Q${200+Math.cos(a-.3)*110} ${210+Math.sin(a-.3)*100} 200 210" />`}).join('')}</g><circle cx="200" cy="210" r="96" fill="#0a1a20" stroke="#4a8a8a" stroke-width="4"/><circle cx="200" cy="210" r="66" fill="#e8f0d0"/><circle cx="200" cy="210" r="40" fill="#c84a1a"/><ellipse cx="200" cy="210" rx="9" ry="36" fill="#000"/><circle cx="186" cy="190" r="8" fill="#fff" opacity=".8"/></svg>`};
const CREN={hayalet:'Arşiv hayaleti',ruh:'Maden ruhu',kurt:'Kar kurdu',sis:'Sis canavarı',yarasa:'Yarasa sürüsü'};
CREA.yarasa=`<svg viewBox="0 0 400 400">${[[60,80,.5],[320,70,.6],[90,300,.45],[330,310,.5],[200,40,.35],[40,200,.4],[360,190,.4]].map(([x,y,s])=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 0 Q-40 -40 -90 -20 Q-70 0 -80 20 Q-50 10 -30 30 Q-15 10 0 20 Q15 10 30 30 Q50 10 80 20 Q70 0 90 -20 Q40 -40 0 0Z" fill="#100a14"/></g>`).join('')}<g transform="translate(200,215) scale(1.75)"><path d="M0 -20 Q-50 -70 -110 -40 Q-85 -10 -100 20 Q-60 5 -40 40 Q-20 10 0 25 Q20 10 40 40 Q60 5 100 20 Q85 -10 110 -40 Q50 -70 0 -20Z" fill="#0a060c" stroke="#5a3a6a" stroke-width="2"/><path d="M-14 -34 L-10 -52 L-2 -38 M14 -34 L10 -52 L2 -38" fill="#0a060c" stroke="#5a3a6a"/><circle cx="-8" cy="-14" r="5" fill="#ff3a3a"/><circle cx="8" cy="-14" r="5" fill="#ff3a3a"/><path d="M-6 2 L-3 10 L0 2 L3 10 L6 2" stroke="#fff" stroke-width="1.5" fill="none"/></g></svg>`;
U.jump=kind=>{const SET=E.SET||{},soft=SET.jump===0;const d=document.createElement('div');d.className='jump'+(soft?' soft':'');d.innerHTML=CREA[kind]+(soft?'':`<b>${CREN[kind]}!</b>`);document.body.appendChild(d);setTimeout(()=>d.remove(),soft?750:1400);
 const T=E.SFX.tone;if(!soft){T(1100,.5,'sawtooth',.14,140);T(70,.9,'square',.2,35);setTimeout(()=>T(600,.4,'sawtooth',.1,90),120);if(!SET.rm){const st=document.getElementById('stage');st&&(st.classList.add('shake'),setTimeout(()=>st.classList.remove('shake'),600))}try{navigator.vibrate&&navigator.vibrate([80,40,160])}catch(e){}}else E.SFX.bad()};
U.CREA=CREA;U.CREN=CREN;
// ================= Kapı: her dosyanın kendine özgü aksiyon anı =================
// Gizli yere girmeden önce bir kez oynanır; her dosyanın oyunu farklıdır (def.gate).
// Kaybedince yaratık çıkar (−PEN, yağ azalır) ve yeniden denenir; iki kayıptan sonra "Kolay geç" (−50) çıkar.
// Dokunmalar pointerdown ile alınır (data-gt): sahne her karede yeniden çizilse de dokunma kaybolmaz.
const rnd=Math.random,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),T=(x,y,t,o={})=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="${o.f||'Inter'}" font-weight="${o.w||800}" font-size="${o.s||18}" fill="${o.c||U.PARCH}">${t}</text>`;
const BTN=(x,y,w,h,t,a,c)=>`<g data-gt="${a}" style="cursor:pointer"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="${c||'#2a2218'}" stroke="${U.GOLD}" stroke-width="3"/>${T(x+w/2,y+h/2+9,t,{s:26})}</g>`;
const BAR=(f,c=U.GOLD,y=208)=>`<rect x="150" y="${y}" width="300" height="12" rx="6" fill="#ffffff22"/><rect x="150" y="${y}" width="${(300*cl(f,0,1)).toFixed(1)}" height="12" rx="6" fill="${c}"/>`;
const GHOST=(x,y,s=1,c='#0a0c14')=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 -50 Q36 -48 38 -6 L40 40 L26 30 L14 44 L0 32 L-14 44 L-26 30 L-40 40 L-38 -6 Q-36 -48 0 -50Z" fill="${c}" stroke="#9fc8ff" stroke-width="2"/><circle cx="-12" cy="-16" r="6" fill="#ffe08a"/><circle cx="12" cy="-16" r="6" fill="#ffe08a"/></g>`;
const GATES={
 // Usta 1 · Arşiv hayaleti: raflar arasında beliren hayaleti yakala.
 yakala:{n:'Raflardaki hayalet',r:'Hayalet bir rafta belirince <b>hemen dokun</b>. 6 kez yakala!',
  init:()=>({t:0,lim:18,hit:0,need:6,miss:0,cur:-1,show:0,next:.8,last:-1}),
  tick(g,dt){g.t+=dt;if(g.t>=g.lim)return 'lose';if(g.cur>=0){g.show-=dt;if(g.show<=0){g.cur=-1;g.next=.3+rnd()*.4}}else{g.next-=dt;if(g.next<=0){let c;do c=Math.floor(rnd()*6);while(c===g.last);g.cur=g.last=c;g.show=Math.max(.6,1.15-g.hit*.08)}}},
  tap(g,a){const i=+a;if(i===g.cur){g.hit++;g.cur=-1;g.next=.35;E.SFX.tone(700+g.hit*60,.1,'triangle',.06);if(g.hit>=g.need)return 'win'}else{g.miss++;E.SFX.bad();if(g.miss>=3)return 'lose'}},
  draw(g){let u=BAR(1-g.t/g.lim)+T(300,252,`Yakalanan ${g.hit}/${g.need} · Iska ${g.miss}/3`,{s:17});
   for(let i=0;i<6;i++){const x=95+(i%3)*150,y=300+Math.floor(i/3)*210;u+=`<g data-gt="${i}" style="cursor:pointer"><rect x="${x}" y="${y}" width="120" height="180" rx="8" fill="#2a1c12" stroke="#6a5038" stroke-width="4"/>${[0,1,2].map(r=>`<rect x="${x+8}" y="${y+50+r*55}" width="104" height="6" fill="#6a5038"/>${[0,1,2,3,4].map(b=>`<rect x="${x+12+b*20}" y="${y+22+r*55}" width="14" height="28" fill="${['#7a3a2a','#3a5a6a','#6a6a3a','#4a3a6a','#8a6a3a'][(b+r+i)%5]}"/>`).join('')}`).join('')}${g.cur===i?GHOST(x+60,y+92,1.15):''}</g>`}return u}},
 // Usta 2 · Maden göçüğü: düşen kayalardan kaç.
 gocuk:{n:'Göçük',r:'Tavandan kayalar düşüyor! <b>◀ ▶</b> ile kaç. 12 saniye dayan.',
  init:()=>({t:0,lim:12,p:1,r:[],sp:.6}),
  tick(g,dt){g.t+=dt;if(g.t>=g.lim)return 'win';g.sp-=dt;if(g.sp<=0){g.r.push({l:Math.floor(rnd()*3),y:250});g.sp=Math.max(.42,.75-g.t*.025)+rnd()*.25}
   for(const r of g.r){r.y+=(300+g.t*16)*dt;if(r.l===g.p&&r.y>640&&r.y<730)return 'lose'}g.r=g.r.filter(r=>r.y<820)},
  tap(g,a){g.p=a[0]==='L'?+a.slice(1):cl(g.p+ +a,0,2);E.SFX.tone(320,.05,'triangle',.04)},
  draw(g){const X=[150,300,450];let u=BAR(g.t/g.lim,'#9ff3c0')+T(300,252,`Dayan: ${Math.max(0,g.lim-g.t).toFixed(1)} sn`,{s:17});
   u+=X.map((x,l)=>`<rect data-gt="L${l}" x="${x-72}" y="270" width="144" height="420" fill="#ffffff${l===g.p?'10':'05'}" style="cursor:pointer"/>`).join('');
   u+=g.r.map(r=>`<path d="M${X[r.l]-34} ${r.y} L${X[r.l]-10} ${r.y-30} L${X[r.l]+28} ${r.y-22} L${X[r.l]+36} ${r.y+14} L${X[r.l]+4} ${r.y+30} L${X[r.l]-30} ${r.y+20}Z" fill="#4a3a2a" stroke="#1a120a" stroke-width="3"/>`).join('');
   return u+U.person(X[g.p],735,.5,U.GOLD)+BTN(60,712,150,70,'◀','-1')+BTN(390,712,150,70,'▶','1')}},
 // Usta 3 · Buzlu köprü: rüzgârda dengede kal.
 denge:{n:'Donmuş köprü',r:'Rüzgâr seni itiyor! <b>◀ ▶</b> ile dengede kal. 10 saniye dayan.',
  init:()=>({t:0,lim:10,x:0,v:0,w:0,wt:0}),
  tick(g,dt){g.t+=dt;if(g.t>=g.lim)return 'win';g.wt-=dt;if(g.wt<=0){g.w=(rnd()*2-1)*(1+g.t*.06);g.wt=.7+rnd()*.9}g.v+=(g.w*.9+g.x*.7)*dt;g.v*=Math.pow(.6,dt);g.x+=g.v*dt;if(Math.abs(g.x)>1)return 'lose'},
  tap(g,a){g.v+=+a*.32;E.SFX.tone(400,.04,'triangle',.03)},
  draw(g){const px=300+g.x*230,ang=g.x*28;let u=BAR(g.t/g.lim,'#9ff3c0')+T(300,252,`Dayan: ${Math.max(0,g.lim-g.t).toFixed(1)} sn`,{s:17});
   u+=`<rect x="60" y="300" width="480" height="16" rx="8" fill="#ffffff18"/><rect x="60" y="300" width="70" height="16" rx="8" fill="#c83a3a88"/><rect x="470" y="300" width="70" height="16" rx="8" fill="#c83a3a88"/><circle cx="${px}" cy="308" r="13" fill="${U.GOLD}"/>`;
   u+=`<path d="M0 640 Q300 600 600 640" stroke="#cfe8ff" stroke-width="10" fill="none"/><path d="M0 600 Q300 560 600 600" stroke="#8aa8c8" stroke-width="3" fill="none"/>`;
   u+=`<g transform="rotate(${ang.toFixed(1)} ${px} 620)">${U.person(px,620,.62,U.GOLD)}</g>`;
   u+=`<path d="M${g.w>0?40:560} 430 h${g.w>0?1:-1}${(Math.abs(g.w)*90).toFixed(0)}" stroke="#cfe8ff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`;
   return u+BTN(60,712,150,70,'◀','-1')+BTN(390,712,150,70,'▶','1')}},
 // Usta 4 · Sisteki kaçak: fenerini onun üstünde tut.
 duello:{n:'Sisteki kaçak',r:'Sisin içinde biri kaçıyor! <b>Fenerini onun üstünde tut</b>, çubuk dolsun.',lamp:1,
  init:()=>({t:0,lim:18,m:0,ph:rnd()*6,x:300,y:470}),
  tick(g,dt){g.t+=dt;if(g.t>=g.lim)return 'lose';const k=1+g.t*.05;g.x=300+200*Math.sin(g.t*.9*k+g.ph);g.y=480+160*Math.sin(g.t*1.37*k+g.ph*2);const d=Math.hypot((g.lx??300)-g.x,(g.ly??450)-g.y);g.on=d<85;g.m=cl(g.m+(g.on?26:-10)*dt,0,100);if(g.m>=100)return 'win'},
  tap(){},
  draw(g){let u=BAR(g.m/100,g.on?'#9ff3c0':U.GOLD)+T(300,252,g.on?'Tuttun! Bırakma…':`Süre: ${Math.max(0,g.lim-g.t).toFixed(0)} sn`,{s:17});
   u+=[0,1,2,3].map(i=>`<ellipse cx="${(i*190+g.t*30)%760-80}" cy="${360+i*100}" rx="170" ry="40" fill="#cfe0e8" opacity=".08"/>`).join('');
   return u+`<g opacity=".9">${U.person(g.x,g.y+40,.55,g.on?'#9ff3c0':'#5a6a7a')}</g>${g.on?`<circle cx="${g.x}" cy="${g.y}" r="60" fill="none" stroke="#9ff3c0" stroke-width="3" stroke-dasharray="6 8"/>`:''}`}},
 // Usta 6 · Şantaj mektupları: kara mühürlüleri kap, beyazlara dokunma.
 mektup:{n:'Uçuşan mektuplar',r:'<b>Kara mühürlü</b> mektuplara dokun. Beyazlara dokunma! 7 tane topla.',
  init:()=>({t:0,c:0,need:7,miss:0,e:[],sp:.3,id:0}),
  tick(g,dt){g.t+=dt;g.sp-=dt;if(g.sp<=0){g.e.push({id:g.id++,x:680,y:330+Math.floor(rnd()*3)*130,k:rnd()<.5});g.sp=.55+rnd()*.35}
   const v=210+g.c*14;for(const e of g.e){e.x-=v*dt;if(e.x<-50&&!e.gone){e.gone=1;if(e.k){g.miss++;E.SFX.bad();if(g.miss>=3)return 'lose'}}}g.e=g.e.filter(e=>!e.gone)},
  tap(g,a,x,y){const e=g.e.find(e=>Math.abs(e.x-x)<62&&Math.abs(e.y-y)<48);if(!e)return;e.gone=1;if(e.k){g.c++;E.SFX.tone(600+g.c*50,.1,'triangle',.06);if(g.c>=g.need)return 'win'}else{g.miss++;E.SFX.bad();if(g.miss>=3)return 'lose'}},
  draw(g){let u=`<rect data-gt="p" x="0" y="270" width="600" height="440" fill="transparent"/>`+BAR(g.c/g.need,'#9ff3c0')+T(300,252,`Toplanan ${g.c}/${g.need} · Hata ${g.miss}/3`,{s:17});
   return u+g.e.map(e=>`<g transform="translate(${e.x.toFixed(0)},${e.y}) rotate(${((e.id*37)%20-10)})" pointer-events="none"><rect x="-52" y="-34" width="104" height="68" rx="4" fill="${U.PARCH}" stroke="#6a5a44" stroke-width="2"/><path d="M-52 -34 L0 6 L52 -34" fill="none" stroke="#6a5a44" stroke-width="2"/><circle cy="6" r="13" fill="${e.k?'#141016':'#f8f4ea'}" stroke="${e.k?U.GOLD:'#b8a888'}" stroke-width="2"/></g>`).join('')}},
 // Usta 7 · Matbaa yangını: alevler yayılmadan çıkışa ulaş.
 yangin:{n:'Yanan matbaa',r:'Alevler alttan yükseliyor! <b>Yanındaki karelere</b> dokunarak çıkışa koş. Makinelerden geçilmez.',
  init(){const ex=Math.floor(rnd()*5),key=(x,y)=>x+':'+y;let w;
   // Makineler (geçilmez) koy; çıkışa en az 8 adımlık bir yol kalsın.
   for(let tr=0;tr<200;tr++){w=new Set();while(w.size<7){const x=Math.floor(rnd()*5),y=1+Math.floor(rnd()*4);if(!(x===2&&y===5))w.add(key(x,y))}
    const D={},q=[[2,5]];D['2:5']=0;while(q.length){const [x,y]=q.shift();for(const [dx,dy] of [[0,-1],[1,0],[-1,0],[0,1]]){const nx=x+dx,ny=y+dy,k=key(nx,ny);if(nx<0||nx>4||ny<0||ny>5||w.has(k)||k in D)continue;D[k]=D[key(x,y)]+1;q.push([nx,ny])}}
    if(D[key(ex,0)]>=8)break}
   return {t:0,px:2,py:5,ex,w,f:new Set(),fr:6,ft:1.5}},
  // Alev cephesi alttan yukarı satır satır ilerler; oyuncu önünde kalmalı.
  tick(g,dt){g.t+=dt;g.ft-=dt;if(g.ft<=0&&g.fr>0){g.fr--;g.ft=1.05;for(let x=0;x<5;x++)if(!g.w.has(x+':'+g.fr))g.f.add(x+':'+g.fr)}
   if(g.f.has(g.px+':'+g.py))return 'lose'},
  tap(g,a){const [x,y]=a.split(':').map(Number);if(Math.abs(x-g.px)+Math.abs(y-g.py)!==1||g.f.has(a)||g.w.has(a))return;g.px=x;g.py=y;E.SFX.tone(300+(5-y)*60,.06,'triangle',.05);if(y===0&&x===g.ex)return 'win'},
  draw(g){let u=T(300,252,'Çıkışa koş!',{s:17});for(let y=0;y<6;y++)for(let x=0;x<5;x++){const X=75+x*90,Y=268+y*76,k=x+':'+y,fi=g.f.has(k),wl=g.w.has(k),ex=y===0&&x===g.ex,adj=Math.abs(x-g.px)+Math.abs(y-g.py)===1&&!fi&&!wl;
   u+=`<g data-gt="${k}" style="cursor:pointer"><rect x="${X+3}" y="${Y+3}" width="84" height="70" rx="8" fill="${ex?'#2a4a3a':fi?'#5a1a0a':wl?'#14100c':'#2a2420'}" stroke="${adj?U.GOLD:'#4a4038'}" stroke-width="${adj?3:1.5}"/>${fi?`<path d="M${X+45} ${Y+12} Q${X+66} ${Y+40} ${X+58} ${Y+64} Q${X+45} ${Y+70} ${X+32} ${Y+64} Q${X+24} ${Y+40} ${X+45} ${Y+12}Z" fill="#ff8a3a" opacity="${.7+.3*Math.sin(g.t*12+x+y)}"/>`:''}${ex?T(X+45,Y+46,'ÇIKIŞ',{s:15,c:'#9ff3c0'}):''}${wl?`<rect x="${X+18}" y="${Y+16}" width="54" height="44" rx="4" fill="#3a3430" stroke="#5a5048" stroke-width="2"/><circle cx="${X+45}" cy="${Y+38}" r="12" fill="none" stroke="#6a6058" stroke-width="3"/>`:''}</g>`}
   return u+U.person(75+g.px*90+45,268+g.py*76+66,.34,U.GOLD)}},
 // Usta 8 · Zehir: kadeh yeşil yanınca panzehiri kap; kırmızıda bekle.
 refleks:{n:'Panzehir',r:'Kadeh <b>yeşil</b> yanınca hemen <b>Kap!</b>a bas. Kırmızıda ve erken basma! 5 tur.',
  init:()=>({t:0,ph:'bekle',w:1.2+rnd()*1.3,ok:0,need:5}),
  tick(g,dt){g.w-=dt;if(g.w>0)return;if(g.ph==='bekle'){g.ph=rnd()<.3&&g.ok>0?'kirmizi':'yesil';g.w=g.ph==='yesil'?Math.max(.5,.85-g.ok*.07):.9}else if(g.ph==='yesil')return 'lose';else{g.ph='bekle';g.w=.8+rnd()*1.2}},
  tap(g){if(g.ph==='yesil'){g.ok++;E.SFX.tone(700+g.ok*60,.1,'triangle',.06);if(g.ok>=g.need)return 'win';g.ph='bekle';g.w=1+rnd()*1.4}else return 'lose'},
  draw(g){const c={bekle:'#3a3a44',yesil:'#4ae07a',kirmizi:'#e04a3a'}[g.ph];let u=BAR(g.ok/g.need,'#9ff3c0')+T(300,252,`Tur ${Math.min(g.ok+1,g.need)}/${g.need}`,{s:17});
   u+=`<path d="M230 330 H370 L350 470 Q300 500 250 470Z" fill="${c}" opacity=".85" stroke="#e8dcc0" stroke-width="4"/><path d="M300 490 V600 M250 610 H350" stroke="#e8dcc0" stroke-width="8" stroke-linecap="round"/>${g.ph!=='bekle'?`<circle cx="300" cy="410" r="${120+10*Math.sin(g.t*20)}" fill="${c}" opacity=".18"/>`:''}`;
   return u+T(300,660,g.ph==='bekle'?'Bekle…':g.ph==='yesil'?'ŞİMDİ!':'Dokunma!',{s:24,c})+BTN(170,700,260,80,'Kap!','k',g.ph==='yesil'?'#1a4a2a':'#2a2218')}},
 // Usta 9 · Gece treni: vagonların üstünde koş; köprüde eğil, boşlukta zıpla.
 tren:{n:'Tren damında',r:'<b>Köprü</b> gelince <b>Eğil</b>, <b>boşluk</b> gelince <b>Zıpla</b>! 8 engeli geç.',
  init:()=>({t:0,o:[],sp:1,n:0,need:8,a:null,at:0}),
  tick(g,dt){g.t+=dt;if(g.at>0){g.at-=dt;if(g.at<=0)g.a=null}g.sp-=dt;if(g.sp<=0&&g.o.length<2){g.o.push({x:680,k:rnd()<.5?'kopru':'bosluk'});g.sp=1.2+rnd()*.6-g.n*.04}
   const v=290+g.n*12;for(const o of g.o){const px=o.x;o.x-=v*dt;if(px>160&&o.x<=160){if((o.k==='kopru'&&g.a!=='egil')||(o.k==='bosluk'&&g.a!=='zipla'))return 'lose';g.n++;E.SFX.tone(500+g.n*40,.08,'triangle',.05);if(g.n>=g.need)return 'win'}}g.o=g.o.filter(o=>o.x>-80)},
  tap(g,a){g.a=a==='e'?'egil':'zipla';g.at=.6;E.SFX.tone(a==='e'?260:520,.06,'triangle',.04)},
  draw(g){let u=BAR(g.n/g.need,'#9ff3c0')+T(300,252,`Geçilen ${g.n}/${g.need}`,{s:17});
   u+=`<rect x="0" y="560" width="600" height="40" fill="#2a2a30"/>`+[0,1,2,3,4].map(i=>`<rect x="${((i*150-g.t*290)%750+750)%750-75}" y="600" width="10" height="40" fill="#14141a"/>`).join('');
   for(const o of g.o)u+=o.k==='kopru'?`<rect x="${o.x-40}" y="300" width="80" height="180" fill="#3a2a20"/><rect x="${o.x-70}" y="290" width="140" height="22" fill="#5a4030"/>`:`<rect x="${o.x-45}" y="555" width="90" height="50" fill="#04060a"/>`;
   const py=g.a==='zipla'?470:560,s=g.a==='egil'?.3:.5;u+=U.person(150,py,s,U.GOLD);
   return u+BTN(50,700,230,80,'Eğil','e')+BTN(320,700,230,80,'Zıpla','z')}},
 // Usta 10 · Fener kulesi: fenerin ritmini yakala.
 ritim:{n:'Fenerin kalbi',r:'Halka <b>ortadaki çembere</b> oturunca <b>Yak</b>\'a bas. 6 kez tuttur!',
  init:()=>({t:0,r:200,ok:0,need:6,miss:0,dur:1.3,fl:0}),
  tick(g,dt){g.t+=dt;g.fl=Math.max(0,g.fl-dt);g.r-=(200/g.dur)*dt;if(g.r<34){g.miss++;E.SFX.bad();if(g.miss>=2)return 'lose';g.r=200}},
  tap(g){if(Math.abs(g.r-70)<16){g.ok++;g.fl=.3;E.SFX.tone(500+g.ok*70,.12,'sine',.07);if(g.ok>=g.need)return 'win';g.r=200;g.dur=Math.max(.8,g.dur-.08)}else{g.miss++;E.SFX.bad();g.r=200;if(g.miss>=2)return 'lose'}},
  draw(g){let u=BAR(g.ok/g.need,'#9ff3c0')+T(300,252,`Tutturulan ${g.ok}/${g.need} · Iska ${g.miss}/2`,{s:17});
   u+=`<circle cx="300" cy="470" r="70" fill="${g.fl?'#ffe08a':'#ffcf6b22'}" stroke="${U.GOLD}" stroke-width="6"/><circle cx="300" cy="470" r="${g.r.toFixed(1)}" fill="none" stroke="#e8dcc0" stroke-width="5"/><path d="M286 440 H314 L318 500 H282Z" fill="${U.INK}"/>`;
   return u+BTN(170,700,260,80,'Yak','y')}}};
U.GATES=GATES;
document.addEventListener('pointerdown',e=>{const t=e.target.closest&&e.target.closest('[data-gt]');if(!t)return;const sv=document.getElementById('svg');let x=0,y=0;try{const p=sv.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(sv.getScreenCTM().inverse());x=q.x;y=q.y}catch(_){}
 if(t.dataset.gt==='start'){e.preventDefault();return E.S&&EK.CASES[E.S.case]&&EK.CASES[E.S.case].actions.gst()}if(U._g){e.preventDefault();U._g.tap(t.dataset.gt,x,y)}});
// def: {PL:[[k,ad],…4], HN, zones:[{t,art},{t,art},{t,art}], crea, title, intro, T, HL, hideMsg}
U.make=def=>{const M=U.MARK[def.mark]||U.arch,PL=def.PL,keys=PL.map(l=>l[0]),sc=def.scenes,map=sc.map,mapArt=map.art,mapHid=map.hid||(()=>[]);
 const pages=()=>U.qs()?3:2,pg=()=>Math.min(S().st.pg||0,pages()-1);
 const POS=[[[170,330],[430,560]],[[430,330],[170,560]]];
 map.art=()=>`<rect width="600" height="800" fill="url(#sky)"/>`+def.zones[pg()].art();
 map.hid=()=>mapHid().filter(h=>(h.pg||0)===pg());
 map.ui=()=>{const s=S(),p=pg(),z=def.zones[p];let u=`<rect x="150" y="196" width="300" height="38" rx="19" fill="#1a1410d0" stroke="${U.GOLD}"/><text x="300" y="221" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="16" fill="${U.PARCH}">${p+1}/${pages()} · ${z.t}</text>`;
  if(p<2){const [a,b]=POS[p],A=PL[p*2],B=PL[p*2+1];u+=`<path d="M${a[0]} ${a[1]+90} Q${(a[0]+b[0])/2+60} ${(a[1]+b[1])/2} ${b[0]} ${b[1]-80}" stroke="${U.PARCH}" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round" fill="none" opacity=".6"/>`;
   [[A,a],[B,b]].forEach(([[k,n],[x,y]])=>u+=M('yolto:'+k,n,x,y,s.done[k],!s.done[k]))}
  else u+=M('yolto:__h',def.HN[P().hide],300,450,s.done.final,!s.done.final);
  const ar=(x,d,on)=>on?`<g data-k="pg:${d}" style="cursor:pointer"><rect x="${d>0?x-70:x}" y="330" width="70" height="140" fill="transparent"/><path d="M${x} 340 Q${x+(d>0?-50:50)} 400 ${x} 460" fill="${U.PARCH}" opacity=".92" stroke="#6a5a44" stroke-width="2"/><text x="${x+(d>0?-20:20)}" y="412" text-anchor="middle" font-family="Inter" font-weight="900" font-size="30" fill="${U.INK}">${d>0?'›':'‹'}</text></g>`:'';
  u+=ar(600,1,p<pages()-1)+ar(0,-1,p>0);
  u+=rng(0,pages()).map(i=>`<circle cx="${300+(i-(pages()-1)/2)*22}" cy="248" r="5" fill="${i===p?U.GOLD:'#ffffff55'}"/>`).join('');
  if(U.qs()&&p<2)u+=`<text x="300" y="770" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${U.GOLD}">Son sayfa açıldı ›</text>`;return u};
 // kapı sahnesi (gizli yere girmeden önceki aksiyon anı)
 const GD=GATES[def.gate]||GATES.yakala;let G=null,RAF=0;
 const redraw=()=>{const el=document.getElementById('gatel');if(el&&G)el.innerHTML=GD.draw(G)};
 const loop=()=>{cancelAnimationFrame(RAF);let last=performance.now();const f=now=>{if(!G||G.over||S().scene!=='kapi')return;const dt=Math.min(.05,(now-last)/1000);last=now;
  if(document.getElementById('ov').hidden&&!document.body.classList.contains('touring')){const r=GD.tick(G,dt);if(r)return gend(r);redraw()}RAF=requestAnimationFrame(f)};RAF=requestAnimationFrame(f)};
 const gend=r=>{if(!G||G.over)return;G.over=1;cancelAnimationFrame(RAF);const s=S(),st=s.st;U._g=null;
  if(r==='win'){st.yp.__h=1;E.SFX.good();E.toast('Başardın!');setTimeout(()=>S().scene==='kapi'&&def.onHide(),700);return}
  st.gf=(st.gf||0)+1;U.jump(def.crea);E.pts(-U.PEN,300,450);s.oil=Math.max(0,s.oil-8);G=null;setTimeout(()=>{E.toast('Olmadı! Yeniden dene.');E.render()},800)};
 def.gateWin=()=>{if(!G)A.gst();gend('win')};
 sc.kapi={dark:GD.lamp?.5:0,sky:map.sky.map(c=>c),sound:()=>({drone:[73.4,110],ev:[['creak',4,8]]}),
  art:()=>`<rect width="600" height="800" fill="url(#sky)"/><path d="M0 300 Q120 250 220 290 T420 280 T600 300 V800 H0Z" fill="${def.ground||'#0a0c10'}" opacity=".85"/>`,
  ui:()=>{const name=def.HN[P().hide];let u=`<rect x="120" y="150" width="360" height="40" rx="20" fill="#1a1410d0" stroke="${U.GOLD}"/>${T(300,177,GD.n+' · '+name,{s:16,f:'Cinzel,serif',w:700})}`;
   if(!G)return u+`<foreignObject x="70" y="300" width="460" height="160"><div xmlns="http://www.w3.org/1999/xhtml" style="font:600 20px/1.45 Inter,sans-serif;color:${U.PARCH};text-align:center">${GD.r}</div></foreignObject>`+BTN(170,520,260,84,'Başla','start','#3a2a10');
   return u+`<g id="gatel">${GD.draw(G)}</g>`},
  onLamp:(lx,ly)=>{if(G){G.lx=lx;G.ly=ly}},
  panel:()=>{const st=S().st;return `<h2>${GD.n}</h2><p>${GD.r}</p>${(st.gf||0)>=2&&!G?`<p class="muted">Zorlandın mı? Kolay geçebilirsin (−50 puan).</p>`:''}<div class="row">${G?'':'<button class="btn pri" data-k="gst">Başla</button>'}${(st.gf||0)>=2&&!G?'<button class="btn" data-k="gskip">Kolay geç</button>':''}<button class="btn" data-k="go:map">Haritaya dön</button></div>`}};
 // eylemler
 const A=def.actions;def.onHide=def.onHide||(()=>A.hideout());
 A.pg=d=>{const st=S().st;st.pg=Math.max(0,Math.min(pages()-1,pg()+ +d));E.SFX.page();K.entry('pagein'+(+d<0?' back':''),800);E.render()};
 A.yolto=k=>{const s=S(),st=s.st;if(k!=='__h')return E.go(k);if(!U.qs())return;if(s.done.final||st.yp.__h)return def.onHide();G=null;E.go('kapi')};
 A.gst=()=>{G=GD.init();G.lx=300;G.ly=450;U._g={get g(){return G},tap:(a,x,y)=>{if(!G||G.over)return;const r=GD.tap(G,a,x,y);if(r)gend(r);else redraw()}};E.renderUI();E.panel();loop()};
 A.gskip=()=>{E.pts(-50,300,400);G=G||GD.init();gend('win')};
 def.hints.kapi=()=>GD.r.replace(/<[^>]+>/g,'');
 // üretim ve durum
 const fr=def.freshState;def.freshState=o=>({...fr(o),pg:0,yp:{},gf:0});
 const fx=def.fixState;def.fixState=s=>{fx&&fx(s);const st=s.st;if(st.pg==null)Object.assign(st,{pg:0});st.yp=st.yp||{}};
 def.onEnter=n=>{if(n==='map')return;if(n==='kapi')K.entry('fogin',1200);else K.entry('doorin',1200)};
 def.pathPar=1;
 return def};
})();
