# Kaynak dosyalardan tek dosyalık index.html üretir (zip/önizleme ile paylaşımda da çalışsın diye).
import pathlib
d=pathlib.Path(__file__).parent/'kaynak'
s=(d/'sayfa.html').read_text()
for f in ['motor.js','vaka1.js','vaka2.js','vaka3.js','vaka4.js','vaka5.js']:
    tag=f'<script src="{f}"></script>'
    assert tag in s, f
    s=s.replace(tag,'<script>\n'+(d/f).read_text().replace('</script','<\\/script')+'\n</script>')
(d.parent/'index.html').write_text(s)
print('index.html', len(s))
