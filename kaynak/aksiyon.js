// Aksiyon anları: Kalfa ve Usta vakalarında bir kez oynanan kısa, hareketli oyunlar.
// Usta dosyalarında saklanma yerinden önce (kapı), Kalfa vakalarında final yerinden önce oynanır.
// Kaybedince yeniden denenir; iki kayıptan sonra "Kolay geç" çıkar. Her vakanın oyunu farklıdır.
(()=>{
const E=EK,S=()=>E.S;
const AK=EK.ak={};
const U={INK:'#1c2430',PARCH:'#f6efe0',GOLD:'#d8a840'};
U.person=(x,y,s=1,glow,head='',F=U.INK)=>{const st=`stroke="${glow||'#e8dcc0'}" stroke-width="1.2"`;return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-26 0 Q-32 -60 -14 -84 Q0 -94 14 -84 Q32 -60 26 0Z" fill="${F}" ${st}/><circle cx="0" cy="-100" r="15" fill="${F}" ${st}/>${head}</g>`};
AK.person=U.person;
// ================= Usta kapıları (her dosyaya bir tane) =================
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
// ---------- Kalfa vakalarının aksiyon anları (z: zorluk çarpanı; kolay .8, normal 1, usta 1.15) ----------
const WOLF=(x,y,s,face)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-60 20 Q-70 -20 -30 -30 L-10 -60 L0 -34 L20 -60 L30 -28 Q70 -20 64 20 Q40 40 0 36 Q-40 40 -60 20Z" fill="#0c1018" stroke="#8ab0d0" stroke-width="3"/>${face?'<circle cx="-16" cy="-8" r="7" fill="#ff4a3a"/><circle cx="16" cy="-8" r="7" fill="#ff4a3a"/><circle cx="0" cy="0" r="70" fill="#ff4a3a" opacity=".12"/>':'<path d="M-30 -10 Q0 4 30 -10" stroke="#8ab0d0" stroke-width="3" fill="none"/>'}</g>`;
Object.assign(GATES,{
 // Kalfa 1 · Değirmen yolu: kurt arkasını dönünce koş, bakınca dur.
 kurt:{n:'Kurdun gölgesi',r:'Kurt arkasını dönünce <b>İlerle</b>\'ye bas. Kurt bakınca <b>dur!</b>',
  init:z=>({t:0,pos:0,need:22,st:'away',w:1.6,z,lim:30}),
  tick(g,dt){g.t+=dt;if(g.t>=g.lim)return 'lose';g.w-=dt;if(g.w>0)return;if(g.st==='away'){g.st='warn';g.w=.65/g.z}else if(g.st==='warn'){g.st='look';g.w=1+rnd()*.9}else{g.st='away';g.w=(1.1+rnd()*1.5)/g.z}},
  tap(g){if(g.st==='look'){return 'lose'}g.pos++;E.SFX.tone(260+g.pos*25,.05,'triangle',.04);if(g.pos>=g.need)return 'win'},
  draw(g){const px=90+g.pos/g.need*360,msg={away:'Koş!',warn:'Dikkat…',look:'DUR!'}[g.st],c={away:'#9ff3c0',warn:U.GOLD,look:'#ff6a5a'}[g.st];
   let u=BAR(g.pos/g.need,'#9ff3c0')+T(300,252,`Değirmene ${g.need-g.pos} adım`,{s:17});
   u+=`<path d="M40 640 Q300 600 560 640" stroke="#3a3428" stroke-width="40" fill="none"/>${[0,1,2].map(i=>`<path d="M${80+i*170} 600 l20 -90 l20 90Z" fill="#0d1c36"/>`).join('')}`;
   u+=`<g transform="${g.st==='away'?'translate(1000,0) scale(-1,1)':''}">${WOLF(g.st==='away'?500:500,400,1,g.st==='look')}</g>${g.st==='warn'?T(500,340,'!',{s:46,c:U.GOLD}):''}`;
   return u+U.person(px,630,.42,U.GOLD)+T(300,690,msg,{s:26,c})+BTN(170,712,260,74,'İlerle','i',g.st==='look'?'#4a1a1a':'#2a2218')}},
 // Kalfa 2 · Taşkın: su yükselirken merdivenden tırman; ip sallanınca bekle.
 tirman:{n:'Taşkın',r:'Su yükseliyor! <b>Tırman</b>\'a hızlı hızlı bas. İp <b>kırmızı</b> sallanınca bekle!',
  init:z=>({t:0,h:12,w:0,sh:0,sw:1.8,z}),
  tick(g,dt){g.t+=dt;g.w+=(5.2+g.t*.18)*g.z*dt;if(g.sh>0){g.sh-=dt;if(g.sh<=0)g.sw=1.2+rnd()*1.6}else{g.sw-=dt;if(g.sw<=0)g.sh=.75}if(g.w>=g.h)return 'lose'},
  tap(g){if(g.sh>0){g.h=Math.max(0,g.h-9);E.SFX.bad();return}g.h+=3.4;E.SFX.tone(300+g.h*4,.04,'triangle',.04);if(g.h>=100)return 'win'},
  draw(g){const Y=v=>690-v*4.1;let u=BAR(g.h/100,'#9ff3c0')+T(300,252,g.sh>0?'İp sallanıyor! Bekle!':'Tırman!',{s:18,c:g.sh>0?'#ff6a5a':U.PARCH});
   u+=`<path d="M300 270 V700" stroke="${g.sh>0?'#ff6a5a':'#c8a878'}" stroke-width="6" ${g.sh>0?`transform="rotate(${(Math.sin(g.t*40)*3).toFixed(1)} 300 270)"`:''}/>`+[0,1,2,3,4,5,6,7,8,9].map(i=>`<path d="M282 ${290+i*42} H318" stroke="#8a6a4a" stroke-width="4"/>`).join('');
   u+=`<rect x="0" y="${Y(g.w).toFixed(0)}" width="600" height="${(800-Y(g.w)).toFixed(0)}" fill="#2f6f9a" opacity=".75"/><path d="M0 ${Y(g.w).toFixed(0)} q50 -10 100 0 t100 0 t100 0 t100 0 t100 0 t100 0" stroke="#9fd8ff" stroke-width="3" fill="none"/>`;
   return u+U.person(300,Y(g.h)+10,.36,U.GOLD)+BTN(170,712,260,74,'Tırman','c',g.sh>0?'#4a1a1a':'#2a2218')}},
 // Kalfa 3 · Harf hırsızının izi: izler belirip kayboluyor, sırayla dokun.
 izsur:{n:'Hırsızın izi',r:'Hırsızın izleri belirip kayboluyor. <b>Her izi kaybolmadan</b> dokun! 10 iz.',
  init:z=>({t:0,n:0,need:10,miss:0,f:null,z}),
  tick(g,dt){g.t+=dt;if(!g.f){g.f={x:90+rnd()*420,y:300+rnd()*380,l:Math.max(.75,1.35-g.n*.05)/g.z}}else{g.f.l-=dt;if(g.f.l<=0){g.f=null;g.miss++;E.SFX.bad();if(g.miss>=2)return 'lose'}}},
  tap(g,a,x,y){if(!g.f)return;if(Math.hypot(g.f.x-x,g.f.y-y)<58){g.f=null;g.n++;E.SFX.tone(500+g.n*40,.08,'triangle',.05);if(g.n>=g.need)return 'win'}},
  draw(g){let u=`<rect data-gt="p" x="0" y="270" width="600" height="430" fill="transparent"/>`+BAR(g.n/g.need,'#9ff3c0')+T(300,252,`İz ${g.n}/${g.need} · Kaçan ${g.miss}/2`,{s:17});
   u+=`<g opacity=".5">${U.person(560-g.n*20,330,.35,'#5a6a7a')}</g>`;
   if(g.f){const o=cl(g.f.l*1.4,0,1);u+=`<g pointer-events="none" opacity="${o.toFixed(2)}"><circle cx="${g.f.x}" cy="${g.f.y}" r="46" fill="${U.GOLD}" opacity=".15"/><path d="M${g.f.x-18} ${g.f.y+10} q-5 -22 5 -26 q8 3 5 26Z M${g.f.x+8} ${g.f.y} q-5 -22 5 -26 q8 3 5 26Z" fill="#e8d8b0"/></g>`}
   return u}},
 // Kalfa 4 · Gölge tiyatrosu: perdedeki gölgeyi veren kuklayı çabuk seç.
 golge:{n:'Perdedeki gölge',r:'Perdede bir gölge belirince <b>aynı kuklayı</b> hızlı seç! 6 tur.',
  init:z=>({t:0,ok:0,need:6,miss:0,w:0,sh:null,op:[],z}),
  tick(g,dt){g.t+=dt;if(!g.sh){g.w-=dt;if(g.w<=0){const S4=['fes','sapka','tac','sakal'],sh=S4[Math.floor(rnd()*4)],op=[sh,...S4.filter(x=>x!==sh).sort(()=>rnd()-.5).slice(0,2)].sort(()=>rnd()-.5);g.sh=sh;g.op=op;g.l=Math.max(1.1,2-g.ok*.15)/g.z}}else{g.l-=dt;if(g.l<=0){g.sh=null;g.w=.6;g.miss++;E.SFX.bad();if(g.miss>=2)return 'lose'}}},
  tap(g,a){if(!g.sh)return;if(g.op[+a]===g.sh){g.ok++;g.sh=null;g.w=.5;E.SFX.tone(600+g.ok*60,.1,'triangle',.06);if(g.ok>=g.need)return 'win'}else{g.sh=null;g.w=.6;g.miss++;E.SFX.bad();if(g.miss>=2)return 'lose'}},
  draw(g){const P_=(k,x,y,s,c)=>{const hat={fes:`<rect x="-14" y="-58" width="28" height="22" fill="${c}"/>`,sapka:`<path d="M-30 -36 H30 M-16 -36 V-60 H16 V-36" stroke="${c}" stroke-width="8" fill="${c}"/>`,tac:`<path d="M-20 -36 L-20 -58 L-8 -46 L0 -62 L8 -46 L20 -58 L20 -36Z" fill="${c}"/>`,sakal:`<path d="M-16 6 Q0 44 16 6Z" fill="${c}"/>`}[k];return `<g transform="translate(${x},${y}) scale(${s})"><circle r="24" cy="-14" fill="${c}"/><path d="M-24 10 Q0 30 24 10 L30 60 H-30Z" fill="${c}"/>${hat}</g>`};
   let u=BAR(g.ok/g.need,'#9ff3c0')+T(300,252,`Tur ${Math.min(g.ok+1,g.need)}/${g.need} · Hata ${g.miss}/2`,{s:17});
   u+=`<rect x="110" y="280" width="380" height="250" rx="6" fill="#f4e2b8"/><rect x="110" y="280" width="380" height="250" rx="6" fill="none" stroke="#7a3a2a" stroke-width="10"/>`;
   if(g.sh)u+=P_(g.sh,300,440,1.6,'#1a1410');
   g.op.forEach((k,i)=>u+=`<g data-gt="${i}" style="cursor:pointer"><rect x="${40+i*180}" y="580" width="160" height="200" rx="14" fill="#2a2218" stroke="${U.GOLD}" stroke-width="3"/>${g.sh?P_(k,120+i*180,690,1,'#c89a5a'):''}</g>`);return u}},
 // Kalfa 5 · Donmuş göl: buz çatlıyor, kırılmadan yan buza atla.
 buz:{n:'Çatlayan buz',r:'Buz çatlıyor! Üstündeki buz <b>kırılmadan</b> yanındaki sağlam buza atla. 14 saniye dayan.',
  init:z=>({t:0,lim:14,p:4,c:Array(9).fill(0),k:.9,z}),
  tick(g,dt){g.t+=dt;if(g.t>=g.lim)return 'win';g.k-=dt;if(g.k<=0&&g.c.filter(v=>v>0).length<4){g.k=Math.max(.55,.85-g.t*.02)/g.z;const fr=[...Array(9).keys()].filter(i=>g.c[i]===0);const pick=rnd()<.45&&g.c[g.p]===0?g.p:fr[Math.floor(rnd()*fr.length)];if(pick!=null)g.c[pick]=.001}
   for(let i=0;i<9;i++){if(g.c[i]>0){g.c[i]+=dt;if(g.c[i]>=1.1+1.7)g.c[i]=0}}if(g.c[g.p]>=1.1)return 'lose'},
  tap(g,a){const i=+a,r=Math.floor(i/3),c=i%3,pr=Math.floor(g.p/3),pc=g.p%3;if(i===g.p||Math.max(Math.abs(r-pr),Math.abs(c-pc))>1||g.c[i]>=1.1)return;g.p=i;E.SFX.tone(420,.05,'triangle',.04)},
  draw(g){let u=BAR(g.t/g.lim,'#9ff3c0')+T(300,252,`Dayan: ${Math.max(0,g.lim-g.t).toFixed(1)} sn`,{s:17});
   for(let i=0;i<9;i++){const x=90+(i%3)*145,y=290+Math.floor(i/3)*140,v=g.c[i],br=v>=1.1;
    u+=`<g data-gt="${i}" style="cursor:pointer"><rect x="${x}" y="${y}" width="130" height="125" rx="16" fill="${br?'#0a2a44':'#cfe8f6'}" stroke="${br?'#2f6f9a':'#ffffff'}" stroke-width="3" opacity="${br?1:.92}"/>${v>0&&!br?`<path d="M${x+20} ${y+30} L${x+60} ${y+62} L${x+46} ${y+90} M${x+60} ${y+62} L${x+104} ${y+48} M${x+60} ${y+62} L${x+90} ${y+104}" stroke="#2a4a6a" stroke-width="${(1+v*4).toFixed(1)}" fill="none"/>`:''}</g>`}
   const px=90+(g.p%3)*145+65,py=290+Math.floor(g.p/3)*140+110;return u+U.person(px,py,.36,U.GOLD)}},
 // Kalfa 6 · Sisli fener: kaçakçıların ışık işaretlerini fenerle yakala.
 isaret:{n:'Kaçakçı işaretleri',r:'Denizde ışıklar yanıp sönüyor. <b>Fenerini ışığın üstüne</b> götür! 6 işaret.',lamp:1,
  init:z=>({t:0,n:0,need:6,miss:0,s:null,w:.6,z}),
  tick(g,dt){g.t+=dt;if(!g.s){g.w-=dt;if(g.w<=0)g.s={x:80+rnd()*440,y:320+rnd()*330,l:Math.max(1.5,2.3-g.n*.12)/g.z,d:0}}else{g.s.l-=dt;if(Math.hypot((g.lx??300)-g.s.x,(g.ly??450)-g.s.y)<70){g.s.d+=dt;if(g.s.d>=.3){g.s=null;g.w=.5;g.n++;E.SFX.tone(600+g.n*50,.1,'triangle',.06);if(g.n>=g.need)return 'win'}}else if(g.s.l<=0){g.s=null;g.w=.6;g.miss++;E.SFX.bad();if(g.miss>=3)return 'lose'}}},
  tap(){},
  draw(g){let u=BAR(g.n/g.need,'#9ff3c0')+T(300,252,`Yakalanan ${g.n}/${g.need} · Kaçan ${g.miss}/3`,{s:17});
   u+=[0,1,2].map(i=>`<path d="M0 ${600+i*40} q75 -12 150 0 t150 0 t150 0 t150 0" stroke="#3a5a7a" stroke-width="3" fill="none" opacity=".6"/>`).join('');
   if(g.s){const on=Math.sin(g.t*14)>0;u+=`<circle cx="${g.s.x}" cy="${g.s.y}" r="${on?16:9}" fill="#ffe08a"/><circle cx="${g.s.x}" cy="${g.s.y}" r="40" fill="#ffe08a" opacity="${on?.25:.08}"/>${g.s.d>0?`<circle cx="${g.s.x}" cy="${g.s.y}" r="52" fill="none" stroke="#9ff3c0" stroke-width="4" stroke-dasharray="${(g.s.d/.3*327).toFixed(0)} 400"/>`:''}`}
   return u}},
 // Kalfa 7 · Kum fırtınası: rüzgâr hangi yönden gelirse o yöne tutun.
 ruzgar:{n:'Kum fırtınası',r:'Ok hangi yönü gösterirse <b>o düğmeye</b> hemen bas. Erken basma! 8 rüzgâr.',
  init:z=>({t:0,n:0,need:8,miss:0,d:null,w:1.2,z}),
  tick(g,dt){g.t+=dt;if(g.d==null){g.w-=dt;if(g.w<=0){g.d=Math.floor(rnd()*3);g.l=Math.max(.7,1.15-g.n*.05)/g.z}}else{g.l-=dt;if(g.l<=0){g.d=null;g.w=.7+rnd()*.9;g.miss++;E.SFX.bad();if(g.miss>=2)return 'lose'}}},
  tap(g,a){if(g.d!=null&&+a===g.d){g.n++;g.d=null;g.w=.6+rnd()*1;E.SFX.tone(500+g.n*40,.08,'triangle',.05);if(g.n>=g.need)return 'win';return}g.d=null;g.w=.8+rnd()*.8;g.miss++;E.SFX.bad();if(g.miss>=2)return 'lose'},
  draw(g){const AR=['M90 0 H-60 M-30 -34 L-70 0 L-30 34','M0 70 V-60 M-34 -26 L0 -66 L34 -26','M-90 0 H60 M30 -34 L70 0 L30 34'];
   let u=BAR(g.n/g.need,'#9ff3c0')+T(300,252,`Rüzgâr ${g.n}/${g.need} · Hata ${g.miss}/2`,{s:17});
   u+=[0,1,2,3,4,5].map(i=>`<path d="M${((i*130+g.t*(g.d!=null?600:120))%760)-80} ${320+i*55} h70" stroke="#e8c890" stroke-width="3" opacity=".35"/>`).join('');
   u+=g.d!=null?`<g transform="translate(300,480)"><circle r="110" fill="#d8a84022"/><path d="${AR[g.d]}" stroke="${U.GOLD}" stroke-width="16" stroke-linecap="round" fill="none"/></g>`:T(300,490,'Bekle…',{s:24,c:'#c8b89a'});
   return u+BTN(30,700,170,84,'◀','0')+BTN(215,700,170,84,'▲','1')+BTN(400,700,170,84,'▶','2')}},
 // Kalfa 8 · Cam sera: arılar çiçeğe gelmeden onları kov.
 ari:{n:'Arı sürüsü',r:'Arılar çiçeğe uçuyor! <b>Arılara dokunup</b> kov. Çiçeği 14 saniye koru.',
  init:z=>({t:0,lim:14,hp:3,b:[],sp:.4,id:0,z}),
  tick(g,dt){g.t+=dt;if(g.t>=g.lim)return 'win';g.sp-=dt;if(g.sp<=0){const a=rnd()*Math.PI*2;g.b.push({id:g.id++,x:300+Math.cos(a)*330,y:480+Math.sin(a)*260,v:(70+rnd()*45+g.t*3)*g.z});g.sp=Math.max(.35,.8-g.t*.03)}
   for(const b of g.b){const dx=300-b.x,dy=480-b.y,d=Math.hypot(dx,dy);if(d<44){b.gone=1;g.hp--;E.SFX.bad();if(g.hp<=0)return 'lose';continue}b.x+=dx/d*b.v*dt;b.y+=dy/d*b.v*dt}g.b=g.b.filter(b=>!b.gone)},
  tap(g,a,x,y){const b=g.b.find(b=>Math.hypot(b.x-x,b.y-y)<44);if(b){b.gone=1;g.b=g.b.filter(q=>!q.gone);E.SFX.tone(700,.05,'triangle',.04)}},
  draw(g){let u=`<rect data-gt="p" x="0" y="260" width="600" height="540" fill="transparent"/>`+BAR(g.t/g.lim,'#9ff3c0')+T(300,252,`Dayan: ${Math.max(0,g.lim-g.t).toFixed(1)} sn · Can ${'♥'.repeat(g.hp)}`,{s:17});
   u+=`<g pointer-events="none"><path d="M300 560 V500" stroke="#3a7a3a" stroke-width="6"/>${[0,1,2,3,4,5].map(i=>{const a=i/6*Math.PI*2;return `<ellipse cx="${300+Math.cos(a)*20}" cy="${480+Math.sin(a)*20}" rx="16" ry="10" transform="rotate(${i*60} ${300+Math.cos(a)*20} ${480+Math.sin(a)*20})" fill="#b8a0e8"/>`}).join('')}<circle cx="300" cy="480" r="12" fill="#ffe08a"/>`;
   u+=g.b.map(b=>`<g transform="translate(${b.x.toFixed(0)},${b.y.toFixed(0)})"><ellipse rx="13" ry="10" fill="#e8c040"/><path d="M-6 -9 V9 M2 -10 V10" stroke="#1a1410" stroke-width="3"/><ellipse cx="-4" cy="-14" rx="9" ry="6" fill="#ffffff" opacity=".6"/></g>`).join('')+'</g>';return u}},
 // Kalfa 9 · Ebru teknesi: damlayı yüzen halkanın tam ortasına bırak.
 damla:{n:'Son damla',r:'Damlalık gidip geliyor. Halka <b>altına gelince</b> Damlat\'a bas. 5 isabet.',
  init:z=>({t:0,n:0,need:5,miss:0,dr:null,ph:rnd()*6,z,lim:30}),
  tick(g,dt){g.t+=dt;if(g.t>=g.lim)return 'lose';const k=g.z*(1+g.n*.08);g.dx=300+200*Math.sin(g.t*1.6*k);g.tx=300+170*Math.sin(g.t*.9*k+g.ph);if(g.dr){g.dr.y+=520*dt;if(g.dr.y>=600){const hit=Math.abs(g.dr.x-g.tx)<38;g.dr=null;if(hit){g.n++;g.fl=.4;E.SFX.tone(600+g.n*60,.12,'sine',.07);if(g.n>=g.need)return 'win'}else{g.miss++;E.SFX.bad();if(g.miss>=3)return 'lose'}}}g.fl=Math.max(0,(g.fl||0)-dt)},
  tap(g){if(!g.dr)g.dr={x:g.dx,y:330}},
  draw(g){let u=BAR(g.n/g.need,'#9ff3c0')+T(300,252,`İsabet ${g.n}/${g.need} · Iska ${g.miss}/3`,{s:17});
   u+=`<rect x="40" y="580" width="520" height="90" rx="12" fill="#2a5a6a"/><ellipse cx="${(g.tx||300).toFixed(0)}" cy="610" rx="44" ry="14" fill="none" stroke="${g.fl?'#9ff3c0':U.GOLD}" stroke-width="5"/>`;
   u+=`<g transform="translate(${(g.dx||300).toFixed(0)},300)"><rect x="-10" y="-30" width="20" height="40" rx="4" fill="#e8dcc0"/><path d="M-4 10 V22 H4 V10" fill="#c83a5a"/></g>`;
   if(g.dr)u+=`<circle cx="${g.dr.x.toFixed(0)}" cy="${g.dr.y.toFixed(0)}" r="9" fill="#c83a5a"/>`;
   return u+BTN(170,700,260,80,'Damlat','d')}},
 // Kalfa 10 · Son Fener: kaçanı kovala; fıçı gelince zıpla.
 kovala:{n:'Son kovalamaca',r:'<b>Koş</b>\'a hızlı hızlı bas, arayı kapat! <b>Fıçı</b> gelince <b>Zıpla</b>!',
  init:z=>({t:0,gap:55,b:null,bw:2,j:0,z}),
  tick(g,dt){g.t+=dt;g.gap+=7.5*g.z*dt;g.j=Math.max(0,g.j-dt);if(!g.b){g.bw-=dt;if(g.bw<=0)g.b={x:560}}else{g.b.x-=(330*g.z)*dt;if(g.b.x<=150&&!g.b.ok){if(g.j>0)g.b.ok=1;else return 'lose'}if(g.b.x<40){g.b=null;g.bw=1.4+rnd()*1.4}}if(g.gap<=0)return 'win';if(g.gap>=100)return 'lose'},
  tap(g,a){if(a==='z'){if(g.j<=0){g.j=.55;E.SFX.tone(520,.06,'triangle',.04)}return}g.gap-=2.6;E.SFX.tone(300,.03,'triangle',.03)},
  draw(g){let u=BAR(1-g.gap/100,'#9ff3c0')+T(300,252,g.gap<25?'Yetiştin sayılır!':`Ara: ${Math.max(0,g.gap).toFixed(0)} adım`,{s:17});
   u+=`<rect x="0" y="600" width="600" height="14" fill="#3a3428"/>`+[0,1,2,3,4,5,6].map(i=>`<rect x="${((i*100-g.t*240)%700+700)%700-50}" y="614" width="40" height="6" fill="#2a2420"/>`).join('');
   u+=`<g opacity=".85">${U.person(Math.min(560,200+g.gap*3.4),600,.42,'#8a6a9a')}</g>`;
   if(g.b)u+=`<g transform="translate(${g.b.x.toFixed(0)},585)"><ellipse rx="22" ry="16" fill="#6a4a2a" stroke="#3a2a1a" stroke-width="3" transform="rotate(${(g.t*400)%360})"/></g>`;
   return u+U.person(150,g.j>0?520:600,.42,U.GOLD)+BTN(40,700,250,82,'Koş','k')+BTN(310,700,250,82,'Zıpla','z')}}});

// ---------- Kalfa 11–13 ----------
Object.assign(GATES,{
 // Kalfa 11: raftan düşen şekerleri kavanoza topla, biberden kaç.
 seker:{n:'Şeker yağmuru',r:'Raf devrildi! Kavanozu ◀ ▶ ile gezdir, <b>10 şeker</b> yakala. <b>Kırmızı biberden</b> kaç!',
  init:z=>({t:0,p:2,n:0,miss:0,f:[],sp:.3,z}),
  tick(g,dt){g.t+=dt;if(g.t>32)return 'lose';g.sp-=dt;if(g.sp<=0){let l=Math.floor(rnd()*5);if(g.f.length){const q=g.f[g.f.length-1].l;l=Math.max(0,Math.min(4,q+Math.floor(rnd()*5)-2))}g.f.push({l,y:270,b:rnd()<.25});g.sp=(.95-Math.min(.3,g.t*.015))/g.z}
   for(const f of g.f){f.y+=(215+g.t*5)*g.z*dt;if(f.y>=610&&!f.k){f.k=1;if(f.l===g.p){if(f.b){g.miss++;E.SFX.bad()}else{g.n++;E.SFX.tone(500+g.n*30,.08,'triangle',.05)}}else if(!f.b){g.miss++;E.SFX.tone(180,.1,'sine',.05)}if(g.n>=10)return 'win';if(g.miss>=4)return 'lose'}}g.f=g.f.filter(f=>f.y<660&&!(f.k&&f.l===g.p))},
  tap(g,a){g.p=cl(g.p+ +a,0,4)},
  draw(g){let u=BAR(g.n/10,'#9ff3c0')+T(300,252,`Şeker ${g.n}/10 · Hata ${g.miss}/4`,{s:17});for(const f of g.f)u+=f.b?`<path transform="translate(${100+f.l*100},${f.y.toFixed(0)})" d="M-6 -20 Q22 -14 12 14 Q6 26 -8 28 Q4 6 -14 -8Z" fill="#e02a1a" stroke="#fff" stroke-width="2"/>`:`<g transform="translate(${100+f.l*100},${f.y.toFixed(0)}) rotate(${(f.y*1.3%360).toFixed(0)})"><path d="M-30 -11 L-13 0 L-30 11Z M30 -11 L13 0 L30 11Z" fill="#ffd0e0"/><circle r="15" fill="${['#ff8ab0','#8ae0c0','#ffd860'][f.l%3]}" stroke="#fff" stroke-width="2"/></g>`;
   u+=`<g transform="translate(${100+g.p*100},640)"><path d="M-42 -40 V20 Q-42 34 -28 34 H28 Q42 34 42 20 V-40" fill="#ffffff40" stroke="#fff" stroke-width="5"/>${Array.from({length:g.n},(_,i)=>`<circle cx="${-24+i%4*16}" cy="${22-Math.floor(i/4)*15}" r="7" fill="#ff8ab0"/>`).join('')}</g>`;return u+BTN(40,700,250,82,'◀','-1')+BTN(310,700,250,82,'▶','1')}},
 // Kalfa 12: balonu kayaların arasından geçir.
 balon:{n:'Dar geçit',r:'Kayalıktan geç! <b>Ateşle</b>\'ye basınca balon yükselir, bırakınca alçalır. 7 geçit.',
  init:z=>({t:0,y:470,v:0,n:0,hp:2,o:[{x:720,c:470}],z}),
  tick(g,dt){g.t+=dt;g.v=Math.min(170,g.v+260*dt);g.y=cl(g.y+g.v*dt,290,665);g.inv=Math.max(0,(g.inv||0)-dt);const gap=112;if(g.y>=665||g.y<=290)g.v*=.3;if(g.y>=665&&!g.inv){g.hp--;g.inv=1.2;g.v=-150;E.SFX.bad();if(g.hp<=0)return 'lose'}
   for(const o of g.o){o.x-=135*g.z*dt;if(Math.abs(o.x-160)<44&&Math.abs(g.y-o.c)>gap-26&&!g.inv){g.hp--;g.inv=1.3;E.SFX.bad();if(g.hp<=0)return 'lose'}if(o.x<100&&!o.k){o.k=1;g.n++;E.SFX.tone(500+g.n*50,.1,'triangle',.05);if(g.n>=7)return 'win'}}
   const l=g.o[g.o.length-1];if(l.x<450)g.o.push({x:l.x+270,c:cl(l.c+(rnd()-.5)*230,390,560)});g.o=g.o.filter(o=>o.x>-60)},
  tap(g){g.v=Math.max(-170,g.v-125);E.SFX.tone(140,.15,'sawtooth',.03)},
  draw(g){let u=BAR(g.n/7,'#9ff3c0')+T(300,252,`Geçit ${g.n}/7 · Can ${'♥'.repeat(Math.max(0,g.hp))}`,{s:17});for(const o of g.o)u+=`<path d="M${o.x-34} 268 L${o.x-24} ${o.c-128} L${o.x} ${o.c-112} L${o.x+24} ${o.c-130} L${o.x+34} 268Z M${o.x-36} 696 L${o.x-22} ${o.c+130} L${o.x} ${o.c+112} L${o.x+22} ${o.c+128} L${o.x+36} 696Z" fill="#8a7a6a" stroke="#d8c8b0" stroke-width="3"/>`;
   return u+`<g transform="translate(160,${g.y.toFixed(0)})" opacity="${g.inv&&Math.sin(g.t*30)>0?.4:1}"><path d="M0 -40 Q32 -40 30 -10 Q24 12 9 20 H-9 Q-24 12 -30 -10 Q-32 -40 0 -40Z" fill="#e0603a" stroke="#fff" stroke-width="2.5"/><path d="M0 -40 Q14 -14 5 20 H-5 Q-14 -14 0 -40Z" fill="#ffd84a"/><rect x="-8" y="25" width="16" height="12" rx="2" fill="#a87040" stroke="#fff"/>${g.v<0?'<path d="M-4 24 Q0 10 4 24Z" fill="#fff080"/>':''}</g>`+BTN(150,704,300,82,'Ateşle','a')}},
 // Kalfa 13: notalar çizgiye gelince aynı tuşa bas.
 nota:{n:'Son prova',r:'Notalar iniyor. Nota <b>sarı çizgiye gelince altındaki tuşa</b> bas. 12 nota.',
  init:z=>({t:0,n:0,miss:0,f:[],sp:.5,z}),
  tick(g,dt){g.t+=dt;g.sp-=dt;if(g.sp<=0){g.f.push({l:Math.floor(rnd()*3),y:270});g.sp=(1-Math.min(.35,g.t*.02))/g.z}for(const f of g.f)f.y+=(200+g.t*5)*g.z*dt;if(g.f.length&&g.f[0].y>685){g.f.shift();g.miss++;E.SFX.bad();if(g.miss>=3)return 'lose'}},
  tap(g,a){a=+a;const i=g.f.findIndex(f=>f.l===a&&Math.abs(f.y-630)<58);if(i>=0){g.f.splice(i,1);g.n++;g.hl=[a,g.t];E.SFX.tone([330,392,494][a],.3,'sine',.09);if(g.n>=12)return 'win'}else{g.miss++;E.SFX.bad();if(g.miss>=3)return 'lose'}},
  draw(g){let u=BAR(g.n/12,'#9ff3c0')+T(300,252,`Nota ${g.n}/12 · Hata ${g.miss}/3`,{s:17});u+=[0,1,2].map(i=>`<rect x="${48+i*172}" y="268" width="160" height="424" rx="8" fill="${g.hl&&g.hl[0]===i&&g.t-g.hl[1]<.2?'#ffe08a55':'#ffffff14'}"/>`).join('')+`<rect x="44" y="624" width="512" height="12" rx="6" fill="${U.GOLD}"/>`;
   u+=g.f.map(f=>`<g transform="translate(${128+f.l*172},${f.y.toFixed(0)})"><ellipse rx="22" ry="16" transform="rotate(-18)" fill="${['#ff9ab0','#9ad8ff','#b8f0b0'][f.l]}" stroke="#fff" stroke-width="3"/><path d="M20 -6 V-56 Q38 -44 32 -26" stroke="#fff" stroke-width="4" fill="none"/></g>`).join('');return u+['●','▲','■'].map((c,i)=>BTN(48+i*172,704,160,82,c,''+i,['#7a2a3a','#2a4a6a','#2a5a34'][i])).join('')}}});

// ---------- Kalfa 14–15 ----------
Object.assign(GATES,{
 // Kalfa 14: yükselen basıncı düşür, hiçbir vana patlamasın.
 basinc:{n:'Basınç yükseliyor',r:'Vanalar ısınıyor! Göstergesi <b>kırmızıya yaklaşan vanaya</b> dokun, basıncı düşsün. 15 saniye dayan.',
  init:z=>({t:0,lim:15,p:[20,38,10,30],v:[13,16,11,14],c:0,z}),
  tick(g,dt){g.t+=dt;if(g.t>=g.lim)return 'win';g.c-=dt;if(g.c<=0){g.c=2;g.v=g.v.map(()=>10+rnd()*13)}for(let i=0;i<4;i++){g.p[i]+=g.v[i]*(1+g.t*.055)*g.z*dt;if(g.p[i]>=100)return 'lose'}},
  tap(g,a){a=+a;if(g.p[a]<25){g.p[a]+=12;E.SFX.bad();return}g.p[a]=Math.max(0,g.p[a]-48);E.SFX.tone(240,.25,'sawtooth',.03,90)},
  draw(g){let u=BAR(g.t/g.lim,'#9ff3c0')+T(300,252,`Dayan: ${Math.max(0,g.lim-g.t).toFixed(1)} sn`,{s:17});g.p.forEach((p,i)=>{const x=165+i%2*270,y=385+Math.floor(i/2)*235,a=(-130+p*2.6)*Math.PI/180,hot=p>72;u+=`<g data-gt="${i}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="104" fill="${hot&&Math.sin(g.t*18)>0?'#7a1a1a':'#16303e'}" stroke="${hot?'#ff6a4a':'#7ad8e8'}" stroke-width="6"/><path d="M${x-59} ${y+50} A77 77 0 1 1 ${x+59} ${y+50}" fill="none" stroke="#4ac08a" stroke-width="13"/><path d="M${x+64} ${y-43} A77 77 0 0 1 ${x+59} ${y+50}" fill="none" stroke="#ff4a3a" stroke-width="13"/><path d="M${x} ${y} L${x+Math.sin(a)*62} ${y-Math.cos(a)*62}" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="11" fill="#fff"/>${T(x,y+70,p<25?'Bekle':'Boşalt',{s:18,c:p<25?'#8aa0ac':'#fff'})}</g>`});return u}},
 // Kalfa 15: sallanan kutuyu tam üstüne bırak.
 istif:{n:'Kutu kulesi',r:'Anahtara uzanmak için kutuları üst üste diz! Kutu <b>tam üste gelince</b> Bırak\'a bas. Taşan kısım kesilir. 8 kutu.',
  init:z=>({t:0,s:[{x:300,w:210}],x:110,d:1,n:0,z}),
  tick(g,dt){g.t+=dt;if(g.t>45)return 'lose';const w=g.s[g.s.length-1].w;g.x+=g.d*(215+g.n*20)*g.z*dt;if(g.x>560-w/2){g.x=560-w/2;g.d=-1}if(g.x<40+w/2){g.x=40+w/2;g.d=1}},
  tap(g){const l=g.s[g.s.length-1],d=g.x-l.x;if(Math.abs(d)>=l.w-14){E.SFX.bad();return 'lose'}if(Math.abs(d)<9){g.s.push({x:l.x,w:l.w});E.SFX.tone(700,.2,'sine',.07)}else{g.s.push({x:l.x+d/2,w:l.w-Math.abs(d)});E.SFX.tone(300+g.n*40,.1,'triangle',.06)}g.n++;g.d=g.n%2?-1:1;const w=g.s[g.s.length-1].w;g.x=g.n%2?560-w/2:40+w/2;if(g.n>=8)return 'win'},
  draw(g){const h=43,b=686,col=['#d83a3a','#f0a030','#5ab46a','#4a8ad8','#9a62c8'],bx=(x,w,y,c)=>`<rect x="${(x-w/2).toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="${h-3}" rx="6" fill="${c}" stroke="#fff" stroke-width="2.5"/>`;let u=BAR(g.n/8,'#9ff3c0')+T(300,252,`Kutu ${g.n}/8`,{s:17});g.s.forEach((s,i)=>u+=bx(s.x,s.w,b-(i+1)*h,i?col[(i-1)%5]:'#8a5a3a'));if(g.n<8)u+=bx(g.x,g.s[g.s.length-1].w,b-(g.s.length+1)*h,col[g.n%5]);return u+BTN(150,704,300,82,'Bırak','b')}}});

// ---------- Kalfa 16–20 ----------
Object.assign(GATES,{
 // Kalfa 16: atış poligonu. Sarı ördekleri vur, kırmızı bombaya dokunma.
 poligon:{n:'Ördek avı',r:'Çadırın önü atış poligonu! Geçen <b>10 sarı ördeğe</b> dokun. <b>Bombaya</b> dokunma.',
  init:z=>({t:0,it:[],nx:.2,n:0,m:0,id:0,z}),
  tick(g,dt){g.t+=dt;g.nx-=dt;if(g.nx<=0){g.nx=(.85+rnd()*.4)/g.z;const r=Math.floor(rnd()*3);g.it.push({id:g.id++,r,x:r%2?640:-40,b:rnd()<.26?1:0,v:(r%2?-1:1)*(135+rnd()*60+g.n*5)*g.z})}g.it.forEach(i=>i.x+=i.v*dt);g.it=g.it.filter(i=>{if(i.x<-60||i.x>660){if(!i.b)g.m++;return 0}return 1});if(g.m>=5)return 'lose'},
  tap(g,a){const i=g.it.find(i=>i.id==a);if(!i)return;g.it=g.it.filter(x=>x!==i);if(i.b){g.m+=2;E.SFX.bad();return g.m>=5?'lose':undefined}g.n++;E.SFX.tone(500+g.n*50,.12,'triangle',.07);if(g.n>=10)return 'win'},
  draw(g){let u=BAR(g.n/10,'#9ff3c0')+T(300,252,`Ördek ${g.n}/10 · Hata ${g.m}/5`,{s:17});[0,1,2].forEach(r=>u+=`<rect y="${400+r*140}" width="600" height="26" fill="${['#e8408a','#58c8e0','#ffd84a'][r]}"/>`);g.it.forEach(i=>{const y=370+i.r*140;u+=`<g data-gt="${i.id}" style="cursor:pointer"><circle cx="${i.x.toFixed(1)}" cy="${y}" r="58" fill="transparent"/><g transform="translate(${i.x.toFixed(1)},${y}) scale(${i.v>0?1:-1},1)">${i.b?'<circle r="29" fill="#d02a2a" stroke="#fff" stroke-width="4"/><path d="M8 -27 q10 -16 20 -8" stroke="#fff" stroke-width="5" fill="none"/>':'<path d="M-38 4 Q-32 32 0 32 Q34 32 34 6 Q18 2 14 -6 Q2 8 -38 4Z" fill="#ffd84a" stroke="#2a1240" stroke-width="3"/><circle cx="20" cy="-18" r="17" fill="#ffd84a" stroke="#2a1240" stroke-width="3"/><path d="M34 -20 l17 6 l-17 6Z" fill="#ff8a2a"/><circle cx="24" cy="-22" r="3.5" fill="#2a1240"/>'}</g></g>`});return u}},
 // Kalfa 17: kayan frekansı ibreyle takip et.
 frekans:{n:'Frekans kaçıyor',r:'Gizli yayın kaçıyor! <b>◀ ▶</b> ile ibreyi <b>yeşil bölgede</b> tut, sinyal dolsun.',
  init:z=>({t:0,x:300,v:0,c:300,s:35,ph:rnd()*6,z}),
  tick(g,dt){g.t+=dt;g.c=300+Math.sin(g.t*.95*g.z+g.ph)*150+Math.sin(g.t*1.7+g.ph*2)*45;g.v*=Math.pow(.25,dt);g.x=Math.max(50,Math.min(550,g.x+g.v*dt));g.s+=(Math.abs(g.x-g.c)<66?13:-11*g.z)*dt;if(g.s>=100)return 'win';if(g.s<=0||g.t>40)return 'lose'},
  tap(g,a){g.v=(+a)*Math.min(330,Math.max(0,g.v*a)+230);E.SFX.tone(400+g.x,.05,'sawtooth',.015)},
  draw(g){const on=Math.abs(g.x-g.c)<66;return BAR(g.s/100,on?'#9ff3c0':'#ffb060')+T(300,252,on?'Sinyal güçleniyor':'Sinyal zayıf!',{s:17})+`<rect x="30" y="330" width="540" height="190" rx="20" fill="#ffe8b0" stroke="#f07830" stroke-width="6"/><rect x="${(g.c-66).toFixed(1)}" y="346" width="132" height="158" rx="12" fill="#5ad08a"/>${[...Array(25)].map((_,i)=>`<path d="M${60+i*20} 504 v${i%4?-18:-36}" stroke="#12303a" stroke-width="3"/>`).join('')}<path d="M${g.x.toFixed(1)} 340 V510" stroke="#e02a2a" stroke-width="9" stroke-linecap="round"/>`+BTN(45,600,245,120,'◀',-1)+BTN(310,600,245,120,'▶',1)}},
 // Kalfa 18: yağmurda ateşi koru.
 yagmur:{n:'Ateşi koru',r:'Yağmur başladı! Damlalar <b>ateşe düşmeden</b> üstlerine dokun. 14 damla tut.',
  init:z=>({t:0,it:[],nx:.3,n:0,m:0,id:0,z}),
  tick(g,dt){g.t+=dt;g.nx-=dt;if(g.nx<=0){g.nx=(1.0-Math.min(.35,g.n*.025))/g.z;g.it.push({id:g.id++,x:80+rnd()*440,y:280,v:(120+rnd()*45+g.n*4)*g.z})}g.it.forEach(i=>{i.y+=i.v*dt;i.x+=(300-i.x)*dt*.35});const b=g.it.length;g.it=g.it.filter(i=>i.y<665);if(g.it.length<b){g.m+=b-g.it.length;E.SFX.tone(160,.3,'sawtooth',.04,60)}if(g.m>=3)return 'lose'},
  tap(g,a){const l=g.it.length;g.it=g.it.filter(i=>i.id!=a);if(g.it.length===l)return;g.n++;E.SFX.tone(700+rnd()*300,.1,'sine',.06);if(g.n>=14)return 'win'},
  draw(g){const s=1.7-g.m*.4;let u=BAR(g.n/14,'#9ff3c0')+T(300,252,`Damla ${g.n}/14 · Ateşe düşen ${g.m}/3`,{s:17})+`<circle cx="300" cy="690" r="${150-g.m*35}" fill="#ff8a2a" opacity=".22"/><g transform="translate(300,735) scale(${s+Math.sin(g.t*9)*.06})"><path d="M-44 6 L44 -8 M-44 -8 L44 6" stroke="#6a4226" stroke-width="14" stroke-linecap="round"/><path d="M0 -74 Q30 -40 22 -10 Q14 6 0 6 Q-16 6 -22 -12 Q-28 -34 -8 -46 Q-6 -60 0 -74Z" fill="#ff8a2a"/><path d="M0 -40 Q14 -20 10 -4 Q4 4 0 4 Q-10 2 -10 -10 Q-8 -24 0 -40Z" fill="#ffe08a"/></g>`;g.it.forEach(i=>u+=`<g data-gt="${i.id}" style="cursor:pointer"><circle cx="${i.x.toFixed(1)}" cy="${i.y.toFixed(1)}" r="56" fill="transparent"/><path transform="translate(${i.x.toFixed(1)},${i.y.toFixed(1)})" d="M0 -36 Q26 0 20 14 Q12 28 0 28 Q-12 28 -20 14 Q-26 0 0 -36Z" fill="#7ad0ff" stroke="#fff" stroke-width="3"/></g>`);return u}},
 // Kalfa 19: kaleci ol, şutu çıkar.
 kaleci:{n:'Kaleci sensin',r:'Kapıya giden yolda şut yağıyor! Topun <b>gittiği köşeye</b> dokun, kurtar. 8 kurtarış.',
  init:z=>({t:0,k:0,l:-1,n:0,m:0,p:1,w:.8,z}),
  tick(g,dt){g.t+=dt;if(g.l<0){g.w-=dt;if(g.w<=0){g.l=Math.floor(rnd()*3);g.k=0;g.d=(1.25-g.n*.055)/g.z;E.SFX.tone(140,.12,'triangle',.12,70)}return}g.k+=dt/g.d;if(g.k>=1){if(g.p===g.l){g.n++;E.SFX.tone(700,.15,'sine',.07)}else{g.m++;E.SFX.bad()}g.l=-1;g.w=.45;if(g.n>=8)return 'win';if(g.m>=3)return 'lose'}},
  tap(g,a){g.p=+a;E.SFX.tone(300+a*80,.05,'triangle',.04)},
  draw(g){const X=[125,300,475];let u=BAR(g.n/8,'#9ff3c0')+T(300,252,`Kurtarış ${g.n}/8 · Yenen gol ${g.m}/3`,{s:17})+`<rect x="30" y="300" width="540" height="480" fill="#3a9a4a"/><path d="M40 780 V560 H560 V780" fill="none" stroke="#fff" stroke-width="12"/>${[1,2,3,4,5,6,7,8,9].map(i=>`<path d="M${40+i*52} 566 V780" stroke="#fff" stroke-width="1.5" opacity=".5"/>`).join('')}<circle cx="300" cy="330" r="10" fill="#fff"/>`;u+=X.map((x,i)=>`<g data-gt="${i}" style="cursor:pointer"><rect x="${x-86}" y="545" width="172" height="235" rx="14" fill="#ffd84a" fill-opacity="${g.p===i?.22:.04}"/></g>`).join('')+`<g pointer-events="none" transform="translate(${X[g.p]},700)"><circle cy="-62" r="22" fill="#f0c090" stroke="#14284a" stroke-width="4"/><path d="M-30 40 V-26 Q0 -46 30 -26 V40Z" fill="#ffb020" stroke="#14284a" stroke-width="4"/><path d="M-28 -20 L-58 -58 M28 -20 L58 -58" stroke="#ffb020" stroke-width="15" stroke-linecap="round"/><circle cx="-60" cy="-62" r="13" fill="#fff"/><circle cx="60" cy="-62" r="13" fill="#fff"/></g>`;if(g.l>=0){const k=g.k,x=300+(X[g.l]-300)*k,y=330+(640-330)*k,r=14+k*20;u+=`<g pointer-events="none"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#fff" stroke="#14284a" stroke-width="4"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r*.38).toFixed(1)}" fill="#14284a"/></g>`}return u}},
 // Kalfa 20: boş sayfaya bas, dolu sayfaya dokunma.
 baski:{n:'Son baskı',r:'Makine çalışıyor! <b>Boş sayfa</b> kalıbın altına gelince Bas. <b>Basılmış sayfaya</b> basma. 10 sayfa.',
  init:z=>({t:0,it:[],nx:0,n:0,m:0,a:0,z}),
  tick(g,dt){g.t+=dt;g.a=Math.max(0,g.a-dt*5);g.nx-=dt;const v=(190+g.n*9)*g.z;if(g.nx<=0){g.nx=(170+rnd()*70)/v;g.it.push({x:680,b:rnd()<.36?1:0})}g.it.forEach(i=>i.x-=v*dt);const o=g.it.filter(i=>i.x<150&&!i.b&&!i.s);o.forEach(i=>{i.s=1;g.m++;E.SFX.bad()});g.it=g.it.filter(i=>i.x>-80);if(g.m>=4)return 'lose'},
  tap(g){g.a=1;const i=g.it.find(i=>Math.abs(i.x-300)<62&&!i.s);if(!i)return E.SFX.tone(110,.08,'square',.03);if(i.b){g.m++;i.s=1;E.SFX.bad();return g.m>=4?'lose':undefined}i.b=2;i.s=1;g.n++;E.SFX.tone(200,.1,'square',.06,90);if(g.n>=10)return 'win'},
  draw(g){let u=BAR(g.n/10,'#9ff3c0')+T(300,252,`Sayfa ${g.n}/10 · Hata ${g.m}/4`,{s:17})+`<rect y="590" width="600" height="34" fill="#6a7a94"/>${[0,1,2,3,4,5,6].map(i=>`<circle cx="${40+i*88}" cy="636" r="17" fill="#8a9ab4" stroke="#fff" stroke-width="3"/>`).join('')}<rect x="238" y="470" width="124" height="118" fill="#ffd84a" opacity=".18"/>`;g.it.forEach(i=>u+=`<g transform="translate(${i.x.toFixed(1)},530)"><rect x="-48" y="-56" width="96" height="114" rx="4" fill="#fdf8ea" stroke="${i.b===2?'#3ab86a':'#22304a'}" stroke-width="4"/>${i.b?'<rect x="-38" y="-46" width="76" height="17" fill="#d03a30"/><path d="M-38 -16 H38 M-38 -2 H38 M-38 12 H38 M-38 26 H20" stroke="#22304a" stroke-width="5"/>':''}</g>`);const y=300+g.a*150;return u+`<rect x="286" y="270" width="28" height="${y-250}" fill="#8a9ab4"/><rect x="232" y="${y}" width="136" height="42" rx="8" fill="#d03a30" stroke="#fff" stroke-width="4"/>`+BTN(130,676,340,100,'Bas','b')}}});
// ---------- Kalfa 21–25 ----------
Object.assign(GATES,{
 // Kalfa 21: kapsülü yumuşak indir.
 inis:{n:'Yumuşak iniş',r:'Kapsül Ay’a düşüyor! <b>Motora</b> bas, yavaşla. Yere değerken hız <b>yeşil</b> olsun. 3 iniş.',
  init:z=>({t:0,y:300,v:20,f:13,n:0,m:0,a:0,w:0,z}),
  tick(g,dt){g.t+=dt;g.a=Math.max(0,g.a-dt*4);if(g.w>0){g.w-=dt;if(g.w<=0){if(g.n>=3)return 'win';if(g.m>=3)return 'lose';Object.assign(g,{y:300,v:20+g.n*25,f:13,e:0})}return}g.v+=(105+g.n*18)*g.z*dt;g.y=Math.max(292,g.y+g.v*dt);if(g.y<=292&&g.v<0)g.v=0;if(g.y>=622){g.y=622;g.w=.8;if(g.v<100){g.n++;g.e=1;E.SFX.tone(700,.25,'sine',.07)}else{g.m++;g.e=2;E.SFX.bad()}}if(g.t>70)return 'lose'},
  tap(g){if(g.w>0||!g.f)return;g.f--;g.v-=72;g.a=1;E.SFX.tone(120,.18,'sawtooth',.04,70)},
  draw(g){const ok=g.v<100;let u=BAR(g.n/3,'#9ff3c0')+T(300,252,`İniş ${g.n}/3 · Sert iniş ${g.m}/3`,{s:17})+`<path d="M0 672 Q90 650 190 666 H410 Q520 648 600 670 V800 H0Z" fill="#d8d8e8"/><ellipse cx="80" cy="712" rx="42" ry="9" fill="#b8b8cc"/><ellipse cx="530" cy="706" rx="36" ry="8" fill="#b8b8cc"/><path d="M200 668 H400" stroke="#ffd23a" stroke-width="8"/>`;
   u+=`<rect x="500" y="300" width="30" height="300" rx="10" fill="#1a1c48" stroke="#fff" stroke-width="3"/><rect x="503" y="503" width="24" height="94" rx="7" fill="#3ab86a" opacity=".45"/><rect x="503" y="${(597-cl(g.v,4,290)).toFixed(1)}" width="24" height="${cl(g.v,4,290).toFixed(1)}" rx="7" fill="${ok?'#5af09a':'#ff5a4a'}"/>`+T(515,630,'Hız',{s:16})+T(80,330,'Yakıt',{s:16});for(let i=0;i<g.f;i++)u+=`<rect x="58" y="${560-i*17}" width="44" height="12" rx="3" fill="#ff9a3a"/>`;
   u+=`<g transform="translate(300,${g.y.toFixed(1)}) rotate(${g.e===2?14:0})">${g.a>0?`<path d="M-18 24 Q0 ${54+g.a*52} 18 24Z" fill="#ffb03a"/>`:''}<path d="M-32 22 L-48 46 M32 22 L48 46 M-60 46 H-38 M38 46 H60" stroke="#c8c8dc" stroke-width="6"/><path d="M-38 26 L-26 -26 Q0 -50 26 -26 L38 26Z" fill="#f4f4ff" stroke="#1a1c48" stroke-width="5"/><circle cy="-8" r="13" fill="#5ab4f0" stroke="#1a1c48" stroke-width="4"/></g>`;return u+BTN(150,700,300,84,'Motor','m')}},
 // Kalfa 22: tavşanlı şapkayı gözünle takip et.
 sapka:{n:'Hangi şapkada?',r:'Tavşan bir şapkanın altında. Şapkalar karışırken <b>gözünü ayırma</b>, sonra doğru şapkaya dokun. 4 tur.',
  init:z=>({t:0,p:[0,1,2],r:Math.floor(rnd()*3),ph:0,k:1.3,n:0,m:0,s:0,z}),
  tick(g,dt){g.t+=dt;g.k-=dt;if(g.k>0)return;const D=()=>(.62-g.n*.06)/g.z;if(g.ph===0||g.ph===1){if(g.ph===1&&g.sw)[g.p[g.sw[0]],g.p[g.sw[1]]]=[g.p[g.sw[1]],g.p[g.sw[0]]];if(g.ph===0){g.ph=1;g.s=4+g.n}else g.s--;if(g.s<=0){g.sw=null;g.ph=2;g.k=7;return}let a=Math.floor(rnd()*3),b=(a+1+Math.floor(rnd()*2))%3;g.sw=[a,b];g.d=g.k=D();E.SFX.tone(260+rnd()*80,.08,'sine',.04);return}
   if(g.ph===2){g.m++;g.pick=-1;g.ph=3;g.k=1.1;E.SFX.bad();return}
   if(g.n>=4)return 'win';if(g.m>=3)return 'lose';g.ph=0;g.k=1;g.pick=null},
  tap(g,a){if(g.ph!==2)return;g.pick=+a;g.ph=3;g.k=1;if(+a===g.r){g.n++;E.SFX.tone(760,.25,'sine',.07)}else{g.m++;E.SFX.bad()}},
  draw(g){const X=[115,300,485],Y=560;let u=BAR(g.n/4,'#9ff3c0')+T(300,252,['Tavşana iyi bak','Gözünü ayırma…','Tavşan nerede?',g.pick===g.r?'Buldun!':'Kaçtı!'][g.ph]+` · Hata ${g.m}/3`,{s:19})+`<rect x="20" y="620" width="560" height="34" rx="8" fill="#8a1a34" stroke="#f0c040" stroke-width="4"/>`;const L=[];
   g.p.forEach((h,i)=>{let x=X[i],y=Y;if(g.ph===1&&g.sw&&g.sw.includes(i)){const k=1-cl(g.k/g.d,0,1),e=k*k*(3-2*k),j=g.sw[0]===i?g.sw[1]:g.sw[0];x+=(X[j]-x)*e;y+=Math.sin(e*Math.PI)*(g.sw[0]===i?70:-70)}const up=(g.ph===0&&h===g.r)||(g.ph===3&&(h===g.pick||h===g.r));L.push([y,`${up&&h===g.r?`<g transform="translate(${x},${Y+26})"><path d="M-10 -26 Q-18 -62 -7 -62 Q0 -58 -3 -28 M10 -26 Q18 -62 7 -62 Q0 -58 3 -28" fill="#fff" stroke="#1c2a2a" stroke-width="3"/><circle r="28" fill="#fff" stroke="#1c2a2a" stroke-width="3"/><circle cx="-9" cy="-4" r="3.5"/><circle cx="9" cy="-4" r="3.5"/><path d="M-4 4 H4 L0 9Z" fill="#f0708a"/></g>`:''}<g data-gt="${h}" style="cursor:pointer" transform="translate(${x.toFixed(1)},${(y-(up?92:0)).toFixed(1)})"><rect x="-86" y="-90" width="172" height="150" fill="transparent"/><path d="M-50 40 L-42 -66 H42 L50 40Z" fill="#1c2a2a" stroke="#5ac8a0" stroke-width="4"/><path d="M-49 26 L-47 4 H47 L49 26Z" fill="#c8284a"/><ellipse cy="44" rx="78" ry="16" fill="#1c2a2a" stroke="#5ac8a0" stroke-width="4"/></g>`])});return u+L.sort((a,b)=>a[0]-b[0]).map(l=>l[1]).join('')}},
 // Kalfa 23: gülle yolda zaman harcar, geminin önüne nişan al.
 gulle:{n:'Ateş serbest',r:'Hayalet gemi yolu kesti! Gülle <b>geç varır</b>: geminin <b>gideceği yere</b> dokun. 6 isabet, 14 gülle.',
  init:z=>({t:0,x:120,d:1,b:[],n:0,c:14,q:0,z}),
  tick(g,dt){g.t+=dt;g.q=Math.max(0,g.q-dt*3);g.x+=g.d*(120+g.n*16)*g.z*dt;if(g.x>510){g.x=510;g.d=-1}if(g.x<90){g.x=90;g.d=1}g.b.forEach(b=>b.k+=dt/.85);for(const b of g.b.filter(b=>b.k>=1&&!b.e)){b.e=1;if(Math.abs(b.x-g.x)<58){g.n++;g.q=1;E.SFX.tone(90,.35,'sawtooth',.09,45)}else{b.miss=1;E.SFX.tone(320,.2,'sine',.05,140)}}g.b=g.b.filter(b=>b.k<1.5);if(g.n>=6)return 'win';if(g.t>50||!g.c&&!g.b.some(b=>!b.e))return 'lose'},
  tap(g,a,x){if(!g.c||g.b.some(b=>b.k<.35))return;g.c--;g.b.push({x:cl(x,30,570),k:0});E.SFX.tone(110,.2,'square',.07,55)},
  draw(g){let u=BAR(g.n/6,'#9ff3c0')+T(300,252,`İsabet ${g.n}/6 · Gülle ${g.c}`,{s:17})+`<rect y="410" width="600" height="390" fill="#1a8494"/><path d="M0 470 q25 -12 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 M0 560 q25 -12 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0" stroke="#fff5" stroke-width="4" fill="none"/>`;
   u+=`<g transform="translate(${g.x.toFixed(1)},${400+Math.sin(g.t*3)*4}) scale(${g.d*1.15},1.15) rotate(${g.q*8})"><path d="M0 -80 V6" stroke="#4a4a6a" stroke-width="7"/><path d="M6 -74 Q58 -46 6 -14Z M-6 -66 Q-46 -42 -6 -14Z" fill="#c8f0e0" opacity=".85"/><path d="M-56 4 H58 Q48 42 28 42 H-28 Q-50 40 -56 4Z" fill="${g.q?'#ff8a4a':'#5a6a8a'}" stroke="#fff" stroke-width="4"/><circle cx="-24" cy="20" r="6"/><circle cy="20" r="6"/><circle cx="24" cy="20" r="6"/></g><rect data-gt="p" y="280" width="600" height="400" fill="transparent" style="cursor:crosshair"/>`;
   g.b.forEach(b=>{const k=Math.min(1,b.k),x=300+(b.x-300)*k,y=690+(415-690)*k-Math.sin(k*Math.PI)*90;u+=b.e?`<g pointer-events="none" transform="translate(${b.x.toFixed(1)},415)">${b.miss?'<path d="M-24 0 Q-20 -40 0 -46 Q20 -40 24 0Z" fill="#c8f0ff"/>':`<circle r="${(30+(b.k-1)*70).toFixed(1)}" fill="#ffb03a" opacity="${(1.6-b.k).toFixed(2)}"/>`}</g>`:`<g pointer-events="none"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(20-k*8).toFixed(1)}" fill="#1a1010" stroke="#fff" stroke-width="3"/><path d="M${b.x-13} 402 l26 26 M${b.x+13} 402 l-26 26" stroke="#ff5a3a" stroke-width="5"/></g>`});
   return u+`<g pointer-events="none"><path d="M262 800 L272 690 H328 L338 800Z" fill="#3a2a2a" stroke="#ffd060" stroke-width="5"/><circle cx="222" cy="776" r="32" fill="#9a5a2a" stroke="#3a2414" stroke-width="6"/><circle cx="378" cy="776" r="32" fill="#9a5a2a" stroke="#3a2414" stroke-width="6"/></g>`}},
 // Kalfa 24: slalom.
 kayak:{n:'Slalom',r:'Kapıya kayakla iniyorsun! <b>◀ ▶</b> ile yön değiştir, <b>bayrakların arasından</b> geç. 12 kapı.',
  init:z=>({t:0,x:300,d:0,g:[],s:rnd()<.5?1:-1,nx:.3,k:0,n:0,m:0,tr:[],z}),
  tick(g,dt){g.t+=dt;const v=250*g.z;g.nx-=dt;if(g.nx<=0){g.s=-g.s;g.nx=1.25/g.z;g.k++;g.g.push({x:300+g.s*(85+rnd()*65),y:840,c:g.k%2})}g.x=cl(g.x+g.d*245*g.z*dt,50,550);g.tr.push([g.x,430]);g.tr.forEach(p=>p[1]-=v*dt);g.tr=g.tr.filter(p=>p[1]>280).slice(-40);for(const o of g.g){o.y-=v*dt;if(!o.e&&o.y<430){o.e=Math.abs(g.x-o.x)<76?1:2;if(o.e===1){g.n++;E.SFX.tone(420+g.n*40,.12,'sine',.06)}else{g.m++;E.SFX.bad()}}}g.g=g.g.filter(o=>o.y>280);if(g.n>=12)return 'win';if(g.m>=5)return 'lose'},
  tap(g,a){g.d=+a;E.SFX.noise?E.SFX.noise(.08,.03):E.SFX.tone(200,.05,'sine',.03)},
  draw(g){let u=BAR(g.n/12,'#9ff3c0')+T(300,252,`Kapı ${g.n}/12 · Kaçan ${g.m}/5`,{s:17})+`<rect y="276" width="600" height="524" fill="#f0faff"/>`;if(g.tr.length>1)u+=`<path d="M${g.tr.map(p=>p[0].toFixed(0)+' '+p[1].toFixed(0)).join(' L')}" stroke="#b4d8ea" stroke-width="16" fill="none"/>`;
   g.g.forEach(o=>{const c=o.e===1?'#3ab86a':o.e===2?'#9ab':o.c?'#e0402a':'#2a6ad8';u+=`<path d="M${o.x-76} ${o.y.toFixed(1)} H${o.x+76}" stroke="${c}" stroke-width="3" stroke-dasharray="6 10"/>`+[-1,1].map(s=>`<path d="M${o.x+s*76} ${(o.y+6).toFixed(1)} v-58" stroke="#5a6a7a" stroke-width="6"/><path d="M${o.x+s*76} ${(o.y-52).toFixed(1)} h${s*40} v26 h${-s*40}Z" fill="${c}"/>`).join('')});
   return u+`<g transform="translate(${g.x.toFixed(1)},430) rotate(${-g.d*24})"><path d="M-11 -14 V34 M11 -14 V34" stroke="#e8508a" stroke-width="7" stroke-linecap="round"/><path d="M-16 12 V-24 Q0 -36 16 -24 V12Z" fill="#1c3a5c"/><circle cy="-40" r="14" fill="#f0c090"/><path d="M-15 -42 Q0 -66 15 -42Z" fill="#e8508a"/><path d="M-14 -14 L-32 14 M14 -14 L32 14" stroke="#1c3a5c" stroke-width="6" stroke-linecap="round"/></g>`+BTN(35,690,255,98,'◀',-1)+BTN(310,690,255,98,'▶',1)}},
 // Kalfa 25: dişlileri rengine göre ayır; kutular yer değiştirir.
 bant:{n:'Dişli ayırma',r:'Dişliyi <b>kendi rengindeki kutuya</b> yolla: <b>◀ ▶</b>. Dikkat, kutular <b>yer değiştirir</b>! 16 dişli.',
  init:z=>({t:0,q:[0,0,0,0].map(()=>rnd()<.5?0:1),y:0,l:0,n:0,m:0,fl:[],w:0,z}),
  tick(g,dt){g.t+=dt;g.w=Math.max(0,g.w-dt);g.fl.forEach(f=>f.k+=dt*3.2);g.fl=g.fl.filter(f=>f.k<1);g.y+=dt/((1.9-g.n*.05)/g.z);if(g.y>=1){g.m++;E.SFX.bad();g.y=0;g.q.shift();g.q.push(rnd()<.5?0:1);if(g.m>=4)return 'lose'}},
  tap(g,a){const s=+a,c=g.q.shift();g.q.push(rnd()<.5?0:1);g.fl.push({c,s,k:0,y:g.y});g.y=0;if((s===1)===(c!==g.l)){g.n++;E.SFX.tone(400+g.n*30,.1,'triangle',.06);if(g.n>=16)return 'win';if(g.n%4===0){g.l=1-g.l;g.w=1;E.SFX.tone(180,.3,'square',.04,360)}}else{g.m++;E.SFX.bad();if(g.m>=4)return 'lose'}},
  draw(g){const CC=['#e0602a','#2a9ad0'],ge=(x,y,r,c)=>`<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(g.t*90%360).toFixed(0)})">${[0,45,90,135].map(a=>`<rect x="${-r}" y="${-r*.24}" width="${r*2}" height="${r*.48}" rx="4" transform="rotate(${a})" fill="${c}"/>`).join('')}<circle r="${r*.76}" fill="${c}"/><circle r="${r*.3}" fill="#fff6e4"/></g>`,Y=f=>390+f*170;
   let u=BAR(g.n/16,'#9ff3c0')+T(300,252,g.w?'Kutular değişti!':`Dişli ${g.n}/16 · Hata ${g.m}/4`,{s:g.w?22:17,c:g.w?'#ffd23a':U.PARCH})+`<rect x="246" y="276" width="108" height="330" rx="14" fill="#fff2"/><path d="M246 606 H354" stroke="#ff5a4a" stroke-width="6" stroke-dasharray="10 8"/>`;
   [0,1].forEach(s=>{const c=s?1-g.l:g.l,x=s?470:130;u+=`<path d="M${x-82} 520 H${x+82} L${x+66} 650 H${x-66}Z" fill="${CC[c]}" stroke="#fff" stroke-width="${g.w?9:5}"/>`+ge(x,582,26,'#fff')});
   for(let i=2;i>0;i--)u+=ge(300,Y(0)-i*42+8,17,CC[g.q[i]]);u+=ge(300,Y(g.y)+10,40,CC[g.q[0]]);g.fl.forEach(f=>u+=ge(300+(f.s?170:-170)*f.k,Y(f.y)+(540-Y(f.y))*f.k,34,CC[f.c]));return u+BTN(35,680,255,104,'◀',0)+BTN(310,680,255,104,'▶',1)}}});
AK.GATES=GATES;AK.T=T;AK.BTN=BTN;
// Dokunmalar: data-gt taşıyan öğeye pointerdown. "start" sahnedeki oyunu başlatır, ötekiler oyuna gider.
document.addEventListener('pointerdown',e=>{const t=e.target.closest&&e.target.closest('[data-gt]');if(!t)return;const sv=document.getElementById('svg');let x=0,y=0;try{const p=sv.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(sv.getScreenCTM().inverse());x=q.x;y=q.y}catch(_){}
 e.preventDefault();if(t.dataset.gt==='start')return AK.pend&&AK.pend();AK.cur&&AK.cur.tap(t.dataset.gt,x,y)});
// AK.mount: bir vakaya aksiyon sahnesi ekler.
// o: {scene, gate, act, skip, cost, fk (kayıp sayacı), place(), done() (kazanınca hemen), win() (kısa bekleyişten sonra), lose(), sky, ground, back}
AK.mount=(def,o)=>{const GD=GATES[o.gate];if(!GD)throw new Error('Aksiyon yok: '+o.gate);let G=null,RAF=0;const sn=o.scene,sc=def.scenes,A=def.actions;
 const ez=()=>({kolay:.8,usta:1.15}[S().diff]||1);
 const redraw=()=>{const el=document.getElementById('gatel');if(el&&G)el.innerHTML=GD.draw(G)};
 const loop=()=>{cancelAnimationFrame(RAF);let last=performance.now();const f=now=>{if(!G||G.over||S().scene!==sn)return;const dt=Math.min(.05,(now-last)/1000);last=now;
  if(document.getElementById('ov').hidden&&!document.body.classList.contains('touring')){const r=GD.tick(G,dt);if(r)return end(r);redraw()}RAF=requestAnimationFrame(f)};RAF=requestAnimationFrame(f)};
 const end=r=>{if(!G||G.over)return;G.over=1;cancelAnimationFrame(RAF);AK.cur=null;
  if(r==='win'){o.done();E.SFX.good();E.toast('Başardın!');setTimeout(()=>S().scene===sn&&o.win(),700);return}
  const st=S().st;st[o.fk]=(st[o.fk]||0)+1;o.lose();G=null;setTimeout(()=>{E.toast('Olmadı! Yeniden dene.');E.render()},800)};
 const start=()=>{if(S().scene!==sn)return;AK.pend=null;G=GD.init(ez());G.lx=300;G.ly=450;AK.cur={get g(){return G},tap:(a,x,y)=>{if(!G||G.over)return;const r=GD.tap(G,a,x,y);if(r)end(r);else redraw()}};E.renderUI();E.panel();loop()};
 sc[sn]={dark:GD.lamp?.5:0,sky:(o.sky||['#0a1020','#14203a','#24304a']).map(c=>c),sound:()=>({ev:[['creak',4,8]]}),
  art:()=>`<rect width="600" height="800" fill="url(#sky)"/><rect width="600" height="800" fill="#0a0c14" opacity=".55"/><path d="M0 300 Q120 250 220 290 T420 280 T600 300 V800 H0Z" fill="${o.ground||'#0a0c10'}" opacity=".85"/>`,
  ui:()=>{const pl=o.place&&o.place();let u=`<rect x="120" y="150" width="360" height="40" rx="20" fill="#1a1410d0" stroke="${U.GOLD}"/>${T(300,177,GD.n+(pl?' · '+pl:''),{s:16,f:'Cinzel,serif',w:700})}`;
   if(!G){AK.pend=start;return u+`<foreignObject x="70" y="300" width="460" height="160"><div xmlns="http://www.w3.org/1999/xhtml" style="font:600 20px/1.45 Inter,sans-serif;color:${U.PARCH};text-align:center">${GD.r}</div></foreignObject>`+BTN(170,520,260,84,'Başla','start','#3a2a10')}
   return u+`<g id="gatel">${GD.draw(G)}</g>`},
  onLamp:(lx,ly)=>{if(G){G.lx=lx;G.ly=ly}},
  panel:()=>{const f=S().st[o.fk]||0;return `<h2>${GD.n}</h2><p>${GD.r}</p>${f>=2&&!G?`<p class="muted">Zorlandın mı? Kolay geçebilirsin (−${o.cost} puan).</p>`:''}<div class="row">${G?'':`<button class="btn pri" data-k="${o.act}">Başla</button>`}${f>=2&&!G?`<button class="btn" data-k="${o.skip}">Kolay geç</button>`:''}<button class="btn" data-k="go:map">${o.back||'Haritaya dön'}</button></div>`}};
 A[o.act]=start;A[o.skip]=()=>{E.pts(-o.cost,300,400);G=G||GD.init(1);end('win')};
 def.hints=def.hints||{};def.hints[sn]=()=>GD.r.replace(/<[^>]+>/g,'');
 def.gateWin=()=>{if(!G)start();end('win')};
 return {open:()=>{G=null;AK.cur=null;E.go(sn)}}};
// Final yerine gidince vakanın attığı kısa bildirimler ("Çuvalların arasında…") aksiyon bitince gösterilsin.
AK.q=[];{const t0=E.toast;E.toast=(m,...r)=>{if(S()&&S().scene==='aksiyon'&&AK.hold&&Date.now()-AK.hold<2500){AK.q.push(m);return}return t0(m,...r)}}
// Kalfa vakası: final yerine (at) ilk gidişte önce aksiyon anı oynanır.
AK.kalfa=(def,{at,gate})=>{const m=AK.mount(def,{scene:'aksiyon',gate,act:'akst',skip:'aksk',cost:30,fk:'akf',sky:def.scenes.map&&def.scenes.map.sky,
  done:()=>{S().st.akOK=1},win:()=>{E.go(at);const q=AK.q;AK.q=[];AK.hold=0;q.forEach((m,i)=>setTimeout(()=>E.toast(m),300+i*1500))},lose:()=>{E.SFX.bad();E.pts(-15,300,450);const st=document.getElementById('stage');if(st&&!(E.SET||{}).rm){st.classList.add('shake');setTimeout(()=>st.classList.remove('shake'),600)}try{navigator.vibrate&&navigator.vibrate(120)}catch(_){}}});
 const rd=def.redirect;def.redirect=n=>{const r=rd&&rd(n);if(r)return r;const st=S()&&S().st;if(n===at&&st&&!st.akOK&&S().scene!=='aksiyon'){AK.hold=Date.now();AK.q=[];return 'aksiyon'}return null};
 def.aksiyon={at,gate};return def};
})();
