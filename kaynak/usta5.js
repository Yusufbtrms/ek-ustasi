// Usta 5 · Lonca Arşivi, Dosya 5: Loncanın İlk Feneri. Kayalık bir adacıkta yüz yıllık terk edilmiş fener.
// Öbür dosyalardan farklı: harita bir atlas değil, fener kulesinin kesiti (katlar pencere pencere).
// Katlara giriş patika değil, rüzgâra karşı merdiven tırmanışı: rüzgâr dinince adım at; sağanakta yarasalar saldırır.
// Bulmacalar: anagram, eş ve zıt anlam, vapur tarifesi, ışık şifresi; final: sayı yolu (1'den 25'e tek çizgi).
(()=>{
const E=EK,SFX=E.SFX,K=E.kit,rng=K.rng,U=EK.usta;
const S=()=>E.S,P=()=>E.P;
const {INK,PARCH,GOLD,OX,TEAL}=U,SEA='#14283a',ROCK='#1a1c22';
const tile=U.tile,bad=U.bad;
const back=`<button class="btn" data-k="go:map">Kuleye dön</button>`;
const V=['feride','tekin','deniz','kerem'],VN=['Lonca başkanı Feride Hanım','Arşivci Tekin','Bekçi torunu Deniz','Dalgıç Kerem'],VS=['Feride Hanım','Tekin','Deniz','Kerem'],VA=["Feride Hanım'ı","Tekin'i","Deniz'i","Kerem'i"];
const TRACE=['lavanta kokulu bir eldiven ipliği','mürekkepli bir parmak izi','tuzlu bir halat lifi','dalış elbisesinden kopmuş kauçuk'];
const CONF=['Başkanlık yüz yıldır bizim ailede; berat açılırsa her şey değişirdi','O adı yıllar önce arşivden ben sildim; ortaya çıkmasın istedim','Büyük büyükannemin adı yazıyordu; herkes güler sandım, korktum','Beratı almak isteyen bir koleksiyoncu vardı; önce o adı kazımamı istedi'];
const HIDES=['mahzen','kayalik','kayikhane','sarnic'],HN={mahzen:'Kule mahzeni',kayalik:'Kayalık',kayikhane:'Kayıkhane',sarnic:'Sarnıç'};
const HL={mahzen:'kule mahzeninde',kayalik:'kayalıkta',kayikhane:'kayıkhanede',sarnic:'sarnıçta'},HP={mahzen:'kule mahzeni',kayalik:'kayalık',kayikhane:'kayıkhane',sarnic:'sarnıç'};
const HW={mahzen:'MAHZEN',kayalik:'KAYA',kayikhane:'KAYIK',sarnic:'SARNIÇ'};
const HPOS={mahzen:[300,762],kayalik:[100,748],kayikhane:[500,748],sarnic:[500,748]};
const head=['<path d="M-18 -112 Q0 -132 18 -112 Q10 -106 0 -108 Q-10 -106 -18 -112Z" fill="#1c2430"/>','<rect x="-12" y="-104" width="24" height="7" rx="3" fill="none" stroke="#1c2430" stroke-width="3"/>','<path d="M-16 -106 Q0 -128 16 -106" fill="#1c2430"/><path d="M14 -110 l14 -6" stroke="#1c2430" stroke-width="4"/>','<circle cx="0" cy="-100" r="19" fill="none" stroke="#1c2430" stroke-width="5"/>'];

// ---------- kule katları ----------
// [anahtar, ad, kat] (1 en alt). Tırmanış basamağı: kat + 2.
const FL=[['anagram','Bekçi odası',1],['esanlam','Kitaplık katı',2],['tarife','Telsiz odası',3],['isik','Işık odası',4]];
const FY={1:640,2:530,3:420,4:300};
const qs=U.qs;

// ---------- anagram ----------
const ANA=[['FENER','Geceleri gemilere yol gösteren ışık'],['MERCEK','Işığı toplayıp güçlendiren cam'],['LİMAN','Gemilerin sığındığı yer'],['PUSULA','Yön gösteren alet'],['YELKEN','Rüzgârı tutan bez'],['KAYALIK','Taşlarla dolu kıyı'],['DEMİR','Gemiyi olduğu yerde tutan ağırlık']];
const ANL=[['MARTILAR','Kıyıda çığlık atan kuşlar (çoğul)'],['DALGALAR','Denizin kabaran suları (çoğul)'],['KÜREKÇİ','Kayığı küreklerle yürüten kişi'],['BEKÇİLİK','Bekçinin yaptığı iş'],['DENİZCİLİK','Deniz işleri, gemicilik'],['FENERCİLER','Fener yakan kişiler (çoğul)']];
function anTap(i){const s=S(),st=s.st;if(s.done.anagram)return;i=+i;const j=st.ab.indexOf(i);if(j>=0)st.ab.splice(j);else st.ab.push(i);SFX.click();E.renderUI()}
function anChk(){const s=S(),st=s.st,o=P().an,Q=o[st.aq];if(s.done.anagram)return;const w=st.ab.map(i=>Q.l[i]).join('');if(w.length<Q.w.length){E.toast('Bütün harfleri kullan.');return}
 if(w!==Q.w){st.ab=[];return bad('Bu kelime anlamla uymuyor. Kökü bul, sonra ekleri sona diz.'),E.renderUI()}
 SFX.good();st.aq++;st.ab=[];if(st.aq>=o.length){s.done.anagram=1;E.pts(100,300,300);E.gain(['p1'],'Bekçinin karışık defteri çözüldü: "Kurucunun adını kazıdılar, ama ben unutmadım."');E.card('anagram',1);return E.render()}E.toast('Doğru! Sıradaki kelime.');E.renderUI()}

// ---------- eş ve zıt anlam ----------
const ES=[['siyah','kara'],['beyaz','ak'],['yaşlı','ihtiyar'],['cevap','yanıt'],['hediye','armağan'],['okul','mektep'],['doktor','hekim'],['misafir','konuk'],['kelime','sözcük'],['sınav','imtihan'],['zengin','varsıl'],['ilgi','alaka']];
const ZT=[['uzun','kısa'],['sıcak','soğuk'],['erken','geç'],['derin','sığ'],['cömert','cimri'],['ağır','hafif'],['dar','geniş'],['ıslak','kuru'],['kolay','zor'],['aydınlık','karanlık'],['gelmek','gitmek'],['yorgun','dinç']];
function esTap(i){const s=S(),o=P().es,st=s.st;if(s.done.esanlam)return;const Q=o[st.eq];if(+i!==Q.a)return bad(Q.z?'Zıt anlam: tam tersini söyleyen kelime.':'Eş anlam: aynı şeyi söyleyen başka kelime.'),E.renderUI();
 SFX.good();st.eq++;if(st.eq>=o.length){s.done.esanlam=1;E.pts(100,300,300);E.gain(['p2'],'Kitaplıkta eski beratın el kopyası çıktı; bir satırı yırtılmış.');E.card('esanlam',1);return E.render()}E.renderUI()}

// ---------- vapur tarifesi ----------
const hm=m=>`${String(Math.floor(m/60)).padStart(2,'0')}.${String(m%60).padStart(2,'0')}`;
function trTap(i){const s=S(),o=P().tr,st=s.st;if(s.done.tarife)return;const Q=o.q[st.tq];if(+i!==Q.a)return bad('İki yolu da hesapla: doğrudan sefer ve Ada aktarmalı. Aktarmada bir sonraki vapuru beklemen gerekir.'),E.renderUI();
 SFX.good();st.tq++;if(st.tq>=o.q.length){s.done.tarife=1;E.pts(100,300,300);E.card('tarife');SFX.good();return E.render()}E.renderUI()}

// ---------- ışık şifresi ----------
let playing=0;
function isPlay(){const s=S(),st=s.st,o=P().is;if(s.done.isik||playing)return;const w=o.w[st.ir],seq=[];w.split('').forEach((ch,ci)=>{o.code[ch].split('').forEach((d,di)=>seq.push([d,ci,di]));seq.push(['_',ci])});
 playing=1;let t=400;const tr=[];seq.forEach(([d,ci])=>{if(d==='_'){t+=500;return}const on=d==='·'?260:760;setTimeout(()=>{const L=document.getElementById('lamp5');if(L)L.setAttribute('opacity','1');SFX.tone(d==='·'?880:660,on/1000,'sine',.05)},t);
  setTimeout(()=>{const L=document.getElementById('lamp5');if(L)L.setAttribute('opacity','.12');tr[ci]=(tr[ci]||'')+d;const T=document.getElementById('trs');if(T)T.textContent=tr.join('  ')},t+on);t+=on+280});
 setTimeout(()=>{playing=0;st.iseen[st.ir]=1;if(S().scene==='isik')E.renderUI()},t+200)}
function isTap(ch){const s=S(),st=s.st,o=P().is;if(s.done.isik)return;const w=o.w[st.ir];if(ch!==w[st.ib.length]){st.im++;return bad('Işığın yazdığı işaretleri anahtardaki harflerle karşılaştır: kısa ·, uzun —.'),E.renderUI()}
 st.ib.push(ch);SFX.tone(500+st.ib.length*40,.08,'triangle',.05);if(st.ib.length===w.length){st.ir++;st.ib=[];if(st.ir>=o.w.length){s.done.isik=1;E.pts(100,300,300);E.gain(['p3'],'Işığın mesajı çözüldü.');E.card('isik',1);return E.render()}E.toast('Doğru! Işık yeni bir kelime yakıyor.');E.renderUI();setTimeout(isPlay,600);return}E.renderUI()}

// ---------- tırmanış (rüzgâr) ----------
const per=i=>(2600-i*160)*(E.SET&&E.SET.rm?1.5:1);
const needle=(st,now)=>{const i=st.cs;return (1+Math.sin((now-st.ct0)/per(i)*Math.PI*2+i*1.7))/2};
const zone=(k,i)=>{const z=P().cl[k][i],w=Math.max(.16,.3-i*.025);return [z-w/2,z+w/2]};
let raf=0;function anim(){cancelAnimationFrame(raf);const f=()=>{const st=S()&&S().st;if(!st||S().scene!=='tirman')return;const n=document.getElementById('ndl');if(n){const x=90+needle(st,Date.now())*420;n.setAttribute('transform',`translate(${x.toFixed(1)},0)`)}raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
const STEPS=k=>k==='__h'?6:FL.find(f=>f[0]===k)[2]+2;
function climbTo(k){const s=S(),st=s.st;if(k==='__h'&&!qs())return;const fin=()=>k==='__h'?toHide():E.go(k);if((k==='__h'?s.done.final:s.done[k])||st.cp[k])return fin();
 st.ck=k;st.cs=0;st.ct0=Date.now();E.go('tirman');anim()}
function step(){const s=S(),st=s.st;if(s.scene!=='tirman')return;const k=st.ck,[a,b]=zone(k,st.cs),v=needle(st,Date.now());
 if(v<a||v>b){U.jump('yarasa');E.pts(-U.PEN,300,600);s.oil=Math.max(0,s.oil-8);st.cs=0;st.ct0=Date.now();setTimeout(()=>E.toast('Sağanak! Yarasalar seni merdivenin dibine düşürdü.'),700);E.render();return anim()}
 st.cs++;SFX.tone(300+st.cs*60,.12,'triangle',.06);st.ct0=Date.now();if(st.cs>=STEPS(k)){st.cp[k]=1;SFX.good();E.renderUI();setTimeout(()=>k==='__h'?toHide():E.go(k),600);return}E.renderUI();anim()}
function toHide(){E.go('raf');setTimeout(()=>E.toast(`${HN[P().hide]}… Berat burada, ama sandığın kilidi bir sayı yolu!`),700)}

// ---------- final: sayı yolu ----------
const G=5,NN=G*G,adj=(a,b)=>Math.abs(Math.floor(a/G)-Math.floor(b/G))+Math.abs(a%G-b%G)===1;
function syTap(i){const s=S(),st=s.st,o=P().sy;if(s.done.final)return;i=+i;const j=st.sp.indexOf(i);if(j>=0){st.sp=st.sp.slice(0,j+1);SFX.click();return E.renderUI()}
 const last=st.sp[st.sp.length-1];if(!adj(last,i)){E.toast('Yol yalnız yan yana (yukarı, aşağı, sağ, sol) kutulardan geçer.');return}
 const n=st.sp.length+1,gv=o.gv[i];if(gv!=null&&gv!==n){st.sm++;return bad(`Bu kutuda ${gv} yazıyor; buraya ${n}. adımda gelinmez.`),E.renderUI()}
 const need=Object.entries(o.gv).find(([c,v])=>v===n);if(need&&+need[0]!==i){st.sm++;return bad(`${n} sayısı başka bir kutuda yazılı.`),E.renderUI()}
 st.sp.push(i);SFX.tone(300+n*12,.07,'triangle',.04);if(st.sp.length===NN){s.done.final=1;E.pts(100,300,400);SFX.good();E.render();setTimeout(()=>E.go('son'),1600);return}E.renderUI()}
function sySolve(o,sp){const gvAt={};Object.entries(o.gv).forEach(([c,v])=>gvAt[v]=+c);const used=new Set(sp);let cnt=0;const path=[...sp];
 const go=()=>{if(++cnt>200000)return false;if(path.length===NN)return true;const last=path[path.length-1],n=path.length+1;const cand=gvAt[n]!=null?[gvAt[n]]:rng(0,NN).filter(c=>!used.has(c)&&o.gv[c]==null);
  for(const c of cand){if(used.has(c)||!adj(last,c))continue;let ok=true;for(const [v,cc] of Object.entries(gvAt)){if(+v>n&&!used.has(cc)){const d=Math.abs(Math.floor(c/G)-Math.floor(cc/G))+Math.abs(c%G-cc%G);if(d>+v-n||(d-(+v-n))%2){ok=false;break}}}if(!ok)continue;
   used.add(c);path.push(c);if(go())return true;path.pop();used.delete(c)}return false};return go()?path:null}

// ---------- konuşmalar, kartlar ----------
const T=U.talk(VS,VN,VA,['Lonca evindeydim; heyeti ben gönderdim.','Arşivde geç saate kadar katalog yazıyordum.','Kıyıdaki evimdeydim, fırtınayı izledim.','Teknemde dalış takımımı onarıyordum.'],
 [{id:'kurucu',q:'Loncayı kim kurdu?',a:'Kurucumuz Kaptan Rüstem. Herkes bilir; heykeli meydanda duruyor.',card:'rustem'},{id:'arsiv',q:'Arşivde beratın kaydı var mı?',a:'Kayıtta bir sayfa eksik. Yıllar önce su basmıştı; öyle kayboldu.'},
  {id:'nine',q:'Ailen fenerde ne yapardı?',a:'Büyük büyükannem bu fenerin bekçisiymiş. Adı hiçbir kitapta geçmez ama.',card:'nine'},{id:'alici',q:'Beratla ilgilenen biri var mıydı?',a:'Geçen ay bir koleksiyoncu adaya geldi, berata servet teklif etti.',card:'alici'}],k=>HP[k],'kulenin dibinde fısıldaşıyordu');
const CARDS_={...U.cards(V,VS,VA,k=>HP[k],'kulenin dibinde fısıldaşıyordu'),
 iz:{t:'Sandıktaki iz',x:o=>`Fener sandığının kilidinde, kırmızı ışıkta: ${TRACE[o.c]}.`,src:'Kule (kırmızı cam)',sup:{q1:o=>V[o.c]}},
 tarife:{t:'Vapur defteri',x:o=>`Dün gece son seferle Fener Adası'na geçen tek yolcu: ${VN[o.c]}.`,src:'Telsiz odası',sup:{q1:o=>V[o.c]}},
 anagram:{t:'Bekçinin defteri',x:'"Kurucunun adını kazıdılar, ama ben unutmadım."',src:'Bekçi odası',sup:{q2:'sir'}},
 esanlam:{t:'Beratın el kopyası',x:'"Bu loncayı kuran, fener bekçisi …… Hatun\'dur." Ad yırtılmış.',src:'Kitaplık katı',sup:{q2:'sir'}},
 mektup:{t:'Kesik not',x:'"Berat açılırsa kurucunun adı ortaya çıkar. Onu saklayacağım."',src:'Defter',sup:{q2:'sir'}},
 isik:{t:'Işığın mesajı',x:o=>`Fener yanıp sönerek yazdı: "BERAT SAKLI ${HW[o.hide]}".`,src:'Işık odası',sup:{q3:o=>o.hide}},
 murekkep:{t:'Görünmez satır',x:o=>`Notun altında mavi ışıkta: "${HN[o.hide]}."`,src:'Defter (mavi cam)',sup:{q3:o=>o.hide}},
 rustem:{t:'Kaptan Rüstem',x:'Feride Hanım: "Kurucumuz Kaptan Rüstem; heykeli meydanda."',src:'Lonca başkanı Feride Hanım',sup:{q2:'un'}},
 nine:{t:'Bekçi nine',x:'Deniz: "Büyük büyükannem bu fenerin bekçisiymiş. Adı hiçbir kitapta geçmez."',src:'Bekçi torunu Deniz'},
 alici:{t:'Koleksiyoncu',x:'Kerem: "Bir koleksiyoncu berata servet teklif etti."',src:'Dalgıç Kerem',sup:{q2:'para'}}};
const QUESTIONS=[
 {id:'q1',q:'Kuruluş beratını sandıktan kim aldı?',need:3,opts:()=>V.map((k,i)=>[k,VN[i]]),answer:o=>V[o.c],ok:'Doğru. Üç kanıt aynı kişiyi gösteriyor.',wrong:()=>'Sandıkta kimin izi var, dün gece adaya kim geçti, tanık kimi duydu?'},
 {id:'q2',q:'Neden?',need:2,opts:()=>[['sir','Loncanın gerçek kurucusunu gizlemek'],['para','Beratı koleksiyoncuya satmak'],['un','Kaptan Rüstem\'in ününü korumak'],['kaza','Berat fırtınada kayboldu']],answer:()=>'sir',ok:'Doğru. Beratta adı kazınmış bir kurucu var.',
  wrong:a=>({para:'Teklif yapıldı, ama satılmış bir şey yok.',un:'Rüstem\'in heykeli var; beratta adı yok.',kaza:'Sandığın kilidinde iz var; berat kendiliğinden kaybolmaz.'})[a]},
 {id:'q3',q:'Berat nerede?',need:2,opts:()=>HIDES.map(k=>[k,HN[k]]),answer:o=>o.hide,ok:'Yer belli. Kulenin dibinde bir ışık belirdi: oraya dokun.',wrong:()=>'Gece görülen ışık mı, fenerin kendi yazdığı mesaj mı?'}];

// ---------- sahneler ----------
const tower=()=>`<path d="M210 720 L232 260 H368 L390 720Z" fill="#d8d0c0" opacity=".14"/><path d="M210 720 L232 260 H368 L390 720Z" fill="none" stroke="#c8c0b0" stroke-width="3"/>${[0,1,2,3,4,5].map(i=>`<path d="M${212+i*0} ${720-i*80} H388" stroke="#c8c0b0" stroke-width="1" opacity=".18"/>`).join('')}<path d="M226 260 H374 L360 200 H240Z" fill="#1c2430" stroke="#c8c0b0" stroke-width="3"/><path d="M262 200 Q300 150 338 200" fill="#1c2430" stroke="#c8c0b0" stroke-width="3"/>`;
const scenes={
 map:{dark:.45,sky:['#0c1220','#1a2638','#2a3a50'],
  sound:()=>({drone:[73.4,110],ev:[['creak',4,8],['crow',10,18],['bell',16,26]]}),
  hid:()=>[U.iz(),{id:'fok',x:110,y:640,kind:'secret',art:`<g transform="translate(110,640)"><ellipse rx="26" ry="11" fill="#3a3a44"/><circle cx="22" cy="-8" r="9" fill="#3a3a44"/><circle cx="26" cy="-10" r="2" fill="#fff"/></g>`},{id:'yagu9',x:540,y:250,kind:'oil',art:K.oil(540,250)}],
  art:()=>`<rect width="600" height="800" fill="url(#sky)"/>${rng(0,40).map(i=>`<circle cx="${(i*151)%600}" cy="${(i*67)%320}" r="${1+i%2}" fill="#fff" opacity=".45"/>`).join('')}<path d="M300 230 L0 150 L0 200Z M300 230 L600 170 L600 220Z" fill="#ffe8a0" opacity="${qs()?.18:.05}"/><rect x="0" y="660" width="600" height="140" fill="${SEA}"/><path d="M150 800 L170 700 L210 690 L230 720 L380 720 L400 690 L440 700 L470 800Z" fill="${ROCK}"/><path d="M0 720 Q60 650 130 690 L160 800 H0Z" fill="${ROCK}"/><path d="M460 800 L480 690 Q540 660 600 690 V800Z" fill="${ROCK}"/>${tower()}`,
  ui:()=>{const s=S();let u='';
   FL.forEach(([k,n,f])=>{const y=FY[f],done=s.done[k],side=f%2?-1:1,x=side<0?104:496;u+=`<g data-k="kat:${k}" style="cursor:pointer"><rect x="226" y="${y-40}" width="148" height="80" fill="transparent"/><rect x="${f===4?250:268}" y="${y-30}" width="${f===4?100:64}" height="${f===4?54:56}" rx="${f===4?6:30}" fill="${done?'#9fe0b0':'#ffd27a'}" opacity="${done?.85:.55+.3*!done}" stroke="${INK}" stroke-width="3"/>${f===4?'':`<path d="M300 ${y-30} V${y+26} M268 ${y} H332" stroke="${INK}" stroke-width="3"/>`}
    <path d="M${side<0?226:374} ${y} H${side<0?196:404}" stroke="${PARCH}" stroke-width="2" stroke-dasharray="3 4"/><rect x="${x-92}" y="${y-28}" width="184" height="56" rx="9" fill="${done?TEAL:'#1a1410ee'}" stroke="${done?'#8ac09a':GOLD}" stroke-width="2.5"/><text x="${x}" y="${y-3}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="17" fill="${PARCH}">${n}${done?' ✓':''}</text><text x="${x}" y="${y+18}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="13" fill="#c8b898">${f}. kat · ${f+2} basamak</text></g>`});
   if(qs()){const [x,y]=HPOS[P().hide];u+=`<g data-k="kat:__h" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="44" fill="${GOLD}" opacity=".25"/><circle cx="${x}" cy="${y}" r="20" fill="${s.done.final?'#8ac09a':'#ffe08a'}" stroke="${INK}" stroke-width="3"/><text x="${x}" y="${y+7}" text-anchor="middle" font-size="20" fill="${INK}">✦</text><rect x="${x-74}" y="${y-62}" width="148" height="26" rx="13" fill="#1a1410e8" stroke="${GOLD}"/><text x="${x}" y="${y-44}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="13" fill="${PARCH}">${HN[P().hide]}</text></g>`}
   return u},
  panel:()=>{const s=S(),n=FL.filter(l=>s.done[l[0]]).length;const t=qs()?`Üç çıkarım tamam. Berat <b>${HL[P().hide]}</b>. Kulenin dibinde yanan ışığa dokun.`:n===4?"Dört katı da çözdün. <b>Pano</b>'yu aç: kim, neden, nerede?":'Yüz yıldır sönük olan <b>ilk fener</b> dün gece bir kez yandı. Lonca heyeti adaya çıktığında kulenin sandığındaki <b>kuruluş beratı</b> yoktu.';
   return `<h2>İlk fener</h2><p>${t}</p><p class="muted">Kulenin katlarına dokun. Her kata ilk çıkışta rüzgâra karşı merdivenden tırmanılır; üst katlar daha uzun ve rüzgârlı.</p><p class="muted">${n}/4 kat · Kanıt kartı: ${Object.keys(s.cards).length}</p><div class="row">${K.talkRow(T)}</div><div class="row" style="margin-top:8px"><button class="btn amb" data-k="board">Panoyu aç</button><button class="btn" data-k="book">Defteri aç</button>${s.oil<70?`<button class="btn" data-k="refill"${s.ff<1?' disabled':''}>Yağ doldur (1 ateş böceği)</button>`:''}</div>`}},
 tirman:{dark:.55,sky:['#080c14','#121a28','#1c2838'],sound:()=>({drone:[65.4,98],ev:[['creak',2,4],['owl',6,10]]}),
  art:()=>`<rect width="600" height="800" fill="url(#sky)"/><path d="M120 800 L160 200 H440 L480 800Z" fill="#141820" stroke="#2a3040" stroke-width="4"/>${rng(0,8).map(i=>`<path d="M${170+((i%2)?0:120)} ${700-i*62} l${(i%2)?140:-0} 0" stroke="#2a3040" stroke-width="2"/>`).join('')}<rect x="250" y="210" width="100" height="70" rx="4" fill="#ffd27a" opacity=".2"/>`,
  ui:()=>{const st=S().st,k=st.ck,n=STEPS(k),[a,b]=zone(k,Math.min(st.cs,n-1));let u='';
   for(let i=0;i<n;i++){const y=640-i*(380/(n-1||1)),x=i%2?370:230;const here=st.cs===i,past=i<st.cs;u+=`<rect x="${x-70}" y="${y-12}" width="140" height="24" rx="5" fill="${past?'#4a5a3a':'#3a3226'}" stroke="${here?GOLD:'#6a5a44'}" stroke-width="${here?3:1.5}"/>`;if(i<n-1){const y2=640-(i+1)*(380/(n-1||1)),x2=(i+1)%2?370:230;u+=`<path d="M${x} ${y-12} L${x2} ${y2+12}" stroke="#2a2418" stroke-width="3" stroke-dasharray="4 4"/>`}}
   const ci=Math.min(st.cs,n-1),cy=640-ci*(380/(n-1||1)),cx=ci%2?370:230;u+=U.person(cx,cy-12,.42,GOLD);
   const name=k==='__h'?HN[P().hide]:FL.find(f=>f[0]===k)[1];u+=`<rect x="200" y="196" width="200" height="30" rx="15" fill="#1a1410e8" stroke="${GOLD}"/><text x="300" y="217" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="14" fill="${PARCH}">${name} · ${st.cs}/${n}</text>`;
   u+=`<rect x="80" y="690" width="440" height="40" rx="20" fill="#2a1414" stroke="#6a4a3a" stroke-width="2"/><rect x="${90+a*420}" y="694" width="${(b-a)*420}" height="32" rx="14" fill="#3a8a5a"/><text x="${90+(a+b)/2*420}" y="716" text-anchor="middle" font-family="Inter" font-weight="800" font-size="13" fill="#e8ffe8">DİNGİN</text><g id="ndl" transform="translate(${90+needle(st,Date.now())*420},0)"><path d="M0 682 L-9 670 H9Z M0 738 L-9 750 H9Z" fill="${PARCH}"/><rect x="-3" y="686" width="6" height="48" fill="${PARCH}"/></g>`;
   u+=tile(190,756,220,40,'Adım at ↑',{k:'step',fs:18,ff:'Inter'});return u},
  panel:()=>{const k=S().st.ck;return `<h2>Rüzgârlı merdiven</h2><p>Kulenin içinde basamaklar çürük, pencerelerden sağanak giriyor. Alttaki göstergede iğne gidip gelir: iğne <b>yeşil (dingin)</b> alandayken <b>Adım at</b>. Sağanakta adım atarsan yarasalar saldırır: −${U.PEN} ve merdivenin dibi. Her basamakta rüzgâr biraz daha sertleşir.</p><div class="row">${back}</div>`}},
 anagram:{dark:.15,sky:['#2a2620','#3c362c','#504838'],sound:()=>({ev:[['tick',1,1]]}),
  hid:()=>[{id:'durbun',x:540,y:220,kind:'secret',lens:'mavi',art:`<g transform="translate(540,220)"><rect x="-22" y="-7" width="44" height="14" rx="5" fill="#7ab0ff"/><circle cx="-22" cy="0" r="9" fill="#fff" opacity=".7"/></g>`}],
  art:()=>`<rect width="600" height="800" fill="url(#sky)"/><rect x="40" y="210" width="520" height="170" rx="8" fill="${PARCH}" stroke="#8a6a4a" stroke-width="3"/>`,
  ui:()=>{const s=S(),st=s.st,o=P().an;if(s.done.anagram)return `<foreignObject x="70" y="230" width="460" height="140"><div xmlns="http://www.w3.org/1999/xhtml" style="font:italic 21px/1.4 Georgia,serif;color:${INK};text-align:center">"Kurucunun adını kazıdılar, ama ben unutmadım."</div></foreignObject>`;
   const Q=o[st.aq],L=Q.l.length,w=Math.min(52,480/L);let u=`<foreignObject x="60" y="222" width="480" height="64"><div xmlns="http://www.w3.org/1999/xhtml" style="font:italic 19px/1.35 Georgia,serif;color:${TEAL};text-align:center">"${Q.m}"</div></foreignObject><text x="300" y="306" text-anchor="middle" font-family="Inter" font-weight="700" font-size="14" fill="${INK}">${st.aq+1}/${o.length} · ${L} harf</text>`;
   for(let j=0;j<L;j++){const x=300-L*w/2+j*w,ch=st.ab[j]!=null?Q.l[st.ab[j]]:'';u+=`<rect x="${x+3}" y="320" width="${w-6}" height="48" rx="6" fill="${ch?'#fff8e0':'#e8dcc0'}" stroke="#8a6a4a"/><text x="${x+w/2}" y="354" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="26" fill="${INK}">${ch}</text>`}
   Q.l.forEach((ch,i)=>{const used=st.ab.includes(i),r=Math.floor(i/5),c=i%5,n=Math.min(5,L-r*5);u+=tile(300-n*58/2+c*58+3,420+r*72,52,60,ch,{k:'an:'+i,fs:26,ff:'Georgia',op:used?.3:1})});
   return u+tile(200,580,200,56,'Kontrol',{k:'anc',fs:20,ff:'Inter'})},
  panel:()=>S().done.anagram?`<h2>Bekçi odası</h2><p>Bekçinin defterindeki karışık kelimeler çözüldü. Son satır: <i>"Kurucunun adını kazıdılar, ama ben unutmadım."</i></p><div class="row">${back}</div>`:
   `<h2>Bekçi odası</h2><p>Son bekçi defterine harfleri karıştırarak yazmış. Anlamı oku, harflere sırayla dokunup kelimeyi kur, sonra <b>Kontrol</b>. Yanlış harfi geri almak için ona yeniden dokun. Son kelimeler ekli: önce kökü bul.</p><div class="row">${E.hintBtn('anagram')}${back}</div>`},
 esanlam:{dark:.15,sky:['#24202a','#36303c','#4a4250'],sound:()=>({ev:[['tick',2,4]]}),
  hid:()=>[{id:'kabuk',x:70,y:760,kind:'secret',art:`<g transform="translate(70,760)"><path d="M-18 10 Q0 -26 18 10Z" fill="#e8c0a8"/>${[-10,-4,2,8].map(a=>`<path d="M0 -14 L${a*1.5} 10" stroke="#a87a68"/>`).join('')}</g>`}],
  art:()=>`<rect width="600" height="800" fill="url(#sky)"/><rect x="40" y="210" width="520" height="210" rx="8" fill="${PARCH}" stroke="#8a6a4a" stroke-width="3"/>`,
  ui:()=>{const s=S(),o=P().es,st=s.st;if(s.done.esanlam)return `<foreignObject x="70" y="240" width="460" height="160"><div xmlns="http://www.w3.org/1999/xhtml" style="font:italic 21px/1.4 Georgia,serif;color:${INK};text-align:center">"Bu loncayı kuran, fener bekçisi <span style="background:#8a6a4a;color:#8a6a4a">Nevra</span> Hatun'dur."</div></foreignObject>`;
   const Q=o[st.eq];let u=`<text x="300" y="270" text-anchor="middle" font-family="Inter" font-weight="800" font-size="18" fill="${Q.z?OX:TEAL}">${Q.z?'ZIT ANLAMLISI':'EŞ ANLAMLISI'}</text><text x="300" y="340" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="44" fill="${INK}">${Q.w}</text><text x="300" y="398" text-anchor="middle" font-family="Inter" font-weight="700" font-size="14" fill="${INK}">${st.eq+1}/${o.length}</text>`;
   Q.opt.forEach((w,i)=>u+=tile(40+(i%2)*270,460+Math.floor(i/2)*84,250,68,w,{k:'es:'+i,fs:22,ff:'Georgia'}));return u},
  panel:()=>S().done.esanlam?`<h2>Kitaplık katı</h2><p>Kitapların arasından beratın el kopyası çıktı: <i>"Bu loncayı kuran, fener bekçisi …… Hatun'dur."</i> Ad yırtılmış.</p><div class="row">${back}</div>`:
   `<h2>Kitaplık katı</h2><p>Kitaplığın kilidi kelime çiftleriyle açılıyor. Üstte ne istendiğine dikkat: <b>eş anlamlı</b> mı, <b>zıt anlamlı</b> mı?</p><div class="row">${E.hintBtn('esanlam')}${back}</div>`},
 tarife:{dark:.15,sky:['#1c2830','#2a3a44','#3a4c58'],sound:()=>({drone:[98,146.8],ev:[['tick',1,2]]}),
  hid:()=>[{id:'capa',x:540,y:770,kind:'secret',art:`<g transform="translate(540,770)" stroke="#8a8a90" stroke-width="4" fill="none"><path d="M0 -24 V14 M-14 0 Q0 26 14 0 M-8 -16 H8"/></g>`}],
  art:()=>`<rect width="600" height="800" fill="url(#sky)"/><rect x="30" y="222" width="540" height="300" rx="8" fill="#f0e8d4" stroke="#6a5a44" stroke-width="3"/>`,
  ui:()=>{const s=S(),o=P().tr,st=s.st;if(s.done.tarife)return `<foreignObject x="60" y="250" width="480" height="200"><div xmlns="http://www.w3.org/1999/xhtml" style="font:600 20px/1.4 Inter,sans-serif;color:${INK};text-align:center">Telsizcinin defteri: dün gece son seferle Fener Adası'na geçen tek yolcu <b>${VN[P().c]}</b>.</div></foreignObject>`;
   const Q=o.q[st.tq];let u='';o.L.forEach((ln,i)=>{const y=256+i*62;u+=`<text x="50" y="${y}" font-family="Inter" font-weight="800" font-size="15" fill="${OX}">${ln.n} · ${ln.d} dk</text><text x="50" y="${y+26}" font-family="Georgia,serif" font-weight="700" font-size="19" fill="${INK}">${ln.t.map(hm).join('   ')}</text>`});
   u+=`<path d="M40 440 H560" stroke="#8a6a4a"/><foreignObject x="50" y="446" width="500" height="70"><div xmlns="http://www.w3.org/1999/xhtml" style="font:600 17px/1.35 Inter,sans-serif;color:${INK};text-align:center">İskele'desin, saat <b>${hm(Q.s)}</b>. Fener Adası'na en erken kaçta varırsın? (${st.tq+1}/${o.q.length})</div></foreignObject>`;
   Q.opt.forEach((t,i)=>u+=tile(40+(i%2)*270,560+Math.floor(i/2)*84,250,68,hm(t),{k:'tr:'+i,fs:26,ff:'Georgia'}));return u},
  panel:()=>S().done.tarife?`<h2>Telsiz odası</h2><p>Telsizcinin defteri: dün gece son seferle adaya geçen tek yolcu <b>${VN[P().c]}</b>.</p><div class="row">${back}</div>`:
   `<h2>Telsiz odası</h2><p>Duvarda vapur tarifesi asılı. İskele'den Fener Adası'na <b>doğrudan</b> da gidilir, <b>Ada aktarmasıyla</b> da. Aktarmada, vardığın saatten sonraki ilk vapuru beklersin. En erken varış saatini bul.</p><div class="row">${E.hintBtn('tarife')}${back}</div>`},
 isik:{dark:.3,sky:['#0c1018','#141c28','#1c2838'],sound:()=>({drone:[110,164.8]}),
  hid:()=>[{id:'yagu10',x:60,y:770,kind:'oil',art:K.oil(60,770)}],
  art:()=>`<rect width="600" height="800" fill="url(#sky)"/><path d="M200 330 L230 210 H370 L400 330Z" fill="#1c2430" stroke="#c8c0b0" stroke-width="3"/>`,
  ui:()=>{const s=S(),st=s.st,o=P().is;let u=`<circle id="lamp5" cx="300" cy="270" r="48" fill="#ffe8a0" opacity=".12"/><circle cx="300" cy="270" r="22" fill="#ffe8a0" opacity=".5"/>`;
   if(s.done.isik)return u+`<text x="300" y="400" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="26" fill="${GOLD}">BERAT SAKLI ${HW[P().hide]}</text>`;
   const w=o.w[st.ir];u+=`<text id="trs" x="300" y="368" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="${PARCH}" letter-spacing="2">${st.iseen[st.ir]?w.split('').map(c=>o.code[c]).join('  '):''}</text>`;
   for(let j=0;j<w.length;j++){const x=300-w.length*27+j*54;u+=`<rect x="${x+3}" y="388" width="48" height="48" rx="6" fill="${st.ib[j]?'#fff8e0':'#2a3040'}" stroke="#6a7a8a"/><text x="${x+27}" y="421" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="24" fill="${INK}">${st.ib[j]||''}</text>`}
   o.keys.forEach((ch,i)=>{const x=34+(i%6)*92,y=462+Math.floor(i/6)*74;u+=`<g data-k="ik:${ch}" style="cursor:pointer"><rect x="${x}" y="${y}" width="86" height="66" rx="8" fill="${PARCH}" stroke="#6a5a44"/><text x="${x+43}" y="${y+30}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="24" fill="${INK}">${ch}</text><text x="${x+43}" y="${y+54}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="17" fill="${OX}" letter-spacing="1">${o.code[ch]}</text></g>`});
   return u+`<text x="300" y="${470+Math.ceil(o.keys.length/6)*74}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="14" fill="${PARCH}">Kelime ${st.ir+1}/${o.w.length}</text>`},
  panel:()=>S().done.isik?`<h2>Işık odası</h2><p>Fener yanıp sönerek yazdı: <b>"BERAT SAKLI ${HW[P().hide]}"</b>.</p><div class="row">${back}</div>`:
   `<h2>Işık odası</h2><p>Yüz yıllık fener kendiliğinden yanıp sönüyor: kısa ışık <b>·</b>, uzun ışık <b>—</b>. Her harfin işareti aşağıdaki anahtarda. Işık yanarken işaretler yazılır; harflere sırayla dokun.</p><div class="row"><button class="btn amb" data-k="irep">Işığı yeniden yak</button>${E.hintBtn('isik')}${back}</div>`},
 raf:{dark:.3,sky:['#0c1018','#18202c','#26303c'],sound:()=>({drone:[82.4,110],ev:[['drip',2,4]]}),
  art:()=>`<rect width="600" height="800" fill="url(#sky)"/><rect x="40" y="200" width="520" height="520" rx="14" fill="#3a2a1c" stroke="#1a1008" stroke-width="6"/>`,
  ui:()=>{const s=S(),st=s.st,o=P().sy,C=96,X0=60,Y0=220,done=s.done.final;let u='';const pos=new Map(st.sp.map((c,i)=>[c,i+1]));
   for(let i=0;i<st.sp.length-1;i++){const a=st.sp[i],b=st.sp[i+1];u+=`<path d="M${X0+(a%G)*C+C/2} ${Y0+Math.floor(a/G)*C+C/2} L${X0+(b%G)*C+C/2} ${Y0+Math.floor(b/G)*C+C/2}" stroke="${done?'#8ac09a':GOLD}" stroke-width="10" stroke-linecap="round" opacity=".7"/>`}
   for(let c=0;c<NN;c++){const x=X0+(c%G)*C,y=Y0+Math.floor(c/G)*C,g=o.gv[c],n=pos.get(c),last=st.sp[st.sp.length-1]===c;u+=`<g ${done?'':`data-k="sy:${c}" style="cursor:pointer"`}><rect x="${x+5}" y="${y+5}" width="${C-10}" height="${C-10}" rx="10" fill="${g!=null?'#e8d8a8':n?'#fff4d8':PARCH}" fill-opacity="${n||g!=null?1:.85}" stroke="${last?GOLD:'#6a5a44'}" stroke-width="${last?5:2}"/>${g!=null||n?`<text x="${x+C/2}" y="${y+C/2+12}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="${g!=null?34:28}" fill="${g!=null?INK:TEAL}">${g!=null?g:n}</text>`:''}</g>`}
   return u+`<text x="300" y="${Y0+G*C+40}" text-anchor="middle" font-family="Inter" font-weight="700" font-size="15" fill="${PARCH}">${st.sp.length}/${NN}</text>`},
  panel:()=>`<h2>${HN[P().hide]}</h2><p>Berat burada, sandığın içinde. Kilit bir <b>sayı yolu</b>: 1'den ${NN}'e kadar her kutudan bir kez geçen tek bir çizgi çiz. Yol yalnız yan yana kutulardan geçer; yazılı sayılar o adımın yeridir. Geri almak için yoldaki bir kutuya dokun.</p><div class="row">${E.hintBtn('final')}</div>`},
 son:{noDark:1,sky:['#1c2838','#6a7a90','#f0d8a0'],sound:()=>({drone:[130.8,164.8,196],ev:[['bell',2,4]]}),
  art:()=>`<rect width="600" height="800" fill="url(#sky)"/><path d="M0 230 L600 170 V260 L300 240Z" fill="#fff4c0" opacity=".35"/><rect x="0" y="600" width="600" height="200" fill="${SEA}"/><path d="M220 620 L240 200 H360 L380 620Z" fill="#2a2a30"/><rect x="250" y="200" width="100" height="50" fill="#ffe8a0"/>`+U.person(120,800,.95,OX,head[P().c])+U.person(470,800,.85,GOLD)+rng(0,4).filter(i=>i!==P().c).map((i,j)=>U.person(210+j*80,800,.75,'#8a7a6a',head[i])).join(''),ui:()=>'',
  panel:()=>{const o=P();return `<h2>Loncanın ilk feneri</h2><p>Berat açıldı. Kazınmış satır mavi ışıkta okunuyor: <i>"Bu loncayı kuran, fener bekçisi <b>Nevra Hatun</b>'dur."</i> <b>${VN[o.c]}</b> konuşuyor: "${CONF[o.c]}."</p><p>Kulenin kapısında yaşlı bir adam bekliyor; feneri dün gece yakan oymuş. İlk dosyadan tanıyorsun: kırk yıl önce kaybolan kâtip <b>Ziya</b>. "Beş dosyayı da kapattın, Fenerci. Artık arşiv senin."</p><div class="row"><button class="btn pri" data-k="end">Dosyayı kapat</button></div>`}}
};

EK.add({...U.base,
 id:'usta5',title:'Usta 5 · Loncanın İlk Feneri',scenes,requires:'usta4',pathPar:3,
 thumb:`<rect width="80" height="80" fill="#1a2638"/><rect x="0" y="62" width="80" height="18" fill="${SEA}"/><path d="M30 64 L33 24 H47 L50 64Z" fill="#d8d0c0"/><rect x="31" y="16" width="18" height="10" fill="#ffe08a"/><path d="M40 21 L0 10 V18Z M40 21 L80 12 V20Z" fill="#ffe8a0" opacity=".45"/>`,
 blurb:'Lonca Arşivi, beşinci dosya. Yüz yıldır sönük olan ilk fener dün gece bir kez yandı; kulenin sandığındaki kuruluş beratı kayıp.',
 region:'Kayalık adacık, fırtınalı gece',color:'#3a6a9a',dark:.45,
 badges:[{id:'isikci',n:'Işıkçı',d:'Loncanın İlk Feneri\'nde ışık şifresini hiç hata yapmadan çöz.',g:'check',t:s=>!s.st.im}],
 opening:[{art:`<rect width="300" height="170" fill="#0c1220"/><rect x="0" y="130" width="300" height="40" fill="${SEA}"/><path d="M130 132 L136 50 H164 L170 132Z" fill="#2a2a30"/><rect x="138" y="40" width="24" height="14" fill="#ffe8a0"/><path d="M150 47 L0 20 V40Z M150 47 L300 25 V45Z" fill="#ffe8a0" opacity=".4"/>`,t:'Haritanın gösterdiği yer loncanın <b>ilk feneri</b>: kayalık bir adacıkta, yüz yıldır sönük bir kule. Dün gece kıyıdan herkes gördü: fener <b>bir kez yandı</b>.'},
  {art:`<rect width="300" height="170" fill="#1a1410"/><rect x="90" y="70" width="120" height="70" fill="#5a3a2a" stroke="#000"/><path d="M90 70 L150 40 L210 70" fill="#4a2a1a"/><rect x="138" y="92" width="24" height="22" fill="#000"/>`,t:'Lonca heyeti sabah adaya çıktı. Kulenin sandığı açıktı; içindeki <b>kuruluş beratı</b> yoktu. Berat, loncayı kimin kurduğunu yazan tek belge.'},
  {art:`<rect width="300" height="170" fill="#1a2638"/>${rng(0,4).map(i=>U.person(60+i*60,168,.55,'#e8dcc0',head[i])).join('')}`,t:'Dün gece adaya dört kişi geçebilirdi. Bu dosya ötekilere benzemiyor: kulenin katlarına <b>rüzgârlı bir merdivenden</b> çıkılıyor ve karanlıkta yarasalar var.'}],
 PL:FL,puzzles:['anagram','esanlam','tarife','isik','q1','q2','q3','final'],letterTitle:'Kesik not',
 cards:CARDS_,questions:QUESTIONS,
 secrets:{fok:{name:'Kayalıktaki fok',msg:'Kayaların üstünde uyuyan bir fok.'},durbun:{name:'Bekçinin dürbünü',msg:'Mavi ışıkta pencerenin önünde eski bir dürbün.'},kabuk:{name:'Deniz kabuğu',msg:'Kitapların arasında kurumuş bir deniz kabuğu.'},capa:{name:'Küçük çapa',msg:'Telsiz odasında bir çapa: +1 ateş böceği.',reward:s=>s.ff+=1}},
 ranks:[[1400,'Lonca Ustası'],[950,'Usta Fenerci'],[-1e9,'Arşiv Kalfası']],
 choices:{q:o=>`Berat açıldı, Nevra Hatun'un adı ortaya çıktı. Ziya bekliyor; <b>${VN[o.c]}</b> da. Bu gerçeği loncaya nasıl taşıyacaksın?`,
  opts:[{k:'meclis',n:'Meclise götür',d:'Beratı Lonca Meclisi okusun, ad defterlere yazılsın.',h:'Meclisin önünde',t:o=>`Meclis salonunda beratı masaya koydun. Kazınmış satırı mavi ışıkla herkese okuttun. Nevra Hatun'un adı loncanın ilk sayfasına yeniden yazıldı.`},
   {k:'kapi',n:'Kulenin kapısına as',d:'Ad herkesin göreceği yerde dursun.',h:'Kapıdaki berat',t:o=>`Beratın bir kopyasını fener kulesinin kapısına çaktın. Ertesi sabah kapının önüne çiçekler bırakılmıştı. Adın sahibi yüz yıl sonra yerini buldu.`},
   {k:'ziya',n:'Ziya\'ya emanet et',d:'Arşivi kırk yıl bekleyen kâtip korusun.',h:'Kâtibin dönüşü',t:o=>`Beratı Ziya'ya uzattın. Adam onu göğsüne bastırdı: "Kırk yıl bunun için bekledim." Kulenin ışığı o gece hiç sönmedi.`}]},
 endText:'Lonca Arşivi\'nin beş dosyası da kapandı: loncanın gerçek kurucusu Nevra Hatun\'un adı yüz yıl sonra yeniden yazıldı.',
 teaser:'Arşivin en altında kapağı boş bir dosya duruyor. Üstünde yalnız bir kelime: "Fenerci."',
 generate(R){const o={};o.c=R.int(4);o.hide=R.pick(HIDES);o.yan=R.pick(HIDES.filter(h=>h!==o.hide));o.izp=R.pick([[120,740],[300,770],[480,750],[60,700]]);
  // anagram: 3 kısa, 2 ekli
  {const mk=([w,m])=>{const l=[...w];let sh;do sh=R.shuffle(l);while(sh.join('')===w);return {w,m,l:sh}};o.an=[...R.shuffle(ANA).slice(0,3),...R.shuffle(ANL).slice(0,2)].map(mk)}
  // eş/zıt: 3 eş, 3 zıt
  {const es=R.shuffle(ES).slice(0,3).map(p=>({z:0,p})),zt=R.shuffle(ZT).slice(0,3).map(p=>({z:1,p}));o.es=R.shuffle([...es,...zt]).map(({z,p})=>{const pool=(z?ZT:ES).filter(q=>q!==p).flatMap(q=>q);const sw=R.int(2),w=p[sw],a=p[1-sw];const ex=z?ES:ZT;const tr=R.pick(ex.flat().filter(x=>!['kara','ak','siyah','beyaz'].includes(x)));const opt=R.shuffle([a,...R.shuffle(pool).slice(0,2),tr]);return {z,w,opt,a:opt.indexOf(a)}})}
  // tarife
  for(let t=0;t<500&&!o.tr;t++){const dD=40+R.int(5)*5,dA=15+R.int(3)*5,dB=15+R.int(4)*5;const L=[{n:'İskele → Fener Adası',d:dD,t:[]},{n:'İskele → Ada',d:dA,t:[]},{n:'Ada → Fener Adası',d:dB,t:[]}];
   let m=7*60+R.int(4)*10;while(m<12*60){L[0].t.push(m);m+=60+R.int(4)*15}m=7*60+R.int(3)*5;while(m<12*60){L[1].t.push(m);m+=30+R.int(3)*10}m=7*60+20+R.int(3)*5;while(m<12*60+40){L[2].t.push(m);m+=35+R.int(3)*10}
   L.forEach(l=>l.t=l.t.slice(0,5));const nx=(arr,x)=>arr.find(v=>v>=x);
   const q=[];for(let k=0;k<3;k++){const s=7*60+R.int(24)*5;const a=nx(L[0].t,s),b=nx(L[1].t,s);if(a==null||b==null)break;const dir=a+dD,arr=b+dA,c=nx(L[2].t,arr);if(c==null)break;const via=c+dB,best=Math.min(dir,via);if(dir===via||Math.abs(dir-via)<10)break;
    const opt=R.shuffle([...new Set([best,Math.max(dir,via),best+15,arr+dB])]).slice(0,4);if(opt.length<4||!opt.includes(best))break;q.push({s,opt,a:opt.indexOf(best)})}
   if(q.length===3&&q.some(x=>x.opt[x.a]!==x.s)&&new Set(q.map(x=>x.s)).size===3)o.tr={L,q}}
  // ışık şifresi
  {const w=['BERAT','SAKLI',HW[o.hide]];const need=[...new Set(w.join(''))],ALL='ABCÇDEFGHIİKLMNOÖPRSŞTUÜVYZ'.split('');const keys=R.shuffle([...need,...R.shuffle(ALL.filter(c=>!need.includes(c))).slice(0,Math.max(0,12-need.length))]).sort((a,b)=>ALL.indexOf(a)-ALL.indexOf(b));
   const codes=[];for(const n of [2,3,4])for(let m=0;m<(1<<n);m++)codes.push(rng(0,n).map(b=>(m>>b)&1?'—':'·').join(''));const cs=R.shuffle(codes);const code={};keys.forEach((c,i)=>code[c]=cs[i]);o.is={w,keys,code}}
  // sayı yolu
  for(let t=0;t<200&&!o.sy;t++){const st=R.int(NN),path=[st],used=new Set([st]);const nb=c=>[c-G,c+G,c%G?c-1:-1,c%G<G-1?c+1:-1].filter(x=>x>=0&&x<NN&&!used.has(x));let cnt=0;
   const dfs=()=>{if(path.length===NN)return true;if(++cnt>20000)return false;const last=path[path.length-1];const ns=R.shuffle(nb(last)).sort((a,b)=>nb(a).length-nb(b).length);for(const c of ns){used.add(c);path.push(c);if(dfs())return true;path.pop();used.delete(c)}return false};
   if(!dfs())continue;const gv={};gv[path[0]]=1;gv[path[NN-1]]=NN;R.shuffle(rng(1,NN-1)).slice(0,6).forEach(i=>gv[path[i]]=i+1);o.sy={gv,sol:path}}
  // tırmanış: her yol için dingin bölge merkezleri
  o.cl={};[...FL.map(f=>f[0]),'__h'].forEach(k=>o.cl[k]=rng(0,6).map(()=>.22+R.int(57)/100));
  return U.ltr(R,o)},
 freshState:o=>({aq:0,ab:[],eq:0,tq:0,ir:0,ib:[],im:0,iseen:{},sp:[+Object.keys(o.sy.gv).find(c=>o.sy.gv[c]===1)],sm:0,ck:null,cs:0,ct0:0,cp:{},asked:{}}),
 fixState:s=>{s.st.asked=s.st.asked||{};s.st.cp=s.st.cp||{}},
 letter:()=>['"Berat açılırsa kurucunun adı ortaya çıkar."','"Adı kazıdım ama berat hâlâ okunuyor."','"Onu güvenli bir yere saklayacağım."'],
 ink:o=>`${HN[o.hide]}.`,
 onEnter:n=>{if(n==='map')return;if(n==='tirman')return K.entry('fogin',1100);K.entry('doorin',1200);if(n==='isik')setTimeout(isPlay,1300)},
 evidence:(o,s)=>`<h3>Vapur defteri</h3><p>${s.done.tarife?`Dün gece adaya geçen tek yolcu: ${VN[o.c]}.`:'<span class="muted">Henüz çözülmedi.</span>'}</p>`,
 hints:{anagram:o=>{const Q=o.an[Math.min(S().st.aq,4)];return `Kelime: ${Q.w}.`},
  esanlam:o=>{const Q=o.es[Math.min(S().st.eq,5)];return `"${Q.w}" kelimesinin ${Q.z?'zıt':'eş'} anlamlısı: ${Q.opt[Q.a]}.`},
  tarife:o=>{const Q=o.tr.q[Math.min(S().st.tq,2)];return `En erken varış ${hm(Q.opt[Q.a])}. Doğrudan seferi ve Ada aktarmasını ayrı ayrı hesapla, küçük olanı seç.`},
  isik:o=>{const st=S().st,w=o.is.w[Math.min(st.ir,2)];return `Bu kelime: ${w}. Işık her harfi anahtardaki işaretle yazar.`},
  final:o=>{const st=S().st,p=sySolve(o.sy,st.sp);if(!p){const k=st.sp.findIndex((c,i)=>c!==o.sy.sol[i]);return `Bu yol çıkmaza gidiyor. ${k>0?`${k}. kutudan sonrasını sil (o kutuya dokun).`:'Baştan başla: 1 yazan kutuya dokun.'}`}const nx=p[st.sp.length];return nx==null?'Bitti.':`Sıradaki kutu: ${Math.floor(nx/G)+1}. satır, ${nx%G+1}. sütun (${st.sp.length+1}).`},
  ...Object.fromEntries([...FL.map(f=>f[0]),'__h'].map(k=>['cik_'+k,()=>'İğneyi izle: yeşil alana girdiği anda dokun. Acele etme; iğne her turda yeniden gelir. Sağanakta adım atma.'])),
  pano:'Kim için üç kanıt: sandıktaki iz (kırmızı cam), vapur defteri ve tanığın duyduğu fısıltı. Neden için bekçinin defteri, beratın el kopyası ve kesik not. Nerede için ışığın mesajı ve görünmez satır. Kaptan Rüstem, koleksiyoncu ve gece ışığı yanıltabilir.'},
 actions:{kat:climbTo,step,an:anTap,anc:anChk,es:esTap,tr:trTap,ik:isTap,irep:()=>isPlay(),sy:syTap,
  hideout:()=>climbTo('__h'),talk:b=>K.talk(+b,T),ask:b=>K.ask(b,T)}
});
})();
