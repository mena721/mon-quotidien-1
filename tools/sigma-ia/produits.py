# python produits.py N : les produits les plus scannés en France (Open Food Facts, licence ODbL) -> brut.jsonl, puis `node produits.mjs` écrit ia/produits.json
import urllib.request,json,sys,time,os
CH='code,product_name_fr,product_name,generic_name_fr,brands,nutriments,ingredients_text_fr,ingredients_text,categories_tags,serving_quantity,product_quantity'
f='brut.jsonl';k=sum(1 for _ in open('pages.txt')) if os.path.exists('pages.txt') else 0
for p in range(k+1,int(sys.argv[1])//100+1):
    u=f'https://world.openfoodfacts.org/api/v2/search?countries_tags_en=france&sort_by=unique_scans_n&page_size=100&page={p}&fields={CH}'
    for e in range(4):
        try: d=json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'revisions-outil/1.0'}),timeout=60))['products'];break
        except Exception as x: print(p,x,flush=True);d=None;time.sleep(15*(e+1))
    if d is None: break
    for x in d: n=x.get('nutriments') or {};x['nutriments']={k_:n[k_] for k_ in('sugars_100g','added-sugars_100g') if k_ in n}
    open(f,'a').write(''.join(json.dumps(x,ensure_ascii=False)+'\n' for x in d));open('pages.txt','a').write(f'{p}\n');print(p,len(d),flush=True);time.sleep(6.5)   # dix recherches par minute au plus, comme demandé par le site
