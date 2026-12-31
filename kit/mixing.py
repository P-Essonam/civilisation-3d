# Mixer: the project's cues.py does `from mixing import *`, places its sounds with put(), ends with mix() -> audio/mix.wav (-14 LUFS)
# put(bus, sound, time, level in dB, duration=None, off=start inside the sound, fi/fo=fades, rate=speed); bus: mu (music) or fx (ambience and effects)
# w(line, start of the word, number) and s(line) give the times of the voice
import json,re,subprocess,numpy as np
from concurrent.futures import ThreadPoolExecutor
SR=48000;TL=json.load(open('timeline.json',encoding='utf8'));T=TL['total'];L={l['id']:l for l in TL['lines']};N=int(T*SR)
w=lambda i,x,n=0:[q for q in L[i]['words'] if q[0].lower().startswith(x)][n][1]
s=lambda i:L[i]['start']
def load(f):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).copy()
fx=np.zeros((N,2),np.float32);mu=np.zeros((N,2),np.float32);CU=[]
def put(bus,name,t,db,d=None,off=0,fi=.01,fo=.15,rate=1): CU.append((bus,name,t,db,d,off,fi,fo,rate))
def mix():
    global mu,fx
    B={};names=sorted({c[1] for c in CU})
    with ThreadPoolExecutor(8) as e:
        for n,a in zip(names,e.map(lambda n:load(f'audio/sfx/{n}.mp3'),names)): B[n]=a
    for bus,n,t,db,d,off,fi,fo,rate in CU:
        a=B[n]
        if rate!=1: x=np.arange(0,len(a)-1,rate);a=np.stack([np.interp(x,np.arange(len(a)),a[:,c]) for c in(0,1)],1)
        k=int((d or 99)*SR);a=a[int(off*SR):]
        if len(a)<k and d: a=np.tile(a,(k//max(1,len(a))+1,1))
        a=a[:k].copy();q=max(1,int(.1*SR));r=np.sqrt((a[:len(a)//q*q]**2).mean(1).reshape(-1,q).mean(1)) if len(a)>q else np.array([np.sqrt((a**2).mean())])
        a*=10**(db/20)/max(1e-4,np.percentile(r,90))      # target level = 90th percentile, no surprise
        i,o=int(fi*SR),min(len(a),int(fo*SR));a[:i]*=np.linspace(0,1,i)[:len(a),None];a[len(a)-o:]*=np.linspace(1,0,o)[:,None]
        p=int(t*SR)
        if p<0:a=a[-p:];p=0
        a=a[:N-p];bus[p:p+len(a)]+=a
    vo=load('audio/voice.wav')[:N];vo=np.pad(vo,((0,N-len(vo)),(0,0)))
    q=int(.02*SR);e=np.sqrt(np.add.reduceat((vo**2).mean(1),np.arange(0,N,q))/q);g=np.clip((e-.01)/.04,0,1);y=0;out=[]
    for v in np.maximum.reduce([np.roll(g,-k) for k in range(6)]): y+=(v-y)*(.35 if v>y else .05);out.append(y)
    env=np.interp(np.arange(N),np.arange(len(out))*q,out)[:,None].astype(np.float32);mu*=1.3-1.05*env;fx*=1.2-.94*env
    m=vo+mu+fx
    db=lambda a:20*np.log10(np.sqrt((a**2*env).mean())+1e-9)
    print('voice/music %.1f, voice/effects %.1f dB'%(db(vo)-db(mu),db(vo)-db(fx)))
    d=db(vo)-db(mu+fx);print('voice/background while speaking: %.1f dB%s'%(d,'' if d>=9 else '  <- TOO CLOSE, lower the music and the effects'))
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','pcm_f32le','audio/before.wav'],input=m.astype(np.float32).tobytes(),check=True)
    o=subprocess.run(['ffmpeg','-hide_banner','-i','audio/before.wav','-af','loudnorm=I=-14:TP=-1.2:LRA=11:print_format=json','-f','null','-'],capture_output=True,text=True).stderr;j=json.loads(o[o.rindex('{'):o.rindex('}')+1])
    subprocess.run(['ffmpeg','-v','error','-y','-i','audio/before.wav','-af',f"volume={-14-float(j['input_i'])}dB,alimiter=limit=.87:level=0",'-ar','48000','audio/mix.wav'],check=True)
    print(re.findall(r'(?:I|Peak):\s+-?[\d.]+ \w+',subprocess.run(['ffmpeg','-hide_banner','-i','audio/mix.wav','-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr)[-2:],len(CU),'sounds')
