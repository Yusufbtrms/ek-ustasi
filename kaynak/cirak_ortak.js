// Çırak bölümleri için ortak parçalar: Öğretmen Nazım'ın öğütleri, bir kerelik ders pencereleri,
// köy çizimleri ve fenerli harita işaretleri. Çırak vakaları kısa ve öğreticidir; her biri tek bir şey öğretir.
(()=>{
const E=EK,SFX=E.SFX;
const S=()=>E.S;
const CR={};
// Nazım'ın küçük portresi (öğüt kutusunda)
const FACE=`<svg viewBox="-20 -20 40 40" aria-hidden="true"><circle r="19" fill="#2a2440" stroke="#ffcf6b" stroke-width="1.5"/><circle cy="-2" r="9" fill="#e8d8c0"/><path d="M-9 -6 Q0 -16 9 -6 Q6 -12 0 -12 Q-6 -12 -9 -6Z" fill="#7a6a5a"/><circle cx="-4" cy="-2" r="3" fill="none" stroke="#2a2440" stroke-width="1.2"/><circle cx="4" cy="-2" r="3" fill="none" stroke="#2a2440" stroke-width="1.2"/><path d="M-1 -2 H1" stroke="#2a2440" stroke-width="1"/><path d="M-3 4 Q0 6 3 4" stroke="#2a2440" stroke-width="1" fill="none"/><path d="M-14 19 Q-12 8 0 8 Q12 8 14 19" fill="#4a5a7a"/></svg>`;
CR.tip=t=>`<div class="tip">${FACE}<p><b>Öğretmen Nazım:</b> ${t}</p></div>`;
// Bir kerelik ders penceresi: oyuncu bir şeyi ilk kez yaptığında/gördüğünde açılır.
CR.coach=(id,h,t,art)=>{const s=S();if(!s||!s.st)return;s.st.coach=s.st.coach||{};if(s.st.coach[id])return;s.st.coach[id]=1;
 setTimeout(()=>{if(!E.S.started||E.S.final)return;const ov=document.getElementById('ov');if(ov&&!ov.hidden){delete E.S.st.coach[id];return}E.overlay(`<div class="op">${art?`<svg viewBox="0 0 300 140" aria-hidden="true">${art}</svg>`:''}<h2>${h}</h2>${CR.tip(t)}<div class="row"><button class="btn pri" data-k="close">Anladım</button></div></div>`)},450)};
// Silüetler. k: nazim, cirak, cocuk1..3, tavuk, horoz, keci
CR.person=(k,x,y,s=1,F='#2a2440',glow='#ffe8d0')=>{const st=`stroke="${glow}" stroke-width="1.2"`;
 const extra={nazim:`<circle cx="-6" cy="-100" r="5" fill="none" stroke="#fff8ec" stroke-width="1.5"/><circle cx="6" cy="-100" r="5" fill="none" stroke="#fff8ec" stroke-width="1.5"/><path d="M22 -70 L40 -92" stroke="#fff8ec" stroke-width="3"/>`,
  cirak:`<path d="M-16 -108 Q0 -126 16 -108 L20 -104 H-20Z" fill="${F}" ${st}/><g transform="translate(30,-46)"><path d="M0 -14 V-22" stroke="${glow}"/><rect x="-7" y="-14" width="14" height="18" rx="2" fill="#ffcf6b"/></g>`,
  cocuk1:`<path d="M-15 -104 Q-20 -86 -10 -84 M15 -104 Q20 -86 10 -84" stroke="${F}" stroke-width="6" fill="none"/>`,
  cocuk2:`<path d="M-14 -112 L0 -124 L14 -112Z" fill="${F}" ${st}/>`,
  cocuk3:`<circle cx="0" cy="-118" r="6" fill="${F}" ${st}/>`}[k]||'';
 const small=k.startsWith('cocuk')?.78:1;
 if(k==='tavuk'||k==='horoz')return `<g transform="translate(${x},${y}) scale(${s})" fill="${F}"><ellipse cx="0" cy="-20" rx="22" ry="17"/><circle cx="16" cy="-40" r="9"/><path d="M24 -40 L32 -37 L24 -34Z" fill="#f4c050"/>${k==='horoz'?`<path d="M12 -50 Q16 -60 20 -50 Q24 -58 26 -48" fill="#e05a4a"/><path d="M-20 -26 Q-40 -50 -30 -14" fill="${F}"/>`:''}<path d="M-4 -4 V4 M6 -4 V4" stroke="${F}" stroke-width="3"/></g>`;
 if(k==='keci')return `<g transform="translate(${x},${y}) scale(${s})" fill="${F}"><ellipse cx="0" cy="-34" rx="34" ry="18"/><path d="M26 -44 L42 -58 L48 -44 L40 -36Z"/><path d="M40 -58 Q36 -72 30 -70 M44 -58 Q46 -72 52 -70" stroke="${F}" stroke-width="3" fill="none"/><path d="M-24 -20 V0 M-12 -20 V0 M14 -20 V0 M24 -20 V0" stroke="${F}" stroke-width="5"/><path d="M44 -40 L46 -30" stroke="${F}" stroke-width="3"/></g>`;
 return `<g transform="translate(${x},${y}) scale(${s*small})"><path d="M-26 0 Q-32 -60 -14 -84 Q0 -94 14 -84 Q32 -60 26 0Z" fill="${F}" ${st}/><circle cx="0" cy="-100" r="15" fill="${F}" ${st}/>${extra}</g>`};
CR.school=(x,y,s=1,F='#2a2440',win='#ffe08a')=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-110 0 V-90 L0 -150 L110 -90 V0Z" fill="${F}"/><rect x="-14" y="-190" width="28" height="44" fill="${F}"/><path d="M-20 -190 L0 -206 L20 -190Z" fill="${F}"/><circle cy="-170" r="7" fill="${win}" opacity=".8"/>${[-70,-30,30,70].map(wx=>`<rect x="${wx-12}" y="-74" width="24" height="30" rx="2" fill="${win}" opacity=".75"/>`).join('')}<rect x="-14" y="-44" width="28" height="44" fill="#000" opacity=".35"/></g>`;
CR.tree=(x,y,s=1,F='#2a2440')=>`<g transform="translate(${x},${y}) scale(${s})" fill="${F}"><rect x="-6" y="-60" width="12" height="60"/><circle cy="-80" r="36"/><circle cx="-26" cy="-62" r="24"/><circle cx="26" cy="-62" r="24"/></g>`;
CR.house=(x,y,s=1,F='#2a2440',win='#ffe08a')=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M-50 0 V-56 L0 -96 L50 -56 V0Z" fill="${F}"/><rect x="-30" y="-44" width="20" height="20" fill="${win}" opacity=".7"/><rect x="10" y="-36" width="20" height="36" fill="#000" opacity=".3"/></g>`;
CR.fence=(y,F='#2a2440')=>`<g fill="${F}">${Array.from({length:16},(_,i)=>`<path d="M${i*40+8} ${y} V${y-34} L${i*40+16} ${y-42} L${i*40+24} ${y-34} V${y}Z"/>`).join('')}<rect x="0" y="${y-26}" width="600" height="6"/></g>`;
// Harita işareti: fenerli direk + yer adı. done: yeşil tik. lock: soluk.
CR.mark=(k,nm,x,y,{done,lock,hot,ink='#2a2440',gold='#ffcf6b',key}={})=>`<g ${lock?'opacity=".45"':`data-k="${key||'go:'+k}" style="cursor:pointer"`}>${lock?'':`<circle cx="${x}" cy="${y}" r="52" fill="transparent"/>`}${hot&&!lock?`<circle cx="${x}" cy="${y-30}" r="34" fill="${gold}" opacity=".25" class="tw"/>`:''}<path d="M${x} ${y} V${y-40}" stroke="${ink}" stroke-width="4"/><g transform="translate(${x},${y-48})"><path d="M-10 -12 H10 L13 12 H-13Z" fill="${done?'#9ff3c0':lock?'#5a5470':gold}" stroke="${ink}" stroke-width="2"/><path d="M-12 -12 L0 -22 L12 -12" fill="${ink}"/></g><rect x="${x-74}" y="${y+6}" width="148" height="30" rx="9" fill="${ink}" opacity=".88"/><text x="${x}" y="${y+27}" text-anchor="middle" font-family="Cinzel,serif" font-weight="700" font-size="14" fill="#fff4dc">${nm}${done?' ✓':''}</text></g>`;
CR.back=`<button class="btn" data-k="go:map">Haritaya dön</button>`;
// Çırak vakalarının ortak ayarları (her vaka kendi değerleriyle üstüne yazar).
CR.base={tier:'cirak',runes:[],startLenses:[],lenses:{},oilRate:.18,
 ranks:[[0,'Çalışkan Çırak']],teaser:'',letterTitle:'Mektup'};
// Zinciri olmayan vakalarda mektup sırası yine de üretilmeli.
CR.ltr=(R,o)=>{do{o.ltrOrd=R.shuffle([0,1,2])}while(o.ltrOrd.join()==='0,1,2');do{o.ltrFlip=[0,1,2].map(()=>R.int(2))}while(!o.ltrFlip.some(Boolean));return o};
EK.cirak=CR;
})();
