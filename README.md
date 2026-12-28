# Ek Ustası

Gece masalı tarzında, telefonda dik ekranda oynanan bir gizem ve bulmaca oyunu.
Sen **Fenerci**sin: fenerinin ışığı gizli izleri gösterir, mühürlerin kelimeleri değiştirir.

**Oyna:** https://yusufbtrms.github.io/ek-ustasi/

## Giriş ekranı ve bölümler
Oyun tam ekran bir giriş ekranıyla açılır: gece (ya da gündüz) köyü manzarası ve fener logosu.
- **Rütbe çubuğu:** şimdiki rütbe, bir sonrakine kalan puan (dokununca Harita açılır).
- **Öğretmen Nazım'ın günün sözü:** her gün değişen kısa bir öğüt.
- **Sıradaki vaka kartı:** yarım kalan vaka varsa "Devam"; yoksa çözülmemiş ilk açık bölüm, tek dokunuşla bölüm sayfasına götürür. Hepsi çözüldüyse Usta zorluğunda yeniden denemeyi önerir.
- Sıradaki vaka kartının altında aynı biçimde, alt alta iki uzun kart: **Tekli mod** (çözülen vaka sayısı) ve **Çok oyunculu mod** (Yakında: düello, ortak vaka).
- Altta ikonlu beş düğme: Müze (Lonca Müzesi), Puan, Harita, Rozetler, Ayarlar.
- En altta **Nasıl oynanır?**.

**Oyun ekranı:** durum çubuğu tek satırdır ve ikonludur: yıldız (puan), ateş böceği, parça, göz (gizli noktalar), alev (yağ), saat (süre). Değer değişince kutu kısaca parlar. Kutulara dokununca ne oldukları anlatılır. **Görevler** düğmesi üst çubukta, Defter ve Pano'nun yanındadır. Kutular her temada koyu cam zemin üzerinde açık yazılıdır; dar ekranlarda süre puanı yalnızca duraklatma menüsünde görünür.
**Tekli mod** bölüm listesini üç sekmede açar: **Çırak**, **Kalfa**, **Usta**. Her bölümün resmi, durumu (Yeni / Devam ediyor / Çözüldü / Kilitli), fenerleri ve en iyi puanı görünür. Bölüme dokununca o bölümün sayfası açılır: kısa tanıtım, en iyi puan ve Başla. Vaka kodu isteğe bağlı. Hiç vaka çözmemiş oyuncuya ilk açılışta "Oyuna yeni misin?" diye sorulur: Çırak'tan başlayabilir ya da "Bu türü biliyorum" deyip doğrudan Kalfa'ya geçebilir. Her bölüm resimli kısa bir giriş hikâyesiyle başlar ve kendi renk tonuna sahiptir.

Oyun sırasında sağ üstteki **☰** düğmesi oyunu duraklatır: Devam et, Defter, Pano, müzik, ses, Ayarlar, Nasıl oynanır, Bölümler ve Ana menü. Bölüm bitince sade bir sonuç ekranı çıkar: rütbe, toplam puan, kısa özet, yeni rozetler ve Sıradaki bölüm; puan dökümü ve sıralama katlanır bölümlerdedir.

## Oyuncu profili
Giriş ekranının sağ üstündeki profil çipi profil sayfasını açar.
- **Takma ad ve simge:** Tekli moda ilk girişte sorulur ("Şimdi değil" ile geçilebilir). Takma ad 3–16 karakter olur; harf, rakam, boşluk, nokta, tire ve alt çizgi kullanılabilir. Basit bir uygunsuz kelime filtresi vardır. 8 simgeden biri seçilir.
- **İstatistikler:** rütbe ve bir sonraki rütbeye kalan puan, toplam puan, çözülen vaka, rozet, bitirilen oyun, en iyi oyun, başlangıç tarihi. Her cihaz rastgele bir oyuncu numarası alır.
- **Kayıt yedeği:** "Kaydı yedekle" bütün ilerlemeyi (yarım kalan vaka dahil) sıkıştırılmış kısa bir koda çevirir (`EKU2Z.` ile başlar). "Kaydı geri yükle" bu kodu başka cihazda açar; önce kaydın özetini gösterir ve onay ister. İçinde işaretleme karakteri olan ya da yapısı bozuk kodlar reddedilir.

## Görünüm ve süre
- **Görünüm:** Ayarlar'da **Gece (koyu)** ya da **Gündüz (açık)** seçilir. Açık modda paneller, menüler ve düğmeler krem ve turkuaz tonlarına döner; oyun sahneleri ve giriş ekranı gece masalı havasını korur.
- **Süre sayacı:** Oyun sırasında üstteki bilgi satırında oynama süresi görünür. Duraklatma menüsü, ana menü ya da uygulama arka plandayken sayaç durur. Süre bonusu ve bitiş ekranındaki süre bu sayaçtan hesaplanır.

## Erişilebilirlik ve kayıt
**Ayarlar › Erişilebilirlik:**
- **Yazı boyutu:** Normal, Büyük (×1,15), En büyük (×1,3). Menülerdeki, paneldeki ve bildirimlerdeki bütün yazılar büyür.
- **Renk körü desteği:** fener camlarında şekil (○ normal, ▲ mavi, ■ kırmızı), Vaka 7 halısında renk başına şekil, Vaka 10 yankı kuyusunun taşlarında şekil, Vaka 6 iskelesinde sorulan şamandırada yıldız, Vaka 8 boya karışımında oran yakınlığı göstergesi (yalnız doğru oranda %100).
- **Hareketi azalt:** süs animasyonları durur, bölüm giriş efektleri kısalır. Telefonda "hareketi azalt" açıksa ilk açılışta kendiliğinden açık gelir. Oyunun parçası olan hareketler (ör. bardak oyunu) korunur.
- Ses gerektiren bulmacaların hepsinde görsel bir karşılık vardır.

**Otomatik kayıt:** Oyuncunun kaydet düğmesine basması gerekmez. İlerleme her hamleden kısa süre sonra, uygulama arka plana atılınca, sayfa kapanırken ve oyun sırasında her 15 saniyede bir cihaza kaydedilir.

## Çevrimiçi dönem için ilkeler (henüz yapılmadı)
- **Kayıt hep otomatik:** Bulut kaydı da oyuncudan bir şey istemeden, arka planda olur. İnternet yoksa sıraya alınır, gelince gönderilir.
- **Hesap bağlama:** Oyuncu önce misafir hesabıyla oynar (bugünkü yerel profil). İsterse Google / Apple ile ya da e-postasına gelen tek kullanımlık bağlantıyla hesabını bağlar. Başka bir cihazda aynı yolla girince ilerlemesi doğrudan gelir; kod yapıştırmak gerekmez. İki cihazda farklı ilerleme varsa her vakada en iyi sonuç birleştirilir. Kayıt yedeği kodu, hesap gelene kadar geçici çözümdür.
- **Sohbet:** Çok oyunculu modda oyun içi sohbet olacak. Önce hazır mesajlar ve ifadeler; serbest yazı filtreli olur. Oyuncu engelleme ve şikâyet, sunucu tarafında küfür denetimi bulunur, çocuk oyuncular için serbest yazı kapatılabilir. Takma ad kuralları (profil) buna göre kuruldu.

## Nasıl oynanır
Menüdeki **Nasıl oynanır?** bağlantısı oyunun döngüsünü 6 resimli sayfada anlatır: haritada dolaş → fenerle saklı şeyleri bul → bulmacaları çöz → Defter'de mektubu birleştir → Pano'da cevabı kanıt kartlarıyla çıkar → puan ve ödüller. Hiç vaka çözmemiş bir oyuncu ilk vakaya başladığında rehber kendiliğinden açılır (bir kez); atlanabilir.

## Öğretici ve yardım
Yeni oyuncuyu **Öğretmen Nazım** adım adım götürür. Ekranın geri kalanı kararır, gösterilen yer parlayan bir halkayla vurgulanır, yanında Nazım'ın balonu çıkar (`kaynak/rehber.js`).
- **Kısa ve basit:** her balon en çok 6–8 kelime ve tek bir iş söyler. Dokunulacak yerde bir **el işareti** (dokun / sürükle) oynar.
- **İlk giriş:** yeni oyuncu menüdeki büyük karta dokununca doğrudan Çırak 1'e girer; profil, liste ve uzun tanıtım araya girmez.
- **Çırak 1–4 öğretici:** her yeni özellik ilk kullanıldığı anda gösterilir.
  - Çırak 1: harita, fenerle aramak (parmağını sürükle).
  - Çırak 2: bulmaca, ipucu. Çırak 3: Defter, mektup, gizli yazı. Çırak 4: konuşmak, kanıt kartı, Pano.
  - Yağ azalınca bir kez "Işık azalıyor!" uyarısı çıkar. "Öğreticiyi atla" ile her zaman geçilebilir.
