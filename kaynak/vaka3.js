// Vaka 3: Kayıp Harfler. Alacakaranlıkta Yazıcılar Çarşısı: açık lila, pembe ve şeftali tonları.
// Haritada parlayan noktalar yok: yerlere sallanan dükkân tabelalarından girilir.
(()=>{
const E=EK,A=E.Art,SFX=E.SFX;
const S=()=>E.S,P=()=>E.P;
const PS='#2a1a3a',PR='#f0b0c8',GOLD='#ffd890',WOOD='#6a4028';
const CHECK='M-7 0 L-2 6 L8 -6';
const AB='ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ',VOW='AEIİOÖUÜ';
const up=s=>s.toLocaleUpperCase('tr');
const rng=(a,b)=>Array.from({length:b-a},(_,i)=>a+i);
const fmt=m=>{const h=Math.floor(m/60)%12||12;return `${h}:${String(m%60).padStart(2,'0')}`};

// ---------- saklanma yerleri ----------
const HIDES=['kule','han','cesme','kopru'];
const HN={kule:'Saat kulesi',han:'Eski han',cesme:'Çeşmenin altı',kopru:'Köprünün altı'};
const HU={kule:'SAAT KULESİNDE',han:'ESKİ HANDA',cesme:'ÇEŞME ALTINDA',kopru:'KÖPRÜ ALTINDA'};
const HDIR={kule:'kulenin merdivenlerine',han:'eski hana',cesme:'çeşmeye',kopru:'köprüye'};
const HFLY={kule:'saat kulesinin tepesine',han:'eski hanın damına',cesme:'çeşmenin yanına',kopru:'köprünün altına'};

// ---------- tabelalar ----------
const SHOPS=['FIRIN','KASAP','TERZİ','BAKKAL','BERBER','MANAV','ATTAR','ÇİÇEKÇİ','KİTAPÇI','ŞEKERCİ','SAATÇİ','DEMİRCİ'];
const SPOS=[[20,150],[310,150],[20,410],[310,410]],SW=270,SH=220;
const sKey=(s,j)=>s+','+j;

// ---------- matbaa: ek dizgisi ----------
const R1=[['kitap',['çı'],'Kitap satan kişi'],['süt',['çü'],'Sabahları kapıya süt getiren'],['tuz',['luk'],'Sofrada tuzu tutan kap'],['göz',['lük'],'Gözü iyi görmeyenin camı'],['demir',['ci'],'Demiri döven usta'],['kalem',['lik'],'Kalemlerin durduğu kap'],['saat',['çi'],'Bozuk saati onaran usta']];
const R2=[['göz',['lük','çü'],'Gözlük satan dükkânın sahibi'],['yol',['cu','luk'],'Yola çıkanın yaşadığı'],['ses',['siz','lik'],'Kütüphanede istenen şey'],['iş',['çi','lik'],'Bir işçinin emeği'],['süt',['çü','lük'],'Süt satma işi'],['kitap',['çı','lık'],'Kitap satma işi']];
const R3=[['göz',['lük','çü','lük'],'Gözlükçünün mesleği']];
const FAM=[['lık','lik','luk','lük'],['cı','ci','cu','cü','çı','çi','çu','çü'],['sız','siz','suz','süz']];
const fam=x=>FAM.find(f=>f.includes(x))||[];

// ---------- defter (final) ----------
const LINES=[{p:'Çarşı halkı',root:'hak',f:'sız',t:'lı'},{p:"Nergis'in dükkânı",root:'sahip',f:'siz',t:'li'},{p:'Matbaanın kalıpları',root:'değer',f:'siz',t:'li'}];

// ---------- çizim ----------
const fac=(x,y,w,h,lit=1,c=PS)=>`<path d="M${x} ${y} V${y-h} L${x+w/2} ${y-h-w*.32} L${x+w} ${y-h} V${y}Z" fill="${c}" stroke="${PR}" stroke-width=".8" stroke-opacity=".5"/>${lit?`<rect x="${x+w*.2}" y="${y-h*.7}" width="${w*.22}" height="${h*.28}" fill="#ffd890" opacity=".85"/><rect x="${x+w*.58}" y="${y-h*.7}" width="${w*.22}" height="${h*.28}" fill="#ffd890" opacity=".55"/>`:''}`;
function person(k,x,y,s=1,glow){const st=`stroke="${glow||PR}" stroke-width="1.2"`;
 const head={nergis:`<path d="M-17 -92 Q-20 -122 0 -124 Q20 -122 17 -92 L22 -78 H-22Z" fill="${PS}" ${st}/><path d="M24 -70 L44 -110" stroke="${WOOD}" stroke-width="4"/><path d="M42 -114 l6 -8 l4 4Z" fill="#e070a0"/>`,
  selim:`<path d="M-16 -110 Q0 -122 16 -110 L20 -106 H-16Z" fill="${PS}"/><path d="M-18 -70 H18 V-10 H-18Z" fill="#e8dcc8" opacity=".25"/>`,
  ali:``,
  ferit:`<path d="M-12 -112 L-10 -128 H10 L12 -112Z" fill="#7a2a4a" ${st}/><circle cx="-6" cy="-100" r="4" fill="none" stroke="${GOLD}" stroke-width="1.2"/><circle cx="6" cy="-100" r="4" fill="none" stroke="${GOLD}" stroke-width="1.2"/>`}[k]||'';
 const sc=k==='ali'?s*.72:s;
 return `<g transform="translate(${x},${y}) scale(${sc})"><path d="M-24 0 Q-30 -60 -14 -84 Q0 -94 14 -84 Q30 -60 24 0Z" fill="${PS}" ${st}/><circle cx="0" cy="-100" r="15" fill="${PS}" ${st}/>${head}</g>`}
const OILART=(x,y)=>`<g transform="translate(${x},${y})"><path d="M-12 8 Q-14 -6 0 -8 Q14 -6 12 8Z" fill="#5a4020" stroke="#ffcf6b" stroke-width="1"/><path d="M10 -2 L22 -8" stroke="#ffcf6b" stroke-width="3" stroke-linecap="round"/><circle cx="23" cy="-9" r="3" fill="#ffcf6b" filter="url(#gl)"/></g>`;
const pigeon=(x,y,s=1,f=1)=>`<g transform="translate(${x},${y}) scale(${s*f},${s})"><path d="M-14 4 Q-16 -8 -2 -10 Q4 -18 12 -14 L18 -12 L12 -10 Q14 0 4 6 L-6 8Z" fill="${PS}"/><circle cx="10" cy="-13" r="1.3" fill="${GOLD}"/></g>`;
const tile=(x,y,w,h,ch,o={})=>`<g${o.k?` data-k="${o.k}" style="cursor:pointer"`:''}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${o.bg||'#f4e6cc'}" stroke="${o.st||'#8a6a4a'}" stroke-width="${o.sw||1.2}"/><text x="${x+w/2}" y="${y+h/2+ (o.fs||22)*.36}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="${o.fs||22}" fill="${o.c||'#3a2410'}">${ch}</text></g>`;
const back=`<button class="btn" data-k="go:map">Sokağa dön</button>`;

// ---------- harita: çarşı sokağı, tabelalar ----------
const LOC=[['tabela','Çarşı meydanı',130,650],['matbaa','Matbaa',470,610],['kushane','Güvercinlik',125,440],['katip','Kâtiplik',475,430],['kule','Saat kulesi',300,372]];
const allDone=()=>LOC.every(l=>S().done[l[0]]);
const qsDone=()=>{const d=S().done;return d.q1&&d.q2&&d.q3};
function signBoard(k,n,x,y,done){return `<g data-k="go:${k}" style="cursor:pointer"><rect x="${x-80}" y="${y-50}" width="160" height="80" fill="transparent"/><path d="M${x-70} ${y-34} H${x+70}" stroke="${PS}" stroke-width="5"/><path d="M${x-48} ${y-34} V${y-20} M${x+48} ${y-34} V${y-20}" stroke="#8a7a6a" stroke-width="1.5"/>
<g class="swing"><rect x="${x-74}" y="${y-21}" width="148" height="40" rx="6" fill="${done?'#3a5a5a':WOOD}" stroke="${done?'#9ff3d0':GOLD}" stroke-width="1.5"/><text x="${x}" y="${y+6}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="16.5" fill="${done?'#c8fff0':'#fff0c8'}">${n}</text>${done?`<path d="${CHECK}" transform="translate(${x+62},${y-14}) scale(.8)" stroke="#9ff3d0" stroke-width="2.5" fill="none"/>`:`<circle cx="${x-62}" cy="${y-1}" r="3" fill="${GOLD}" class="blink"/>`}</g></g>`}

const scenes={
 map:{dark:.18,sky:['#4a3a7a','#c07aa0','#f6c8a0'],
  hid:()=>[{id:'para',card:'para',x:500,y:520,kind:'card',lens:'kirmizi',art:`<g transform="translate(500,520)" fill="#ff8a5a" stroke="#ffd0a0" stroke-width="1"><ellipse cx="-8" cy="0" rx="11" ry="5"/><ellipse cx="7" cy="-4" rx="11" ry="5"/><text x="0" y="22" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="12" fill="#ffb0a0" stroke="none">ᚠ ᛉ ᚱ</text></g>`},{id:'yag1',x:40,y:760,kind:'oil',art:OILART(40,760)}],
  sound:()=>({wind:[600,.02],drone:[130.8,196],ev:[['bell',14,26],['coo',4,9],['cricket',2,5]]}),
  art:()=>{let s=A.sky(71,470,230)+`<circle cx="300" cy="330" r="160" fill="#ffd8a0" opacity=".25"/>`+A.hills(340,30,'#7a5a8a',71);
   s+=`<g transform="translate(300,330)"><path d="M-34 0 V-200 L0 -236 L34 -200 V0Z" fill="${PS}" stroke="${PR}" stroke-width="1"/><circle cy="-150" r="24" fill="#f4e6cc" stroke="${PR}"/><path d="M0 -150 V-166 M0 -150 L10 -146" stroke="${PS}" stroke-width="2.5"/></g>`;
   s+=`<path d="M40 800 L262 330 H338 L560 800Z" fill="#6a4a6a"/>`;for(let i=0;i<9;i++){const y=340+i*i*6+i*12;const w=40+ (y-330)*.95;s+=`<path d="M${300-w/2} ${y} H${300+w/2}" stroke="#8a6a8a" stroke-width="1" opacity=".6"/>`}
   s+=fac(-10,800,150,260)+fac(110,560,120,160)+fac(190,420,70,80,0)+fac(460,800,160,280)+fac(370,560,120,170)+fac(340,420,70,90,0);
   s+=`<path d="M0 800 V300 L60 280 V800Z" fill="${PS}"/><path d="M600 800 V290 L540 270 V800Z" fill="${PS}"/>`;
   return s+A.flies(8,73,40,380,520,300)},
  ui:()=>{let o=LOC.map(([k,n,x,y])=>signBoard(k,n,x,y,S().done[k])).join('');
   if(qsDone())o+=`<g data-k="hideout" style="cursor:pointer" class="bob"><rect x="140" y="150" width="320" height="60" rx="10" fill="#7a2a4a" stroke="${GOLD}" stroke-width="2"/><text x="300" y="188" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="20" fill="#fff0c8">${HN[P().hide]}: kalıplar orada</text></g>`;
   return o},
  panel:()=>{const s=S(),n=LOC.filter(l=>s.done[l[0]]).length;
   const t=qsDone()?`Üç çıkarım tamam. Kâtip Ferit harf kalıplarını <b>${HN[P().hide].toLocaleLowerCase('tr')}</b> saklıyor. Sokağın başındaki büyük tabelaya dokun.`:
    allDone()?"Çarşının bütün sırlarını topladın. <b>Pano</b>'yu aç: harfleri kim çalıyor, neden, kalıplar nerede? Kanıtın eksikse meydandakilerle konuş.":
    'Güneş batarken Yazıcılar Çarşısı\'nın tabelaları sallanıyor. Her tabela bir yere açılıyor. Bir tabelaya dokun.';
   return `<h2>Yazıcılar Çarşısı</h2><p>${t}</p><p class="muted">${n}/5 yer çözüldü · Alacakaranlık: fenerin ışığı zayıf ama gizli şeyleri hâlâ gösterir.</p><div class="row"><button class="btn amb" data-k="board">Panoyu aç</button><button class="btn" data-k="book">Defteri aç</button>${s.oil<70?`<button class="btn" data-k="refill"${s.ff<1?' disabled':''}>Yağ doldur (1 ateş böceği)</button>`:''}</div>`}},

 tabela:{sky:['#5a4a8a','#d08aa0','#f8d0a8'],
  sound:()=>({wind:[500,.02],drone:[146.8,220],ev:[['coo',3,7],['bell',18,30]]}),
  hid:()=>[{id:'kedi',x:560,y:128,kind:'secret',art:`<g transform="translate(560,128)"><path d="M-16 14 Q-18 -6 -10 -12 L-12 -24 L-3 -14 H3 L12 -24 L10 -12 Q18 -6 16 14Z" fill="${PS}"/><ellipse cx="-6" cy="-4" rx="3.4" ry="2.4" fill="#d8ff6a"/><ellipse cx="6" cy="-4" rx="3.4" ry="2.4" fill="#d8ff6a"/></g>`}],
  art:()=>{let s=A.sky(81,520,70);SPOS.forEach(([x,y])=>{s+=`<rect x="${x}" y="${y}" width="${SW}" height="${SH}" rx="6" fill="#4a3050" stroke="${PR}" stroke-width="1"/><path d="M${x-6} ${y+78} H${x+SW+6} L${x+SW-10} ${y+100} H${x+10}Z" fill="#c0607a"/><path d="M${x+30} ${y+SH} V${y+120} H${x+100} V${y+SH}" fill="#2a1a2a" stroke="${PR}" stroke-width=".8"/><rect x="${x+130}" y="${y+120}" width="110" height="70" fill="#ffd890" opacity=".5"/>`});
   return s+`<rect x="0" y="640" width="600" height="160" fill="#3a2a40"/>`},
  ui:()=>{const s=S(),o=P(),st=s.st,ok=s.done.tabela;let u='';
   o.signs.forEach((w,si)=>{const [x,y]=SPOS[si],L=[...w],tw=Math.min(32,230/L.length),x0=x+SW/2-L.length*tw/2;u+=`<rect x="${x+10}" y="${y+12}" width="${SW-20}" height="58" rx="6" fill="${WOOD}" stroke="${GOLD}" stroke-width="1.4"/>`;
    L.forEach((ch,j)=>{const b=o.blank[si].includes(j),key=sKey(si,j),f=st.fill[key];
     if(!b||ok)u+=`<text x="${x0+j*tw+tw/2}" y="${y+52}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="${tw>28?26:22}" fill="#fff0c8">${ch}</text>`;
     else u+=tile(x0+j*tw+1,y+20,tw-2,42,f!=null?o.tray[f]:'',{k:'tb:'+key,bg:f!=null?'#f4e6cc':'#00000055',st:st.bad&&st.bad.includes(key)?'#ff6a5a':'#ffd890',sw:1.6,fs:tw>28?22:18})})});
   if(!ok){const n=o.tray.length,tw=Math.min(46,560/n),x0=300-n*tw/2,used=Object.values(st.fill);
    o.tray.forEach((ch,i)=>{if(used.includes(i))return u+=`<rect x="${x0+i*tw+2}" y="672" width="${tw-4}" height="52" rx="8" fill="#ffffff10"/>`;u+=tile(x0+i*tw+2,672,tw-4,52,ch,{k:'tt:'+i,bg:st.sel===i?'#ffd890':'#f4e6cc',st:st.sel===i?'#fff':'#8a6a4a',sw:st.sel===i?3:1.2,fs:24})});
    u+=`<text x="300" y="756" text-anchor="middle" font-family="Inter" font-size="13" fill="#f4e6cc">Harf seç, sonra tabeladaki boşluğa dokun</text>`}
   return u},
  panel:()=>{const s=S();return `<h2>Çarşı meydanı</h2><p>${s.done.tabela?'Dört tabela yeniden tamam. Nergis sevinçten ağlıyor: "Silinen hep <b>isimlerimizin</b> harfleriydi, dükkân adları değil…" Tabelaların arkasında bir kâğıt parçası buldun.':'Dört dükkânın tabelasından harfler çalınmış. Yerde bulduğun harf kalıplarıyla tabelaları tamamla. Dikkat: aralarında bu tabelalara ait olmayan harfler de var.'}</p>
${s.done.tabela?'':`<div class="row"><button class="btn" data-k="tclear">Harfleri geri al</button>${E.hintBtn('tabela')}</div>`}
<p class="muted" style="margin-top:10px">Meydandakilerle konuş: elindeki kanıta göre yeni sorular açılır.</p><div class="row">${TP.map((n,i)=>`<button class="btn amb" data-k="talk:${i}">${n}</button>`).join('')}</div><div class="row" style="margin-top:8px">${back}</div>`}},

 matbaa:{sky:['#5a4038','#7a5048','#a07060'],dark:.35,
  sound:()=>({drone:[110,164.8],ev:[['clack',2,5],['creak',6,12]]}),
  hid:()=>[{id:'leke',x:520,y:110,kind:'secret',lens:'mavi',art:`<g transform="translate(520,110)"><path d="M-18 -6 Q-10 -20 4 -14 Q20 -16 16 2 Q22 16 4 14 Q-12 20 -16 8Z" fill="#3aa0ff" opacity=".6"/><text x="0" y="5" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="10" fill="#e8f4ff">F.</text></g>`}],
  art:()=>{let s=`<rect width="600" height="800" fill="#4a3230"/>`;for(let x=0;x<600;x+=60)s+=`<rect x="${x}" y="0" width="58" height="800" fill="#56403a"/>`;
   for(let c=0;c<4;c++)for(let r=0;r<3;r++)s+=`<rect x="${40+c*135}" y="${680+r*36}" width="125" height="30" fill="#3a2420" stroke="#8a6a4a"/><path d="M${100+c*135} ${688+r*36} h6" stroke="${GOLD}" stroke-width="2"/>`;
   s+=`<rect x="20" y="460" width="560" height="200" rx="10" fill="#3a2420" stroke="#8a6a4a"/>`;return s},
  ui:()=>{const s=S(),o=P(),st=s.st,R=o.rounds[Math.min(st.mr,o.rounds.length-1)],ok=s.done.matbaa;let u='';
   u+=`<g transform="rotate(-1.5 240 170)"><rect x="40" y="96" width="400" height="148" fill="#f4e6cc" stroke="#8a6a4a"/><text x="240" y="128" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="20" fill="#7a2a4a">${ok?'Bütün sayfalar basıldı':`Bilmece ${Math.min(st.mr+1,o.rounds.length)}/${o.rounds.length}`}</text><foreignObject x="54" y="138" width="372" height="100"><div xmlns="http://www.w3.org/1999/xhtml" style="font:italic 26px/1.25 Georgia,serif;color:#3a2410;text-align:center">${ok?'Kelimeler eklerle yeniden kuruldu.':'"'+R.q+'"'}</div></foreignObject></g>`;
   if(!ok){const parts=[R.root,...st.mw],n=parts.reduce((a,p)=>a+p.length,0),tw=Math.min(36,520/n);let x=300-n*tw/2;
    u+=`<rect x="30" y="262" width="540" height="78" rx="8" fill="#2a1a18" stroke="${GOLD}" stroke-width="1.4"/>`;
    parts.forEach((p,i)=>{[...up(p)].forEach(ch=>{u+=tile(x+1,272,tw-2,58,ch,{bg:i?'#ffe0b0':'#d8c8b0',fs:tw>30?26:20});x+=tw})});
    const B=R.bank,cols=4,bw=126;B.forEach((b,i)=>{const cx=38+(i%cols)*(bw+10),cy=480+Math.floor(i/cols)*78;u+=tile(cx,cy,bw,62,'-'+b,{k:'mt:'+b,bg:'#f4e6cc',fs:26})});}
   return u},
  panel:()=>{const s=S();if(s.done.matbaa)return `<h2>Matbaa</h2><p>Bütün bilmeceleri eklerle bastın. Selim kasaya bakıp yüzünü buruşturuyor: "Çalınan kalıplar hep <b>büyük harfler</b>. Biri isim yazacak kadar harf almış."</p><div class="row">${back}</div>`;
   return `<h2>Matbaa</h2><p>Matbaacı Selim'in kalıpları çalınmış; elinde yalnız kökler ve ekler kalmış. Bilmecedeki kelimeyi dizmek için kökün arkasına <b>doğru ekleri doğru sırayla</b> ekle. Ünlü uyumuna dikkat: <i>-lık, -lik, -luk, -lük</i> aynı ek değil!</p><div class="row"><button class="btn" data-k="mundo">Son eki çıkar</button><button class="btn pri" data-k="mprint">Bas</button>${E.hintBtn('matbaa')}${back}</div>`}},

 kule:{sky:['#3a3a7a','#9a7ab0','#e8b8c0'],
  sound:()=>({wind:[400,.03],drone:[98,146.8],ev:[['tick',1,1.02],['bell',20,34]]}),
  hid:()=>[{id:'yag2',x:540,y:720,kind:'oil',art:OILART(540,720)}],
  art:()=>A.sky(91,520,110)+`<path d="M140 800 V170 L300 80 L460 170 V800Z" fill="${PS}" stroke="${PR}" stroke-width="1.2"/>`,
  ui:()=>{const s=S(),[h,m]=s.st.clk,ha=((h%12)+m/60)*30,ma=m*6;let u=`<circle cx="300" cy="320" r="150" fill="#f4e6cc" stroke="${GOLD}" stroke-width="4"/>`;
   for(let i=1;i<=12;i++){const a=i*30*Math.PI/180;u+=`<text x="${(300+Math.sin(a)*122).toFixed(0)}" y="${(320-Math.cos(a)*122+8).toFixed(0)}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="22" fill="#3a2410">${i}</text>`}
   u+=`<path d="M300 320 L${(300+Math.sin(ha*Math.PI/180)*72).toFixed(1)} ${(320-Math.cos(ha*Math.PI/180)*72).toFixed(1)}" stroke="#2a1a18" stroke-width="9" stroke-linecap="round"/><path d="M300 320 L${(300+Math.sin(ma*Math.PI/180)*110).toFixed(1)} ${(320-Math.cos(ma*Math.PI/180)*110).toFixed(1)}" stroke="#7a2a4a" stroke-width="5" stroke-linecap="round"/><circle cx="300" cy="320" r="8" fill="#2a1a18"/>`;
   u+=`<text x="300" y="512" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="30" fill="#fff0c8">${fmt(h*60+m)}</text>`;
   if(!s.done.kule)[['h:-1','Saat −',110],['h:1','Saat +',230],['m:-5','Dk −',370],['m:5','Dk +',490]].forEach(([k,t,x])=>u+=`<g data-k="ck:${k}" style="cursor:pointer"><rect x="${x-54}" y="550" width="108" height="56" rx="12" fill="#f4e6cc" stroke="${GOLD}" stroke-width="2"/><text x="${x}" y="586" text-anchor="middle" font-family="Inter" font-weight="700" font-size="19" fill="#3a2410">${t}</text></g>`);
   return u},
  panel:()=>{const s=S(),o=P();return `<h2>Saat kulesi</h2>${s.done.kule?`<p>Doğru saat: <b>${fmt(o.real)}</b>. Pelerinli gölge o saatte geçmiş, ve o saatte çarşıda yalnız <b>kâtipliğin ışığı</b> yanıyormuş. Kulenin dibinde bir kâğıt parçası daha.</p><div class="row">${back}</div>`:
   `<p>Bekçi: "Pelerinli gölge kulenin önünden geçerken kule saati tam <b>${fmt(o.t1)}</b> gösteriyordu. Gölge ${HDIR[o.hide]} doğru gitti."</p><p>${o.clkTxt}</p><p class="muted">Kulenin saatini gölgenin geçtiği <b>gerçek</b> saate ayarla.</p><div class="row"><button class="btn pri" data-k="cset">Ayarla</button>${E.hintBtn('kule')}${back}</div>`}`}},

 kushane:{sky:['#4a5a9a','#a0a0d0','#f0d8c0'],
  sound:()=>({wind:[700,.03],drone:[130.8,174.6],ev:[['coo',1.5,4]]}),
  hid:()=>[{id:'tuy',x:80,y:600,kind:'secret',art:`<g transform="translate(80,600) rotate(-30)"><path d="M0 -24 Q12 -8 2 22 Q-10 -6 0 -24Z" fill="#f4f0ff" stroke="#a0a0d0"/><path d="M0 -20 V22" stroke="#a0a0d0"/></g>`}],
  art:()=>A.sky(101,500,80)+`<path d="M60 240 L300 150 L540 240Z" fill="${PS}"/><rect x="80" y="240" width="440" height="330" fill="#3a2a4a" stroke="${PR}"/>`+rng(0,5).map(i=>`<rect x="${100+i*84}" y="530" width="60" height="30" rx="14" fill="#1a1020"/>`).join('')+pigeon(140,150,1.6)+pigeon(450,130,1.4,-1)+pigeon(330,110,1.2)+`<rect x="0" y="600" width="600" height="200" fill="#5a4a6a"/>`,
  ui:()=>{const s=S(),o=P(),g=s.st.vw,ok=s.done.kushane;let u='';const tw=40,th=48;
   o.lines.forEach((ln,r)=>{const x0=300-ln.length*tw/2,y=262+r*60;[...ln].forEach((ch,j)=>{const idx=o.lineIdx[r]+j;if(ch===' ')return;const gi=o.gaps.indexOf(idx);
    if(gi<0||ok)u+=tile(x0+j*tw+1,y,tw-2,th,ch,{bg:gi<0?'#f4e6cc':'#d8ffe8',fs:24});else{const v=g[gi];u+=tile(x0+j*tw+1,y,tw-2,th,v||'·',{k:'vw:'+gi,bg:v?'#ffe0b0':'#00000040',st:s.st.vbad&&s.st.vbad.includes(gi)?'#ff6a5a':GOLD,sw:1.8,fs:24,c:v?'#3a2410':'#fff0c8'})}})});
   return u},
  panel:()=>{const s=S();if(s.done.kushane)return `<h2>Güvercinlik</h2><p>Güvercinin ayağındaki mesaj okundu: <b>${P().msg}</b> Kutunun dibinde bir kâğıt parçası daha vardı.</p><div class="row">${back}</div>`;
   return `<h2>Güvercinlik</h2><p>Bir güvercinin ayağına bağlı mesaj: biri bütün <b>ünlü harfleri</b> kazımış. Boşluklara dokunarak ünlüleri sırayla değiştir: A, E, I, İ, O, Ö, U, Ü.</p><div class="row"><button class="btn pri" data-k="vcheck">Oku</button>${E.hintBtn('kushane')}${back}</div>`}},

 katip:{sky:['#4a3a4a','#6a4a5a','#9a6a7a'],dark:.4,
  sound:()=>({drone:[87.3,130.8],ev:[['tick',1,1.02],['creak',5,10]]}),
  hid:()=>[{id:'muhur',x:90,y:140,kind:'secret',lens:'kirmizi',art:`<g transform="translate(90,140)"><circle r="18" fill="#c0303a" opacity=".8" stroke="#ffb0a0"/><text y="6" text-anchor="middle" font-family="Cinzel,serif" font-size="16" fill="#ffe0d0">F</text></g>`}],
  art:()=>{let s=`<rect width="600" height="800" fill="#3a2a3a"/>`;for(let y=0;y<800;y+=40)s+=`<path d="M0 ${y} H600" stroke="#4a3a4a"/>`;
   s+=`<rect x="380" y="60" width="180" height="200" fill="#c07aa0" opacity=".4" stroke="${WOOD}" stroke-width="8"/><path d="M470 60 V260 M380 160 H560" stroke="${WOOD}" stroke-width="5"/>`;
   s+=`<rect x="40" y="300" width="300" height="20" fill="${WOOD}"/><circle cx="120" cy="290" r="10" fill="#7a2a9a"/><path d="M200 300 l20 -40" stroke="#7a2a9a" stroke-width="3"/>`;
   s+=`<rect x="110" y="420" width="380" height="230" rx="12" fill="#5a3420" stroke="${GOLD}" stroke-width="2"/><path d="M110 470 H490" stroke="${GOLD}"/>`;return s},
  ui:()=>{const s=S(),o=P(),ok=s.done.katip;let u='';
   if(ok)return `<rect x="130" y="380" width="340" height="60" fill="#f4e6cc" transform="rotate(-4 300 410)"/><text x="300" y="418" text-anchor="middle" font-family="Georgia" font-style="italic" font-size="18" fill="#7a2a9a" transform="rotate(-4 300 410)">TAPU DEFTERİ · sahibi: <tspan text-decoration="line-through">Nergis</tspan> Ferit</text>`;
   o.wheels.forEach((w,i)=>{const x=165+i*90,ch=w[s.st.wh[i]];u+=`<g data-k="wh:${i},-1" style="cursor:pointer"><path d="M${x-22} 500 L${x} 474 L${x+22} 500Z" fill="${GOLD}"/><rect x="${x-34}" y="460" width="68" height="44" fill="transparent"/></g><rect x="${x-34}" y="508" width="68" height="88" rx="10" fill="#f4e6cc" stroke="${GOLD}" stroke-width="2"/><text x="${x}" y="566" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="40" fill="#3a2410">${ch}</text><g data-k="wh:${i},1" style="cursor:pointer"><path d="M${x-22} 604 L${x} 630 L${x+22} 604Z" fill="${GOLD}"/><rect x="${x-34}" y="600" width="68" height="44" fill="transparent"/></g>`});
   return u},
  panel:()=>{const s=S(),o=P();if(s.done.katip)return `<h2>Kâtiplik</h2><p>Sandık açıldı. İçinde kasabanın <b>tapu defteri</b>: dükkân sahiplerinin isimleri kazınmış, bazılarının yerine mor mürekkeple "Ferit" yazılmış.</p><div class="row">${back}</div>`;
   return `<h2>Kâtiplik</h2><p>Kâtip Ferit dışarıda. Masanın altında harf çarklı bir sandık. Çekmecedeki kâğıtta kâtibin el yazısı: <i>"${o.usta?'Şifre: meydandaki dört tabelanın ilk harfleri, sağ alttan başlayıp geriye doğru.':'Şifre: meydandaki dört tabelanın ilk harfleri; soldan sağa, yukarıdan aşağıya.'}"</i></p><p class="muted">Çarkları ▲ ▼ ile çevir.${s.done.tabela?'':' Önce meydandaki tabelaları tamamlarsan işin kolaylaşır.'}</p><div class="row"><button class="btn pri" data-k="lopen">Aç</button>${E.hintBtn('katip')}${back}</div>`}},

 saklama:{sky:['#2a2a40','#4a3a5a','#6a5a7a'],dark:.45,
  sound:()=>({drone:[73.4,110],ev:[['drip',1.5,4],['coo',6,12]]}),
  art:()=>{let s=`<rect width="600" height="800" fill="#2a2234"/>`;for(let y=0;y<800;y+=36)for(let x=(y/36%2)*30-30;x<600;x+=60)s+=`<rect x="${x+2}" y="${y+2}" width="56" height="32" rx="3" fill="#342a40" stroke="#3e324a"/>`;
   s+=`<rect x="40" y="140" width="520" height="420" rx="10" fill="#f4e6cc" stroke="${WOOD}" stroke-width="6"/><path d="M300 140 V560" stroke="#d8c8a8" stroke-width="2"/><rect x="200" y="620" width="200" height="40" fill="${WOOD}"/>`;return s},
  ui:()=>{const s=S(),o=P(),st=s.st;let u=`<text x="300" y="186" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="22" fill="#7a2a4a">TAPU DEFTERİ</text>`;
   LINES.slice(0,o.nl).forEach((L,i)=>{const y=250+i*100,cur=st.ln[i],sel=st.lsel===i,okl=cur===L.t,w=L.root+cur;
    u+=`<g data-k="lsel:${i}" style="cursor:pointer"><rect x="60" y="${y-34}" width="480" height="76" rx="8" fill="${sel?'#ffe0b0':'transparent'}" stroke="${okl?'#3a8a6a':sel?'#c07aa0':'#d8c8a8'}" stroke-width="${sel||okl?2.5:1}"/><text x="80" y="${y}" font-family="Georgia" font-style="italic" font-size="20" fill="#3a2410">${L.p}</text><text x="80" y="${y+30}" font-family="Cinzel,serif" font-weight="700" font-size="26" fill="${okl?'#1a6a4a':'#7a2a9a'}">${up(L.root)}<tspan fill="${okl?'#1a6a4a':'#c0303a'}">${up(cur)}</tspan>${okl?' ✓':''}</text></g>`});
   if(!s.done.defter){u+=`<g data-k="lerase" style="cursor:pointer"><rect x="40" y="600" width="130" height="60" rx="10" fill="#e8dcc8" stroke="${GOLD}" stroke-width="2"/><text x="105" y="638" text-anchor="middle" font-family="Inter" font-weight="700" font-size="19" fill="#3a2410">Silgi</text></g>`;
    o.lbank.forEach((b,i)=>u+=tile(190+i*68,600,62,60,'-'+b,{k:'lst:'+b,fs:20}));}
   return u},
  panel:()=>{const s=S();return `<h2>${HN[P().hide]}</h2><p>Kalıplar burada, bir çuvalın içinde. Yanında kâtibin tapu defteri: bazı kelimelere mor mürekkeple <b>sahte ekler</b> eklenmiş. Bir satıra dokun, <b>Silgi</b> ile sahte eki sil, sonra doğru eki mühürle.</p><p class="muted">Ünlü uyumu: kökteki son ünlüye bak.</p><div class="row">${E.hintBtn('defter')}</div>`}},

 son:{noDark:1,sky:['#f0b0a0','#f8d8b0','#fff0d0'],
  sound:()=>({drone:[130.8,164.8,196],ev:[['bell',3,6],['coo',2,5]]}),
  art:()=>A.sky(111,470,620)+fac(20,800,180,320,1,'#6a4a6a')+fac(400,800,180,300,1,'#6a4a6a')+`<rect x="0" y="760" width="600" height="40" fill="#6a4a6a"/>`+person('nergis',260,780,1.1,'#ffd890')+person('selim',380,790,1.05,'#ffd890')+person('ali',170,795,1)+person('ferit',520,790,.95,'#c0303a'),
  ui:()=>`<g class="swing"><rect x="180" y="250" width="240" height="70" rx="8" fill="${WOOD}" stroke="${GOLD}" stroke-width="2"/><text x="300" y="296" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="26" fill="#fff0c8">NERGİS · TABELA</text></g>`,
  panel:()=>`<h2>Şafak</h2><p>Kalıpları matbaaya geri götürdünüz. Selim tapu defterinin doğrusunu yeniden bastı; Nergis tabelaları boyuyor. Kâtip Ferit başını eğiyor: "Çarşıyı kendi adıma yazacaktım… Ama harfler sahiplerini tanıyor."</p><div class="row"><button class="btn pri" data-k="end">Vakayı kapat</button></div>`}
};

// ---------- eylemler ----------
function trayTap(i){const s=S();if(s.done.tabela)return;s.st.sel=s.st.sel===i?null:i;SFX.click();E.renderUI()}
function blankTap(key){const s=S(),st=s.st,o=P();if(s.done.tabela)return;
 if(st.sel==null){if(st.fill[key]!=null){delete st.fill[key];SFX.click();E.renderUI()}else E.toast('Önce aşağıdan bir harf seç.');return}
 st.fill[key]=st.sel;st.sel=null;st.bad=null;SFX.click();
 const keys=[];o.blank.forEach((b,si)=>b.forEach(j=>keys.push(sKey(si,j))));
 if(keys.every(k=>st.fill[k]!=null)){const bad=keys.filter(k=>{const [si,j]=k.split(',').map(Number);return o.tray[st.fill[k]]!==[...o.signs[si]][j]});
  if(!bad.length){s.done.tabela=1;E.pts(100,300,400);E.gain(['harf','m1'],"Tabelalar tamam! 1. kâğıt parçası Defter'e eklendi.");E.card('harf',1);E.render();return}
  SFX.bad();E.pts(-15,300,400);if(o.easy){st.bad=bad;bad.forEach(k=>delete st.fill[k]);E.toast('Kırmızı çerçeveli harfler yanlıştı; geri aldım.')}else{keys.forEach(k=>delete st.fill[k]);E.toast(`${bad.length} harf yanlış yerde. Tabelalar boşaldı, yeniden dene.`)}}
 E.renderUI()}
function mTile(b){const s=S(),o=P(),R=o.rounds[s.st.mr];if(s.done.matbaa||s.st.mw.length>=4)return;s.st.mw.push(b);SFX.click();E.renderUI()}
function mPrint(){const s=S(),o=P(),R=o.rounds[s.st.mr];if(s.done.matbaa)return;if(!s.st.mw.length)return E.toast('Önce köke ek ekle.');
 const word=R.root+s.st.mw.join(''),right=R.root+R.suf.join('');
 if(word===right){SFX.good();E.toast(`${up(word)}: doğru! Sayfa basıldı.`);s.st.mr++;s.st.mw=[];
  if(s.st.mr>=o.rounds.length){s.done.matbaa=1;E.pts(100,300,300);E.gain(['dizgi'],'Matbaa sayfaları basıldı.');E.card('dizgi',1)}E.render()}
 else{SFX.bad();E.pts(-15,300,300);E.toast(`"${up(word)}" ${s.st.mw.length!==R.suf.length?'bilmecenin kelimesi değil.':'olmadı: ünlü uyumuna ya da sıraya bak.'}`);s.st.mw=[];E.renderUI()}}
function clk(b){const s=S();if(s.done.kule)return;const [t,v]=b.split(':'),c=s.st.clk;if(t==='h')c[0]=((c[0]-1+(+v)+12)%12)+1;else{let m=c[1]+(+v);if(m<0){m=55;c[0]=((c[0]-2+12)%12)+1}if(m>55){m=0;c[0]=(c[0]%12)+1}c[1]=m}SFX.click();E.renderUI()}
function cset(){const s=S(),o=P();if(s.done.kule)return;const [h,m]=s.st.clk,want=o.real;
 if((h%12)===(Math.floor(want/60)%12)&&m===want%60){s.done.kule=1;E.pts(100,300,320);E.gain(['saat','m2'],"Doğru saat bulundu. 2. kâğıt parçası Defter'e eklendi.");E.card('saat',1);E.render()}
 else{SFX.bad();E.pts(-15,300,320);E.toast(h*60+m===o.t1||((h%12)===Math.floor(o.t1/60)%12&&m===o.t1%60)?'Bu kulenin gösterdiği saat. Saatçinin söylediğini de hesaba kat.':'Bu saat tutmuyor.')}}
function vTap(i){const s=S();if(s.done.kushane)return;const g=s.st.vw,c=g[+i];g[+i]=VOW[(c?VOW.indexOf(c)+1:0)%VOW.length];s.st.vbad=null;SFX.click();E.renderUI()}
function vCheck(){const s=S(),o=P();if(s.done.kushane)return;const g=s.st.vw;if(g.some(v=>!v)){SFX.bad();return E.toast('Önce bütün boşlukları doldur.')}
 const bad=o.gaps.map((idx,gi)=>g[gi]===o.msg[idx]?-1:gi).filter(x=>x>=0);
 if(!bad.length){s.done.kushane=1;E.pts(100,300,380);E.gain(['mesaj','m3'],"Mesaj okundu. 3. kâğıt parçası Defter'e eklendi.");E.card('mesaj',1);E.render();return}
 SFX.bad();E.pts(-15,300,380);if(o.easy){s.st.vbad=bad;E.toast('Kırmızı çerçeveli ünlüler yanlış.')}else E.toast(`${bad.length} ünlü yanlış. Kelimeleri yüksek sesle oku.`);E.renderUI()}
function wheel(b){const s=S(),o=P();if(s.done.katip)return;const [i,d]=b.split(',').map(Number),n=o.wheels[i].length;s.st.wh[i]=(s.st.wh[i]+d+n)%n;SFX.click();E.renderUI()}
function lopen(){const s=S(),o=P();if(s.done.katip)return;const code=o.wheels.map((w,i)=>w[s.st.wh[i]]).join('');
 if(code===o.code){s.done.katip=1;E.pts(100,300,520);E.gain(['sifre'],'Sandık açıldı!');E.card('defter',1);E.render()}
 else{SFX.bad();E.pts(-15,300,520);E.toast(`"${code}" açmadı. Kâtibin notunu yeniden oku.`)}}
function lsel(i){S().st.lsel=+i;SFX.click();E.renderUI()}
function lErase(){const s=S(),st=s.st;if(st.lsel==null)return E.toast('Önce defterde bir satıra dokun.');const L=LINES[st.lsel];if(st.ln[st.lsel]===L.t)return E.toast('Bu satır zaten doğru.');if(!st.ln[st.lsel])return E.toast('Bu kelimede silinecek ek yok.');st.ln[st.lsel]='';SFX.stamp();E.renderUI()}
function lStamp(b){const s=S(),st=s.st,o=P();if(st.lsel==null)return E.toast('Önce defterde bir satıra dokun.');const i=st.lsel,L=LINES[i];
 if(st.ln[i]===L.t)return E.toast('Bu satır zaten doğru.');if(st.ln[i])return E.toast('Önce silgiyle sahte eki sil.');SFX.stamp();
 if(b===L.t){st.ln[i]=b;SFX.good();E.toast(`${up(L.root+b)}: defter düzeldi.`);
  if(LINES.slice(0,o.nl).every((x,j)=>st.ln[j]===x.t)){s.done.defter=1;E.pts(100,300,400);E.render();setTimeout(()=>E.go('son'),1600);return}}
 else{SFX.bad();E.pts(-15,300,400);E.toast(b===L.f?'Kâtibin sahte eki geri geldi!':`"${up(L.root+b)}" diye bir kelime yok. Ünlü uyumuna bak.`)}
 E.renderUI()}

// ---------- kanıt kartları, sorular, konuşmalar ----------
const CARDS_={
 harf:{t:'Silinen isimler',x:'Tabelalardan silinen harfler hep dükkân sahiplerinin isimlerinden.',src:'Çarşı meydanı',sup:{q2:'tapu'}},
 dizgi:{t:'Eksik kalıplar',x:'Matbaadan yalnızca isim yazmaya yetecek büyük harf kalıpları çalınmış.',src:'Matbaa',sup:{q2:'tapu'}},
 saat:{t:'Gecenin gölgesi',x:o=>`Pelerinli gölge gerçek saatle ${fmt(o.real)}'de geçti ve ${HDIR[o.hide]} gitti. O saatte yalnız kâtipliğin ışığı yanıyordu.`,src:'Saat kulesi',sup:{q1:'katip',q3:o=>o.hide}},
 mesaj:{t:'Güvercin mesajı',x:o=>`"${o.msg}"`,src:'Güvercinlik',sup:{q3:o=>o.hide}},
 defter:{t:'Kazınmış tapu defteri',x:'Kâtibin sandığında tapu defteri: sahiplerin isimleri kazınmış, yerine "Ferit" yazılmaya başlanmış.',src:'Kâtiplik',sup:{q1:'katip',q2:'tapu'}},
 taslak:{t:'Kâtibin taslakları',x:'"Kalıplar olmadan kimse yeniden yazamaz. Defter tamam olunca çarşı benim."',src:'Defter',sup:{q1:'katip',q2:'tapu'}},
 para:{t:'Bakır paralar',x:'Kâtipliğin kapısında, kuyudakilerle aynı tuhaf harfli bakır paralar.',src:'Çarşı sokağı (kırmızı cam)',sup:{q1:'katip'}},
 mor:{t:'Mor mürekkep',x:'Silinen yerlerde mor mürekkep izi. Kasabada mor mürekkebi yalnız kâtip kullanır.',src:'Nergis',sup:{q1:'katip'}},
 lanet:{t:'Harf laneti',x:'"Yüz yıl önce de harfler kaybolmuş, sonra kendiliğinden dönmüş."',src:'Nergis',sup:{q2:'lanet'}},
 kalip:{t:'Çalınan kalıplar',x:'Selim: "Yalnız büyük harfler gitti."',src:'Selim'},
 anahtar:{t:'Yedek anahtar',x:"Matbaanın yedek anahtarı kâtip Ferit'in çekmecesinde durur.",src:'Selim',sup:{q1:'katip'}},
 borc:{t:"Selim'in borcu",x:'Selim\'in matbaa için borcu var.',src:'Selim',sup:{q1:'selim'}},
 ucus:{t:'Güvercinin yolu',x:o=>`Ali: "Güvercin hep ${HFLY[o.hide]} uçuyor!"`,src:'Ali',sup:{q3:o=>o.hide}},
 cocuk:{t:'Tebeşir bıyıklar',x:'Çocuklar tabelalara tebeşirle bıyık çizmiş, o kadar.',src:'Ali',sup:{q1:'cocuk'}},
 saka:{t:'"Çocuk şakası"',x:'Kâtip: "Çocuk şakası bunlar, tabelaları yeniden boyarız."',src:'Kâtip Ferit',sup:{q2:'saka'}},
 yalan:{t:'Açık kalan lamba',x:'Kâtip gece uyuduğunu söylüyor; ışık için "açık unutmuşum" diyor.',src:'Kâtip Ferit',sup:{q1:'katip'}}};
const QUESTIONS=[
 {id:'q1',q:'Harfleri kim çalıyor?',need:2,opts:()=>[['katip','Kâtip Ferit'],['selim','Matbaacı Selim'],['nergis','Tabelacı Nergis'],['cocuk','Çarşının çocukları']],answer:()=>'katip',ok:'Kâtip Ferit. Mor mürekkep, gece yanan ışık, yedek anahtar: hepsi ona çıkıyor.',
  wrong:a=>({selim:'Borcu olmak hırsız olmak demek değil. Kalıplar onun kendi kalıpları.',nergis:'Nergis tabelaları boyayan kişi; kendi işini neden bozsun?',cocuk:'Çocuklar tebeşirle bıyık çizer, kalıp çalmaz.'})[a]},
 {id:'q2',q:'Neden çalıyor?',need:2,opts:()=>[['tapu','Tapu defterindeki isimleri değiştirip çarşıya el koymak'],['saka','Bir şaka'],['lanet','Eski harf laneti'],['sat','Kalıpları satıp para kazanmak']],answer:()=>'tapu',ok:'Çarşıyı kendi adına yazmak için isimleri siliyor.',
  wrong:a=>({saka:'Bunu söyleyen kişi kim? Ona güvenebilir misin?',lanet:'Lanet hikâyesi eski; mor mürekkep ise taze.',sat:'Satılmak istense bütün kalıplar giderdi, yalnız isim harfleri değil.'})[a]},
 {id:'q3',q:'Harf kalıpları nerede saklı?',need:2,opts:()=>HIDES.map(k=>[k,HN[k]]),answer:o=>o.hide,ok:'Saklandığı yer belli. Sokaktaki büyük tabela seni oraya götürür.',wrong:()=>'Kanıtların başka bir yeri gösteriyor. Mesaj, gölge ve güvercin ne diyor?'}];
const TP=['Nergis','Selim','Ali','Kâtip Ferit'];
const TALK=[
 [{id:'harf',q:'Hangi harfler siliniyor?',a:'Hep isimler! Dükkân adları değil, altındaki sahiplerin isimleri. Silinen yerlerde mor bir mürekkep izi var; kasabada mor mürekkebi bir tek kâtip kullanır.',card:'mor'},
  {id:'lanet',q:'Bu bir lanet mi?',a:'Yaşlılar "harf laneti" der. Yüz yıl önce de harfler kaybolmuş, sonra kendiliğinden dönmüş.',card:'lanet'}],
 [{id:'kalip',q:'Matbaada ne oldu?',a:'Harf kalıplarım çalındı! Ama yalnızca büyük harfler… isim yazmaya yetecek kadar.',card:'kalip'},
  {id:'borc',q:'Borcun var mı?',a:'Var, saklamam. Ama kendi kalıplarımı satacak kadar düşmedim.',card:'borc'},
  {id:'anahtar',need:'saat',q:'Gece kilidi kim açtı?',a:'Kilit kırılmamış, açılmış. Matbaanın yedek anahtarı belediyede durur: kâtip Ferit\'in çekmecesinde.',card:'anahtar'}],
 [{id:'gece',q:'Gece ne gördün?',a:'Pelerinli biri güvercinliğe çıktı, bir güvercin saldı. Güvercin hep aynı yere uçuyor!',card:'ucus'},
  {id:'saka',q:'Harfleri siz mi çaldınız?',a:'Biz mi? Biz sadece tebeşirle tabelalara bıyık çizdik, o kadar!',card:'cocuk'}],
 [{id:'harf',q:'Harfleri kim çalıyor?',a:'Çocuk şakası bunlar. Tabelaları yeniden boyarız, olur biter. Sen de fazla kurcalama.',card:'saka'},
  {id:'gece',need:'saat',q:'Gece neredeydin?',a:'Uyuyordum! … Işık mı? Lambayı açık unutmuşumdur.',card:'yalan'}]];
let lastSaid=null;
function talk(i){const s=S();const tp=TALK[i].filter(t=>!t.need||s.cards[t.need]);
 E.overlay(`<h2>${TP[i]}</h2>${lastSaid&&lastSaid[0]===i?`<p class="talkq">"${lastSaid[1]}"</p>`:'<p class="muted">Ne sormak istersin?</p>'}
<div class="menu">${tp.map(t=>{const k=i+':'+t.id,done=s.st.asked[k];return `<button class="btn ${done?'':'amb'}" data-k="ask:${k}">${t.q}${done?'<small>Soruldu</small>':t.need?'<small>Yeni: elindeki kanıtla açıldı</small>':''}</button>`}).join('')}</div>
<div class="row" style="margin-top:12px">${TP.map((n,j)=>j===i?'':`<button class="btn" data-k="talk:${j}">${n}</button>`).join('')}<button class="btn pri" data-k="close">Kapat</button></div>`)}
function ask(b){const [i,id]=b.split(':');const t=TALK[+i].find(x=>x.id===id);S().st.asked[b]=1;lastSaid=[+i,t.a];SFX.page();talk(+i);if(t.card)E.card(t.card)}

// ---------- bölüm girişi resimleri ----------
const OP1=`<rect width="300" height="170" fill="#2a1a2a"/><circle cx="150" cy="60" r="70" fill="#ffcf6b" opacity=".18"/><rect x="40" y="110" width="220" height="60" fill="#4a2a20"/>${[[110,112],[150,106],[190,114]].map(([x,y],i)=>`<g transform="translate(${x},${y})"><ellipse rx="22" ry="9" fill="#c97a3a" stroke="#ffd0a0"/><text y="4" text-anchor="middle" font-size="11" fill="#5a2a10" font-family="Georgia">${['ᚠᛉ','ᚱᛟ','ᛞᚨ'][i]}</text></g>`).join('')}<path d="M150 0 V24" stroke="#c9a46a" stroke-width="2"/><rect x="138" y="24" width="24" height="30" rx="3" fill="#ffcf6b"/>`;
const OP2=`<rect width="300" height="170" fill="#c07aa0"/><rect width="300" height="90" fill="#f6c8a0"/><circle cx="150" cy="92" r="30" fill="#ffd890"/><path d="M0 170 V60 L50 50 V170Z M300 170 V60 L250 50 V170Z" fill="${PS}"/><path d="M60 170 L140 96 H160 L240 170Z" fill="#6a4a6a"/>${[[70,70,'FIR_N'],[230,66,'K_SAP'],[150,40,'TER_İ']].map(([x,y,t])=>`<g transform="translate(${x},${y})"><rect x="-36" y="-12" width="72" height="24" rx="4" fill="${WOOD}" stroke="${GOLD}"/><text y="6" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="13" fill="#fff0c8">${t}</text></g>`).join('')}`;

EK.add({
 id:'vaka3',title:'Vaka 3 · Kayıp Harfler',start:'map',scenes,
 thumb:`<rect width="80" height="80" fill="#c07aa0"/><rect width="80" height="44" fill="#f6c8a0"/><circle cx="40" cy="46" r="12" fill="#ffd890"/><path d="M0 80 V30 L14 26 V80Z M80 80 V30 L66 26 V80Z" fill="${PS}"/><path d="M14 34 H40 M26 34 V40 M34 34 V40" stroke="${PS}" stroke-width="2"/><rect x="18" y="40" width="30" height="12" rx="2" fill="${WOOD}" stroke="${GOLD}" stroke-width=".8"/><text x="33" y="49.5" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="8" fill="#fff0c8">A_C</text>`,
 blurb:'Tabelalardan harfler çalınıyor, önce de isimler. Alacakaranlıkta Yazıcılar Çarşısı\'nda harf hırsızının peşine düş.',
 region:'Yazıcılar çarşısı',color:'#f0a0c0',dark:.28,
 badges:[{id:'uyum',n:'Ünlü Uyumu',d:'Matbaada ve defterde hiç yanlış ek basmadan bölümü bitir.',g:'tas',t:s=>!s.st.ekmiss}],
 opening:[{art:OP1,t:'Cemil\'in kuyusundan çıkan bakır paralarda tuhaf harfler vardı. İzleri seni nehrin öbür yakasındaki <b>Yazıcılar Çarşısı</b>\'na götürdü.'},
  {art:OP2,t:'Çarşıya vardığında güneş batıyordu. Bütün tabelalarda harfler eksikti: FIR_N, K_SAP, TER_İ…'},
  {art:`<rect width="300" height="170" fill="#d08aa0"/><rect width="300" height="100" fill="#f8d0a8"/><rect y="130" width="300" height="40" fill="#6a4a6a"/>${person('nergis',150,168,.9,'#ffd890')}<g transform="translate(240,60)"><rect x="-44" y="-16" width="88" height="32" rx="4" fill="${WOOD}" stroke="${GOLD}"/><text y="6" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="13" fill="#fff0c8">N_RG_S</text></g>`,t:'Tabelacı Nergis koşarak geldi: "Her gece birileri harflerimizi çalıyor. Önce isimler gitti… Sen Fenerci\'sin, değil mi? Bize yardım et."'}],
 fragments:['m1','m2','m3','harf','dizgi','saat','mesaj','sifre'],
 PL:LOC,puzzles:['tabela','matbaa','kule','kushane','katip','q1','q2','q3','defter'],
 runes:[],letterFr:['m1','m2','m3'],letterTitle:'Kâtibin taslakları',
 cards:CARDS_,questions:QUESTIONS,
 startLenses:['mavi','kirmizi'],
 onLetter:()=>E.card('taslak'),
 fixState:s=>{s.st.asked=s.st.asked||{}},
 lenses:{mavi:{name:'Mavi cam',desc:'Mavi ışık mürekkebi ve suyu gösterir.'},kirmizi:{name:'Kırmızı cam',desc:'Kırmızı ışık bakırı ve mühür mumunu gösterir.'}},
 inkLens:'mavi',oilRate:.17,oilPanelAt:70,
 soundKey:s=>s.done.defter?'d':'',
 secrets:{kedi:{name:'Tentedeki kedi',msg:'Tentenin üstünde uyuklayan bir kedi.'},leke:{name:'Mürekkep lekesi',msg:'Mavi ışıkta duvarda "F." imzalı bir mürekkep lekesi.'},tuy:{name:'Güvercin tüyü',msg:'Bembeyaz bir güvercin tüyü: +1 ateş böceği.',reward:s=>s.ff+=1},muhur:{name:'Kâtibin mührü',msg:'Kırmızı ışıkta mum mühür: "F".'}},
 ranks:[[1500,'Efsane Fenerci'],[1000,'Usta Fenerci'],[-1e9,'Çırak Fenerci']],
 endText:'Çarşının tabelaları yeniden tamam; her dükkânın altında sahibinin adı yazıyor. Kâtip Ferit kasaba meclisine hesap verecek.',
 teaser:'Kâtibin defterinin son sayfasında bir çizim: perdenin arkasında oynayan gölgeler. "Gölge Tiyatrosu" yakında.',
 next:'Gölge Tiyatrosu',
 intro:`<h2>Kayıp Harfler</h2><p>Yazıcılar Çarşısı'nda her gece tabelalardan harfler çalınıyor.</p>`,
 generate(R,lv='normal'){const o={};o.hide=R.pick(HIDES);o.easy=lv==='kolay'?1:0;o.usta=lv==='usta'?1:0;
  // tabelalar
  let sg;do{sg=R.shuffle(SHOPS).slice(0,4)}while(new Set(sg.map(w=>[...w][0])).size<4);o.signs=sg;
  const nb={kolay:1,normal:2,usta:2}[lv];o.blank=sg.map(w=>{const L=[...w];const pos=R.shuffle(rng(lv==='kolay'?1:0,L.length)).slice(0,nb);return pos.sort((a,b)=>a-b)});
  const need=[];o.blank.forEach((b,si)=>b.forEach(j=>need.push([...sg[si]][j])));
  const dec=[];const nd={kolay:1,normal:3,usta:4}[lv];while(dec.length<nd){const c=AB[R.int(29)];if(!need.includes(c)&&!dec.includes(c))dec.push(c)}
  o.tray=R.shuffle([...need,...dec]);
  // matbaa
  const pick1=R.shuffle(R1),pick2=R.shuffle(R2);
  const rr=lv==='kolay'?[pick1[0],pick1[1]]:lv==='normal'?[pick1[0],pick2[0],pick2[1]]:[...pick2.filter(r=>r[0]!=='göz').slice(0,2),R3[0]];
  const kd={kolay:2,normal:3,usta:5}[lv];
  o.rounds=rr.map(([root,suf,q])=>{const uniq=[...new Set(suf)],pool=[...new Set(uniq.flatMap(fam))].filter(x=>!uniq.includes(x));return{root,suf,q,bank:R.shuffle([...uniq,...R.shuffle(pool).slice(0,kd)])}});
  // saat
  o.t1=60+5*R.int(48);
  if(lv==='kolay'){o.off=0;o.clkTxt='Saatçi: "Kuleyi dün ayarladım, saat doğru."'}
  else if(lv==='normal'){o.off=5*(2+R.int(5));const d=R.int(2)?1:-1;o.off*=d;o.clkTxt=`Saatçi: "Kulenin saati ${Math.abs(o.off)} dakika ${d>0?'ileri':'geri'}."`}
  else{const days=2+R.int(4);o.off=days*5;o.clkTxt=`Saatçi: "Kule her gün 5 dakika ileri gider. En son ${days} gün önce ayarladım."`}
  o.real=(o.t1-o.off+720)%720;
  // güvercin mesajı
  o.msg=`DEFTER BENDE. KALIPLAR ${HU[o.hide]}.`;
  const words=o.msg.split(' ');o.lines=[];let cur='';for(const w of words){if((cur+' '+w).trim().length>13){o.lines.push(cur);cur=w}else cur=(cur+' '+w).trim()}o.lines.push(cur);
  o.lineIdx=[];let p=0;o.lines.forEach(l=>{o.lineIdx.push(p);p+=l.length+1});
  const all=[...o.msg].map((c,i)=>VOW.includes(c)?i:-1).filter(i=>i>=0);
  o.gaps=lv==='kolay'?all.filter((_,k)=>k%2===1):lv==='normal'?all.filter(i=>i>=13):all;
  // kilit
  const firsts=sg.map(w=>[...w][0]);o.code=(lv==='usta'?[...firsts].reverse():firsts).join('');
  const nw={kolay:4,normal:6,usta:8}[lv];o.wheels=[...o.code].map(c=>{const opts=[c];while(opts.length<nw){const x=AB[R.int(29)];if(!opts.includes(x))opts.push(x)}return opts.sort((a,b)=>AB.indexOf(a)-AB.indexOf(b))});
  o.wh0=o.wheels.map((w,i)=>{let k;do k=R.int(w.length);while(w[k]===o.code[i]);return k});
  // defter
  o.nl=lv==='kolay'?2:3;o.lbank=lv==='kolay'?['lı','li','sız']:lv==='normal'?['lı','li','lu','siz']:['lı','li','lu','lü','sız','siz'];
  do{o.ltrOrd=R.shuffle([0,1,2])}while(o.ltrOrd.join()==='0,1,2');do{o.ltrFlip=[0,1,2].map(()=>R.int(2))}while(!o.ltrFlip.some(Boolean));
  return o},
 freshState:o=>({fill:{},sel:null,bad:null,mr:0,mw:[],clk:[12,0],vw:o.gaps.map(()=>''),vbad:null,wh:[...o.wh0],ln:LINES.map(L=>L.f),lsel:null,asked:{},ekmiss:0}),
 letter:()=>['"Çarşının tapusu: bütün isimleri kazımalıyım."','"Kalıplar olmadan kimse yeniden yazamaz."','"Güvercin haber götürsün: defter tamam olunca çarşı benim."'],
 ink:()=>'Mor mürekkebim kurumadan hepsini değiştirmeliyim.',
 evidence:(o,s)=>`<h3>Tabelalar</h3><p>${s.done.tabela?o.signs.join(' · '):'<span class="muted">Henüz tamamlanmadı.</span>'}</p><h3>Güvercin mesajı</h3><p>${s.done.kushane?`<i>${o.msg}</i>`:'<span class="muted">Henüz okunmadı.</span>'}</p>`,
 hints:{tabela:o=>`Her tabela bir dükkân adı. Bir tanesini söyleyeyim: ${o.signs[0]}. Fazla harfler hiçbir tabelaya ait değil.`,
  matbaa:o=>{const R=o.rounds[Math.min(S().st.mr,o.rounds.length-1)];return `Bu bilmecenin kelimesi: ${up(R.root+R.suf.join(''))}. Ekleri sırayla ekle: ${R.suf.map(x=>'-'+x).join(', ')}.`},
  kule:o=>`Kule saati ${fmt(o.t1)} gösteriyordu. ${o.off===0?'Kule doğru gidiyor; bu saati ayarla.':`Kule ${Math.abs(o.off)} dakika ${o.off>0?'ileri':'geri'}: ${o.off>0?'çıkar':'ekle'}.`} Gerçek saat: ${fmt(o.real)}.`,
  kushane:o=>`Mesajın ilk kelimesi: DEFTER. Son kısım bir yer adı: ${HN[o.hide]}.`,
  katip:o=>`Meydandaki tabelalar: ${o.signs.join(', ')}. İlk harfler ${o.usta?'tersten':'sırayla'}: ${o.code}.`,
  pano:'Kim sorusu için mor mürekkep, gölgenin saati, yedek anahtar ya da tapu defteri. Neden sorusu için silinen isimler ve kazınmış defter. Yer sorusu için güvercin mesajı, gölgenin gittiği yön ve Ali\'nin anlattığı. Şaka, lanet ve borç hikâyeleri yanıltmak için var.',
  defter:'Kökteki son ünlü kalın (a, ı, o, u) ise -lı, ince (e, i) ise -li: hak → haklı, sahip → sahipli, değer → değerli. Önce Silgi ile sahte -sız/-siz ekini sil.'},
 actions:{tt:b=>trayTap(+b),tb:blankTap,tclear:()=>{const s=S();s.st.fill={};s.st.sel=null;s.st.bad=null;E.render()},
  mt:mTile,mundo:()=>{S().st.mw.pop();SFX.click();E.renderUI()},mprint:()=>{const b=S().score;mPrint();if(S().score<b)S().st.ekmiss=1},
  ck:clk,cset,vw:vTap,vcheck:vCheck,wh:wheel,lopen,
  lsel,lerase:lErase,lst:b=>{const sc=S().score;lStamp(b);if(S().score<sc)S().st.ekmiss=1},
  hideout:()=>{if(!qsDone())return;E.go('saklama');setTimeout(()=>E.toast(`${HN[P().hide]}… Çuvalların arasında harf kalıpları!`),600)},
  talk:b=>talk(+b),ask}
});
})();
