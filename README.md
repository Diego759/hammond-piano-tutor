# 🎹 Piano Maestro

A complete, offline piano tutor that runs in your browser. Built for a real acoustic
piano — no installation, no account, no subscription, no network calls of any kind.

**156 songs across 13 worlds**, Piano Hero mode, real sheet music, skill tracking,
and a whole Colombian repertoire.

---

## Start it

| Your machine | Do this |
|---|---|
| **macOS / Linux** | double-click **`start-piano-maestro.command`** |
| **Windows** | double-click **`Start Piano Maestro.bat`** |
| **any** | `python3 -m http.server 7920` in this folder, then open http://localhost:7920 |

The first time on macOS, Gatekeeper may block the launcher. Right-click it →
**Open** → **Open**, or run `chmod +x start-piano-maestro.command` once.

You can also just double-click `index.html` — everything works from `file://`
**except the microphone**, which browsers only allow over `http://localhost`.
So if you want to play your real piano, use a launcher.

**Browsers.** Chrome, Edge, Firefox and Safari all work. The microphone works in
all of them. If you use a **MIDI keyboard**, prefer Chrome or Edge — Safari's Web
MIDI support is patchy.

**Moving between computers.** Progress lives in the browser's local storage, so it
does not travel with the files. Settings → Your data → **Export backup** on the old
machine, **Import backup** on the new one.

---

## Playing your Hammond

Your piano has no MIDI socket, so Piano Maestro can **listen to it**. Click the input
chip in the top bar (or Settings → How you play) and pick one of three:

| Input | What it needs | Accuracy |
|---|---|---|
| 🎤 **Microphone** | nothing but your laptop mic | good — see below |
| 🔌 **MIDI keyboard** | any USB/Bluetooth MIDI instrument | exact |
| ⌨️ **Computer keys** | nothing | exact, but it isn't piano practice |

### Getting the microphone right

1. Start the app from the `.bat` (microphones need `http://localhost`).
2. Settings → How you play → **🎤 Microphone** → **Start listening**, and allow the mic.
3. Play single notes and watch the live meter. The note name appears in green when detected.
   - notes being **missed** → raise **Sensitivity**
   - **ghost notes** appearing → raise **Threshold**
4. Put the laptop 30–60 cm from the strings, lid up if it's an upright, and keep the room quiet.
5. Turn **"Play the sound"** OFF in Settings so the app's own piano doesn't feed back into the mic.

**How well it works, honestly.** It does a harmonic-sum analysis of the live spectrum
and picks out pitches. Measured against synthesized piano tones:

- **F below middle C and upward: perfect** — every single note identified, no false notes,
  including three-note chords.
- **Low bass (below F3): the right note is always found**, but it sometimes reports an extra
  neighbouring note too. The app knows this and ignores anything outside the song's range,
  and weighs stray notes lightly when scoring, so it costs you very little.
- **Octaves played together** (like C3+C4) register as one note, because the upper note *is*
  the lower one's second harmonic. Mic mode accepts octave-equivalents when matching, so you
  still get credit.

If you ever want note-perfect scoring on the hardest pieces, a £30 USB MIDI keyboard is exact.
For learning to actually play the Hammond, the mic is the right tool.

---

## The thirteen worlds

| # | World | What it teaches |
|---|---|---|
| 1 | 🌼 Middle C Meadow | first three notes, right hand, quarter + half notes |
| 2 | 🌊 Left Hand Lagoon | left hand alone, bass clef, fingers 5-4-3-2-1 |
| 3 | 🌲 Five-Finger Forest | the full C pentascale, first real tunes |
| 4 | ⛰️ Rhythm Ridge | 3/4 time, whole + dotted notes, ties, upbeats |
| 5 | ⚓ Two-Hand Harbour | **both hands together** |
| 6 | 🏝️ Eighth-Note Isles | eighth notes, subdividing the beat |
| 7 | 🗻 Sharps & Flats Summit | black keys, accidentals, chromatic + blues |
| 8 | 🏰 Key Signature Kingdom | G, F and D major; scales and thumb-under |
| 9 | 🏜️ Chord Canyon | triads, inversions, I–IV–V, Alberti bass, 12-bar blues |
| 10 | 🪘 **Cumbia Coast** 🇨🇴 | cumbia, porro, vallenato, mapalé, gaita, bullerengue, champeta |
| 11 | 🏔️ **Andes Ascent** 🇨🇴 | bambuco, pasillo, guabina, torbellino — real traditional repertoire |
| 12 | 🏛️ Classical Conservatory | Bach, Mozart, Beethoven, Chopin, Satie, Grieg |
| 13 | 👑 Virtuoso Vault | ragtime, Alla Turca, Solfeggietto, Hungarian Dance |
| 14 | ⭐ My Library | whatever you import or write yourself |

