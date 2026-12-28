# Kaynak dosyalardan tek dosyalık index.html üretir (zip/önizleme ile paylaşımda da çalışsın diye).
import pathlib
d=pathlib.Path(__file__).parent/'kaynak'
s=(d/'sayfa.html').read_text()
for f in ['sezon.js','motor.js','aksiyon.js','cirak_ortak.js','cirak1.js','cirak2.js','cirak3.js','cirak4.js','cirak5.js','cirak6.js','cirak7.js','cirak8.js','cirak9.js','cirak10.js','vaka1.js','vaka2.js','vaka3.js','vaka4.js','vaka5.js','vaka6.js','vaka7.js','vaka8.js','vaka9.js','vaka10.js','kalfa_ortak.js','vaka11.js','vaka12.js','vaka13.js','kalfa_ortak2.js','vaka14.js','vaka15.js','kalfa_ortak3.js','vaka16.js','vaka17.js','vaka18.js','vaka19.js','vaka20.js','kalfa_ortak4.js','vaka21.js','vaka22.js','vaka23.js','vaka24.js','vaka25.js','buyuk.js','buyuk2.js','vaka26.js','vaka27.js','kalfa_aksiyon.js','usta_ortak.js','usta1.js','usta2.js','usta3.js','usta4.js','usta5.js','usta_suc.js','usta6.js','usta7.js','usta8.js','usta9.js','usta10.js','ejder_ortak.js','ejder1.js','merak.js','rehber.js','muzik.js']:
    tag=f'<script src="{f}"></script>'
    assert tag in s, f
    if not (d/f).exists():
        s=s.replace(tag+'\n','').replace(tag,'');continue
    s=s.replace(tag,'<script>\n'+(d/f).read_text().replace('</script','<\\/script')+'\n</script>')
(d.parent/'index.html').write_text(s)
print('index.html', len(s))
