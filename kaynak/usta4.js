// Usta 4 · Lonca Arşivi, Dosya 4: Haritacının Mirası. Sisli liman kasabası.
// Haritacı Sadri Efendi'nin müze evinden haritanın son parçası çalındı; mirasın yeri o parçada.
// Bulmacalar: sihirli kare, ekli kelime avı, ölçek hesabı, kip ve zaman ekleri; final: fenerle köprü geçişi.
(()=>{
const E=EK,SFX=E.SFX,K=E.kit,rng=K.rng,U=EK.usta;
const S=()=>E.S,P=()=>E.P;
const {INK,PARCH,GOLD,OX,TEAL}=U,SEA='#1c3a4a';
const sky=`<rect width="600" height="800" fill="url(#sky)"/>`,tile=U.tile,back=U.back,bad=U.bad;
const V=['selim','hatice','orhan','zerrin'],VN=['Yeğen Selim','Müze bekçisi Hatice','Kaptan Orhan','Ressam Zerrin'],VS=['Selim','Hatice','Orhan','Zerrin'],VA=["Selim'i","Hatice'yi","Orhan'ı","Zerrin'i"];
const TRACE=['ceketten kopmuş bir düğme','müze anahtarlığının pas lekesi','katran ve deniz tuzu','yağlı boya lekesi'];
const CONF=['Miras bana kalmalıydı; amcam beni haritasına bile yazmadı','Otuz yıl bu müzeye baktım; o hazine benim hakkımdı','Teknem batıyordu; mirası bulup borçlarımı ödeyecektim','Haritanın her çizgisini ezbere bilirim; mirası ben bulacaktım'];
const HIDES=['iskele','mahzen','degirmen','magara'],HN={iskele:'İskele altı',mahzen:'Şarap mahzeni',degirmen:'Yel değirmeni',magara:'Kıyı mağarası'};
const HL={iskele:'iskelenin altında',mahzen:'şarap mahzeninde',degirmen:'yel değirmeninde',magara:'kıyı mağarasında'},HP={iskele:'iskele',mahzen:'şarap mahzeni',degirmen:'yel değirmeni',magara:'kıyı mağarası'};
const head=['<path d="M-16 -110 Q0 -124 16 -110 V-106 H-16Z" fill="#1c2430"/>','<path d="M-16 -104 Q-18 -124 0 -126 Q18 -124 16 -104 L12 -110 Q0 -116 -12 -110Z" fill="#1c2430"/>','<path d="M-20 -110 H20 L14 -122 H-14Z" fill="#1c2430"/><rect x="-6" y="-120" width="12" height="4" fill="#d8a840"/>','<ellipse cx="4" cy="-118" rx="18" ry="5" fill="#1c2430" transform="rotate(-12)"/>'];

// ---------- sihirli kare ----------
const MAG=(()=>{const b=[2,7,6,9,5,1,4,3,8],r=a=>[a[6],a[3],a[0],a[7],a[4],a[1],a[8],a[5],a[2]],f=a=>[a[2],a[1],a[0],a[5],a[4],a[3],a[8],a[7],a[6]];const out=[];let x=b;for(let i=0;i<4;i++){out.push(x,f(x));x=r(x)}return out})();
function kCell(i){const s=S(),st=s.st,o=P().kr[st.kq];if(s.done.kare)return;i=+i;if(o.g.includes(i))return;if(st.kv[i]!=null){st.kv[i]=null;st.ks=i;SFX.click();return E.renderUI()}st.ks=i;SFX.click();E.renderUI()}
function kNum(n){const s=S(),st=s.st,o=P().kr[st.kq];if(s.done.kare||st.ks==null)return;n=+n;const j=st.kv.indexOf(n);if(j>=0&&!o.g.includes(j))st.kv[j]=null;else if(j>=0)return;st.kv[st.ks]=n;SFX.tone(300+n*30,.08,'triangle',.05);
 const nx=rng(0,9).find(i=>st.kv[i]==null);st.ks=nx==null?null:nx;
 if(st.kv.every(x=>x!=null)){if(st.kv.join()!==o.m.join()){bad('Her satır, sütun ve köşegen aynı toplamı vermeli. Ortadaki sayıyı düşün.');rng(0,9).forEach(i=>{if(!o.g.includes(i))st.kv[i]=null});st.ks=rng(0,9).find(i=>st.kv[i]==null);return E.renderUI()}
  SFX.good();st.kq++;if(st.kq>=P().kr.length){s.done.kare=1;E.pts(100,300,300);E.gain(['p1'],'Kare tamam. Kasanın kilidi açıldı: içinde müzenin ziyaretçi defteri var.');E.card('kare',1);return E.render()}
  const n2=P().kr[st.kq];st.kv=rng(0,9).map(i=>n2.g.includes(i)?n2.m[i]:null);st.ks=rng(0,9).find(i=>st.kv[i]==null);E.toast('Doğru! İkinci kare daha az ipucu veriyor.')}
 E.renderUI()}

// ---------- kelime avı ----------
const WD=[['harita','haritacı','haritayı çizen kişi'],['deniz','denizci','denizde çalışan kişi'],['göz','gözlük','göze takılan araç'],['tuz','tuzluk','tuzun konduğu kap'],['kitap','kitaplık','kitapların dizildiği yer'],
 ['yol','yolcu','yola çıkan kişi'],['balık','balıkçı','balık tutan kişi'],['ses','sessiz','sesi olmayan'],['renk','renkli','rengi olan'],['çiçek','çiçekçi','çiçek satan kişi'],['kalem','kalemlik','kalemlerin konduğu yer'],
 ['kum','kumsal','kumla kaplı kıyı'],['ada','adalı','adada yaşayan kişi'],['su','susuz','suyu olmayan'],['kapı','kapıcı','kapıya bakan kişi'],['dağ','dağlı','dağda yaşayan kişi'],['yaz','yazlık','yazın oturulan ev']];
const AB='ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ',N=8,UP=w=>w.toLocaleUpperCase('tr');
function aTap(i){const s=S(),st=s.st,o=P().av;if(s.done.avi)return;i=+i;if(st.as==null){st.as=i;SFX.click();return E.renderUI()}
 const a=st.as;st.as=null;if(a===i)return E.renderUI();const r0=Math.floor(a/N),c0=a%N,r1=Math.floor(i/N),c1=i%N,dr=Math.sign(r1-r0),dc=Math.sign(c1-c0),len=Math.max(Math.abs(r1-r0),Math.abs(c1-c0))+1;
 if(!(r0===r1||c0===c1||Math.abs(r1-r0)===Math.abs(c1-c0)))return bad('Kelimeler düz bir çizgide durur: yatay, dikey ya da çapraz.'),E.renderUI();
 const cells=rng(0,len).map(k=>(r0+dr*k)*N+c0+dc*k),str=cells.map(x=>o.g[x]).join(''),rev=[...str].reverse().join('');
 const w=o.w.findIndex((x,j)=>!st.af.includes(j)&&(UP(WD[x][1])===str||UP(WD[x][1])===rev));
 if(w<0)return bad('Bu harfler aranan kelimelerden birini vermiyor. Kökün sonuna gelen eki düşün: ses uyumu, yumuşama.'),E.renderUI();
 st.af.push(w);st.ac.push(...cells);SFX.tone(400+st.af.length*60,.15,'triangle',.06);if(st.af.length===o.w.length){s.done.avi=1;E.pts(100,300,300);E.gain(['p2'],'Bütün kelimeler bulundu. Kalan harflerin arasında haritacının notu belirdi.');E.card('avi',1);return E.render()}E.renderUI()}

// ---------- ölçek ----------
function olTap(i){const s=S(),o=P().ol,st=s.st;if(s.done.olcek)return;const Q=o[st.lq];if(+i!==Q.a)return bad('1 km = 100.000 cm. Ölçek 1:50.000 ise haritadaki 1 cm gerçekte 50.000 cm, yani yarım km.'),E.renderUI();
 SFX.good();st.lq++;if(st.lq>=o.length){s.done.olcek=1;E.pts(100,300,300);E.card('olcek');SFX.good();return E.render()}E.renderUI()}

// ---------- kip ve zaman ----------
const KIP=[['gorulen','Görülen geçmiş (-di)'],['ogrenilen','Öğrenilen geçmiş (-miş)'],['simdiki','Şimdiki zaman (-yor)'],['gelecek','Gelecek zaman (-ecek)'],['genis','Geniş zaman (-r)'],['gereklilik','Gereklilik (-meli)'],['istek','İstek (-e)'],['sart','Dilek-şart (-se)']];
const FIIL=[['git',['gittim','gitmişim','gidiyorum','gideceğim','giderim','gitmeliyim','gideyim','gitsem']],['bak',['baktım','bakmışım','bakıyorum','bakacağım','bakarım','bakmalıyım','bakayım','baksam']],
 ['yaz',['yazdım','yazmışım','yazıyorum','yazacağım','yazarım','yazmalıyım','yazayım','yazsam']],['çiz',['çizdim','çizmişim','çiziyorum','çizeceğim','çizerim','çizmeliyim','çizeyim','çizsem']],
 ['bul',['buldum','bulmuşum','buluyorum','bulacağım','bulurum','bulmalıyım','bulayım','bulsam']],['gör',['gördüm','görmüşüm','görüyorum','göreceğim','görürüm','görmeliyim','göreyim','görsem']],
 ['oku',['okudum','okumuşum','okuyorum','okuyacağım','okurum','okumalıyım','okuyayım','okusam']],['sakla',['sakladım','saklamışım','saklıyorum','saklayacağım','saklarım','saklamalıyım','saklayayım','saklasam']]];
function kpTap(k){const s=S(),o=P().kp,st=s.st;if(s.done.kip)return;const Q=o[st.pq];if(k!==KIP[Q.k][0])return bad(`"${Q.w}": fiil kökünden sonra gelen eke bak; kişi eki (-m, -ım) en sonda.`),E.renderUI();
 SFX.good();st.pq++;if(st.pq>=o.length){s.done.kip=1;E.pts(100,300,300);E.gain(['p3'],'Seyir defterinin son sayfası okundu.');E.card('kip',1);return E.render()}E.renderUI()}

// ---------- final: fenerle köprü ----------
const KN=['Sen','Balıkçı','Çırak','Nine','Karabaş'];
const kpSolve=(T,st0)=>{const n=T.length,full=(1<<n)-1,key=(m,l)=>m*2+l,dist=new Map([[key(st0.m,st0.l),0]]),prev=new Map(),Q=[[0,st0.m,st0.l]];
 while(Q.length){Q.sort((a,b)=>a[0]-b[0]);const [d,m,l]=Q.shift();if(d>dist.get(key(m,l)))continue;if(m===full)return {d,m,l};
  const side=rng(0,n).filter(i=>((m>>i)&1)===l);for(let a=0;a<side.length;a++)for(let b=a;b<side.length;b++){const x=side[a],y=side[b],mv=(1<<x)|(1<<y),nm=m^mv,nl=1-l,nd=d+Math.max(T[x],T[y]),kk=key(nm,nl);
   if(!dist.has(kk)||nd<dist.get(kk)){dist.set(kk,nd);prev.set(kk,[key(m,l),x===y?[x]:[x,y]]);Q.push([nd,nm,nl])}}}
 return null};
const kpPath=(T,st0)=>{const r=kpSolve(T,st0);if(!r)return null;const key=(m,l)=>m*2+l;const path=[];let z=key(r.m,r.l);const s0=key(st0.m,st0.l);
 const prev=(()=>{const n=T.length,full=(1<<n)-1,dist=new Map([[s0,0]]),pv=new Map(),Q=[[0,st0.m,st0.l]];while(Q.length){Q.sort((a,b)=>a[0]-b[0]);const [d,m,l]=Q.shift();if(d>dist.get(key(m,l)))continue;if(m===full)break;const side=rng(0,n).filter(i=>((m>>i)&1)===l);
  for(let a=0;a<side.length;a++)for(let b=a;b<side.length;b++){const x=side[a],y=side[b],nm=m^((1<<x)|(1<<y)),nl=1-l,nd=d+Math.max(T[x],T[y]),kk=key(nm,nl);if(!dist.has(kk)||nd<dist.get(kk)){dist.set(kk,nd);pv.set(kk,[key(m,l),x===y?[x]:[x,y]]);Q.push([nd,nm,nl])}}}return pv})();
 while(z!==s0){const [pk,mv]=prev.get(z);path.unshift(mv);z=pk}return {d:r.d,path}};
function kbSel(i){const s=S(),st=s.st;if(s.done.final)return;i=+i;if(((st.km>>i)&1)!==st.kl)return;const j=st.kx.indexOf(i);if(j>=0)st.kx.splice(j,1);else{if(st.kx.length>=2)st.kx.shift();st.kx.push(i)}SFX.click();E.renderUI()}
function kbGo(){const s=S(),st=s.st,o=P().kb;if(s.done.final)return;if(!st.kx.length){E.toast('Önce köprüden geçecek bir ya da iki kişi seç.');return}
 const t=Math.max(...st.kx.map(i=>o.t[i]));st.kx.forEach(i=>st.km^=(1<<i));st.kl=1-st.kl;st.ke+=t;st.kmv.push([...st.kx]);st.kx=[];SFX.tone(260+t*10,.2,'triangle',.05);
 if(st.ke>o.lim){bad(`Fener söndü: ${o.lim} dakikayı geçtin. Herkes baştan.`);st.km=0;st.kl=0;st.ke=0;st.kmv=[];st.krs++;E.renderUI();return E.panel()}
 if(st.km===(1<<o.t.length)-1){s.done.final=1;E.pts(100,300,400);SFX.good();E.render();setTimeout(()=>E.go('son'),1600);return}E.renderUI();E.panel()}
function kbReset(){const s=S(),st=s.st;if(s.done.final)return;st.km=0;st.kl=0;st.ke=0;st.kmv=[];st.kx=[];SFX.click();E.renderUI();E.panel()}

const PL=[['kare','Haritacının kasası',150,300],['avi','Kelime levhası',450,300],['olcek','Çizim masası',150,520],['kip','Seyir defteri',450,520]];
const T=U.talk(VS,VN,VA,['Amcamın evinde değildim; handa kalıyordum.','Müzeyi kilitledim, anahtar boynumdaydı.','Teknemdeydim, sis yüzünden çıkamadık.','Kıyıda sis resmi yapıyordum, sabaha kadar.'],
 [{id:'miras',q:'Haritacı mirasını kime bıraktı?',a:'Vasiyete göre mirası haritayı tamamlayan bulacakmış. Bana kalsa çoktan satardım o haritayı.',card:'sat'},{id:'muze',q:'Müzeye o gece kim girebilirdi?',a:'Anahtar bende. Ama arka pencerenin mandalı yıllardır bozuk, herkes bilir.'},
  {id:'sis',q:'Sis ne zaman çöktü?',a:'Gece yarısından hemen önce. Sisli gecede limandan kimse çıkmaz.'},{id:'kopya',q:'Haritayı hiç kopyaladın mı?',a:'Bir kere, gençken. Haritacı izin vermişti. Kopyam evimde, isteyen bakabilir.',card:'kopya'}],k=>HP[k],'iskele başında bir haritanın üstüne eğilmişti');

const ZONES=[
 {t:'Müze evi ve tepe',art:()=>`<path d="M0 520 Q200 380 380 440 T600 420 V800 H0Z" fill="#1a2228"/><g transform="translate(400,430)"><rect x="-70" y="-50" width="140" height="80" fill="#2a2a30"/><path d="M-82 -50 L0 -100 L82 -50Z" fill="#14181c"/><rect x="-46" y="-30" width="22" height="26" fill="#ffd27a" opacity=".55"/><rect x="24" y="-30" width="22" height="26" fill="#ffd27a" opacity=".25"/></g>${rng(0,5).map(i=>`<path d="M${40+i*60} 560 l20 -70 l20 70Z" fill="#0e1418"/>`).join('')}<rect x="0" y="560" width="600" height="240" fill="#141c20"/>`},
 {t:'Liman',art:()=>`<rect x="0" y="480" width="600" height="320" fill="${SEA}"/>${rng(0,8).map(i=>`<path d="M${i*80} ${520+i%3*40} q20 -8 40 0" stroke="#4a6a7a" stroke-width="2" fill="none"/>`).join('')}<path d="M0 640 H330 V660 H0Z" fill="#2a2018"/>${rng(0,7).map(i=>`<path d="M${20+i*46} 660 V720" stroke="#2a2018" stroke-width="7"/>`).join('')}${[[420,560],[520,600]].map(([x,y])=>`<path d="M${x-50} ${y} Q${x} ${y+30} ${x+50} ${y}Z" fill="#141010"/><path d="M${x} ${y} V${y-90}" stroke="#141010" stroke-width="4"/><path d="M${x+2} ${y-86} L${x+40} ${y-12} H${x+2}Z" fill="#d8d0c0" opacity=".7"/>`).join('')}<g transform="translate(90,470)"><path d="M-16 0 L-10 -110 H10 L16 0Z" fill="#2a2a30"/><rect x="-14" y="-128" width="28" height="18" fill="#ffe08a" opacity=".7"/></g>`},
 {t:'Sisli kıyı',art:()=>`<rect x="0" y="420" width="600" height="380" fill="${SEA}"/>${rng(0,6).map(i=>`<path d="M${i*110-30} 800 Q${i*110+20} ${560+(i%3)*40} ${i*110+70} 800Z" fill="#0e1418"/>`).join('')}${rng(0,8).map(i=>`<rect x="-20" y="${300+i*58}" width="640" height="30" rx="15" fill="#c8d8d8" opacity="${.14+.04*(i%3)}"/>`).join('')}`}];
const scenes={
 map:{dark:.34,sky:['#1c3038','#34505a','#5a7678'],
  sound:()=>({drone:[87.3,130.8],ev:[['crow',6,12],['creak',5,9],['bell',15,25]]}),
  hid:()=>[U.iz(),{id:'marti',x:520,y:140,kind:'secret',art:`<g transform="translate(520,140)"><path d="M-18 0 Q-9 -10 0 0 Q9 -10 18 0" stroke="#eef" stroke-width="3" fill="none"/></g>`},{id:'yagu7',x:60,y:770,kind:'oil',art:K.oil(60,770)}],
  art:()=>sky+`<rect x="0" y="560" width="600" height="240" fill="${SEA}"/>${rng(0,6).map(i=>`<path d="M${i*110} ${600+i%2*30} q20 -8 40 0" stroke="#4a6a7a" stroke-width="2" fill="none"/>`).join('')}<path d="M0 560 L80 520 L160 540 L240 500 L330 530 L420 490 L520 520 L600 500 V560Z" fill="#1a2228"/><g transform="translate(300,150)"><rect x="-60" y="-36" width="120" height="60" fill="#2a2a30"/><path d="M-72 -36 L0 -80 L72 -36Z" fill="#1a1a20"/><rect x="-10" y="-6" width="20" height="30" fill="#ffd27a" opacity=".6"/></g>`,
  ui:U.mapUI(PL,HN),
  panel:U.mapPanel('Liman kasabası',PL,T,'Vasiyetin dediği harita, haritacı <b>Sadri Efendi</b>\'nin müze evinde. Dün gece sis çökünce biri içeri girmiş ve haritanın <b>son parçasını</b> kesip almış. Mirasın yeri o parçada.',HL)},
 kare:{dark:.12,sky:['#38362e','#4e4a3e','#666052'],sound:()=>({ev:[['tick',1,1]]}),
  hid:()=>[{id:'pergel',x:540,y:200,kind:'secret',lens:'mavi',art:`<g transform="translate(540,200)"><path d="M0 -20 L-10 16 M0 -20 L10 16" stroke="#7ab0ff" stroke-width="3"/><circle cy="-20" r="4" fill="#fff"/></g>`}],
  art:()=>sky+`<rect x="110" y="236" width="380" height="380" rx="12" fill="#3a3028" stroke="#6a5a44" stroke-width="5"/>`,
  ui:()=>{const s=S(),st=s.st,done=s.done.kare,o=P().kr[Math.min(st.kq,P().kr.length-1)],v=done?o.m:st.kv;let u='';
   rng(0,9).forEach(i=>{const x=135+(i%3)*112,y=256+Math.floor(i/3)*112,g=o.g.includes(i),sel=!done&&st.ks===i;u+=`<g ${done||g?'':`data-k="kc:${i}" style="cursor:pointer"`}><rect x="${x}" y="${y}" width="104" height="104" rx="8" fill="${g?'#e8d8a8':PARCH}" stroke="${sel?GOLD:'#8a6a4a'}" stroke-width="${sel?5:2}"/>${v[i]!=null?`<text x="${x+52}" y="${y+70}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="48" fill="${g?INK:TEAL}">${v[i]}</text>`:''}</g>`});
   if(done)return u+`<text x="300" y="660" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="22" fill="${PARCH}">Her yön 15 · kasa açık</text>`;
   rng(1,10).forEach((n,j)=>{const used=st.kv.includes(n);u+=tile(30+j*61,640,55,64,String(n),{k:used&&o.g.includes(st.kv.indexOf(n))?'':'kn:'+n,fs:26,ff:'Georgia',op:used?.35:1})});
   return u+`<text x="300" y="736" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${PARCH}">Kare ${st.kq+1}/${P().kr.length} · kutuya, sonra sayıya dokun</text>`},
  panel:()=>S().done.kare?`<h2>Haritacının kasası</h2><p>Kasa açıldı. İçinde müzenin ziyaretçi defteri: haritayı dün en son kimin incelediği yazıyor.</p><div class="row">${back}</div>`:
   `<h2>Haritacının kasası</h2><p>Kasanın kilidi bir <b>sihirli kare</b>. 1'den 9'a kadar her sayı bir kez kullanılır; her satır, her sütun ve iki köşegen aynı toplamı verir. Boş kutuya, sonra sayıya dokun. Dolu kutuya dokunursan silinir.</p><div class="row">${E.hintBtn('kare')}${back}</div>`},
 avi:{dark:.12,sky:['#30383a','#444e50','#5c6668'],sound:()=>({ev:[['tick',3,6]]}),
  hid:()=>[{id:'sise',x:560,y:760,kind:'secret',art:`<g transform="translate(560,760)"><rect x="-7" y="-20" width="14" height="28" rx="5" fill="#6ac0a0" opacity=".8"/><rect x="-4" y="-28" width="8" height="8" fill="#8a6a4a"/></g>`}],
  art:()=>sky+`<rect x="40" y="222" width="520" height="466" rx="10" fill="${PARCH}" stroke="#8a6a4a" stroke-width="3"/>`,
  ui:()=>{const s=S(),st=s.st,o=P().av,done=s.done.avi;let u='';const C=62,X0=52,Y0=228;
   o.g.forEach((ch,i)=>{const x=X0+(i%N)*C,y=Y0+Math.floor(i/N)*56,f=done||st.ac.includes(i),sel=st.as===i;u+=`<g ${done?'':`data-k="av:${i}" style="cursor:pointer"`}><rect x="${x+2}" y="${y+2}" width="${C-4}" height="52" rx="8" fill="${sel?'#ffe8a0':f?'#bfe0c8':'transparent'}" stroke="${sel?GOLD:'none'}" stroke-width="3"/><text x="${x+C/2}" y="${y+38}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="28" fill="${INK}">${ch}</text></g>`});
   o.w.forEach((x,j)=>{const f=done||st.af.includes(j),cx=j<3?60:330,cy=716+(j%3)*30;u+=`<text x="${cx}" y="${cy}" font-family="Inter" font-weight="700" font-size="16" fill="${f?'#8ac09a':PARCH}">${f?'✓ '+UP(WD[x][1]):`${WD[x][0]} + ek: ${WD[x][2]}`}</text>`});return u},
  panel:()=>S().done.avi?`<h2>Kelime levhası</h2><p>Kalan harflerin arasında haritacının notu: <i>"Mirasım, haritanın son parçasının gösterdiği yerdedir. Onu bulan, bana hak kazanır."</i></p><div class="row">${back}</div>`:
   `<h2>Kelime levhası</h2><p>Haritacı torunlarına bir kelime levhası bırakmış. Aşağıdaki köklere ek gelince oluşan kelimeleri bul: kelimenin <b>ilk harfine, sonra son harfine</b> dokun. Yatay, dikey ya da çapraz olabilir.</p><div class="row">${E.hintBtn('avi')}${back}</div>`},
 olcek:{dark:.12,sky:['#38362e','#4e4a3e','#666052'],sound:()=>({ev:[['tick',2,3]]}),
  hid:()=>[{id:'yagu8',x:540,y:770,kind:'oil',art:K.oil(540,770)}],
  art:()=>sky+`<rect x="40" y="190" width="520" height="250" rx="8" fill="#e8dcc0" stroke="#8a6a4a" stroke-width="3"/><path d="M80 400 H520" stroke="${INK}" stroke-width="2"/>${rng(0,11).map(i=>`<path d="M${80+i*44} 392 V408" stroke="${INK}" stroke-width="2"/>`).join('')}`,
  ui:()=>{const s=S(),o=P().ol,st=s.st;if(s.done.olcek)return `<foreignObject x="70" y="220" width="460" height="160"><div xmlns="http://www.w3.org/1999/xhtml" style="font:600 19px/1.4 Inter,sans-serif;color:${INK};text-align:center">Pergelin altında ziyaretçi defteri açık: dün haritayı en son <b>${VN[P().c]}</b> incelemiş.</div></foreignObject>`;
   const Q=o[st.lq];let u=`<foreignObject x="70" y="214" width="460" height="170"><div xmlns="http://www.w3.org/1999/xhtml" style="font:600 20px/1.4 Inter,sans-serif;color:${INK};text-align:center">${Q.txt}</div></foreignObject><text x="300" y="430" text-anchor="middle" font-family="Inter" font-weight="700" font-size="14" fill="${INK}">${st.lq+1}/${o.length}</text>`;
   Q.opt.forEach((t,i)=>u+=tile(40+(i%2)*270,480+Math.floor(i/2)*84,250,68,t,{k:'ol:'+i,fs:21,ff:'Inter'}));return u},
  panel:()=>S().done.olcek?`<h2>Çizim masası</h2><p>Ölçekler doğru. Pergelin altındaki ziyaretçi defterine göre haritayı dün en son <b>${VN[P().c]}</b> incelemiş.</p><div class="row">${back}</div>`:
   `<h2>Çizim masası</h2><p>Haritacının çizim masasında ölçek cetvelleri. Haritadaki uzaklıkla gerçek uzaklığı hesapla. Unutma: <b>1 km = 100.000 cm</b>.</p><div class="row">${E.hintBtn('olcek')}${back}</div>`},
 kip:{dark:.15,sky:['#24363e','#344a54','#486068'],sound:()=>({drone:[98,146.8],ev:[['creak',3,6]]}),
  hid:()=>[{id:'yildiz',x:70,y:760,kind:'secret',art:`<g transform="translate(70,760)"><path d="M0 -16 L4 -5 L16 -5 L6 2 L10 14 L0 6 L-10 14 L-6 2 L-16 -5 L-4 -5Z" fill="#e08a5a"/></g>`}],
  art:()=>sky+`<rect x="60" y="190" width="480" height="190" rx="8" fill="${PARCH}" stroke="#8a6a4a" stroke-width="3"/>`,
  ui:()=>{const s=S(),o=P().kp,st=s.st;if(s.done.kip)return `<foreignObject x="80" y="210" width="440" height="160"><div xmlns="http://www.w3.org/1999/xhtml" style="font:italic 20px/1.4 Georgia,serif;color:${INK};text-align:center">Son sayfa: <b>"Parçayı ${HL[P().hide]} sakladım. Sis kalkınca gidip mirası bulacağım."</b></div></foreignObject>`;
   const Q=o[st.pq];let u=`<text x="300" y="270" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="44" fill="${OX}">${Q.w}</text><text x="300" y="320" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="20" fill="${TEAL}">kök: ${Q.r}-</text><text x="300" y="362" text-anchor="middle" font-family="Inter" font-weight="700" font-size="14" fill="${INK}">${st.pq+1}/${o.length} · Hangi kip?</text>`;
   KIP.forEach(([k,n],i)=>u+=tile(40+(i%2)*270,410+Math.floor(i/2)*72,250,60,n,{k:'kp:'+k,fs:17,ff:'Inter'}));return u},
  panel:()=>S().done.kip?`<h2>Seyir defteri</h2><p>Teknede bulunan seyir defterinin son sayfası: <i>"Parçayı ${HL[P().hide]} sakladım."</i></p><div class="row">${back}</div>`:
   `<h2>Seyir defteri</h2><p>Teknede bırakılmış bir seyir defteri; her satır tek bir fiille yazılmış. Fiilin hangi <b>kip ya da zamanda</b> çekimlendiğini seç.</p><div class="row">${E.hintBtn('kip')}${back}</div>`},
 raf:{dark:.3,sky:['#101820','#1a2830','#2a3a44'],sound:()=>({drone:[82.4,110],ev:[['creak',2,4],['drip',3,6]]}),
  art:()=>sky+`<rect x="0" y="180" width="600" height="220" fill="#2a2a24"/><rect x="0" y="400" width="600" height="180" fill="${SEA}"/><rect x="0" y="580" width="600" height="220" fill="#2a2a24"/><g stroke="#8a6a4a" stroke-width="5">${rng(0,11).map(i=>`<path d="M90 ${404+i*17} H170"/>`).join('')}</g><path d="M90 400 V580 M170 400 V580" stroke="#5a4a3a" stroke-width="4"/>`,
  ui:()=>{const s=S(),st=s.st,o=P().kb;let u='';const side=i=>(st.km>>i)&1;
   o.t.forEach((t,i)=>{const sd=side(i),x=250+i*68,y=sd?392:770,sel=st.kx.includes(i),can=!s.done.final&&sd===st.kl;u+=`<g ${can?`data-k="kb:${i}" style="cursor:pointer"`:''}>${sel?`<ellipse cx="${x}" cy="${y-4}" rx="30" ry="8" fill="${GOLD}" opacity=".8"/>`:''}${i===4?`<path d="M${x-22} ${y} Q${x-24} ${y-30} ${x} ${y-36} Q${x+24} ${y-40} ${x+24} ${y-56} L${x+30} ${y-44} Q${x+26} ${y-20} ${x+18} ${y}Z" fill="${INK}" stroke="${sel?GOLD:'#e8dcc0'}"/>`:U.person(x,y,.62,sel?GOLD:'#e8dcc0')}<rect x="${x-26}" y="${y-110}" width="52" height="24" rx="12" fill="${PARCH}" stroke="${INK}"/><text x="${x}" y="${y-92}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="15" fill="${INK}">${t} dk</text><text x="${x}" y="${y+2-(sd?0:0)}" dy="${sd?-122:-122}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="13" fill="${PARCH}">${KN[i]}</text></g>`});
   const ly=st.kl?380:730;u+=`<g transform="translate(130,${ly})"><rect x="-10" y="-26" width="20" height="30" rx="4" fill="#ffd27a" stroke="${INK}" stroke-width="2"/><path d="M-6 -26 Q0 -36 6 -26" stroke="${INK}" fill="none" stroke-width="2"/></g>`;
   if(!s.done.final){u+=`<text x="380" y="446" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="24" fill="${st.ke>o.lim*.8?'#ff9a7a':PARCH}">Fener: ${st.ke} / ${o.lim} dk</text>`;
    u+=tile(250,462,260,56,st.kl?'Geri getir ↓':'Karşıya geç ↑',{k:'kbgo',fs:20,ff:'Inter'})+tile(320,526,120,40,'Baştan',{k:'kbr',fs:16,ff:'Inter'})}
   return u},
  panel:()=>{const s=S(),o=P().kb;return `<h2>${HN[P().hide]}</h2><p>Parça karşı kıyıda; aradaki çürük köprüden aynı anda <b>en fazla iki kişi</b> geçebilir ve sisin içinde <b>fener</b> olmadan yürünmez. İki kişi birlikte yavaş olanın hızında yürür. Fenerin yağı <b>${o.lim} dakika</b> yeter. Geçeceklere dokun, sonra düğmeye bas.</p><p class="muted">Hamle: ${s.st.kmv.length} · Fener söndü: ${s.st.krs}</p><div class="row">${E.hintBtn('final')}</div>`}},
 son:{noDark:1,sky:['#2a3a44','#7a8a8a','#e0c898'],sound:()=>({drone:[130.8,164.8,196],ev:[['crow',3,6]]}),
  art:()=>sky+`<rect x="0" y="520" width="600" height="280" fill="${SEA}"/><path d="M0 560 L600 560 V800 H0Z" fill="#2a2a24"/>`+U.person(140,800,.95,OX,head[P().c])+rng(0,4).filter(i=>i!==P().c).map((i,j)=>U.person(300+j*90,800,.8,'#8a7a6a',head[i])).join(''),ui:()=>'',
  panel:()=>{const o=P();return `<h2>Haritanın son parçası</h2><p>Parça haritaya oturunca çizgiler birleşiyor. <b>${VN[o.c]}</b> sisin içinden çıkıyor: "${CONF[o.c]}."</p><p>Haritanın gösterdiği yerde hazine yok; yalnız bir taş işaret ve altında bir yazı: <i>"Mirasım loncanındır. İlk fenerin yandığı yeri bulan, loncanın sırrını da bulur."</i></p><div class="row"><button class="btn pri" data-k="end">Dosyayı kapat</button></div>`}}
};

const CARDS_={...U.cards(V,VS,VA,k=>HP[k],'iskele başında bir haritanın üstüne eğilmişti'),
 iz:{t:'Penceredeki iz',x:o=>`Müzenin arka penceresinde, kırmızı ışıkta: ${TRACE[o.c]}.`,src:'Harita (kırmızı cam)',sup:{q1:o=>V[o.c]}},
 kare:{t:'Ziyaretçi defteri',x:'Haritacının kasasından çıkan müze defteri: haritayı inceleyenlerin listesi.',src:'Haritacının kasası'},
 olcek:{t:'Son inceleyen',x:o=>`Ziyaretçi defterine göre haritayı dün en son ${VN[o.c]} incelemiş.`,src:'Çizim masası',sup:{q1:o=>V[o.c]}},
 avi:{t:'Haritacının notu',x:'"Mirasım, haritanın son parçasının gösterdiği yerdedir. Onu bulan, bana hak kazanır."',src:'Kelime levhası',sup:{q2:'miras'}},
 mektup:{t:'Kesik not',x:'"Miras haritanın son parçasında. Onu ben bulacağım, kimse bilmeyecek."',src:'Defter',sup:{q2:'miras'}},
 kip:{t:'Seyir defteri',x:o=>`"Parçayı ${HL[o.hide]} sakladım. Sis kalkınca gidip mirası bulacağım."`,src:'Seyir defteri',sup:{q3:o=>o.hide}},
 murekkep:{t:'Görünmez satır',x:o=>`Notun altında mavi ışıkta: "${HN[o.hide]}."`,src:'Defter (mavi cam)',sup:{q3:o=>o.hide}},
 sat:{t:'"Çoktan satardım"',x:'Selim: "Bana kalsa çoktan satardım o haritayı."',src:'Yeğen Selim',sup:{q2:'para'}},
 kopya:{t:'Eski kopya',x:'Zerrin: "Haritayı bir kere kopyaladım; kopyam evimde."',src:'Ressam Zerrin',sup:{q2:'kopya'}}};
const QUESTIONS=[
 {id:'q1',q:'Haritanın son parçasını kim aldı?',need:3,opts:()=>V.map((k,i)=>[k,VN[i]]),answer:o=>V[o.c],ok:'Doğru. Üç kanıt aynı kişiyi gösteriyor.',wrong:()=>'Pencerede kimin izi var, haritayı en son kim inceledi, tanık kimi gördü?'},
 {id:'q2',q:'Neden?',need:2,opts:()=>[['miras','Mirası kendisi bulmak'],['para','Haritayı koleksiyoncuya satmak'],['kopya','Haritayı kopyalamak'],['intikam','Haritacıdan intikam almak']],answer:()=>'miras',ok:'Doğru. Parçayı alan, mirası tek başına bulmak istiyordu.',
  wrong:a=>({para:'"Satardım" demek, satmak değildir.',kopya:'Kopya zaten var; parçayı neden kesip alsın?',intikam:'Haritacı yıllar önce öldü; intikamı destekleyen kanıt yok.'})[a]},
 {id:'q3',q:'Parça nerede?',need:2,opts:()=>HIDES.map(k=>[k,HN[k]]),answer:o=>o.hide,ok:'Yer belli. Atlasın son sayfasındaki kapıya dokun.',wrong:()=>'Gece görülen ışık mı, seyir defteri ve görünmez satır mı?'}];
const fmtN=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const fmtK=x=>(Number.isInteger(x)?String(x):String(x).replace('.',','));

EK.add(U.make({ground:'#0e181c',...U.base,PL,HN,zones:ZONES,gate:'duello',mark:'pusula',crea:'sis',
 id:'usta4',title:'Usta 4 · Haritacının Mirası',scenes,requires:'usta3',
 thumb:`<rect width="80" height="80" fill="#2c4650"/><rect x="12" y="16" width="56" height="44" fill="#e8dcc0" stroke="#1c2430"/><path d="M18 46 Q30 26 42 40 T64 28" stroke="${OX}" stroke-width="2" fill="none" stroke-dasharray="4 3"/><path d="M58 48 l6 6 m0 -6 l-6 6" stroke="${OX}" stroke-width="2.5"/><rect x="0" y="62" width="80" height="18" fill="${SEA}"/>`,
 blurb:'Lonca Arşivi, dördüncü dosya. Vasiyetin gösterdiği haritanın son parçası, sisli bir gecede haritacının müze evinden kesilip alındı.',
 region:'Liman kasabası, sisli akşam',color:'#4a7a8a',dark:.34,
 badges:[{id:'koprucu',n:'Köprücü',d:'Haritacının Mirası\'nda fener hiç sönmeden karşıya geç.',g:'check',t:s=>!s.st.krs}],
 opening:[{art:`<rect width="300" height="170" fill="#20323c"/><rect x="70" y="40" width="160" height="96" fill="#e8dcc0" stroke="#000"/><path d="M84 110 Q120 60 160 96 T216 70" stroke="${OX}" stroke-width="2" fill="none" stroke-dasharray="5 4"/><path d="M196 40 L230 40 L230 136 L210 136 Z" fill="#20323c"/>`,t:'Açılmamış mektuptaki vasiyet haritacı <b>Sadri Efendi</b>\'nin haritasını gösteriyordu. Harita, liman kasabasındaki müze evinde duruyor.'},
  {art:`<rect width="300" height="170" fill="#34484e"/><rect x="0" y="0" width="300" height="170" fill="#fff" opacity=".25"/><path d="M0 120 H300" stroke="#20323c" stroke-width="40" opacity=".5"/>`,t:'Dün gece kasabaya yoğun bir <b>sis</b> çöktü. Sabah haritanın köşesi kesilmiş bulundu: mirasın yerini gösteren <b>son parça</b> yok.'},
  {art:`<rect width="300" height="170" fill="#20323c"/>${rng(0,4).map(i=>U.person(60+i*60,168,.55,'#e8dcc0',head[i])).join('')}`,t:'Mirastan haberi olan dört kişi var. Sis kalkmadan parçayı bulmalısın.'}],
 puzzles:['kare','avi','olcek','kip','q1','q2','q3','final'],letterTitle:'Kesik not',
 cards:CARDS_,questions:QUESTIONS,
 secrets:{marti:{name:'Sisli martı',msg:'Müzenin çatısında tek başına bir martı.'},pergel:{name:'Gümüş pergel',msg:'Mavi ışıkta kasanın üstünde haritacının pergeli.'},sise:{name:'Şişedeki mektup',msg:'Kıyıya vurmuş bir şişe: +1 ateş böceği.',reward:s=>s.ff+=1},yildiz:{name:'Deniz yıldızı',msg:'Teknenin güvertesinde kurumuş bir deniz yıldızı.'}},
 ranks:[[1400,'Lonca Ustası'],[950,'Usta Fenerci'],[-1e9,'Arşiv Kalfası']],
 choices:{q:o=>`Harita tamamlandı ama hazine yok; yalnız loncaya bırakılmış bir sır var. <b>${VN[o.c]}</b> haritanın kime kalacağını soruyor.`,
  opts:[{k:'lonca',n:'Loncaya teslim et',d:'Vasiyete uy: miras loncanın.',h:'Loncanın mirası',t:o=>`Haritayı rulo yapıp mühürledin ve Lonca Arşivi'ne gönderdin. Arşivciden kısa bir not geldi: "Son dosya açılıyor."`},
   {k:'muze',n:'Müzede sergile',d:'Haritanın tamamı herkesin önünde dursun.',h:'Tam harita',t:o=>`Haritanın parçalarını müze evinin büyük vitrinine yan yana dizdin. Liman halkı ilk kez haritanın tamamını gördü. ${VN[o.c]} vitrinin önünde uzun süre durdu.`},
   {k:'tas',n:'Taşın yerini sakla',d:'Haritayı ver ama taş işaretin yerini kimseye söyleme.',h:'Senin sırrın',t:o=>`Haritayı müzeye bıraktın, ama taş işaretin yerini haritadan sildin. Yalnız sen biliyorsun. Sis kalkınca o taşa tek başına döneceksin.`}]},
 endText:'Haritanın son parçası yerine oturdu: haritacının mirası bir hazine değil, loncanın kendi sırrıymış.',
 teaser:'Arşivin son dosyası loncanın kuruluş defteri. Kapağında tek bir soru: "İlk fener nerede yandı?"',
 generate(R){const o={};o.c=R.int(4);o.hide=R.pick(HIDES);o.yan=R.pick(HIDES.filter(h=>h!==o.hide));o.izp=R.pick(U.IZP);
  // sihirli kare: 3 ve 2 ipucu, tek çözüm
  o.kr=[];[3,2].forEach(n=>{for(;;){const m=R.pick(MAG.filter(q=>!o.kr.length||q!==o.kr[0].m)),g=R.shuffle(rng(0,9).filter(i=>i!==4)).slice(0,n);if(MAG.filter(q=>g.every(i=>q[i]===m[i])).length===1){o.kr.push({m,g});return}}});
  // kelime avı
  for(let t=0;t<200&&!o.av;t++){const ws=R.shuffle(rng(0,WD.length)).filter(i=>WD[i][1].length<=N).slice(0,5),g=Array(N*N).fill(null);let ok=true;
   for(const wi of ws){const w=[...UP(WD[wi][1])];let placed=false;for(let k=0;k<100&&!placed;k++){const [dr,dc]=R.pick([[0,1],[1,0],[1,1]]),r=R.int(N-(dr?w.length:1)+1),c=R.int(N-(dc?w.length:1)+1);
     if(w.every((ch,j)=>{const x=g[(r+dr*j)*N+c+dc*j];return x==null||x===ch})){w.forEach((ch,j)=>g[(r+dr*j)*N+c+dc*j]=ch);placed=true}}if(!placed){ok=false;break}}
   if(!ok)continue;const AL=[...AB];const gg=g.map(x=>x||R.pick(AL));o.av={g:gg,w:ws}}
  // ölçek
  {const SC=[25000,50000,100000,200000];const q=[];
   {const s=R.pick(SC),d=2+R.int(8),km=d*s/100000;const opt=R.shuffle([km,km*10,km/10,km*2].map(fmtK).map(x=>x+' km'));q.push({txt:`Ölçek <b>1:${fmtN(s)}</b>. Haritada iskele ile değirmen arası <b>${d} cm</b>. Gerçekte kaç km?`,opt,a:opt.indexOf(fmtK(km)+' km')})}
   {let s,km;do{s=R.pick(SC);km=R.pick([1,2,3,4,5,6,8,10])}while((km*100000/s)%1);const cm=km*100000/s;const opt=R.shuffle([cm,cm*10,cm/10,cm*2].map(fmtK).map(x=>x+' cm'));q.push({txt:`Ölçek <b>1:${fmtN(s)}</b>. Mağara kıyıdan gerçekte <b>${km} km</b> uzakta. Haritada kaç cm?`,opt,a:opt.indexOf(fmtK(cm)+' cm')})}
   {const s=R.pick(SC),cm=R.pick([4,6,8,10,12]),km=cm*s/100000;const opt=R.shuffle(SC.map(x=>'1:'+fmtN(x)));q.push({txt:`Gerçekte <b>${fmtK(km)} km</b> olan yol, haritada <b>${cm} cm</b> çizilmiş. Haritanın ölçeği ne?`,opt,a:opt.indexOf('1:'+fmtN(s))})}
   o.ol=q}
  // kipler: 6 farklı kip, farklı fiiller
  {const ks=R.shuffle(rng(0,8)).slice(0,6),fs=R.shuffle(FIIL);o.kp=ks.map((k,i)=>({k,r:fs[i][0],w:fs[i][1][k]}))}
  // köprü
  for(let t=0;t<300&&!o.kb;t++){const T_=R.shuffle([1,2,3,4,5,6,7,8,9,10,12,15]).slice(0,5).sort((a,b)=>a-b);const opt=kpSolve(T_,{m:0,l:0}).d,naive=T_.slice(1).reduce((a,b)=>a+b,0)+3*T_[0];
   if(naive-opt>=3&&opt<=40){const ord=R.shuffle(rng(0,5));o.kb={t:ord.map(i=>T_[i]),lim:opt}}}
  return U.ltr(R,o)},
 freshState:o=>({kq:0,kv:rng(0,9).map(i=>o.kr[0].g.includes(i)?o.kr[0].m[i]:null),ks:rng(0,9).find(i=>!o.kr[0].g.includes(i)),as:null,af:[],ac:[],lq:0,pq:0,km:0,kl:0,ke:0,kx:[],kmv:[],krs:0,asked:{}}),
 letter:()=>['"Miras haritanın son parçasında."','"Onu ben bulacağım, kimse bilmeyecek."','"Sis kalkınca yola çıkacağım."'],
 ink:o=>`${HN[o.hide]}.`,
 evidence:(o,s)=>`<h3>Ziyaretçi defteri</h3><p>${s.done.olcek?`Haritayı dün en son ${VN[o.c]} inceledi.`:'<span class="muted">Henüz çözülmedi.</span>'}</p>`,
 hints:{kare:o=>{const st=S().st,Q=o.kr[Math.min(st.kq,1)];const i=rng(0,9).find(j=>!Q.g.includes(j)&&st.kv[j]!==Q.m[j]);return `Ortadaki sayı her zaman 5'tir. ${i==null?'':`${['Sol üst','Üst orta','Sağ üst','Sol orta','Orta','Sağ orta','Sol alt','Alt orta','Sağ alt'][i]} kutuya ${Q.m[i]} gelir.`}`},
  avi:o=>{const st=S().st,j=o.w.findIndex((x,i)=>!st.af.includes(i));return j<0?'Bitti.':`Aranan kelime: ${UP(WD[o.w[j]][1])}.`},
  olcek:o=>{const Q=o.ol[Math.min(S().st.lq,2)];return `Cevap: ${Q.opt[Q.a]}. Ölçekteki sayıyı 100.000'e bölersen haritadaki 1 cm'nin kaç km olduğunu bulursun.`},
  kip:o=>{const Q=o.kp[Math.min(S().st.pq,5)];return `"${Q.w}": ${KIP[Q.k][1]}.`},
  final:o=>{const st=S().st,r=kpPath(o.kb.t,{m:st.km,l:st.kl});if(!r||st.ke+r.d>o.kb.lim)return 'Bu yoldan yetişmez: "Baştan" düğmesine bas. İpucu: en yavaş ikisini birlikte gönder.';const mv=r.path[0];return `Sıradaki geçiş: ${mv.map(i=>KN[i]).join(' ve ')}.`},
  pano:'Kim için üç kanıt: penceredeki iz (kırmızı cam), ziyaretçi defteri ve tanığın gördüğü. Neden için haritacının notu ve kesik not. Nerede için seyir defteri ve görünmez satır. "Satardım", eski kopya ve gece ışığı yanıltabilir.'},
 actions:{kc:kCell,kn:kNum,av:aTap,ol:olTap,kp:kpTap,kb:kbSel,kbgo:kbGo,kbr:kbReset,
  hideout:()=>{if(!U.qs())return;E.go('raf');setTimeout(()=>E.toast(`${HN[P().hide]}… Köprü çürümüş!`),700)},
  talk:b=>K.talk(+b,T),ask:b=>K.ask(b,T)}
}));
})();
