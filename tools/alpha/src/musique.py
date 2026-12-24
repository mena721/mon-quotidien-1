#!/usr/bin/env python3
"""Compose les musiques d'ambiance de l'alpha (créations originales, entièrement synthétisées : aucun extrait repris ailleurs).
Usage : python3 musique.py <nuit|aube|pluie|vagues> <dossier>   → <nom>.wav"""
import sys, numpy as np
from scipy.signal import fftconvolve, butter, sosfilt
from scipy.io import wavfile
SR = 44100
NAME, OUT = sys.argv[1], sys.argv[2]
rng = np.random.default_rng({'nuit': 11, 'aube': 23, 'pluie': 37, 'vagues': 53}[NAME])
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
L = 180; N = L * SR; mix = np.zeros((2, N), np.float32); wet = np.zeros((2, N), np.float32)
def lp(x, f, o=2): return sosfilt(butter(o, f, fs=SR, output='sos'), x).astype(np.float32)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x).astype(np.float32)
def pad(notes, t0, dur, amp, bright=1.7, atk=5., rel=7., H=7):
    """une nappe : voix désaccordées, qui respirent chacune à leur rythme"""
    n = int((dur + rel) * SR); a = int(t0 * SR); n = min(n, N - a)
    if n <= 0: return
    t = np.arange(n, dtype=np.float32) / SR
    env = np.clip(t / atk, 0, 1); env = env * env * (3 - 2 * env); r = np.clip((dur + rel - t) / rel, 0, 1); env *= r * r * (3 - 2 * r)
    for m in notes:
        for k in range(3):
            f = hz(m) * 2 ** ((k - 1) * rng.uniform(4, 8) / 1200); ph = rng.uniform(0, 6.28); vib = .0009 * np.sin(6.28 * rng.uniform(.08, .2) * t + ph)
            P = 2 * np.pi * f * (t + vib); br = .72 + .28 * np.sin(2 * np.pi * rng.uniform(.03, .09) * t + rng.uniform(0, 6.28)); v = np.zeros(n, np.float32)
            for h in range(1, H + 1):
                if f * h > 5200: break
                op = 1 if h == 1 else (.55 + .45 * np.sin(2 * np.pi * rng.uniform(.02, .07) * t + rng.uniform(0, 6.28)))
                v += (np.sin(h * P + rng.uniform(0, 6.28)) * op / h ** bright).astype(np.float32)
            g = amp * (60 / max(m, 36)) ** 1.5; pan = .5 + (k - 1) * .33; v *= (env * br * g).astype(np.float32)
            for c, q in ((0, np.cos(pan * np.pi / 2)), (1, np.sin(pan * np.pi / 2))): wet[c, a:a + n] += v * q
def sub(m, t0, dur, amp, rel=6):
    n = min(int((dur + rel) * SR), N - int(t0 * SR)); t = np.arange(n) / SR; e = np.clip(t / 4, 0, 1) * np.clip((dur + rel - t) / rel, 0, 1); e = e * e * (3 - 2 * e)
    v = (np.sin(2 * np.pi * hz(m) * t) + .32 * np.sin(4 * np.pi * hz(m) * t + .5) + .1 * np.sin(6 * np.pi * hz(m) * t)) * e * amp
    a = int(t0 * SR); mix[:, a:a + n] += v.astype(np.float32)
def bell(m, t0, amp, dec=4.5):
    """note feutrée, entre le piano et la cloche"""
    a = int(t0 * SR); n = min(int(dec * 2.2 * SR), N - a)
    if n <= 0: return
    t = np.arange(n) / SR; f = hz(m); at = np.clip(t / .012, 0, 1)
    v = at * (np.sin(2 * np.pi * f * t + .5 * np.exp(-t * 6) * np.sin(2 * np.pi * f * 2 * t)) * np.exp(-t / dec * 1.6) + .22 * np.sin(2 * np.pi * 2.001 * f * t) * np.exp(-t / dec * 3) + .06 * np.sin(2 * np.pi * 3.004 * f * t) * np.exp(-t * 3)) * amp
    p = rng.uniform(.25, .75)
    for c, q in ((0, np.cos(p * np.pi / 2)), (1, np.sin(p * np.pi / 2))): wet[c, a:a + n] += (v * q).astype(np.float32); mix[c, a:a + n] += (v * q * .35).astype(np.float32)
def noise(col):
    W = np.fft.rfft(rng.standard_normal((2, N)).astype(np.float32)); f = np.fft.rfftfreq(N, 1 / SR); f[0] = 1; x = np.fft.irfft(W / f ** col, N); return (x / np.abs(x).std()).astype(np.float32)
def slow(per, lo, hi):
    """courbe lente, sans à-coup"""
    k = int(L / per) + 3; p = rng.uniform(lo, hi, k); x = np.arange(N) / SR / per; i = x.astype(int); u = x - i; u = u * u * (3 - 2 * u); return (p[i] * (1 - u) + p[i + 1] * u).astype(np.float32)
