# Ek Ustası

Gece masalı tarzında, telefonda dik ekranda oynanan bir gizem ve bulmaca oyunu.
Sen **Fenerci**sin: fenerinin ışığı gizli izleri gösterir, mühürlerin kelimeleri değiştirir.

**Oyna:** https://yusufbtrms.github.io/ek-ustasi/

## Vaka 1: Değirmencinin Kaybı
Köyde beş yerde bulmaca var (kuyu, ahır, tarla, meydan, orman kenarı). Her bulmaca bir parça verir;
parçaları Defter'de birleştirip değirmenin kilidini açar, değirmencinin sırrını çözersin.

- **Çıkarım Panosu:** Bulmacalardan, gizli yerlerden ve köylülerle konuşmalardan **kanıt kartları** toplarsın; bazıları yanıltıcıdır.
  Panoda soruları cevaplayıp her cevabı iki kartla kanıtlarsın: değirmenci hangi yoldan gitti, köyü dolaşan kurt kim?
- **Köylülerle konuşma:** Elindeki kanıtı gösterince yeni sorular açılır.
- **Fener:** Mavi cam (sudaki ve mürekkepteki gizli şeyler) ve kırmızı cam (kan ve pençe izleri). Fenerin yağı karanlık sahnelerde azalır, ışık daralır; yağ kandilleri gizli yerlerde, ateş böceğiyle de doldurulabilir.
- **Ses ve renk:** Her sahnenin kendi ortam sesi (cırcır, baykuş, su damlası, karga, çeşme, değirmen çarkı) ve renk tonu var; ormanda kurt yaklaştıkça kalp atışı hızlanır.
- Her **vaka kodunda** cevaplar farklıdır. Aynı kodu paylaşan herkes aynı vakayı oynar.
- **Günün vakası**: o gün herkes aynı bulmacayı çözer.
- Puan, rütbe (Çırak / Usta / Efsane), gizli noktalar ve bu cihazdaki sıralama.

## Telefona kurmak
- **iPhone (Safari):** Paylaş → Ana Ekrana Ekle
- **Android (Chrome):** Menü → Uygulamayı yükle / Ana ekrana ekle

İlk açılıştan sonra internet olmadan da çalışır.

## Dosyalar
| Dosya | Ne işe yarar |
|---|---|
| `kaynak/motor.js` | Oyun motoru: fener, sahne, Defter, puan, menü, kayıt. Bütün vakalarda ortak. |
| `kaynak/vaka1.js` | Vaka 1'in hikâyesi, sahneleri ve bulmacaları. |
| `kaynak/sayfa.html` | Sayfa iskeleti ve görünüm (CSS). |
| `build.py` | Kaynak dosyaları tek dosyalık `index.html` içinde birleştirir. |
| `index.html` | Oynanan dosya (üretilir, elle düzenlenmez). |
| `sw.js`, `manifest.webmanifest`, `ikon-*.png` | Telefona kurulabilir ve çevrimdışı çalışan uygulama (PWA). |

Değişiklikten sonra: `python3 build.py`
