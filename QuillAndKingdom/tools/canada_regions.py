"""002 Canada: period borders for the maps (Natural Earth provinces and states, public domain; historical lines are approximate).
Usage: python -X utf8 tools/canada_regions.py  -> public/maps/outline-canada-eras.json {name: rings}"""
import json, os
from shapely.geometry import shape, Polygon, MultiPolygon, box
from shapely.ops import unary_union
M=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public','maps')
d=json.load(open(os.path.join(M,'ne_50m_admin_1_states_provinces.geojson'),encoding='utf8'))
P={};U={}
for f in d['features']:
    p=f['properties']; g=shape(f['geometry']).buffer(0)
    if p.get('adm0_a3')=='CAN': P[p['iso_3166_2'][3:]]=g
    if p.get('adm0_a3')=='USA': U[p['iso_3166_2'][3:]]=g
P['NL']=P.get('NL',P.get('NF')); lake=box(-60.2,40,-50,51.8)
ISL=P['NL'].intersection(box(-59.6,46,-52,51.75)); LAB=P['NL'].difference(ISL)
# the height of land north of the Great Lakes / St Lawrence: Canada East and West before 1898
HL=Polygon([(-95.2,49.4),(-91.5,48.9),(-90.3,49.7),(-88.6,50.4),(-86,49.7),(-82.5,48.3),(-79.6,48.1),(-77.5,48.5),(-74.5,49.6),(-71.5,51.3),(-67.5,52.3),(-64,52.0),(-57,51.6),(-57,43),(-83.5,41),(-95.2,46)])
ON67=P['ON'].intersection(HL).intersection(box(-90.8,41,-74,51)); QC67=P['QC'].intersection(HL)
MB70=box(-99,49,-96,50.5)
BC=P['BC']; AB=P['AB'];SK=P['SK'];MB=P['MB']
ALL=unary_union([P[k] for k in P]); 
SOUTH60=box(-142,40,-50,60)
NWT=unary_union([P['NT'],P['YT'],P['NU'],AB,SK,MB,P['ON'].difference(ON67),P['QC'].difference(QC67)]).difference(MB70)
OHIO=unary_union([U[k] for k in ('OH','IN','IL','MI','WI')]+[U['MN'].intersection(box(-93.2,43,-89,49))])
usa=lambda ks: unary_union([U[k] for k in ks]).buffer(0.02).buffer(-0.02)
C13=['NH','MA','RI','CT','NY','NJ','PA','DE','MD','VA','WV','NC','SC','GA','VT','ME']
L48=[k for k in U if k not in('AK','HI')]
W12=C13+['KY','TN','OH','LA']
R={
 'q1774':unary_union([ON67,QC67,OHIO]).buffer(0.03).buffer(-0.03), 'c13':usa(C13),
 'on':ON67,'qc':QC67,'ns':P['NS'],'nb':P['NB'],'pe':P['PE'],'nf':ISL,'nl':P['NL'],'mb70':MB70.intersection(MB),'nwt':NWT,'bc':BC,
 'ab':AB,'sk':SK,'mb':MB,'yt':P['YT'],'nt':P['NT'],'nu':P['NU'],'onfull':P['ON'],'qcfull':P['QC'],
 'us48':usa(L48),'us1846':unary_union([usa([k for k in L48 if k not in ('CA','NV','UT','AZ','NM','WA','OR','ID','CO','WY')]).difference(box(-117,44,-113.3,49.1)),unary_union([U['CO'],U['WY']]).intersection(box(-106,36,-100,46))]).buffer(0.02).buffer(-0.02),'ak':U['AK'].intersection(box(-170,50,-129,72)),'mi':U['MI'],'us1812':unary_union([usa(W12),OHIO]).buffer(0.02).buffer(-0.02),
 'oregon':unary_union([U['WA'],U['OR'],U['ID'],BC.intersection(box(-140,48,-114,54.67))]).buffer(0.03).buffer(-0.03),
}
cap=box(-142,37.5,-50,74)
LK=[shape(f['geometry']).buffer(0) for f in json.load(open(os.path.join(M,'ne_50m_lakes.geojson'),encoding='utf8'))['features']]
LK=unary_union([g for g in LK if g.intersects(cap) and g.area>0.12]).simplify(0.02)
R['land']=unary_union(list(P.values())+[U[k] for k in U if k!='HI']).buffer(0.02).buffer(-0.02)
out={}
for k,g in R.items():
    g=g.difference(LK).intersection(cap).simplify(0.02 if k in('on','qc','ns','nb','pe','nf','mi','c13') else 0.03)
    gs=list(g.geoms) if hasattr(g,'geoms') else [g]
    gs=[q for q in gs if q.geom_type=='Polygon' and (q.area>0.12 or q.area>=max(x.area for x in gs))]
    out[k]=[[[round(a,2),round(b,2)] for a,b in r.coords] for q in gs for r in [q.exterior,*q.interiors]]
json.dump(out,open(os.path.join(M,'outline-canada-eras.json'),'w'),separators=(',',':'))
print({k:(len(v),sum(map(len,v))) for k,v in out.items()})