S = 15
if NAME == 'nuit':      # grave et cinématographique : fa dièse mineur, très lent
    C = [(30, [54, 57, 61, 64, 68]), (26, [54, 57, 62, 66, 69]), (35, [54, 59, 62, 66, 73]), (28, [52, 56, 59, 66, 71])] * 3
    for i, (b, n) in enumerate(C):
        sub(b, i * S, S, .16); pad(n[:3], i * S, S, .036, 1.25, H=10); pad(n[3:], i * S + 2.5, S - 2, .036, 1.2, H=10); pad([n[-1] + 12], i * S + 6, 7, .016, 1.6, 5, 7)
    for i in range(14): bell(int(rng.choice([73, 76, 78, 81, 85])), 14 + i * 11.3 + rng.uniform(-2, 2), .018, 6)
    mix += hp(lp(noise(.9), 900), 90) * .005 * slow(9, .4, 1.2); REV, WET = 7.5, 1.
elif NAME == 'aube':    # clair et calme : ré majeur, quelques notes de piano feutré
    C = [(38, [57, 62, 64, 69]), (35, [59, 62, 66, 69]), (31, [59, 62, 66, 71]), (33, [57, 61, 64, 71])] * 3
    for i, (b, n) in enumerate(C):
        sub(b, i * S, S, .10); pad(n, i * S, S, .021, 1.75)
        for t in np.sort(rng.uniform(.5, S - 1, 6)): bell(int(rng.choice([n[2], n[3], n[1] + 12, n[2] + 12, n[3] + 12])), i * S + round(t * 1.5) / 1.5, rng.uniform(.035, .07))
    REV, WET = 5., .95
elif NAME == 'pluie':   # pluie régulière sur un toit, nappe très discrète derrière
    r = hp(lp(noise(.32), 7500), 350); mix += r * .042 * slow(12, .75, 1.15); mix += lp(noise(.95), 420) * .020
    for _ in range(5200):
        a = int(rng.uniform(0, L - .2) * SR); f = rng.uniform(1100, 4200); n = int(.035 * SR); t = np.arange(n) / SR; v = np.sin(2 * np.pi * (f * t + f * 4 * t * t)) * np.exp(-t * rng.uniform(140, 330)) * rng.exponential(.016); p = rng.uniform(.1, .9)
        mix[0, a:a + n] += (v * (1 - p)).astype(np.float32); mix[1, a:a + n] += (v * p).astype(np.float32)
    for i, (b, n) in enumerate([(33, [57, 60, 64, 67]), (29, [57, 60, 65, 72])] * 6): pad(n, i * S, S, .011, 1.9); sub(b, i * S, S, .045)
    REV, WET = 4., .8
else:                   # vagues : le ressac va et vient toutes les dix secondes environ
    b, w = lp(noise(.85), 700), hp(lp(noise(.35), 5200), 500); t = np.arange(N) / SR; ph = np.cumsum(slow(14, .085, .115)) / SR
    s = (ph % 1).astype(np.float32); sw = np.where(s < .42, (s / .42) ** 2.2, np.maximum(0, 1 - (s - .42) / .58) ** 1.7).astype(np.float32); sw = np.clip(lp(sw, 3), 0, None)
    for c, d in ((0, 0), (1, int(.35 * SR))): q = np.roll(sw, d); mix[c] += w[c] * (.004 + .062 * q ** 1.4) + b[c] * (.022 + .05 * q)
    for i, (r, n) in enumerate([(36, [55, 60, 64, 67]), (33, [57, 60, 64, 71]), (29, [57, 60, 65, 69]), (31, [55, 59, 62, 69])] * 3): pad(n, i * S, S, .012, 1.8); sub(r, i * S, S, .05)
    REV, WET = 5., .85
n = int(REV * SR); t = np.arange(n) / SR
for c in range(2):
    ir = lp(rng.standard_normal(n).astype(np.float32), 3800) * np.exp(-t * 6.9 / REV) * np.clip(t / .03, 0, 1); ir /= np.sqrt((ir ** 2).sum())
    w = fftconvolve(wet[c], ir)[:N]; mix[c] += (.55 * wet[c] + WET * .6 * w).astype(np.float32)
mix = hp(mix, 26); f = int(3.5 * SR); u = np.linspace(0, 1, f) ** 1.5; mix[:, :f] *= u; mix[:, -f:] *= u[::-1]   # la boucle respire au lieu de claquer
r = np.sqrt((mix ** 2).mean()); mix *= .125 / r; mix = np.tanh(mix * 1.02)
wavfile.write(f'{OUT}/{NAME}.wav', SR, (mix.T * 32000).astype(np.int16)); print(NAME, 'crête', round(float(np.abs(mix).max()), 2))
