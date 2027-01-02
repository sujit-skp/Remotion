"""1.1 Norway: countries around Norway -> public/maps/outline-norway-eras.json {name: rings of [lon, lat]}.
Usage: python -P -X utf8 tools/norway_regions.py <folder with ne_10m_admin_0_countries.geojson>   (Natural Earth 1:10m, public domain)
Norway's own borders were the same in 1940 as today. `deu` is Germany inside today's borders: label it only as a place, never as the Reich of 1940."""
import json, os, sys
from shapely.geometry import shape, Polygon, box
from shapely.ops import unary_union as U
from shapely.validation import make_valid
H = os.path.dirname(os.path.abspath(__file__)); cap = box(-12, 46, 48, 72); N = {}
for f in json.load(open(os.path.join(sys.argv[1], 'ne_10m_admin_0_countries.geojson'), encoding='utf8'))['features']:
    p = {k.upper(): v for k, v in f['properties'].items()}; g = shape(f['geometry'])
    if g.intersects(cap): N[p['ADM0_A3']] = make_valid(g).buffer(0).intersection(cap)
R = dict(nor=N['NOR'], swe=N['SWE'], dnk=N['DNK'], deu=N['DEU'], land=U(list(N.values()))); out = {}
for k, q in R.items():
    q = q.simplify(.004 if k == 'nor' else .012); gs = [x for x in (q.geoms if hasattr(q, 'geoms') else [q]) if x.geom_type == 'Polygon']; lim = .004 if k == 'nor' else .03
    out[k] = [[[round(a, 4), round(b, 4)] for a, b in r.coords] for x in gs if x.area > lim for r in [x.exterior, *[h for h in x.interiors if Polygon(h).area > .05]]]
json.dump(out, open(os.path.join(H, '..', 'public', 'maps', 'outline-norway-eras.json'), 'w'), separators=(',', ':')); print({k: (len(v), sum(map(len, v))) for k, v in out.items()})
