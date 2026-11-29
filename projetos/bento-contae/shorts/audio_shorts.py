"""Cue table for the Shorts cut (frames @30 fps) -> mix_raw.wav"""
import json, math, re
from sfxlib import *
DUR = 1367 / 30
F = lambda f: f / 30
ev = []
def at(f, sig, g=1.0): ev.append((F(f), sig, g))
rnd = lambda i, k: (lambda x: x - math.floor(x))(math.sin(i * 127.1 + k * 311.7) * 43758.5453)

# hook + crowd
at(0, boom(), 1.0); at(0, crowd(4.6, 0.38), 0.55)
for f in (70, 145, 221, 275, 336, 425, 533, 675, 767, 877, 933, 1041, 1154, 1304): at(f - 2, whoosh(), 0.5)
for f in range(86, 125, 3): at(f, tick(), 0.5)           # counter 100 -> 37
at(152, pop(), 0.6); at(182, ting(), 0.7); at(178, pop(560), 0.5)
for n in range(6): at(221 + 9 * n + 4, clack(), 0.75)     # one chip per person
at(225, pop(), 0.5); at(280, pop(), 0.5)
at(309, toc(), 1.0); at(311, shimmer(), 0.6)
at(336, roulette(2.25, 2.0), 0.8); at(404, plim(), 0.9); at(397, pop(900), 0.5)
at(425, lowhit(), 0.7); at(430, pop(), 0.5); at(455, pop(500), 0.5)
at(493, lowhit(), 0.35)
at(572, boing(), 0.8); at(575, kaching(), 0.9); at(578, applause(1.0), 0.6)
for f, good in ((597, 1), (615, 0), (635, 1), (651, 0)): at(f, ding() if good else buzzer(), 0.7)
for i in range(40):  # players dropping in the aerial shot
    if rnd(i, 8) < 0.63:
        tf = 682 + rnd(i, 7) * 80; at(tf + 3, thud(), 0.35 + 0.2 * rnd(i, 9))
for f in range(690, 761, 4): at(f, tick(), 0.35)
at(772, kaching(), 0.8); at(780, kaching(), 0.6)
for f in range(770, 834, 9): at(f, step(), 0.6)
at(835, scratch(), 1.0)
for f in range(840, 874, 5): at(f, step(), 0.7)
at(842, whoosh(0.4), 0.6)
at(889, thud(), 1.0); at(904, puf(), 0.8); at(907, trombone(), 0.6)
at(945, frrrt(2.2), 0.7); at(1009, kaching(), 1.0)
for f in range(945, 1010, 3): at(f, tick(), 0.25)
at(1126, boom(), 1.0)
at(1154, ticktock(5.0), 0.7); at(1175, pop(), 0.8); at(1214, pop(820), 0.8); at(1250, pop(), 0.6)
at(1306, creak(1.2), 0.6)
at(1352, boom(), 0.85)
# karaoke pops (same soft pop every caption)
import sys; sys.argv = ['x', 'frames', 'final', 'work/words.json']; import overlay
starts = [a / 30 for a, b, g in overlay.GSPAN]
for s in starts: ev.append((s, pop(1100), 0.18))

GAPS = [(F(835), F(848)), (F(1116), F(1154))]   # record scratch stop, 0.3 s silence before "jogando"
mix("voice.mp3", DUR, ev, GAPS)
