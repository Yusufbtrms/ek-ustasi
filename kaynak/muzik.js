// Müzik: her bölümün kendi ezgisi, ritmi ve çalgıları var. Hazır ses dosyası yok; hepsi oyun sırasında Web Audio ile çalınır.
// Ezgi yazımı: her ölçü "|" ile ayrılır, her harf bir sekizlik. 1–7 dizinin basamakları, 8 9 a b c d üst sekizli,
// x y z alt sekizlinin 5 6 7'si, "-" uzat, "." sus. Akorlar da basamak: "1451" dört ölçü.
(()=>{
const E=window.EK;
const SC={M:[0,2,4,5,7,9,11],m:[0,2,3,5,7,8,10],h:[0,2,3,5,7,8,11],D:[0,2,3,5,7,9,10],X:[0,2,4,5,7,9,10],L:[0,2,4,6,7,9,11],H:[0,1,4,5,7,8,10]};
const DEG={x:-3,y:-2,z:-1,1:0,2:1,3:2,4:3,5:4,6:5,7:6,8:7,9:8,a:9,b:10,c:11,d:12};

// Çalgılar. p: [oran, dalga, güç, akort farkı]; a: giriş, d: sönme, s: tutma düzeyi, lp: süzgeç [baş, son], v: titreşim, dl: yankı payı
const INS={
 gitar:{p:[[1,'triangle',.8],[2,'sine',.25]],a:.004,d:.5,s:0,lp:[2600,700],dl:.12,g:.9},
 uke:{p:[[1,'triangle',.8],[3,'sine',.12]],a:.003,d:.28,s:0,lp:[3600,1200],g:.95},
 baglama:{p:[[1,'sawtooth',.4],[2,'sawtooth',.16,5]],a:.003,d:.38,s:0,lp:[3800,700],dl:.12,g:.75},
 ud:{p:[[1,'sawtooth',.45],[1,'triangle',.4]],a:.004,d:.45,s:0,lp:[1700,350],dl:.15,g:1},
 marimba:{p:[[1,'sine',.9],[4,'sine',.18]],a:.002,d:.32,s:0,dl:.08,g:1},
 kutu:{p:[[1,'sine',.6],[3,'sine',.14],[5.4,'sine',.05]],a:.002,d:.9,s:0,dl:.25,g:.75},
 can:{p:[[1,'sine',.6],[2.76,'sine',.2],[.5,'sine',.15]],a:.003,d:1.1,s:0,dl:.25,g:.7},
 vibra:{p:[[1,'sine',.75],[4,'sine',.08]],a:.004,d:1,s:0,v:[5.5,5],dl:.2,g:.85},
 pizz:{p:[[1,'triangle',.7],[2,'sawtooth',.08]],a:.004,d:.2,s:0,lp:[2400,500],dl:.08,g:1},
 flut:{p:[[1,'sine',.75],[2,'sine',.14],[1,'triangle',.12]],a:.04,d:.15,s:.75,v:[5,7],dl:.2,g:.72},
 islik:{p:[[2,'sine',.6]],a:.03,d:.12,s:.8,v:[6,12],dl:.22,g:.5},
 klarnet:{p:[[1,'square',.3],[1,'sine',.35]],a:.025,d:.15,s:.8,lp:[1900,1300],v:[5.5,6],dl:.15,g:.62},
 akordeon:{p:[[1,'sawtooth',.2,-7],[1,'sawtooth',.2,7],[2,'square',.05]],a:.03,d:.2,s:.8,lp:[2300,1600],dl:.1,g:.7},
 keman:{p:[[1,'sawtooth',.24,-4],[1,'sawtooth',.2,5]],a:.05,d:.2,s:.8,lp:[2600,1900],v:[5.6,9],dl:.22,g:.68},
 pirinc:{p:[[1,'sawtooth',.34],[1,'sawtooth',.16,6]],a:.022,d:.25,s:.55,lp:[3200,1000],dl:.1,g:.66},
 org:{p:[[1,'sine',.45],[2,'sine',.25],[3,'sine',.14],[4,'sine',.08]],a:.012,d:.1,s:.85,v:[6.5,5],g:.62},
 tuslu:{p:[[1,'sine',.7],[2,'triangle',.12],[7,'sine',.04]],a:.004,d:.7,s:.12,v:[4.5,3],dl:.12,g:.85},
 tel:{p:[[1,'sawtooth',.36],[1,'square',.12,4]],a:.003,d:.55,s:0,lp:[3000,600],v:[5,8],dl:.3,g:.8},
 cip:{p:[[1,'square',.26],[2,'square',.07]],a:.003,d:.2,s:.25,lp:[3400,2200],dl:.12,g:.62},
 bas:{p:[[1,'triangle',.9],[1,'sine',.4]],a:.006,d:.32,s:.25,lp:[900,350],g:1},
 pad:{p:[[1,'triangle',.35,-6],[1,'triangle',.35,6]],a:.25,d:.4,s:.8,lp:[1200,1000],g:.5}};

// Ritimler (her harf bir onaltılık). b: bas (r kök, f beşli, t üçlü, o sekizli), c: eşlik (x akor, 1–4 kırık akor),
// k: büyük davul, s: trampet, h: zil, m: marakas, t: tahta. Büyük X vurguludur.
const ST={
 halk:{n:16,b:'r.......f.......',c:'....x.......x.x.',k:'X.......x.......',m:'x.x.X.x.x.x.X.x.',ci:'gitar'},
 kamp:{n:16,b:'r.....r.f.....f.',c:'x...x.xx..xxx.x.',k:'X.......X.......',t:'....x.......x...',m:'x.x.x.x.x.x.x.x.',ci:'uke'},
 hopla:{n:16,b:'r...f...r...f...',c:'..x...x...x...x.',k:'X.......x.......',t:'....x.......x..x',m:'..x...x...x...x.',ci:'pizz'},
 mars:{n:16,b:'r...f...r...f...',c:'..x...x...x...x.',k:'X.......X.......',s:'....X.......X.xx',h:'x...x...x...x...',ci:'pizz'},
 polka:{n:16,b:'r...f...r...f...',c:'..x...x...x...xx',k:'X...x...X...x...',s:'..x...x...x...x.',ci:'akordeon'},
 samba:{n:16,b:'r..rf..fr..rf..f',c:'x..x..x...x.x...',k:'X..xX..xX..xX..x',s:'..x..x.x..x..x..',m:'XxxXXxxXXxxXXxxX',ci:'uke'},
 bossa:{n:16,b:'r.....f.f.....r.',c:'x..x...x..x.x...',k:'x.....x.x.....x.',t:'x..x..x...x..x..',m:'x.xxx.xxx.xxx.xx',ci:'gitar'},
 swing:{n:16,b:'r...t...f...t...',c:'......x.......x.',k:'x.......x.......',s:'....x.......x...',h:'X...x.x.X...x.x.',ci:'tuslu',sw:1},
 funk:{n:16,b:'r..r..o.r..f..o.',c:'..x..x....x..x..',k:'X.....x...X.....',s:'....X.......X..x',h:'x.x.x.x.x.x.x.xx',ci:'tel'},
 regi:{n:16,b:'r.....r.f...t...',c:'..x...x...x...x.',k:'....X.......X...',t:'..x..x....x..x..',h:'x.x.x.x.x.x.x.x.',ci:'org'},
 tango:{n:16,b:'r.....r.f...f...',c:'x...x...x...x.x.',k:'X.....x.X...x...',s:'..............xx',ci:'akordeon'},
 casus:{n:16,b:'r...r.f.o...f...',c:'......x.......x.',k:'X.......X.......',t:'....x.......x...',h:'x.x.x.x.x.x.x.x.',ci:'vibra',sw:1},
 suru:{n:16,b:'r.r.r.r.f.f.r.r.',c:'x.....x.....x...',k:'X.......X.x.....',s:'....X.......X...',h:'x.x.x.x.x.x.x.x.',ci:'gitar'},
 tren:{n:16,b:'r...f...r...f...',c:'..x...x...x...x.',k:'X.......X.......',s:'x.xXx.xXx.xXx.xX',ci:'gitar'},
 maksum:{n:16,b:'r.....r.f.......',c:'..x...x.....x...',k:'X.......X.......',t:'..x...x.....x.xx',m:'x.x.x.x.x.x.x.x.',ci:'baglama'},
 akis:{n:16,b:'r.......f.......',c:'1.2.3.4.3.2.3.2.',k:'x.......x.......',m:'..x...x...x...x.',ci:'tuslu'},
 tik:{n:16,b:'r.......f.......',c:'..x...x...x...x.',t:'X...x...X...x...',m:'..x...x...x...x.',k:'x.......x.......',ci:'pizz'},
 vals:{n:12,b:'r...........',c:'....x...x...',k:'X...........',m:'....x...x...',ci:'gitar'},
 panayir:{n:12,b:'r...........',c:'....x...x...',k:'X...........',s:'....x...x.x.',h:'x...........',ci:'akordeon'},
 ninni:{n:12,b:'r.....f.....',c:'1.2.3.4.3.2.',k:'x.....x.....',m:'..x.x...x.x.',ci:'gitar'},
 cig:{n:12,b:'r.....f.....',c:'....x.....x.',k:'X.....X.....',s:'....x.....x.',m:'x.x.x.x.x.x.',ci:'gitar'},
 dokuz:{n:18,b:'r...f...r...f..r..',c:'..x...x...x...x.x.',k:'X.......X.........',t:'....x.......X..xx.',m:'x.x.x.x.x.x.x.x.x.',ci:'baglama'}};

// Bölüm müzikleri: [vuruş/dk, dizi, kök ses, ritim, ezgi çalgısı, ikinci çalgı, A akorları, A ezgisi, B akorları, B ezgisi]
const SONG={
menu:[138,'M',62,'ninni','kutu','flut','1645','5-3-5-|6-5-3-|4-6-8-|7-5-2-','4125','8-6-4-|5-3-1-|2-4-6-|5---z-'],
cirak1:[108,'M',60,'halk','gitar','flut','1451','1-3-5-3-|6-4-1-4-|5-4-2-z-|1-3-1---','4125','6-6-8-6-|5-5-3-1-|2-4-6-4-|5-7-9---'],
cirak2:[120,'M',65,'bossa','marimba','flut','1625','3.5.3.5.|8-7-6---|4.6.4.6.|5-4-2---','4536','4-6-8-6-|7-5-2-5-|3-5-7-5-|6-3-1---'],
cirak3:[150,'D',57,'vals','akordeon','klarnet','1471','1-3-5-|6-4-1-|7-4-2-|1-----','3745','5-7-5-|4-2-4-|6-8-6-|5-4-2-'],
cirak4:[126,'M',60,'swing','klarnet','pizz','1625','5-355-3-|6-1-3-1-|4-244-2-|2-5-7-5-','4125','6-8-6-4-|5-3-5-8-|6-4-2-4-|5-.5.5--'],
cirak5:[200,'X',62,'dokuz','klarnet','baglama','1715','1-3-5-543|4-2-4-765|5-3-1-123|2-z-2-5--','4171','6-6-8-654|5-5-3-531|4-4-7-432|1-3-1-1--'],
cirak6:[144,'M',67,'ninni','flut','uke','1541','5--8--|9--7--|8--6--|5--3--','2536','4-6-8-|7-5-2-|3-5-7-|6--8--'],
cirak7:[116,'M',62,'tik','kutu','pizz','1564','1.3.5.3.|2.5.7.5.|3.6.8.6.|6-4-1---','4515','8.6.8.6.|7.5.7.5.|5-3-8-5-|7-9-5---'],
cirak8:[132,'M',65,'hopla','islik','gitar','1415','5-358-5-|6-468-6-|5-358-5-|7-5-2---','4125','8-8-6-4-|5-5-3-1-|4-4-2-4-|5-6-7-9-'],
cirak9:[112,'M',60,'samba','akordeon','marimba','1251','1-35-5-3|2-46-6-4|2-57-7-5|5-31-1--','6251','6-68-6-3|4-46-4-2|5-57-9-7|8---5---'],
cirak10:[120,'M',62,'mars','pirinc','flut','1451','1-133-5-|6-446-8-|7-557-9-|8-5-3-1-','6345','8-7-6-3-|7-5-3-5-|6-5-4-1-|2-4-5-7-'],
vaka1:[104,'D',57,'halk','baglama','flut','1471','1-235-4-|6-4-1-4-|7-6-4-2-|3-2-1---','3741','5-5-7-5-|4-4-2-4-|6-5-4-6-|5-3-1---'],
vaka2:[96,'D',62,'regi','marimba','klarnet','1417','5-3-5-73|6-4-1-46|5-3-1-3-|2-4-7-4-','4417','8-6-4-6-|6-4-1-4-|3-5-8-5-|7-4-2---'],
vaka3:[124,'M',65,'bossa','tuslu','flut','1625','5--33-5-|6--11-3-|4--66-8-|7--52---','3625','7--55-3-|8--63---|6--44-2-|5--77---'],
vaka4:[204,'H',62,'dokuz','klarnet','baglama','1271','1-2-3-345|4-6-4-654|7-6-4-432|3-2-1-1--','4121','8-8-6-654|5-5-3-345|6-6-4-432|3-2-1-1--'],
vaka5:[104,'L',64,'akis','can','tuslu','1215','5---3-5-|6---4-2-|5---8-5-|7---2---','6325','8-6-3-6-|7-5-3---|4-6-9-6-|7---5---'],
vaka6:[168,'D',57,'cig','akordeon','islik','1714','1-35-3|4-27-4|5-31-3|4-61--','3741','7-53-5|4-27-9|8-64-6|5-31--'],
vaka7:[108,'H',62,'maksum','ud','klarnet','1217','1-345-4-|6-5-4-2-|3-2-1-3-|4-2-z---','4121','8-7-6-4-|5-4-3-5-|6-5-4-2-|3-2-1---'],
vaka8:[160,'M',67,'vals','flut','kutu','1345','5-3-5-|7-5-3-|8-6-4-|7-5-2-','2516','6-4-2-|5-7-9-|8-5-3-|6-3-1-'],
vaka9:[100,'D',60,'akis','vibra','flut','1473','3---5-3-|6---4-1-|2---4-7-|5---3---','1741','8-7-5-3-|7-4-2-4-|6-5-4-6-|5-3-1---'],
vaka10:[126,'m',57,'suru','pirinc','baglama','1637','5-5-8-5-|6-6-8-6-|7-5-3-5-|4-7-9-7-','4165','8-6-4-6-|5-3-8-5-|6-8-a-8-|9-7-5---'],
vaka11:[132,'M',65,'swing','kutu','pizz','1125','5-3.3-5-|8-5.5-3-|6-4.4-2-|7-5.2---','6251','8.8.6-3-|6.6.4-2-|7.7.5-2-|5-3-1---'],
vaka12:[128,'M',62,'suru','islik','gitar','1541','1-5-8---|9-7-5---|8-6-4-6-|5---3---','4565','6-8-6-4-|7-9-7-5-|8-a-8-6-|9---7---'],
vaka13:[138,'M',60,'vals','keman','flut','1451','1-5-3-|6-8-4-|7-5-2-|3-1---','2536','4-2-4-|5-7-5-|7-5-3-|8-6---'],
vaka14:[96,'L',60,'akis','tuslu','can','1265','3-5-8-5-|6-4-2-4-|3-6-8-6-|7-5-2---','3625','7-5-3-5-|8-6-3---|6-4-9-6-|7-9-5---'],
vaka15:[138,'M',60,'polka','cip','pizz','1514','1358-5-3|2579-7-5|8-5-3-5-|6-4-1---','2536','4646.4.2|5757.5.2|7575.3.5|8-6-3---'],
vaka16:[186,'M',62,'panayir','org','pirinc','1551','5-5-3-|5-4-2-|7-7-5-|8-5-3-','4125','8-8-6-|5-5-3-|6-6-4-|7-5-7-'],
vaka17:[104,'D',57,'funk','tuslu','pirinc','1144','5.53.5.7|8.75.3.1|6.64.6.8|6.41.4..','7341','7-4-2-4-|5-7-5-3-|8-6-4-6-|5.53.1--'],
vaka18:[116,'M',67,'kamp','uke','islik','1564','5-653-1-|5-425-7-|6-531-3-|4-6-8---','4145','8-8-6-6-|5-5-3-3-|4-6-8-6-|7-5-2---'],
vaka19:[124,'M',62,'samba','pirinc','islik','1145','5-55-8-5|5-53-1-3|6-68-6-4|7-79-7-5','6425','8-86-3-6|8-64-1-4|6-64-2-4|5-79----'],
vaka20:[168,'M',60,'swing','klarnet','vibra','1625','3-5.5-6-|8-6.3-1-|4-6.6-8-|7-5.2---','3625','7-7-5-3-|8-8-6-3-|6-6-4-2-|5-6-7-9-'],
vaka21:[112,'L',62,'funk','tel','tuslu','1215','5.8.5-3-|6.9.6-4-|8.5.3-5-|7.5.2-5-','6425','8-6-3-6-|8-6-4-6-|9-6-4-2-|7-5-9---'],
vaka22:[116,'h',62,'tango','vibra','klarnet','1451','1-3-5-3-|4-6-8-6-|5-7-5-2-|3-1-5---','4175','6-8-6-4-|5-3-8-5-|7-4-2-4-|5-7-9---'],
vaka23:[176,'M',62,'cig','keman','akordeon','1415','5-31-3|4-64-6|5-85-3|2-57--','6451','8-63-6|8-64-6|7-52-5|8-5---'],
vaka24:[156,'M',67,'vals','can','keman','1625','8-5-3-|6-8-3-|4-6-2-|5---2-','4152','6-8-a-|8-5-3-|7-9-5-|6-4-2-'],
vaka25:[150,'M',65,'polka','marimba','cip','1251','1353-5-8|2464-6-9|7575-2-5|3-5-1---','4125','6-464-8-|5-353-8-|4-246-9-|7-5-5---'],
vaka26:[138,'D',62,'suru','pizz','gitar','1715','1-3-5-3-|7-4-2-4-|1-5-8-5-|5-7-2---','4173','6-8-6-4-|5-3-1-3-|7-9-7-4-|5-3-7-5-'],
vaka27:[84,'m',57,'akis','flut','kutu','1645','5---3-1-|6---3---|6-8-6-1-|5-------','4163','6---4-2-|1-3-5---|6-4-1---|5-3-----'],
usta1:[112,'h',57,'casus','vibra','klarnet','1451','1-3-5-3-|6-4-1-4-|7-5-2-5-|3-2-1---','4151','8-6-4---|5-3-1---|2-5-7-9-|8---5---'],
usta2:[104,'m',55,'halk','baglama','can','1767','5-3-1-3-|4-2-7-4-|3-6-8-6-|7-4-2---','3765','7-5-3-5-|9-7-4-7-|8-6-3-6-|7-5-2---'],
usta3:[116,'D',62,'bossa','flut','tuslu','1473','5--31-3-|6--46-8-|7--42-4-|5--73---','4171','8--64-6-|5--38-5-|4--27-4-|3--11---'],
usta4:[118,'h',57,'tango','akordeon','keman','1551','1--35-3-|7--52-5-|5--72---|3-2-1---','4151','8--64-6-|5--31-3-|2--57-9-|8-5-3---'],
usta5:[176,'m',57,'cig','keman','flut','1671','5-38-5|6-38-6|7-49-7|8-53--','3745','a-75-7|9-74-7|8-64-6|7-52--'],
usta6:[128,'h',52,'casus','tel','pirinc','1165','1-135-3-|8-7-5-3-|6-5-3-1-|2-z-5---','4145','4-6-8-6-|5-8-5-3-|6-4-1-4-|7-5-2---'],
usta7:[138,'h',55,'suru','keman','tel','1415','1-3-5-8-|6-8-6-4-|5-3-5-1-|2-5-7---','6415','8-6-3-6-|8-6-4-1-|5-8-5-3-|7-9-5---'],
usta8:[144,'h',60,'vals','keman','klarnet','1541','5-3-1-|2-5-7-|6-4-8-|5-3---','6451','8-6-3-|4-6-8-|7-5-2-|3-1---'],
usta9:[152,'D',57,'tren','tel','islik','1341','1-13-5-3|7-75-3-5|6-64-1-4|5-53-1--','7471','9-97-4-7|8-86-4-6|7-74-2-4|3-35-1--'],
usta10:[132,'m',57,'suru','keman','pirinc','1637','1-5-8-7-|6-8-a-8-|a-7-5-7-|9-7-4---','4617','8-6-4-6-|6-3-1-3-|5-8-5-3-|4-7-9---'],
ejder1:[88,'D',50,'halk','flut','ud','1741','1-5-3-5-|7-6-4-2-|4-1-6-5-|5-------','4175','8-7-6-4-|5-6-3-1-|7-6-4-2-|5-4-2---']};
// Biçim: 2 ölçü giriş, A A B A, sonra ikinci çalgıyla A B A A
const FORM=[['i',2],['A',0],['A',2],['B',0],['A',2],['A',1],['B',1],['A',3],['A',2]];

const hz=m=>440*Math.pow(2,(m-69)/12);
const T=id=>{const s=SONG[id];return s&&{id,bpm:s[0],sc:SC[s[1]],root:s[2],st:ST[s[3]],lead:s[4],alt:s[5],A:[s[6],s[7].split('|')],B:[s[8],s[9].split('|')]}};
const note=(t,d)=>t.root+12*Math.floor(d/7)+t.sc[((d%7)+7)%7];
const chordDegs=c=>[c-1,c+1,c+3];
// Eşlik seslerini dar bir aralığa toplar ki akorlar yumuşak geçsin.
const voice=(t,c)=>chordDegs(c).map(d=>{let m=note(t,d);while(m>67)m-=12;while(m<55)m+=12;return m}).sort((a,b)=>a-b);
const bassN=(t,d)=>{let m=note(t,d);while(m>50)m-=12;while(m<38)m+=12;return m};

// Bir ölçünün bütün notalarını verir: {at (onaltılık), k:'n'|'d', ...}. lv: 'tam' (harita), 'sakin' (bulmaca), 'kos' (aksiyon)
function bar(t,sec,vr,i,lv,ly=9){const o=[],st=t.st,[ch,mel]=t[sec==='B'?'B':'A'],c=+ch[i%ch.length],v=voice(t,c),calm=lv==='sakin',run=lv==='kos';
 const sw=x=>st.sw&&x%4===2?x+.6:x,N=(at,ins,m,dur,g)=>o.push({at:sw(at),k:'n',ins,m,dur,g}),D=(at,d,g)=>o.push({at:sw(at),k:'d',d,g});
 for(let s=0;s<st.n;s++){
  const b=ly>0&&st.b[s];if(b&&b!=='.')N(s,'bas',bassN(t,c-1+({f:4,t:2}[b]||0))+(b==='o'?12:0),2.6,.5*(s?.85:1));
  const x=st.c[s];if(x&&x!=='.'){if(x==='x')v.forEach((m,j)=>N(s+j*.06,st.ci,m,1.6,(calm?.13:.17)*(s%8===4?1.1:.9)));else N(s,st.ci,[v[0],v[1],v[2],v[0]+12][x-1],2.4,calm?.22:.27)}
  if(ly>1)for(const d of 'kshmt'){const p=st[d]&&st[d][s];if(p&&p!=='.'&&!(calm&&(d==='s'||d==='h'||d==='k')))D(s,d,(p==='X'?1:.6)*(calm?.45:1))}
  if(run){if(s%4===0)D(s,'k',.9);if(s%2===0&&!st.h)D(s,'h',.45)}}
 if(calm)N(0,'pad',v[1],st.n*.95,.12);
 if(sec!=='i'&&ly>2&&!(calm&&vr===3)){const m=mel[i%mel.length],two=vr===1||vr===3,ins=two?t.alt:t.lead;
  for(let j=0;j<m.length;j++){const q=m[j];if(q==='-'||q==='.')continue;let L=1;while(m[j+L]==='-')L++;const d=DEG[q],g=(calm?.3:.42)*(j===0?1.08:j%2?.86:.96);let n=note(t,d);if(ins==='islik'&&n>79)n-=12;N(j*2,ins,n,L*2*.94,g);
   if(vr>=2&&ly>4&&!calm&&j%2===0&&L>1){let h=d-2;const cd=chordDegs(c).map(z=>((z%7)+7)%7);while(!cd.includes(((h%7)+7)%7))h--;N(j*2,two?t.lead:t.alt,note(t,h),L*2*.9,g*.42)}}}
 return o}

// ---- çalma ----
let BUS=null,cur=null,TM=0,quietT=0,NZ=null;
function noiseBuf(ac){if(NZ&&NZ.sampleRate===ac.sampleRate)return NZ;NZ=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=NZ.getChannelData(0);let x=7;for(let i=0;i<d.length;i++){x=x*16807%2147483647;d[i]=x/1073741823.5-1}return NZ}
// Her şarkının kendi kanalı: ses düzeyi + süzgeç (bulmacada yumuşar) + kısa yankı
function mkBus(ac,out){const g=ac.createGain(),f=ac.createBiquadFilter(),dl=ac.createDelay(1),fb=ac.createGain(),wet=ac.createGain(),cp=ac.createDynamicsCompressor();f.type='lowpass';f.frequency.value=9000;dl.delayTime.value=.27;fb.gain.value=.28;wet.gain.value=.8;
 dl.connect(fb).connect(dl);dl.connect(wet).connect(f);cp.threshold.value=-16;cp.ratio.value=4;f.connect(cp).connect(g).connect(out);g.gain.value=0;return{ac,g,f,dl}}
function playN(B,e,t,step){const ac=B.ac,I=INS[e.ins],f=hz(e.m),dur=Math.max(.05,e.dur*step),v=ac.createGain(),G=e.g*I.g,rel=I.s?.08:.03,end=I.s?dur+rel:Math.min(I.d*1.6,Math.max(dur*1.5,I.d));
 v.gain.setValueAtTime(.0001,t);v.gain.linearRampToValueAtTime(G,t+I.a);
 if(I.s){v.gain.setTargetAtTime(G*I.s,t+I.a,I.d);v.gain.setTargetAtTime(.0001,t+dur,rel*.5)}else v.gain.setTargetAtTime(.0001,t+I.a,I.d/3.2);
 let head=v;if(I.lp){head=ac.createBiquadFilter();head.type='lowpass';head.frequency.setValueAtTime(I.lp[0],t);head.frequency.exponentialRampToValueAtTime(I.lp[1],t+Math.max(.06,Math.min(I.d,dur)));head.connect(v)}
 let lfo=null;if(I.v&&dur>.22){lfo=ac.createOscillator();lfo.frequency.value=I.v[0];const lg=ac.createGain();lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(I.v[1],t+Math.min(.3,dur));lfo.connect(lg);lfo.start(t);lfo.stop(t+end+.1);lfo.out=lg}
 for(const [r,w,a,dt] of I.p){if(f*r>9000)continue;const os=ac.createOscillator(),og=ac.createGain();os.type=w;os.frequency.value=f*r;if(dt)os.detune.value=dt;og.gain.value=a;if(lfo)lfo.out.connect(os.detune);os.connect(og).connect(head);os.start(t);os.stop(t+end+.1)}
 v.connect(B.f);if(I.dl){const s=ac.createGain();s.gain.value=I.dl;v.connect(s).connect(B.dl)}}
function playD(B,e,t){const ac=B.ac,v=ac.createGain();v.connect(B.f);
 const nz=(ty,f,g,d)=>{const n=ac.createBufferSource(),fl=ac.createBiquadFilter();n.buffer=noiseBuf(ac);fl.type=ty;fl.frequency.value=f;v.gain.setValueAtTime(g*e.g,t);v.gain.exponentialRampToValueAtTime(.0001,t+d);n.connect(fl).connect(v);n.start(t,(t*7.3)%.7,d+.02)};
 if(e.d==='k'||e.d==='t'){const o=ac.createOscillator(),K=e.d==='k';o.type=K?'sine':'triangle';o.frequency.setValueAtTime(K?130:920,t);o.frequency.exponentialRampToValueAtTime(K?46:720,t+(K?.09:.03));v.gain.setValueAtTime((K?.6:.13)*e.g,t);v.gain.exponentialRampToValueAtTime(.0001,t+(K?.2:.07));o.connect(v);o.start(t);o.stop(t+.25)}
 else if(e.d==='s')nz('bandpass',1900,.2,.11);else if(e.d==='h')nz('highpass',7500,.06,.045);else nz('bandpass',5200,.075,.05)}
const stepOf=(t,lv)=>60/t.bpm/4/(lv==='kos'?1.14:1);
function playBar(B,t,sec,vr,i,lv,ly,t0){const st=stepOf(t,lv);for(const e of bar(t,sec,vr,i,lv,ly)){const at=t0+e.at*st;e.k==='n'?playN(B,e,at,st):playD(B,e,at)}return t.st.n*st}

// ---- hangi müzik, hangi hava ----
let inMenu=1;const VOL={2:.28,1:.13,0:0};
const mus=()=>{const v=E.SET.mus;return v==null?2:v};
const want=()=>{const s=E.S;return inMenu||!s||!s.started||!E.C?'menu':SONG[E.C.id]?E.C.id:'menu'};
const level=()=>{const s=E.S;if(cur&&cur.t.id==='menu')return 'tam';const n=s&&s.scene;if(n==='map'||n==='son')return 'tam';if(document.getElementById('gatel'))return 'kos';return 'sakin'};
// Suskun Orkestra: müzik eşlikle başlar, çözülen her çalgı ezgiye bir katman ekler.
const layers=()=>{const s=E.S;if(!cur||cur.t.id!=='vaka13'||!s||s.done.final||s.scene==='son')return 9;return Object.keys(s.done).filter(k=>s.done[k]).length};
// Dinleme borusuyla ses aranan sahnede müzik geri çekilir.
const boru=()=>{const s=E.S,n=s&&E.C&&E.C.scenes[s.scene];return !!(n&&n.voice&&s.tools&&s.tools.boru&&n.voice())};
function stop(){if(!cur)return;const c=cur;cur=null;try{c.B.g.gain.cancelScheduledValues(0);c.B.g.gain.setTargetAtTime(0,c.B.ac.currentTime,.18)}catch(_){}setTimeout(()=>{try{c.B.g.disconnect()}catch(_){}},1200)}
function tick(){const ac=E.AC;if(!ac||ac.state!=='running')return;const on=E.SET.snd&&mus();if(!on){stop();return}
 const id=want();if(cur&&cur.t.id!==id)stop();
 if(!cur){const t=T(id),B=mkBus(ac,ac.destination);cur={t,B,next:ac.currentTime+.25,f:0,b:0}}
 const now=ac.currentTime,lv=level(),q=now<quietT;
 cur.B.g.gain.setTargetAtTime(q?0:VOL[mus()]*(lv==='sakin'?.72:1)*(boru()?.25:1),now,q?.08:.35);cur.B.f.frequency.setTargetAtTime(lv==='sakin'?3800:9000,now,.4);
 if(cur.next<now-.05)cur.next=now+.05;
 while(cur.next<now+.35){const [sec,vr]=FORM[cur.f],n=sec==='i'?2:4;cur.next+=playBar(cur.B,cur.t,sec,vr,cur.b,lv,layers(),cur.next);if(++cur.b>=n){cur.b=0;cur.f++;if(cur.f>=FORM.length)cur.f=1}}}
E.on('menu',()=>{inMenu=1;tick()});E.on('go',()=>{inMenu=0;tick()});E.on('start',()=>{inMenu=0});E.on('close',()=>{inMenu=0});
// Dinleme gerektiren yerlerde müzik kısa süre susar.
E.quiet=s=>{if(E.AC)quietT=Math.max(quietT,E.AC.currentTime+s)};
const n0=E.SFX.note;E.SFX.note=i=>{E.quiet(2.6);n0(i)};
const MN=['kapalı','kısık','açık'];
E.muzik={SONG,ST,INS,SC,FORM,DEG,T,bar,mkBus,playBar,stepOf,chordDegs,level,want,label:()=>MN[mus()],cycle:()=>{E.SET.mus=(mus()+2)%3;E.save();tick()},get cur(){return cur&&{id:cur.t.id,f:cur.f,b:cur.b,lv:level(),q:!!(E.AC&&E.AC.currentTime<quietT)}}};
TM=setInterval(tick,90);
})();
