"""004 Kaliningrad: period borders -> public/maps/outline-kaliningrad-eras.json {name: rings of [lon, lat]}.
Usage: python -P -X utf8 tools/kaliningrad_regions.py <folder with ne_10m_admin_0_countries.geojson>
Natural Earth 1:10m (public domain) for coasts and today's borders. East Prussia, Poland, Danzig and Memel of 1939 are drawn by hand
from town positions (same lines as tools/finland_regions.py): approximate."""
import json, os, sys
from shapely.geometry import shape, Polygon as P, box
from shapely.ops import unary_union as U
from shapely.validation import make_valid
H=os.path.dirname(os.path.abspath(__file__)); M=os.path.join(H,'..','public','maps'); cap=box(2,44,42,63); N={}
for f in json.load(open(os.path.join(sys.argv[1],'ne_10m_admin_0_countries.geojson'),encoding='utf8'))['features']:
    p={k.upper():v for k,v in f['properties'].items()}; g=shape(f['geometry'])
    if g.intersects(cap): N[p['ADM0_A3']]=make_valid(g).buffer(0).intersection(cap)
gap=lambda g,d=.006: g.buffer(d).buffer(-d)
kgb=box(19,54,23,55.5).intersection(N['RUS']); memel=N['LTU'].intersection(P([(20.8,55.2),(22.2,55.05),(22.0,55.25),(21.5,55.55),(21.35,55.9),(20.8,55.9)]))
line=P([(19.25,54.6),(19.25,54.45),(18.95,53.95),(18.95,53.62),(19.7,53.2),(20.4,53.12),(21.5,53.48),(22.3,53.75),(22.7,54.3),(22.95,54.8),(22.95,55.1),(21.5,55.55),(21.3,56),(20.5,55.6),(19.3,54.8)])
epr=gap(U([kgb,memel,N['POL'].intersection(line)])); danz=N['POL'].intersection(P([(18.4,54.5),(18.65,54.03),(18.95,53.95),(19.25,54.3),(19.6,54.45),(18.8,54.5)])).difference(epr)
pom=P([(14.0,53.95),(15.4,54.3),(16.5,54.7),(17.95,54.95),(17.95,54.5),(17.45,54.2),(17.35,53.7),(17.0,53.2),(16.4,52.85),(15.85,52.4),(16.3,51.95),(16.9,51.6),(17.8,51.25),(18.4,50.95),(18.9,50.55),(18.6,50.3),(18.35,49.9),(17.7,50.0),(16.9,50.1),(16.2,50.4),(14.8,50.8),(14.0,51.6),(14.0,52.9)])
ger39=gap(U([N['DEU'],N['POL'].intersection(pom)]),.02); vil=P([(26.7,55.75),(26.0,55.55),(25.3,55.2),(24.95,54.95),(24.75,54.6),(24.35,54.3),(24.0,54.05),(23.4,53.8),(26.5,53.7),(27.2,55.3)])
pol39=gap(U([N['POL'].difference(U([epr,danz,pom])),N['LTU'].intersection(vil),U([N['BLR'],N['UKR']]).intersection(P([(23,56),(27.7,55.85),(28.2,55.9),(27.8,54.95),(27.0,53.65),(27.35,52.9),(27.2,50.7),(26.2,49.6),(26.4,48.53),(24.6,47.9),(22,49),(22,56)]))]),.01)
R=dict(kgb=kgb,eprussia=epr,danzig=danz,memel=memel,ger39=ger39,pol39=pol39,lit39=gap(N['LTU'].difference(U([memel,vil]))),pol45=N['POL'],lit=N['LTU'],lat=N['LVA'],est=N['EST'],blr=N['BLR'],ger=N['DEU'],den=N['DNK'],swe=N['SWE'],nor=N['NOR'],fin=N['FIN'],
 rus=N['RUS'].difference(kgb),ussr45=gap(U([N[k] for k in ('RUS','EST','LVA','LTU','BLR','UKR') if k in N])),land=U(list(N.values())),
 egermany=N['DEU'].intersection(P([(10.9,54.2),(10.6,53.4),(11.2,53.1),(11.0,52.8),(10.95,52.2),(10.6,51.7),(10.0,51.0),(10.2,50.5),(11.3,50.45),(12.1,50.3),(12.6,50.2),(15.3,50.7),(15.2,54.8),(12,54.9)])))
fine={'kgb','eprussia','danzig','memel','lit','pol45'}; out={}
for k,g in R.items():
    g=g.simplify(.0025 if k in fine else .012); gs=[q for q in (g.geoms if hasattr(g,'geoms') else [g]) if q.geom_type=='Polygon']; mx=max(q.area for q in gs)
    gs=[q for q in gs if q.area>(.0006 if k in fine else .012) or q.area==mx]
    out[k]=[[[round(a,4),round(b,4)] for a,b in r.coords] for q in gs for r in [q.exterior,*[h for h in q.interiors if P(h).area>.004]]]
json.dump(out,open(os.path.join(M,'outline-kaliningrad-eras.json'),'w'),separators=(',',':')); print({k:(len(v),sum(map(len,v))) for k,v in out.items()})
