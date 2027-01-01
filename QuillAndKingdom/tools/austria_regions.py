"""005 Austria: the four occupation zones, neighbours and 1945-55 blocs -> public/maps/outline-austria-eras.json {name: rings of [lon, lat]}.
Usage: python -P -X utf8 tools/austria_regions.py <folder with ne_10m_admin_0_countries.geojson + admin1.geojson>   (Natural Earth 1:10m, public domain)
Zones (agreement of 9 July 1945): French = Vorarlberg + North Tyrol; American = Salzburg + Upper Austria south of the Danube; British = East Tyrol,
Carinthia, Styria; Soviet = Lower Austria, Burgenland, Upper Austria north of the Danube; Vienna shared. The small Steyr strip and the
Ausseerland are left with their province: approximate."""
import json, os, sys
from shapely.geometry import shape, Polygon as P, box, LineString
from shapely.ops import unary_union as U, split
from shapely.validation import make_valid
H = os.path.dirname(os.path.abspath(__file__)); M = os.path.join(H, '..', 'public', 'maps'); D = sys.argv[1]; cap = box(-12, 34, 47, 72); N = {}; A = {}
for f in json.load(open(D + '/ne_10m_admin_0_countries.geojson', encoding='utf8'))['features']:
    p = {k.upper(): v for k, v in f['properties'].items()}; g = shape(f['geometry'])
    if g.intersects(cap): N[p['ADM0_A3']] = make_valid(g).buffer(0).intersection(cap)
for f in json.load(open(D + '/admin1.geojson', encoding='utf8'))['features']:
    if f['properties'].get('adm0_a3') == 'AUT': A[f['properties']['name']] = make_valid(shape(f['geometry'])).buffer(0)
print(sorted(A))
g = lambda n: next(v for k, v in A.items() if n in k); gap = lambda q, d=.004: q.buffer(d).buffer(-d)
# the Danube through Upper Austria: Passau, Schlögen, Aschach, Linz, Mauthausen, Grein, Ybbs
dan = LineString([(13.2, 48.9), (13.48, 48.57), (13.73, 48.515), (13.87, 48.43), (14.02, 48.37), (14.15, 48.3), (14.29, 48.31), (14.4, 48.27), (14.52, 48.235), (14.7, 48.19), (14.86, 48.22), (15.1, 48.17), (15.3, 48.1)])
uo = list(split(g('Ober'), dan).geoms); north = U([q for q in uo if q.representative_point().y > dan.interpolate(dan.project(q.representative_point())).y]); south = g('Ober').difference(north)
ti = g('Tirol'); east = U([q for q in (ti.geoms if hasattr(ti, 'geoms') else [ti]) if q.centroid.x > 12.1 and q.centroid.y < 47.15]) if hasattr(ti, 'geoms') else ti.intersection(box(12.1, 46.5, 13, 47.15))
V = g('Wien'); R = dict(fr=gap(U([g('Vorarl'), ti.difference(east)])), us=gap(U([g('Salz'), south])), uk=gap(U([east, g('rnten'), g('Steier')])), su=gap(U([g('Nieder'), g('Burgen'), north]).difference(V)), vie=V, aut=gap(N['AUT']))
R.update(che=N['CHE'], deu=N['DEU'], ita=N['ITA'], yug=gap(U([N[k] for k in ('SVN', 'HRV', 'BIH', 'SRB', 'MNE', 'MKD', 'KOS') if k in N]), .01), hun=N['HUN'], tch=gap(U([N['CZE'], N['SVK']])), pol=N['POL'], rou=N['ROU'], bgr=N['BGR'], alb=N['ALB'], fra=N['FRA'], fin=N['FIN'],
         ussr=gap(U([N[k] for k in ('RUS', 'EST', 'LVA', 'LTU', 'BLR', 'UKR', 'MDA', 'GEO', 'ARM', 'AZE') if k in N]), .01), land=U(list(N.values())))
R['ddr'] = N['DEU'].intersection(P([(10.9, 54.9), (10.9, 54.0), (10.6, 53.4), (11.2, 53.1), (11.0, 52.8), (10.95, 52.2), (10.6, 51.7), (10.0, 51.0), (10.2, 50.5), (11.3, 50.45), (12.1, 50.3), (12.6, 50.2), (15.3, 50.7), (15.2, 54.9)])); R['brd'] = N['DEU'].difference(R['ddr'])
R['nato'] = gap(U([R['brd']] + [N[k] for k in ('FRA', 'ITA', 'BEL', 'NLD', 'LUX', 'DNK', 'NOR', 'GBR', 'PRT', 'GRC', 'TUR') if k in N]), .01); R['bloc'] = gap(U([R['ddr'], R['pol'], R['tch'], R['hun'], R['rou'], R['bgr'], R['alb'], R['ussr']]), .01)
fine = {'fr', 'us', 'uk', 'su', 'vie', 'aut'}; mid = {'che', 'deu', 'ita', 'yug', 'hun', 'tch'}; out = {}
for k, q in R.items():
    q = q.simplify(.002 if k in fine else .006 if k in mid else .02); gs = [x for x in (q.geoms if hasattr(q, 'geoms') else [q]) if x.geom_type == 'Polygon']; mx = max(x.area for x in gs); lim = .0006 if k in fine else .01 if k in mid else .04
    out[k] = [[[round(a, 4), round(b, 4)] for a, b in r.coords] for x in gs if x.area > lim or x.area == mx for r in [x.exterior, *[h for h in x.interiors if P(h).area > .004]]]
json.dump(out, open(os.path.join(M, 'outline-austria-eras.json'), 'w'), separators=(',', ':')); print({k: (len(v), sum(map(len, v))) for k, v in out.items()}); print('zones/whole', round(sum(R[k].area for k in ('fr', 'us', 'uk', 'su', 'vie')) / R['aut'].area, 4))
