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
 return `<h2>${title}</h2><p>${t}</p><p class="muted">Atlası sağ ve sol kenardan çevir. İlk gidişte her yere bir patikadan varılır; tuzaklara dikkat.</p><p class="muted">${n}/${PL.length} istasyon · Kanıt kartı: ${Object.keys(s.cards).length}</p><div class="row">${K.talkRow(T)}</div><div class="row" style="margin-top:8px"><button class="btn amb" data-k="board">Panoyu aç</button><button class="btn" data-k="book">Defteri aç</button>${s.oil<70?`<button class="btn" data-k="refill"${s.ff<1?' disabled':''}>Yağ doldur (1 ateş böceği)</button>`:''}</div>`};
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
// Harita sayfalara bölünür (sayfa çevirerek gezilir). Bir istasyona ilk kez gidilirken önce patikadan geçilir:
// her sırada üç taş var, biri güvenli. Patikanın kuralı koda göre değişir (iz, sayı, hafıza, ek). Tuzağa basınca
// ekranı bir yaratık kaplar, −25 puan, fener yağı azalır ve patikanın başına dönülür.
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
const SYM=['☾','✶','▲','●','◆','✚','♥'];
const EKW=[['kitaplar','kitapler','kitablar'],['ağaca','ağaçe','ağaça'],['evlerde','evlarda','evlerda'],['gözlükçü','gözlükcü','gözlükçi'],['dağlarda','dağlerde','dağlarde'],['sokağa','sokaka','sokağe'],['köprüden','köprüdan','köprüten'],['kapıyı','kapıyi','kapıı'],
 ['yolcular','yolculer','yolcülar'],['çiçekçi','çiçekci','çiçekçı'],['denizde','denizda','denizte'],['kitabı','kitapı','kitabi'],['geliyor','geliyür','gelıyor'],['okulda','okulde','okulta'],['balıkçı','balıkcı','balıkçi'],['kuşlar','kuşler','kuşlır'],['taşta','taşda','taşte'],['güneşte','güneşta','güneşde']];
