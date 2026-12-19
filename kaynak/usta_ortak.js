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
 const t=U.qs()?`Üç çıkarım tamam. Aradığın şey <b>${HL[P().hide]}</b>. Haritanın dibindeki kapıya dokun.`:all?"Dört istasyonu da çözdün. <b>Pano</b>'yu aç: kim, neden, nerede? Usta dosyasında yanlış çıkarım pahalıdır.":intro;
 return `<h2>${title}</h2><p>${t}</p><p class="muted">${n}/${PL.length} istasyon · Kanıt kartı: ${Object.keys(s.cards).length}</p><div class="row">${K.talkRow(T)}</div><div class="row" style="margin-top:8px"><button class="btn amb" data-k="board">Panoyu aç</button><button class="btn" data-k="book">Defteri aç</button>${s.oil<70?`<button class="btn" data-k="refill"${s.ff<1?' disabled':''}>Yağ doldur (1 ateş böceği)</button>`:''}</div>`};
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
})();
