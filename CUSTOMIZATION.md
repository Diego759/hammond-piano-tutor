# Adding your own songs to Piano Maestro

Two ways in. Both live in **Practice tools → ✎ My songs & import**, and both put your song
into **World 14 · My Library**, where it gets stars and progress tracking like any other.

---

## 1. Import a MIDI file (easiest)

Click **🎼 Import a .mid file**. The app reads Standard MIDI Files (format 0 and 1) and:

- picks up the tempo from the file
- quantises everything to sixteenth notes
- splits the hands — by track if the file has two, otherwise at middle C
- collapses simultaneous notes into chords
- converts it all to the text notation below, which you can then edit

Then press **🔊 Hear it** to check, and **💾 Save to My Library**.

If a file imports messy, the usual causes are: more than two staves, a drum track, or a
tempo map that changes part-way through (only the first tempo is used). Delete the bits you
don't want from the two text boxes and save.

---

## 2. Type the notes

The notation is one token per note, separated by spaces.

### Pitches

| You write | You get |
|---|---|
| `C4` | middle C |
| `C5` | the C above middle C |
| `C3` | the C below middle C (left-hand C position) |
| `F#4` `Bb3` `Eb5` | sharps and flats — either spelling works |
| `r` | a rest |
| `\|` | a barline. **Completely ignored** by the app — it's only there so you can read your own work. Use it anyway. |

Octave numbers are scientific pitch notation: middle C is `C4`, the lowest note on a piano
is `A0`, the highest is `C8`.

### Lengths

A colon and a number give the length **in quarter-note beats**:

| You write | Length |
|---|---|
| `:4` | whole note |
| `:3` | dotted half |
| `:2` | half note |
| `:1.5` | dotted quarter |
| `:1` | quarter note |
| `:.75` | dotted eighth |
| `:.5` | eighth note |
| `:.25` | sixteenth note |

**The length sticks.** Once you write a length it carries over to every following note until
you change it. This makes runs very short to write:

```
C4:.5 D4 E4 F4 G4:1
```

is four eighth notes then a quarter — you only state `.5` once. It starts at `:1` (a quarter).

### Chords

Join pitches with `+`:

```
C4+E4+G4:2        a C major triad, half note
C3+G3:4           root and fifth, whole note
```

### Two hands

`rh` is the right hand (treble staff), `lh` is the left (bass staff). They run at the same
time, independently — you don't have to line them up token by token, just make sure each
bar adds up.

```js
rh:'E4:1 E4 F4 G4 | G4 F4 E4 D4',
lh:'C3:4         | G2:4'
```

### Finger numbers, for free

If a piece stays in one five-finger position, give the app the position and it works out
every finger number itself:

- `posR` — the note under your **right thumb** (so `posR:60` = thumb on middle C → 1 2 3 4 5 going up)
- `posL` — the note under your **left pinky** (so `posL:48` = pinky on C3 → 5 4 3 2 1 going up)

Leave them out for anything that moves around, and no finger numbers are shown. You can also
override with `fr:'1 2 3 ...'` / `fl:'5 4 3 ...'`, one number per note in that hand.

---

## A complete song

This is what a library entry looks like. The editor fills most of it in for you, but if you
want to add songs by hand, open `songs.js` and copy this shape:

```js
{id:'w3c', world:3, title:'Jingle Bells', sub:'J. L. Pierpont, 1857',
 bpm:112, ts:[4,4], key:'C', posR:60,
 skills:['readT','rhythm'], tags:['traditional'],
 note:'The chorus, in five-finger position.',
 rh:'E4:1 E4 E4:2 | E4:1 E4 E4:2 | E4:1 G4 C4 D4 | E4:4',
 lh:'C3:4 | C3:4 | G2:4 | C3:4'},
```

| Field | Meaning |
|---|---|
| `id` | unique, any string. Progress is stored against it, so don't reuse one. |
| `world` | 1–13 for the main worlds, `14` for My Library |
| `title`, `sub` | shown in the song list. `sub` is usually the composer or origin. |
| `bpm` | tempo at "Normal" speed. Turtle is half this, Rocket is 1.4×. |
| `ts` | time signature, e.g. `[4,4]`, `[3,4]`, `[2,4]`, `[6,8]`, `[12,8]`. Anything over `8` is treated as compound time, so `[6,8]` is 3 quarter-beats per bar. |
| `key` | `C D G A E B F# F Bb Eb Ab Db Gb` and minors `Am Em Bm F#m C#m Dm Gm Cm Fm Bbm`. Drives the key signature on the staff and whether notes are spelled with sharps or flats. |
| `skills` | which skill bars this feeds: `readT readB rhythm hands chords keys tempo ear latin` |
| `tags` | `traditional` · `original` · `classical` · `colombia` · `custom` |
| `note` | the 💡 tip shown on the song screen. Say something useful about technique or history. |

Reload the page after editing `songs.js`. Songs added through the editor don't need a reload.

---

## Checking your work

The editor shows a live count — **notes · bars · range** — under the text boxes. If the bar
count looks wrong, a bar somewhere doesn't add up to the right number of beats.

To check every song at once, open the browser console (F12) on the app and paste:

```js
(()=>{
 function bars(str){let dur=1,out=[];String(str||'').split('|').forEach(seg=>{let t=0;
   seg.trim().split(/\s+/).filter(Boolean).forEach(tok=>{let s=tok,d=dur,ci=s.indexOf(':');
     if(ci>=0){const dv=parseFloat(s.slice(ci+1));if(!isNaN(dv)&&dv>0){d=dv;dur=dv;}s=s.slice(0,ci);}
     if(s)t+=d;});out.push(+t.toFixed(3));});return out;}
 const bad=[];
 SONGS.forEach(s=>{const bb=barBeats(s);
   [bars(s.rh),bars(s.lh)].forEach(a=>{if(a.length<2)return;
     a.forEach((len,i)=>{if(i===0&&len<bb)return;            // short first bar = pickup, fine
       if(i===a.length-1&&len===0)return;
       if(Math.abs(len-bb)>0.001)bad.push(s.id+' bar'+(i+1)+'='+len+' want '+bb);});});});
 return bad.length?bad:'all bars add up';
})()
```

A **short first bar is fine** — that's a pickup (anacrusis), like *When the Saints* starting
on beat 4.

---

## Where your data lives

Everything — songs you added, stars, skills, streak, settings — is in this browser's
`localStorage` under the key `pianomaestro.v1`. It never leaves your computer.

**Back it up** from Settings → Your data → **⬇ Export backup** before you clear browser data
or move to another machine. **⬆ Import backup** restores it, and rejects anything that isn't
a Piano Maestro file without touching what you already have.
