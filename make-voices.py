#!/usr/bin/env python3
"""Packs recorded clips into one file for the app.
   python3 make-voices.py NUMBER FOLDER [FOLDER...]
Folders hold the .wav clips saved by record.html (later folders win). Use a new NUMBER every time, so phones fetch the new file.
Needs numpy and ffmpeg. Writes voices-NUMBER.mp3 and voices.js; also update VOICE in sw.js and delete the old mp3."""
import sys, os, wave, json, subprocess, numpy as np
num, folders = sys.argv[1], sys.argv[2:]
SKIP = tuple(os.environ.get('SKIP', '').split()) or ('\0',)
clips = {f[:-4]: os.path.join(d, f) for d in folders for f in os.listdir(d) if f.endswith('.wav') and not f.startswith(SKIP)}
def heard(d, R):
    # how loud a sound seems from a small speaker, in dB: low rumble counts less, sharp sounds count more, and the loudest third of a second decides
    n = len(d); F = np.fft.rfft(d, 2 * n); f = np.fft.rfftfreq(2 * n, 1 / R); F *= 1 / np.sqrt(1 + (300 / np.maximum(f, 1)) ** 4) * 10 ** (4 / 20 / (1 + (1500 / np.maximum(f, 1)) ** 2))
    x = np.fft.irfft(F)[:n]; m = int(R * .3); x = np.pad(x, (0, max(0, m - n))); c = np.cumsum(np.r_[0, x ** 2]); return 10 * np.log10((c[m:] - c[:-m]).max() / m + 1e-12)
def soften(d):  # round off the peaks so nothing crackles
    hot = np.abs(d) > .7; d = d.copy(); d[hot] = np.sign(d[hot]) * (.7 + .28 * np.tanh((np.abs(d[hot]) - .7) / .28)); return d
at, pack, FUNNY = {}, b'', float(os.environ.get('FUNNY', '-20'))  # FUNNY: how loud the silly sounds are
for name in sorted(clips):
    w = wave.open(clips[name]); R = w.getframerate(); d = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768
    n = int(R * .02); e = np.sqrt(np.array([(d[i:i + n] ** 2).mean() for i in range(0, len(d) - n, n)])); loud = np.sqrt((e[e > e.max() * .25] ** 2).mean())
    if name.startswith('funny-'):  # silly noises are all different, so match them by ear instead of by raw strength
        for _ in range(12): d = soften(d * 10 ** ((FUNNY - heard(d, R)) / 20))
    else: d = soften(d * (10 ** (-15 / 20) / loud))  # same loudness for everyone
    if os.environ.get('SHOW'): print(name, round(heard(d, R), 1), 'peak', round(np.abs(d).max(), 2))
    k = int(R * .008); d[:k] *= np.linspace(0, 1, k); d[-k:] *= np.linspace(1, 0, k)
    mp3 = subprocess.run(['ffmpeg', '-v', 'error', '-f', 's16le', '-ar', str(R), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '56k', '-id3v2_version', '0', '-f', 'mp3', '-'], input=(d * 32767).astype(np.int16).tobytes(), stdout=subprocess.PIPE, check=True).stdout
    at[name] = [len(pack), len(mp3)]; pack += mp3
open(f'voices-{num}.mp3', 'wb').write(pack)
open('voices.js', 'w').write('// Made by make-voices.py: where each recorded clip sits inside the sound file.\nconst VOICES = ' + json.dumps({'file': f'voices-{num}.mp3', 'at': at}, separators=(',', ':')) + ';\n')
print(len(at), 'clips', round(len(pack) / 1e6, 2), 'MB')