Worlds 1–13 hold 12 songs each. Every world ends with a **test piece** that combines
everything it taught.

---

## The Colombian music

33 songs are Colombian or Latin American, and they arrive in two flavours.

**World 11 is real traditional repertoire** — the canon of the Colombian interior:

- *Himno Nacional de Colombia* — Oreste Sindici, 1887
- *La Guaneña* — traditional bambuco from Nariño, 19th century
- *Guabina Chiquinquireña* — Alberto Urdaneta, 1925
- *El Bunde Tolimense* — Cantalicio Rojas, 1914
- *La Gata Golosa* and *Vino Tinto* — Fulgencio García, pasillos, c. 1910
- *Cuatro Preguntas* — Emilio Murillo, bambuco, c. 1910
- *Antioqueñita* — Pelón Santamarta, bambuco, c. 1920
- *Torbellino Boyacense* — traditional, Boyacá

Everything there was published before 1930 or is anonymous folk music. These are
**simplified two-hand arrangements of the main melodies**, not transcriptions — if you know
a version closer to how it's played where you're from, the song editor is right there.

**World 10 is original music in the authentic coastal genres.** The famous coastal songs
(*La Piragua*, *Colombia Tierra Querida*, *La Gota Fría*…) are still under copyright, so
instead of a bad substitute you get twelve pieces written for this app, each built on the
real rhythmic cell of its genre — the cumbia bass on 1 and 3 with chords on 2 and 4, the
vallenato paseo's anticipated bass, the puya's 6/8, the bullerengue hemiola. The note on
each song explains the groove. Learn these and the real songs will fall under your hands.

Colombian and Latin American children's songs are also scattered through the early worlds:
*Los Pollitos Dicen*, *Arroz con Leche*, *El Barquito Chiquitito*, *Naranja Dulce*,
*Sana Que Sana*, *Estaba la Rana*, *Duérmete Mi Niño*, *De Colores*.

---

## The four ways to play a song

- **🎓 Learn** — *Watch* (it plays itself while the keys light up) ▸ *Step* (waits for each
  note, no timer at all) ▸ *Play* (in time). Every stage is skippable.
- **🎮 Piano Hero** — notes fall down a highway to the keyboard. Hit them in time.
  Score, combo counter, stars.
- **🎼 Sheet Music** — the actual grand staff, with clefs, key signatures, accidentals,
  ledger lines and a moving playhead. This is how you learn to *read*.
- **🔁 Practice Loop** — goes round forever, scores nothing, judges nothing.

Four tempos — 🐢 Turtle, 🚶 Walk, 🎵 Normal, 🚀 Rocket — plus **"Wait for me"**, which
freezes until you play the right note. Stars come from accuracy: 3 at 97%, 2 at 85%, 1 at 65%.

Finishing a song tells you *why* you scored what you did: whether you're playing early or
late in milliseconds, and which bar tripped you up most.

---

## Struggling to score? Read this

There are five separate aids, and they stack. All are in **Settings → ⏱ Timing help**,
and the important ones are also on the play bar so you can change them mid-song.

**1. The countdown ring.** A circle shrinks onto the key you need and snaps shut at the
exact instant you should press. When it turns bright gold and flashes, that's *now*.

**2. The beat pulse and beat counter.** The hit line flashes on every beat, the downbeat
flashes brighter, and dots along the top show which beat of the bar you're on.

**3. ⏱ Tick on every note.** A short click sounds exactly ON each note. You stop having to
read the timing and just play along with the click — the single most effective fix.

**4. 😌 Relaxed timing.** Roughly doubles the window you have for every note.

**5. Input delay — the one that actually matters if you use the microphone.**
A MIDI key registers instantly, but the app needs a chunk of audio before it can work out
which pitch you played. That delay is typically **80–200 ms**, so you play perfectly in
time and it still reads *LATE* on every single note. It is not you.

Press **"📏 Measure it for me"**. You'll hear eight clicks; play any note exactly with each
one. The app takes the median offset and subtracts it before judging you from then on.
Do this once, with whatever input you actually use, and scoring becomes fair.

After every note you'll now see **PERFECT / EARLY 60 ms / LATE 90 ms** immediately, so you
can correct on the very next note instead of finding out at the end.

> If the verdicts say *LATE* by a consistent amount, that's your input delay — measure it.
> If they swing randomly between early and late, that's genuinely your timing: slow the
> tempo to 🐢 Turtle and turn on the note ticks.

