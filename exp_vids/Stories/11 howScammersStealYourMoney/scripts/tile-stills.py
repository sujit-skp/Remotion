"""Tile stills (name ...-<sec>.png, '_' as decimal point) into labelled 4x3 sheets: python tile.py <dir>"""
import os, re, subprocess, sys
d = sys.argv[1]
fs = [f for f in os.listdir(d) if f.endswith('.png') and not f.startswith('sheet')]
sec = lambda f: float(re.search(r'-(\d+(?:_\d+)?)\.png$', f).group(1).replace('_', '.'))
fs.sort(key=sec)
LAY = ['0_0', 'w0_0', 'w0+w0_0', 'w0+w0+w0_0', '0_h0', 'w0_h0', 'w0+w0_h0', 'w0+w0+w0_h0', '0_h0+h0', 'w0_h0+h0', 'w0+w0_h0+h0', 'w0+w0+w0_h0+h0']
for n in range(0, len(fs), 12):
    g = fs[n:n + 12]
    if len(g) == 1: g = g * 2
    args = sum([['-i', os.path.join(d, f)] for f in g], [])
    lbl = ''.join(f"[{i}:v]drawtext=fontfile='C\:/Windows/Fonts/arial.ttf':text='{sec(f):.1f}':x=8:y=8:fontsize=28:fontcolor=white:box=1:boxcolor=black@0.6[v{i}];" for i, f in enumerate(g))
    fc = lbl + ''.join(f'[v{i}]' for i in range(len(g))) + f"xstack=inputs={len(g)}:layout={'|'.join(LAY[:len(g)])}"
    subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *args, '-filter_complex', fc, os.path.join(d, f'sheet{n // 12:02}.png')], check=True)
print(len(fs), 'stills')
