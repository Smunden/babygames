#!/usr/bin/env python3
"""Packs recorded clips into one file for the app.
   python3 make-voices.py NUMBER FOLDER [FOLDER...]
Folders hold the .wav clips saved by record.html (later folders win). Use a new NUMBER every time, so phones fetch the new file.
Needs numpy and ffmpeg. Writes voices-NUMBER.mp3 and voices.js; also update VOICE in sw.js and delete the old mp3."""
import sys, os, wave, json, subprocess, numpy as np
num, folders = sys.argv[1], sys.argv[2:]
SKIP = tuple(os.environ.get('SKIP', '').split()) or ('\0',)
clips = {f[:-4]: os.path.join(d, f) for d in folders for f in os.listdir(d) if f.endswith('.wav') and not f.startswith(SKIP)}
at, pack = {}, b''
for name in sorted(clips):
    w = wave.open(clips[name]); R = w.getframerate(); d = np.frombuffer(w.readframes(w.getnframes()), np.int16) / 32768
    n = int(R * .02); e = np.sqrt(np.array([(d[i:i + n] ** 2).mean() for i in range(0, len(d) - n, n)])); loud = np.sqrt((e[e > e.max() * .25] ** 2).mean())
    d = d * (10 ** (-15 / 20) / loud); hot = np.abs(d) > .7; d[hot] = np.sign(d[hot]) * (.7 + .28 * np.tanh((np.abs(d[hot]) - .7) / .28))  # same loudness for everyone, peaks rounded off
    k = int(R * .008); d[:k] *= np.linspace(0, 1, k); d[-k:] *= np.linspace(1, 0, k)
    mp3 = subprocess.run(['ffmpeg', '-v', 'error', '-f', 's16le', '-ar', str(R), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '56k', '-id3v2_version', '0', '-f', 'mp3', '-'], input=(d * 32767).astype(np.int16).tobytes(), stdout=subprocess.PIPE, check=True).stdout
    at[name] = [len(pack), len(mp3)]; pack += mp3
open(f'voices-{num}.mp3', 'wb').write(pack)
open('voices.js', 'w').write('// Made by make-voices.py: where each recorded clip sits inside the sound file.\nconst VOICES = ' + json.dumps({'file': f'voices-{num}.mp3', 'at': at}, separators=(',', ':')) + ';\n')
print(len(at), 'clips', round(len(pack) / 1e6, 2), 'MB')
