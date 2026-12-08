"""Place narrated phrases against the storyboard, retaining the original pitch."""
import json, subprocess, tempfile, wave
from pathlib import Path
import numpy as np
root = Path(__file__).resolve().parent
words = json.loads((root/'voice.json').read_text(encoding='utf-8'))['words']
sr = 48000
with wave.open(str(root/'voice.wav')) as source:
    original = np.frombuffer(source.readframes(source.getnframes()), dtype='<i2')
track = np.zeros(sr * 30, dtype='<i2')
# First and last word, start on the timeline, maximum length in seconds.
phrases = [(0,2,.08,1.15),(3,3,1.35,.62),(4,6,2.06,.75),(7,9,2.89,.95),
           (10,17,3.94,2.2),(18,23,6.4,2.5),(24,31,9.38,3.4),(32,35,13.1,2.65),
           (36,38,16.45,1.5),(39,49,19.12,4.6),(50,57,24.08,2.8),
           (58,62,27.03,1.28),(63,67,28.44,1.44)]

def render_effects(path):
    effects = np.zeros((sr * 30, 2))
    rng = np.random.default_rng(1201)

    def place(start, signal, peak, pan=0):
        first = round(start * sr)
        signal = peak * signal / max(np.max(np.abs(signal)), 1e-8)
        effects[first:first+len(signal)] += signal[:, None] * np.sqrt([(1-pan)/2, (1+pan)/2])

    def sweep(cut, duration, pan):
        t = np.arange(round(sr * duration)) / sr
        noise = np.convolve(rng.normal(size=t.size), np.ones(12)/12, mode='same')
        air = noise - np.convolve(noise, np.ones(90)/90, mode='same')
        motion = np.sin(np.pi*t/duration)**1.7
        place(cut-duration*.72, air*motion, .20, pan)

    def strike(start, hz, duration, peak, pan=0):
        t = np.arange(round(sr * duration)) / sr
        tone = np.sin(2*np.pi*hz*t) + .34*np.sin(2*np.pi*hz*2.68*t)
        envelope = (1-np.exp(-t/.002))*np.exp(-6*t/duration)
        place(start, tone*envelope, peak, pan)

    strike(.025, 1340, .21, .12)  # ceramic cup touching the sill
    sweep(6, .38, -.15)
    for i in range(5):
        strike(6+(10+5*i)/30, 480+60*i, .09, .115, -.4+i*.2)
        sweep(9+2*i, .28, (-1)**i*.35)
    strike(19.02, 710, .11, .19)
    strike(21.27, 915, .095, .20)
    strike(24.00, 740, .24, .15)
    strike(24.12, 988, .35, .14)
    sweep(27, .33, .12)
    strike(27.01, 587, .32, .15, -.15)
    strike(27.14, 880, .53, .14, .15)
    with wave.open(str(path), 'wb') as output:
        output.setparams((2,2,sr,0,'NONE','not compressed'))
        output.writeframes((effects*32767).astype('<i2').tobytes())

with tempfile.TemporaryDirectory() as temp:
    for a,b,start,limit in phrases:
        samples=original[max(0,int((words[a]['start']-.023)*sr)):int((words[b]['end']+.045)*sr)]
        speed=max(1,len(samples)/sr/limit)
        data=subprocess.run(['ffmpeg','-v','error','-f','s16le','-ar','48000','-ac','1','-i','pipe:0','-af',f'atempo={speed}','-f','s16le','pipe:1'],input=samples.tobytes(),capture_output=True,check=True).stdout
        block=np.frombuffer(data,dtype='<i2'); i=round(start*sr);track[i:i+len(block)]=block
    narration=Path(temp)/'narration.wav'
    with wave.open(str(narration),'wb') as f:
        f.setparams((1,2,sr,0,'NONE','not compressed'));f.writeframes(track.tobytes())
    music=root.parent/'promo2/media/audio/music.wav'
    effects = Path(temp)/'effects.wav'
    render_effects(effects)
    mix = ('[0:a]aformat=channel_layouts=stereo,volume=0.075,afade=t=in:d=0.12,afade=t=out:st=29.2:d=0.8[m];'
           '[1:a]pan=stereo|c0=c0|c1=c0,volume=1.75,asplit[v][key];'
           '[m][key]sidechaincompress=threshold=0.034:ratio=3:attack=12:release=220[bed];'
           '[bed][v][2:a]amix=inputs=3:duration=longest:normalize=0,alimiter=limit=0.85:level=0')
    subprocess.run(['ffmpeg','-y','-v','error','-ss','10','-i',str(music),'-i',str(narration),
                    '-i',str(effects),'-filter_complex',mix,'-t','30','-ar','48000',
                    str(root/'assets/mix.wav')],check=True)



def srt_time(seconds):
    milliseconds = round(seconds * 1000)
    return f'00:00:{milliseconds // 1000:02d},{milliseconds % 1000:03d}'

captions = []
for number, (a, b, start, limit) in enumerate(phrases, 1):
    end = start + min(limit, words[b]['end'] - words[a]['start'] + .068)
    line = ' '.join(word['word'] for word in words[a:b+1])
    captions.append(f'{number}\n{srt_time(start)} --> {srt_time(end)}\n{line}\n')
(root/'Wohna-December.srt').write_text('\n'.join(captions), encoding='utf-8')