const PTY={iz:'Çizme izleri',sayi:'Sayılı taşlar',hafiza:'Tabela',ek:'Yazılı taşlar'};
function mkPath(R,type,n){const safe=[R.int(3)];for(let i=1;i<n;i++){const c=safe[i-1],nx=[c-1,c,c+1].filter(x=>x>=0&&x<3);safe.push(R.pick(nx))}const p={type,safe,cells:[]};
 if(type==='iz'){p.cells=safe.map(c=>{const pw=R.pick([0,1,2].filter(x=>x!==c));return [0,1,2].map(x=>x===c?'boot':x===pw?'paw':'')})}
 else if(type==='sayi'){const k=R.int(3);let a,f,txt;if(k===0){a=2+R.int(9);const d=3+R.int(6);f=i=>a+d*i;txt=`İlk taş ${a}. Her adımda ${d} ekle.`}else if(k===1){a=40+R.int(40);const d=3+R.int(5);f=i=>a-d*i;txt=`İlk taş ${a}. Her adımda ${d} çıkar.`}else{a=1+R.int(3);f=i=>a*2**i;txt=`İlk taş ${a}. Her adımda iki katına çık.`}
  p.txt=txt;p.cells=safe.map((c,i)=>{const v=f(i),pool=R.shuffle([...new Set([v+1,v-1,v+2,v-2,f(i+1),i?f(i-1):v+3].filter(x=>x!==v&&x>0))]);const w=[pool[0],pool[1]];return [0,1,2].map(x=>x===c?v:w.pop())})}
 else if(type==='hafiza'){const seq=safe.map(()=>R.pick(SYM));p.seq=seq;p.cells=safe.map((c,i)=>{const o=R.shuffle(SYM.filter(x=>x!==seq[i])).slice(0,2);return [0,1,2].map(x=>x===c?seq[i]:o.pop())})}
 else {const ws=R.shuffle(EKW).slice(0,n);p.cells=safe.map((c,i)=>{const wr=R.shuffle(ws[i].slice(1));return [0,1,2].map(x=>x===c?ws[i][0]:wr.pop())})}
 return p}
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
 // patika sahnesi
 const ROWS=k=>k==='__h'?(def.rows||5)+2:(def.rows||5),X=[150,300,450];
 const rowY=(k,i)=>{const n=ROWS(k),top=410,bot=708;return bot-(bot-top)*i/(n-1)};
 const cur=()=>P().pt[S().st.yk];
 sc.yol={dark:Math.min(.6,(map.dark||.4)+.22),sky:map.sky.map(c=>c),sound:()=>({drone:[73.4,110],ev:[['creak',4,8],['drip',3,6]]}),
  art:()=>`<rect width="600" height="800" fill="url(#sky)"/><path d="M0 300 Q120 250 220 290 T420 280 T600 300 V800 H0Z" fill="${def.ground||'#0a0c10'}"/>${rng(0,9).map(i=>`<path d="M${i*70-10} 800 L${i*70+20} ${560+(i*37)%90} L${i*70+50} 800Z" fill="#06080c"/>`).join('')}<path d="M240 800 Q300 520 300 300" stroke="#1a1c22" stroke-width="160" fill="none" opacity=".7"/>`,
  ui:()=>{const s=S(),st=s.st,k=st.yk,p=cur(),n=ROWS(k),showing=p.type==='hafiza'&&Date.now()<(st.ysh||0);let u='';
   const name=k==='__h'?def.HN[P().hide]:PL.find(l=>l[0]===k)[1];u+=M('',name,300,282,false,true).replace('data-k=""','');
   for(let i=0;i<n;i++){const y=rowY(k,i);for(let c=0;c<3;c++){const x=X[c],tr=st.ytr.includes(i+':'+c),here=st.yr===i&&st.yc===c,reach=!showing&&st.yr===i-1&&(i===0||Math.abs(c-st.yc)<=1);
     u+=`<g ${reach?`data-k="ys:${i}:${c}" style="cursor:pointer"`:''}><ellipse cx="${x}" cy="${y}" rx="64" ry="${n>7?15:n>5?20:26}" fill="${tr?'#3a1414':here?'#4a5a3a':'#2c2a26'}" stroke="${reach?'#e8dcc0':'#5a5448'}" stroke-width="${reach?2.5:1.5}" ${reach?'':'opacity=".85"'}/>`;
     const v=p.cells[i][c];
     if(tr)u+=`<path d="M${x-22} ${y-10} L${x+22} ${y+10} M${x+22} ${y-10} L${x-22} ${y+10}" stroke="#ff6a5a" stroke-width="5"/>`;
     else if(p.type==='iz'){if(v)u+=`<g data-fp="${x},${y}" opacity="0">${v==='boot'?`<path d="M${x-18} ${y+6} q-4 -16 4 -18 q6 2 4 18Z M${x+8} ${y-2} q-4 -16 4 -18 q6 2 4 18Z" fill="#d8c8a0"/>`:`${[[-14,0],[-4,-8],[8,-8],[16,0]].map(([a,b])=>`<circle cx="${x+a}" cy="${y+b-4}" r="4" fill="#d8a0a0"/>`).join('')}<ellipse cx="${x+1}" cy="${y+8}" rx="10" ry="7" fill="#d8a0a0"/>`}</g>`}
     else if(p.type==='hafiza')u+=`<text x="${x}" y="${y+11}" text-anchor="middle" font-size="30" fill="${U.PARCH}">${v}</text>`;
     else u+=`<text x="${x}" y="${y+8}" text-anchor="middle" font-family="${p.type==='ek'?'Georgia,serif':'Inter'}" font-weight="700" font-size="${p.type==='ek'?20:24}" fill="${U.PARCH}">${v}</text>`;
     if(here)u+=U.person(x,y-6,.42,U.GOLD);u+='</g>'}}
   if(st.yr<0)u+=U.person(300,790,.36,U.GOLD);
   if(showing)u+=`<rect x="60" y="360" width="480" height="150" rx="14" fill="#1a1410f0" stroke="${U.GOLD}" stroke-width="3"/><text x="300" y="398" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="18" fill="${U.GOLD}">Sırayı ezberle (alttan yukarı)</text><text x="300" y="470" text-anchor="middle" font-size="44" fill="${U.PARCH}" letter-spacing="10">${p.seq.join(' ')}</text>`;
   return u},
  onLamp:(lx,ly)=>{document.querySelectorAll('#ui [data-fp]').forEach(e=>{const [x,y]=e.dataset.fp.split(',').map(Number),d=Math.hypot(x-lx,y-ly);e.setAttribute('opacity',Math.max(0,Math.min(1,1-(d-25)/70)).toFixed(2))})},
  panel:()=>{const st=S().st,k=st.yk,p=cur(),name=k==='__h'?def.HN[P().hide]:PL.find(l=>l[0]===k)[1];
   const rule={iz:'Önden giden birinin <b>çizme izlerini</b> izle. İzler karanlıkta görünmez: fenerini taşların üstünde gezdir. Pençe izi olan taşa basma!',
    sayi:`Taşlarda sayılar var. Kural: <b>${p.txt}</b> Alttan başla.`,hafiza:'Girişte tabela bir sıra gösterir. <b>Alttan yukarı</b> o sıradaki simgelere bas. Unutursan tabelaya yeniden bak (başa dönersin).',
    ek:'Taşlarda kelimeler yazılı. Yalnız <b>doğru yazılmış</b> kelimeye bas: ses uyumuna ve sert-yumuşak ünsüzlere dikkat.'}[p.type];
   return `<h2>Patika · ${name}</h2><p>${rule}</p><p class="muted">Bir adımda önündeki ya da çaprazdaki taşa geçebilirsin. Tuzak: −${U.PEN} ve başa dönüş.</p><div class="row">${p.type==='hafiza'?'<button class="btn amb" data-k="ysee">Tabelaya bak</button>':''}${E.hintBtn('yol_'+k)}<button class="btn" data-k="go:map">Haritaya dön</button></div>`}};
 // eylemler
 const A=def.actions;def.onHide=def.onHide||(()=>A.hideout());
 A.pg=d=>{const st=S().st;st.pg=Math.max(0,Math.min(pages()-1,pg()+ +d));E.SFX.page();K.entry('pagein'+(+d<0?' back':''),800);E.render()};
 A.yolto=k=>{const s=S(),st=s.st;if(k==='__h'?!U.qs():false)return;const fin=()=>k==='__h'?def.onHide():E.go(k);
  if((k==='__h'?s.done.final:s.done[k])||st.yp[k])return fin();st.yk=k;st.yr=-1;st.yc=null;if(cur().type==='hafiza')st.ysh=Date.now()+3600;E.go('yol');if(cur().type==='hafiza')setTimeout(()=>S().scene==='yol'&&E.renderUI(),3700)};
 A.ysee=()=>{const st=S().st;st.yr=-1;st.yc=null;st.ysh=Date.now()+3600;E.renderUI();setTimeout(()=>S().scene==='yol'&&E.renderUI(),3700)};
 A.ys=b=>{const s=S(),st=s.st,[i,c]=b.split(':').map(Number),p=cur();if(st.yr!==i-1)return;
  if(p.safe[i]!==c){st.ytr.includes(i+':'+c)||st.ytr.push(i+':'+c);U.jump(def.crea);E.pts(-U.PEN,X[c],rowY(st.yk,i));s.oil=Math.max(0,s.oil-8);st.yr=-1;st.yc=null;setTimeout(()=>E.toast('Tuzak! Patikanın başına döndün.'),700);return E.render()}
  st.yr=i;st.yc=c;E.SFX.tone(260+i*50,.12,'triangle',.05);
  if(i===ROWS(st.yk)-1){const k=st.yk;st.yp[k]=1;E.SFX.good();E.renderUI();setTimeout(()=>{if(k==='__h')def.onHide();else{E.go(k)}},650);return}E.renderUI()};
 // ipuçları
 [...keys,'__h'].forEach(k=>def.hints['yol_'+k]=()=>{const st=S().st,p=P().pt[k],i=st.yk===k?st.yr+1:0;if(i>=p.safe.length)return 'Kapıya vardın.';const c=p.safe[i];return `Sıradaki güvenli taş: ${['soldaki','ortadaki','sağdaki'][c]} (${i+1}. sıra).${p.type==='hafiza'?` Sıra: ${p.seq.join(' ')}.`:''}`});
 // üretim ve durum
 const gen=def.generate;def.generate=R=>{const o=gen(R),R2=R;const ty=R2.shuffle(['iz','sayi','hafiza','ek']);o.pt={};keys.forEach((k,i)=>o.pt[k]=mkPath(R2,ty[i],ROWS(k)));o.pt.__h=mkPath(R2,R2.pick(['iz','sayi','hafiza','ek']),ROWS('__h'));return o};
 const fr=def.freshState;def.freshState=o=>({...fr(o),pg:0,yk:null,yr:-1,yc:null,yp:{},ytr:[],ysh:0});
 const fx=def.fixState;def.fixState=s=>{fx&&fx(s);const st=s.st;if(st.pg==null)Object.assign(st,{pg:0,yk:null,yr:-1,yc:null,yp:{},ytr:[],ysh:0})};
 def.onEnter=n=>{if(n==='map')return;if(n==='yol')K.entry('fogin',1200);else K.entry('doorin',1200)};
 def.pathPar=3;
 return def};
})();
