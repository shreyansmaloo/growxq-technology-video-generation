"""Scene 4: the whole Claude window, cut from the owner's Settings take (takes about a minute).
python3 src/claude-quick-write/bake-full.py <take1-switch-on.raw.mkv> [clip names...]
Every private thing is painted over here, in the clip itself, with a stretched strip of the empty background beside it. real.tsx only adds made-up text on top.
Seconds are seconds in the take. The stretches never cross a change of screen, so a patch can never be early or late."""
import subprocess, sys, os
from concurrent.futures import ThreadPoolExecutor
SRC, only = sys.argv[1], sys.argv[2:]; OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../public-claude-quick-write/footage')
# patch: x, y, w, h, x of the clean strip
NAME = [(28, 1362, 48, 44, 22), (84, 1364, 262, 32, 78)]                    # avatar letter, name and plan
LIGHT = [(1543, 530, 500, 90, 2100), (880, 1050, 1320, 356, 2240)] + NAME  # greeting name, recent artifacts
DIM = [(28, 862, 228, 456, 20), (880, 1341, 1320, 64, 2240)] + NAME        # chat titles beside Settings, artifacts
PATH = [(1348, 280, 392, 42, 1760)]                                        # storage folder
CLIPS = {
 'h4': ([(138.5, 138.8, 2.4)], LIGHT + [(28, 862, 460, 456, 20)]),
 'm4': ([(139.5, 141.75, 2.85)], LIGHT + [(44, 798, 390, 44, 40)]),
 's4': ([(142.4, 143.0, 0.4), (145.7, 147.7, 1.6), (147.7, 149.25, 0.9)], DIM + [(2164, 280, 90, 88, 2130), (1820, 424, 220, 42, 2060), (1820, 530, 220, 42, 2060), (1630, 826, 574, 44, 1600)]),
 't4': ([(150.6, 152.85, 2.2)], DIM + PATH + [(728, 1294, 1500, 43, 712)]),
 'n4': ([(153.5, 157.15, 3.5)], DIM),
 'u4': ([(157.75, 160.0, 2.25)], DIM + PATH),
}
def bake(name):
    segs, patches = CLIPS[name]; a0, b0 = segs[0][0] - 1, segs[-1][1] + 0.5
    n, m = len(segs), len(patches)
    f = f'[0:v]crop=2560:1428:0:66,format=yuv444p,split={m + 1}[v0]' + ''.join(f'[c{i}]' for i in range(m))
    for i, (x, y, w, h, s) in enumerate(patches): f += f';[c{i}]crop=2:{h}:{s}:{y},scale={w}:{h}:flags=neighbor[p{i}];[v{i}][p{i}]overlay={x}:{y}:format=yuv444[v{i + 1}]'
    f += f';[v{m}]split={n}' + ''.join(f'[i{k}]' for k in range(n))
    for k, (a, b, d) in enumerate(segs): f += f';[i{k}]trim={a - a0}:{b - a0},setpts=(PTS-STARTPTS)*{d / (b - a):.6f},fps=30,tpad=stop_mode=clone:stop_duration=1,trim=duration={d},setpts=PTS-STARTPTS[o{k}]'
    f += ';' + ''.join(f'[o{k}]' for k in range(n)) + f'concat=n={n}:v=1,tpad=stop_mode=clone:stop_duration={12 if name == "u4" else 1},fps=30[v]'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(a0), '-t', str(b0 - a0), '-i', SRC, '-filter_complex', f, '-map', '[v]', '-c:v', 'libx264', '-crf', '14', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-r', '30', f'{OUT}/{name}.mp4'], check=True)
    return name
with ThreadPoolExecutor(2) as ex:
    for n in ex.map(bake, only or CLIPS): print('baked', n)
