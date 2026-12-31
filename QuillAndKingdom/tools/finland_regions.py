"""003 Finland: period borders for the maps -> public/maps/outline-finland-eras.json {name: rings of [lon, lat]}.
Usage: python -P -X utf8 tools/finland_regions.py <folder with ne_10m_admin_0_countries.geojson and ne_10m_lakes.geojson>
Sources: Natural Earth 1:10m (public domain) for coasts, lakes and today's borders. The Finnish border of 1920-40, the areas
ceded in 1940/44 and the land promised by the Terijoki government come from the archive map kuusinen_republic_map (Pighertle,
CC BY 4.0), fitted to today's Finnish border (median error about 1 km) and saved in the story folder as border1939.json.
Poland, Lithuania/Vilnius, East Karelia 1941-44, Porkkala and the front lines are drawn by hand from town positions: approximate."""
import json, os, sys
from shapely.geometry import shape, Polygon, Point, LineString, box
from shapely.ops import unary_union as U
from shapely.validation import make_valid
H=os.path.dirname(os.path.abspath(__file__)); M=os.path.join(H,'..','public','maps'); G=sys.argv[1]
ST=os.path.join(H,'..','Stories','003_WhyStalinDidNotTakeFinland','border1939.json')
rd=lambda f: json.load(open(os.path.join(G,f),encoding='utf8'))['features']
cap=box(-12,38,48,72)
N={}
for f in rd('ne_10m_admin_0_countries.geojson'):
    p={k.upper():v for k,v in f['properties'].items()}; g=shape(f['geometry'])
    if g.intersects(cap): N[p['ADM0_A3']]=make_valid(g).buffer(0).intersection(cap)