---

## Practice tools

- **🎹 Free play** — with live chord recognition (it names inversions and slash chords)
- **👂 Ear training** — intervals, chord qualities, single notes
- **🥁 Rhythm & clapping** — a pattern is played, you clap it back. **Real clap detection
  through the microphone** via spectral-flux onset analysis, not a button that pretends.
- **⏱ Metronome** — with tap tempo
- **✎ My songs & import** — see below

## Skill tracking

Nine skills grow from what you actually play: treble reading, bass reading, rhythm, hand
independence, chords & harmony, keys & accidentals, speed & fluency, ear training, and
Latin rhythms. Each song feeds specific ones. Plus XP and levels, a day streak, a 12-week
practice heatmap, per-world progress, 24 achievements, and a session history.

Multiple players each keep their own progress. No PIN, no login.

---

## Adding your own songs

Two routes, both in **Practice tools → ✎ My songs & import**:

1. **Import a `.mid` file.** A full Standard MIDI File parser is built in — it reads the
   tempo, quantises to sixteenths, splits the hands (by track where possible, otherwise at
   middle C) and converts everything to the app's notation. Thousands of MIDI files are
   freely available.
2. **Type the notes.** The notation is deliberately simple:

   ```
   C4 D4 E4 F4 | G4:2 G4:2
   ```

   Full grammar in **[CUSTOMIZATION.md](CUSTOMIZATION.md)**.

Your songs land in **World 14 · My Library** and are tracked and starred like any other.

---

## What's different from the app this was modelled on

The reference product (*Little Maestro*) has a set of well-known complaints in its reviews.
Every one of them is addressed here:

| Complaint about the original | Here |
|---|---|
| Parent-mode PIN blocks progress, can't be reset, was never set up | **No PIN at all.** Nothing is gated behind a password. |
| Hard-coded to the author's daughter's name | **Editable profiles**, add/rename/delete as many as you like |
| No way to add or select another profile | Multiple profiles, one click to switch |
| Can't leave the trophy screen | Results screen closes with the button, `Esc`, or Play again |
| Can't skip the watch/learn steps | Every Learn stage has a visible **Skip** |
| Can't clear user data or back up your session | **Export / import a JSON backup**, reset one player, or erase everything |
| The "clapping" is button-based, not a real microphone | **Genuine mic onset detection** |
| Rhythm tapper fires when it shouldn't | Only active during the record phase, with a visible playhead |
| Top third of the screen unusable in Edge | Full-bleed responsive layout, tested from 375 px to desktop |
| No bug reporter / customisation guide missing | `CUSTOMIZATION.md` ships with it, and the song editor is built in |

And added on top: **microphone input for acoustic pianos** (the original needs a MIDI keyboard
or your computer keys), **real sheet-music notation**, a **skill radar**, **MIDI file import**,
**ear training**, **chord recognition**, a **21-more-song library** (156 vs 135), and the
whole **Colombian repertoire**.

---

## Files

```
index.html                  the entire app — engine, UI, renderers
songs.js                    the 156-song library
README.md                   this file
CUSTOMIZATION.md            the song notation grammar
start-piano-maestro.command macOS / Linux launcher
Start Piano Maestro.bat     Windows launcher
```

No dependencies, no build step, no network calls. Two files are the whole app.

### A note on portability

The sheet-music clefs are Unicode glyphs (𝄞 𝄢) and the font that carries them
differs per OS — *Segoe UI Symbol* on Windows, *Apple Symbols* on macOS, *Noto
Music* on Linux. The app checks at runtime whether the glyph actually renders and
falls back to **hand-drawn vector clefs** if not, so Sheet Music mode looks right
even on a machine with no music font at all. Everything else uses `system-ui`, so
it picks up San Francisco on a Mac and Segoe on Windows automatically.

## Keyboard shortcuts

| Key | Does |
|---|---|
| `Z X C V B N M , . /` | white keys, lower octave |
| `S D · G H J · L ;` | black keys, lower octave |
| `Q W E R T Y U I O P` | white keys, upper octave |
| `2 3 · 5 6 7 · 9 0` | black keys, upper octave |
| `Space` | sustain pedal |
| `Shift` + `←` `→` | shift octave |
| `R` | restart the song |
| `Esc` | back out of anything |

## Notes on copyright

Every song here is either public domain / traditional folk music, or original music written
for this app. Nothing under copyright is reproduced. Public-domain status is assessed on the
US rule (published before 1930); term lengths differ by country, so if you ever share this
beyond your own practice, check what applies where you are.