- **Fenerci Adayı Belgesi:** Çırak 1–4 bitince bitiş ekranında oyuncunun adıyla bir belge ve **Fenerci Adayı** rozeti verilir.
- **Görevler:** durum çubuğundaki "Görevler" kutusu yerleri, bulmacaları, Pano sorularını, mektubu, finali ve gizli noktaları listeler; en üstte "Şimdi" ne yapılacağını söyler.
- **Takıldın mı?:** Çırak'ta 45, Kalfa'da 80 saniye hiçbir şey yapılmazsa Nazım sıradaki adımı gösterir (en çok 2,5 dakikada bir). Usta'da çıkmaz.
- **Durum çubuğu:** kutulara dokununca ne oldukları anlatılır; yağ azsa ateş böcekleriyle doldurma önerilir.
- **Ayarlar → Öğretici:** "Takıldın mı?" yardımını kapat/aç; öğreticiyi baştan göster.
- Görünüm cilası: düğmelere basma efekti, pencere ve panel açılış geçişleri ("Hareketi azalt" açıksa kapalı).

## Sade dil ve merak bağları
Arkadaş geri bildirimi: "çok yazı var, sürükleyicilik önemli". Buna göre:
- **Çırak 1–10:** bütün metinler kısa cümlelere indi (çoğu ≤10 kelime). Önemli kelime kalın; ek kuralları okla gösterilir (**e, i, ö, ü** → -ler). Öğreticiyi tekrar eden ipuçları kaldırıldı.
- **Kalfa 1–10:** uzun açıklamalar yaklaşık üçte bir kısaldı; bulmaca kuralı tek cümlede.
- **Merak bağları** (`kaynak/merak.js`): her bölümün bir merak sorusu ve bir özeti var.
  - **Merak kartı:** bölüm bitince sıradaki bölümün karartılmış resmi ve sorusu çıkar ("Bahçeyi bir gecede kim darmadağın etti?"). Karta dokununca sıradaki bölüm açılır.
  - **Menü:** "Sıradaki" kartında bölümün yerine merak sorusu yazar.
  - **Önceki bölümde:** bölüm sayfasında bir satırlık özet (önceki bölüm çözüldüyse).
- **Daha sade giriş:** bölüme girerken açılış sayfaları çıkmaz, oyun hemen başlar. Durum çubuğunda ve duraklatma menüsünde süre puanı yazmaz; puanlama **Nasıl oynanır**'ın son sayfasında anlatılır.
  - Çırak bölümlerinin sonları "— U." imzası ve Nazım'ın tuhaflıklarıyla (tebeşir tozu, kırmızı mürekkep) Kalfa'ya merak taşır.

## Kalfa aksiyon anları
Kalfa vakalarında, Pano'daki soruları çözüp **son yere** (değirmen, kanal, depo…) ilk kez gidince önce kısa bir aksiyon anı oynanır. Her vakada başka bir oyun var; hikâyeye bağlı ve 10–15 saniye sürer (`kaynak/aksiyon.js`, `kaynak/kalfa_aksiyon.js`):

| Vaka | Aksiyon anı | Ne yapılır |
|---|---|---|
| 1 · Değirmencinin Kaybı | Kurdun gölgesi | Kurt arkasını dönünce "İlerle"; bakınca dur. |
| 2 · Kuyudaki Ses | Taşkın | Su yükselirken "Tırman"; ip kırmızı sallanınca bekle. |
| 3 · Kayıp Harfler | Hırsızın izi | Belirip kaybolan izlere hemen dokun (10 iz). |
| 4 · Gölge Tiyatrosu | Perdedeki gölge | Perdedeki gölgeyi veren kuklayı hızlı seç (6 tur). |
| 5 · Rasathane | Çatlayan buz | Buz kırılmadan yandaki sağlam buza atla, 14 sn dayan. |
| 6 · Sisli Fener | Kaçakçı işaretleri | Fenerini denizdeki ışıkların üstüne götür (6 işaret). |
| 7 · Kum Saati | Kum fırtınası | Ok hangi yönü gösterirse o düğmeye bas (8 rüzgâr). |
| 8 · Cam Sera | Arı sürüsü | Çiçeğe uçan arılara dokunup kov, 14 sn koru. |
| 9 · Ebru Atölyesi | Son damla | Halka altına gelince "Damlat" (5 isabet). |
| 10 · Son Fener | Son kovalamaca | "Koş" ile arayı kapat; fıçı gelince "Zıpla". |
| 11 · Şekerci Dükkânı | Şeker yağmuru | Kavanozu gezdir, 10 şeker yakala, biberden kaç. |
| 12 · Balon Şenliği | Dar geçit | "Ateşle" ile yüksel, kayaların arasından 7 geçit geç. |
| 13 · Suskun Orkestra | Son prova | Nota sarı çizgiye gelince altındaki tuşa bas (12 nota). |
| 14 · Derin Mavi | Basınç yükseliyor | Kırmızıya yaklaşan vanaya dokun, 15 saniye dayan. |
| 15 · Oyuncak Fabrikası | Kutu kulesi | Sallanan kutuyu tam üste bırak, 8 kutu diz. |
| 16 · Lunapark Gecesi | Ördek avı | Geçen sarı ördeklere dokun, bombalara dokunma. |
| 17 · Gece Radyosu | Frekans kaçıyor | ◀ ▶ ile ibreyi kayan yeşil alanda tut. |
| 18 · Orman Kampı | Ateşi koru | Damlalara ateşe düşmeden dokun. |
| 19 · Büyük Maç | Kaleci sensin | Topun gittiği yere atla, 8 kurtarış yap. |
| 20 · Sabah Baskısı | Son baskı | Boş sayfa kalıbın altına gelince "Bas". |
| 21 · Uzay Kampı | Yumuşak iniş | Motorla yavaşla, 3 kez yumuşak in. |
| 22 · Sihirbazlar Kulübü | Hangi şapkada? | Karışan şapkalardan tavşanlı olanı gözle takip et. |
| 23 · Korsan Adası | Ateş serbest | Gülle geç varır: geminin gideceği yere nişan al. |
| 24 · Buz Oteli | Slalom | Bayrakların arasından kay. |
| 25 · Çılgın Mucit | Dişli ayırma | Dişliyi rengine göre ayır; kutular yer değiştirir. |

- **Zorluk:** Kolay denemede oyun biraz yavaş, Usta denemesinde biraz hızlıdır.
- **Kaybedince** ekran sarsılır, −15 puan, yeniden denenir. İki kayıptan sonra **Kolay geç** (−30 puan) çıkar.
- Bir kez kazanınca o vakada bir daha oynanmaz; son yere doğrudan girilir.
- Usta kapıları da aynı motoru kullanır.

## Puan tablosu
Dört sekme:
- **Bölümler:** seviyelere göre gruplu; her bölümün en iyi süresi, en iyi puanı ve Usta denemesi puanı, toplam puan, çözülen vaka. Tablonun hemen üstündeki **Sıralama** satırı, toplam puanınla genel sıralamada kaçıncı olduğunu gösterir; dokununca Genel sekmesi açılır.
- **Genel:** bütün bölümlerdeki en iyi puanların toplamına göre ilk 10 oyuncu. İlk 10'da değilsen kendi sıran altta ayrıca görünür.
- **Haftalık** (her pazartesi sıfırlanır) ve **Aylık** (her ayın başında sıfırlanır): yalnızca çok oyunculu modda kazanılan puanlar girer. Çok oyunculu mod gelene kadar boş.

Genel sıralama şimdilik yalnızca bu cihazdaki oyuncuyu içerir; çevrimiçi servis gelince `EK.setGenel([{n,s,av,id}])` ile bütün oyuncular eklenecek.

## Puanlama ve denge
- **Puan:** her bulmaca +100, birleşen mektup +50, her gizli nokta +150; hata Çırak'ta −10, Kalfa'da −15; ipucu −25.
- **Süre puanı:** Her bölümün bir *hedef süresi* var: bulmaca sayısı × 1,25 dk (Çırak), × 1,8 dk (Kalfa), × 2,1 dk (Usta); Usta denemesinde hedef 1,2 kat uzun. Tam süre puanı bölümün azami puanının %12'si (Çırak ≈70–110, Kalfa ≈190). Süre puanını yalnızca gerçekten hızlı oyuncular alır. Basamaklar:

  | Bitirme süresi | Süre puanı |
  |---|---|
  | Hedefin yarısı içinde | tam |
  | Hedefin ¾'ü içinde | ¾ |
  | Hedef süre içinde | yarım |
  | Hedefin 1¼ katı içinde | ¼ |
  | Daha uzun | yok |

  Örnek: İlk Fener (4 bulmaca, hedef 5 dk): 2,5 dk içinde +70, 4 dk +55, 5 dk +35, 6,5 dk +20, sonrası 0. Kalfa vakası (hedef 16 dk): 8 dk +190, 12 dk +145, 16 dk +95, 20 dk +50. Bitirilen bölümlerin en iyi süresi bölüm listesinde, bölüm sayfasında ve puan tablosunda görünür. Oyun sırasında sayacın yanında o an kazanılacak süre puanı görünür; duraklatma menüsü bir sonraki basamağa ne kadar kaldığını söyler; bölüm sayfasında hedef süre, puan dökümünde basamaklar yazar.
