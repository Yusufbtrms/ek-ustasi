// Usta 1 · Lonca Arşivi, Dosya 1: Kâtibin Son Sayfası.
// Usta dosyaları Kalfa hikâyesinden bağımsızdır: Fenerciler Loncası'nın kapanmamış eski dosyaları.
// Kırk yıl önce loncanın baş kâtibi Ziya, içeriden kilitli okuma salonundan kayboldu. Şimdi loncaya onun el yazısıyla bir kart geldi.
// Bulmacalar: Türk alfabesiyle katalog dizme, kelimeyi eklerine ayırma, nöbet sırası mantığı, kitap şifresi, final: kayan raflar.
// Suçlu, saklanma yeri ve bütün bulmacalar vaka koduna göre değişir.
(()=>{
const E=EK,SFX=E.SFX,K=E.kit,up=K.up,rng=K.rng,U=EK.usta;
const S=()=>E.S,P=()=>E.P;
const INK='#1c2430',PARCH='#f6efe0',GOLD='#d8a840',OX='#8a2e2a',TEAL='#2a6a6a',WOOD='#4a3424',GREEN='#3a6a4a';
const sky=`<rect width="600" height="800" fill="url(#sky)"/>`;
const tile=(x,y,w,h,ch,o={})=>K.tile(x,y,w,h,ch,{st:'#6a5a44',c:INK,bg:PARCH,...o});
const back=`<button class="btn" data-k="go:map">Salona dön</button>`;
const PEN=25;
const bad=(t,x=300,y=600)=>{SFX.bad();E.pts(-PEN,x,y);E.toast(t)};

// ---------- kişiler ----------
const V=['hilmi','nermin','fikret','bedia'],VN=['Ciltçi Hilmi','Yardımcı kâtip Nermin','Bekçi Fikret','Bağışçı Bedia Hanım'],VS=['Hilmi','Nermin','Fikret','Bedia Hanım'];
const VA=["Hilmi'yi","Nermin'i","Fikret'i","Bedia Hanım'ı"],VAB=["Hilmi'den","Nermin'den","Fikret'ten","Bedia Hanım'dan"];
const TRACE=['ciltçi tutkalı','mor kopya kalemi lekesi','bekçi fenerinin isi','lavanta kokulu eldiven ipliği'];
const FORGE=['eski nüshanın cildini söküp sahtesini aynı kaba diktim','sahte nüshayı kendi elimle satır satır kopyaladım','bir gece vitrini açıp nüshaları değiştirdim','asıl nüshayı satıp loncaya sahtesini bağışladım'];
const HIDES=['depo','kubbe','harita','saat'],HN={depo:'Yer altı deposu',kubbe:'Kubbe arası',harita:'Harita dolabı',saat:'Saat odası'};
const HL={depo:'yer altı deposunda',kubbe:'kubbe arasında',harita:'harita dolabında',saat:'saat odasında'};
const HMSG={depo:['yer','altı','deposuna'],kubbe:['kubbe','arasına'],harita:['harita','dolabına'],saat:['saat','odasına']};
function person(k,x,y,s=1,glow){const st=`stroke="${glow||'#e8dcc0'}" stroke-width="1.2"`,F=INK;
 const head={hilmi:`<rect x="-26" y="-66" width="14" height="30" fill="${PARCH}" stroke="${F}"/>`,nermin:`<path d="M-17 -100 Q0 -122 17 -100 L20 -84 L-20 -84Z" fill="${F}" ${st}/><path d="M20 -60 L34 -86" stroke="${F}" stroke-width="3"/>`,
  fikret:`<path d="M-18 -110 H18 V-116 H-18Z M-12 -116 V-124 H12 V-116" fill="${F}" ${st}/><circle cx="28" cy="-40" r="7" fill="${GOLD}"/>`,bedia:`<path d="M-22 -104 Q0 -136 22 -104 Q28 -96 22 -92 H-22 Q-28 -96 -22 -104Z" fill="${F}" ${st}/>`,ziya:`<path d="M-14 -112 Q0 -126 14 -112" fill="none" stroke="${F}" stroke-width="5"/><rect x="-30" y="-66" width="22" height="28" fill="${PARCH}" stroke="${F}"/>`}[k]||'';
 return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-26 0 Q-32 -60 -14 -84 Q0 -94 14 -84 Q32 -60 26 0Z" fill="${F}" ${st}/><circle cx="0" cy="-100" r="15" fill="${F}" ${st}/>${head}</g>`}
const shelves=(y0,h)=>rng(0,6).map(i=>`<rect x="${i*100}" y="${y0}" width="96" height="${h}" fill="${WOOD}"/>${rng(0,4).map(j=>`<rect x="${i*100+4}" y="${y0+8+j*h/4}" width="88" height="${h/4-10}" fill="#2a1c14"/>${rng(0,7).map(b=>`<rect x="${i*100+8+b*12}" y="${y0+12+j*h/4+(b*7+i*3+j)%6}" width="10" height="${h/4-18-(b*7+i*3+j)%6}" fill="${['#7a3a2a','#3a5a4a','#6a5a2a','#3a3a5a','#5a2a3a'][(b+i+j)%5]}"/>`).join('')}`).join('')}`).join('');

// ---------- Türk alfabesi ----------
const ABC='abcçdefgğhıijklmnoöprsştuüvyz';
const low=w=>w.toLocaleLowerCase('tr').replace(/â/g,'a').replace(/î/g,'i').replace(/û/g,'u');
const cmpTR=(a,b)=>{a=low(a);b=low(b);for(let i=0;i<Math.min(a.length,b.length);i++){const d=ABC.indexOf(a[i])-ABC.indexOf(b[i]);if(d)return d}return a.length-b.length};
const PAIRS=[['Cam','Çam'],['Ilgaz','İlgi'],['Sabah','Şafak'],['Ozan','Ömer'],['Uzay','Üzüm'],['Dağ','Dal'],['Kırmızı','Kiraz'],['Kaşık','Kasa'],['Gölge','Gonca'],['Işık','İşçi'],['Çiçek','Cilt'],['Sökük','Sokak']];
function kTap(i){const s=S(),o=P().kt,st=s.st;if(s.done.katalog)return;i=+i;if(st.kseq.includes(i))return;const want=o.ord[st.kseq.length];
 if(i===want){st.kseq.push(i);SFX.tone(360+st.kseq.length*60,.12,'triangle',.05);if(st.kseq.length===o.w.length){s.done.katalog=1;E.pts(100,300,300);E.gain(['p1'],'Katalog sıraya girdi. En arkada yanlış dizilmiş bir kart: Ziya\'nın el yazısı!');E.card('katalog',1);return E.render()}}
 else{st.kmiss++;bad(`${o.w[i]} burada değil. Türk alfabesi: C'den sonra Ç, I'dan sonra İ, O'dan sonra Ö gelir.`)}E.renderUI()}

// ---------- kâtip masası: ekler ----------
const WORDS=[['kitap','lık','lar','ımız','da','ki','ler','den'],['göz','lük','çü','lük','ten'],['yaz','ı','cı','lar','ımız','a'],['yol','cu','luk','lar','ımız','da'],['bilgi','siz','lik','ler','imiz'],['taş','çı','lar','ın','dan'],['cilt','çi','lik','ler','i'],['kâtip','lik','ler','imiz','de'],['sayfa','lar','ımız','daki','ler']];
const STORYW=[['sahte','ci','lik','ten'],['sahte','ci','ler','den']];
const cuts=parts=>{const r=[];let n=0;parts.slice(0,-1).forEach(p=>{n+=[...p].length;r.push(n-1)});return r};
function eTap(i){const s=S(),st=s.st;if(s.done.ek)return;i=+i;const k=st.eb.indexOf(i);if(k>=0)st.eb.splice(k,1);else st.eb.push(i);SFX.click();E.renderUI()}
function eChk(){const s=S(),st=s.st,o=P().ek;if(s.done.ek)return;const want=cuts(o[st.eq]),got=[...st.eb].sort((a,b)=>a-b);
 const wrong=want.filter(x=>!got.includes(x)).length+got.filter(x=>!want.includes(x)).length;
 if(wrong){st.emiss++;return bad(`${wrong} sınır yanlış ya da eksik. Önce kökü bul, sonra ekleri tek tek ayır.`),E.renderUI()}
 SFX.good();st.eq++;st.eb=[];if(st.eq>=o.length){s.done.ek=1;E.pts(100,300,300);E.gain(['p2'],'Ziya\'nın notları çözüldü.');E.card('ek',1);return E.render()}E.toast('Doğru! Sıradaki kelime.');E.renderUI()}

// ---------- bekçi kulübesi: nöbet sırası ----------
const TT=['21.00','21.30','22.00','22.30'],TTL=["21.00'de","21.30'da","22.00'de","22.30'da"];
const clueOK=(cl,p)=>{const pos=a=>p.indexOf(a);switch(cl[0]){case 'bf':return pos(cl[1])<pos(cl[2]);case 'nf':return pos(cl[1])!==0;case 'ad':return Math.abs(pos(cl[1])-pos(cl[2]))===1;case 'na':return Math.abs(pos(cl[1])-pos(cl[2]))!==1;case 'at':return pos(cl[1])===cl[2];case 'nt':return pos(cl[1])!==cl[2]}};
const clueTxt=cl=>({bf:()=>`${VN[cl[1]]}, ${VAB[cl[2]]} önce geldi.`,nf:()=>`${VN[cl[1]]} ilk gelen değildi.`,ad:()=>`${VN[cl[1]]} ile ${VS[cl[2]]} arka arkaya geldi.`,na:()=>`${VN[cl[1]]} ile ${VS[cl[2]]} arka arkaya gelmedi.`,at:()=>`${VN[cl[1]]} saat ${TTL[cl[2]]} geldi.`,nt:()=>`${VN[cl[1]]} saat ${TTL[cl[2]]} gelmedi.`})[cl[0]]();
const PERMS=(()=>{const r=[];const f=(a,p)=>{if(!a.length)return r.push(p);a.forEach((x,i)=>f(a.filter((_,j)=>j!==i),[...p,x]))};f([0,1,2,3],[]);return r})();
function nTap(i){const s=S(),st=s.st;if(s.done.nobet)return;i=+i;if(st.ns==null){st.ns=i;SFX.click()}else{if(st.ns!==i){[st.no[st.ns],st.no[i]]=[st.no[i],st.no[st.ns]];SFX.tone(420,.06,'triangle',.04)}st.ns=null}E.renderUI()}
function nChk(){const s=S(),st=s.st,o=P().nb;if(s.done.nobet)return;const k=o.cl.findIndex(cl=>!clueOK(cl,st.no));
 if(k>=0){st.nmiss++;return bad(`${k+1}. kayıt bu sırayla çelişiyor.`),E.renderUI()}
 s.done.nobet=1;E.pts(100,300,300);E.gain(['p3'],`Nöbet sırası çıktı: okuma salonuna en son ${VN[o.p[3]]} girmiş. Defterin arasında bir kâğıt parçası.`);E.card('nobet',1);E.render()}

// ---------- okuma salonu: kitap şifresi ----------
const FILL=['gece','kar','ışık','raf','sayfa','mürekkep','sessiz','eski','kalem','pencere','rüzgâr','toz','mum','harf','satır','kapı','anahtar','zaman','yol','gölge','kitap','kâğıt','sır','yaprak','çan','soğuk','ince','derin','uzak','sabır','hafıza','cilt','mühür','dolap','iz','kış','ses','nöbet','vitrin','nüsha'];
const COLX=56,COLW=106,LY=205,LH=62;
function sTap(i){const s=S(),st=s.st,o=P().sf;if(s.done.sifre)return;i=+i;if(st.sw.includes(i))return;const want=o.pos[st.sw.length];
 if(i===want){st.sw.push(i);SFX.tone(300+st.sw.length*50,.1,'sine',.05);if(st.sw.length===o.pos.length){s.done.sifre=1;E.pts(100,300,300);E.card('sifre');SFX.good();return E.render()}}
 else{st.smiss++;bad('Bu kelime değil. İlk sayı satır, ikincisi o satırdaki kelime.')}E.renderUI()}

// ---------- final: kayan raflar ----------
const RN=6,RX=60,RY=170,RC=80;
const occ=(B,pos,skip=-1)=>{const g=Array(RN*RN).fill(-1);B.forEach((b,i)=>{if(i===skip)return;for(let k=0;k<b.len;k++){const r=b.h?b.r:pos[i]+k,c=b.h?pos[i]+k:b.c;g[r*RN+c]=i}});return g};
const canMove=(B,pos,i,d)=>{const b=B[i],g=occ(B,pos),p=pos[i]+(d>0?b.len:-1);if(p<0||p>=RN)return false;const r=b.h?b.r:p,c=b.h?p:b.c;return g[r*RN+c]<0};
function rhSolve(B,start,cap=60000){const key=p=>{let x=0;for(let i=0;i<p.length;i++)x=x*6+p[i];return x},goal=p=>p[0]===RN-2;if(goal(start))return [];const prev=new Map([[key(start),null]]);let q=[start];
 while(q.length){const nq=[];for(const p of q){const g=occ(B,p),pk=key(p);for(let i=0;i<B.length;i++){const b=B[i];for(const d of [-1,1]){const x=p[i]+(d>0?b.len:-1);if(x<0||x>=RN||g[b.h?b.r*RN+x:x*RN+b.c]>=0)continue;
   const n=[...p];n[i]+=d;const k=key(n);if(prev.has(k))continue;prev.set(k,[pk,i,d]);
   if(goal(n)){const path=[];let kk=k;while(prev.get(kk)){const [qk,ii,dd]=prev.get(kk);path.unshift([ii,dd]);kk=qk}return path}nq.push(n)}}if(prev.size>cap)return null}q=nq}return null}
function rMove(b){const s=S(),st=s.st,o=P().rh;if(s.done.final)return;const [i,d]=b.split(':').map(Number);if(!canMove(o.B,st.rp,i,d)){SFX.tone(160,.08,'square',.03);return}
 st.rp[i]+=d;st.rm++;SFX.tone(240+i*30,.05,'triangle',.03);if(st.rp[0]===RN-2){s.done.final=1;E.pts(100,300,400);SFX.good();E.render();setTimeout(()=>E.go('son'),1600);return}E.renderUI();E.panel()}

// ---------- harita: okuma salonunun planı ----------
const PL=[['katalog','Katalog dolabı',150,300],['ek','Kâtip masası',450,300],['nobet','Bekçi kulübesi',150,520],['sifre','Okuma salonu',450,520]];
const allDone=()=>PL.every(l=>S().done[l[0]]),qsDone=()=>{const d=S().done;return d.q1&&d.q2&&d.q3};
function arch(k,n,x,y,done,glow){return `<g data-k="${k}" style="cursor:pointer"><path d="M${x-62} ${y+56} V${y-20} Q${x} ${y-86} ${x+62} ${y-20} V${y+56}Z" fill="${done?'#3a4a3a':'#1a1410'}" stroke="${glow?GOLD:'#8a6a4a'}" stroke-width="${glow?4:2.5}"/>${glow?`<path d="M${x-62} ${y+56} V${y-20} Q${x} ${y-86} ${x+62} ${y-20} V${y+56}" fill="none" stroke="${GOLD}" stroke-width="8" opacity=".25" class="pulse"/>`:''}<circle cx="${x}" cy="${y-6}" r="14" fill="${done?'#8ac09a':GOLD}" opacity="${done?.9:.75}"/><rect x="${x-74}" y="${y+62}" width="148" height="28" rx="14" fill="${done?TEAL:INK}" stroke="#8a6a4a"/><text x="${x}" y="${y+81}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="13" fill="#f6efe0">${n}${done?' ✓':''}</text></g>`}

const ZONES=[
 {t:'Okuma salonu katı',art:()=>`${rng(0,3).map(i=>`<path d="M${90+i*170} 470 V300 Q${150+i*170} 240 ${210+i*170} 300 V470Z" fill="#3a3a5a" opacity=".55"/><circle cx="${150+i*170}" cy="330" r="16" fill="#e8e0c0" opacity=".35"/>`).join('')}${rng(0,8).map(i=>`<rect x="${i*76}" y="470" width="70" height="330" fill="#20160e"/>${rng(0,5).map(j=>`<rect x="${i*76+4}" y="${480+j*62}" width="62" height="4" fill="#4a3424"/>${rng(0,6).map(b=>`<rect x="${i*76+6+b*10}" y="${490+j*62}" width="8" height="${40+((i+j+b)%3)*6}" fill="${['#5a2a1a','#2a4a3a','#4a4020','#2a2a4a'][(i+j+b)%4]}"/>`).join('')}`).join('')}`).join('')}`},
 {t:'Avlu ve bekçi kulübesi',art:()=>`<path d="M0 560 Q300 520 600 560 V800 H0Z" fill="#c8d0dc" opacity=".55"/><path d="M60 560 V420 L120 380 L180 420 V560Z" fill="#1a1410"/><rect x="104" y="470" width="30" height="40" fill="#ffd27a" opacity=".6"/><path d="M470 560 V380 M470 440 L420 380 M470 420 L530 350 M470 470 L520 430" stroke="#120c08" stroke-width="12" stroke-linecap="round"/><path d="M0 300 H600" stroke="#2a2030" stroke-width="2"/>${rng(0,30).map(i=>`<circle cx="${(i*131)%600}" cy="${260+(i*71)%520}" r="2" fill="#fff" opacity=".5"/>`).join('')}`},
 {t:'Gizli dehliz',art:()=>`${rng(0,6).map(i=>{const w=560-i*80,h=620-i*80;return `<path d="M${300-w/2} 800 V${800-h+w/2} Q300 ${800-h-w/4} ${300+w/2} ${800-h+w/2} V800" fill="none" stroke="#4a3a2a" stroke-width="${14-i*2}" opacity="${1-i*.13}"/>`}).join('')}<ellipse cx="300" cy="420" rx="40" ry="60" fill="#000"/>`}];
const scenes={
 map:{dark:.1,sky:['#d8c8b0','#ece0c8','#f8f0e0'],
  sound:()=>({drone:[98,146.8],ev:[['tick',3,6],['creak',7,12]]}),
  hid:()=>{const [x,y]=P().izp;return [{id:'iz',card:'iz',x,y,kind:'card',lens:'kirmizi',art:`<g transform="translate(${x},${y})"><ellipse rx="18" ry="7" fill="#ff7060" opacity=".85"/><path d="M-10 -2 Q0 -8 10 -2" stroke="#ffd0c0" stroke-width="2" fill="none"/></g>`},
   {id:'kedi',x:540,y:740,kind:'secret',art:`<g transform="translate(540,740)" fill="${INK}"><ellipse rx="20" ry="11"/><circle cx="-18" cy="-10" r="8"/><path d="M-24 -16 L-22 -24 L-17 -17 M-14 -17 L-11 -24 L-10 -15" /><path d="M18 0 Q34 -4 30 -20" stroke="${INK}" stroke-width="3" fill="none"/></g>`},
   {id:'yagu1',x:60,y:760,kind:'oil',art:K.oil(60,760)}]},
  art:()=>sky+shelves(90,150)+`<rect x="0" y="640" width="600" height="160" fill="#2a1c14"/><path d="M0 640 H600" stroke="#6a4a2a" stroke-width="4"/>`,
  ui:()=>{const s=S();let u='';PL.forEach(([k,n,x,y])=>u+=arch('go:'+k,n,x,y,s.done[k],!s.done[k]));
   if(qsDone())u+=arch('hideout',HN[P().hide],300,690,s.done.final,!s.done.final);return u},
  panel:()=>{const s=S(),n=PL.filter(l=>s.done[l[0]]).length;
   const t=qsDone()?`Üç çıkarım tamam. Ziya'nın son defteri <b>${HL[P().hide]}</b>. Atlasın son sayfasındaki kapıya dokun.`:
    allDone()?"Dört köşeyi de çözdün. <b>Pano</b>'yu aç: kim, neden, nerede? Usta dosyasında yanlış çıkarım pahalıdır.":
    "Kırk yıl önce bir kış gecesi baş kâtip <b>Ziya</b>, içeriden kilitli okuma salonundan kayboldu. Dün loncaya onun el yazısıyla bir katalog kartı geldi: <i>\"Dosyamı kapatmayın.\"</i>";
   return `<h2>Lonca kütüphanesi</h2><p>${t}</p><p class="muted">Atlası sağ ve sol kenardan çevir. İlk gidişte her yere bir patikadan varılır; tuzaklara dikkat.</p><p class="muted">${n}/4 köşe · Kanıt kartı: ${Object.keys(s.cards).length}</p><div class="row">${K.talkRow(T)}</div><div class="row" style="margin-top:8px"><button class="btn amb" data-k="board">Panoyu aç</button><button class="btn" data-k="book">Defteri aç</button>${s.oil<70?`<button class="btn" data-k="refill"${s.ff<1?' disabled':''}>Yağ doldur (1 ateş böceği)</button>`:''}</div>`}},

 katalog:{dark:.08,sky:['#c8a880','#dcc0a0','#f0dcc0'],
  sound:()=>({drone:[130.8,196],ev:[['tick',4,8]]}),
  art:()=>sky+`<rect x="60" y="130" width="480" height="560" rx="10" fill="${WOOD}" stroke="#2a1c14" stroke-width="6"/>${rng(0,6).map(i=>`<rect x="${80+(i%3)*150}" y="${150+Math.floor(i/3)*60}" width="140" height="48" rx="4" fill="#6a4a30"/><circle cx="${150+(i%3)*150}" cy="${174+Math.floor(i/3)*60}" r="5" fill="${GOLD}"/>`).join('')}`,
  ui:()=>{const s=S(),o=P().kt,st=s.st,ok=s.done.katalog;let u='';
   o.w.forEach((w,i)=>{const x=90+(i%2)*220,y=300+Math.floor(i/2)*100,k=st.kseq.indexOf(i);u+=`<g data-k="kt:${i}" style="cursor:pointer"><rect x="${x}" y="${y}" width="200" height="80" rx="6" fill="${k>=0?'#e8f0e0':PARCH}" stroke="${k>=0?GREEN:'#8a6a4a'}" stroke-width="2.5"/><path d="M${x+12} ${y+22} H${x+188}" stroke="#c8503a" stroke-width="1.5"/><text x="${x+100}" y="${y+58}" text-anchor="middle" font-family="Georgia,serif" font-size="26" fill="${INK}">${w}</text>${k>=0?`<circle cx="${x+182}" cy="${y+12}" r="13" fill="${GREEN}"/><text x="${x+182}" y="${y+17}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="14" fill="#fff">${k+1}</text>`:''}</g>`});
   if(ok)u+=`<rect x="90" y="610" width="420" height="60" rx="6" fill="${PARCH}" stroke="${OX}" stroke-width="2"/><text x="300" y="647" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="17" fill="${OX}">"Asıl nüsha: kayıp. Vitrindeki: sahte." — Z.</text>`;
   return u},
  panel:()=>{const s=S();return s.done.katalog?`<h2>Katalog dolabı</h2><p>Ziya'nın kartı en arkaya, yanlış harfe dizilmişti: <i>"Asıl nüsha kayıp. Vitrindeki sahte."</i> Loncanın vitrinindeki ünlü <b>Fener Nüshası</b> sahte mi?</p><div class="row">${back}</div>`:
   `<h2>Katalog dolabı</h2><p>Çekmece yere dökülmüş. Kartları <b>Türk alfabesi</b> sırasıyla diz: ilk karttan başlayarak sırayla dokun. Usta dosyasında her yanlış −${PEN}.</p><div class="row">${E.hintBtn('katalog')}${back}</div>`}},

 ek:{dark:.08,sky:['#c8bc98','#ddd2b4','#f0e8d0'],
  sound:()=>({drone:[110,164.8],ev:[['tick',5,9]]}),
  hid:()=>[{id:'mum',x:520,y:230,kind:'secret',lens:'mavi',art:`<g transform="translate(520,230)"><rect x="-6" y="-4" width="12" height="30" fill="#7ab0ff"/><path d="M0 -4 Q-6 -14 0 -22 Q6 -14 0 -4Z" fill="#aad0ff"/></g>`}],
  art:()=>sky+`<rect x="30" y="560" width="540" height="240" fill="${WOOD}"/><rect x="40" y="150" width="520" height="380" rx="8" fill="${PARCH}" stroke="#8a6a4a" stroke-width="3"/>`,
  ui:()=>{const s=S(),o=P().ek,st=s.st,ok=s.done.ek;if(ok)return `<text x="300" y="260" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="20" fill="${INK}">${o.map(p=>p.join('-')).join('</text><text x="300" y="300" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="20" fill="'+INK+'">')}</text><text x="300" y="380" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="17" fill="${OX}">"…sahtecilikten korkuyorum; kanıtı defterime yazdım."</text>`;
   const parts=o[st.eq],w=[...parts.join('')],n=w.length,cw=Math.min(34,520/n),x0=300-n*cw/2;let u=`<text x="300" y="200" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${INK}">Ziya'nın notu · ${st.eq+1}/${o.length} · Harfe dokun: o harften sonra sınır koyar</text>`;
   w.forEach((ch,i)=>{const x=x0+i*cw,cut=st.eb.includes(i);u+=`<g data-k="${i<n-1?'eg:'+i:''}" style="cursor:pointer"><rect x="${x+1}" y="260" width="${cw-2}" height="70" rx="5" fill="#fff" stroke="#c8b898"/><text x="${x+cw/2}" y="306" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="${Math.min(28,cw*.9)}" fill="${INK}">${ch}</text></g>${cut?`<path d="M${x+cw} 248 V342" stroke="${OX}" stroke-width="4" stroke-linecap="round"/>`:''}`});
   const segs=[];let cur='';w.forEach((ch,i)=>{cur+=ch;if(st.eb.includes(i)){segs.push(cur);cur=''}});segs.push(cur);
   u+=`<text x="300" y="400" text-anchor="middle" font-family="Georgia,serif" font-size="24" fill="${TEAL}">${segs.join(' + ')}</text>`;
   return u+tile(200,440,200,60,'Kontrol et',{k:'echk',fs:20,ff:'Inter',bg:'#f0e0c0'})},
  panel:()=>{const s=S();return s.done.ek?`<h2>Kâtip masası</h2><p>Ziya notlarını kelimeleri eklerine ayırarak şifrelemiş. Son not: <i>"…sahtecilikten korkuyorum; kanıtı defterime yazdım."</i></p><div class="row">${back}</div>`:
   `<h2>Kâtip masası</h2><p>Ziya'nın defterindeki uzun kelimeleri <b>kök ve eklerine</b> ayır: kitap + lık + lar… Her ek ayrı. Bitince "Kontrol et".</p><div class="row">${E.hintBtn('ek')}${back}</div>`}},

 nobet:{dark:.1,sky:['#b8c0cc','#d4dae2','#eef0f2'],
  sound:()=>({drone:[98,130.8],ev:[['tick',1,1]]}),
  hid:()=>[{id:'fareu',x:540,y:750,kind:'secret',art:`<g transform="translate(540,750)" fill="${INK}"><ellipse rx="14" ry="8"/><circle cx="-12" cy="-6" r="5"/><path d="M14 2 Q26 6 30 -4" stroke="${INK}" stroke-width="2" fill="none"/></g>`},{id:'yagu2',x:60,y:760,kind:'oil',art:K.oil(60,760)}],
  art:()=>sky+`<rect x="40" y="136" width="520" height="610" rx="8" fill="#e8dcc0" stroke="#6a5a44" stroke-width="4"/>`,
  ui:()=>{const s=S(),o=P().nb,st=s.st,ok=s.done.nobet;let u=o.cl.map((c,i)=>`<foreignObject x="60" y="${150+i*42}" width="480" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="font:600 16px/1.25 Inter,sans-serif;color:${INK}">${i+1}. ${clueTxt(c)}</div></foreignObject>`).join('');
   const y0=164+o.cl.length*42;const ord=ok?o.p:st.no;
   ord.forEach((v,i)=>{const y=y0+i*64,sel=st.ns===i;u+=`<text x="70" y="${y+38}" font-family="Inter" font-weight="800" font-size="17" fill="${INK}">${TT[i]}</text><g ${ok?'':`data-k="nt:${i}" style="cursor:pointer"`}><rect x="160" y="${y}" width="370" height="54" rx="8" fill="${sel?'#fff2c8':'#fff'}" stroke="${sel?GOLD:'#8a7a5a'}" stroke-width="${sel?3:1.5}"/><text x="345" y="${y+35}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="19" fill="${INK}">${VN[v]}</text></g>`});
   if(!ok)u+=tile(200,y0+4*64+6,200,52,'Kontrol et',{k:'nchk',fs:19,ff:'Inter',bg:'#f0e0c0'});return u},
  panel:()=>{const s=S(),o=P().nb;return s.done.nobet?`<h2>Bekçi kulübesi</h2><p>O gece okuma salonuna en son <b>${VN[o.p[3]]}</b> girmiş, saat 22.30'da. Sabah kapı içeriden kilitliydi.</p><div class="row">${back}</div>`:
   `<h2>Bekçi kulübesi</h2><p>Nöbet defterinin saat sütunu yanmış; yalnız kayıtlar kalmış. O gece salona dört kişi girdi. Kayıtlara uyan sırayı bul: iki isme sırayla dokunursan yer değiştirirler.</p><div class="row">${E.hintBtn('nobet')}${back}</div>`}},

 sifre:{dark:.1,sky:['#b0bcb4','#cad4cc','#e4ece4'],
  sound:()=>({drone:[110,146.8],ev:[['tick',6,10]]}),
  hid:()=>[{id:'baykusu',x:540,y:120,kind:'secret',art:`<g transform="translate(540,120)" fill="#8a7a6a"><ellipse rx="14" ry="18"/><circle cx="-5" cy="-6" r="4" fill="#ffe08a"/><circle cx="5" cy="-6" r="4" fill="#ffe08a"/></g>`}],
  art:()=>sky+`<rect x="30" y="150" width="540" height="420" rx="6" fill="${PARCH}" stroke="#8a6a4a" stroke-width="3"/>`,
  ui:()=>{const s=S(),o=P().sf,st=s.st,ok=s.done.sifre;let u='';
   o.page.forEach((line,r)=>{u+=`<text x="${COLX-14}" y="${LY+r*LH+8}" text-anchor="end" font-family="Inter" font-weight="700" font-size="16" fill="#8a7a5a">${r+1}</text>`;line.forEach((w,c)=>{const i=r*5+c,on=st.sw.includes(i)||(ok&&o.pos.includes(i)),x=COLX+c*COLW;
    u+=`<g data-k="sw:${i}" style="cursor:pointer"><rect x="${x+2}" y="${LY+r*LH-24}" width="${COLW-4}" height="44" rx="6" fill="${on?'#f8e0b0':'transparent'}"/><text x="${x+COLW/2}" y="${LY+r*LH+6}" text-anchor="middle" font-family="Georgia,serif" font-size="${[...w].length>8?19:23}" fill="${INK}">${w}</text></g>`})});
   u+=`<rect x="60" y="600" width="480" height="54" rx="8" fill="#1c2430"/><text x="300" y="635" text-anchor="middle" font-family="Inter" font-weight="800" font-size="20" fill="${GOLD}" letter-spacing="1">${o.code}</text>`;
   u+=`<text x="300" y="700" text-anchor="middle" font-family="Georgia,serif" font-size="20" fill="${PARCH}">${st.sw.map(i=>o.page[Math.floor(i/5)][i%5]).join(' ')||'…'}</text>`;return u},
  panel:()=>{const s=S();return s.done.sifre?`<h2>Okuma salonu</h2><p>Kürsüdeki kitabın kenarına kurşun kalemle yazılmış sayılar bir cümleye dönüştü. Ziya kime yazmıştı bunu?</p><div class="row">${back}</div>`:
   `<h2>Okuma salonu</h2><p>Kürsüde açık bir kitap; altında Ziya'nın sayıları. Her çift <b>satır·kelime</b> demek. Kelimelere sırayla dokun.</p><div class="row">${E.hintBtn('sifre')}${back}</div>`}},

 raf:{dark:.25,sky:['#6a5848','#8a7460','#a89078'],
  sound:()=>({drone:[82.4,123.5],ev:[['creak',3,6],['drip',5,9]]}),
  art:()=>sky,
  ui:()=>{const s=S(),o=P().rh,st=s.st;const W=RN*RC;let u=`<rect x="${RX-12}" y="${RY-12}" width="${W+24}" height="${W+24}" rx="8" fill="#2a1c14" stroke="#6a4a2a" stroke-width="4"/><rect x="${RX}" y="${RY}" width="${W}" height="${W}" fill="#3a2a1c"/><rect x="${RX+W}" y="${RY+2*RC+6}" width="24" height="${RC-12}" fill="${GOLD}" opacity=".5"/><text x="${RX+W+14}" y="${RY+2*RC+RC/2+5}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="16" fill="${INK}">➜</text>`;
   for(let r=0;r<RN;r++)for(let c=0;c<RN;c++)u+=`<rect x="${RX+c*RC+2}" y="${RY+r*RC+2}" width="${RC-4}" height="${RC-4}" rx="4" fill="none" stroke="#4a3a2a"/>`;
   o.B.forEach((b,i)=>{const p=st.rp[i],x=RX+(b.h?p:b.c)*RC+4,y=RY+(b.h?b.r:p)*RC+4,w=(b.h?b.len:1)*RC-8,h=(b.h?1:b.len)*RC-8,col=i===0?GOLD:['#7a3a2a','#3a5a4a','#6a5a2a','#3a3a5a','#5a2a3a','#4a5a6a'][i%6];
    u+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${col}" stroke="#1c1410" stroke-width="2"/>${i===0?`<text x="${x+w/2}" y="${y+h/2+6}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="17" fill="${INK}">DEFTER</text>`:`<text x="${x+w/2}" y="${y+h/2+7}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="20" fill="#f6efe0" opacity=".85">${String.fromCharCode(64+i)}</text>`}`;
    if(!s.done.final){const a=`fill="#fff" opacity=".55"`;if(b.h){u+=`<g data-k="rh:${i}:-1" style="cursor:pointer"><rect x="${x}" y="${y}" width="${w/2}" height="${h}" fill="transparent"/><path d="M${x+12} ${y+h/2} l10 -8 v16Z" ${a}/></g><g data-k="rh:${i}:1" style="cursor:pointer"><rect x="${x+w/2}" y="${y}" width="${w/2}" height="${h}" fill="transparent"/><path d="M${x+w-12} ${y+h/2} l-10 -8 v16Z" ${a}/></g>`}
     else u+=`<g data-k="rh:${i}:-1" style="cursor:pointer"><rect x="${x}" y="${y}" width="${w}" height="${h/2}" fill="transparent"/><path d="M${x+w/2} ${y+12} l-8 10 h16Z" ${a}/></g><g data-k="rh:${i}:1" style="cursor:pointer"><rect x="${x}" y="${y+h/2}" width="${w}" height="${h/2}" fill="transparent"/><path d="M${x+w/2} ${y+h-12} l-8 -10 h16Z" ${a}/></g>`}});
   return u},
  panel:()=>{const s=S();return `<h2>${HN[P().hide]}</h2><p>Ziya'nın defteri burada, ama raflar kayarak üstüne kapanmış. Rafların ucuna dokunarak o yöne kaydır; altın defteri sağdaki aralıktan çıkar.</p><p class="muted">Hamle: ${s.st.rm}</p><div class="row">${E.hintBtn('final')}</div>`}},

 son:{noDark:1,sky:['#3a3040','#7a5a5a','#d8a878'],
  sound:()=>({drone:[130.8,164.8,196],ev:[['bell',3,6]]}),
  art:()=>sky+shelves(120,150)+`<rect x="0" y="560" width="600" height="240" fill="#2a1c14"/>`+person(V[P().c],120,800,.95,OX)+person('ziya',300,800,1,GOLD)+V.filter((_,i)=>i!==P().c).map((k,j)=>person(k,420+j*60,800,.75,'#8a7a6a')).join(''),
  ui:()=>'',
  panel:()=>{const o=P();return `<h2>Son sayfa</h2><p>Defterin son sayfasında Ziya her şeyi yazmış: vitrindeki <b>Fener Nüshası</b> sahte. <b>${VN[o.c]}</b> başını eğiyor: "Kırk yıl önce ${FORGE[o.c]}. Ziya anladı. Onu korkuttum, o da gitti."</p><p>Defterin arasından küçük bir kâğıt düşüyor; mürekkebi taze: <i>"Hâlâ yaşıyorum. Dosyamı kapatan Fenerci'ye selam olsun. — Z."</i></p><div class="row"><button class="btn pri" data-k="end">Dosyayı kapat</button></div>`}}
};

// ---------- kanıtlar ----------
const CARDS_={
 iz:{t:'Kapıdaki iz',x:o=>`Okuma salonunun eşiğinde, kırmızı ışıkta: ${TRACE[o.c]}.`,src:'Salon (kırmızı cam)',sup:{q1:o=>V[o.c]}},
 nobet:{t:'Son giren',x:o=>`Nöbet defterine göre okuma salonuna en son ${VN[o.c]} girdi (22.30).`,src:'Bekçi kulübesi',sup:{q1:o=>V[o.c]}},
 tartisma:{t:'Gece tartışması',x:o=>`"Salondan sesler geliyordu: Ziya ile ${VS[o.c]} tartışıyordu."`,src:'Bir tanık',sup:{q1:o=>V[o.c]}},
 yalan:{t:'Parmakla gösterme',x:o=>`"Asıl ${VA[(o.c+2)%4]} sorun, o gece salonun önünde dolanıyordu."`,src:'Bir kuşkulu',sup:{q1:o=>V[(o.c+2)%4]}},
 anahtar:{t:'Tek anahtar',x:'Fikret: "Salonun tek anahtarı bendeydi. O gece kayboldu, sabah yerindeydi."',src:'Bekçi Fikret',sup:{q1:'fikret'}},
 katalog:{t:'Ziya\'nın kartı',x:'"Asıl nüsha: kayıp. Vitrindeki: sahte." — Z.',src:'Katalog dolabı',sup:{q2:'sahte'}},
 ek:{t:'Şifreli not',x:'"…sahtecilikten korkuyorum; kanıtı defterime yazdım."',src:'Kâtip masası',sup:{q2:'sahte'}},
 mektup:{t:'Ziya\'nın mektubu',x:'"Vitrindeki nüsha sahte; aslını biri sakladı. Kimin yaptığını biliyorum, kanıtım defterimde."',src:'Defter',sup:{q2:'sahte'}},
 borc:{t:'Borç dedikodusu',x:'Nermin: "Ziya\'nın borcu vardı derlerdi; kaçtı diyenler de oldu."',src:'Yardımcı kâtip Nermin',sup:{q2:'para'}},
 kavga:{t:'Eski kavga',x:'Bedia Hanım: "Ziya ile Hilmi\'nin eski bir kavgası vardı."',src:'Bağışçı Bedia Hanım',sup:{q2:'intikam'}},
 sifre:{t:'Kitap şifresi',x:o=>`Kürsüdeki kitaptan: "Son defterimi ${HMSG[o.hide].join(' ')} sakladım."`,src:'Okuma salonu',sup:{q3:o=>o.hide}},
 murekkep:{t:'Görünmez satır',x:o=>`Mektubun altında mavi ışıkta: "Defter ${HL[o.hide]}. — Z."`,src:'Defter (mavi cam)',sup:{q3:o=>o.hide}},
 isik:{t:'Gece ışığı',x:o=>`"O gece ${HN[o.yan].toLocaleLowerCase('tr')} tarafında bir ışık gördüm."`,src:'Bir tanık',sup:{q3:o=>o.yan}}};
const QUESTIONS=[
 {id:'q1',q:'O gece Ziya\'yı kim korkuttu?',need:3,opts:()=>V.map((k,i)=>[k,VN[i]]),answer:o=>V[o.c],ok:'Doğru. Üç kanıt aynı kişiyi gösteriyor.',wrong:()=>'Salona en son kim girdi, eşikte kimin izi var, tanık kimi duydu?'},
 {id:'q2',q:'Neden?',need:2,opts:()=>[['sahte','Sahte nüshayı örtbas etmek'],['para','Ziya\'nın borcu yüzünden'],['intikam','Eski bir kavganın intikamı'],['kiskanclik','Baş kâtipliği kıskandığı için']],answer:()=>'sahte',ok:'Doğru. Ziya sahteciliği fark etmişti.',
  wrong:a=>({para:'Borç lafı bir dedikodu; Ziya\'nın kendi yazdıklarına bak.',intikam:'Kavga lafını kim ortaya attı?',kiskanclik:'Bunu destekleyen bir kanıt yok.'})[a]},
 {id:'q3',q:'Ziya\'nın son defteri nerede?',need:2,opts:()=>HIDES.map(k=>[k,HN[k]]),answer:o=>o.hide,ok:'Yer belli. Atlasın son sayfasındaki kapıya dokun.',wrong:()=>'Gece görülen ışık mı, Ziya\'nın kendi yazdıkları mı?'}];
const T={TP:VS,TPF:VN,TALK:[0,1,2,3].map(i=>{const c=()=>P().c,r=()=>(i-c()+4)%4;return [
 {id:'gece',q:'O gece neredeydin?',a:o=>{const rr=(i-o.c+4)%4;return rr===0?`Evdeydim. Asıl ${VA[(o.c+2)%4]} sorun; o gece salonun önünde dolanıyordu.`:rr===1?`Kulübenin önündeydim. Salondan sesler geliyordu: Ziya ile ${VS[o.c]} tartışıyordu.`:['Cilt odasında çalışıyordum.','Kopyaları bitirip eve gittim.','Kapıları dolaştım, her yer sessizdi.','Bağış töreninin hazırlığındaydım.'][i]},card:null},
 [{id:'nusha',q:'Vitrindeki nüsha hakkında ne biliyorsun?',a:'Kırk yıl önce cildini ben yeniledim. Güzel iş çıkardım, herkes öyle der.'},{id:'borc',q:'Ziya neden gitti sence?',a:'Ziya\'nın borcu vardı derlerdi; kaçtı diyenler de oldu.',card:'borc'},{id:'anahtar',q:'Salonun anahtarı kimdeydi?',a:'Tek anahtar bendeydi. O gece kayboldu, sabah yerindeydi. Kimseye söylemedim.',card:'anahtar'},{id:'kavga',q:'Ziya\'nın düşmanı var mıydı?',a:'Ziya ile Hilmi\'nin eski bir kavgası vardı. Bilmem, belki önemlidir.',card:'kavga'}][i],
 {id:'isik',q:'O gece bir ışık gördün mü?',a:o=>(i-o.c+4)%4===3?`Gece yarısı ${HN[o.yan].toLocaleLowerCase('tr')} tarafında bir ışık gördüm.`:'Hayır, hiçbir şey görmedim.'}]})};
// konuşma kartları: tanık ve kuşkulu kişiye göre değişir
T.TALK.forEach((L,i)=>{const g=L[0];Object.defineProperty(g,'card',{get:()=>{const rr=(i-P().c+4)%4;return rr===0?'yalan':rr===1?'tartisma':null}});const l=L[2];Object.defineProperty(l,'card',{get:()=>(i-P().c+4)%4===3?'isik':null})});

EK.add(U.make({ground:'#3a2c22',PL,HN,zones:ZONES,mark:'kitap',crea:'hayalet',
 id:'usta1',tier:'usta',title:'Usta 1 · Kâtibin Son Sayfası',start:'map',scenes,
 thumb:`<rect width="80" height="80" fill="#e8d8bc"/>${rng(0,4).map(i=>`<rect x="${6+i*18}" y="14" width="14" height="40" fill="${['#7a3a2a','#3a5a4a','#6a5a2a','#3a3a5a'][i]}"/>`).join('')}<rect x="14" y="52" width="52" height="20" fill="${PARCH}" stroke="${GOLD}" stroke-width="2"/><path d="M20 62 H60" stroke="${OX}" stroke-width="2"/>`,
 blurb:'Lonca Arşivi, ilk dosya. Kırk yıl önce baş kâtip Ziya içeriden kilitli okuma salonundan kayboldu. Dün loncaya onun el yazısıyla bir kart geldi.',
 region:'Lonca kütüphanesi, kış günü',color:'#a08060',dark:.1,
 badges:[{id:'katalogcu',n:'Katalogcu',d:'Kâtibin Son Sayfası\'nda katalogu hiç hata yapmadan diz.',g:'check',t:s=>!s.st.kmiss}],
 opening:[{art:`<rect width="300" height="170" fill="#2a2030"/><rect x="70" y="40" width="160" height="96" fill="${PARCH}" stroke="${GOLD}" stroke-width="2"/><path d="M84 64 H216" stroke="${OX}"/><text x="150" y="104" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="15" fill="${INK}">"Dosyamı kapatmayın." — Z.</text>`,t:'Fenerciler Loncası\'nın arşivinde kapanmamış dosyalar var. Dün bunlardan birine posta geldi: kırk yıldır kayıp baş kâtip <b>Ziya</b>\'nın el yazısıyla bir katalog kartı.'},
  {art:`<rect width="300" height="170" fill="#1c1814"/><rect x="40" y="20" width="220" height="140" fill="${WOOD}"/><rect x="120" y="60" width="60" height="100" fill="#140e0a"/><circle cx="168" cy="110" r="4" fill="${GOLD}"/>`,t:'Kırk yıl önce bir kış gecesi Ziya okuma salonuna girdi. Sabah kapı <b>içeriden kilitliydi</b>; salon boştu.'},
  {art:`<rect width="300" height="170" fill="#2a2030"/>${person('hilmi',60,168,.6)}${person('nermin',125,168,.6)}${person('fikret',190,168,.6)}${person('bedia',255,168,.6)}`,t:'O geceyi hatırlayan dört kişi hâlâ burada. <b>Usta dosyası</b>: ipucu pahalı, ateş böceği az, yanlış çıkarım ağır. Dikkatli ol, Fenerci.'}],
 fragments:['p1','p2','p3'],
 puzzles:['katalog','ek','nobet','sifre','q1','q2','q3','final'],
 runes:[],letterFr:['p1','p2','p3'],letterTitle:'Ziya\'nın mektubu',
 cards:CARDS_,questions:QUESTIONS,
 startLenses:['mavi','kirmizi'],
 onLetter:()=>E.card('mektup'),onInk:()=>E.card('murekkep'),
 onEnter:n=>{if(n!=='map')K.entry('foldin',1200)},
 fixState:s=>{s.st.asked=s.st.asked||{}},
 lenses:{mavi:{name:'Mavi cam',desc:'Mavi ışık görünmez mürekkebi ve mum isini gösterir.'},kirmizi:{name:'Kırmızı cam',desc:'Kırmızı ışık eşikteki izleri gösterir.'}},
 inkLens:'mavi',oilRate:.2,oilPanelAt:70,
 secrets:{kedi:{name:'Kütüphane kedisi',msg:'Rafların dibinde uyuyan yaşlı kütüphane kedisi.'},mum:{name:'Ziya\'nın mumu',msg:'Mavi ışıkta masanın köşesinde kırk yıllık bir mum.'},fareu:{name:'Kâğıt faresi',msg:'Nöbet defterini kemiren fare: +1 ateş böceği.',reward:s=>s.ff+=1},baykusu:{name:'Kubbe baykuşu',msg:'Okuma salonunun penceresinde bir baykuş.'}},
 ranks:[[1350,'Lonca Ustası'],[900,'Usta Fenerci'],[-1e9,'Arşiv Kalfası']],
 choices:{q:o=>`Ziya'nın defteri elinde. <b>${VN[o.c]}</b> kırk yıllık sırrın ne olacağını bekliyor. Vitrindeki nüsha sahte; Ziya ise bir yerlerde yaşıyor.`,
  opts:[{k:'bildir',n:'Loncaya bildir',d:'Sahte nüsha ve itiraf Lonca Meclisi\'ne gider.',h:'Meclis toplandı',t:o=>`Meclis o gece toplandı. ${VN[o.c]} lonca defterinden silindi; sahte nüsha vitrinden indirildi, yerinde boş bir kadife kaldı. Ziya'nın notunu dosyaya iliştirdin.`},
   {k:'sakla',n:'Sırrı sakla',d:'Nüsha vitrinde kalır; gerçeği yalnız sen bilirsin.',h:'Vitrin kapandı',t:o=>`Vitrinin camını sildin ve kapattın. Kimse bir şey fark etmedi. ${VN[o.c]} teşekkür etmedi, yalnız başını salladı. Ziya'nın notu artık senin cebinde.`},
   {k:'ziya',n:'Ziya\'nın izini sür',d:'İtirafı dosyada bırak, kâğıdın geldiği yeri ara.',h:'Taze mürekkep',t:o=>`İtirafı dosyaya yazdın ama kimseye vermedin. Kâğıttaki taze mürekkep tuz kokuyor; Ziya denize yakın bir yerde olmalı. Bir gün karşına çıkacak.`}]},
 endText:'Kırk yıllık dosya kapandı: Fener Nüshası\'nın sahte olduğu ortaya çıktı ve Ziya\'nın hâlâ yaşadığını öğrendin.',
 teaser:'Arşivde bir sonraki dosyanın kapağında yalnız bir çan çizimi var. Altında: "Çalmayan çan."',
 generate(R){const o={};o.c=R.int(4);o.hide=R.pick(HIDES);o.yan=R.pick(HIDES.filter(h=>h!==o.hide));
  // katalog
  {const pr=R.shuffle(PAIRS).slice(0,3),w=R.shuffle(pr.flat());const ord=w.map((x,i)=>i).sort((a,b)=>cmpTR(w[a],w[b]));o.kt={w,ord}}
  // ekler
  o.ek=[R.pick(WORDS),R.pick(STORYW)];
  // nöbet
  for(let t=0;t<500&&!o.nb;t++){const rest=R.shuffle([0,1,2,3].filter(x=>x!==o.c)),p=[...rest,o.c];const cand=[];
   for(let a=0;a<4;a++){cand.push(['nf',a]);for(let k=0;k<3;k++){cand.push(['at',a,k]);cand.push(['nt',a,k])}for(let b=0;b<4;b++)if(a!==b){cand.push(['bf',a,b]);if(a<b){cand.push(['ad',a,b]);cand.push(['na',a,b])}}}
   const good=R.shuffle(cand.filter(cl=>clueOK(cl,p)&&!(cl[0]==='at'&&cl[1]===o.c)));const cl=[];
   for(const c of good){const before=PERMS.filter(q=>cl.every(x=>clueOK(x,q))).length,after=PERMS.filter(q=>[...cl,c].every(x=>clueOK(x,q))).length;if(after<before)cl.push(c);if(after===1)break}
   if(PERMS.filter(q=>cl.every(x=>clueOK(x,q))).length===1&&cl.length>=4&&cl.length<=6){let start;do start=R.shuffle([0,1,2,3]);while(start.join()===p.join());o.nb={p,cl,start}}}
  // kitap şifresi
  {const msg=['Son','defterimi',...HMSG[o.hide],'sakladım'],slots=R.shuffle(rng(0,30)).slice(0,msg.length);const fill=R.shuffle(FILL);const page=rng(0,6).map(r=>rng(0,5).map(c=>{const k=slots.indexOf(r*5+c);return k>=0?msg[k]:fill[(r*5+c)%fill.length]}));
   o.sf={page,pos:slots,code:slots.map(i=>`${Math.floor(i/5)+1}·${i%5+1}`).join('  ')}}
  // kayan raflar
  for(let t=0;t<400&&!o.rh;t++){const B=[{h:1,r:2,len:2}],pos=[R.int(2)];const g=()=>occ(B,pos);const n=9+R.int(3);let tries=0;
   while(B.length<n&&tries++<200){const h=R.int(2),len=R.int(4)?2:3;if(h){const r=R.pick([0,1,3,4,5]),c=R.int(RN-len+1);const G=g();if(rng(0,len).some(k=>G[r*RN+c+k]>=0))continue;B.push({h:1,r,len});pos.push(c)}
    else{const c=R.int(RN),r=R.int(RN-len+1);const G=g();if(rng(0,len).some(k=>G[(r+k)*RN+c]>=0))continue;B.push({h:0,c,len});pos.push(r)}}
   const path=rhSolve(B,pos,12000);if(path&&path.length>=13&&path.length<=40)o.rh={B,start:pos,min:path.length}}
  o.izp=R.pick([[120,700],[300,620],[480,700],[220,760]]);
  do{o.ltrOrd=R.shuffle([0,1,2])}while(o.ltrOrd.join()==='0,1,2');do{o.ltrFlip=[0,1,2].map(()=>R.int(2))}while(!o.ltrFlip.some(Boolean));
  return o},
 freshState:o=>({kseq:[],kmiss:0,eq:0,eb:[],emiss:0,no:[...o.nb.start],ns:null,nmiss:0,sw:[],smiss:0,rp:[...o.rh.start],rm:0,asked:{}}),
 letter:()=>['"Vitrindeki nüsha sahte; aslını biri sakladı."','"Kimin yaptığını biliyorum, kanıtım defterimde."','"Defterimi saklayıp gideceğim. — Z."'],
 ink:o=>`Defter ${HL[o.hide]}. — Z.`,
 evidence:(o,s)=>`<h3>Nöbet defteri</h3><p>${s.done.nobet?o.nb.p.map((v,i)=>`${TT[i]} ${VN[v]}`).join('<br>'):'<span class="muted">Henüz çözülmedi.</span>'}</p>`,
 hints:{katalog:o=>{const st=S().st,n=o.kt.ord[st.kseq.length];return n==null?'Hepsi dizildi.':`Sıradaki kart: ${o.kt.w[n]}.`},
  ek:o=>{const st=S().st,w=o.ek[Math.min(st.eq,o.ek.length-1)];return `${w.join(' + ')}.`},
  nobet:o=>`Doğru sıra: ${o.nb.p.map((v,i)=>`${TT[i]} ${VS[v]}`).join(', ')}.`,
  sifre:o=>{const st=S().st,i=o.sf.pos[st.sw.length];return i==null?'Bitti.':`Sıradaki kelime: ${Math.floor(i/5)+1}. satır, ${i%5+1}. kelime: "${o.sf.page[Math.floor(i/5)][i%5]}".`},
  final:o=>{const st=S().st,p=rhSolve(o.rh.B,st.rp,60000);if(!p||!p.length)return 'Defter çıkışa hazır.';const [i,d]=p[0],b=o.rh.B[i];return `Sıradaki hamle: ${i===0?'altın defteri':String.fromCharCode(64+i)+' rafını'} ${b.h?(d>0?'sağa':'sola'):(d>0?'aşağı':'yukarı')}. En kısa çözüm ${p.length} hamle.`},
  pano:'Kim için üç kanıt: eşikteki iz (kırmızı cam), nöbet sırası ve tanığın duyduğu tartışma. Neden için Ziya\'nın kendi yazdıkları. Nerede için kitap şifresi ve mektubun görünmez satırı. Borç, kavga, anahtar ve gece ışığı yanıltabilir.'},
 actions:{kt:kTap,eg:eTap,echk:eChk,nt:nTap,nchk:nChk,sw:sTap,rh:rMove,
  hideout:()=>{if(!qsDone())return;E.go('raf');setTimeout(()=>E.toast(`${HN[P().hide]}… Raflar kaymış!`),700)},
  talk:b=>K.talk(+b,T),ask:b=>K.ask(b,T)}
}));
})();
