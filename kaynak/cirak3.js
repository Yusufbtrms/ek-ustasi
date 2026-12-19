// Çırak 3: Yırtık Mektup. Öğrettiği: Defter, mektup parçalarını birleştirmek, renkli cam ve görünmez mürekkep.
// Hikâye: postacının çantası rüzgârda yırtıldı; Nazım'a gelen mektubun üç parçası köye dağıldı.
(()=>{
const E=EK,SFX=E.SFX,K=E.kit,CR=E.cirak,up=K.up,rng=K.rng;
const S=()=>E.S,P=()=>E.P;
const INK='#3a2418',RUST='#c8603a',GOLD='#ffcf6b',CREAM='#fff8ec';
const sky=`<rect width="600" height="800" fill="url(#sky)"/>`;
const tile=(x,y,w,h,ch,o={})=>K.tile(x,y,w,h,ch,{st:'#8a6a4a',c:INK,bg:CREAM,...o});
const ground=(y,c='#a8703a')=>`<path d="M0 800 V${y} Q150 ${y-22} 300 ${y} T600 ${y-12} V800Z" fill="${c}"/>`;
const leaves=n=>rng(0,n).map(i=>`<path transform="translate(${(i*131)%600},${(i*77)%700}) rotate(${i*47})" d="M0 0 Q6 -8 12 0 Q6 8 0 0Z" fill="${['#e0803a','#c8503a','#f0b040'][i%3]}" opacity=".8" class="${i%3?'':'drift'}"/>`).join('');
const PL=[['degirmen','Değirmen',140,430],['cesme','Çeşme',460,450],['pazar','Pazar yeri',300,640]];
const MEET=[['kopru','Taş köprü'],['cinar','Çınar altı'],['kuyubasi','Kuyu başı']];
const MXY={kopru:[110,250],cinar:[300,200],kuyubasi:[490,250]};
const done=k=>!!S().done[k];
function frag(k,f,msg){const s=S();s.done[k]=1;E.pts(100,300,300);E.gain([f],msg);
 if(Object.keys(s.fr).length===1)CR.coach('defter','Defter','Bulduğun mektup parçaları <b>Defter</b>\'e girer. Sağ üstteki <b>Defter</b> düğmesine basıp bakabilirsin. Üç parça toplanınca orada birleştireceksin.');E.render()}
// ---------- değirmen: eksik harf ----------
const WORDS=['KAPI','ELMA','KİTAP','FENER','DEFTER','MEKTUP','ÇEŞME','DEĞİRMEN','KÖPRÜ','PAZAR','ÇINAR','POSTACI'];
const ABC='ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ';
function hTap(c){const s=S(),o=P().eh,st=s.st;if(done('degirmen'))return;const W=o[st.hq];
 if(c===W.w[W.i]){SFX.good();st.hq++;if(st.hq>=o.length)return frag('degirmen','m1','Değirmenin kanadına takılmış bir mektup parçası!');return E.renderUI()}
 SFX.bad();E.pts(-10,300,600);E.toast(`"${W.w.slice(0,W.i)+c+W.w.slice(W.i+1)}" diye bir kelime yok.`);E.renderUI()}
// ---------- çeşme: sayı dizisi ----------
function nTap(v){const s=S(),o=P().sd,st=s.st;if(done('cesme'))return;const Q=o[st.nq];
 if(+v===Q.a){SFX.good();st.nq++;if(st.nq>=o.length)return frag('cesme','m2','Çeşmenin oluğunda ıslak bir mektup parçası!');return E.renderUI()}
 SFX.bad();E.pts(-10,300,600);E.toast('Sayılar arasındaki farka bak.');E.renderUI()}
// ---------- pazar: terazi ----------
const WT=[1,2,4,8];
function tTap(i){const s=S(),o=P().tz,st=s.st;if(done('pazar'))return;i=+i;st.tw[i]^=1;SFX.tone(300+i*80,.08,'triangle',.04);
 const sum=WT.reduce((a,w,j)=>a+(st.tw[j]?w:0),0);if(sum===o.t)return frag('pazar','m3','Terazi dengelendi! Kefenin altından bir mektup parçası çıktı.');E.renderUI()}
function meet(k){const s=S();if(!s.ltr.ok)return E.toast('Önce Defter\'de mektubu birleştir.');if(!s.ltr.ink)return E.toast('Mektubun altında görünmez bir yazı var: Defter\'i aç, mavi camı seç ve yazının üstünü ov.');
 if(k!==P().meet){SFX.bad();E.pts(-10,300,500);return E.toast('Burada kimse yok. Görünmez yazıyı yeniden oku.')}s.done.bulusma=1;E.pts(100,300,300);E.go('son')}

const scenes={
 map:{dark:.1,sky:['#e89860','#f8c890','#fff0d8'],
  sound:()=>({wind:[500,.03],ev:[['crow',8,14]]}),
  hid:()=>[{id:'sincap',x:540,y:520,kind:'secret',art:`<g transform="translate(540,520)" fill="${INK}"><ellipse rx="12" ry="9"/><circle cx="10" cy="-8" r="6"/><path d="M-10 0 Q-30 -10 -18 -28 Q-6 -20 -10 0Z"/></g>`},{id:'yag1',x:60,y:750,kind:'oil',art:K.oil(60,750)}],
  art:()=>sky+leaves(16)+ground(470,'#c8803a')+CR.tree(300,470,1,'#5a3020')+`<g transform="translate(140,470)"><path d="M-24 0 L-16 -90 H16 L24 0Z" fill="${INK}"/><g transform="translate(0,-80)" class="spin">${[0,90,180,270].map(a=>`<path transform="rotate(${a})" d="M-4 0 L-10 -60 H10 L4 0Z" fill="${INK}"/>`).join('')}</g></g>`+ground(600,'#a8703a'),
  ui:()=>{const s=S();let u='';PL.forEach(([k,n,x,y])=>u+=CR.mark(k,n,x,y,{done:done(k),hot:!done(k),ink:INK}));
   if(s.ltr.ok)MEET.forEach(([k,n])=>{const [x,y]=MXY[k];u+=CR.mark(k,n,x,y,{hot:s.ltr.ink,ink:'#5a3a8a',key:'meet:'+k})});return u},
  panel:()=>{const s=S(),n=PL.filter(p=>done(p[0])).length;
   if(s.ltr.ok)return `<h2>Sonbahar akşamı</h2><p>${s.ltr.ink?'Görünmez yazı buluşma yerini söylüyor. Haritada <b>o yere</b> dokun.':'Mektup birleşti ama altında boşluk var: görünmez mürekkep! <b>Defter</b>\'i aç, mavi camı seç ve yazının üstünü parmağınla ov.'}</p>${CR.tip(s.lenses.mavi?'Renkli camlar fenerinin ışığını değiştirir. Sağ üstteki yuvarlak düğmelerle camı seçersin.':'Mavi camı henüz bulmadın. Çeşmenin çevresini fenerinle ara.')}`;
   return `<h2>Sonbahar akşamı</h2><p>Postacı Hilmi'nin çantası rüzgârda yırtıldı. Öğretmen Nazım'a gelen bir mektup <b>üç parçaya</b> ayrılıp köye dağıldı. Nazım: "Parçaları bul, Defter'de birleştir."</p><p class="muted">Bulunan parça: ${n}/3</p>${CR.tip(n?'Bulduğun parçaları <b>Defter</b>\'de görebilirsin.':'Üç yerde de bir bulmaca ve bir mektup parçası var.')}`}},
 degirmen:{dark:.12,sky:['#e8a070','#f8d0a0','#fff4e0'],
  sound:()=>({wind:[600,.04],ev:[['creak',3,6]]}),
  art:()=>sky+leaves(10)+ground(680,'#c8803a')+`<g transform="translate(470,680)"><path d="M-40 0 L-28 -200 H28 L40 0Z" fill="${INK}"/></g>`,
  ui:()=>{const s=S(),o=P().eh,st=s.st,ok=done('degirmen');let u='';if(ok)return `<text x="300" y="330" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="28" fill="${INK}">${o.map(W=>W.w).join(' · ')}</text>`;
   const W=o[st.hq],n=W.w.length,cw=Math.min(60,460/n);[...W.w].forEach((c,i)=>u+=tile(300-n*cw/2+i*cw+3,220,cw-6,70,i===W.i?'?':c,{fs:28,bg:i===W.i?'#fff2b0':CREAM}));
   W.opt.forEach((c,i)=>u+=tile(90+i*110,400,90,80,c,{k:'eh:'+c,fs:34}));
   u+=`<text x="300" y="350" text-anchor="middle" font-family="Inter" font-weight="700" font-size="16" fill="${INK}">${st.hq+1}/${o.length}</text>`;return u},
  panel:()=>done('degirmen')?`<h2>Değirmen</h2><p>Değirmenin kanadına takılan parça artık Defter'inde.</p><div class="row">${CR.back}</div>`:
   `<h2>Değirmen</h2><p>Değirmenin tabelasındaki kelimelerden birer harf düşmüş. <b>Eksik harfi</b> seç.</p><div class="row">${E.hintBtn('degirmen')}${CR.back}</div>`},
 cesme:{dark:.42,sky:['#c87a5a','#e8b090','#f8dcc0'],
  sound:()=>({water:[900,.05],ev:[['drip',2,4]]}),
  hid:()=>[{id:'mavicam',x:P().cam[0],y:P().cam[1],kind:'lens',give:'mavi',art:`<g transform="translate(${P().cam[0]},${P().cam[1]})"><circle r="14" fill="#3aa0ff" opacity=".85" stroke="#fff" stroke-width="2"/><circle cx="-4" cy="-4" r="4" fill="#fff" opacity=".7"/></g>`}],
  art:()=>sky+leaves(8)+ground(700,'#a8703a')+`<rect x="200" y="420" width="200" height="200" rx="10" fill="#8a7a6a" stroke="${INK}" stroke-width="3"/><path d="M300 470 V520" stroke="${INK}" stroke-width="8"/><path d="M296 520 Q300 560 304 520" stroke="#6ab0e0" stroke-width="3" fill="none"/>`,
  ui:()=>{const s=S(),o=P().sd,st=s.st,ok=done('cesme');if(ok)return '';const Q=o[st.nq];let u=`<rect x="80" y="140" width="440" height="100" rx="12" fill="${CREAM}" stroke="${INK}" stroke-width="2"/>`;
   Q.s.forEach((v,i)=>u+=`<text x="${140+i*85}" y="205" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="34" fill="${INK}">${v}</text>`);u+=`<text x="${140+Q.s.length*85}" y="205" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="34" fill="${RUST}">?</text>`;
   Q.opt.forEach((v,i)=>u+=tile(120+i*130,280,100,70,String(v),{k:'nd:'+v,fs:30}));u+=`<text x="300" y="390" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${CREAM}">${st.nq+1}/${o.length}</text>`;return u},
  panel:()=>{const s=S();return done('cesme')?`<h2>Çeşme</h2><p>Parça Defter'inde.${s.lenses.mavi?'':' Çeşmenin dibinde bir şey parlıyor gibiydi; fenerinle bakmadın mı?'}</p>${s.lenses.mavi?'':CR.tip('Karanlık köşelere fenerini gezdir: burada <b>renkli bir cam</b> var.')}<div class="row">${CR.back}</div>`:
   `<h2>Çeşme</h2><p>Çeşmenin taşına kazınmış sayı dizileri: sıradaki sayı hangisi?</p>${CR.tip('Burası karanlık. Bulmacadan sonra fenerinle etrafa bak; parlayan bir şey var.')}<div class="row">${E.hintBtn('cesme')}${CR.back}</div>`}},
 pazar:{dark:.1,sky:['#e89060','#f8c080','#ffecc8'],
  sound:()=>({drone:[146.8],ev:[['bird',5,9],['clap',12,20]]}),
  art:()=>sky+leaves(8)+ground(700,'#c8803a')+`<path d="M60 360 L300 260 L540 360Z" fill="${RUST}"/><rect x="80" y="360" width="440" height="20" fill="${INK}"/>`,
  ui:()=>{const s=S(),o=P().tz,st=s.st,ok=done('pazar'),sum=WT.reduce((a,w,j)=>a+(st.tw[j]?w:0),0),tilt=ok?0:Math.max(-14,Math.min(14,(o.t-sum)*2));let u='';
   u+=`<path d="M300 620 V440" stroke="${INK}" stroke-width="8"/><g transform="rotate(${tilt} 300 440)"><path d="M140 440 H460" stroke="${INK}" stroke-width="6"/><path d="M140 440 L110 500 H170Z M460 440 L430 500 H490Z" fill="none" stroke="${INK}" stroke-width="2"/><rect x="104" y="500" width="72" height="10" fill="${INK}"/><rect x="424" y="500" width="72" height="10" fill="${INK}"/>
<g transform="translate(140,486)"><circle r="20" fill="#e85a3a"/><text y="7" text-anchor="middle" font-family="Inter" font-weight="800" font-size="18" fill="#fff">${o.t}</text></g>
${WT.map((w,j)=>st.tw[j]?`<rect x="${430+j*16}" y="${492-w*1.5}" width="14" height="${8+w*1.5}" fill="#8a8a9a" stroke="${INK}"/>`:'').join('')}</g>`;
   u+=`<text x="300" y="250" text-anchor="middle" font-family="Inter" font-weight="700" font-size="18" fill="${INK}">Sol kefe: ${o.t} kilo elma · Sağ kefe: ${sum} kilo</text>`;
   WT.forEach((w,j)=>u+=tile(90+j*110,650,90,70,w+' kg',{k:ok?null:'tw:'+j,fs:22,bg:st.tw[j]?'#fff2b0':CREAM}));return u},
  panel:()=>done('pazar')?`<h2>Pazar yeri</h2><p>Terazi dengede; parça Defter'inde.</p><div class="row">${CR.back}</div>`:
   `<h2>Pazar yeri</h2><p>Manavın terazisi dengesiz. Sol kefede elmalar var; sağ kefeye <b>ağırlık</b> koyup terazileri eşitle. Bir ağırlığa dokununca kefeye konur, yine dokununca kalkar.</p><div class="row">${E.hintBtn('pazar')}${CR.back}</div>`},
 son:{noDark:1,sky:['#f0a070','#f8d0a8','#fff4e0'],
  sound:()=>({drone:[146.8,196,246.9],ev:[['bird',3,6]]}),
  art:()=>sky+leaves(10)+ground(640,'#c8803a')+CR.tree(300,640,1.3,'#7a4030')+CR.person('nazim',170,800,1,'#5a3a2a',GOLD)+CR.person('cirak',280,800,.95,'#5a3a2a',GOLD)+`<g transform="translate(450,800) scale(1)"><path d="M-26 0 Q-32 -60 -14 -84 Q0 -94 14 -84 Q32 -60 26 0Z" fill="#5a3a2a"/><circle cx="0" cy="-100" r="15" fill="#5a3a2a"/><path d="M-20 -110 H20 L12 -126 H-12Z" fill="#5a3a2a"/><rect x="18" y="-60" width="26" height="34" fill="#8a6a4a"/></g>`,
  ui:()=>'',
  panel:()=>`<h2>${MEET.find(m=>m[0]===P().meet)[1]}</h2><p>Buluşma yerinde, sırtında heybesiyle bekleyen biri: <b>Gezgin Selim</b>, Öğretmen Nazım'ın eski öğrencisi. "Mektubum yırtıldı demek? Ama sen yine de buldun beni." Sonra sesini alçaltıyor: "Kasabada biri köylerin tapularını soruyor. Kendine <b>'Usta'</b> diyormuş."</p>${CR.tip('Defter\'i iyi kullandın. Sıradaki ders: <b>Pano</b> ve kanıt.')}<div class="row"><button class="btn pri" data-k="end">Bölümü bitir</button></div>`}
};

EK.add({...CR.base,
 id:'cirak3',title:'Çırak 3 · Yırtık Mektup',start:'map',scenes,requires:'cirak2',
 thumb:`<rect width="80" height="80" fill="#e89860"/><rect y="50" width="80" height="30" fill="#c8803a"/><rect x="22" y="18" width="36" height="44" fill="${CREAM}" transform="rotate(-8 40 40)"/><path d="M24 34 H54 M26 42 H50" stroke="${INK}" stroke-width="2" transform="rotate(-8 40 40)"/><path d="M30 18 L36 30 L28 40 L36 52" stroke="#e89860" stroke-width="3" fill="none" transform="rotate(-8 40 40)"/>`,
 blurb:'Rüzgâr bir mektubu üç parçaya ayırdı. Parçaları bul, Defter\'de birleştir, görünmez yazıyı oku.',region:'Değirmen köyü, sonbahar',color:'#e89860',dark:.1,
 cardMsg:'İpucu bulundu: ',
 badges:[{id:'postaci',n:'Yardımcı Postacı',d:'Yırtık Mektup\'ta hiç ipucu almadan buluşma yerini bul.',g:'leaf',t:s=>!s.hints}],
 opening:[{art:`<rect width="300" height="170" fill="#e89860"/>${leaves(12)}<rect x="110" y="60" width="80" height="60" fill="#8a6a4a" transform="rotate(10 150 90)"/>`,t:'Sonbahar rüzgârı esiyor. Postacı Hilmi\'nin eski çantası yırtıldı; mektuplar havada uçuşuyor.'},
  {art:`<rect width="300" height="170" fill="#f8c890"/>${[0,1,2].map(i=>`<rect x="${70+i*60}" y="${50+i*12}" width="50" height="40" fill="${CREAM}" transform="rotate(${i*14-14} ${95+i*60} ${70+i*12})"/>`).join('')}`,t:'Biri Öğretmen Nazım\'a yazılmış. <b>Üç parçaya</b> ayrılıp köyün üç yerine savruldu.'},
  {art:`<rect width="300" height="170" fill="#c87a5a"/>${CR.person('nazim',150,168,.75,'#5a3a2a',GOLD)}`,t:'Nazım: "Parçaları bul. <b>Defter</b>\'ine koy ve birleştir. Bu mektubu yazan biri, bir yerde beni bekliyor olabilir."'}],
 fragments:['m1','m2','m3'],puzzles:['degirmen','cesme','pazar','bulusma'],letterFr:['m1','m2','m3'],letterTitle:'Nazım\'a gelen mektup',
 cards:{},questions:[],
 lenses:{mavi:{name:'Mavi cam',desc:'Mavi ışık görünmez mürekkebi gösterir.'}},inkLens:'mavi',
 onLetter:()=>CR.coach('ink','Görünmez mürekkep','Mektubun altında boş görünen bir şerit var: <b>görünmez mürekkep</b>. Mavi camı seç (sağ üstteki mavi düğme), sonra Defter\'de şeridin üstünü parmağınla ov.'),
 onEnter:n=>{if(n==='cesme'&&!S().lenses.mavi)CR.coach('cesme','Karanlık çeşme','Burası karanlık. Bulmacayı çözmek için fenere gerek yok, ama çevrede <b>parlayan bir şey</b> var: fenerinle ara.')},
 secrets:{sincap:{name:'Sincap',msg:'Ağacın dibinde fındık saklayan bir sincap.'}},
 ranks:[[600,'Dikkatli Çırak'],[-1e9,'Çalışkan Çırak']],
 endText:'Mektubu birleştirdin, görünmez yazıyı okudun ve buluşma yerini buldun.',
 teaser:'Selim\'in heybesinde bir kâğıt: "Usta" imzalı, bir tapu listesi…',
 next:'Kurabiye Kavanozu',
 generate(R){const o={};
  o.eh=R.shuffle(WORDS).slice(0,3).map(w=>{const i=1+R.int(w.length-1),c=w[i],opt=new Set([c]);while(opt.size<4)opt.add(R.pick([...ABC]));return {w,i,opt:R.shuffle([...opt])}});
  o.sd=rng(0,3).map(j=>{const st=[2,3,5,10][R.int(4)],a0=1+R.int(6),down=j===2&&R.int(2);const s=rng(0,4).map(i=>down?a0+st*4-i*st:a0+i*st);const a=down?a0:a0+4*st;const opt=new Set([a]);while(opt.size<4){const d=a+R.pick([-st,st,1,-1,2*st]);if(d>0)opt.add(d)}return {s,a,opt:R.shuffle([...opt])}});
  o.tz={t:3+R.int(12)};o.meet=R.pick(MEET)[0];o.cam=R.pick([[90,700],[520,680],[110,330],[500,300]]);
  return CR.ltr(R,o)},
 freshState:()=>({coach:{},hq:0,nq:0,tw:[0,0,0,0]}),
 letter:()=>['"Sevgili hocam, köye dönüyorum."','"Sana anlatmam gereken önemli bir şey var."','"Kimse duymasın; buluşalım. — Selim"'],
 ink:o=>`Buluşma yeri: ${MEET.find(m=>m[0]===o.meet)[1]}`,
 evidence:()=>'',
 hints:{degirmen:o=>{const W=o.eh[Math.min(S().st.hq,2)];return `Kelime: ${W.w}.`},cesme:o=>{const Q=o.sd[Math.min(S().st.nq,2)];return `Sayılar her adımda ${Math.abs(Q.s[1]-Q.s[0])} ${Q.s[1]>Q.s[0]?'artıyor':'azalıyor'}. Cevap ${Q.a}.`},
  pazar:o=>`Sağ kefeye şunları koy: ${WT.filter(w=>o.tz.t&w).join(' kg, ')} kg.`},
 actions:{eh:hTap,nd:nTap,tw:tTap,meet}
});
})();