- **Rütbe eşikleri** her bölümün azami puanından otomatik hesaplanır (azami = bulmaca×100 + mektup 50 + gizli×150). Çırak: en üst rütbe azami puan. Kalfa/Usta: en üst azami−50, orta azami×0,65. Yeni bölümler de bu kurala uyar.
- **Fener yağı:** Çırak'ta sahnede yaklaşık 15 dakika, Kalfa'da yaklaşık 10 dakika yeter (yağ kandili +35, ateş böceği +50). Usta zorluğunda 1,4 kat hızlı biter.
- **Denge testi (Aralık 2026):** 20 bölümün her biri 300 vaka koduyla (Kalfa'da üç zorlukta) üretildi; hata, takılma ya da tutarsızlık yok. Üç oyuncu tipiyle yapılan simülasyonda usta oyuncu üst, ortalama oyuncu orta, yeni başlayan alt rütbeyi alıyor.
- **Denge testi 2 (Aralık 2026, Usta 6–10):** 30 bölümün hepsi üretildi (Usta 6–10'da 60, ötekilerde 300 kod); hata ya da tutarsızlık yok. Düzeltmeler: fotoğraf farkında boş yere dokunmak artık −25 (Usta kuralı; −10 iken bütün kareleri denemek düşünmekten ucuzdu), fener panosu her kodda 9–15 dokunuşla çözülür (önce 6–18), olay sırası Usta 6'da en az 6, Usta 9'da en az 8 ipucu verir, Usta 9'un sudokusunda 10 hazır harf var, el yazısı üretimi bazı kodlarda takılmıyor, Usta 1'in kayan raf bulmacası 4 kat hızlı üretiliyor (aynı kodlar aynı bulmacayı verir). Simülasyonda (her dosya 3000 oyun) usta oyuncu Usta 6–10'da %82–86 üst rütbe alıyor; ortalama oyuncunun orta rütbe şansı Usta 1–6'da yaklaşık %60, Usta 7–9'da %50–55, Usta 10'da %39: final bilerek en zoru.

## Seviyeler: Çırak, Kalfa, Usta

> **Deneme sürümü:** Şu an bütün bölümler açık (`kaynak/motor.js` içinde `OPENALL=true`). Yayından önce `false` yapılınca kilitler geri gelir.
Bölümler zorluğa göre üç seviyeye ayrılır; her bölüm kendi seviyesinde oynanır.
- **Çırak** (puan ×0,7): Fenerci'nin çıraklığı. Öğretmen Nazım her bölümde bir şey öğretir; bölümler kısa, yağ yavaş biter. 10 bölüm.
- **Kalfa** (puan ×1): Oyunun asıl vakaları (Vaka 1–27). Çırak'ın ilk 5 bölümü bitince açılır; ya da "Bu türü biliyorum, Kalfa'dan başla" ile hemen açılır. En çok bölüm bu seviyede olacak.
- **Usta** (puan ×1,5): **Lonca Arşivi**, Fenerciler Loncası'nın kapanmamış eski dosyaları. Ayrıntılar aşağıda, "Usta: Lonca Arşivi" bölümünde.

**Usta denemesi:** Çözülmüş bir Kalfa vakası, bölüm sayfasından daha zor bulmacalarla yeniden oynanabilir (puan ×1,5): uzun diziler, 5×5 mantık çizelgesi, değişmeyen şifre tahtası, sahte delikli harita, 6 kavşaklı kanal, yağ hızlı biter. Aynı kod Usta denemesinde farklı bulmacalar verir.

## Çırak bölümleri
| Bölüm | Öğrettiği | Hikâye |
|---|---|---|
| 1 · İlk Fener | Haritada dolaşmak, fenerle saklı şeyleri bulmak | Okul zilinin tokmağı kayboldu. |
| 2 · Harf Bahçesi | Bulmaca, ipucu düğmesi, parçalardan şifre | Bahçe kulübesinin kilidi. |
| 3 · Yırtık Mektup | Defter, mektubu birleştirmek, mavi cam ve görünmez mürekkep | Gezgin Selim'in mektubu; "Usta" adı ilk kez geçer. |
| 4 · Kurabiye Kavanozu | Konuşmak, kanıt kartı, Pano'da çıkarım; yanıltıcı sözler | Yağmurlu teneffüste boşalan kavanoz. |
| 5 · Fener Bayramı | Hepsi bir arada: fener, 3 bulmaca, mektup, kırmızı cam, konuşma, Pano, fener kilidi | Büyük Fener'in camı çalındı; notta "— U." imzası. |
| 6 · Kayıp Kuzu | Yön bulmak, tepe bilmeceleri, -de/-da/-te/-ta; kanıtla yer çıkarmak | Sisli sabah Çoban Ali'nin kuzusu kayboldu. |
| 7 · Durmuş Saat | Saat okumak, olayları sıraya koymak, -den/-dan; iki soruluk Pano | Saat kulesi gece durdu; kim, saat kaçta? |
| 8 · Güvercin Postası | Kaydırma şifresi, ayna yazısı, heceler; kırmızı camı kendin bulmak | Yolda değiştirilen güvercin mektubu. |
| 9 · Pazar Karmaşası | Mantık çizelgesi, terazi, -lı/-li/-lu/-lü; sahte parayı ayırmak | Cumartesi pazarında sahte paralar dolaşıyor. |
| 10 · Nazım'ın Sınavı | Bitirme sınavı: yön, saat, şifre, çizelge istasyonları ve dört rakamlı kilit | Sınav günü muhtarın tapu defteri kayboldu; imzadaki kıvrım. |

Suçlu, saklama yeri ve bulmacalar vaka koduna göre değişir.

## Lonca Müzesi ve seçimli sonlar

- **Lonca Müzesi** (ana menüde): kapattığın her dosya bir vitrine girer. Çırak, Kalfa ve Arşiv salonları ayrıdır. Çözülmemiş dosyaların vitrini karanlıktır ve yalnız "?" görünür.
- Vitrine dokununca dosyanın künyesi açılır: kapanış yazısı, unvan, her seviyedeki en iyi puan, en iyi süre, bulunan gizli noktalar (eksikler "???"), dosyanın rozeti ve verdiğin karar. Buradan dosyayı yeniden oynayabilirsin.
- Gizli noktalar dosya bitince kayda geçer. Müzeden önce kapatılan dosyalar için bu kayıt, dosya yeniden oynanınca dolar.
- **Seçimli son:** Usta dosyalarında "Dosyayı kapat"a basınca bir karar ekranı açılır; her dosyada üç seçenek vardır (ör. Usta 1: loncaya bildir / sırrı sakla / Ziya'nın izini sür). Seçtiğin sona göre kapanış metni değişir.
- Karar puanı değiştirmez; bitiş ekranında ve müzede görünür ve kayıtta kalır. Sonraki dosyalar (Usta 6 "Fenerci") bu kararları kullanacak.
- Yeni rozet **Vicdan Defteri:** karar isteyen bütün Usta dosyalarında bir karar ver.
- Bir vaka `choices:{q, opts:[{k,n,d,h,t}]}` tanımlarsa karar ekranı kendiliğinden gelir; Kalfa ve Çırak vakalarına da aynı yolla eklenebilir.

## Rozetler ve vaka haritası
- **Rozetler:** 10 genel rozet (ipucusuz, hatasız, bütün gizli noktalar, 15 dakikanın altında, yağ hiç bitmeden, Usta denemesi, İki Fener…) ve her vakaya özel bir rozet.
- **Vaka haritası:** Vakalar seviyelerine göre bir yolculuk haritasında dizili; Kalfa vakalarının altındaki iki fener çözünce ve Usta denemesinde yanar.
- **Fenerci rütbesi:** Her vakadaki en iyi puanların toplamıyla Kıvılcım → Mum → Kandil → Fener → Deniz Feneri.

## Usta: Lonca Arşivi
Usta dosyaları **Kalfa hikâyesinden bağımsızdır**: her dosya kendi başına bir hikâye. Böylece Kalfa vakaları çoğaldıkça (hikâye sürdükçe) Usta dosyalarıyla çelişmez.

- **Açılış Kalfa ilerlemesine bağlı:** 1. dosya 5 Kalfa vakası çözülünce açılır, sonraki her dosya için bir Kalfa vakası daha gerekir (2. dosya 6, 3. dosya 7…) ve önceki dosyanın çözülmüş olması gerekir. Kalfa ile Usta birlikte ilerler.
- **Daha az yardım:** 2 ateş böceğiyle başlanır (Kalfa'da 3); ipucu −50 (Kalfa'da −25); Öğretmen Nazım'ın öğütleri yok.
- **Ağır hatalar:** bulmacada her yanlış −25; Pano'da yanlış çıkarım −60, yanlış kanıt −30. "Kim" sorusu **üç** kanıt ister.
- **Her şey koda göre değişir:** suçlu, saklanma yeri ve bütün bulmacalar.
- **Gündüzden geceye:** Usta dosyaları aydınlıktan karanlığa ilerler. Usta 1 kış günü (krem, ceviz), Usta 2 kasım ikindisi (altın, pas), Usta 3 kış alacakaranlığı (pembe, mor), Usta 4 sisli akşam (koyu petrol yeşili), Usta 5 fırtınalı gece (lacivert, altın). Usta 6–10 suç dosyalarıdır ve zifiri karanlıkta geçer: Usta 6 gece yarısı (mor), Usta 7 yangın gecesi (kor turuncu), Usta 8 zümrüt konak, Usta 9 çelik mavisi tren gecesi, Usta 10 kapkara gece ve altın fener ışığı. Gökyüzü, karanlık oranı, patika zemini ve bölüm listesindeki resim buna uyar.
- **Her dosya başka görünür:** istasyon işaretleri dosyaya özgüdür (Usta 1 açık kitap, Usta 2 çan, Usta 3 mühürlü zarf, Usta 4 pusula); Usta 5'in haritası ve giriş şekli bambaşkadır (aşağıda).
- **Atlas (Usta 1–4):** Usta haritası tek ekran değil, çevrilen bir atlas. Her dosyada üç sayfa var (ör. Çalmayan Çan: Kasaba meydanı, Ocak ağzı, Yeraltı galerisi); her sayfada iki istasyon, kendi çizimi ve sayfa çevirme animasyonu. Üçüncü sayfa (saklanma yeri) Pano'daki üç çıkarım bitince açılır. Sayfalar sağ/sol kenardaki kıvrık köşeden çevrilir.
- **İstasyonlara doğrudan girilir.** Eski patikalar (taşlardan adım adım geçmek: iz, sayı, simge ezberi, kelime) her dosyada aynı olduğu için kaldırıldı.
- **Kapı: her dosyaya özgü aksiyon anı.** Saklanma yerine girmeden önce bir kez oynanır; her dosyada başka bir oyun (`kaynak/aksiyon.js`):

  | Dosya | Kapı | Ne yapılır |
  |---|---|---|
  | Usta 1 · Kâtibin Son Sayfası | Raflardaki hayalet | Rafta beliren hayalete hemen dokun, 6 kez yakala (18 sn). |
  | Usta 2 · Çalmayan Çan | Göçük | Düşen kayalardan ◀ ▶ ile kaç, 12 sn dayan. |
  | Usta 3 · Mühürlü Mektuplar | Donmuş köprü | Rüzgâra karşı ◀ ▶ ile dengede kal, 10 sn. |
  | Usta 4 · Haritacının Mirası | Sisteki kaçak | Fenerini kaçan kişinin üstünde tut, çubuk dolsun. |
  | Usta 5 · Loncanın İlk Feneri | Rüzgârlı merdiven | İğne yeşil alandayken adım at (aşağıda). |
  | Usta 6 · Fenerci | Uçuşan mektuplar | Kara mühürlü mektupları kap, beyazlara dokunma (7 tane). |
  | Usta 7 · Yanan Matbaa | Yanan matbaa | Alev alttan yükselirken makinelerin arasından çıkışa koş. |
  | Usta 8 · Son Akşam Yemeği | Panzehir | Kadeh yeşil yanınca "Kap!"; kırmızıda ve erken basma (5 tur). |
  | Usta 9 · Gece Treni | Tren damında | Köprüde "Eğil", boşlukta "Zıpla" (8 engel). |
  | Usta 10 · Fenerci'nin Yüzü | Fenerin kalbi | Halka çembere oturunca "Yak" (6 kez). |

  Kaybedince dosyanın yaratığı ekranı kaplar (Ayarlar'da **Ani tuzak görüntüleri** kapatılabilir): −25 puan, fener yağı −8, yeniden denenir. İki kayıptan sonra **Kolay geç** (−50 puan) çıkar; kimse takılı kalmaz. Dokunmalar anında alınır (hareketli sahnede bile kaybolmaz).
- Bulmacalar Kalfa'dakilerin tekrarı değil, yeni mekaniklerdir. Usta denemesi yoktur; puan zaten ×1,5. Usta sekmesinde önce Lonca Arşivi dosyaları, altında Kalfa vakalarının Usta denemeleri listelenir.

### Usta 6–10: Suç dosyaları
Beşinci dosyadan sonra Lonca Arşivi suç dosyalarına döner. Beş dosya tek bir hikâyeyle bağlıdır: şehri kırk yıldır şantajla yöneten **Fenerci**. Her dosya Fenerci'nin bir piyonunu yakalatır ve onun hakkında yeni bir iz bırakır: yaşlı ve yorgun bir ses (6), fener oyulmuş bir mühür yüzüğü (7), Lonca'yı kuran beş kişiden biri olduğu (8), adının kuruluş defterinden kazındığı (9). Onuncu dosyada yüzü ortaya çıkar. Fenerci her oyun kodunda dört eski kurucudan başka biridir.

- **Zorluk artar:** "kim" sorusu Usta 8'den itibaren **dört** kanıt ister, kuşkuların kendi anlattıkları yanlış cevabı destekleyen yem kartlar bırakır, bedava film izleme hakkı 2'den 1'e düşer.
- **Yeni mekanikler** (`kaynak/usta_suc.js`, hepsi koda göre değişir):
  - **Sinematograf kaydı (kısa film):** siyah-beyaz, titreyen, çizik ve tanecikli bir film oynar. Saat ilerler, silüetler sokaktan geçer, bazıları kapılardan girer. Sorular ancak kayıt bitince açılır: hangi kapı, saat kaçta, kaç şapkalı, ilk giren ne taşıyordu? Bedava izleme hakkı bitince her izleme −25.
  - **El yazısı:** mektuptaki yazım hatalarını bul (de/da, ki, mı/mi, kesme işareti, herkez/yalnış), sonra aynı alışkanlığı taşıyan kuşkulunun yazısını seç. Usta 10'da iki alışkanlık birden.
  - **Çapraz sorgu:** tanığın ifadesinde kanıtlarla çelişen tek cümleyi ve onu çürüten kanıtı eşle; her itirazla bir sonraki tanık konuşur (2–3 tur).
  - **Şifre çarkı:** 29 harfli Türk alfabesinde kaydırma. Usta 9'da her kelime bir fazla kaydırılmıştır.
  - **Olay sırası:** 6–8 olayı ipuçlarına göre sırala ("önce oldu", "art arda", "arasında tam bir olay var").
  - **Mantık ızgarası:** kim nerede? Yerler soldan sağa sıralı (oda, masa, vagon); 4×4 ya da kurban da dahil 5×5.
  - **Fotoğraf farkı:** önceki ve sonraki fotoğraf arasında 5–6 fark; biri kilit kanıt.
  - **Dizgi kasası:** kurşun harflerle eki doğru sırayla diz.
  - **Terazi:** dokuz kadehten zehirlisini iki tartıda bul.
  - **Parmak izi:** olay yerindeki döndürülmüş izi kayıtlı izle eşle (aynalanmamış).
  - **Finaller:** fener panosu (ışıkları yak), karalama (nonogram), su kilitli sandık (boru döndürme), harfli sudoku (SİNYAL), fener ışını (ayna ve kristaller).
- **Yeni tuzak yaratıkları:** Gölge adam, Alev yüzü, Zehirli yılan, Kara tren, Fenerci maskesi; yeni istasyon işaretleri: mühür, kurşun harf, kadeh, bilet, fener.
- **Kararlar birikir:** Usta 6'nın açılışında Fenerci önceki dosyalardaki kararlarını sana hatırlatır. Usta 10'da maskesini indirince dokuz dosyadaki kararlarından en çok neye güvendiğini söyler (kurallara mı, insanlara mı, sırlara mı); son kararın metni de buna göre değişir.

| Dosya | Suç | Yenilik | Final | Rozet |
|---|---|---|---|---|
| Usta 6 · Fenerci | Şantaj, çalınan berat | El yazısı, çapraz sorgu, şifre çarkı, olay sırası | Fener panosu | Pano Ustası |
| Usta 7 · Yanan Matbaa | Kundaklama | **Kısa film**, mantık ızgarası, fotoğraf farkı, dizgi kasası | Karalama | Makinist |
| Usta 8 · Son Akşam Yemeği | Zehirleme (kurban kurtulur) | Terazi, üç tanıklı sorgu, beş kişilik masa, parmak izi | Su kilitli sandık | Terazi Ustası |
| Usta 9 · Gece Treni | Kayıp kurye | Beş vagonlu ızgara, artan şifre, sekiz olaylı sıra, parmak izi | Harfli sudoku | Kartal Göz |
| Usta 10 · Fenerci'nin Yüzü | Fenerci kim? | Tek bedava izlemeli film, iki alışkanlıklı el yazısı, altı fark | Fener ışını | Tek Kare |

### Usta 1: Kâtibin Son Sayfası
Kırk yıl önce bir kış gecesi loncanın baş kâtibi Ziya, içeriden kilitli okuma salonundan kayboldu. Dün loncaya onun el yazısıyla bir katalog kartı geldi: "Dosyamı kapatmayın." Lonca kütüphanesi, kış gecesi; koyu ahşap, parşömen ve mum ışığı.

- **Bulmacalar:** dökülen katalog kartlarını **Türk alfabesine** göre dizme (C/Ç, I/İ, O/Ö, S/Ş, U/Ü tuzakları), Ziya'nın notlarındaki uzun kelimeleri **kök ve eklerine ayırma** (kitap + lık + lar + ımız + da + ki + ler + den), yanmış nöbet defterinden kayıtlarla salona giriş sırasını çıkarma, satır·kelime **kitap şifresi** ve finalde **kayan raflar**: rafları kaydırıp Ziya'nın defterini aralıktan çıkarma (her kodda en az 13 hamlelik, çözülebilirliği bilgisayarla denetlenmiş dizilim).
- Panoda üç soru: o gece Ziya'yı kim korkuttu (3 kanıt), neden, son defter nerede?
- Dört kuşkulu: Ciltçi Hilmi, Yardımcı kâtip Nermin, Bekçi Fikret, Bağışçı Bedia Hanım. Suçlu koda göre değişir; konuşmalarda biri başkasını gösterir, biri tanıklık eder.
- Özel rozet: **Katalogcu** (katalogu hiç hata yapmadan diz).

### Usta 2: Çalmayan Çan
Otuz yıl önce maden ocağının tavanı çöktüğünde uyarı çanı çalmadı; dün gece tokmağı olmayan çan kendiliğinden bir kez çaldı. Maden kasabası, kasım gecesi.

- **Bulmacalar:** çan kulesinde **dişli çarklar** (son çark kaç tur, hangi yöne döner; aradaki çarklar yalnız yönü değiştirir), maden defterinde **ses olayları** (yumuşama, ünlü düşmesi, ünsüz türemesi, ünlü daralması, benzeşme, kaynaştırma), dört madenciden **tam biri yalancı** (sözlerden yalancıyı ve tokmağın yerini çıkarma), muhasebe odasında **takvim hesabı** (kazadan n gün önce hangi gündü) ve finalde beş çanı kancalar arasında taşıma (büyük çan küçüğün üstüne asılmaz; en kısa yol bilgisayarla hesaplanır).
- Panoda: tokmağı kim söktü, neden (yasak gece vardiyası), tokmak nerede?
- Dört kuşkulu: Madenci başı Kâzım, Çan bekçisi Saadet, Ocak sahibi Tahsin Bey, Muhasebeci Leman.
- Özel rozet: **Çancı** (çanları en az hamleyle taşı).

### Usta 3: Mühürlü Mektuplar
Elli yıl önce kar fırtınasında kaybolan posta çantası bulundu; dün gece içinden tek bir mektup çalındı. Kış postanesi.

- **Bulmacalar:** müdürün günlüğünde **deyim tamamlama** (anlamı verili deyimin eksik kelimesi), posta kutularında **sayı örüntüleri** (aritmetik, geometrik, artan fark, Fibonacci benzeri, kareler, iç içe iki örüntü), arabacının ifadesinde **hâl ekleri** (belirtme, yönelme, bulunma, ayrılma, ilgi), bekleme salonunda **domino zinciri** (bütün taşları tek zincire diz; çıkmazda geri al) ve finalde **mühür kilidi**: dört yuvadaki renkleri sandığın ●/○ cevaplarından bulma (8 deneme; sonrası her deneme −25).
- Panoda: mektubu kim aldı, neden (vasiyetname), mektup nerede?
- Dört kuşkulu: Postacı Rıza, Santral memuru Melek, Muhtar Cevdet, Öğretmen Nazlı.
- Özel rozet: **Mühürcü** (sandığı en fazla 6 denemede aç).

### Usta 4: Haritacının Mirası
Vasiyetin gösterdiği haritanın son parçası, sisli bir gecede haritacının müze evinden kesilip alındı. Liman kasabası.

- **Bulmacalar:** kasanın kilidinde **sihirli kare** (iki kare; ikincisinde yalnız iki ipucu, tek çözüm), kelime levhasında **ekli kelime avı** (kök ve anlam verili: harita → haritacı, kitap → kitaplık), çizim masasında **ölçek hesabı** (1:50.000'de 3 cm kaç km?), seyir defterinde **kip ve zaman ekleri** (görülen/öğrenilen geçmiş, şimdiki, gelecek, geniş zaman, gereklilik, istek, dilek-şart) ve finalde **fenerle köprü**: beş kişiyi fenerin yağı bitmeden karşıya geçirme (en fazla iki kişi, yavaş olanın hızında; süre sınırı tam en iyi çözüm kadar).
- Panoda: parçayı kim aldı, neden (mirası tek başına bulmak), parça nerede?
- Dört kuşkulu: Yeğen Selim, Müze bekçisi Hatice, Kaptan Orhan, Ressam Zerrin.
- Özel rozet: **Köprücü** (fener hiç sönmeden karşıya geç).

### Usta 5: Loncanın İlk Feneri
Yüz yıldır sönük olan ilk fener dün gece bir kez yandı; kulenin sandığındaki kuruluş beratı kayıp. Kayalık bir adacık, fırtınalı gece. Bu dosya öncekilere benzemez:

- **Harita kulenin kesiti:** atlas yerine dört katlı fener kulesi; her kat bir pencere ve yanında tabela (kat no, basamak sayısı). Saklanma yeri, üç çıkarım bitince kulenin dibinde yanan bir ışık olarak belirir.
- **Kapı: rüzgârlı merdiven.** Katlara doğrudan girilir; saklanma yerine çıkarken merdiven tırmanılır. Alttaki göstergede iğne gidip gelir; iğne yeşil (dingin) alandayken "Adım at". Sağanakta adım atınca ekranı **yarasa sürüsü** kaplar: −25, fener yağı −8, merdivenin dibi. Üst katlar daha çok basamak (3–6), her basamakta iğne hızlanır ve dingin alan daralır. "Hareketi azalt" açıksa iğne yavaşlar.
- **Bulmacalar:** bekçi odasında **anagram** (anlamı verilen kelimeyi karışık harflerden kur; son ikisi ekli: DALGALAR, FENERCİLER), kitaplık katında **eş ve zıt anlam**, telsiz odasında **vapur tarifesi** (doğrudan sefer mi, Ada aktarması mı: en erken varış), ışık odasında **ışık şifresi** (fener kısa · ve uzun — yanıp söner; anahtardan harfleri çöz) ve finalde **sayı yolu**: 5×5 kutuda 1'den 25'e, yazılı sayılardan geçen tek bir çizgi.
- Panoda: beratı kim aldı, neden (gerçek kurucuyu gizlemek), berat nerede?
- Dört kuşkulu: Lonca başkanı Feride Hanım, Arşivci Tekin, Bekçi torunu Deniz, Dalgıç Kerem.
- Özel rozet: **Işıkçı** (ışık şifresini hatasız çöz). Son sahnede ilk dosyanın kayıp kâtibi Ziya çıkar ve Lonca Arşivi'nin ilk beş dosyası kapanır.

Usta dosyaları kendi aralarında bağlıdır (kayıp kâtip → çan → vasiyet → harita → ilk fener) ama Kalfa hikâyesine bağlı değildir. Sonraki dosyanın kapağında yalnız bir kelime var: "Fenerci."

## Vaka 1: Değirmencinin Kaybı
Köyde beş yerde bulmaca var (kuyu, ahır, tarla, meydan, orman kenarı). Her bulmaca bir parça verir;
parçaları Defter'de birleştirip değirmenin kilidini açar, değirmencinin sırrını çözersin.

- **Çıkarım Panosu:** Bulmacalardan, gizli yerlerden ve köylülerle konuşmalardan **kanıt kartları** toplarsın; bazıları yanıltıcıdır.
  Panoda soruları cevaplayıp her cevabı iki kartla kanıtlarsın: değirmenci hangi yoldan gitti, köyü dolaşan kurt kim?
- **Köylülerle konuşma:** Elindeki kanıtı gösterince yeni sorular açılır.
- **Fener:** Mavi cam (sudaki ve mürekkepteki gizli şeyler) ve kırmızı cam (kan ve pençe izleri). Fenerin yağı karanlık sahnelerde azalır, ışık daralır; yağ kandilleri gizli yerlerde, ateş böceğiyle de doldurulabilir.
- **Ses ve renk:** Her sahnenin kendi ortam sesi (cırcır, baykuş, su damlası, karga, çeşme, değirmen çarkı) ve renk tonu var; ormanda kurt yaklaştıkça kalp atışı hızlanır.
- Her **vaka kodunda** cevaplar farklıdır. Aynı kodu paylaşan herkes aynı vakayı oynar.
- Puan, rütbe (Çırak / Usta / Efsane), gizli noktalar ve bu cihazdaki sıralama.

## Vaka 2: Kuyudaki Ses
Kuyucu Hatice'nin kuyusundan geceleri "Su… su…" diye bir ses geliyor; çırağı Cemil iki gündür kayıp.
Sazlık ve eski kuyular bölgesi, yeşil-turkuaz renkler, kurbağa ve su sesleri.

- **Dinleme borusu:** Fenerini gezdirdikçe sesin kaynağına yaklaşırsın; ses yükselir, sağdan ya da soldan gelir. Sesi kapalı oynayanlar için ekranda ses göstergesi var.
- **Bulmacalar:** taş atıp kuyu derinliği ölçme, dönen harf halkasıyla şifre çözme, şeffaf kanal haritasını döndürüp çevirme,
  "o gece kim neredeydi?" mantık çizelgesi, sazlıkta silgiyle **ek silme** ve suyu yükselen kanallarda sesi takip etme.
- Panoda üç soru: ses kimin, Cemil hangi kuyunun altında, gerçeği kim saklıyor?

## Vaka 3: Kayıp Harfler
Alacakaranlıkta Yazıcılar Çarşısı: lila, pembe ve şeftali tonları, güvercin ve kule çanı sesleri.
Tabelalardan harfler çalınıyor, önce de dükkân sahiplerinin isimleri.

- **Farklı giriş:** Haritada parlayan noktalar yok; yerlere çarşı sokağındaki sallanan dükkân tabelalarından girilir.
- **Bulmacalar:** eksik harfli tabelaları tamamlama (aralarında tuzak harfler var), matbaada kökün arkasına doğru ekleri sırayla dizme,
  saat kulesini saatçinin söylediğine göre gerçek saate ayarlama, ünlüleri kazınmış güvercin mesajını okuma,
  harf çarklı sandık ve son olarak sahte ekler eklenmiş tapu defterini **silgi ve mühürle** düzeltme.
- Panoda üç soru: harfleri kim çalıyor, neden, kalıplar nerede? Üçü çözülünce sokakta saklanma yerine götüren tabela belirir.
- Özel rozet: **Ünlü Uyumu** (matbaada ve defterde hiç yanlış ek basmadan bitir).

## Vaka 4: Gölge Tiyatrosu
Göl kıyısı panayırı: açık kehribar, şeftali ve krem tonları, laterna ve alkış sesleri.
Gölge oyuncusu Hayalî Bekir kayıp, ama perdede her gece gölgeler oynuyor; sabah olunca panayırdan bir şey çalınmış oluyor.

- **Farklı giriş:** Harita koca bir aydınlık perde; yerler perdedeki gölge siluetleri. Çözülen yer renkli tasvire dönüşür. Her yere girerken tiyatro perdesi açılır.
- **Bulmacalar:** feneri gezdirip perdeye düşen kesik harf gölgelerini tek noktada birleştirme, falcının kartlarındaki kelimeleri **eklerinden soyup köke inme**,
  birden çok halkayı birlikte döndüren kollarla atlıkarınca kilidi, aynalı çadırda ışığı gizli aynaya yansıtma, gölgesine bakarak doğru kuklayı bulma
  (Usta'da perdenin arkasındasın: gölge ters) ve finalde perdede son oyun: cümlelerdeki **hâl eklerini** seçme (atlıkarıncaya, sepetten, perdenin).
- Panoda üç soru: perdenin arkasında kim oynuyor, hırsız kim, Bekir nerede?
- Özel rozet: **Keskin Göz** (kukla sandığında hiç yanlış kukla seçmeden bitir).

## Vaka 5: Rasathane
Karlı dağda şafak: açık buz mavisi, gümüş ve yumuşak altın tonları, rüzgâr ve çan sesleri.
Büyük teleskobun merceği Ay tutulması gecesi çalınmış, yerine sahtesi konmuş.

- **Farklı giriş:** Harita bir teleskop görüşü: oklarla dağı tarayıp mercekte görünen yere dokunursun. Sahnelere girerken teleskop diyaframı açılır.
- **Bulmacalar:** katalogdaki takımyıldızı gökyüzünde bulma (Usta'da gök dönmüş), iki tartıda gerçek merceği bulma,
  buzlu gölde bir kayaya çarpana kadar kayarak kıyıya varma, donmuş defterde **ünsüz yumuşaması** (kitap → kitabı, ama at → atı),
  yanıp sönen ışığı ışık alfabesiyle çözme ve finalde gök sembolleriyle açılan sandık (altın ve gümüş düğmelerle ipucu).
- Panoda üç soru: merceği kim çaldı, ne zaman, nerede saklı?
- Özel rozet: **Buz Patencisi** (buzlu gölü en kısa yoldan geç).

## Vaka 6: Sisli Fener
Sisli kıyı: inci grisi, deniz köpüğü ve mercan tonları; martı çanı ve dalga sesleri.
Sisli gecede fener söndü, Martı gemisi kayalıklara oturdu, ama yükünden tek sandık kıyıya vurmadı.

- **Farklı giriş:** Harita sisle kaplı. Deniz fenerinin ışığını oklarla çevirirsin: yalnız ışığın düştüğü yer sisten çıkar. Sahnelere girerken sis dağılır.
- **Bulmacalar:** kaplarla lambaya tam ölçü yağ koyma (Usta'da depo yok), iskelede dolaşık ipleri gözle izleme,
  ıslanmış defterde **fiil eklerini sırayla dizme** (gör + me + di + ler), gelgit çizelgesinden geçidin açık olduğu saatleri bulma
  (Usta'da fırtına denizi yarım metre yükseltiyor), pusula yönergeleriyle rotayı izleme (Usta'da "sağa dön, sola dön")
  ve finalde sis kapanmadan önce kayaları ezberleyip kayıkla geçme.
- Panoda üç soru: feneri kim söndürdü, neden, yük nerede?
- Özel rozet: **Pusula Ustası** (kaptanın rotasını ilk denemede bul).

## Vaka 7: Kum Saati
Çöl kervansarayı: kum altını, turkuaz ve kiremit tonları; rüzgâr ve deve çanı sesleri.
Kervansarayın yüz yıllık Gümüş Kum Saati yerinde duruyor, ama kumu akmıyor.

- **Farklı giriş:** Harita bir kervan yolu: bir durağa dokununca kervan yol boyunca oraya yürür. Sahnelere girerken kum savrulur.
- **Bulmacalar:** yarısı sökülmüş halıyı simetriyle tamamlama (Usta'da ortadan döndürme simetrisi), çarşının takas tablosunu zincirleyerek hesap,
  kuyu yazıtında **ünlü düşmesi** (ağız → ağzı, ama kadın → kadını), ipuçlarına göre develeri sıraya dizme,
  gerçek ve sahte kum saati arasındaki farkları bulma ve finalde kum fırtınasında yalnız fenerin aydınlattığı labirentten çıkma.
- Panoda üç soru: kum saatini kim aldı, nasıl, nerede?
- Özel rozet: **Kervanbaşı** (develeri ilk denemede doğru diz).

## Vaka 8: Cam Sera
Botanik bahçesinin camlı serası: bahar yeşili, gül pembesi ve cam mavisi; kuş ve su damlası sesleri.
Yılda tek gece açan Gece Sümbülü, açtığı gece saksısından kesilip götürüldü.

- **Farklı giriş:** Seranın camları buğulu. Fenerini camın üstünde gezdirdikçe sıcaklığı buğuyu siler ve içerisi görünür (cama dokunarak da silinir). Sahnelere girerken yapraklar iki yana açılır.
- **Bulmacalar:** sayılarla verilen ekim planından tohum tablasını çözme (resimli bulmaca), boru parçalarını çevirip suyu bütün saksılara ulaştırma,
  arıların dansından çiçek öbeğinin yönünü bulma (Usta'da uzaklık da), etiketlerde **fiilden isim yapan ekler** (sula + ma, ek + im, süz + geç),
  çiçek saatinden hırsızın geçtiği saati bulma ve finalde boyaları doğru oranda karıştırıp renkli mührü açma.
- Panoda üç soru: sümbülü kim kesti, neden, nerede?
- Özel rozet: **Arı Dostu** (arıların dansını ilk denemede çöz).

## Vaka 9: Ebru Atölyesi
Eski kâğıt ve ebru atölyesi: su yeşili, leylak ve şeftali; mermer desenli pastel tonlar.
İki yüz yıllık Ebru Defteri kayboldu; arka sayfalarında birinin gömmek istediği hesaplar var.

- **Farklı giriş:** Atölyenin planı katlanmış bir kâğıt: açık bir köşenin yanındaki kıvrıma dokununca kâğıt açılır, yeni köşe görünür. Sahnelere girerken kâğıt ortadan açılır.
- **Bulmacalar:** katlanıp delinmiş kâğıdı açınca deliklerin yerini bulma, ebru halkalarından boyaların damlatılma sırasını çıkarma,
  **pekiştirmeli sıfatları** eşleştirme (bembeyaz, masmavi, yapayalnız), yırtık sayfaya oturan parçayı seçme (Usta'da ayna görüntüsü tuzağı),
  iç içe katlanmış defterde aynı yapraktaki sayfaları bulma ve finalde kaydırmalı parçalarla yırtık ebrulu sayfayı birleştirme.
- Panoda üç soru: defteri kim aldı, neden, nerede?
- Özel rozet: **Ebrucu** (renk sırasını ilk denemede bul).

## Vaka 10: Son Fener (final)
Şafaktan önceki son gece: gece mavisinden gül kurusu ve şafak altınına dönen tonlar.
Bütün vakaları tek bir kişi yönetiyordu: Usta. İzler ilk vakanın köyüne çıkıyor.

- **Farklı giriş:** Harita bir yıldız haritası: her yıldız eski bir vakanın yeri. Gittiğin her yer takımyıldıza bir çizgi ekler, gökyüzü yavaş yavaş şafağa döner. Sahnelere girerken şafak ışığı yayılır.
- **Bulmacalar:** köy tabelalarında **ek zinciri** (göz + lük + çü + lük), kuyunun yankısını taşlarla tekrar etme,
  panayırda karışan bardaklarda bilyeyi izleme, rasathanede gök cisimleriyle sudoku (Usta'da 6×6),
  fenerdeki kasanın kodunu ipuçlarından bulma ve finalde birbirine bağlı fenerlerin hepsini yakma.
- Panoda üç soru: Usta kim, ne istiyordu, nerede?
- Özel rozetler: **Şafak Fenercisi** (finali Usta seviyesinde çöz) ve **Kilit Ustası** (kasayı ilk denemede aç).

## Vaka 11–27: Bağımsız vakalar
"Son Fener"den sonra gelen, ana hikâyeye bağlı olmayan vakalar. Her biri kendi içinde başlar ve biter. Hepsi ortak kurucuyu kullanır (`kaynak/kalfa_ortak.js`): vaka dosyasında yalnız hikâye, çizim, kanıt ve hangi yerde hangi bulmacanın olduğu yazar. Bulmacalar koda göre değişir ve çözümü olduğu üretilirken denetlenir.

### Vaka 11: Şekerci Dükkânı
Gül pembesi, nane ve karamel. Yüz yıllık gül lokumu tarifi bayramdan bir gece önce kilitli çekmeceden kayboldu.
- **Farklı giriş:** Harita dükkânın rafları; çözülen yerin kavanozu şekerle dolar.
- **Bulmacalar:** şekerleri tüplerde renge ayırma, kutuyu boşluksuz doldurma, aynı şekerleri iple bağlama (parmakla çizilir), fiyat hesabı, **isim tamlaması ekleri** (gül reçel-i, elma pasta-sı); finalde çuval itme.
- Rozetler: **Kutu Ustası**, **Tarifçi**.

### Vaka 12: Balon Şenliği
Gök mavisi ve mercan. Yarış sabahı dev balon Turna yerinde yok.
- **Farklı giriş:** Balonla üç kat arasında yüksel ve alçal; her katta başka yerler var.
- **Bulmacalar:** tek çizgide halat germe (parmakla çizilir), sepeti ağırlık × uzaklık ile dengeleme, komşu parçaları farklı renge boyama, **sıra sayısı ekleri** (altı-ncı, dörd-üncü), rüzgâr katmanlarıyla bayrağa inme; finalde sayılardan fırtına bulutlarını bulma.
- Rozetler: **Balon Pilotu**, **Fırtına Avcısı**.

### Vaka 13: Suskun Orkestra
Bordo kadife ve altın. Gece Senfonisi'nin son sayfası kayıp.
- **Farklı giriş:** Karanlık sahne; çözülen her çalgının üstüne ışık vurur ve arka plan ezgisine yeni bir ses katılır.
- **Bulmacalar:** ölçüleri dört vuruşa tamamlama, dalgaları üst üste getirerek akort, siyah-beyaz tuşlar, delikli müzik kutusu kartları, **kelime merdiveni** (SAZ → KAZ → KAR); finalde solistleri satır, sütun ve renge göre yerleştirme.
- Rozetler: **Keskin Kulak**, **Maestro**.

### Vaka 14: Derin Mavi
Gece laciverti ve turkuaz ışıltı. Denizin altındaki istasyondan yaşlı balina Mavi Nine'nin şarkı kaydı kayboldu.
- **Farklı giriş:** Harita istasyonun kendisi; çözülen odanın ışığı yanar ve dışarıya yeni bir deniz canlısı gelir.
- **Bulmacalar:** sonarla uzaklıktan yer bulma, **-an / -en / -yan / -yen ekleri** (yüz-en balık, parla-yan inci), denizi ağlara bölme, kenar sayılarından batık bulma, havası sınırlı inci dalışı (parmakla sürüklenir); finalde kubbeleri tünellerle bağlama.
- Rozetler: **Derin Kulak**, **Derin Kaptan**.

### Vaka 15: Oyuncak Fabrikası
Oyuncak kırmızısı ve tereyağı sarısı. Oyuncakları çalıştıran altın anahtar, müze açılışından önce kayboldu.
- **Farklı giriş:** Yürüyen bant ◀ ▶ ile kayar, yerler sırayla önünden geçer.
- **Bulmacalar:** robota komut dizme, domino zinciri, halka kulesini ters çevirerek sıralama, küp açılımı, **küçültme ekleri** (ayı-cık, top-çuk); finalde sıkışan treni kutuların arasından çıkarma.
- Tren düzenleri hazır bankadan gelir (her zorlukta 30): kolay 5–6, normal 9–11, Usta 14 ve üstü hamle.
- Rozetler: **Programcı**, **Oyuncak Ustası**.

> Vaka 16'dan sonra ek getirme oyunu yok. Kelime oyunları bambaşka türlerden: çark, zincir, kelime avı, çapraz bulmaca gibi.

### Vaka 16: Lunapark Gecesi
Mor gece, pembe ve sarı ışıklar. Atlıkarıncanın altın atı Uğur kayıp.
- **Farklı giriş:** Harita dönen bir dönme dolap; çözülen her yerde dolap döner.
- **Bulmacalar:** tersten okunan kelimeler, harf çarkı (parmakla çizilir), ikiye bölünmüş kelimelerle kart eşleme, renk sırası tahmini, dondurma ayırma; finalde kayan parçalı resim. Aksiyon: **Ördek avı**.

### Vaka 17: Gece Radyosu
Petrol yeşili ve turuncu. Gece yayınına her gece gizli bir ses karışıyor.
- **Farklı giriş:** Harita bir radyo; ◀ ▶ ile kanal gezilir.
- **Bulmacalar:** kelime zinciri, harf tahmini, ünlü harfleri silinmiş kelimeler, kablo bağlama, büyük-küçük ses masası; finalde kelime kilidi (kaç harf yerinde?). Aksiyon: **Frekans kaçıyor**.

### Vaka 18: Orman Kampı
Kampın yemekleri her gece kayboluyor.
- **Farklı giriş:** Haritada her çözümle gündüzden geceye geçilir.
- **Bulmacalar:** cümlede saklı hayvan, hedef sayı, çadır yerleştirme, çanta sığdırma, atasözü dizme; finalde bütün harflerin kullanıldığı harf yumağı. Aksiyon: **Ateşi koru**.

### Vaka 19: Büyük Maç
Çim yeşili, lacivert ve kırmızı. Kupa maçtan önce kayıp.
- **Farklı giriş:** Harita futbol sahası; top yerler arasında paslaşır, çözülen her yer skora yazılır.
- **Bulmacalar:** hece birleştirme, kelimeleri dörderli gruplama, tek çizgi pas, kelime avı, bayrak boyama; finalde topları iterek yerine götürme. Aksiyon: **Kaleci sensin**.

### Vaka 20: Sabah Baskısı
Gazete kâğıdı ve mürekkep. İlk sayfa bomboş çıktı.
- **Farklı giriş:** Harita boş bir gazete sayfası; çözdükçe dolar.
- **Bulmacalar:** yazım yanlışı avı, iki ipucu tek kelime, yırtık manşet şeritleri, sayfa bölme, kâğıt ruloları; finalde çapraz bulmaca. Aksiyon: **Son baskı**.

**Kalfa 21'den sonraki kural:** her vakada en fazla bir kelime oyunu, en az iki yepyeni mekanik; eski bir mekanik en erken beş vaka sonra döner. Her vaka farklı becerileri çalıştırır (uzamsal, mantık, hafıza, dikkat, sayı, yaratıcı).

### Vaka 21 · Uzay Kampı
- Kalkışa az kala ay taşı kayıp. Harita bir fırlatma rampası: çözülen her yer rokete bir parça takar.
- **Bulmacalar:** eksik şekil, kaç kule görünüyor, akıldan yol çizme, robot, radar; finalde her renge bir yıldız. Aksiyon: **Yumuşak iniş**.

### Vaka 22 · Sihirbazlar Kulübü
- Tavşan Pamuk şapkaya girdi, çıkmadı. Harita bir sihir masası: çözülen kart döner, şapkadan yeni bir şey çıkar.
- **Bulmacalar:** göz yanılması, kuralı kendin bul, filmi geriye sar, katlanmış kâğıt, halka kulesi; finalde ışık karışımı. Aksiyon: **Hangi şapkada?**

### Vaka 23 · Korsan Adası
- Sandıktan altın yerine reçel çıktı. Harita bir hazine haritası: gemi rotada ilerler.
- **Bulmacalar:** nehir geçme, gömülü tuzaklar, yalancı korsanlar, üstünden atlama, rüzgâr; finalde siluet doldurma. Aksiyon: **Ateş serbest**.

### Vaka 24 · Buz Oteli
- Buz Kraliçesi'nin tacı kayıp. Harita otelin cephesi: çözülen odanın ışığı yanar.
- **Bulmacalar:** rafta ne değişti, kalabalıkta kişi bulma, toplam karesi, iglo tünelleri, domino; finalde buzda kayma. Aksiyon: **Slalom**.

### Vaka 25 · Çılgın Mucit
- Kilitli evden plan kayboldu. Harita tek bir makine: çözülen parça dönmeye başlar, sonunda ampul yanar.
- **Bulmacalar:** sembollerin değeri, küplere başka yerden bakma, tek kibrit, denge, harf çarkı; finalde top düzeneği. Aksiyon: **Dişli ayırma**.

### Sezonlar
Bölümler `kaynak/sezon.js` içindeki sezonlara ayrılır: Fener Köyü, Usta'nın Gölgesi, Şehrin Işıkları, Büyük Keşif, Lonca Arşivi ve (yakında) Ejderha Çağı. Bu dosya sırayı, kapak resimlerini, geçiş kartı sözlerini (`f`), davetiyenin sözlerini (`soz`) ve makinenin parçalarını (`par`) tutar. Zorluk, puan çarpanı ve kilitler bölümün kendi seviyesinden (`tier`) gelir; dosya adları ve kayıt anahtarları değişmedi. Yeni bölüm eklerken kimliğini bir sezonun `ids` listesine, sözünü de `f` listesine yazmak gerekir. Çırak, Kalfa, Usta, Baş Usta ve Ek Ustası artık toplam puanla kazanılan unvanlardır.

### Ejderha Çağı (deneme)
Bu sezonda harita yoktur: `EK.ej.yol()` tek bir uzun sahnede kahramanı yürütür, engeller `DUR` listesindeki yerlerde durur ve `ETKI` içindeki kurallarla aşılır. Üç rün ikişer ikişer birleşir (buhar, buz, köz yeli). Dikenlerde ve nehirde yapılan iki seçim dört ejderhadan hangisinin doğacağını belirler; ejderha `SET.ejder` içinde saklanır ve sonraki bölümlere taşınacaktır. Soru panosu yerine kamp ateşinde karar vardır: yolda görülen üç ipucunu doğru anlatan yolcuya güvenilir. Yanlış seçim oyunu bitirmez, kafes yoluna sokar. `sezon.js` içindeki `dev:1` sezonun yarım olduğunu belirtir.

### Büyük oyunlar (Kalfa 26'dan sonra)
Büyük oyun, vakanın bir yeridir ve kısa aksiyonun yerine geçer. Önceki bulmacaların cevabı oyunun içinde işe yarar; oyunun ganimeti sonraki yeri açar. Yer tanımında `need` (önce çözülmesi gerekenler) ve `lock` (kilitliyken gösterilen söz) kullanılır. Oyun sabit adımla ilerler ve hamleleri kaydeder: aynı kod ve aynı hamleler aynı sonucu verir (`EK.buyuk.replay`). İlerideki hayalet yarışı bunun üstüne kurulacak.

### Vaka 26 · Çatıların Hırsızı
- Rüzgâr horozları kayboluyor, çatılarda bir gölge koşuyor. Harita kasabanın çatıları.
- **Akış:** gölgenin sevdiği işaretleri sırala + çürük kiremidi bul → **çatı koşusu** (çatalda sevdiği işarete sap, çürük kiremide basma) → yırtık planı birleştir. Çamaşır ipleri her zaman açık. Finalde dokuz horozu kuzeye çevir.
- **Koşu:** kaydırma, dokunma ya da ok tuşları. Çarpınca son çataldan devam edilir; iki kayıptan sonra "Kolay geç" (−30 puan).

### Vaka 27 · Sisli Göl
- Göl feneri sönmüş, merceği yok; birisi suya üç bohça atmış. Harita sisli göl, yerler kayık.
- **Akış:** tanık çizimlerinden bohçanın şeklini bul + akıntı oklarından üç derinliği bul → **olta** (doğru şekil, doğru derinlik) → ıslak defterdeki olayları sıraya diz. Şamandıra her zaman açık. Finalde ışığı aynalarla kuleye ulaştır.
- **Olta:** inerken kanca parmağı izler; yanlış şekil ve üç yılan balığı oltayı bozar. Çekerken basılı tut, balık asılınca bırak. Kaybedince kaldığın bohçadan devam edilir.

**Çıkış hedefi:** 60 bölüm (10 Çırak, 35 Kalfa, 15 Usta).

## Müzik
Her bölümün ve ana menünün kendi parçası var (48 parça). Ses dosyası yok; hepsi oyun sırasında üretilir (`kaynak/muzik.js`), bu yüzden çevrimdışı da çalar.
- **Bölümün havası:** Lunapark'ta panayır valsi, Gece Radyosu'nda funk, Büyük Maç'ta samba, Orman Kampı'nda ukulele, Kum Saati'nde ud, Gece Treni'nde tren ritmi, Fener Bayramı'nda dokuz sekizlik.
- **Ana göre değişir:** haritada tam çalar, bulmacada kısılıp yumuşar, aksiyon anında hızlanır, dinleme bulmacalarında susar.
- **Suskun Orkestra:** çözülen her çalgı müziğe bir katman ekler.
- **Ayar:** Müzik açık / kısık / kapalı (☰ menüsünde ve Ayarlar'da). Ortam sesi ayrı kapanır.
- Yeni parça eklemek: `SONG` tablosuna bir satır (hız, dizi, ritim, çalgılar, akorlar, iki ezgi).

## Telefona kurmak
- **iPhone (Safari):** Paylaş → Ana Ekrana Ekle
- **Android (Chrome):** Menü → Uygulamayı yükle / Ana ekrana ekle

İlk açılıştan sonra internet olmadan da çalışır.

## Dosyalar
| Dosya | Ne işe yarar |
|---|---|
| `kaynak/motor.js` | Oyun motoru: fener, sahne, Defter, puan, menü, kayıt. Bütün vakalarda ortak. |
| `kaynak/cirak_ortak.js` | Çırak bölümlerinin ortak parçaları: Öğretmen Nazım'ın öğütleri, silüetler, harita işaretleri. |
| `kaynak/cirak1.js` … `cirak10.js` | Çırak bölümlerinin hikâyeleri, sahneleri ve bulmacaları. |
| `kaynak/merak.js` | Merak bağları: her bölümün merak sorusu ve "Önceki bölümde" özeti. |
| `kaynak/rehber.js` | Öğretici: gösterici tur motoru, ilk giriş ve Çırak 1–4 turları, Görevler, Takıldın mı?, Fenerci Adayı Belgesi. |
| `kaynak/usta1.js` | Usta 1 (Lonca Arşivi): Kâtibin Son Sayfası. |
| `kaynak/aksiyon.js` | Aksiyon anları motoru: Kalfa vakalarının ve Usta kapılarının 34 kısa oyunu; dokunma, zorluk, kayıp ve "Kolay geç". |
| `kaynak/kalfa_ortak.js` | Kalfa 11 ve sonrası: 17 bulmaca mekaniği ve vaka kurucu. |
| `kaynak/kalfa_ortak2.js` | Kalfa 14–15 için 10 mekanik daha. |
| `kaynak/ejder_ortak.js` | Ejderha Çağı'nın ortak parçaları: yürüme döngüsü, rün tahtası ve birleşimler, kahraman, yumurta, dört ejderha. |
| `kaynak/ejder1.js` | Ejderha Çağı 1: Sıcak Yumurta (deneme bölümü). |
| `kaynak/sezon.js` | Sezonlar: sıra, kapaklar, geçiş kartları, sezon hikâyesi. |
| `kaynak/buyuk.js` | Büyük oyunların ortak döngüsü (`EK.buyuk.baslat`), çatı koşusu ve Kalfa 26'nın bulmacaları. |
| `kaynak/buyuk2.js` | Olta oyunu ve Kalfa 27'nin bulmacaları. |
| `kaynak/kalfa_ortak4.js` | Kalfa 21–25 için 23 mekanik; hiçbiri kelime oyunu değil. |
| `kaynak/kalfa_ortak3.js` | Kalfa 16–20 için 22 mekanik: 17'si ek konusu olmayan kelime oyunu. |
| `kaynak/kalfa_aksiyon.js` | Hangi Kalfa vakasında hangi aksiyon anının, hangi yerden önce oynanacağı. |
| `kaynak/usta_ortak.js` | Usta ortak parçaları: atlas (sayfalı harita), kapı sahnesi, tuzak yaratıkları, konuşma düzeni, kuşkulu kartları, mektup. |
| `kaynak/usta2.js` | Usta 2: Çalmayan Çan. |
| `kaynak/usta3.js` | Usta 3: Mühürlü Mektuplar. |
| `kaynak/usta4.js` | Usta 4: Haritacının Mirası. |
| `kaynak/usta5.js` | Usta 5: Loncanın İlk Feneri (kule haritası, rüzgârlı merdiven). |
| `kaynak/usta_suc.js` | Suç dosyalarının ortak mekanikleri: kısa film, el yazısı, sorgu, şifre, sıra, ızgara, fark, dizgi, terazi, parmak izi ve beş final. |
| `kaynak/usta6.js` … `usta10.js` | Usta 6–10: Fenerci, Yanan Matbaa, Son Akşam Yemeği, Gece Treni, Fenerci'nin Yüzü. |
| `kaynak/vaka1.js` | Vaka 1'in hikâyesi, sahneleri ve bulmacaları. |
| `kaynak/vaka2.js` | Vaka 2'nin hikâyesi, sahneleri ve bulmacaları. |
| `kaynak/vaka3.js` | Vaka 3'ün hikâyesi, sahneleri ve bulmacaları. |
| `kaynak/vaka4.js` | Vaka 4'ün hikâyesi, sahneleri ve bulmacaları. |
| `kaynak/vaka5.js` | Vaka 5'in hikâyesi, sahneleri ve bulmacaları. |
| `kaynak/vaka6.js` | Vaka 6'nın hikâyesi, sahneleri ve bulmacaları. |
| `kaynak/vaka7.js` | Vaka 7'nin hikâyesi, sahneleri ve bulmacaları. |
| `kaynak/vaka8.js` | Vaka 8'in hikâyesi, sahneleri ve bulmacaları. |
| `kaynak/vaka9.js` | Vaka 9'un hikâyesi, sahneleri ve bulmacaları. |
| `kaynak/vaka10.js` | Vaka 10'un (final) hikâyesi, sahneleri ve bulmacaları. |
| `kaynak/vaka11.js` – `vaka27.js` | Bağımsız vakalar: hikâye, çizim, kanıtlar ve hangi yerde hangi bulmaca. |
| `kaynak/muzik.js` | Müzik: 48 parça, 21 çalgı, 22 ritim ve çalma motoru. |
| `kaynak/sayfa.html` | Sayfa iskeleti ve görünüm (CSS). |
| `build.py` | Kaynak dosyaları tek dosyalık `index.html` içinde birleştirir. |
| `index.html` | Oynanan dosya (üretilir, elle düzenlenmez). |
| `sw.js`, `manifest.webmanifest`, `ikon-*.png` | Telefona kurulabilir ve çevrimdışı çalışan uygulama (PWA). |

Değişiklikten sonra: `python3 build.py`