LK=[shape(f['geometry']).buffer(0) for f in rd('ne_10m_lakes.geojson')]
BIG=U([g for g in LK if g.intersects(cap) and g.area>0.03])       # Ladoga, Onega, Peipus, Saimaa, Oulujarvi ...
P=Polygon; K=json.load(open(ST)); MP=lambda k,i=None: U([P(r).buffer(0) for j,r in enumerate(K[k]) if i is None or j==i])
gap=lambda g,d=.012: g.buffer(d).buffer(-d)
RU=N['RUS']
# --- Finland 1920-39. Helpers cover the coasts and the lake shore, where the source map's thin lines stop short of the land.
hang,isth,ryb=(MP('red',i) for i in range(3))
gulf=P([(27.3,60.75),(27.9,60.2),(28.9,60.05),(29.5,60.13),(29.95,60.13),(29.79,60.22),(29.0,60.7),(28.6,60.95)])
lado=P([(30.4,60.6),(30.71,60.55),(31.1,60.62),(31.5,61.0),(31.95,61.31),(31.9,61.45),(31.0,61.75),(30.2,61.6),(29.9,61.2)])
kar=gap(U([MP('karelia'),isth,gulf.intersection(RU),lado]),.03).difference(N['FIN']).intersection(RU).buffer(0)
kar=gap(U([kar,RU.intersection(P([(27.7,60.45),(28.6,60.95),(29.3,61.35),(31.6,62.95),(31.9,62.8),(30.5,61.6),(29.2,60.9)])).difference(N['FIN'])]))
isl=RU.intersection(U([Point(26.98,60.05).buffer(.16),Point(27.2,59.85).buffer(.1),Point(27.85,60.0).buffer(.1),Point(28.37,60.03).buffer(.08)]))
mainila=P([(29.83,60.236),(29.838,60.262),(29.9,60.285),(29.96,60.26),(29.9,60.225)])  # Mainila (60.248 N, 29.859 E) lay on the Soviet bank of the Rajajoki
kar=U([kar.difference(mainila),isl])
salla=gap(U([MP('salla').buffer(.02),]),.02).intersection(RU).difference(N['FIN'])
# Petsamo: from today's border to the straight line of 1920
pe=MP('finpets').buffer(.02).intersection(box(28.0,67.75,33,70.2)).intersection(RU)
coast=RU.intersection(P([(30.0,69.5),(31.38,69.47),(31.78,69.74),(31.72,69.95),(30.6,70.0),(30.2,69.75)]))
pets=gap(U([pe,coast]),.03).difference(N['FIN'])
rybF=ryb.buffer(.02).intersection(RU)
pets=U([pets.difference(rybF),rybF])
fin44=N['FIN']; fin39=gap(U([fin44,kar,salla,pets]))
ceded40=U([kar,salla,rybF]); fin40=gap(U([fin44,pets.difference(rybF)]))
hanko=Point(22.95,59.83).buffer(1).intersection(P([(22.75,59.7),(23.25,59.75),(23.12,59.92),(22.83,59.9)])).intersection(fin44)
pork=fin44.intersection(P([(24.17,59.85),(24.6,59.85),(24.66,60.06),(24.60,60.14),(24.44,60.2),(24.28,60.16),(24.17,60.05)]))
green=MP('green').buffer(.03).intersection(RU).difference(U([kar,salla]))
# --- neighbours in 1939
petseri=RU.intersection(P([(27.35,57.5),(27.6,57.95),(27.95,57.85),(28.0,57.55),(27.55,57.45)])); narva=RU.intersection(P([(28.0,59.33),(28.0,59.5),(28.25,59.45),(28.22,59.33)]))
abrene=RU.intersection(P([(27.5,56.8),(27.7,57.35),(28.05,57.2),(28.1,56.9),(27.8,56.75)]))
est=gap(U([N['EST'],petseri,narva])); lat=gap(U([N['LVA'],abrene]))
vil=P([(26.7,55.75),(26.0,55.55),(25.3,55.2),(24.95,54.95),(24.75,54.6),(24.35,54.3),(24.0,54.05),(23.4,53.8),(26.5,53.7),(27.2,55.3)])
memel=P([(20.8,55.2),(22.2,55.05),(22.0,55.25),(21.5,55.55),(21.35,55.9),(20.8,55.9)])
lit=N['LTU'].difference(U([vil,memel])).buffer(0)
polp=P([(17.95,54.95),(18.65,54.75),(18.55,54.42),(18.3,54.25),(18.65,54.03),(18.95,53.95),(18.95,53.62),(19.7,53.2),(20.4,53.12),(21.5,53.48),(22.3,53.75),(22.7,54.3),(23.2,54.3),(23.4,53.95),(24.0,54.05),(24.35,54.3),(24.75,54.6),(24.95,54.95),(25.3,55.2),(26.0,55.55),(26.7,55.75),(27.7,55.85),(28.15,56.15),(28.3,55.6),(27.8,54.95),(27.3,54.25),(27.0,53.65),(27.35,52.9),(27.6,52.2),(27.35,51.4),(27.2,50.7),(26.6,50.3),(26.2,49.6),(26.25,49.05),(26.4,48.53),(25.7,48.62),(25.25,48.25),(24.95,47.75),(24.55,47.96),(23.2,48.65),(22.55,49.08),(21.0,49.38),(20.1,49.18),(19.5,49.55),(18.85,49.5),(18.35,49.9),(18.6,50.3),(18.9,50.55),(18.4,50.95),(17.8,51.25),(16.9,51.6),(16.3,51.95),(15.85,52.4),(16.4,52.85),(17.0,53.2),(17.35,53.7),(17.45,54.2),(17.95,54.5)])
lands=U([N[k] for k in ('POL','BLR','LTU','UKR','LVA','RUS')]); pol=gap(lands.intersection(polp).difference(U([lat,lit])))
danz=N['POL'].intersection(P([(18.55,54.45),(18.65,54.03),(18.95,53.95),(19.25,54.3),(19.6,54.45)]))
eprus=U([N['POL'],RU.intersection(box(19,54,23,55.5)),N['LTU'].intersection(memel)]).intersection(P([(19.25,54.45),(18.95,53.95),(18.95,53.62),(19.7,53.2),(20.4,53.12),(21.5,53.48),(22.3,53.75),(22.7,54.3),(22.8,54.8),(22.2,55.05),(21.5,55.55),(21.3,56),(20.5,55.6),(19.4,54.7)])).difference(pol)
SU=[k for k in ('RUS','BLR','UKR','MDA','GEO','ARM','AZE','KAZ') if k in N]
rom39=P([(26.2,48.6),(27.6,48.55),(28.4,48.15),(29.2,47.85),(29.8,46.6),(30.6,46.1),(30.3,45.2),(28.1,45.0),(27.0,47.6)]); cz=P([(22.0,48.2),(22.55,49.1),(24.0,48.6),(24.95,47.85),(23.5,47.85)])
buk=P([(24.9,47.7),(25.25,48.25),(25.7,48.62),(26.45,48.5),(26.9,48.2),(26.2,47.7)]); kgb=box(19,54,23,55.5).intersection(RU)
crim=U([N[k] for k in SU])
ussr39=gap(crim.difference(U([polp,fin39,est,lat,lit,rom39,cz,buk,kgb,eprus]))).difference(box(-12,38,18,60))
ussr45=gap(U([crim,N['EST'],N['LVA'],N['LTU']]))
ussr40=gap(U([ussr39,est,lat,N['LTU'].difference(memel),ceded40]))
# --- 1941-44: the land held beyond the old border: Svir river, Lake Onega, Medvezhyegorsk, then north to the border
ekar=crim.intersection(P([(32.6,60.72),(33.0,60.72),(33.6,60.9),(34.3,60.93),(35.0,60.95),(35.6,61.0),(35.5,61.4),(35.9,62.0),(35.4,62.9),(34.6,62.95),(33.6,63.2),(32.6,63.6),(31.9,64.1),(31.4,64.7),(31.2,65.2),(30.3,65.6),(29.4,65.5),(29.4,64.7),(30.2,63.7),(31.5,62.8),(32.0,61.4),(32.2,61.1)])).difference(fin39)
R=dict(fin39=fin39,fin40=fin40,fin44=fin44,karelia=kar,salla=salla,petsamo=pets,rybachy=rybF,ceded40=ceded40,ceded44=U([kar,salla,pets]),hanko=hanko,porkkala=pork,promised=green,
 est=est,lat=lat,lit=lit,pol=pol,danzig=danz,eprussia=eprus,ussr39=ussr39,ussr40=ussr40,ussr45=ussr45,ekarelia=ekar,swe=N['SWE'],nor=N['NOR'],den=N['DNK'],ger=N['DEU'],pol45=N['POL'],
 rom=N['ROU'],bul=N['BGR'],hun=N['HUN'],csr=gap(U([N['CZE'],N['SVK']])),alb=N['ALB'],yug=gap(U([N[k] for k in ('SRB','HRV','BIH','SVN','MKD','MNE','KOS') if k in N])),
 egermany=N['DEU'].intersection(P([(10.9,54.2),(10.6,53.4),(11.2,53.1),(11.0,52.8),(10.95,52.2),(10.6,51.7),(10.0,51.0),(10.2,50.5),(11.3,50.45),(12.1,50.3),(12.6,50.2),(15.3,50.7),(15.2,54.8),(12,54.9)])),
 rus=RU,estM=N['EST'],latM=N['LVA'],litM=N['LTU'])
