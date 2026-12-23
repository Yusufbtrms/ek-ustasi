// Kalfa vakalarının aksiyon anları: [vaka, final yeri, oyun]. Oyunlar kaynak/aksiyon.js içinde.
[['vaka1','kapi','kurt'],['vaka2','kanal','tirman'],['vaka3','saklama','izsur'],['vaka4','saklanma','golge'],['vaka5','saklanma','buz'],
 ['vaka6','saklanma','isaret'],['vaka7','saklanma','ruzgar'],['vaka8','saklanma','ari'],['vaka9','saklanma','damla'],['vaka10','saklanma','kovala'],
 ['vaka11','saklanma','seker'],['vaka12','saklanma','balon'],['vaka13','saklanma','nota'],['vaka14','saklanma','basinc'],['vaka15','saklanma','istif'],
 ['vaka16','saklanma','poligon'],['vaka17','saklanma','frekans'],['vaka18','saklanma','yagmur'],['vaka19','saklanma','kaleci'],['vaka20','saklanma','baski'],
 ['vaka21','saklanma','inis'],['vaka22','saklanma','sapka'],['vaka23','saklanma','gulle'],['vaka24','saklanma','kayak'],['vaka25','saklanma','bant']]
 .forEach(([id,at,gate])=>EK.CASES[id]&&EK.ak.kalfa(EK.CASES[id],{at,gate}));
