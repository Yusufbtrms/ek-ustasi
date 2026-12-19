// Suç dosyaları (Usta 6–10) için ortak mekanikler. Her istasyon bir fabrika: {key,gen,fresh,scene,acts,hint}.
// Z.wire(def,[istasyonlar]) bunları vakaya bağlar. Veri o[key], durum st[key] içinde durur.
(()=>{
const E=EK,K=E.kit,rng=K.rng,S=()=>E.S,P=()=>E.P,U=EK.usta;
const {INK,PARCH,GOLD,OX,TEAL}=U;
const Z=EK.suc={};
const back=U.back,tile=U.tile,SKY=`<rect width="600" height="800" fill="url(#sky)"/>`;
const fo=(x,y,w,h,html,st='')=>`<foreignObject x="${x}" y="${y}" width="${w}" height="${h}"><div xmlns="http://www.w3.org/1999/xhtml" style="${st}">${html}</div></foreignObject>`;
Z.fo=fo;Z.SKY=SKY;
const T_=(s,f=17,c=PARCH,w=600)=>`font:${w} ${f}px/1.35 Inter,sans-serif;color:${c};text-align:center`;
const ST=k=>S().st[k];
const bad=(t,x,y)=>{U.bad(t,x,y);E.renderUI();E.panel()};
function fin(c){const s=S();if(s.done[c.key])return;s.done[c.key]=1;E.pts(100,300,300);const m=c.msg(P());if(c.frag)E.gain([c.frag],m);else{E.SFX.good();setTimeout(()=>E.toast(m),300)}if(c.card)E.card(c.card,1);E.render()}
const scene=(c,ui,panel)=>({dark:c.dark??.3,sky:c.sky,sound:c.sound||(()=>({drone:[98,146.8],ev:[['tick',3,6]]})),hid:c.hid||(()=>[]),art:c.art||(()=>SKY+`<rect x="24" y="132" width="552" height="610" rx="14" fill="#00000055" stroke="#ffffff22"/>`),ui:()=>S().done[c.key]?(c.doneUI?c.doneUI(P()):fo(70,300,460,200,c.done(P()),T_(0,20))):ui(),
 panel:()=>S().done[c.key]?`<h2>${c.title}</h2><p>${c.done(P())}</p><div class="row">${back}</div>`:panel()});
const hb=k=>E.hintBtn(k);
Z.wire=(def,list)=>{def.scenes=def.scenes||{};def.actions=def.actions||{};def.hints=def.hints||{};
 for(const x of list){if(x.scene)def.scenes[x.key]={...x.scene,...(def.scenes[x.key]||{})};Object.assign(def.actions,x.acts);if(x.hint)def.hints[x.key]=x.hint}
 const g=def.generate;def.generate=R=>{const o=g(R);list.forEach(x=>x.gen&&x.gen(R,o));return o};
 const f=def.freshState;def.freshState=o=>{const st=f(o);list.forEach(x=>{st[x.key]=x.fresh(o)});return st};return def};
// Tam sayı aralığı ve permütasyonlar
const perms=n=>{const out=[],a=rng(0,n),go=k=>{if(k===n){out.push([...a]);return}for(let i=k;i<n;i++){[a[k],a[i]]=[a[i],a[k]];go(k+1);[a[k],a[i]]=[a[i],a[k]]}};go(0);return out};

// =============== 1. El yazısı: yazım alışkanlığından yazarı bul ===============
const HB=[
 {n:'"de/da" bağlacını bitişik yazıyor',s:['{Ben de|Bende} o gece oradaydım.','{Sen de|Sende} biliyorsun, susmak zor.','Bu kez {yine de|yinede} sessiz kalma.','{Onlar da|Onlarda} her şeyi öğrenecek.','{Biz de|Bizde} artık yorulduk.']},
 {n:'"ki" bağlacını bitişik yazıyor',s:['{Biliyorum ki|Biliyorumki} kâğıt sende.','{Unutma ki|Unutmaki} her şeyi gördüm.','{Diyorlar ki|Diyorlarki} fener söndü.','{Öyle ki|Öyleki} kimse bir şey duymadı.','{Sanıyorlar ki|Sanıyorlarki} her şey bitti.']},
 {n:'"mı/mi" soru ekini bitişik yazıyor',s:['{Anladın mı|Anladınmı}?','O geceyi {hatırlıyor musun|hatırlıyormusun}?','Bedelini {ödeyecek misin|ödeyecekmisin}?','{Korkuyor musun|Korkuyormusun} yoksa?','Sırrın {güvende mi|güvendemi} sanıyorsun?']},
 {n:'özel adlarda kesme işareti kullanmıyor',s:["Parayı {Tuzla'daki|Tuzladaki} iskeleye bırak.","Cuma günü {Galata'ya|Galataya} gel.","Bunu {Nevra'ya|Nevraya} sor.","Zarfı {Ziya'nın|Ziyanın} eski odasına koy.","{Ankara'dan|Ankaradan} gelen trene bin."]},
 {n:'bazı kelimeleri yanlış yazıyor (herkez, yalnış, yanlız)',s:['Bunu {herkes|herkez} bilecek.','Tek bir {yanlış|yalnış} adım atma.','{Yalnız|Yanlız} gel.','{Kılavuz|Klavuz} arama, yolu sen bul.','Eski {şoför|şöför} her şeyi anlattı.']}];
const NEUT=['Sırrını biliyorum.','Fener yeniden yanacak.','Kimseye söyleme.','Saati gelince haber vereceğim.','Bu mektubu okuyunca yak.','Seni izliyorum.','Gece yarısını bekle.','Arşivin anahtarı artık bende.'];
const parse=(t,wrong)=>{const m=t.match(/^(.*)\{(.*)\|(.*)\}(.*)$/);const pre=m[1].split(' ').filter(Boolean),post=m[4],w=wrong?m[3]:m[2];
 const toks=pre.map(x=>({t:x}));const pm=post.match(/^(\S*)(.*)$/);toks.push({t:w+pm[1],e:wrong?1:0});pm[2].split(' ').filter(Boolean).forEach(x=>toks.push({t:x}));return toks};
Z.yazi=c=>{const k=c.key,two=c.two;
 const ui=()=>{const o=P()[k],st=ST(k);let u='';
  if(!st.ph){u+=`<rect x="40" y="138" width="520" height="520" rx="6" fill="${PARCH}" stroke="#8a6a4a" stroke-width="3"/><text x="300" y="176" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="19" fill="${OX}">${c.paper||'Mektup'}</text>`;
   const html=o.L.map((tk,j)=>tk.br?'<br/>':`<span data-k="${k}_w:${j}" style="cursor:pointer;padding:1px 2px;border-radius:4px;${st.f.includes(j)?'background:#c83a3a;color:#fff':''}">${tk.t}</span>`).join(' ');
   u+=fo(62,192,476,450,html,`font:21px/1.75 Georgia,serif;color:${INK}`);
   u+=`<text x="300" y="690" text-anchor="middle" font-family="Inter" font-weight="700" font-size="16" fill="${PARCH}">Bulunan yazım hatası: ${st.f.length}/${o.ne}</text>`;return u}
  u+=fo(40,136,520,60,`Mektuptaki hatalar: <b>${o.L.filter(t=>t.e).map(t=>t.t).join(', ')}</b>`,T_(0,16));
  o.S.forEach((sm,i)=>{const y=200+i*134,b=st.b.includes(i);u+=`<g data-k="${k}_s:${i}" style="cursor:pointer" opacity="${b?.4:1}"><rect x="40" y="${y}" width="520" height="122" rx="8" fill="${PARCH}" stroke="#8a6a4a" stroke-width="2"/><text x="56" y="${y+26}" font-family="Inter" font-weight="800" font-size="15" fill="${TEAL}">${c.names[i]} · ${sm.kind}</text>${fo(56,y+34,488,86,sm.toks.map(t=>t.t).join(' '),`font:italic 18px/1.4 Georgia,serif;color:${INK}`)}</g>`});return u};
 const panel=()=>{const st=ST(k),o=P()[k];return st.ph?`<h2>${c.title}</h2><p>Mektubu yazan, aynı hatayı kendi yazısında da yapıyor. Dört kuşkulunun elinden çıkmış yazılara bak: ${two?'<b>iki</b> alışkanlığı birden taşıyan':'aynı alışkanlığı taşıyan'} yazıya dokun.</p><div class="row">${hb(k)}${back}</div>`:
  `<h2>${c.title}</h2><p>${c.intro} Önce mektuptaki <b>yazım hatalarını</b> bul: hatalı kelimeye dokun. Doğru kelimeye dokunmak −${U.PEN}.</p><p class="muted">Bulunan: ${st.f.length}/${o.ne}</p><div class="row">${hb(k)}${back}</div>`};
 return {key:k,
  gen(R,o){const hs=R.shuffle(rng(0,HB.length)).slice(0,4);let cu;
   if(two){const a=hs[0],b=hs[1];cu=[a,b];const ow=[[],[],[],[]];ow[o.c]=[a,b];const rest=R.shuffle(rng(0,4).filter(i=>i!==o.c));ow[rest[0]]=[a];ow[rest[1]]=[b];ow[rest[2]]=[hs[2]];o[k]={own:ow}}
   else{const own=[0,1,2,3].map(i=>[hs[i]]);cu=own[o.c];o[k]={own}}
   const used=new Set();const pickS=h=>{const fr=HB[h].s.filter(x=>!used.has(x));const p=R.pick(fr.length?fr:HB[h].s);used.add(p);return p};
   let sent=[];cu.forEach(h=>{sent.push(parse(pickS(h),1));sent.push(parse(pickS(h),1))});
   const other=R.pick(rng(0,HB.length).filter(h=>!cu.includes(h)));sent.push(parse(pickS(other),0));
   R.shuffle(NEUT).slice(0,two?2:3).forEach(t=>sent.push(t.split(' ').map(x=>({t:x}))));sent=R.shuffle(sent);sent.push([{t:'—'},{t:c.sign||'Fenerci'}]);
   const L=[];sent.forEach((s,i)=>{s.forEach(t=>L.push(t))});o[k].L=L;o[k].ne=L.filter(t=>t.e).length;
   const KIND=c.kinds||['lonca tutanağı','alışveriş notu','bir mektup taslağı','defter sayfası'];
   o[k].S=o[k].own.map((hs2,i)=>{let toks=[];hs2.forEach(h=>toks=toks.concat(parse(pickS(h),1)));const n=R.pick(NEUT.filter(x=>!x.includes('Fenerci')));toks=toks.concat(n.split(' ').map(x=>({t:x})));
    const okc=rng(0,HB.length).filter(h=>!hs2.includes(h)&&!(two&&cu.includes(h))),okf=okc.filter(h=>HB[h].s.some(x=>!used.has(x)));const okh=R.pick(okf.length?okf:okc);toks=toks.concat(parse(pickS(okh),0));return {toks,kind:KIND[i%KIND.length]}})},
  fresh:()=>({ph:0,f:[],b:[]}),
  scene:scene(c,ui,panel),
  acts:{[k+'_w']:b=>{const s=S(),st=ST(k),o=P()[k],j=+b;if(s.done[k]||st.ph||st.f.includes(j))return;if(!o.L[j].e)return bad(`"${o.L[j].t}" doğru yazılmış. Bağlaçlara, soru ekine, kesme işaretine bak.`);
    st.f.push(j);E.SFX.good();if(st.f.length>=o.ne){st.ph=1;E.toast('Hataların hepsi bulundu. Şimdi kuşkulu yazılarla karşılaştır.');return E.render()}E.renderUI();E.panel()},
   [k+'_s']:b=>{const s=S(),st=ST(k),i=+b;if(s.done[k]||!st.ph)return;if(i!==P().c){st.b.includes(i)||st.b.push(i);return bad(two?'Bu yazıda alışkanlıkların yalnız biri var ya da hiçbiri yok.':'Bu yazıdaki hata mektuptakiyle aynı türden değil.')}fin(c)}},
  hint:o=>{const st=ST(k),d=o[k];if(!st.ph){const j=d.L.findIndex((t,i)=>t.e&&!st.f.includes(i));return `Hatalı kelime: "${d.L[j].t}".`}return `Mektubu yazan ${c.names[o.c]}: ${d.own[o.c].map(h=>HB[h].n).join(' ve ')}.`}}};

// =============== 2. Çapraz sorgu: ifadedeki çelişkiyi kanıtla yakala ===============
const FACT=[
 {id:'saat',v:['21.10','21.40','22.15','22.50','23.20'],s:v=>`Eve ${v} sularında döndüm.`,e:v=>`Kapıcı defteri: eve dönüş saati ${v}.`},
 {id:'hava',v:['yağmur yağıyordu','kar atıştırıyordu','hava açık ve ayazdı','yoğun sis vardı'],s:v=>`Dışarı çıktığımda ${v}.`,e:v=>`Rasathane kaydı: o gece ${v}.`},
 {id:'film',v:['"Kara Kuğu"','"Son Vapur"','"Gölgeler"','"Ay Işığı"'],s:v=>`Akşam sinemada ${v} filmini izledim.`,e:v=>`Sinema afişi: o gece yalnız ${v} oynadı.`},
 {id:'isik',v:['22.00','23.00','00.00','01.00'],s:v=>`Işığımı ${v} sularında söndürüp yattım.`,e:v=>`Bekçi: penceredeki ışık ${v} sularında söndü.`},
 {id:'kopek',v:['sessiz','havladı'],s:v=>v==='sessiz'?'Bahçedeki köpek bütün gece hiç havlamadı.':'Bahçedeki köpek bütün gece havladı durdu.',e:v=>v==='sessiz'?'Komşu: o gece mahalle sessizdi, köpek bile havlamadı.':'Komşu: köpeğin havlamasından sabaha kadar uyuyamadım.'},
 {id:'kapi',v:['kilitli','açık'],s:v=>v==='kilitli'?'Çıkarken kapıyı kilitledim, anahtar hep cebimdeydi.':'Çıkarken kapıyı açık bıraktım, kilitlemeye gerek görmedim.',e:v=>v==='kilitli'?'Çilingir: kapı kilitliydi, anahtarla açılmış.':'Çilingir: kapı hiç kilitlenmemiş, dil yuvasında toz var.'},
 {id:'arama',v:['21.30','22.30','23.30','00.30'],s:v=>`Santrale ${v} sularında bir kez bağlandım, o kadar.`,e:v=>`Santral defteri: bu hattan tek bağlantı ${v} sularında.`},
 {id:'gazete',v:['Akşam','Gece Postası','Haber','Yeni Sabah'],s:v=>`Kahvede ${v} gazetesini okuyordum.`,e:v=>`Kahveci: o gece elimde yalnız ${v} gazetesi vardı.`},
 {id:'tramvay',v:['22.05','22.35','23.05','23.35'],s:v=>`Son tramvaya ${v} sularında bindim.`,e:v=>`Tramvay idaresi: o gece son sefer ${v} sularında kalktı.`},
 {id:'yemek',v:["Balıkçı Hasan'ın meyhanesinde",'kardeşimin evinde','istasyon lokantasında','kendi evimde'],s:v=>`Akşam yemeğini ${v} yedim.`,e:v=>`Tanıklar: o akşam yemeğini ${v.replace('kardeşimin','kardeşinin').replace('kendi evimde','kendi evinde')} yemiş.`},
 {id:'kiyafet',v:[0,1,2,3],s:v=>`O gece ${['gri paltomu','kahverengi pardösümü','siyah kabanımı','lacivert ceketimi'][v]} giymiştim.`,e:v=>`Kapıcı: o gece üstünde ${['gri bir palto','kahverengi bir pardösü','siyah bir kaban','lacivert bir ceket'][v]} vardı.`},
 {id:'radyo',v:['bir fasıl konseri','radyo tiyatrosu','spor yayını','ajans haberleri'],s:v=>`Gece yarısına kadar radyoda ${v} dinledim.`,e:v=>`Radyo programı: o saatlerde yalnız ${v} vardı.`}];
const TIMEF=['saat','isik','arama','tramvay'];
Z.sorgu=c=>{const k=c.key;
 const ui=()=>{const o=P()[k],st=ST(k),r=o[Math.min(st.r,o.length-1)];let u=`<text x="300" y="158" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="18" fill="${GOLD}">${c.who(P(),st.r)} · ifade ${st.r+1}/${o.length}</text>`;
  r.st.forEach((x,i)=>{const y=172+i*60,on=st.sel===i;u+=`<g data-k="${k}_s:${i}" style="cursor:pointer"><rect x="30" y="${y}" width="540" height="52" rx="8" fill="${on?'#ffe9b0':PARCH}" stroke="${on?GOLD:'#8a6a4a'}" stroke-width="${on?3:1.5}"/>${fo(44,y+4,512,46,'"'+x.t+'"',`font:italic 16px/1.3 Georgia,serif;color:${INK};display:flex;align-items:center;height:44px`)}</g>`});
  u+=`<text x="300" y="496" text-anchor="middle" font-family="Inter" font-weight="800" font-size="15" fill="${PARCH}">Kanıtlar${st.sel!=null?' · çelişen kanıta dokun':''}</text>`;
  r.ev.forEach((x,i)=>{const X=30+(i%2)*275,Y=508+Math.floor(i/2)*122;u+=`<g data-k="${k}_e:${i}" style="cursor:pointer"><rect x="${X}" y="${Y}" width="265" height="112" rx="8" fill="#1c2430" stroke="${st.sel!=null?GOLD:'#5a6a7a'}" stroke-width="2"/>${fo(X+10,Y+6,245,100,x.t,`font:600 15px/1.3 Inter,sans-serif;color:${PARCH}`)}</g>`});return u};
 const panel=()=>`<h2>${c.title}</h2><p>${c.intro} İfadede <b>bir cümle</b> kanıtlardan biriyle çelişiyor. Önce cümleye, sonra onu çürüten kanıta dokun. Yanlış itiraz −${U.PEN}.</p><div class="row">${hb(k)}${back}</div>`;
 return {key:k,
  gen(R,o){o[k]=rng(0,c.rounds||2).map(()=>{const F=R.shuffle([R.pick(FACT.filter(f=>TIMEF.includes(f.id))),...R.shuffle(FACT.filter(f=>!TIMEF.includes(f.id))).slice(0,5)]),val=f=>R.pick(f.v);const [cf,a1,a2,e1,s1,s2]=F;
   const cv=val(cf),cl=R.pick(cf.v.filter(x=>x!==cv));const v1=val(a1),v2=val(a2);
   const st=R.shuffle([{t:cf.s(cl),c:1},{t:a1.s(v1)},{t:a2.s(v2)},{t:s1.s(val(s1))},{t:s2.s(val(s2))}]);
   const ev=R.shuffle([{t:cf.e(cv),c:1},{t:a1.e(v1)},{t:a2.e(v2)},{t:e1.e(val(e1))}]);return {st,ev,a:[st.findIndex(x=>x.c),ev.findIndex(x=>x.c)]}})},
  fresh:()=>({r:0,sel:null}),
  scene:scene(c,ui,panel),
  acts:{[k+'_s']:b=>{const st=ST(k);if(S().done[k])return;st.sel=st.sel===+b?null:+b;E.SFX.click();E.renderUI()},
   [k+'_e']:b=>{const s=S(),st=ST(k),o=P()[k];if(s.done[k])return;if(st.sel==null){E.toast('Önce ifadeden bir cümle seç.');return}const r=o[st.r];
    if(st.sel!==r.a[0]||+b!==r.a[1]){st.sel=null;return bad(st.sel!==r.a[0]?'Bu cümle kanıtlarla çelişmiyor. Her cümlenin kanıtlarda bir karşılığı var mı, bak.':'Bu kanıt o cümleyi çürütmüyor.')}
    st.sel=null;st.r++;E.SFX.stamp();if(st.r>=o.length)return fin(c);E.toast(c.reveal?c.reveal(P(),st.r-1):'İtiraz kabul edildi! Sıradaki ifade.');E.render()}},
  hint:o=>{const st=ST(k),r=o[k][Math.min(st.r,o[k].length-1)];return `Çelişen cümle: "${r.st[r.a[0]].t}" Kanıt: "${r.ev[r.a[1]].t}"`}}};

// =============== 3. Şifre çarkı ===============
const AB='ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ',NA=AB.length;
const shiftW=(w,s)=>[...w].map(ch=>{const i=AB.indexOf(ch);return i<0?ch:AB[((i+s)%NA+NA)%NA]}).join('');
Z.sifre=c=>{const k=c.key,art=c.mode==='artan';
 const dec=(sh)=>P()[k].enc.split(' ').map((w,i)=>shiftW(w,-(sh+(art?i:0)))).join(' ');
 const ui=()=>{const o=P()[k],st=ST(k);let u=`<rect x="40" y="140" width="520" height="130" rx="8" fill="${PARCH}" stroke="#8a6a4a" stroke-width="2"/><text x="300" y="166" text-anchor="middle" font-family="Inter" font-weight="800" font-size="14" fill="${OX}">${c.paper||'ŞİFRELİ NOT'}</text>`;
  u+=fo(56,172,488,96,o.enc,`font:700 20px/1.4 'Courier New',monospace;color:${INK};text-align:center;letter-spacing:2px`);
  if(!st.ok){const cx=300,cy=420,R1=118,R2=86;u+=`<circle cx="${cx}" cy="${cy}" r="${R1+16}" fill="#2a2018" stroke="${GOLD}" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="${R2+14}" fill="#3a2e22" stroke="#8a6a4a"/>`;
   [...AB].forEach((ch,i)=>{const a=i/NA*Math.PI*2-Math.PI/2;u+=`<text x="${(cx+Math.cos(a)*R1).toFixed(1)}" y="${(cy+Math.sin(a)*R1+6).toFixed(1)}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="15" fill="${PARCH}">${ch}</text>`;
    const b=((i-st.sh)%NA+NA)%NA;u+=`<text x="${(cx+Math.cos(a)*R2).toFixed(1)}" y="${(cy+Math.sin(a)*R2+6).toFixed(1)}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="14" fill="${i===0?GOLD:'#c8b898'}">${AB[b]}</text>`});
   u+=`<text x="${cx}" y="${cy+6}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="20" fill="${GOLD}">${st.sh}</text>`;
   u+=tile(40,380,80,80,'‹',{k:k+'_r:-1',fs:40,ff:'Inter'})+tile(480,380,80,80,'›',{k:k+'_r:1',fs:40,ff:'Inter'});
   u+=`<text x="300" y="582" text-anchor="middle" font-family="Inter" font-weight="700" font-size="14" fill="${PARCH}">Çarkla çözülmüş hâli${art?' (her kelimede kaydırma bir artar)':''}:</text>`;
   u+=fo(40,590,520,80,dec(st.sh),`font:700 18px/1.35 'Courier New',monospace;color:#9ff3d0;text-align:center`);
   u+=tile(190,680,220,56,'Oku',{k:k+'_ok',fs:22,ff:'Inter'});return u}
  u+=fo(40,290,520,90,dec(o.k),`font:700 21px/1.4 'Courier New',monospace;color:#9ff3d0;text-align:center`);
  u+=fo(40,390,520,60,c.q,T_(0,19));c.opts(P()).forEach(([v,n],i)=>u+=tile(40+(i%2)*270,470+Math.floor(i/2)*84,250,68,n,{k:k+'_a:'+v,fs:18,ff:'Inter'}));return u};
 const panel=()=>`<h2>${c.title}</h2><p>${c.intro} Çarkı çevir: dış halkadaki harf, iç halkada görünen harfe çözülür. Okunur bir metin çıkınca <b>Oku</b>'ya bas.${art?' Dikkat: bu şifrede her kelimenin kaydırması bir öncekinden <b>bir fazla</b>.':''} Yanlış okuma −${U.PEN}.</p><div class="row">${hb(k)}${back}</div>`;
 return {key:k,
  gen(R,o){const m=c.msg(o);const kk=3+R.int(NA-6);o[k]={k:kk,enc:m.split(' ').map((w,i)=>shiftW(w,kk+(art?i:0))).join(' ')}},
  fresh:()=>({sh:0,ok:0}),scene:scene(c,ui,panel),
  acts:{[k+'_r']:b=>{const st=ST(k);if(st.ok)return;st.sh=((st.sh+ +b)%NA+NA)%NA;E.SFX.tone(700+st.sh*12,.05,'triangle',.03);E.renderUI()},
   [k+'_ok']:()=>{const st=ST(k);if(st.ok)return;if(st.sh!==P()[k].k)return bad('Bu metin okunmuyor. Çarkı çevirmeye devam et.');st.ok=1;E.SFX.good();E.renderUI();E.panel()},
   [k+'_a']:b=>{if(S().done[k])return;if(b!==String(c.ans(P())))return bad('Mesajı yeniden oku.');fin(c)}},
  hint:o=>{const st=ST(k);return st.ok?`Cevap: ${c.opts(o).find(x=>x[0]===String(c.ans(o)))[1]}.`:`Anahtar sayı ${o[k].k}. Çarkı ${o[k].k} konumuna getir.`}}};

// =============== 4. Olay sırası ===============
Z.sira=c=>{const k=c.key;
 const clueTxt=(q,L)=>({b:()=>`«${L[q[1]]}», «${L[q[2]]}» olayından önce oldu.`,p:()=>`«${L[q[1]]}» ${q[2]+1}. sırada.`,nf:()=>`«${L[q[1]]}» ilk olay değil.`,nl:()=>`«${L[q[1]]}» son olay değil.`,
  ad:()=>`«${L[q[1]]}» ile «${L[q[2]]}» art arda oldu (hangisi önce, bilinmiyor).`,g:()=>`«${L[q[1]]}» ile «${L[q[2]]}» arasında tam bir olay var.`})[q[0]]();
 const ok=(q,pos,n)=>q[0]==='b'?pos[q[1]]<pos[q[2]]:q[0]==='p'?pos[q[1]]===q[2]:q[0]==='nf'?pos[q[1]]!==0:q[0]==='nl'?pos[q[1]]!==n-1:q[0]==='ad'?Math.abs(pos[q[1]]-pos[q[2]])===1:Math.abs(pos[q[1]]-pos[q[2]])===2;
 const ui=()=>{const o=P()[k],st=ST(k),n=o.L.length,h=n>6?54:62;let u=`<text x="160" y="152" text-anchor="middle" font-family="Inter" font-weight="800" font-size="14" fill="${PARCH}">Olaylar</text><text x="440" y="152" text-anchor="middle" font-family="Inter" font-weight="800" font-size="14" fill="${PARCH}">Senin sıran</text>`;
  o.D.forEach((e,i)=>{const used=st.seq.includes(e),y=162+i*h;u+=`<g ${used?'opacity=".3"':`data-k="${k}_t:${e}" style="cursor:pointer"`}><rect x="26" y="${y}" width="268" height="${h-8}" rx="8" fill="${PARCH}" stroke="#8a6a4a"/>${fo(34,y+2,252,h-12,o.L[e],`font:700 14px/1.2 Inter,sans-serif;color:${INK};display:flex;align-items:center;justify-content:center;text-align:center;height:${h-12}px`)}</g>`});
  for(let i=0;i<n;i++){const y=162+i*h,e=st.seq[i];u+=`<g ${e!=null?`data-k="${k}_x:${i}" style="cursor:pointer"`:''}><rect x="306" y="${y}" width="268" height="${h-8}" rx="8" fill="${e!=null?'#e8f0d8':'#ffffff10'}" stroke="${e!=null?TEAL:'#ffffff44'}" stroke-dasharray="${e!=null?'':'5 5'}"/><text x="322" y="${y+h/2+2}" font-family="Inter" font-weight="900" font-size="16" fill="${e!=null?TEAL:'#ffffff66'}">${i+1}</text>${e!=null?fo(340,y+2,228,h-12,o.L[e],`font:700 14px/1.2 Inter,sans-serif;color:${INK};display:flex;align-items:center;height:${h-12}px`):''}</g>`}
  if(st.seq.length===n)u+=tile(190,170+n*h,220,56,'Kontrol et',{k:k+'_ok',fs:20,ff:'Inter'});return u};
 const panel=()=>{const o=P()[k];return `<h2>${c.title}</h2><p>${c.intro} Olaylara doğru sırayla dokun; sağdaki bir olaya dokunursan o ve sonrası geri alınır. Yanlış sıra −${U.PEN}.</p><ol class="clues">${o.Q.map(q=>`<li>${clueTxt(q,o.L)}</li>`).join('')}</ol><div class="row">${hb(k)}${back}</div>`};
 return {key:k,
  gen(R,o){const L=c.events(o),n=L.length,PP=perms(n);let best=null,best0=null;
   for(let at=0;at<40&&!best;at++){const ord=R.shuffle(rng(0,n)),pos=[];ord.forEach((e,i)=>pos[e]=i);const pool=[];
    for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(a!==b){if(pos[a]<pos[b])pool.push(['b',a,b]);if(a<b&&Math.abs(pos[a]-pos[b])===1)pool.push(['ad',a,b]);if(a<b&&Math.abs(pos[a]-pos[b])===2)pool.push(['g',a,b])}
    for(let a=0;a<n;a++){if(pos[a])pool.push(['nf',a]);if(pos[a]<n-1)pool.push(['nl',a])}
    const sp=R.pick(rng(0,n));pool.push(['p',sp,pos[sp]]);
    let Q=[],cand=PP;const sh=R.shuffle(pool);let ps=0;
    for(const q of sh){if(cand.length===1)break;if(q[0]==='p'&&ps)continue;const nc=cand.filter(p=>{const ps2=[];p.forEach((e,i)=>ps2[e]=i);return ok(q,ps2,n)});if(nc.length<cand.length){Q.push(q);cand=nc;if(q[0]==='p')ps=1}}
    if(cand.length!==1)continue;
    for(let i=Q.length-1;i>=0;i--){const Q2=Q.filter((_,j)=>j!==i);const cnt=PP.filter(p=>{const ps2=[];p.forEach((e,j)=>ps2[e]=j);return Q2.every(q=>ok(q,ps2,n))}).length;if(cnt===1)Q=Q2}
    const cur={ord,Q:R.shuffle(Q)};if(Q.length<(c.minQ||0)&&at<39){best0=best0&&best0.Q.length>=Q.length?best0:cur;continue}best=cur}
   best=best||best0;
   o[k]={L,ord:best.ord,Q:best.Q,D:R.shuffle(rng(0,n))}},
  fresh:()=>({seq:[]}),scene:scene(c,ui,panel),
  acts:{[k+'_t']:b=>{const st=ST(k);if(S().done[k]||st.seq.includes(+b))return;st.seq.push(+b);E.SFX.click();E.renderUI()},
   [k+'_x']:b=>{const st=ST(k);if(S().done[k])return;st.seq=st.seq.slice(0,+b);E.SFX.page();E.renderUI()},
   [k+'_ok']:()=>{const st=ST(k),o=P()[k];if(S().done[k])return;const good=st.seq.filter((e,i)=>e===o.ord[i]).length;if(good===o.L.length)return fin(c);bad(`Sıra tutmuyor: ${good}/${o.L.length} olay doğru yerde. İpuçlarını tek tek dene.`)}},
  hint:o=>{const st=ST(k),d=o[k];const i=st.seq.findIndex((e,j)=>e!==d.ord[j]);const j=i<0?st.seq.length:i;return j>=d.L.length?'Sıra doğru: Kontrol et.':`${j+1}. olay: «${d.L[d.ord[j]]}».`}}};

// =============== 5. Sinematograf kaydı (kısa film) ===============
// Figürler sokağa girer; bazıları kapılardan içeri girer. Kayıt bitince sorular açılır. İlk izlemeler bedava, sonrası puan.
const HATS={fotr:'<path d="M-24 -110 H24 L20 -114 H-20Z M-14 -114 V-128 H14 V-114" fill="#120c08"/>',kasket:'<path d="M-16 -110 Q0 -128 16 -110 L26 -106 H-16Z" fill="#120c08"/>',bere:'<ellipse cx="2" cy="-114" rx="18" ry="8" fill="#120c08"/><circle cx="2" cy="-123" r="3" fill="#120c08"/>',topuz:'<circle cx="0" cy="-118" r="9" fill="#120c08"/>',yok:'',silindir:'<path d="M-22 -110 H22 V-113 H-22Z M-13 -113 V-138 H13 V-113" fill="#120c08"/>',kukuleta:'<path d="M-18 -96 Q-20 -126 0 -128 Q20 -126 18 -96 Q10 -116 0 -116 Q-10 -116 -18 -96Z" fill="#120c08"/>'};
const HATN={fotr:'fötr şapkalı',kasket:'kasketli',bere:'bereli',topuz:'saçı topuzlu',yok:'başı açık',silindir:'silindir şapkalı',kukuleta:'kukuletalı'};
const ITEM={bidon:'<g transform="translate(26,-40)"><rect x="-10" y="0" width="22" height="28" rx="3" fill="#120c08"/><path d="M-4 0 V-6 H6 V0" stroke="#120c08" stroke-width="3" fill="none"/></g>',canta:'<g transform="translate(26,-38)"><rect x="-12" y="0" width="26" height="18" rx="3" fill="#120c08"/><path d="M-4 0 Q1 -8 6 0" stroke="#120c08" stroke-width="3" fill="none"/></g>',
 paket:'<g transform="translate(26,-44)"><rect x="-13" y="0" width="26" height="22" fill="#120c08"/><path d="M0 0 V22 M-13 11 H13" stroke="#8a7458" stroke-width="2"/></g>',semsiye:'<g transform="translate(0,-150)"><path d="M-40 20 Q0 -18 40 20Z" fill="#120c08"/><path d="M0 18 V70" stroke="#120c08" stroke-width="3"/></g>',yok:'',
 fener:'<g transform="translate(28,-40)"><path d="M0 -10 V0" stroke="#120c08" stroke-width="3"/><rect x="-8" y="0" width="16" height="20" rx="3" fill="#ffd27a" stroke="#120c08" stroke-width="3"/></g>'};
const ITN={bidon:'bidon',canta:'çanta',paket:'paket',semsiye:'şemsiye',yok:'hiçbir şey',fener:'fener'};
const ITC={bidon:'bidon taşıyan',canta:'çanta taşıyan',paket:'paket taşıyan',semsiye:'şemsiyeli',yok:'eli boş',fener:'fener taşıyan'};
const figSvg=(x,y,a,al=1,bob=0)=>`<g transform="translate(${x.toFixed(1)},${(y+bob).toFixed(1)}) scale(.62)" opacity="${al.toFixed(2)}"><path d="M-26 0 Q-32 -60 -14 -84 Q0 -94 14 -84 Q32 -60 26 0Z" fill="#120c08"/><circle cx="0" cy="-100" r="15" fill="#120c08"/>${HATS[a.hat]||''}${a.cane?'<path d="M-24 -44 L-34 0" stroke="#120c08" stroke-width="4"/>':''}${ITEM[a.it]||''}</g>`;
const hm=m=>{const h=Math.floor(m/60)%24,mm=m%60;return `${String(h).padStart(2,'0')}.${String(mm).padStart(2,'0')}`};
Z.film=c=>{const k=c.key,DX=[150,300,450],SY=640;let raf=0;
 const frame=(o,t)=>{const D=o.dur;let g='';const fm=t/D*o.len;
  o.F.forEach(f=>{const a=fm-f.t0;if(a<0)return;const L=f.dir<0?-40:640;let x,y=SY,al=1;
   if(f.door>=0){const tx=DX[f.door];if(a<4){x=L+(tx-L)*a/4}else if(a<5.2){x=tx;y=SY-(a-4)*30;al=1-(a-4)/1.2}else return}
   else{if(a>7)return;x=L+((f.dir<0?640:-40)-L)*a/7}
   g+=figSvg(x,y,f.a,Math.max(0,al),Math.abs(Math.sin(a*6))*-4)});
  const cm=o.T0+fm,ha=((cm/60)%12)/12*Math.PI*2,ma=(cm%60)/60*Math.PI*2;
  g+=`<g transform="translate(300,236)"><circle r="30" fill="#e8d8b0" stroke="#120c08" stroke-width="4"/>${rng(0,12).map(i=>`<path d="M${(Math.sin(i/12*6.283)*24).toFixed(1)} ${(-Math.cos(i/12*6.283)*24).toFixed(1)} L${(Math.sin(i/12*6.283)*28).toFixed(1)} ${(-Math.cos(i/12*6.283)*28).toFixed(1)}" stroke="#120c08" stroke-width="${i%3?1.5:3}"/>`).join('')}<path d="M0 0 L${(Math.sin(ha)*15).toFixed(1)} ${(-Math.cos(ha)*15).toFixed(1)}" stroke="#120c08" stroke-width="5" stroke-linecap="round"/><path d="M0 0 L${(Math.sin(ma)*24).toFixed(1)} ${(-Math.cos(ma)*24).toFixed(1)}" stroke="#120c08" stroke-width="3" stroke-linecap="round"/></g>`;
  for(let i=0;i<46;i++)g+=`<rect x="${(52+Math.random()*496).toFixed(0)}" y="${(148+Math.random()*510).toFixed(0)}" width="2" height="2" fill="${Math.random()<.5?'#000':'#fff'}" opacity="${(Math.random()*.5).toFixed(2)}"/>`;
  if(Math.random()<.35)g+=`<path d="M${(60+Math.random()*480).toFixed(0)} 148 V658" stroke="#fff" stroke-width="1" opacity=".35"/>`;
  g+=`<rect x="52" y="148" width="496" height="510" fill="#fff" opacity="${(Math.random()*.1).toFixed(2)}"/><text x="536" y="648" text-anchor="end" font-family="Courier New" font-size="13" fill="#e8d8b0">KARE ${String(Math.floor(t/41.7)).padStart(4,'0')}</text>`;return g};
 const street=o=>`<rect x="52" y="148" width="496" height="510" fill="#6a5a44"/><rect x="52" y="148" width="496" height="300" fill="#4a3e30"/>${DX.map((x,i)=>`<rect x="${x-60}" y="300" width="120" height="240" fill="#3a3024" stroke="#120c08" stroke-width="3"/><rect x="${x-30}" y="420" width="60" height="120" fill="#120c08"/><rect x="${x-56}" y="304" width="112" height="30" fill="#d8c8a0"/><text x="${x}" y="325" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="14" fill="#120c08">${c.doors[i].n.toLocaleUpperCase('tr')}</text>`).join('')}<rect x="52" y="540" width="496" height="118" fill="#8a7658"/><path d="M52 560 H548" stroke="#5a4a38" stroke-width="2"/><path d="M90 540 V400 M90 400 Q90 388 100 388" stroke="#120c08" stroke-width="5" fill="none"/><circle cx="102" cy="392" r="10" fill="#f0e0b0" opacity=".85"/>`;
 const run=()=>{cancelAnimationFrame(raf);const o=P()[k],t0=performance.now();const step=now=>{const t=now-t0,g=document.getElementById('flm');if(!g||S().scene!==k){ST(k).pl=0;return}
   if(t>=o.dur){g.innerHTML=frame(o,o.dur-1);const st=ST(k);st.pl=0;st.n++;E.renderUI();E.panel();return}g.innerHTML=frame(o,t);raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)};
 const ui=()=>{const o=P()[k],st=ST(k);let u=`<rect x="40" y="138" width="520" height="530" rx="6" fill="#0c0806" stroke="#3a3024" stroke-width="4"/>${rng(0,12).map(i=>`<rect x="44" y="${150+i*43}" width="6" height="22" rx="2" fill="#2a2018"/><rect x="550" y="${150+i*43}" width="6" height="22" rx="2" fill="#2a2018"/>`).join('')}<g style="filter:sepia(.6)">${street(o)}<g id="flm">${st.n?frame(o,o.dur-1):''}</g></g>`;
  if(!st.pl&&!st.n)u+=`<g data-k="${k}_p" style="cursor:pointer"><rect x="52" y="148" width="496" height="510" fill="#000" opacity=".55"/><circle cx="300" cy="400" r="56" fill="${GOLD}"/><path d="M284 370 L326 400 L284 430Z" fill="${INK}"/><text x="300" y="500" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="20" fill="${PARCH}">Kaydı oynat</text></g>`;
  if(st.n&&!st.pl){const Q=o.Q[st.q];if(Q){u+=`<rect x="52" y="148" width="496" height="510" fill="#0c0806" opacity=".92"/>`+fo(70,176,460,120,`<b style="color:${GOLD}">Soru ${st.q+1}/${o.Q.length}</b><br/>${Q.t}`,T_(0,19));Q.o.forEach((x,i)=>u+=tile(70+(i%2)*240,316+Math.floor(i/2)*78,220,62,x,{k:`${k}_a:${i}`,fs:17,ff:'Inter'}))}}
  return u};
 const panel=()=>{const st=ST(k),o=P()[k];const fr=c.free??2,left=Math.max(0,fr-st.n);return `<h2>${c.title}</h2><p>${c.intro} Kayıt yalnız ${Math.round(o.dur/1000)} saniye. Kim, ne taşıyordu, hangi kapıya girdi, saat kaçtı: <b>hepsine dikkat et</b>. Sorular kayıt bitince açılır; yanlış cevap −${U.PEN}.</p><p class="muted">${st.n?`İzlendi: ${st.n} kez. `:''}${left?`Bedava izleme hakkı: ${left}.`:`Yeniden izlemek −${U.PEN}.`}</p><div class="row">${st.n&&!st.pl?`<button class="btn amb" data-k="${k}_p">Yeniden izle${left?'':` (−${U.PEN})`}</button>`:''}${hb(k)}${back}</div>`};
 return {key:k,
  gen(R,o){const n=c.n||5,ki=c.item,att=c.att(o);const hats=['fotr','kasket','bere','topuz','yok',...(c.silindir?['silindir']:[])],its=['canta','paket','semsiye','yok','yok'].filter(x=>x!==ki);
   for(let tries=0;tries<200;tries++){const F=[];const slots=R.shuffle(rng(0,n));const cs=1+R.int(n-2);
    for(let i=0;i<n;i++){const isC=i===cs;F.push({t0:2+i*5-(R.int(2)),door:isC?c.door:(R.int(4)?R.int(3):-1),dir:R.int(2)?1:-1,a:isC?{...att,it:ki}:{hat:R.pick(hats),cane:!R.int(4),it:R.pick(its)}})}
    // giriş anı (dakika) = t0+4
    const doorF=F.filter(f=>f.door>=0);if(doorF.length<3||F.filter(f=>f.door<0).length<1)continue;
    o[k]={F,len:n*5+4,dur:(n*5+4)*560,T0:c.t0||(22*60+40+R.int(4)*5)};const d=o[k],C=F[cs],at=m=>hm(d.T0+m);
    const qs=[];const ent=Math.round(C.t0+4);
    qs.push({t:`${ITC[ki]==='bidon taşıyan'?'Bidon taşıyan':'Elinde '+ITN[ki]+' olan'} kişi hangi kapıdan girdi?`,o:[...c.doors.map(x=>x.n),'Hiçbirine'],a:c.door});
    const tt=[ent,ent-5,ent+5,ent-10].map(m=>at(Math.round(m)));const tsh=R.shuffle(tt);qs.push({t:`O kişi içeri girerken duvardaki saat kaçı gösteriyordu?`,o:tsh,a:tsh.indexOf(tt[0])});
    const nh=F.filter(f=>f.a.hat!=='yok'&&f.a.hat!=='topuz').length;const hs=R.shuffle([...new Set([nh,nh+1,nh-1,nh+2].filter(x=>x>=0))]).slice(0,4);if(!hs.includes(nh))hs[0]=nh;qs.push({t:'Kayıtta kaç kişinin başında şapka, kasket ya da bere vardı?',o:hs.map(String),a:hs.indexOf(nh)});
    const od=R.pick([0,1,2].filter(d2=>F.some(f=>f.door===d2)));const first=F.filter(f=>f.door===od).sort((a,b)=>a.t0-b.t0)[0];const io=['bidon','canta','paket','semsiye','yok'].filter(x=>x===ki||x!=='bidon'||ki==='bidon');qs.push({t:`${c.doors[od].n} kapısından ilk giren kişinin elinde ne vardı?`,o:io.map(x=>ITN[x][0].toLocaleUpperCase('tr')+ITN[x].slice(1)),a:io.indexOf(first.a.it)});
    qs.push({t:`${ki==='bidon'?'Bidonlu':'Elinde '+ITN[ki]+' olan'} kişi sokağa hangi taraftan girdi?`,o:['Soldan','Sağdan'],a:C.dir>0?1:0});
    const pass=F.filter(f=>f.door<0).length;const ps=R.shuffle([...new Set([pass,pass+1,Math.max(0,pass-1),pass+2])]);qs.push({t:'Hiçbir kapıya girmeden sokaktan geçip giden kaç kişi vardı?',o:ps.map(String),a:ps.indexOf(pass)});
    d.Q=[qs[0],qs[1],...R.shuffle(qs.slice(2)).slice(0,(c.nq||3)-2)];break}},
  fresh:()=>({n:0,pl:0,q:0}),
  scene:{...scene(c,ui,panel),sound:c.sound||(()=>({ev:[['tick',.18,.22]]}))},
  acts:{[k+'_p']:()=>{const st=ST(k);if(st.pl||S().done[k])return;const fr=c.free??2;if(st.n>=fr)E.pts(-U.PEN,300,400);st.pl=1;E.SFX.click();E.renderUI();E.panel();run()},
   [k+'_a']:b=>{const st=ST(k),o=P()[k];if(S().done[k]||st.pl)return;const Q=o.Q[st.q];if(+b!==Q.a)return bad('Kayıtta öyle değildi. Gerekirse yeniden izle.');st.q++;E.SFX.good();if(st.q>=o.Q.length)return fin(c);E.renderUI()}},
  hint:o=>{const st=ST(k),Q=o[k].Q[Math.min(st.q,o[k].Q.length-1)];return `Cevap: ${Q.o[Q.a]}.`}}};
Z.ATTD=a=>`${HATN[a.hat]}${a.cane?', bastonlu':''}`;Z.HATS=HATS;Z.figSvg=figSvg;

// =============== 6. Mantık ızgarası: kim nerede ===============
Z.izgara=c=>{const k=c.key;
 const txt=(q,o)=>{const N=c.names(o),G=c.gen_(o),Rm=c.rooms(o);return ({n:()=>`${N[q[1]]} ${Rm[q[2]].l} değildi.`,e:()=>`${N[q[1]]} o saatte ya ${Rm[q[2]].l} ya da ${Rm[q[3]].l} bulunuyordu.`,d:()=>`${N[q[1]]} ${Rm[q[2]].l} bulunuyordu.`,
  a:()=>`${G[q[1]]} bulunduğu yer, ${G[q[2]]} bulunduğu yerin hemen yanındaydı.`,l:()=>`${G[q[1]]} bulunduğu yer, ${G[q[2]]} bulunduğu yerin solundaydı (bitişik olmayabilir).`,
  r:()=>`${Rm[q[1]].n}: orada ne ${N[q[2]]} ne de ${N[q[3]]} vardı.`})[q[0]]()};
 const ok=(q,p)=>q[0]==='n'?p[q[1]]!==q[2]:q[0]==='e'?(p[q[1]]===q[2]||p[q[1]]===q[3]):q[0]==='d'?p[q[1]]===q[2]:q[0]==='a'?Math.abs(p[q[1]]-p[q[2]])===1:q[0]==='l'?p[q[1]]<p[q[2]]:(p[q[2]]!==q[1]&&p[q[3]]!==q[1]);
 const ui=()=>{const o=P()[k],st=ST(k),Rm=c.rooms(P()),N=c.names(P()),n=Rm.length,cw=n>4?78:94,x0=600-24-cw*n;let u='';
  Rm.forEach((r,j)=>{const x=x0+j*cw;u+=`<rect x="${x+2}" y="140" width="${cw-4}" height="74" rx="6" fill="#2a2420" stroke="${j===o.tr?OX:'#8a6a4a'}" stroke-width="${j===o.tr?3:1.5}"/>${fo(x+4,142,cw-8,70,`<b>${j+1}</b><br/>${r.n}`,`font:700 11.5px/1.15 Inter,sans-serif;color:${PARCH};text-align:center`)}`});
  u+=`<text x="${x0-10}" y="232" text-anchor="end" font-family="Inter" font-size="12" fill="#c8b898">soldan sağa sıralı ›</text>`;
  N.forEach((nm,i)=>{const y=246+i*(cw-6);u+=`<text x="${x0-10}" y="${y+cw/2}" text-anchor="end" font-family="Inter" font-weight="800" font-size="16" fill="${PARCH}">${nm}</text>`;
   for(let j=0;j<n;j++){const v=st.g[i*n+j],x=x0+j*cw;u+=`<g data-k="${k}_c:${i*n+j}" style="cursor:pointer"><rect x="${x+2}" y="${y}" width="${cw-4}" height="${cw-10}" rx="6" fill="${v===2?'#d8ecd8':v===1?'#3a2020':PARCH}" stroke="#8a6a4a"/>${v?`<text x="${x+cw/2}" y="${y+cw/2+6}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="26" fill="${v===2?TEAL:'#e88a7a'}">${v===2?'✓':'✗'}</text>`:''}</g>`}});
  const yb=246+N.length*(cw-6)+10;u+=tile(150,yb,300,54,'Kontrol et',{k:k+'_ok',fs:20,ff:'Inter'});return u};
 const panel=()=>{const o=P()[k];return `<h2>${c.title}</h2><p>${c.intro} Her kişi bir yerde, her yerde bir kişi vardı. Kutulara dokun: boş → ✗ → ✓. Her satırda bir ✓ olunca <b>Kontrol et</b>. Yanlış −${U.PEN}.</p><ol class="clues">${o.Q.map(q=>`<li>${txt(q,P())}</li>`).join('')}</ol><div class="row">${hb(k)}${back}</div>`};
 return {key:k,
  gen(R,o){const n=c.rooms(o).length,tr=c.target(o),who=c.culprit(o),PP=perms(n).filter(p=>p[who]===tr);const all=perms(n);let res=null,last=null;
   for(let at=0;at<60&&!res;at++){const p=R.pick(PP),pool=[];
    for(let a=0;a<n;a++){for(let r=0;r<n;r++)if(p[a]!==r){pool.push(['n',a,r]);const r2=R.pick(rng(0,n).filter(x=>x!==r&&x!==p[a]));if(R.int(2))pool.push(['e',a,p[a],r]);else pool.push(['e',a,r,p[a]])}
     for(let b=0;b<n;b++)if(a!==b){if(Math.abs(p[a]-p[b])===1&&a<b)pool.push(['a',a,b]);if(p[a]<p[b])pool.push(['l',a,b])}}
    for(let r=0;r<n;r++){const no=rng(0,n).filter(a=>p[a]!==r);if(no.length>=2){const [x,y]=R.shuffle(no);pool.push(['r',r,x,y])}}
    let Q=[],cand=all;const sh0=R.shuffle(pool);const sh=sh0;
    for(const q of sh){if(cand.length===1)break;const nc=cand.filter(pp=>ok(q,pp));if(nc.length<cand.length){Q.push(q);cand=nc}}
    if(cand.length!==1)continue;for(let i=Q.length-1;i>=0;i--){const Q2=Q.filter((_,j)=>j!==i);if(all.filter(pp=>Q2.every(q=>ok(q,pp))).length===1)Q=Q2}
    const cur={p,Q:R.shuffle(Q),tr};if(Q.length<(c.minQ||4)){last=last||cur;continue}res=cur}
   o[k]=res||last},
  fresh:o=>({g:Array(c.rooms(o).length**2).fill(0)}),scene:scene(c,ui,panel),
  acts:{[k+'_c']:b=>{const st=ST(k);if(S().done[k])return;st.g[+b]=(st.g[+b]+1)%3;E.SFX.click();E.renderUI()},
   [k+'_ok']:()=>{const st=ST(k),o=P()[k],n=o.p.length;if(S().done[k])return;const pick=rng(0,n).map(i=>{const r=rng(0,n).filter(j=>st.g[i*n+j]===2);return r.length===1?r[0]:-1});
    if(pick.includes(-1))return void E.toast('Her satırda tam bir ✓ olmalı.');if(pick.every((r,i)=>r===o.p[i]))return fin(c);bad(`${pick.filter((r,i)=>r===o.p[i]).length}/${n} kişi doğru yerde. İpuçlarını yeniden dene.`)}},
  hint:o=>{const st=ST(k),d=o[k],n=d.p.length,N=c.names(o),Rm=c.rooms(o);const i=rng(0,n).find(i=>st.g[i*n+d.p[i]]!==2);if(i==null)return 'Hepsi doğru: Kontrol et.';for(let j=0;j<n;j++)st.g[i*n+j]=j===d.p[i]?2:1;E.renderUI();return `${N[i]}: ${Rm[d.p[i]].n} (işaretlendi).`}}};

// =============== 7. Fotoğraf farkları ===============
const OB={
 saat:(x,y,v)=>`<g transform="translate(${x},${y})"><circle r="20" fill="#e8d8b0" stroke="#2a2018" stroke-width="3"/><path d="M0 0 V-14 M0 0 ${v?'H10':'L-9 7'}" stroke="#2a2018" stroke-width="3"/></g>`,
 vazo:(x,y,v)=>`<g transform="translate(${x},${y})"><path d="M-10 18 Q-18 0 -8 -10 V-18 H8 V-10 Q18 0 10 18Z" fill="${v?'#6a8a9a':'#9a5a4a'}"/>${v?'':'<path d="M0 -18 Q-8 -34 -14 -30 M0 -18 Q8 -36 14 -30" stroke="#4a6a3a" stroke-width="3" fill="none"/>'}</g>`,
 kitap:(x,y,v)=>`<g transform="translate(${x},${y})">${[0,1,2].map(i=>`<rect x="${-18+i*12}" y="${-20+(v&&i===1?6:0)}" width="10" height="${v&&i===1?34:40}" fill="${['#6a3a2a','#2a4a6a','#4a5a2a'][i]}"/>`).join('')}</g>`,
 sise:(x,y,v)=>`<g transform="translate(${x},${y})"><path d="M-8 20 V-4 Q-8 -10 -3 -12 V-22 H3 V-12 Q8 -10 8 -4 V20Z" fill="${v?'#3a7a4a':'#5a3a6a'}"/></g>`,
 cerceve:(x,y,v)=>`<g transform="translate(${x},${y}) rotate(${v?12:0})"><rect x="-20" y="-18" width="40" height="34" fill="#d8c8a0" stroke="#5a3a1a" stroke-width="4"/><circle cx="0" cy="-4" r="7" fill="#2a2018"/><path d="M-10 12 Q0 0 10 12" fill="#2a2018"/></g>`,
 mum:(x,y,v)=>`<g transform="translate(${x},${y})"><rect x="-6" y="-14" width="12" height="32" fill="#f0e8d0"/>${v?'':'<path d="M0 -16 Q-6 -24 0 -32 Q6 -24 0 -16Z" fill="#ffb03a"/>'}<rect x="-12" y="18" width="24" height="4" fill="#8a6a3a"/></g>`,
 anahtar:(x,y,v)=>`<g transform="translate(${x},${y}) rotate(${v?90:0})"><circle cx="-12" cy="0" r="8" fill="none" stroke="${GOLD}" stroke-width="4"/><path d="M-4 0 H20 M14 0 V8 M20 0 V6" stroke="${GOLD}" stroke-width="4"/></g>`,
 kutu:(x,y,v)=>`<g transform="translate(${x},${y})"><rect x="-20" y="-10" width="40" height="28" fill="#5a3a1a"/><path d="M-20 -10 ${v?'L-14 -26 H26 L20 -10':'H20'}" fill="#7a5a2a" stroke="#3a2010" stroke-width="2"/></g>`,
 kadeh:(x,y,v)=>`<g transform="translate(${x},${y})"><path d="M-12 -20 H12 Q12 0 0 4 Q-12 0 -12 -20Z" fill="${v?'#d8d0c0':'#8a1a2a'}" stroke="#c8c0b0" stroke-width="2"/><path d="M0 4 V18 M-9 18 H9" stroke="#c8c0b0" stroke-width="3"/></g>`,
 mektup:(x,y,v)=>`<g transform="translate(${x},${y}) rotate(${v?-15:0})"><rect x="-20" y="-13" width="40" height="26" fill="#f0e8d8" stroke="#8a7a6a"/><path d="M-20 -13 L0 2 L20 -13" fill="none" stroke="#8a7a6a"/>${v?'':`<circle cx="0" cy="2" r="5" fill="${OX}"/>`}</g>`,
 lamba:(x,y,v)=>`<g transform="translate(${x},${y})"><path d="M-14 -4 L-8 -22 H8 L14 -4Z" fill="${v?'#5a5a4a':'#f0d890'}"/><rect x="-2" y="-4" width="4" height="18" fill="#3a3020"/><rect x="-10" y="14" width="20" height="5" fill="#3a3020"/></g>`,
 sapka:(x,y,v)=>`<g transform="translate(${x},${y})"><path d="M-22 6 H22 L18 2 H-18Z M-12 2 V-14 H12 V2" fill="${v?'#6a4a2a':'#2a2a30'}"/></g>`};
const OBN={saat:'Duvar saati',vazo:'Vazo',kitap:'Kitaplar',sise:'Şişe',cerceve:'Çerçeve',mum:'Mum',anahtar:'Anahtar',kutu:'Kutu',kadeh:'Kadeh',mektup:'Mektup',lamba:'Lamba',sapka:'Şapka'};
const SL=rng(0,12).map(i=>[95+(i%4)*137,52+Math.floor(i/4)*76]);
Z.fark=c=>{const k=c.key,TOP=150,BOT=448;
 const pic=(o,y0,after,st)=>{let u=`<rect x="30" y="${y0}" width="540" height="260" rx="6" fill="#d8c8a8" stroke="#2a2018" stroke-width="6"/>${[0,1,2].map(r=>`<rect x="40" y="${y0+76+r*76}" width="520" height="6" fill="#6a4a2a"/>`).join('')}`;
  const L=after?o.after:o.before;L.forEach(([ob,s,v])=>u+=OB[ob](SL[s][0],y0+SL[s][1]+8,v));
  if(after)o.D.forEach((d,i)=>{if(st.f.includes(i))d.s.forEach(s=>u+=`<circle cx="${SL[s][0]}" cy="${y0+SL[s][1]+8}" r="32" fill="none" stroke="#e83a2a" stroke-width="4"/>`)});
  if(after)SL.forEach((p,s)=>u+=`<rect data-k="${k}_t:${s}" x="${p[0]-62}" y="${y0+p[1]-30}" width="124" height="72" fill="transparent" style="cursor:pointer"/>`);
  return u+`<text x="44" y="${y0+252}" font-family="Georgia" font-style="italic" font-size="14" fill="#2a2018">${after?c.after||'Bu sabah':c.before||'Dün akşam'}</text>`};
 const ui=()=>{const o=P()[k],st=ST(k);return pic(o,TOP,0,st)+pic(o,BOT-16,1,st)+`<text x="300" y="${BOT+268}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="15" fill="${PARCH}">Bulunan fark: ${st.f.length}/${o.D.length}</text>`};
 const panel=()=>{const st=ST(k),o=P()[k];return `<h2>${c.title}</h2><p>${c.intro} Alttaki fotoğrafta <b>${o.D.length} fark</b> var: eksilen, yer değiştiren ya da değişen eşyaya dokun. Boş yere dokunmak −${U.PEN}.</p>${st.f.length?`<p class="muted">${st.f.map(i=>o.D[i].t).join(' · ')}</p>`:''}<div class="row">${hb(k)}${back}</div>`};
 return {key:k,
  gen(R,o){const keyOb=c.keyOb,obs=R.shuffle(Object.keys(OB).filter(x=>x!==keyOb)).slice(0,8).concat([keyOb]);const slots=R.shuffle(rng(0,12));
   const before=obs.map((ob,i)=>[ob,slots[i],0]);const free=slots.slice(9);const nd=c.nd||5;const D=[];const after=before.map(x=>[...x]);
   const kd=after.find(x=>x[0]===keyOb);const kt=c.keyKind||'yok';
   const apply=(it,kind)=>{const ob=it[0];if(kind==='yok'){const s=it[1];it[1]=-1;D.push({s:[s],t:`${OBN[ob]} yok`,ob})}else if(kind==='tasi'){const s=it[1],ns=free.shift();it[1]=ns;D.push({s:[s,ns],t:`${OBN[ob]} yer değiştirmiş`,ob})}else{it[2]=1;D.push({s:[it[1]],t:`${OBN[ob]} değişmiş`,ob})}};
   apply(kd,kt);R.shuffle(after.filter(x=>x!==kd)).slice(0,nd-1).forEach(it=>apply(it,R.pick(free.length?['yok','tasi','degis','degis']:['yok','degis'])));
   o[k]={before,after:after.filter(x=>x[1]>=0),D:R.shuffle(D)}},
  fresh:()=>({f:[]}),scene:scene(c,ui,panel),
  acts:{[k+'_t']:b=>{const s=S(),st=ST(k),o=P()[k],sl=+b;if(s.done[k])return;const i=o.D.findIndex((d,j)=>d.s.includes(sl));if(i<0){E.SFX.bad();E.pts(-U.PEN,SL[sl][0],BOT+SL[sl][1]);return}if(st.f.includes(i))return;
    st.f.push(i);E.SFX.good();E.toast(o.D[i].t+'.');if(st.f.length>=o.D.length)return fin(c);E.renderUI();E.panel()}},
  hint:o=>{const st=ST(k),d=o[k].D.find((x,i)=>!st.f.includes(i));return d?`${d.t}.`:'Hepsi bulundu.'}}};

// =============== 8. Dizgi kasası: kök + ekleri doğru sırayla diz ===============
const WB=[['göz',['lük','çü','ler','imiz','den']],['kitap',['lık','lar','ımız','da']],['yol',['cu','luk','lar','ınız']],['ev',['siz','ler','e']],['iş',['çi','ler','in','ki']],['tuz',['luk','lar','dan']],['deniz',['ci','ler','imiz','e']],['bil',['gi','siz','lik','ten']],
 ['çiçek',['çi','ler','de','ki']],['fener',['ci','ler','in']],['arka',['daş','lık','lar','ımız']],['el',['çi','lik','ler','e']],['taş',['çı','lar','dan']],['kapı',['cı','lar','ın','ki']],['su',['suz','luk','tan']],['göz',['cü','ler','imiz','e']],['söz',['lük','ler','imiz','de']],['yaz',['ı','cı','lar','ın']]];
Z.dizgi=c=>{const k=c.key;
 const ui=()=>{const o=P()[k],st=ST(k),w=o[Math.min(st.w,o.length-1)];let u=`<text x="300" y="160" text-anchor="middle" font-family="Inter" font-weight="800" font-size="15" fill="${PARCH}">Kelime ${st.w+1}/${o.length}</text>`;
  u+=`<rect x="30" y="176" width="540" height="96" rx="8" fill="#1a1410" stroke="${GOLD}"/><text x="300" y="236" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="34" fill="${PARCH}">${w[0]}${st.seq.map(i=>'<tspan fill="#9ff3d0">'+w[2][i]+'</tspan>').join('')}</text>`;
  u+=tile(230,292,140,70,w[0],{fs:28,ff:'Georgia,serif',bg:'#e8dcc0'});
  w[2].forEach((p,i)=>{const used=st.seq.includes(i);u+=tile(40+(i%3)*180,390+Math.floor(i/3)*92,160,76,'-'+p,{k:used?'':k+'_p:'+i,fs:28,ff:'Georgia,serif',op:used?.3:1})});
  u+=tile(40,600,250,60,'Sil',{k:k+'_x',fs:20,ff:'Inter'})+tile(310,600,250,60,'Diz',{k:k+'_ok',fs:20,ff:'Inter',op:st.seq.length===w[2].length?1:.5});return u};
 const panel=()=>`<h2>${c.title}</h2><p>${c.intro} Kökün arkasına ekleri <b>doğru sırayla</b> diz: önce yapım ekleri, sonra çoğul, iyelik, hâl ekleri gelir. Yanlış dizgi −${U.PEN}.</p><div class="row">${hb(k)}${back}</div>`;
 return {key:k,
  gen(R,o){o[k]=R.shuffle(WB).slice(0,c.n||5).map(([r,sf])=>{let sh;do{sh=R.shuffle(rng(0,sf.length))}while(sh.every((x,i)=>x===i));return [r,sf,sh.map(i=>sf[i])]})},
  fresh:()=>({w:0,seq:[]}),scene:scene(c,ui,panel),
  acts:{[k+'_p']:b=>{const st=ST(k);if(S().done[k]||st.seq.includes(+b))return;st.seq.push(+b);E.SFX.click();E.renderUI()},[k+'_x']:()=>{ST(k).seq.pop();E.renderUI()},
   [k+'_ok']:()=>{const st=ST(k),o=P()[k],w=o[st.w];if(S().done[k]||st.seq.length<w[2].length)return;const got=st.seq.map(i=>w[2][i]).join('');if(got!==w[1].join('')){st.seq=[];return bad(`"${w[0]+got}" olmuyor. Yapım ekleri köke yakın durur; hâl eki en sonda.`)}
    st.w++;st.seq=[];E.SFX.good();E.toast(w[0]+w[1].join('')+' ✓');if(st.w>=o.length)return fin(c);E.renderUI()}},
  hint:o=>{const st=ST(k),w=o[k][Math.min(st.w,o[k].length-1)];return `Doğrusu: ${w[0]}-${w[1].join('-')}.`}}};

// =============== 9. Terazi: ağır (zehirli) kadehi en az tartıyla bul ===============
Z.tarti=c=>{const k=c.key,N=c.n||9,W=c.w||2;
 const ui=()=>{const o=P()[k],st=ST(k);const last=st.log[st.log.length-1],tl=last?last.r:0;let u=`<g transform="translate(300,250)"><path d="M0 70 V-30" stroke="${GOLD}" stroke-width="6"/><path d="M-60 80 H60" stroke="${GOLD}" stroke-width="8"/><g transform="rotate(${tl*-9})"><path d="M-170 -30 H170" stroke="${GOLD}" stroke-width="6"/><path d="M-170 -30 L-210 30 H-130Z M170 -30 L130 30 H210Z" fill="none" stroke="${GOLD}" stroke-width="3"/><path d="M-215 30 H-125 M125 30 H215" stroke="${GOLD}" stroke-width="6"/></g><circle cy="-30" r="8" fill="${GOLD}"/></g>`;
  u+=`<text x="300" y="368" text-anchor="middle" font-family="Inter" font-weight="800" font-size="15" fill="${PARCH}">Tartım: ${st.log.length}/${W} · sol ${st.as.filter(x=>x===1).length} · sağ ${st.as.filter(x=>x===2).length}</text>`;
  for(let i=0;i<N;i++){const x=72+(i%5)*114,y=420+Math.floor(i/5)*110,a=st.as[i];u+=`<g data-k="${k}_c:${i}" style="cursor:pointer"><rect x="${x-46}" y="${y-36}" width="92" height="96" rx="10" fill="${a===1?'#2a3a5a':a===2?'#5a2a3a':'#ffffff10'}" stroke="${a?GOLD:'#ffffff33'}"/><path d="M${x-14} ${y-22} H${x+14} Q${x+14} ${y+2} ${x} ${y+6} Q${x-14} ${y+2} ${x-14} ${y-22}Z" fill="#8a1a2a" stroke="#d8d0c0" stroke-width="2"/><path d="M${x} ${y+6} V${y+24} M${x-10} ${y+24} H${x+10}" stroke="#d8d0c0" stroke-width="3"/><text x="${x}" y="${y+50}" text-anchor="middle" font-family="Inter" font-weight="900" font-size="15" fill="${PARCH}">${i+1}${a===1?' · sol':a===2?' · sağ':''}</text></g>`}
  u+=tile(30,650,170,56,'Tart',{k:k+'_w',fs:20,ff:'Inter',op:st.log.length<W?1:.4})+tile(215,650,170,56,'Baştan',{k:k+'_r',fs:20,ff:'Inter'})+tile(400,650,170,56,'Seç…',{k:k+'_s',fs:20,ff:'Inter'});
  if(st.pick){u+=`<rect x="20" y="130" width="560" height="560" rx="14" fill="#0c0a10f0" stroke="${GOLD}"/><text x="300" y="190" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="22" fill="${PARCH}">Zehirli kadeh hangisi?</text>`;for(let i=0;i<N;i++)u+=tile(60+(i%3)*170,220+Math.floor(i/3)*120,140,100,String(i+1),{k:k+'_a:'+i,fs:40,ff:'Inter'});u+=tile(200,600,200,56,'Vazgeç',{k:k+'_s',fs:18,ff:'Inter'})}
  return u};
 const panel=()=>{const st=ST(k);return `<h2>${c.title}</h2><p>${c.intro} ${N} kadehten biri, içindeki zehir kristalleri yüzünden <b>biraz daha ağır</b>. Teraziyi yalnız <b>${W} kez</b> kullanabilirsin. Kadehe dokun: sol kefe → sağ kefe → dışarı. İki kefede eşit sayıda kadeh olmalı.</p>${st.log.length?`<p class="muted">${st.log.map((l,i)=>`${i+1}. tartım: sol [${l.L.map(x=>x+1).join(',')}] · sağ [${l.R.map(x=>x+1).join(',')}] → ${l.r>0?'sol ağır':l.r<0?'sağ ağır':'denge'}`).join('<br/>')}</p>`:''}<p class="muted">Yanlış kadeh ya da baştan başlamak −${U.PEN}.</p><div class="row">${hb(k)}${back}</div>`};
 return {key:k,
  gen(R,o){o[k]={h:R.int(N)}},fresh:()=>({as:Array(N).fill(0),log:[],pick:0}),scene:scene(c,ui,panel),
  acts:{[k+'_c']:b=>{const st=ST(k);if(S().done[k]||st.pick)return;st.as[+b]=(st.as[+b]+1)%3;E.SFX.click();E.renderUI()},
   [k+'_w']:()=>{const st=ST(k),h=P()[k].h;if(S().done[k]||st.pick)return;if(st.log.length>=W)return void E.toast('Tartı hakkın bitti. Seç ya da baştan başla.');const L=rng(0,N).filter(i=>st.as[i]===1),Rr=rng(0,N).filter(i=>st.as[i]===2);
    if(!L.length||L.length!==Rr.length)return void E.toast('İki kefede eşit sayıda kadeh olmalı.');const r=L.includes(h)?1:Rr.includes(h)?-1:0;st.log.push({L,R:Rr,r});st.as=Array(N).fill(0);E.SFX.tone(r?320:520,.3,'triangle',.06);E.renderUI();E.panel()},
   [k+'_r']:()=>{const st=ST(k);if(S().done[k]||!st.log.length)return;E.pts(-U.PEN,300,600);st.rs=(st.rs||0)+1;st.log=[];st.as=Array(N).fill(0);E.renderUI();E.panel()},
   [k+'_s']:()=>{const st=ST(k);if(S().done[k])return;st.pick=st.pick?0:1;E.SFX.click();E.renderUI()},
   [k+'_a']:b=>{const st=ST(k);if(S().done[k])return;st.pick=0;if(+b!==P()[k].h){st.rs=(st.rs||0)+1;st.log=[];st.as=Array(N).fill(0);return bad('O kadeh temiz çıktı. Tartılar sıfırlandı.')}fin(c)}},
  hint:o=>{const st=ST(k),h=o[k].h;let cand=rng(0,N);st.log.forEach(l=>{cand=cand.filter(i=>l.r>0?l.L.includes(i):l.r<0?l.R.includes(i):!l.L.includes(i)&&!l.R.includes(i))});
   if(cand.length===1)return `Zehirli kadeh ${cand[0]+1}.`;const g=Math.ceil(cand.length/3);return `Adaylar: ${cand.map(x=>x+1).join(', ')}. Bunları üçe böl: ${g} sola, ${g} sağa, kalanı dışarıda bırak. Terazi hangi grubu gösterirse aday o grup olur.`}}};

// =============== 10. Parmak izi: döndürülmüş izi sahibine eşle ===============
const rot=(g,r)=>{let a=g;for(let t=0;t<r;t++){const b=[];for(let y=0;y<5;y++)for(let x=0;x<5;x++)b[y*5+x]=a[(4-x)*5+y];a=b}return a};
const prt=(g,x,y,s,col='#2a2018')=>{let u=`<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="62" ry="74" fill="#f0e8d8" stroke="#8a7a6a" stroke-width="2"/>${[50,38,26,14].map(r=>`<ellipse cx="0" cy="0" rx="${r}" ry="${r*1.18}" fill="none" stroke="#d8c8b0" stroke-width="2"/>`).join('')}`;
 g.forEach((v,i)=>{if(v)u+=`<rect x="${-45+(i%5)*18}" y="${-45+Math.floor(i/5)*18}" width="15" height="15" rx="4" fill="${col}"/>`});return u+'</g>'};
Z.parmak=c=>{const k=c.key;
 const ui=()=>{const o=P()[k],st=ST(k),r=o.R[Math.min(st.r,o.R.length-1)];let u=`<text x="300" y="158" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="18" fill="${GOLD}">${c.objs[Math.min(st.r,2)]} · iz ${st.r+1}/${o.R.length}</text>`;
  u+=`<rect x="190" y="170" width="220" height="200" rx="10" fill="#1a1410" stroke="${GOLD}"/>`+prt(rot(o.G[r.w],r.r),300,270,1.15);
  c.names(P()).forEach((nm,i)=>{const x=40+(i%2)*270,y=394+Math.floor(i/2)*172,b=st.b.includes(st.r+':'+i);u+=`<g data-k="${k}_c:${i}" style="cursor:pointer" opacity="${b?.35:1}"><rect x="${x}" y="${y}" width="250" height="160" rx="10" fill="${PARCH}" stroke="#8a6a4a"/>${prt(o.G[i],x+80,y+80,.85)}<text x="${x+170}" y="${y+84}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="15" fill="${INK}">${nm}</text></g>`});return u};
 const panel=()=>`<h2>${c.title}</h2><p>${c.intro} Olay yerindeki iz <b>döndürülmüş</b> olabilir (çeyrek, yarım ya da üç çeyrek tur), ama aynalanmamış. Her kuşkulunun kayıtlı izine bak; aynı deseni bul. Yanlış eşleme −${U.PEN}.</p><div class="row">${hb(k)}${back}</div>`;
 return {key:k,
  gen(R,o){let G;for(let t=0;t<500;t++){G=rng(0,4).map(()=>{const g=Array(25).fill(0);R.shuffle(rng(0,25)).slice(0,11).forEach(i=>g[i]=1);return g});
    let okk=true;for(let a=0;a<4&&okk;a++)for(let b=0;b<4&&okk;b++)if(a!==b)for(let r=0;r<4;r++){const rr=rot(G[a],r);if(rr.filter((v,i)=>v!==G[b][i]).length<6){okk=false;break}}
    for(let a=0;a<4&&okk;a++)for(let r=1;r<4;r++)if(rot(G[a],r).every((v,i)=>v===G[a][i]))okk=false;if(okk)break}
   const own=c.owners(o);o[k]={G,R:own.map(w=>({w,r:1+R.int(3)}))}},
  fresh:()=>({r:0,b:[]}),scene:scene(c,ui,panel),
  acts:{[k+'_c']:b=>{const st=ST(k),o=P()[k];if(S().done[k])return;const r=o.R[st.r];if(+b!==r.w){st.b.push(st.r+':'+b);return bad('Desen tutmuyor. İzi kafanda çevir: köşelerdeki noktalara bak.')}
    st.r++;E.SFX.stamp();if(st.r>=o.R.length)return fin(c);E.toast(c.objs[st.r-1]+': '+c.names(P())[+b]+'.');E.renderUI()}},
  hint:o=>{const st=ST(k),r=o[k].R[Math.min(st.r,o[k].R.length-1)];return `Bu iz ${c.names(o)[r.w]} adlı kişinin; ${['','çeyrek','yarım','üç çeyrek'][r.r]} tur döndürülmüş.`}}};

// ======================= FİNALLER =======================
const win=()=>{const s=S();if(s.done.final)return;s.done.final=1;E.pts(100,300,400);E.SFX.good();E.render();setTimeout(()=>E.go('son'),1600)};
Z.win=win;
// Fener panosu (ışıkları yak): bir lambaya dokununca kendisi ve dört komşusu değişir.
Z.fener=c=>{const n=5;const nb=i=>{const r=Math.floor(i/n),q=i%n;return [i,...[[r-1,q],[r+1,q],[r,q-1],[r,q+1]].filter(([a,b])=>a>=0&&b>=0&&a<n&&b<n).map(([a,b])=>a*n+b)]};
 const solve=L=>{const N=n*n,rows=rng(0,N).map(i=>{let m=0;nb(i).forEach(j=>m|=1<<j);return [m,L[i]?0:1]});// A sym: row i = komşu kümesi
  const A=rows.map(([m,b])=>[m,b]);let r=0;const piv=[];for(let col=0;col<N&&r<N;col++){let p=-1;for(let i=r;i<N;i++)if(A[i][0]>>col&1){p=i;break}if(p<0)continue;[A[r],A[p]]=[A[p],A[r]];for(let i=0;i<N;i++)if(i!==r&&(A[i][0]>>col&1)){A[i][0]^=A[r][0];A[i][1]^=A[r][1]}piv.push(col);r++}
  const x=Array(N).fill(0);piv.forEach((col,i)=>x[col]=A[i][1]);return x};
 return {gen(R,o){const L=Array(25).fill(1);let pr;let mn=0;for(let t=0;t<80;t++){L.fill(1);pr=R.shuffle(rng(0,25)).slice(0,(c.presses||10)+R.int(3));pr.forEach(i=>nb(i).forEach(j=>L[j]^=1));if(L.every(v=>v))continue;mn=solve(L).filter(Boolean).length;if(mn>=(c.minP||9)&&mn<=(c.maxP||15))break}o.fl={L0:[...L],min:mn}},
  fresh:o=>({fl:[...o.fl.L0],fm:0}),
  ui:()=>{const st=S().st;let u='';for(let i=0;i<25;i++){const x=110+(i%5)*80,y=190+Math.floor(i/5)*80,on=st.fl[i];u+=`<g data-k="fl:${i}" style="cursor:pointer"><rect x="${x}" y="${y}" width="70" height="70" rx="12" fill="${on?'#3a2e10':'#10141c'}" stroke="${on?GOLD:'#3a4a5a'}" stroke-width="3"/>${on?`<circle cx="${x+35}" cy="${y+35}" r="22" fill="#ffd27a"/><circle cx="${x+35}" cy="${y+35}" r="32" fill="#ffd27a" opacity=".25"/>`:`<circle cx="${x+35}" cy="${y+35}" r="18" fill="#2a3040"/>`}</g>`}
   return u+`<text x="300" y="630" text-anchor="middle" font-family="Inter" font-weight="800" font-size="16" fill="${PARCH}">Yanan: ${st.fl.filter(Boolean).length}/25 · dokunuş: ${st.fm}</text>`},
  acts:{fl:b=>{const s=S(),st=s.st;if(s.done.final)return;nb(+b).forEach(j=>st.fl[j]^=1);st.fm++;E.SFX.tone(st.fl[+b]?660:330,.08,'triangle',.04);if(st.fl.every(Boolean))return win();E.renderUI();E.panel()}},
  hint:()=>{const st=S().st,x=solve(st.fl),i=x.findIndex(Boolean);return i<0?'Bitti.':`Sıradaki: ${Math.floor(i/5)+1}. satır, ${i%5+1}. sütun. Bu düzenden çözüm ${x.filter(Boolean).length} dokunuş.`}}};
// Karalama (nonogram)
const lineFits=(clue,n)=>{const out=[];const rec=(i,pos,arr)=>{if(i===clue.length){const a=[...arr];for(let j=pos;j<n;j++)a[j]=0;out.push(a);return}const L=clue[i];for(let s=pos;s+L<=n;s++){const a=[...arr];for(let j=pos;j<s;j++)a[j]=0;for(let j=s;j<s+L;j++)a[j]=1;if(s+L<n)a[s+L]=0;rec(i+1,s+L+1,a)}};rec(0,0,Array(n).fill(0));return out};
const clueOf=l=>{const c=[];let r=0;l.forEach(v=>{if(v)r++;else if(r){c.push(r);r=0}});if(r)c.push(r);return c.length?c:[0]};
const lineSolve=(rc,cc,n)=>{const g=Array(n*n).fill(-1),RF=rc.map(c=>c[0]===0?[Array(n).fill(0)]:lineFits(c,n)),CF=cc.map(c=>c[0]===0?[Array(n).fill(0)]:lineFits(c,n));let ch=true;
 while(ch){ch=false;for(let i=0;i<n;i++){RF[i]=RF[i].filter(a=>a.every((v,j)=>g[i*n+j]<0||g[i*n+j]===v));for(let j=0;j<n;j++){if(g[i*n+j]>=0)continue;const v=RF[i][0]&&RF[i][0][j];if(RF[i].length&&RF[i].every(a=>a[j]===v)){g[i*n+j]=v;ch=true}}}
  for(let j=0;j<n;j++){CF[j]=CF[j].filter(a=>a.every((v,i)=>g[i*n+j]<0||g[i*n+j]===v));for(let i=0;i<n;i++){if(g[i*n+j]>=0)continue;const v=CF[j][0]&&CF[j][0][i];if(CF[j].length&&CF[j].every(a=>a[i]===v)){g[i*n+j]=v;ch=true}}}}return g.every(v=>v>=0)};
Z.nono=c=>{const n=c.n||8,cs=Math.floor(352/n),X0=576-cs*n,Y0=262;
 return {gen(R,o){let sol,rc,cc;for(let t=0;t<400;t++){sol=rng(0,n*n).map(()=>R.f()<.56?1:0);rc=rng(0,n).map(i=>clueOf(sol.slice(i*n,i*n+n)));cc=rng(0,n).map(j=>clueOf(rng(0,n).map(i=>sol[i*n+j])));if(lineSolve(rc,cc,n))break}o.nn={sol,rc,cc}},
  fresh:()=>({nn:Array(n*n).fill(0)}),
  ui:()=>{const o=P().nn,st=S().st;let u=`<rect x="${X0-4}" y="${Y0-4}" width="${cs*n+8}" height="${cs*n+8}" fill="#1a1410"/>`;
   o.cc.forEach((cl,j)=>cl.forEach((v,t)=>u+=`<text x="${X0+j*cs+cs/2}" y="${Y0-10-(cl.length-1-t)*20}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="16" fill="${PARCH}">${v}</text>`));
   o.rc.forEach((cl,i)=>u+=`<text x="${X0-10}" y="${Y0+i*cs+cs/2+6}" text-anchor="end" font-family="Inter" font-weight="800" font-size="16" fill="${PARCH}" letter-spacing="3">${cl.join(' ')}</text>`);
   for(let i=0;i<n*n;i++){const x=X0+(i%n)*cs,y=Y0+Math.floor(i/n)*cs,v=st.nn[i];u+=`<g data-k="nn:${i}" style="cursor:pointer"><rect x="${x+1}" y="${y+1}" width="${cs-2}" height="${cs-2}" fill="${v===1?'#1c1410':PARCH}" stroke="${(i%n)%4===3?'#8a6a4a':'#c8b898'}"/>${v===2?`<path d="M${x+12} ${y+12} L${x+cs-12} ${y+cs-12} M${x+cs-12} ${y+12} L${x+12} ${y+cs-12}" stroke="#a89878" stroke-width="2"/>`:''}</g>`}
   return u},
  acts:{nn:b=>{const s=S(),st=s.st,o=P().nn;if(s.done.final)return;st.nn[+b]=(st.nn[+b]+1)%3;E.SFX.click();if(o.sol.every((v,i)=>v===(st.nn[i]===1?1:0)))return win();E.renderUI()}},
  hint:()=>{const st=S().st,o=P().nn;const i=o.sol.findIndex((v,j)=>v!==(st.nn[j]===1?1:0));if(i<0)return 'Bitti.';st.nn[i]=o.sol[i]?1:2;E.renderUI();if(o.sol.every((v,j)=>v===(st.nn[j]===1?1:0)))setTimeout(win,300);return `${Math.floor(i/n)+1}. satır, ${i%n+1}. sütun ${o.sol[i]?'dolu':'boş'} (işaretlendi).`}}};
// Boru döndürme
Z.boru=c=>{const n=c.n||6,cs=Math.floor(456/n),X0=300-cs*n/2,Y0=190;const rotm=m=>((m<<1)|(m>>3))&15;const DIRS=[[-1,0,1,4],[0,1,2,8],[1,0,4,1],[0,-1,8,2]];
 const flow=(M,sr)=>{const seen=new Set([sr*n]);const q=[sr*n];if(!(M[sr*n]&8))return {seen:new Set(),ok:false};while(q.length){const i=q.shift(),r=Math.floor(i/n),cc=i%n;for(const [dr,dc,b,ob] of DIRS){if(!(M[i]&b))continue;const r2=r+dr,c2=cc+dc;if(r2<0||c2<0||r2>=n||c2>=n)continue;const j=r2*n+c2;if(!(M[j]&ob)||seen.has(j))continue;seen.add(j);q.push(j)}}
  let ok=seen.size===n*n;if(ok)for(let i=0;i<n*n;i++){const r=Math.floor(i/n),cc=i%n;for(const [dr,dc,b,ob] of DIRS){if(!(M[i]&b))continue;const r2=r+dr,c2=cc+dc;if(i===sr*n&&b===8)continue;if(r2<0||c2<0||r2>=n||c2>=n||!(M[r2*n+c2]&ob)){ok=false}}}return {seen,ok}};
 return {gen(R,o){const sr=R.int(n),M=Array(n*n).fill(0),vis=new Set([sr*n]);const st=[sr*n];M[sr*n]|=8;
   while(st.length){const i=st[st.length-1],r=Math.floor(i/n),cc=i%n;const nx=R.shuffle(DIRS).filter(([dr,dc])=>{const r2=r+dr,c2=cc+dc;return r2>=0&&c2>=0&&r2<n&&c2<n&&!vis.has(r2*n+c2)});if(!nx.length){st.pop();continue}const [dr,dc,b,ob]=nx[0],j=(r+dr)*n+cc+dc;M[i]|=b;M[j]|=ob;vis.add(j);st.push(j)}
   let C;do{C=M.map(m=>{let x=m;const t=R.int(4);for(let i=0;i<t;i++)x=rotm(x);return x})}while(flow(C,sr).ok);o.br={sol:M,C0:C,sr}},
  fresh:o=>({br:[...o.br.C0],bm:0}),
  ui:()=>{const o=P().br,st=S().st,{seen}=flow(st.br,o.sr);let u=`<path d="M${X0-50} ${Y0+o.sr*cs+cs/2} H${X0}" stroke="#4ab0e8" stroke-width="14"/><circle cx="${X0-50}" cy="${Y0+o.sr*cs+cs/2}" r="16" fill="#4ab0e8"/>`;
   for(let i=0;i<n*n;i++){const x=X0+(i%n)*cs,y=Y0+Math.floor(i/n)*cs,m=st.br[i],w=seen.has(i),cx=x+cs/2,cy=y+cs/2,col=w?'#4ab0e8':'#8a7a6a';u+=`<g data-k="br:${i}" style="cursor:pointer"><rect x="${x+1}" y="${y+1}" width="${cs-2}" height="${cs-2}" rx="6" fill="#1c1814" stroke="#3a3028"/>`;
    [[1,cx,y],[2,x+cs,cy],[4,cx,y+cs],[8,x,cy]].forEach(([b,ex,ey])=>{if(m&b)u+=`<path d="M${cx} ${cy} L${ex} ${ey}" stroke="${col}" stroke-width="${cs*.22}" stroke-linecap="${'butt'}"/>`});u+=`<circle cx="${cx}" cy="${cy}" r="${cs*.13}" fill="${col}"/></g>`}
   return u+`<text x="300" y="${Y0+n*cs+36}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="16" fill="${PARCH}">Suya kavuşan: ${seen.size}/${n*n} · döndürme: ${st.bm}</text>`},
  acts:{br:b=>{const s=S(),st=s.st;if(s.done.final)return;st.br[+b]=rotm(st.br[+b]);st.bm++;E.SFX.tone(500,.05,'square',.03);if(flow(st.br,P().br.sr).ok)return win();E.renderUI();E.panel()}},
  hint:()=>{const st=S().st,o=P().br;const i=st.br.findIndex((m,j)=>m!==o.sol[j]);if(i<0)return 'Bitti.';st.br[i]=o.sol[i];E.renderUI();if(flow(st.br,o.sr).ok)setTimeout(win,300);return `${Math.floor(i/n)+1}. satır, ${i%n+1}. sütundaki boru doğru yöne çevrildi.`}}};
// Harfli sudoku 6×6 (2×3 kutular)
Z.sudoku=c=>{const W=[...c.word],X0=90,Y0=160,cs=70;
 const cand=(g,i)=>{const r=Math.floor(i/6),q=i%6,br=Math.floor(r/2)*2,bc=Math.floor(q/3)*3,u=new Set();for(let j=0;j<6;j++){u.add(g[r*6+j]);u.add(g[j*6+q])}for(let a=0;a<2;a++)for(let b=0;b<3;b++)u.add(g[(br+a)*6+bc+b]);return rng(0,6).filter(v=>!u.has(v))};
 const count=(g,lim=2)=>{let n=0;const rec=()=>{const i=g.indexOf(-1);if(i<0){n++;return}for(const v of cand(g,i)){g[i]=v;rec();g[i]=-1;if(n>=lim)return}};rec();return n};
 return {gen(R,o){const g=Array(36).fill(-1);const fill=()=>{const i=g.indexOf(-1);if(i<0)return true;for(const v of R.shuffle(cand(g,i))){g[i]=v;if(fill())return true;g[i]=-1}return false};fill();const sol=[...g];
   const pz=[...sol];for(const i of R.shuffle(rng(0,36))){const v=pz[i];pz[i]=-1;if(count([...pz])!==1)pz[i]=v;if(pz.filter(x=>x>=0).length<=(c.givens||12))break}o.sd={sol,pz}},
  fresh:o=>({sd:[...o.sd.pz],ss:null}),
  ui:()=>{const o=P().sd,st=S().st;let u=`<rect x="${X0-4}" y="${Y0-4}" width="${cs*6+8}" height="${cs*6+8}" fill="${INK}"/>`;
   for(let i=0;i<36;i++){const x=X0+(i%6)*cs,y=Y0+Math.floor(i/6)*cs,gv=o.pz[i]>=0,v=st.sd[i],sel=st.ss===i;u+=`<g ${gv?'':`data-k="sc:${i}" style="cursor:pointer"`}><rect x="${x+1}" y="${y+1}" width="${cs-2}" height="${cs-2}" fill="${sel?'#ffe9b0':gv?'#d8ccb0':PARCH}"/>${v>=0?`<text x="${x+cs/2}" y="${y+cs/2+11}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="30" fill="${gv?INK:TEAL}">${W[v]}</text>`:''}</g>`}
   u+=`<path d="M${X0+cs*3} ${Y0} V${Y0+cs*6} M${X0} ${Y0+cs*2} H${X0+cs*6} M${X0} ${Y0+cs*4} H${X0+cs*6}" stroke="${INK}" stroke-width="5"/>`;
   W.forEach((ch,j)=>u+=tile(30+j*78,620,70,70,ch,{k:'sl:'+j,fs:28}));u+=tile(30+6*78-470,700,140,50,'Sil',{k:'sl:-1',fs:18,ff:'Inter'});return u},
  acts:{sc:b=>{S().st.ss=+b;E.SFX.click();E.renderUI()},sl:b=>{const s=S(),st=s.st,o=P().sd;if(s.done.final||st.ss==null)return;st.sd[st.ss]=+b;E.SFX.click();
   if(st.sd.every(v=>v>=0)){if(st.sd.every((v,i)=>v===o.sol[i]))return win();U.bad('Tablo dolu ama bir yerde aynı harf iki kez var. Satır, sütun ve kutuları yeniden tara.')}E.renderUI()}},
  hint:()=>{const st=S().st,o=P().sd;const i=st.sd.findIndex((v,j)=>v!==o.sol[j]);if(i<0)return 'Bitti.';st.sd[i]=o.sol[i];E.renderUI();if(st.sd.every((v,j)=>v===o.sol[j]))setTimeout(win,300);return `${Math.floor(i/6)+1}. satır, ${i%6+1}. sütun: ${W[o.sol[i]]} (yazıldı).`}}};
// Ayna ve ışın: fenerin ışığını kristallerden geçirip hedefe ulaştır
Z.ayna=c=>{const n=c.n||7,cs=64,X0=300-cs*n/2,Y0=170;const D=[[-1,0],[0,1],[1,0],[0,-1]];// K D G B (0 kuzey,1 doğu,2 güney,3 batı)
 const refl=(m,d)=>m===1?[1,0,3,2][d]:[3,2,1,0][d];// 1:'/' 2:'\'
 const beam=(o,M)=>{let r=o.sr,cc=0,d=1;const path=[];const vis=new Set();for(let t=0;t<200;t++){if(r<0||cc<0||r>=n||cc>=n)return {path,out:[r,cc]};const i=r*n+cc,key=i+':'+d;if(vis.has(key))return {path,out:null};vis.add(key);path.push([r,cc,d]);if(o.rk.includes(i))return {path,out:null};if(M[i])d=refl(M[i],d);r+=D[d][0];cc+=D[d][1]}return {path,out:null}};
 const solved=(o,M)=>{const b=beam(o,M);return b.out&&b.out[0]===o.tg[0]&&b.out[1]===o.tg[1]&&o.cr.every(i=>b.path.some(p=>p[0]*n+p[1]===i))};
 return {gen(R,o){for(let t=0;t<3000;t++){const sr=1+R.int(n-2);let r=sr,cc=0,d=1;const M=Array(n*n).fill(0),used=new Set(),straight=[];let ok=true,turns=0;
    for(let s=0;s<60;s++){const i=r*n+cc;if(used.has(i)){ok=false;break}used.add(i);let nd=d;if(s>0&&R.f()<.38&&turns<(c.mirrors||6)){nd=R.pick([(d+1)%4,(d+3)%4])}
     if(nd!==d){M[i]=refl(1,d)===nd?1:2;turns++}else if(s>0)straight.push(i);d=nd;r+=D[d][0];cc+=D[d][1];if(r<0||cc<0||r>=n||cc>=n)break}
    if(!ok||turns<(c.mirrors||6)-1||used.size<14)continue;if(r>=0&&cc>=0&&r<n&&cc<n)continue;if(cc<0&&r===sr)continue;
    const cr=R.shuffle(straight).slice(0,2);if(cr.length<2)continue;const free=rng(0,n*n).filter(i=>!used.has(i));const rk=R.shuffle(free).slice(0,c.rocks||7);
    const oo={sr,tg:[r,cc],cr,rk,sol:M};if(beam(oo,Array(n*n).fill(0)).out&&solved(oo,Array(n*n).fill(0)))continue;o.ay=oo;break}},
  fresh:()=>({ay:Array(n*n).fill(0),am:0}),
  ui:()=>{const o=P().ay,st=S().st,b=beam(o,st.ay);let u=`<rect x="${X0-6}" y="${Y0-6}" width="${cs*n+12}" height="${cs*n+12}" rx="8" fill="#0a0a0e" stroke="${GOLD}"/>`;
   for(let i=0;i<n*n;i++){const x=X0+(i%n)*cs,y=Y0+Math.floor(i/n)*cs,m=st.ay[i],rk=o.rk.includes(i),cr=o.cr.includes(i);u+=`<g ${rk||cr?'':`data-k="ay:${i}" style="cursor:pointer"`}><rect x="${x+1}" y="${y+1}" width="${cs-2}" height="${cs-2}" fill="${rk?'#2a2420':'#141418'}" stroke="#2a2a30"/>`;
    if(rk)u+=`<path d="M${x+10} ${y+cs-10} L${x+20} ${y+16} L${x+40} ${y+10} L${x+cs-10} ${y+cs-14}Z" fill="#4a4038"/>`;
    if(cr){const lit=b.path.some(p=>p[0]*n+p[1]===i);u+=`<path d="M${x+cs/2} ${y+10} L${x+cs-14} ${y+cs/2} L${x+cs/2} ${y+cs-10} L${x+14} ${y+cs/2}Z" fill="${lit?'#9ff3ff':'#3a5a6a'}" stroke="#cfffff" stroke-width="2"/>`}
    if(m)u+=`<path d="${m===1?`M${x+8} ${y+cs-8} L${x+cs-8} ${y+8}`:`M${x+8} ${y+8} L${x+cs-8} ${y+cs-8}`}" stroke="#e8e8f0" stroke-width="7" stroke-linecap="round"/>`;u+='</g>'}
   const ex=([r,q])=>[X0+q*cs+cs/2,Y0+r*cs+cs/2];const [tx,ty]=ex(o.tg);u+=`<circle cx="${tx}" cy="${ty}" r="20" fill="${GOLD}" opacity=".9"/><text x="${tx}" y="${ty+6}" text-anchor="middle" font-size="18" fill="${INK}">★</text>`;
   const [sx,sy]=ex([o.sr,-1]);u+=`<rect x="${sx-18}" y="${sy-16}" width="30" height="32" rx="4" fill="${GOLD}"/>`;
   let pts=[[sx,sy]];b.path.forEach(([r,q])=>pts.push(ex([r,q])));if(b.out)pts.push(ex(b.out));u+=`<polyline points="${pts.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#fff3a0" stroke-width="5" opacity=".85" style="pointer-events:none"/>`;
   return u+`<text x="300" y="${Y0+n*cs+40}" text-anchor="middle" font-family="Inter" font-weight="800" font-size="16" fill="${PARCH}">Ayna: ${st.ay.filter(Boolean).length} · kristal: ${o.cr.filter(i=>b.path.some(p=>p[0]*n+p[1]===i)).length}/2</text>`},
  acts:{ay:b=>{const s=S(),st=s.st;if(s.done.final)return;st.ay[+b]=(st.ay[+b]+1)%3;st.am++;E.SFX.tone(800,.05,'sine',.04);if(solved(P().ay,st.ay))return win();E.renderUI()}},
  hint:()=>{const st=S().st,o=P().ay;const b=beam(o,st.ay);for(const [r,q] of b.path){const i=r*n+q;if(st.ay[i]!==o.sol[i]){st.ay[i]=o.sol[i];E.renderUI();if(solved(o,st.ay))setTimeout(win,300);return `${r+1}. satır, ${q+1}. sütun: ${o.sol[i]?'ayna kondu':'ayna kaldırıldı'}.`}}
   const i=o.sol.findIndex((m,j)=>m!==st.ay[j]);if(i<0)return 'Bitti.';st.ay[i]=o.sol[i];E.renderUI();if(solved(o,st.ay))setTimeout(win,300);return 'Bir ayna yerine kondu.'}}};

// ============ Yeni işaretler ve yaratıklar ============
const lbl=(x,y,n,done,col)=>`<rect x="${x-82}" y="${y}" width="164" height="28" rx="6" fill="${done?TEAL:col}" stroke="#8a6a4a"/><text x="${x}" y="${y+19}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="13" fill="#f6efe0">${n}${done?' ✓':''}</text>`;
const wrap=(k,b)=>`<g data-k="${k}" style="cursor:pointer">${b}</g>`,glw=(on,x,y,r=64)=>on?`<circle cx="${x}" cy="${y}" r="${r}" fill="${GOLD}" opacity=".16"/>`:'';
Object.assign(U.MARK,{
 muhur:(k,n,x,y,d,g)=>wrap(k,`${glw(g,x,y)}<path d="M${x} ${y-50} ${rng(0,14).map(i=>{const a=i/14*6.283,r=i%2?44:52;return `L${(x+Math.sin(a)*r).toFixed(1)} ${(y-Math.cos(a)*r).toFixed(1)}`}).join(' ')}Z" fill="${d?'#3a8a5a':'#9a1a1a'}" stroke="${g?'#ffb0a0':'#4a0a0a'}" stroke-width="${g?4:2}"/><circle cx="${x}" cy="${y}" r="30" fill="none" stroke="#ff9a8a66" stroke-width="3"/><text x="${x}" y="${y+12}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="32" fill="#ffd0c0">F</text>${lbl(x,y+58,n,d,'#2a0c10')}`),
 harf:(k,n,x,y,d,g)=>wrap(k,`${glw(g,x,y)}<rect x="${x-34}" y="${y-52}" width="68" height="96" rx="4" fill="${d?'#8ac09a':'#8a8a92'}" stroke="${g?GOLD:'#3a3a40'}" stroke-width="${g?4:2}"/><rect x="${x-34}" y="${y-52}" width="68" height="18" fill="#6a6a72"/><text x="${x}" y="${y+28}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="50" fill="#2a2a30" transform="scale(-1,1) translate(${-2*x},0)">Ş</text>${lbl(x,y+56,n,d,'#2a1208')}`),
 kadeh:(k,n,x,y,d,g)=>wrap(k,`${glw(g,x,y)}<path d="M${x-34} ${y-50} H${x+34} Q${x+34} ${y+4} ${x} ${y+12} Q${x-34} ${y+4} ${x-34} ${y-50}Z" fill="${d?'#3a8a5a':'#6a0a1a'}" stroke="${g?GOLD:'#c8c0b0'}" stroke-width="${g?4:2.5}"/><path d="M${x-30} ${y-30} Q${x} ${y-22} ${x+30} ${y-30}" stroke="#ff8a9a66" stroke-width="3" fill="none"/><path d="M${x} ${y+12} V${y+40} M${x-22} ${y+42} H${x+22}" stroke="#c8c0b0" stroke-width="5"/>${lbl(x,y+52,n,d,'#062018')}`),
 bilet:(k,n,x,y,d,g)=>wrap(k,`${glw(g,x,y)}<path d="M${x-70} ${y-36} H${x+70} V${y-12} Q${x+58} ${y} ${x+70} ${y+12} V${y+36} H${x-70} V${y+12} Q${x-58} ${y} ${x-70} ${y-12}Z" fill="${d?'#d8ecd8':'#d8d0b8'}" stroke="${g?GOLD:'#5a6a7a'}" stroke-width="${g?4:2}"/><path d="M${x+30} ${y-36} V${y+36}" stroke="#8a8a8a" stroke-dasharray="4 4"/><text x="${x-12}" y="${y+8}" text-anchor="middle" font-family="Courier New" font-weight="700" font-size="20" fill="#2a3a4a">Nº ${n.length}0${n.length%7}</text>${lbl(x,y+46,n,d,'#0a1420')}`),
 fener:(k,n,x,y,d,g)=>wrap(k,`${glw(g,x,y,70)}<path d="M${x-24} ${y+40} L${x-16} ${y-30} H${x+16} L${x+24} ${y+40}Z" fill="#1a1a1e" stroke="${g?GOLD:'#5a5a60'}" stroke-width="3"/><rect x="${x-20}" y="${y-56}" width="40" height="28" fill="${d?'#9ff3d0':'#ffe08a'}"/><path d="M${x-26} ${y-56} L${x} ${y-74} L${x+26} ${y-56}Z" fill="#1a1a1e" stroke="${GOLD}" stroke-width="2"/>${g?`<path d="M${x} ${y-42} L${x-120} ${y-70} V${y-14}Z M${x} ${y-42} L${x+120} ${y-70} V${y-14}Z" fill="#ffe08a" opacity=".18"/>`:''}${lbl(x,y+50,n,d,'#14100a')}`)});
Object.assign(U.CREA,{
 golge:`<svg viewBox="0 0 400 400"><path d="M200 20 Q300 30 310 130 L340 400 H60 L90 130 Q100 30 200 20Z" fill="#050508"/><path d="M120 110 H280 L270 96 H130Z M150 96 V60 H250 V96" fill="#050508" stroke="#3a3a4a" stroke-width="2"/><ellipse cx="170" cy="150" rx="14" ry="6" fill="#ff2a2a"/><ellipse cx="230" cy="150" rx="14" ry="6" fill="#ff2a2a"/><path d="M170 210 Q200 240 230 210" stroke="#ff2a2a" stroke-width="4" fill="none"/></svg>`,
 alev:`<svg viewBox="0 0 400 400"><path d="M200 10 Q260 100 300 90 Q290 160 360 200 Q330 380 200 390 Q70 380 40 200 Q110 160 100 90 Q140 100 200 10Z" fill="#c83a0a"/><path d="M200 90 Q240 160 270 160 Q260 220 300 250 Q280 360 200 360 Q120 360 100 250 Q140 220 130 160 Q160 160 200 90Z" fill="#ff8a1a"/><ellipse cx="160" cy="250" rx="22" ry="12" fill="#1a0a04"/><ellipse cx="240" cy="250" rx="22" ry="12" fill="#1a0a04"/><path d="M150 310 Q200 290 250 310 Q200 350 150 310Z" fill="#1a0a04"/></svg>`,
 yilan:`<svg viewBox="0 0 400 400"><path d="M60 360 Q20 260 120 240 Q240 220 200 140 Q170 80 240 50 Q330 20 350 100 Q370 180 290 170" stroke="#0a2a14" stroke-width="56" fill="none" stroke-linecap="round"/><path d="M60 360 Q20 260 120 240 Q240 220 200 140 Q170 80 240 50 Q330 20 350 100" stroke="#2a6a3a" stroke-width="6" fill="none" stroke-dasharray="14 18"/><ellipse cx="300" cy="80" rx="12" ry="7" fill="#e8f040"/><ellipse cx="340" cy="90" rx="12" ry="7" fill="#e8f040"/><path d="M320 150 L330 200 L340 150" stroke="#e83a3a" stroke-width="5" fill="none"/></svg>`,
 tren:`<svg viewBox="0 0 400 400"><rect x="40" y="60" width="320" height="300" rx="40" fill="#0a0c10" stroke="#5a6a7a" stroke-width="4"/><circle cx="200" cy="200" r="90" fill="#fff8c0"/><circle cx="200" cy="200" r="140" fill="#fff8c0" opacity=".2"/><rect x="80" y="300" width="240" height="40" fill="#2a2a30"/><path d="M60 360 L20 400 M340 360 L380 400" stroke="#5a6a7a" stroke-width="8"/></svg>`,
 maske:`<svg viewBox="0 0 400 400"><path d="M200 30 Q330 40 330 190 Q320 330 200 380 Q80 330 70 190 Q70 40 200 30Z" fill="#e8e0d0" stroke="#000" stroke-width="6"/><path d="M110 170 Q150 140 180 175 Q150 200 110 170Z M220 175 Q250 140 290 170 Q250 200 220 175Z" fill="#000"/><path d="M150 290 Q200 320 250 290" stroke="#000" stroke-width="6" fill="none"/><path d="M200 30 V380" stroke="#c8a040" stroke-width="3" opacity=".6"/><text x="200" y="110" text-anchor="middle" font-family="Cinzel,serif" font-size="40" fill="#8a1a1a">F</text></svg>`});
Object.assign(U.CREN,{golge:'Gölge adam',alev:'Alev yüzü',yilan:'Zehirli yılan',tren:'Kara tren',maske:'Fenerci'});
// Önceki dosyalardaki kararlar
Z.cho=id=>(E.SET&&E.SET.choices||{})[id];
})();
