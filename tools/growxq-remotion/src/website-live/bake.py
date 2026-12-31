#!/usr/bin/env python3
# Bakes each screen scene's shots (several takes allowed) into one 1x clip cropped to the window: footage/scene<N>.mp4
# Run from tools/growxq-remotion: python3 src/website-live/bake.py [scene ids]
import json, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
F = 'public-website-live/footage/'; W, H = 1560, 788
S = json.load(open('src/website-live/shots.json')); only = sys.argv[1:] or list(S)
def bake(k):
    a, fc = [], []
    for i, s in enumerate(S[k]):
        x, y, w = s['view']; h = w * H / W; nxt = S[k][i + 1]['at'] if i + 1 < len(S[k]) else s['at'] + s['dur']; n = int(nxt * 30 + .5) - int(s['at'] * 30 + .5); r = (s['to'] - s['from']) / s['dur']
        assert x >= 0 and y >= 0 and x + w <= 1921 and y + h <= 1081, (k, i, 'view outside the frame', y + h)
        a += ['-ss', str(s['from']), '-t', str(s['to'] - s['from'] + .2), '-i', F + s['take'] + '.mp4']
        fc.append(f"[{i}:v]setpts=(PTS-STARTPTS)/{r:.5f},fps=30,crop={round(w)}:{round(h)}:{round(x)}:{round(y)},scale={W}:{H}:flags=lanczos,tpad=stop_mode=clone:stop_duration=6,trim=end_frame={n},setpts=PTS-STARTPTS,setsar=1[v{i}]")
    fc.append(''.join(f'[v{i}]' for i in range(len(S[k]))) + f'concat=n={len(S[k])}:v=1[o]')
    subprocess.check_call(['ffmpeg', '-v', 'error', '-y', *a, '-filter_complex', ';'.join(fc), '-map', '[o]', '-r', '30', '-c:v', 'libx264', '-crf', '14', '-preset', 'fast', '-pix_fmt', 'yuv420p', F + k + '.mp4'])
    return k, subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'stream=nb_frames', '-of', 'csv=p=0', F + k + '.mp4'], text=True).strip()
with ThreadPoolExecutor(2) as p:
    for r in p.map(bake, only): print(*r)
