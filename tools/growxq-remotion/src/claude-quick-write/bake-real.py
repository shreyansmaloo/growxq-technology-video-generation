"""Cuts the owner's real takes into scene clips (30 fps, speed changes baked in).
python3 src/claude-quick-write/bake-real.py <folder with win.mp4, pop.mp4> [clip names...]
win = TextEdit window, pop = Claude's own box at the bottom of the screen. Seconds are seconds in those clips.
Scene 4 (the whole Claude window) is cut by bake-full.py."""
import subprocess, sys, os
from concurrent.futures import ThreadPoolExecutor
W = sys.argv[1]; only = sys.argv[2:]; OUT = os.path.join(os.path.dirname(__file__), '../../public-claude-quick-write/footage')
A, B = 'crop=1122:791:114:5', 'crop=1232:831:4:5'
def box(w, h, bottom=381): return f'crop={w}:{h}:{430 - w // 2}:{bottom - h}'
# name: (source, crop, [(from, to, seconds on screen)...], seconds the last frame holds)
CLIPS = {
 'a3':  ('win', A, [(3.6, 5.2, 0.7), (5.2, 10.3, 4.4), (10.3, 15.5, 5.2), (32.0, 33.4, 1.0), (33.4, 43.35, 5.0), (43.35, 47.0, 3.65)], 1),
 'p3mic':  ('pop', box(80, 80, 375), [(33.7, 35.5, 0.9)], 0.5),
 'p3say':  ('pop', box(786, 80, 376), [(35.95, 42.6, 3.34), (42.75, 43.2, 0.25)], 0.5),
 'p3done': ('pop', box(410, 64, 377), [(44.1, 46.5, 2.4)], 2),
 'b5':  ('win', B, [(62.12, 62.2, 5.5), (62.2, 64.2, 1.7), (69.5, 80.6, 9.3), (80.75, 87.3, 6.5)], 1),
 'p5ask':  ('pop', box(786, 80, 376), [(71.35, 73.8, 1.1), (73.8, 76.0, 2.3), (76.05, 77.1, 0.8)], 0.5),
 'p5new':  ('pop', box(826, 140, 377), [(77.7, 80.5, 3.9)], 0.5),
 'p5done': ('pop', box(446, 74, 377), [(81.0, 81.7, 0.7)], 2),
 'b6':  ('win', B, [(94.2, 96.6, 2.9), (110.0, 123.5, 10.1), (123.5, 127.9, 3.4), (128.1, 130.2, 2.1)], 3),
 'p6empty': ('pop', box(786, 80, 376), [(96.95, 98.35, 2.7)], 0.5),
 'p6type':  ('pop', box(786, 80, 376), [(111.3, 117.3, 3.2)], 0.5),
 'p6ask':   ('pop', box(824, 358, 378), [(118.0, 120.3, 2.4)], 2),
 'p6work':  ('pop', box(786, 80, 376), [(123.7, 125.2, 1.1)], 0.5),
 'p6new':   ('pop', box(826, 220, 377), [(125.9, 127.8, 2.1)], 0.5),
 'p6done':  ('pop', box(376, 64, 377), [(128.2, 130.0, 1.8)], 3),
}
def bake(name):
    src, crop, segs, hold = CLIPS[name]
    pre = crop if crop.startswith('[') else f'[0:v]{crop}[src]'
    n = len(segs); f = pre + f';[src]split={n}' + ''.join(f'[i{k}]' for k in range(n))
    for k, (a, b, d) in enumerate(segs): f += f';[i{k}]trim={a}:{b},setpts=(PTS-STARTPTS)*{d / (b - a):.6f},fps=30,tpad=stop_mode=clone:stop_duration=1,trim=duration={d},setpts=PTS-STARTPTS[o{k}]'
    f += ';' + ''.join(f'[o{k}]' for k in range(n)) + f'concat=n={n}:v=1,tpad=stop_mode=clone:stop_duration={hold},fps=30[v]'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{W}/{src}.mp4', '-filter_complex', f, '-map', '[v]', '-c:v', 'libx264', '-crf', '14', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', '30', f'{OUT}/{name}.mp4'], check=True)
    return name
with ThreadPoolExecutor(3) as ex:
    for n in ex.map(bake, only or CLIPS): print('baked', n)
