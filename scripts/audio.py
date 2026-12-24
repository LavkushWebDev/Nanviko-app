import ctypes as C, json, lameenc, espeakng_loader as loader
from pathlib import Path
base=Path(loader.__file__).parent
lib=C.CDLL(str(base/'espeak-ng.dll'))
rate=lib.espeak_Initialize(2,0,str(base).encode(),0)
assert rate>0
buf=[]
@C.CFUNCTYPE(C.c_int,C.c_void_p,C.c_int,C.c_void_p)
def collect(ptr,n,events):
 if ptr and n:buf.append(C.string_at(ptr,n*2))
 return 0
lib.espeak_SetSynthCallback(collect)
lib.espeak_SetParameter(1,135,0)
Path('assets/audio').mkdir(exist_ok=True)
lines=['export const clips: Record<string,number> = {']
for lang in ['en','hi']:
 assert lib.espeak_SetVoiceByName(lang.encode())==0
 for topic in json.loads(Path('data/lessons.json').read_text(encoding='utf8')):
  for x in topic['items']:
   buf.clear()
   name=x['id']+lang
   lines.append(name+":require('../assets/audio/"+name+".mp3'),")
   if topic['id']=='abc': continue # Preserve reviewed ABC clips.
   word=x[lang].replace('•',',').encode()
   assert lib.espeak_Synth(word,len(word)+1,0,1,0,1,None,None)==0
   pcm=b''.join(buf)
   assert len(pcm)>500,name
   enc=lameenc.Encoder()
   enc.set_bit_rate(64)
   enc.set_in_sample_rate(rate)
   enc.set_channels(1)
   Path('assets/audio/'+name+'.mp3').write_bytes(enc.encode(pcm)+enc.flush())
Path('data/clips.ts').write_text('\n'.join(lines+['}']))
print(len(lines)-1)
