#!/usr/bin/env python3
# Recorded frames (footage/<take>/*.jpg + take.json) -> footage/<take>.mp4 (30 fps) + <take>.cursor.json. Run from tools/growxq-remotion.
import json,subprocess,sys,glob,os
from concurrent.futures import ThreadPoolExecutor
F='public-website-live/footage/'
def go(t):
    j=json.load(open(f'{F}{t}/take.json')); fr=j['frames']; end=max(j['dur'],fr[-1][1]+.1)
    size='780:1688' if 'phone' in t else '1920:1080'
    # one JPEG per 1/30 s, the newest one at that moment: true timing, whatever the gaps between recorded frames
    p=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf',f'scale={size}:flags=lanczos,setsar=1','-c:v','libx264','-crf','14','-preset','fast','-pix_fmt','yuv420p',f'{F}{t}.mp4'],stdin=subprocess.PIPE)
    i=0; data=open(f'{F}{t}/{fr[0][0]}','rb').read()
    for n in range(int(end*30)):
        k=i
        while i+1<len(fr) and fr[i+1][1]<=n/30+1e-6: i+=1
        if i!=k: data=open(f'{F}{t}/{fr[i][0]}','rb').read()
        p.stdin.write(data)
    p.stdin.close(); assert p.wait()==0,t
    json.dump({'events':[{k:e[k] for k in ('t','x','y','e')} for e in j['cur']]},open(f'{F}{t}.cursor.json','w'))
    d=subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{F}{t}.mp4'],text=True).strip()
    return t,'take',round(j['dur'],1),'clip',d,'clicks',[(round(e['t'],2),e['x'],e['y']) for e in j['cur'] if e['e']=='down']
ts=sys.argv[1:] or [os.path.basename(os.path.dirname(p)) for p in glob.glob(F+'*/take.json')]
with ThreadPoolExecutor(3) as p:
    for r in p.map(go,ts): print(*r)