for k,c in dict(uk='GBR',fra='FRA',ita='ITA',bel='BEL',nld='NLD',lux='LUX',grc='GRC',tur='TUR',esp='ESP',prt='PRT',isl='ISL').items():
    if c in N: R[k]=N[c]
R['land']=U(list(N.values()))
fine={'karelia','salla','petsamo','rybachy','ceded40','ceded44','hanko','porkkala','fin39','fin40','fin44','ussr39','est'}
out={}
for k,g in R.items():
    g=g.difference(BIG).simplify(.004 if k in fine else .02)
    gs=[q for q in (g.geoms if hasattr(g,'geoms') else [g]) if q.geom_type=='Polygon']; mx=max(q.area for q in gs)
    gs=[q for q in gs if q.area>(.0015 if k in fine else .02) or q.area==mx]
    out[k]=[[[round(a,3),round(b,3)] for a,b in r.coords] for q in gs for r in [q.exterior,*[h for h in q.interiors if P(h).area>.002]]]
# lines [lon, lat]: the Mannerheim Line, what Moscow asked for in October 1939 (talks_map), the ring round Leningrad
json.dump(out,open(os.path.join(M,'outline-finland-eras.json'),'w'),separators=(',',':'))
print({k:(len(v),sum(map(len,v))) for k,v in out.items()}, os.path.getsize(os.path.join(M,'outline-finland-eras.json'))//1024,'KB')
km2=lambda g: sum(q.area for q in (g.geoms if hasattr(g,'geoms') else [g]))*111.2*111.4*.49
print('km2 approx  1939',round(km2(fin39)),' ceded40',round(km2(ceded40)),' share %',round(100*km2(ceded40)/km2(fin39),1),' porkkala',round(km2(pork)))
