// Vaka 1: Değirmencinin Kaybı. Sadece veri ve bu vakaya özel bulmacalar; motor motor.js içinde.
(()=>{
const E=EK,A=E.Art,{G,RIM}=A,SFX=E.SFX;
const S=()=>E.S,P=()=>E.P;
const PATHS=['orman','dere','mezarlik','tepe'];
const PN={orman:'orman',dere:'dere',mezarlik:'mezarlık',tepe:'tepe'};
const cap=s=>s[0].toLocaleUpperCase('tr')+s.slice(1);
const PEOPLE=['Fırıncı','Ebe Nine','Çoban','Bekçi'];
const PEOPLE_DI=["Fırıncı'ydı","Ebe Nine'ydi","Çoban'dı","Bekçi'ydi"];
const CHECK='M-7 0 L-2 6 L8 -6';

// ---------- bulmaca üreticileri ----------
const LINK=[[0,1],[1,2],[2,0]];
function ahirDist(r){const q=[[r,0]],v=new Set([r.join()]);while(q.length){const [x,d]=q.shift();if(x.every(a=>!a))return d;for(let i=0;i<3;i++){const n=[...x];LINK[i].forEach(j=>n[j]=(n[j]+1)%4);if(!v.has(n.join())){v.add(n.join());q.push([n,d+1])}}}return -1}
function truth(s,p,L){switch(s.t){case 'not':return p!==s.a;case 'or':return p===s.a||p===s.b;case 'nor':return p!==s.a&&p!==s.b;case 'went':return p===s.a;case 'liar':return s.i===L;case 'true':return s.i!==L}}
function genLogic(R,o,lv){const target=R.pick(PATHS),TY=lv==='kolay'?['not','or','nor','went','not','or','nor']:['not','or','nor','went','not','or','nor','meta','meta'];for(let n=0;n<6000;n++){let meta=0;
  const st=[0,1,2,3].map(i=>{const t=R.pick(TY);if(t==='meta'&&!meta){meta=1;let j;do j=R.int(4);while(j===i);return{t:R.f()<.7?'liar':'true',i:j}}const [a,b]=R.shuffle(PATHS);return{t:t==='meta'?'not':t,a,b}});
  if(st.filter(s=>s.t==='went').length>1||(lv==='usta'&&!meta))continue;
  const sols=[];for(const p of PATHS)for(let L=0;L<4;L++)if(st.every((s,k)=>truth(s,p,L)===(k!==L)))sols.push([p,L]);
  if(sols.length===1&&sols[0][0]===target){o.st=st;[o.path,o.liar]=sols[0];return}}
 o.st=[{t:'not',a:'orman'},{t:'or',a:'dere',b:'mezarlik'},{t:'liar',i:1},{t:'nor',a:'tepe',b:'mezarlik'}];o.path='dere';o.liar=2}
const say=s=>{switch(s.t){case 'not':return `Değirmenci ${PN[s.a]} yoluna gitmedi.`;case 'or':return `${cap(PN[s.a])} yoluna ya da ${PN[s.b]} yoluna gitti.`;case 'nor':return `Ne ${PN[s.a]} yoluna ne de ${PN[s.b]} yoluna gitti.`;case 'went':return `Onu ${PN[s.a]} yoluna saparken gördüm.`;case 'liar':return `${PEOPLE[s.i]} yalan söylüyor.`;case 'true':return `${PEOPLE[s.i]} doğru söylüyor.`}};

// Orman: dik ekran için 5 sütun × 8 satır. Sandık sol üstte, sen sağ altta başlıyorsun.
const OLD=['...T.B.C','.......B','T.BTTB..','.......T','..B.....'];
const GRID=Array.from({length:8},(_,r)=>Array.from({length:5},(_,c)=>OLD[c][7-r]).join(''));
const BASEP=[[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[6,2],[6,3],[5,3],[4,3],[3,3],[2,3],[1,3],[1,2]].map(([x,y])=>[y,7-x]);
const START=[4,7],CW=104,CH=84,OX=40,OY=72;
const cell=(x,y)=>GRID[y]&&GRID[y][x];
const patrol=()=>P().wdir>0?BASEP:[...BASEP].reverse();
function wdir(pt,i){const a=pt[i],b=pt[(i+1)%pt.length];return[b[0]-a[0],b[1]-a[1]]}
function seen(pt,wi,K=(P()&&P().sight)||3){const [x,y]=pt[wi],[dx,dy]=wdir(pt,wi),out=[];for(let k=1;k<=K;k++){const cx=x+dx*k,cy=y+dy*k,c=cell(cx,cy);if(!c||c==='T'||c==='B')break;out.push([cx,cy])}return out}
function caught(pt,p,w,K){const [wx,wy]=pt[w];if(p[0]===wx&&p[1]===wy)return true;if(cell(...p)==='B')return false;return seen(pt,w,K).some(([x,y])=>x===p[0]&&y===p[1])}
function solve(pt,w0,K){if(caught(pt,START,w0,K))return -1;const N=pt.length,q=[[...START,w0,0]],v=new Set([START+','+w0]);
 while(q.length){const [x,y,w,d]=q.shift();for(const [dx,dy] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,c=cell(nx,ny);if(!c||c==='T')continue;
  if(c==='C'&&(dx||dy))return d+1;if((dx||dy)&&caught(pt,[nx,ny],w,K))continue;const nw=(w+1)%N;if(caught(pt,[nx,ny],nw,K))continue;const k=nx+','+ny+','+nw;if(v.has(k))continue;v.add(k);q.push([nx,ny,nw,d+1])}}return -1}

// ---------- vaka verisi ----------
const LOC=[['kuyu','Kuyu',150,715],['ahir','Ahır',455,655],['tarla','Tarla',150,575],['meydan','Meydan',450,500],['orman','Orman kenarı',120,425]];
const allDone=()=>LOC.every(l=>S().done[l[0]]);
const LM={dere:['suyun kenarında','M-30 0 q7.5 -8 15 0 t15 0 t15 0 t15 0 M-30 10 q7.5 -8 15 0 t15 0 t15 0 t15 0',1],mezarlik:['mezarlığın yanında','M-22 12 v-18 a8 8 0 0 1 16 0 v18Z M4 12 v-14 a7 7 0 0 1 14 0 v14Z M-30 12 H30',0],tepe:['tepenin üstünde','M-34 12 Q0 -30 34 12Z',0],orman:['ağaçların arasında','M-26 12 L-16 -12 L-6 12Z M-8 12 L4 -20 L16 12Z M12 12 L22 -8 L32 12Z',0]};
const lm=(k,c)=>LM[k][2]?`<path d="${LM[k][1]}" stroke="${c}" stroke-width="3" fill="none"/>`:`<path d="${LM[k][1]}" fill="${c}"/>`;

const SEQ=()=>P().seq,ANS=()=>[...P().seq].reverse();
const STX=[90,230,370,510];
const glyph=['M0 -12 V12 M0 -6 L8 -12 M0 0 L8 -6','M-6 -12 V12 M6 -12 V12 M-6 0 L6 -8','M0 -12 L8 0 L0 12 L-8 0Z','M-8 -10 L8 10 M8 -10 L-8 10 M0 -12 V12'];
let wellPlaying=0,litStone=-1;
const PART=['M0 -34 Q22 -6 13 14 Q0 28 -13 14 Q-22 -6 0 -34Z','M-4 -22 Q-18 -6 -10 12 Q-3 16 2 9 Q-8 0 -4 -22Z','M7 -26 Q22 -8 10 12 Q6 16 2 9 Q12 -4 7 -26Z'];
const POFF=[[0,0],[-24,10],[24,10]];
const composite=r=>POFF.map(([x,y],i)=>`<path d="${PART[i]}" transform="translate(${x},${y}) rotate(${r[i]*90})"/>`).join('');
const FORMS={'korku+luk':'korkuluk','korku+siz':'korkusuz','korku+ci':'korkucu','karga+luk':'kargalık','karga+siz':'kargasız','karga+ci':'kargacı'};
const CARDS={luk:['-luk','eşya / araç'],siz:['-sız','yokluk'],ci:['-cı','yapan kişi'],cik:['-çuk','küçültme'],suz:['-suz','yokluk'],cu:['-çu','yapan kişi']};
const cardRow=keys=>`<div class="row">${keys.map(k=>`<button class="card${S().sel===k?' sel':''}" data-k="card:${k}">${CARDS[k][0]}<small>${CARDS[k][1]}</small></button>`).join('')}</div>`;
const back=`<button class="btn" data-k="go:map">Haritaya dön</button>`;

function crowArt(x,y,i){return `<g transform="translate(${x},${y}) scale(${i%2?-1:1},1)"><path d="M-14 0 Q-20 -24 2 -28 Q18 -26 22 -10 L34 2 L12 2Z" fill="${G}" stroke="${RIM}" stroke-width=".8"/><circle cx="-8" cy="-30" r="10" fill="${G}"/><path d="M-17 -31 L-30 -27 L-17 -24Z" fill="#c9a24a"/><circle cx="-11" cy="-32" r="1.8" fill="#ffd23f"/></g>`}
const scarecrow=()=>`<path d="M-4 0 V-150 M-64 -118 H60" stroke="${G}" stroke-width="9"/><path d="M-36 -124 L32 -124 L26 -60 L-30 -60Z" fill="#1a1208" stroke="#ffb547" stroke-width="1.2"/><circle cx="-2" cy="-144" r="18" fill="#2a1d0e" stroke="#ffb547" stroke-width="1.2"/><path d="M-30 -156 L26 -156 L14 -166 L10 -190 L-14 -190 L-18 -166Z" fill="${G}" stroke="#ffb547" stroke-width="1"/><circle cx="-8" cy="-146" r="2.6" fill="#ffcf6b" filter="url(#gl)"/><circle cx="5" cy="-146" r="2.6" fill="#ffcf6b" filter="url(#gl)"/><path d="M-9 -134 q7 4 14 0" stroke="#ffcf6b" stroke-width="1.5" fill="none"/>`;
function villager(i,x,y){const hat=[`<path d="M-16 -112 Q-18 -132 0 -134 Q18 -132 16 -112Z" fill="#cfd6e0" opacity=".85"/>`,`<path d="M-22 -92 Q0 -128 22 -92 L18 -60 L-18 -60Z" fill="${G}"/>`,`<path d="M30 -120 Q42 -126 40 -110 M36 -112 V0" stroke="${G}" stroke-width="4" fill="none"/>`,`<path d="M-18 -116 H18 L14 -126 H-14Z" fill="${G}"/><path d="M24 -60 v18" stroke="#6a5a40" stroke-width="1.5"/><rect x="18" y="-42" width="12" height="16" rx="2" fill="#ffcf6b" filter="url(#gl)" class="flick"/>`][i];
 const liar=S().done.meydan&&P().liar===i;
 return `<g transform="translate(${x},${y}) scale(.9)"><path d="M-24 0 Q-30 -60 -14 -84 Q0 -94 14 -84 Q30 -60 24 0Z" fill="${G}" stroke="${liar?'#ff7a5a':RIM}" stroke-width="1.2"/><circle cx="0" cy="-100" r="15" fill="${G}" stroke="${liar?'#ff7a5a':RIM}" stroke-width="1.2"/>${hat}<g transform="translate(0,-176)"><path d="M-18 -18 H18 Q26 -18 26 -10 V6 Q26 14 18 14 H6 L0 24 L-6 14 H-18 Q-26 14 -26 6 V-10 Q-26 -18 -18 -18Z" fill="#0c1428" stroke="#7fd8e6" stroke-width="1.2"/><text x="0" y="4" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="17" fill="#c8f7ff">${i+1}</text></g></g>`}

const OILART=(x,y)=>`<g transform="translate(${x},${y})"><path d="M-12 8 Q-14 -6 0 -8 Q14 -6 12 8Z" fill="#5a4020" stroke="#ffcf6b" stroke-width="1"/><path d="M10 -2 L22 -8" stroke="#ffcf6b" stroke-width="3" stroke-linecap="round"/><circle cx="23" cy="-9" r="3" fill="#ffcf6b" filter="url(#gl)"/></g>`;
const PAWS=(()=>{let o='';const pts=[[60,400],[90,410],[120,404],[150,418],[180,410],[210,424],[240,416],[270,430],[300,436],[326,448]];pts.forEach(([x,y],i)=>{const r=i%2?-1:1;o+=`<g transform="translate(${x},${y+r*4}) rotate(80)" fill="#ff4a3a"><ellipse cx="0" cy="3" rx="5" ry="4"/><circle cx="-5" cy="-3" r="1.8"/><circle cx="-1.5" cy="-5.5" r="1.8"/><circle cx="2.5" cy="-5.5" r="1.8"/><circle cx="5.5" cy="-2.5" r="1.8"/></g>`});return o+`<text x="345" y="486" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="13" fill="#ff8a7a">Rıza'nın evi</text>`})();
const scenes={
 map:{hid:()=>[{id:'pence',card:'pence',x:250,y:420,kind:'card',lens:'kirmizi',art:PAWS},{id:'yag1',x:565,y:770,kind:'oil',art:OILART(565,770)}],
  sky:['#050820','#14305a','#3f7c88'],
  sound:()=>({wind:[380,.035],drone:[110,164.8],ev:[['cricket',.4,1.6],['owl',9,18],['howl',20,40,()=>!S().done.orman]]}),
  art:()=>A.sky(3,480,105)+A.hills(330,70,'#1a3356',5)+A.fog(250,90,.9)+A.pines(390,16,'#10223f',8,40,95)+A.fog(330,80,.7)+A.ground(400)+
   `<path d="M300 800 C120 740 520 690 380 620 S120 540 300 480 S470 400 500 350" stroke="#0e1a30" stroke-width="26" fill="none"/><path d="M300 800 C120 740 520 690 380 620 S120 540 300 480 S470 400 500 350" stroke="${RIM}" stroke-width="1" fill="none" opacity=".25"/>`+
   `${A.house(20,760,80,56)}${A.house(500,720,80,56)}${A.house(240,610,60,40,0)}${A.house(500,560,70,48)}${A.house(320,465,50,34)}`+
   (S().done.orman?'':`<circle cx="44" cy="378" r="2.6" fill="#ff5a3a" filter="url(#gl)" class="blink"/><circle cx="54" cy="378" r="2.6" fill="#ff5a3a" filter="url(#gl)" class="blink"/>`)+
   `<g transform="translate(505,350)"><path d="M-14 0 L-10 -40 L10 -40 L14 0Z" fill="${G}" stroke="${RIM}" stroke-width=".8"/><path d="M0 -42 l-26 -26 M0 -42 l26 -26 M0 -42 l-26 26 M0 -42 l26 26" stroke="${G}" stroke-width="5"/></g>`+
   A.grass(400,40,4)+A.flies(12,6,0,380,600,400),
  ui:()=>{let o='';
   for(const [k,n,x,y] of LOC){const d=S().done[k];o+=`<g data-k="go:${k}" style="cursor:pointer"${d?'':' class="bob"'}><circle cx="${x}" cy="${y-50}" r="44" fill="transparent"/><circle cx="${x}" cy="${y-50}" r="${d?14:22}" fill="${d?'#1a3356':'#ffb547'}" opacity="${d?.9:.3}" filter="url(#gl)"/><circle cx="${x}" cy="${y-50}" r="${d?12:8}" fill="${d?'#0c1a30':'#ffcf6b'}" stroke="${d?'#7fd8e6':'none'}" stroke-width="1.5"/>${d?`<path d="${CHECK}" transform="translate(${x},${y-50})" stroke="#7fd8e6" stroke-width="2.5" fill="none"/>`:''}<text x="${x}" y="${y-12}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="19" fill="${d?'#7f9fb8':'#e8f2ff'}">${n}</text></g>`}
   if(S().done.q1&&S().done.q2)o+=`<g data-k="mill" style="cursor:pointer" class="bob"><circle cx="505" cy="260" r="44" fill="transparent"/><circle cx="505" cy="260" r="24" fill="#7fd8e6" opacity=".3" filter="url(#gl)"/><circle cx="505" cy="260" r="9" fill="#c8f7ff"/><text x="470" y="267" text-anchor="end" font-family="Cinzel,serif" font-weight="700" font-size="21" fill="#c8f7ff">Değirmene git</text></g>`;
   return o},
  panel:()=>{const n=LOC.filter(l=>S().done[l[0]]).length;
   const s=S(),ready=s.done.q1&&s.done.q2;
   return `<h2>Köy, gece yarısı</h2><p>${ready?"Pano'daki çıkarımların tamam: değirmenci nereye gitti, kurt kim, biliyorsun. Değirmene git. Kilidi açmak için Defter'deki mektubu birleştirmiş olman gerekecek.":allDone()?"Bütün yerleri gezdin. Şimdi <b>Pano</b>'yu aç ve kanıtları birleştir: değirmenci hangi yoldan gitti, köyü dolaşan kurt kim? Kanıtın eksikse meydandaki köylülerle konuş.":'Değirmenci Rıza üç gecedir kayıp. Köyde beş yerde iz var: her birinde bir bulmaca, her bulmacada bir parça ya da kanıt. Parlayan noktalara dokun.'}</p><p class="muted">${n}/5 yer çözüldü · Parmağını sahnede sürükle: fenerin ışığı gizli şeyleri gösterir.</p><div class="row"><button class="btn amb" data-k="board">Panoyu aç</button><button class="btn" data-k="book">Defteri aç</button>${s.oil<70?`<button class="btn" data-k="refill"${s.ff<1?' disabled':''}>Yağ doldur (1 ateş böceği)</button>`:''}</div>`}},

 kuyu:{sky:['#03101c','#0f3550','#2f7f8a'],
  sound:()=>({wind:[300,.025],drone:[98,146.8],ev:[['drip',1.2,3.5],['cricket',1,3]]}),
  hid:()=>[{id:'yansima',x:300,y:532,kind:'secret',lens:'mavi',art:`<g transform="translate(300,532)"><ellipse rx="70" ry="8" fill="#3aa0ff" opacity=".35"/><circle cx="0" cy="-1" r="6" fill="none" stroke="#bfe8ff" stroke-width="1.2"/><circle cx="-2" cy="-2" r="1" fill="#bfe8ff"/><circle cx="2" cy="-2" r="1" fill="#bfe8ff"/><path d="M-8 4 q8 5 16 0" stroke="#bfe8ff" stroke-width="1" fill="none"/></g>`},
   {id:'yazi',x:300,y:574,kind:'clue',art:`<text x="300" y="580" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="17" fill="#ffe0a0" letter-spacing="1">her ses tersinden döner</text>`},
   {id:'baykus',x:135,y:232,kind:'secret',art:`<g transform="translate(135,232)"><path d="M-18 22 Q-22 -8 -10 -18 L-12 -30 L-2 -20 L2 -20 L12 -30 L10 -18 Q22 -8 18 22Z" fill="#1a2438"/><circle cx="-7" cy="-6" r="6" fill="#ffd23f"/><circle cx="7" cy="-6" r="6" fill="#ffd23f"/><circle cx="-7" cy="-6" r="2.6" fill="${G}"/><circle cx="7" cy="-6" r="2.6" fill="${G}"/><path d="M-3 2 L0 7 L3 2Z" fill="#c9a24a"/></g>`}],
  art:()=>A.sky(11,470,95)+A.hills(390,60,'#15294a',3)+A.fog(310,90)+A.pines(460,12,'#0d1c36',12,50,110)+A.fog(400,90,.8)+
   `<path d="M70 620 Q62 480 70 360 M70 400 Q110 340 160 330 M70 360 Q55 300 70 250 M70 300 Q100 262 140 255 M70 450 Q30 420 0 420" stroke="${G}" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M60 620 L64 420 L78 420 L84 620Z" fill="${G}"/>`+
   A.ground(615)+A.grass(615,50,9)+
   `<ellipse cx="300" cy="612" rx="128" ry="18" fill="#000" opacity=".4"/><path d="M190 612 L194 530 Q300 515 406 530 L410 612Z" fill="#141c2e"/><path d="M190 612 L194 530 Q300 515 406 530 L410 612Z" fill="url(#stone)" opacity=".7"/><ellipse cx="300" cy="530" rx="106" ry="14" fill="#0a1020" stroke="${RIM}" stroke-width="1.5" opacity=".9"/><ellipse cx="300" cy="532" rx="88" ry="9" fill="#000"/><path d="M210 530 V380 M390 530 V380" stroke="${G}" stroke-width="12"/><path d="M170 392 L300 330 L430 392 L420 402 L300 344 L180 402Z" fill="${G}" stroke="${RIM}" stroke-width="1.2"/><path d="M210 425 H390" stroke="${G}" stroke-width="6"/><path d="M300 425 V485" stroke="#6a5a40" stroke-width="1.5"/><path d="M288 485 h24 l-3 18 h-18Z" fill="${G}" stroke="${RIM}" stroke-width="1"/>`+A.flies(10,4,40,380,520,200),
  ui:()=>STX.map((x,i)=>{const on=litStone===i;return `<g data-k="st:${i}" style="cursor:pointer"><ellipse cx="${x}" cy="740" rx="54" ry="16" fill="#000" opacity=".5"/><path d="M${x-48} 740 Q${x-50} 688 ${x} 680 Q${x+50} 688 ${x+48} 740Z" fill="#141c2e" stroke="${on?'#9ff3ff':RIM}" stroke-width="${on?3:1.4}"/>${on?`<circle cx="${x}" cy="712" r="44" fill="#7fd8e6" opacity=".35" filter="url(#bl)"/>`:''}<path d="${glyph[i]}" transform="translate(${x},712) scale(1.2)" stroke="${on?'#e8ffff':'#7fd8e6'}" stroke-width="2.4" fill="none"${on?' filter="url(#gl)"':''}/></g>`}).join('')+(S().done.kuyu?`<g filter="url(#gl)" transform="translate(300,470) scale(1.4)">${A.rune('su','#9ff3ff',3)}</g>`:''),
  panel:()=>S().done.kuyu?`<h2>Kuyu</h2><p>Kuyunun dibinden <b>Su rünü</b>, ıslak bir mektup parçası ve <b>mavi bir cam</b> çıktı. Sahnenin köşesindeki mavi daireye dokunarak fenerine takabilirsin: mavi ışık sudaki ve mürekkepteki gizli şeyleri gösterir.</p><div class="row">${back}</div>`:
   `<h2>Kuyu</h2><p>Kuyunun önünde dört taş var. "Dinle"ye basınca kuyu bir ses dizisi yankılar. Kuyu, doğru diziyi taşlara çaldığında sırrını verir.</p><p class="muted">Çaldığın: ${S().st.well.length?S().st.well.map(()=>'●').join(' '):'—'} (${S().st.well.length}/${SEQ().length})</p><div class="row"><button class="btn pri" data-k="listen">Dinle</button><button class="btn" data-k="wreset">Baştan çal</button>${E.hintBtn('kuyu')}${back}</div>`},

 ahir:{
  sound:()=>({wind:[220,.03],drone:[87.3,130.8],ev:[['creak',3,8],['cricket',2,5]]}),
  hid:()=>[{id:'hedef',x:510,y:330,kind:'clue',base:.22,art:`<g transform="translate(510,330) scale(-1.1,1.1)" fill="none" stroke="#ffe0a0" stroke-width="2" stroke-dasharray="4 3">${composite([0,0,0])}</g>`},
   {id:'tasma',card:'tasma',x:530,y:720,kind:'card',art:`<g transform="translate(530,720)"><ellipse cx="-14" cy="6" rx="18" ry="7" fill="#3a2a14" stroke="#c9a46a"/><ellipse cx="-14" cy="3" rx="13" ry="4" fill="#5a4020"/><circle cx="16" cy="0" r="13" fill="none" stroke="#a0302a" stroke-width="4"/><circle cx="16" cy="13" r="3" fill="#ffd23f"/></g>`},
   {id:'yag3',x:90,y:715,kind:'oil',art:OILART(90,715)},
   {id:'oyma',x:80,y:65,kind:'secret',art:`<g transform="translate(80,65)">${A.rune('yildiz','#ffe0a0',2.2)}</g>`}],
  art:()=>{let s=`<rect width="600" height="800" fill="#0a0f1c"/>`;for(let x=0;x<600;x+=50)s+=`<rect x="${x}" y="0" width="48" height="640" fill="#121a2a"/><path d="M${x+10} ${120+(x%7)*40} q6 4 2 12" stroke="#0a0f1c" stroke-width="2" fill="none"/>`;
   s+=`<rect x="0" y="48" width="600" height="34" fill="#0a0e18" stroke="${RIM}" stroke-width="1" opacity=".9"/><path d="M0 82 L90 180" stroke="#0a0e18" stroke-width="18"/>`;
   s+=`<ellipse cx="230" cy="310" rx="230" ry="210" fill="url(#lamp)"/>`;
   s+=`<g transform="translate(230,300) scale(-2.5,2.5)" fill="#020308" opacity=".88">${composite(S().st.rot)}</g>`;
   s+=`<rect x="440" y="140" width="140" height="400" fill="#0e1524" stroke="${RIM}" stroke-width="1.2" opacity=".9"/><path d="M450 150 L570 530 M570 150 L450 530" stroke="#080c16" stroke-width="10"/><circle cx="452" cy="340" r="5" fill="#3a4a5a"/>`;
   s+=`<rect x="0" y="652" width="600" height="148" fill="#070a12"/><path d="M0 652 H600" stroke="${RIM}" stroke-width="1" opacity=".4"/>`;
   s+=`<g transform="translate(300,760)"><ellipse cx="0" cy="12" rx="90" ry="10" fill="#ffb547" opacity=".2"/><path d="M-10 -26 h20 v4 h-20Z" fill="${G}"/><rect x="-12" y="-22" width="24" height="30" rx="3" fill="#ffcf6b" filter="url(#gl)" class="flick"/><path d="M-14 8 h28 v4 h-28Z" fill="${G}"/></g>`;
   s+=`<rect x="40" y="640" width="520" height="12" fill="#1a1208" stroke="#3a2a14" stroke-width="1"/>`;return s},
  ui:()=>{const r=S().st.rot;let o=`<path d="M175 600 Q215 570 255 600 M345 600 Q385 570 425 600 M130 652 Q300 710 470 652" fill="none" stroke="#8a7a5a" stroke-width="1.5" stroke-dasharray="3 4"/>`;
   [130,300,470].forEach((x,i)=>{o+=`<g data-k="pc:${i}" style="cursor:pointer"><rect x="${x-56}" y="532" width="112" height="106" rx="12" fill="#ffffff06" stroke="#ffffff1a"/><g transform="translate(${x},588) scale(1.7)"><path d="${PART[i]}" transform="rotate(${r[i]*90})" fill="#6b4a2a" stroke="#c9a46a" stroke-width="1"/></g></g>`});
   if(S().done.ahir)o+=`<g filter="url(#gl)" transform="translate(230,140) scale(1.4)">${A.rune('ates','#ffcf6b',2.6)}</g>`;return o},
  panel:()=>S().done.ahir?`<h2>Ahır</h2><p>Gölge kapıdaki çizikle birleşince duvardaki tahta yerinden oynadı: arkasında <b>Ateş rünü</b> ve bir mektup parçası vardı.</p><div class="row">${back}</div>`:
   `<h2>Ahır</h2><p>Rafta üç oyma tahta var; fener arkalarından vurunca duvara gölgeleri düşüyor. Tahtalar iplerle bağlı: birini çevirince ipteki komşusu da döner.</p><p class="muted">Bir tahtaya dokun: o ve bağlı olduğu tahta 90° döner. Ahırda bir yerde bu gölgenin olması gereken şekli çizilmiş.</p><div class="row">${E.hintBtn('ahir')}${back}</div>`},

 tarla:{sky:['#0c0620','#2a2458','#6a6a88'],
  sound:()=>({wind:[650,.045],drone:[110,130.8],ev:[['crow',2.5,6,()=>!S().st.crowsGone],['cricket',.8,2.5]]}),
  hid:()=>[{id:'kcam',give:'kirmizi',x:90,y:655,kind:'lens',art:`<g transform="translate(90,655) rotate(-20)"><path d="M-14 -8 L14 -10 L10 10 L-12 8Z" fill="#ff3a2a" opacity=".85" stroke="#ffb0a0" stroke-width="1"/><path d="M-8 -4 L2 -5" stroke="#fff" stroke-width="1.5" opacity=".7"/></g>`},
   {id:'yag2',x:430,y:650,kind:'oil',art:OILART(430,650)},
   {id:'kavanoz',x:540,y:705,kind:'secret',art:`<g transform="translate(540,705)"><rect x="-12" y="-16" width="24" height="30" rx="5" fill="#2a3a4a" opacity=".8" stroke="#9ff3ff" stroke-width="1"/><circle cx="-3" cy="-2" r="3" fill="#ffe08a" filter="url(#gl)"/><circle cx="4" cy="6" r="2.5" fill="#ffe08a" filter="url(#gl)"/><rect x="-9" y="-20" width="18" height="5" fill="#5a4030"/></g>`}],
  art:()=>{let s=A.sky(21,110,100)+A.hills(430,50,'#16304c',7)+A.fog(360,80)+A.pines(480,12,'#0d1c36',3,30,70)+A.ground(600,'#060a16');
   for(let r=0;r<6;r++){const y=620+r*30;for(let x=10+r*6;x<600;x+=24+r*3)s+=`<path d="M${x} ${y} l-3 -${14+r*3} M${x} ${y} l3 -${12+r*3} M${x} ${y} l0 -${18+r*3}" stroke="#0a1220" stroke-width="${1.5+r*.4}"/>`}
   s+=`<path d="M470 600 Q462 470 472 330 M472 400 Q430 335 376 318 M472 360 Q520 315 575 306 M472 330 Q462 270 480 236 M472 450 Q530 430 600 430" stroke="${G}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M460 600 L466 400 L480 400 L486 600Z" fill="${G}"/>`;
   s+=`<g transform="translate(190,600)">${S().st.crowsGone?scarecrow():`<path d="M-4 0 V-150 M-60 -118 H60" stroke="${G}" stroke-width="9"/><path d="M-4 0 V-150 M-60 -118 H60" stroke="${RIM}" stroke-width="1" opacity=".5"/><path d="M-30 -112 L26 -112 L22 -70 L-26 -70Z" fill="#0b1222" opacity=".9"/>`}</g>`;return s},
  ui:()=>{const st=S().st;let o='';
   if(!st.crowsGone){o+=`<g id="crows">${[[380,312],[420,322],[540,302],[575,298],[482,234]].map(([x,y],i)=>crowArt(x,y,i)).join('')}<g transform="translate(482,238) rotate(-12)"><rect x="-10" y="-34" width="22" height="15" rx="2" fill="#e9dcbc" filter="url(#gl)"/></g></g>`;
    o+=A.tag('w:korku',190,370,'korku',!!S().sel)+A.tag('w:karga',470,165,'karga',!!S().sel)}
   else if(!S().done.tarla)o+=`<g data-k="mappiece" style="cursor:pointer" class="fall"><rect x="260" y="640" width="140" height="100" fill="transparent"/><circle cx="330" cy="690" r="40" fill="#ffe08a" opacity=".25" filter="url(#bl)"/><g transform="translate(330,690) rotate(-12)"><rect x="-22" y="-14" width="44" height="28" rx="2" fill="#e9dcbc" filter="url(#gl)"/><path d="M-16 4 q8 -8 16 0 t16 0" stroke="#3a6a8a" stroke-width="2" fill="none"/></g></g>`;
   else o+=A.word(190,370,'korkuluk',0);return o},
  panel:()=>S().done.tarla?`<h2>Tarla</h2><p>Korkuluk kargaları kaçırdı; kargaların kaptığı <b>harita parçası</b> artık sende.</p><div class="row">${back}</div>`:
   S().st.crowsGone?`<h2>Tarla</h2><p>Kargalar kaçarken kağıdı düşürdü! Yerde parlayan parçaya dokun.</p>`:
   `<h2>Tarla</h2><p>Kargalar parlak bir kağıt parçasını ağaca taşımış. Fenerinin mühürleri kelimeleri değiştirir: parçayı geri almak için doğru kelimeye doğru eki bas.</p>${cardRow(P().cards)}<p class="muted" style="margin-top:10px">Önce bir mühür seç, sonra sahnedeki bir kelimeye dokun. Yanlış ek puan kaybettirir.</p><div class="row">${E.hintBtn('tarla')}${back}</div>`},

 meydan:{sky:['#040a24','#16306a','#4a6fa0'],
  sound:()=>({water:[1500,.03],drone:[123.5,185],ev:[['cricket',.5,1.8],['owl',10,20]]}),
  art:()=>A.sky(31,300,85)+A.hills(420,50,'#15294a',9)+A.fog(350,70)+`${A.house(-10,600,130,170)}${A.house(140,600,80,100,0)}${A.house(390,600,80,110)}${A.house(490,600,120,160)}`+A.ground(600,'#070b17')+
   `<g transform="translate(300,610)"><ellipse cx="0" cy="0" rx="80" ry="14" fill="#141c2e" stroke="${RIM}" stroke-width="1"/><path d="M-10 0 V-50 H10 V0Z" fill="${G}"/><ellipse cx="0" cy="-50" rx="34" ry="7" fill="#141c2e" stroke="${RIM}" stroke-width="1"/></g>`+A.grass(600,30,2),
  ui:()=>[75,225,375,525].map((x,i)=>villager(i,x,730)+(S().done.meydan?`<rect data-k="talk:${i}" x="${x-55}" y="540" width="110" height="200" fill="transparent" style="cursor:pointer"/>`:'')).join('')+(S().done.meydan?`<text x="300" y="784" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="19" fill="#ffe08a" filter="url(#gl)">${cap(PN[P().path])} yoluna gitti</text>`:''),
  panel:()=>`<h2>Meydan</h2><p>Dün gece değirmenciyi gören dört kişi var. <b>İçlerinden tam olarak biri yalan söylüyor.</b> Değirmenci hangi yoldan gitti?</p><ul class="say">${P().st.map((s,i)=>`<li><b>${i+1}. ${PEOPLE[i]}:</b> "${say(s)}"</li>`).join('')}</ul>`+
   (S().done.meydan?`<p><b>Doğru.</b> Yalancı ${PEOPLE_DI[P().liar]}; değirmenci ${PN[P().path]} yoluna gitti.</p><p>Artık köylüler seninle konuşuyor. <b>Birine dokun</b> ya da seç: elindeki kanıtlara göre yeni sorular açılır.</p><div class="row">${PEOPLE.map((n,i)=>`<button class="btn amb" data-k="talk:${i}">${n}</button>`).join('')}</div><div class="row" style="margin-top:8px">${back}</div>`:
   `<div class="row">${PATHS.map(k=>`<button class="btn amb" data-k="path:${k}">${cap(PN[k])} yolu</button>`).join('')}</div><div class="row" style="margin-top:10px">${E.hintBtn('meydan')}${back}</div>`)},

 orman:{noDark:1,
  sound:()=>({wind:[280,.05],drone:[73.4,110],ev:[['owl',7,14]],heart:()=>{const s=S();if(s.done.orman||!s.st.grid)return 0;const pt=patrol(),g=s.st.grid,d=Math.min(...[pt[g.w],...seen(pt,g.w)].map(([x,y])=>Math.abs(x-g.p[0])+Math.abs(y-g.p[1])));return d<=1?.5:d<=2?.75:d<=3?1.1:0}}),
  art:()=>{let s=`<rect width="600" height="800" fill="#06100f"/>`;
   for(let i=0;i<70;i++){const x=(i*97)%600,y=(i*53+i*i*7)%800;s+=`<circle cx="${x}" cy="${y}" r="${4+i%12}" fill="#0d2224" opacity=".7"/>`}
   s+=`<rect x="${OX-16}" y="${OY-16}" width="${CW*5+32}" height="${CH*8+32}" rx="18" fill="#0b1a1c" opacity=".9"/>`;
   for(let y=0;y<8;y++)for(let x=0;x<5;x++){const c=GRID[y][x],cx=OX+x*CW+CW/2,cy=OY+y*CH+CH/2;s+=`<rect x="${OX+x*CW+2}" y="${OY+y*CH+2}" width="${CW-4}" height="${CH-4}" rx="8" fill="#ffffff05" stroke="#7fd8e612"/>`;
    if(c==='T')s+=`<circle cx="${cx+4}" cy="${cy+6}" r="38" fill="#000" opacity=".5"/><circle cx="${cx}" cy="${cy}" r="38" fill="#06120f" stroke="${RIM}" stroke-width="1"/><circle cx="${cx-10}" cy="${cy-10}" r="20" fill="#0c2220"/><circle cx="${cx-13}" cy="${cy-13}" r="7" fill="#123230"/>`;
    if(c==='B')s+=`<circle cx="${cx-14}" cy="${cy+4}" r="20" fill="#0f2a22"/><circle cx="${cx+14}" cy="${cy+6}" r="18" fill="#0f2a22"/><circle cx="${cx}" cy="${cy-9}" r="20" fill="#14352a" stroke="#3f8a6a" stroke-width="1"/>`;
    if(c==='C'&&!S().done.orman)s+=`<g transform="translate(${cx},${cy})"><circle r="38" fill="#ffb547" opacity=".22" filter="url(#bl)"/><rect x="-24" y="-16" width="48" height="32" rx="4" fill="#3a2410" stroke="#ffb547" stroke-width="1.5"/><path d="M-24 -4 H24" stroke="#ffb547"/><rect x="-4" y="-8" width="8" height="10" fill="#ffcf6b"/></g>`}
   return s+A.fog(60,160,.5)+A.fog(480,180,.4)},
  ui:()=>{if(S().done.orman)return `<g filter="url(#gl)" transform="translate(300,400) scale(2)">${A.rune('ay','#c8f7ff',2.4)}</g>`;
   const g=S().st.grid,pt=patrol();let o='';
   for(const [x,y] of seen(pt,g.w))o+=`<rect x="${OX+x*CW+4}" y="${OY+y*CH+4}" width="${CW-8}" height="${CH-8}" rx="8" fill="#ff3a2a" opacity=".24"/>`;
   const [px,py]=g.p;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{const nx=px+dx,ny=py+dy,c=cell(nx,ny);if(c&&c!=='T')o+=`<rect data-k="mv:${nx},${ny}" x="${OX+nx*CW+6}" y="${OY+ny*CH+6}" width="${CW-12}" height="${CH-12}" rx="10" fill="#7fd8e6" fill-opacity=".12" stroke="#7fd8e6" stroke-width="1.5" style="cursor:pointer"/>`});
   const [wx,wy]=pt[g.w],[dx,dy]=wdir(pt,g.w),ang=Math.atan2(dy,dx)*180/Math.PI;
   o+=`<g transform="translate(${OX+wx*CW+CW/2},${OY+wy*CH+CH/2}) rotate(${ang}) scale(.9)"><ellipse cx="-6" cy="0" rx="34" ry="18" fill="${G}" stroke="${RIM}" stroke-width="1"/><path d="M14 -12 L40 0 L14 12Z" fill="${G}" stroke="${RIM}" stroke-width="1"/><path d="M14 -12 L8 -24 L22 -12 M14 12 L8 24 L22 12" fill="${G}"/><circle cx="26" cy="-6" r="3" fill="#ff5a3a" filter="url(#gl)"/><circle cx="26" cy="6" r="3" fill="#ff5a3a" filter="url(#gl)"/><path d="M-40 0 Q-56 -8 -64 4" stroke="${G}" stroke-width="7" fill="none"/></g>`;
   const inB=cell(px,py)==='B';o+=`<g transform="translate(${OX+px*CW+CW/2},${OY+py*CH+CH/2})" opacity="${inB?.6:1}"><circle r="52" fill="#ffb547" opacity="${inB?.08:.2}" filter="url(#bl)"/><circle r="16" fill="${G}" stroke="#ffb547" stroke-width="1.5"/><circle cx="10" cy="10" r="6" fill="#ffcf6b" filter="url(#gl)"/></g>`;return o},
  panel:()=>S().done.orman?`<h2>Orman kenarı</h2><p>Sandıkta <b>Ay rünü</b> ve son mektup parçası vardı. Kurt ağaçların arasına çekildi. Sana bakarken gözlerinde garip bir hüzün vardı.</p><div class="row">${back}</div>`:
   `<h2>Orman kenarı</h2><p>Sandık, kurdun devriye attığı açıklığın ötesinde. Kurt baktığı yöne doğru <b>${P().sight||3} kare</b> görür (kırmızı alan). Ağaçlar ve çalılar görüşünü keser; çalının içindeyken seni göremez.</p><p class="muted">Yanındaki parlak karelere dokun (klavyede ok tuşları). Senin her hamlende kurt da bir adım atar.</p><div class="row"><button class="btn" data-k="gwait">Bekle</button>${E.hintBtn('orman')}${back}</div>`},

 kapi:{hid:()=>[{id:'yag4',x:110,y:705,kind:'oil',art:OILART(110,705)}],
  sky:['#02121a','#0d3a48','#2f6f78'],
  sound:()=>({water:[900,.035],drone:[82.4,123.5],ev:[['wheel',1.6,1.7],['howl',14,26]]}),
  art:()=>A.sky(51,110,90)+A.hills(380,60,'#15294a',13)+A.fog(300,90)+`<path d="M0 720 Q300 700 600 730 V800 H0Z" fill="#0a1830"/>`+
   `<g transform="translate(530,610)"><g class="spin">${[...Array(12)].map((_,i)=>`<rect x="-6" y="-110" width="12" height="36" fill="${G}" stroke="${RIM}" stroke-width=".8" transform="rotate(${i*30})"/>`).join('')}<circle r="78" fill="none" stroke="${G}" stroke-width="10"/><circle r="14" fill="${G}" stroke="${RIM}"/></g></g>`+
   `<path d="M150 720 L175 260 L425 260 L450 720Z" fill="${G}" stroke="${RIM}" stroke-width="1.4"/><path d="M130 270 L300 140 L470 270Z" fill="${G}" stroke="${RIM}" stroke-width="1.2"/><rect x="280" y="190" width="40" height="30" fill="#ffcf6b" opacity=".15"/>`+
   `<path d="M0 734 q40 -8 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0" stroke="#5fa8c0" stroke-width="1.5" fill="none" opacity=".5" class="drift"/>`+
   `<path d="M210 720 V470 Q300 410 390 470 V720Z" fill="#0c1424" stroke="#3a4a5a" stroke-width="2"/>`+
   `<circle cx="40" cy="660" r="3" fill="#ff5a3a" filter="url(#gl)" class="blink"/><circle cx="54" cy="660" r="3" fill="#ff5a3a" filter="url(#gl)" class="blink"/>`,
  ui:()=>{let o='';const L=P().lockr,n=L.length;L.forEach((k,i)=>{const a=Math.PI*(1+(i+.5)/n),x=(300+Math.cos(a)*150).toFixed(0),y=(640+Math.sin(a)*150).toFixed(0);o+=`<g data-k="rn:${k}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="32" fill="#0e1628" stroke="${RIM}" stroke-width="1.5"/><g transform="translate(${x},${y})">${A.rune(k,S().done.kapi?'#ffe08a':'#9ff3ff',2.2)}</g></g>`});
   for(let i=0;i<3;i++){const k=S().st.lock[i],x=260+i*40;o+=`<rect x="${x-17}" y="622" width="34" height="44" rx="6" fill="#060a14" stroke="#7fd8e6" stroke-width="1"/>${k?`<g transform="translate(${x},644) scale(.65)">${A.rune(k,'#ffe08a',3)}</g>`:''}`}return o},
  panel:()=>`<h2>Değirmenin kapısı</h2><p>Kapıda beş rün var, ortada üç boş yuva. Doğru üç rünü doğru sırayla bas.</p><p class="muted">Arkanda, sisin içinde iki kızıl göz seni izliyor.</p><div class="row"><button class="btn" data-k="lreset">Yuvaları temizle</button><button class="btn" data-k="book">Defteri aç</button>${E.hintBtn('kapi')}</div>`},

 lanet:{
  sound:()=>S().done.lanet?{drone:[130.8,164.8,196]}:{drone:[65.4,98,103.8],heart:()=>.9,ev:[['creak',4,9]]},
  art:()=>{let s=`<rect width="600" height="800" fill="#080c18"/>`;for(let x=0;x<600;x+=50)s+=`<rect x="${x}" y="0" width="48" height="650" fill="#0e1424"/>`;
   s+=`<ellipse cx="360" cy="360" rx="260" ry="240" fill="url(#lamp)"/><rect x="0" y="650" width="600" height="150" fill="#05070f"/>`;
   if(!S().done.lanet)s+=`<g transform="translate(420,650) scale(2.7)" fill="#010205" opacity=".85"><path d="M-14 0 L-12 -40 L-20 -44 Q-22 -70 0 -76 Q22 -70 20 -44 L12 -40 L14 0Z"/><circle cx="0" cy="-86" r="10"/><path d="M-16 -92 H16 L12 -98 L8 -112 H-8 L-12 -98Z"/></g>`;
   s+=`<g transform="translate(30,650)"><path d="M0 0 V-70 H90 V0" fill="none" stroke="${G}" stroke-width="6"/><rect x="10" y="-90" width="70" height="20" fill="#1a1208"/><rect x="24" y="-104" width="40" height="14" fill="#e9dcbc" transform="rotate(-6 44 -97)"/></g>`;return s},
  ui:()=>S().done.lanet?`<g class="appear" transform="translate(300,652)"><circle cx="0" cy="-90" r="120" fill="#ffcf6b" opacity=".15" filter="url(#bl)"/><path d="M-22 0 L-20 -60 L-32 -66 Q-34 -104 0 -112 Q34 -104 32 -66 L20 -60 L22 0Z" fill="#1a2438" stroke="#ffcf6b" stroke-width="1.5"/><circle cx="0" cy="-128" r="16" fill="#1a2438" stroke="#ffcf6b" stroke-width="1.5"/><path d="M-26 -138 H26 L20 -146 L14 -168 H-14 L-20 -146Z" fill="#1a2438" stroke="#ffcf6b" stroke-width="1.2"/><circle cx="-6" cy="-130" r="2" fill="#ffcf6b"/><circle cx="6" cy="-130" r="2" fill="#ffcf6b"/></g>`:
   `<ellipse cx="300" cy="652" rx="120" ry="10" fill="#ffcf6b" opacity=".12"/>${A.wolf(300,652,1)}${A.tag('w:kurt',300,480,'kurt',!!S().sel)}`,
  panel:()=>S().done.lanet?`<h2>Değirmenci Rıza</h2><p>Kurt titredi, gölgesi duvardan sıyrılıp yere düştü. Karşında yorgun ama gülümseyen değirmenci duruyor: "Üç gecedir içimdeki kurdu susturamadım. Beni sen buldun, Fenerci."</p><div class="row"><button class="btn pri" data-k="end">Vakayı kapat</button></div>`:
   `<h2>Değirmenin içi</h2><p>Kurt içeri girdi ve fenerin ışığında durdu. Duvara düşen gölgesi bir kurdun değil, şapkalı bir adamın gölgesi. Masadaki günlükte son satır: <i>"Beni kurtaracak olan, içimdeki kurdu yok eden ektir."</i></p>${cardRow(P().lcards)}<p class="muted" style="margin-top:10px">Bir mühür seç, sonra kelimeye dokun.</p><div class="row">${E.hintBtn('lanet')}</div>`}
};

// ---------- eylemler ----------
async function listen(){if(wellPlaying)return;wellPlaying=1;S().st.well=[];E.render();for(const i of SEQ()){litStone=i;E.renderUI();SFX.note(i);await E.sleep(620);litStone=-1;E.renderUI();await E.sleep(160)}wellPlaying=0}
async function stoneTap(i){const s=S();if(wellPlaying||s.done.kuyu)return;SFX.note(i);litStone=i;s.st.well.push(i);E.render();await E.sleep(300);litStone=-1;E.renderUI();
 if(s.st.well.length===SEQ().length){const w=s.st.well;if(w.every((v,j)=>v===ANS()[j])){s.done.kuyu=1;E.pts(100,300,450);E.gain(['su','m1'],"Su rünü ve 1. mektup parçası Defter'e eklendi.");setTimeout(()=>E.gainLens('mavi'),2400);E.render()}
  else{SFX.bad();E.pts(-20,300,640);E.toast(w.every((v,j)=>v===SEQ()[j])?'Kuyu sessiz kaldı. Duyduğunu aynen çaldın; kuyunun ağzına fenerle bak.':'Kuyu sessiz kaldı. Dizi yanlış.');s.st.well=[];E.render()}}}
function piece(i){const s=S();if(s.done.ahir)return;SFX.click();LINK[i].forEach(j=>s.st.rot[j]=(s.st.rot[j]+1)%4);E.render();
 if(s.st.rot.every(r=>r===0)){s.done.ahir=1;setTimeout(()=>{E.pts(100,230,300);E.gain(['ates','m2'],"Ateş rünü ve 2. mektup parçası Defter'e eklendi.");E.render()},500)}}
async function stampWord(w){const s=S(),c=s.sel;if(!c)return E.toast('Önce aşağıdan bir mühür seç.');if(E.busy)return;s.sel=null;SFX.stamp();const f=FORMS[w+'+'+c];
 if(f==='korkuluk'){E.busy=1;E.toast('korku + luk → KORKULUK. Kargalar korkuyla havalandı!');SFX.good();E.render();const g=document.getElementById('crows');if(g)g.classList.add('flyaway');await E.sleep(1400);s.st.crowsGone=1;E.busy=0;E.render();return}
 SFX.bad();
 if(f==='kargasız'){E.pts(-30,470,200);E.toast('karga + sız → KARGASIZ. Kargalar yok oldu… kağıtla birlikte! Biraz sonra geri döndüler.')}
 else if(f==='korkusuz'){E.pts(-20,190,380);E.toast('korku + suz → KORKUSUZ. Kargalar artık hiçbir şeyden korkmuyor.')}
 else{E.pts(-20,300,400);E.toast(`"${f}" diye bir kelime yok. Mührün mürekkebi kurudu.`)}
 E.render()}
function curse(){const s=S(),c=s.sel;if(!c)return E.toast('Önce aşağıdan bir mühür seç.');s.sel=null;SFX.stamp();
 if(c==='suz'){s.done.lanet=1;E.pts(100,300,500);SFX.good();E.toast('kurt + suz → KURTSUZ. Lanet kırıldı!');E.render()}
 else if(c==='cik'){SFX.bad();E.pts(-20,300,500);E.toast('kurt + çuk → KURTÇUK. Kurt küçüldü ama lanet sürüyor.');E.render()}
 else{SFX.bad();SFX.howl();E.pts(-20,300,500);E.toast('kurt + çu → KURTÇU. Lanet güçlendi, kurt hırladı!');E.render()}}
function gmove(nx,ny){const s=S();if(s.done.orman||s.scene!=='orman'||E.busy)return;const g=s.st.grid,pt=patrol();
 if(nx!=null){const c=cell(nx,ny);if(!c||c==='T'||Math.abs(nx-g.p[0])+Math.abs(ny-g.p[1])!==1)return;g.p=[nx,ny];SFX.click();
  if(c==='C'){s.done.orman=1;E.render();E.pts(100,OX+nx*CW+CW/2,OY+ny*CH+CH/2);E.gain(['ay','m3'],"Ay rünü ve 3. mektup parçası Defter'e eklendi.");setTimeout(()=>E.card('unizi'),2600);return}
  if(caught(pt,g.p,g.w))return gcaught()}
 g.w=(g.w+1)%pt.length;if(caught(pt,g.p,g.w))return gcaught();E.render()}
function gcaught(){S().st.caught=(S().st.caught||0)+1;E.busy=1;E.renderUI();SFX.howl();E.pts(-20,300,400);E.toast('Kurt seni gördü! Başa döndün.');setTimeout(()=>{S().st.grid={p:[...START],w:P().w0};E.busy=0;E.render()},700)}
function rune(k){const s=S();if(s.done.kapi||s.st.lock.length>=3)return;SFX.click();s.st.lock.push(k);E.renderUI();
 if(s.st.lock.length===3)setTimeout(()=>{const ok=[...P().order].reverse();if(s.st.lock.join()===ok.join()){s.done.kapi=1;E.pts(100,300,640);SFX.good();E.toast('Kilit döndü. Kapı gıcırdayarak açıldı…');E.render();setTimeout(()=>E.go('lanet'),1600)}
  else{SFX.bad();E.pts(-30,300,640);E.toast(s.st.lock.join()===P().order.join()?'Rünler bir an parladı, sonra söndü. Mektupta bir şeyi kaçırıyorsun.':'Kilit kıpırdamadı.');s.st.lock=[];E.render()}},400)}

// ---------- kanıt kartları, sorular, konuşmalar ----------
const CARDS_={
 harita:{t:'Harita parçası',x:o=>`Kargaların kaptığı parça: değirmen ${LM[o.path][0]}.`,src:'Tarla',sup:{q1:o=>o.path}},
 tanik:{t:'Meydandaki tanıklık',x:o=>`Yalancıyı ayıkladın: değirmenci ${PN[o.path]} yoluna gitti.`,src:'Meydan',sup:{q1:o=>o.path}},
 mektup:{t:"Rıza'nın mektubu",x:'"Geceleri içimde bir şey uyanıyor. Kokumu takip eden beni bulur."',src:'Defter',sup:{q2:'riza'}},
 unizi:{t:'Un serpintisi',x:'Sandığın yanında taze un. Kurdun postuna un bulaşmış, kaçarken dökülmüş.',src:'Orman kenarı',sup:{q2:'riza'}},
 iz:{t:"Bekçi'nin gördüğü izler",x:'Kurt izleri değirmenin kapısında çizme izine dönüşüyor.',src:'Bekçi',sup:{q2:'riza'}},
 et:{t:'Çiğ et',x:'Rıza son hafta fırından ekmek değil, çiğ et almış.',src:'Fırıncı',sup:{q2:'riza'}},
 lanet:{t:'Ailenin sırrı',x:'Rıza\'nın annesi de dolunay gecelerinde kaybolurmuş. "Kurt laneti" derlermiş.',src:'Ebe Nine',sup:{q2:'riza'}},
 pence:{t:'Pençe izleri',x:'Kırmızı ışıkta görünen kanlı izler ormandan çıkıp Rıza\'nın evinin kapısında bitiyor.',src:'Köy (kırmızı cam)',sup:{q2:'riza'}},
 karabas:{t:'Kayıp köpek',x:"Çoban'ın köpeği Karabaş üç gecedir kayıp.",src:'Çoban',sup:{q2:'kopek'}},
 han:{t:'Boş nöbet yeri',x:"Bekçi geceleri nöbeti bırakıp hana gidiyormuş.",src:'Fırıncı',sup:{q2:'bekci'}},
 uluma:{t:'Tanıdık uluma',x:'"O ses bir kurdun değil, bir insanın ağlaması gibiydi."',src:'Ebe Nine'},
 tasma:{t:'Ahırdaki tasma',x:'Karabaş\'ın tasması ve yarısı yenmiş bir mama kabı. Biri köpeği ahırda besliyor.',src:'Ahır'},
 kopek:{t:'Karabaş bulundu',x:'Karabaş ahırda saklanıyormuş. Köpek kurt olamaz.',src:'Çoban'}};
const QUESTIONS=[
 {id:'q1',q:'Değirmenci hangi yoldan gitti?',need:2,opts:()=>PATHS.map(k=>[k,cap(PN[k])+' yolu']),answer:o=>o.path,ok:'Yol belli: değirmen o yolun sonunda.',wrong:()=>'Kanıtların bu yolu göstermiyor. Harita ve tanıklık ne diyor?'},
 {id:'q2',q:'Geceleri köyü dolaşan kurt kim?',need:2,opts:()=>[['yabani','Ormandan inen yabani bir kurt'],['kopek',"Çoban'ın köpeği Karabaş"],['bekci','Bekçi'],['riza','Değirmenci Rıza']],answer:()=>'riza',
  ok:'Kurt, değirmencinin kendisi. Onu kurtarmak için değirmene gitmelisin.',
  wrong:(a,s)=>({yabani:'Yabani bir kurt un taşımaz, mektup bırakmaz. Kanıtlar başka birini gösteriyor.',kopek:s.cards.kopek?'Karabaş ahırda saklanırken bulundu; o olamaz.':'Karabaş kayıp, ama kayıp olmak kurt olmak demek değil.',bekci:'Bekçi nöbeti asmış olabilir; ama kurt olduğuna dair tek kanıt yok.'})[a]}];
const TALK=[
 [{id:'gece',q:'Dün gece ne gördün?',a:'Fırını yakmak için erkenden kalktım. Bekçi yine nöbetini bırakıp hana gidiyordu, gözümle gördüm.',card:'han'},
  {id:'un',need:'unizi',q:'Ormandaki unu sor',a:'Bu un benim fırının unu değil; değirmenin iri öğütülmüş unu. Bir de… Rıza son hafta benden ekmek değil, çiğ et aldı. Garibime gitmişti.',card:'et'}],
 [{id:'gece',q:'Dün gece ne duydun?',a:'Uluma sesini duyunca içim cız etti. O ses bir kurdun değil, bir insanın ağlaması gibiydi.',card:'uluma'},
  {id:'mektup',need:'mektup',q:"Rıza'nın mektubunu göster",a:'Ah evladım… Rıza\'nın annesi de dolunay gecelerinde kaybolurdu. Ailesine "kurt laneti" derlerdi, kimse yüksek sesle söylemezdi.',card:'lanet'}],
 [{id:'gece',q:'Dün gece ne gördün?',a:'Köpeğim Karabaş üç gecedir kayıp. Kurt dediğiniz o olmasın? Ama Karabaş sineği incitmez…',card:'karabas'},
  {id:'tasma',need:'tasma',q:'Ahırdaki tasmayı göster',a:'Karabaş\'ın tasması bu! Demek ahırda saklanıyormuş, ödlek şey. Uluma sesinden korkup kaçmış. Kurt o olamaz.',card:'kopek'}],
 [{id:'gece',q:'Dün gece ne gördün?',a:'Nöbetteydim, kim ne derse desin! Kurdun izlerini değirmene kadar takip ettim. Kapının önünde izler… çizme izine dönüştü.',card:'iz'},
  {id:'han',need:'han',q:'Hana gittiğin söyleniyor',a:'Peki… bir kadeh için uğradım. Ama izleri ondan sonra gördüm, yemin ederim. Bu gözler yanılmaz.'}]];
let lastSaid=null;
function talk(i){const s=S();const tp=TALK[i].filter(t=>!t.need||s.cards[t.need]);
 E.overlay(`<h2>${PEOPLE[i]}</h2>${lastSaid&&lastSaid[0]===i?`<p class="talkq">"${lastSaid[1]}"</p>`:'<p class="muted">Ne sormak istersin?</p>'}
<div class="menu">${tp.map(t=>{const k=i+':'+t.id,done=s.st.asked[k];return `<button class="btn ${done?'':'amb'}" data-k="ask:${k}">${t.q}${done?'<small>Soruldu</small>':t.need?'<small>Yeni: elindeki kanıtla açıldı</small>':''}</button>`}).join('')}</div>
<div class="row" style="margin-top:12px">${PEOPLE.map((n,j)=>j===i?'':`<button class="btn" data-k="talk:${j}">${n}</button>`).join('')}<button class="btn pri" data-k="close">Kapat</button></div>`)}
function ask(b){const [i,id]=b.split(':');const t=TALK[+i].find(x=>x.id===id);S().st.asked[b]=1;lastSaid=[+i,t.a];SFX.page();talk(+i);if(t.card)E.card(t.card)}

EK.add({
 id:'vaka1',title:'Vaka 1 · Değirmencinin Kaybı',
 thumb:`<rect width="80" height="80" fill="#14305a"/><circle cx="60" cy="18" r="8" fill="#f6eed4"/><path d="M0 62 Q40 50 80 60 V80 H0Z" fill="#04060f"/><path d="M30 66 L33 36 H43 L46 66Z" fill="#04060f" stroke="#5fb3c0" stroke-width=".8"/><g stroke="#04060f" stroke-width="4"><path d="M38 36 l-14 -14 M38 36 l14 -14 M38 36 l-14 14 M38 36 l14 14"/></g><circle cx="12" cy="56" r="1.6" fill="#ff5a3a"/><circle cx="16" cy="56" r="1.6" fill="#ff5a3a"/>`,
 blurb:`Değirmenci Rıza üç gecedir kayıp. Geceleri ormandan bir uluma geliyor, tabelalardaki harfler siliniyor.`,
 region:'Değirmen köyü',color:'#7fd8e6',
 badges:[{id:'kurt',n:'Kurtla Dans',d:'Ormanda kurda hiç yakalanmadan sandığa ulaş.',g:'ay',t:s=>!s.st.caught}],start:'map',scenes,
 fragments:['su','ates','ay','m1','m2','m3','map','wit'],
 PL:LOC,puzzles:['kuyu','ahir','tarla','meydan','orman','q1','q2','kapi','lanet'],
 runes:['su','ates','ay'],letterFr:['m1','m2','m3'],
 cards:CARDS_,questions:QUESTIONS,
 onLetter:()=>E.card('mektup'),
 fixState:(s,o)=>{s.st.asked=s.st.asked||{};if(s.done.tarla)s.cards.harita=1;if(s.done.meydan)s.cards.tanik=1;if(s.done.orman)s.cards.unizi=1;if(s.ltr.ok)s.cards.mektup=1;if(s.scene==='yol')s.scene='map'},
 lenses:{mavi:{name:'Mavi cam',desc:'Mavi ışık sudaki ve mürekkepteki gizli şeyleri gösterir.'},kirmizi:{name:'Kırmızı cam',desc:'Kırmızı ışık kan ve pençe izlerini gösterir.'}},
 inkLens:'mavi',oilRate:.17,oilPanelAt:70,
 soundKey:s=>(s.st.crowsGone?'c':'')+(s.done.lanet?'l':'')+(s.done.orman?'o':''),
 secrets:{yansima:{name:'Kuyudaki yansıma',msg:'Mavi ışıkta kuyunun suyunda biri sana gülümsüyor…'},baykus:{name:'Kuyudaki baykuş',msg:'Ağaçta seni izleyen bir baykuş.'},oyma:{name:'Ahırdaki yıldız oyması',msg:'Kirişe oyulmuş bir yıldız.'},kavanoz:{name:'Tarladaki ateş böceği kavanozu',msg:'Ateş böceği kavanozu: +2 ateş böceği.',reward:s=>s.ff+=2}},
 ranks:[[1500,'Efsane Fenerci'],[1000,'Usta Fenerci'],[-1e9,'Çırak Fenerci']],
 endText:'Değirmenci Rıza evine döndü. Köyde kelimeler yeniden yerinde… ama hepsi değil.',
 teaser:'Değirmencinin günlüğünün arkasında bir isim daha var: "Kuyucu Hatice de duydu o sesi…"',
 opening:[{art:`<rect width="300" height="170" fill="#0e1e3c"/><circle cx="240" cy="40" r="16" fill="#e8f2ff"/><circle cx="240" cy="40" r="34" fill="#e8f2ff" opacity=".1"/><path d="M0 170 V120 Q80 96 160 120 T300 112 V170Z" fill="#132a4c"/><g transform="translate(90,128)"><path d="M-14 0 L-8 -60 H8 L14 0Z" fill="#06101f"/><g fill="#06101f"><rect x="-3" y="-106" width="6" height="48" transform="rotate(45 0 -60)"/><rect x="-3" y="-106" width="6" height="48" transform="rotate(135 0 -60)"/><rect x="-3" y="-106" width="6" height="48" transform="rotate(225 0 -60)"/><rect x="-3" y="-106" width="6" height="48" transform="rotate(315 0 -60)"/></g><rect x="-4" y="-30" width="8" height="10" fill="#ffd890" opacity=".3"/></g><path d="M200 170 L210 130 L220 170Z M230 170 L242 120 L254 170Z M262 170 L272 136 L282 170Z" fill="#06101f"/><text x="250" y="100" fill="#9ff3ff" font-size="11" font-family="Georgia" font-style="italic" opacity=".8">auuu…</text>`,t:'Değirmen köyünde üç gecedir tuhaf şeyler oluyor. Geceleri ormandan bir uluma geliyor, ve <b>değirmenci Rıza</b> ortadan kayboldu.'},
 {art:`<rect width="300" height="170" fill="#132a4c"/><rect y="130" width="300" height="40" fill="#06101f"/><g transform="translate(150,70)"><rect x="-70" y="-18" width="140" height="36" rx="4" fill="#4a3020" stroke="#c9a46a"/><text y="7" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="16" fill="#e8dcc8">D_ĞİRM_N</text></g><path d="M110 52 V30 M190 52 V30" stroke="#8a7a6a"/><g transform="translate(60,150)"><path d="M0 -10 V-50" stroke="#c9a46a" stroke-width="2"/><rect x="-8" y="-62" width="16" height="16" rx="3" fill="#ffcf6b"/><circle cy="-54" r="22" fill="#ffcf6b" opacity=".2"/></g>`,t:'Tabelalardaki harfler de siliniyor. Sen <b>Fenerci</b>sin: fenerinin ışığı başkalarının göremediği izleri gösterir.'}],
 next:'Kuyudaki Ses',
 intro:`<h2>Değirmencinin Kaybı</h2><p>Üç gecedir köyde tuhaf şeyler oluyor. Tabelalardaki harfler siliniyor, geceleri ormandan bir uluma geliyor. Ve değirmenci Rıza ortadan kayboldu.</p><p>Sen <b>Fenerci</b>sin. Fenerinin ışığı başkalarının göremediği izleri gösterir, mühürlerin kelimeleri değiştirir.</p>`,
 generate(R,lv='normal'){const o={};const L={kolay:[4,2,2,7],normal:[5,3,3,9],usta:[6,4,3,11]}[lv];o.sight=L[2];
  do{o.seq=Array.from({length:L[0]},()=>R.int(4))}while(o.seq.some((v,i)=>i&&v===o.seq[i-1])||o.seq.join()===[...o.seq].reverse().join()||new Set(o.seq).size<3);
  do{o.rot=[0,0,0];const n=4+R.int(5);for(let i=0;i<n;i++)LINK[R.int(3)].forEach(j=>o.rot[j]=(o.rot[j]+1)%4)}while(ahirDist(o.rot)<L[1]);
  genLogic(R,o,lv);
  const opts=[],all=[];for(const d of [1,-1]){const pt=d>0?BASEP:[...BASEP].reverse();for(let w=0;w<pt.length;w++){const n=solve(pt,w,o.sight);if(n>=L[3])opts.push([d,w]);all.push([d,w,n])}}
  [o.wdir,o.w0]=opts.length?R.pick(opts):all.sort((a,b)=>b[2]-a[2])[0];
  o.order=R.shuffle(['su','ates','ay']);o.lockr=R.shuffle(['su','yildiz','ates','tas','ay']);
  do{o.ltrOrd=R.shuffle([0,1,2])}while(o.ltrOrd.join()==='0,1,2');do{o.ltrFlip=[0,1,2].map(()=>R.int(2))}while(!o.ltrFlip.some(Boolean));
  o.cards=R.shuffle(['luk','siz','ci']);o.lcards=R.shuffle(['cik','suz','cu']);return o},
 freshState:o=>({well:[],rot:[...o.rot],crowsGone:0,grid:{p:[...START],w:o.w0},lock:[],asked:{}}),
 letter:o=>['"Bu mektubu kim bulursa: ben değirmenci Rıza."',`"Değirmenin kapısını üç rün açar: önce ${A.RNAME[o.order[0]]}, sonra ${A.RNAME[o.order[1]]}, en son ${A.RNAME[o.order[2]]}."`,'"Geceleri içimde bir şey uyanıyor. Kokumu takip eden beni bulur."'],
 ink:()=>'Ama kurt kapındaysa, rünleri ters sırayla gir.',
 evidence:(o,s)=>`<h3>Harita parçası</h3>${s.fr.map?`<div class="row"><svg viewBox="0 0 200 90" width="210" style="background:#e9dcbc;border-radius:4px"><path d="M10 80 Q60 70 110 50" stroke="#8a6a3a" stroke-width="2" stroke-dasharray="4 3" fill="none"/><g transform="translate(150,52)">${lm(o.path,'#3a5a6a')}</g><g transform="translate(118,40)"><path d="M-7 0 L-5 -18 H5 L7 0Z" fill="#2e1d0e"/><path d="M0 -18 l-9 -9 M0 -18 l9 -9 M0 -18 l-9 9 M0 -18 l9 9" stroke="#2e1d0e" stroke-width="2"/></g><text x="10" y="20" font-family="Georgia" font-size="12" fill="#2e1d0e">köy</text></svg><span class="muted">Değirmen, ${LM[o.path][0]}.</span></div>`:'<p class="muted">Henüz yok.</p>'}
<h3>Tanıklık</h3><p>${s.fr.wit?`Meydan: değirmenci <b>${PN[o.path]} yoluna</b> gitti.`:'<span class="muted">Henüz yok.</span>'}</p>`,
 hints:{kuyu:'Kuyunun ağzındaki yazıyı fenerle oku: "her ses tersinden döner". Duyduğun diziyi sondan başa çal.',
  ahir:'Kapıdaki kesik çizgili şekil, gölgenin olması gereken hâli: her tahta dik durmalı. İpler: 1. tahta 2.yi, 2. tahta 3.yü, 3. tahta 1.yi de çevirir.',
  tarla:'Kargaları yok etmek kağıdı da yok eder. Onları korkutmak lazım: korkudan bir eşya yap.',
  meydan:o=>`Her yolu tek tek varsay ve kaç kişinin yalan söylediğini say. Yalnızca bir kişinin yalan söylediği tek yol doğrudur. Bir yol eleyeyim: değirmenci ${PN[PATHS.find(p=>p!==o.path)]} yoluna gitmedi.`,
  orman:'Kurt arkasını görmez. Çalıda bekle, kurt sana arkasını dönünce ilerle. "Bekle" de bir hamledir.',
  pano:o=>`Kırmızı camı bulduysan köyün haritasında fenerini gezdir: bazı izler ancak kırmızı ışıkta görünür. Yol sorusu için harita parçasını ve meydandaki tanıklığı bağla. Kurt sorusu için değirmencinin kendisini gösteren iki kart seç; kayıp köpek ve nöbeti asan Bekçi seni yanıltmak için orada. Elindeki kartları köylülere göstermeyi unutma.`,
  kapi:"Mektubun en altında görünmez mürekkeple yazılmış bir satır var; kuyudan çıkan mavi camla görünür. (Bu ipucuyla satır Defter'de görünür oldu.)",
  lanet:'Değirmenciyi geri getirmek için kelimeden kurdu çıkarmak, kurdu yok etmek gerek.'},
 onHint:(k,s)=>{if(k==='kapi')s.ltr.ink=1},
 onEnter:n=>{const s=S();if(n==='orman'&&!s.done.orman)s.st.grid={p:[...START],w:P().w0};if(n==='kuyu')s.st.well=[]},
 onKey:e=>{const s=S();if(s.scene!=='orman'||s.done.orman)return;const d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
  if(d){e.preventDefault();gmove(s.st.grid.p[0]+d[0],s.st.grid.p[1]+d[1])}else if(e.key===' '){e.preventDefault();gmove()}},
 actions:{listen,wreset:()=>{S().st.well=[];E.render()},st:b=>stoneTap(+b),pc:b=>piece(+b),
  w:b=>S().scene==='lanet'?curse():stampWord(b),
  mappiece:()=>{const s=S();if(s.done.tarla)return;s.done.tarla=1;E.pts(100,330,690);E.gain(['map'],"Harita parçası Defter'e eklendi.");E.card('harita',1);E.render()},
  path:k=>{const s=S();if(s.done.meydan)return;if(k===P().path){s.done.meydan=1;E.pts(100,300,500);E.gain(['wit'],"Tanıklık eklendi. Köylüler artık konuşuyor.");E.card('tanik',1);E.render()}else{SFX.bad();E.pts(-30,300,500);E.toast('Bu yol tutmuyor: o zaman yalancı sayısı bir olmuyor.')}},
  mv:b=>{const [x,y]=b.split(',').map(Number);gmove(x,y)},gwait:()=>gmove(),
  mill:()=>{const s=S();if(!(s.done.q1&&s.done.q2))return;E.go('kapi');setTimeout(()=>{SFX.howl();E.toast(`${cap(PN[P().path])} yolunu yürüdün. Arkandan bir uluma… Kurt seni değirmene kadar takip etmiş.`)},700)},
  talk:b=>talk(+b),ask,
  rn:rune,lreset:()=>{S().st.lock=[];E.render()}}
});
})();
