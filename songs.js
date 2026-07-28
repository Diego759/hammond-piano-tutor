/* ============================================================================
   PIANO MAESTRO — SONG LIBRARY
   ----------------------------------------------------------------------------
   NOTATION (see CUSTOMIZATION.md for the full grammar)
     C4        middle C            F#3 Bb5   accidentals
     C4+E4+G4  a chord             r         a rest
     |         barline (ignored — purely for reading)
     :N        length in QUARTER-NOTE BEATS and it STICKS until changed
               :4 whole  :3 dotted half  :2 half  :1.5 dotted quarter
               :1 quarter  :.75 dotted eighth  :.5 eighth  :.25 sixteenth
   FIELDS
     posR / posL  five-finger position → finger numbers are generated
                  (posR = note under the RIGHT THUMB, posL = under the LEFT PINKY)
     ts           time signature. 6/8 and 3/8 are understood as compound time.
     skills       which skill bars this song feeds
     tags         traditional | original | classical | colombia | custom
   COPYRIGHT
     Everything here is either public domain / traditional, or original music
     written for this app. Nothing under copyright is reproduced.
   ============================================================================ */

const WORLD_LIST=[
  {n:1, e:'🌼', t:'Middle C Meadow',
   d:'Your very first notes. Right hand only, three keys, nothing to rush.',
   learn:'Finding middle C · fingers 1-2-3 · quarter notes and half notes · counting 1-2-3-4'},
  {n:2, e:'🌊', t:'Left Hand Lagoon',
   d:'Now the other hand. Left hand alone, so it never feels like the weak one.',
   learn:'Left-hand C position (C3–G3) · fingers 5-4-3-2-1 · reading the bass staff'},
  {n:3, e:'🌲', t:'Five-Finger Forest',
   d:'All five fingers, both hands — but still one hand at a time.',
   learn:'The C pentascale · stepping and skipping · your first real tunes'},
  {n:4, e:'⛰️', t:'Rhythm Ridge',
   d:'Same notes, richer rhythm. Whole notes, dotted notes, waltz time and ties.',
   learn:'3/4 time · whole and dotted-half notes · ties and rests · upbeats'},
  {n:5, e:'⚓', t:'Two-Hand Harbour',
   d:'The big moment: both hands at once. Melody on top, simple support below.',
   learn:'Hands together · harmonic 3rds and 5ths · balance between the hands'},
  {n:6, e:'🏝️', t:'Eighth-Note Isles',
   d:'Twice as many notes per beat. Everything starts to sound like real music.',
   learn:'Eighth notes · subdividing the beat · staccato and legato · faster fingers'},
  {n:7, e:'🗻', t:'Sharps & Flats Summit',
   d:'The black keys join in. Sharps, flats, naturals and the chromatic scale.',
   learn:'♯ ♭ ♮ · black-key technique · chromatic movement · the blues scale'},
  {n:8, e:'🏰', t:'Key Signature Kingdom',
   d:'Beyond C major: G, F and D major, and what a key signature is telling you.',
   learn:'Key signatures · major scales · thumb-under fingering · transposing'},
  {n:9, e:'🏜️', t:'Chord Canyon',
   d:'Harmony. Triads, inversions, I–IV–V, broken chords and a walking bass.',
   learn:'Triads and inversions · I–IV–V–I · Alberti bass · 12-bar blues · lead sheets'},
  {n:10,e:'🪘', t:'Cumbia Coast', co:true,
   d:'Colombia’s Caribbean coast: cumbia, porro, vallenato, mapalé and gaita.',
   learn:'Syncopation · the cumbia bass pattern · vallenato paseo · playing off the beat'},
  {n:11,e:'🏔️', t:'Andes Ascent', co:true,
   d:'The Colombian interior: bambuco, pasillo, guabina, torbellino — real traditional repertoire.',
   learn:'Bambuco 6/8 · pasillo 3/4 · hemiola · Andean voicings · rubato phrasing'},
  {n:12,e:'🏛️', t:'Classical Conservatory',
   d:'Bach, Mozart, Beethoven, Satie, Chopin — the pieces every pianist learns.',
   learn:'Baroque and Classical style · phrasing · pedalling · voice independence'},
  {n:13,e:'👑', t:'Virtuoso Vault',
   d:'The showpieces. Long, fast and genuinely difficult. Take your time.',
   learn:'Ragtime · Romantic technique · large leaps · endurance · full-piece stamina'},
  {n:14,e:'⭐', t:'My Library',
   d:'Songs you imported from MIDI files or typed in yourself.',
   learn:'Anything you like — this world is yours'}
];

const SONG_LIBRARY=[

/* ===================== WORLD 1 — Middle C Meadow =========================
   Right hand only. Middle C, D and E. Quarter notes and half notes.        */
{id:'w1a',world:1,title:'Middle C March',sub:'first song ever',bpm:80,ts:[4,4],key:'C',posR:60,
 skills:['readT','rhythm'],tags:['original'],
 note:'Put your right thumb on middle C and leave it there. Count out loud: 1-2-3-4.',
 rh:'C4:1 C4 C4 C4 | C4:2 C4:2 | C4:1 C4 C4 C4 | C4:4'},

{id:'w1b',world:1,title:'Two Little Notes',sub:'C and D',bpm:80,ts:[4,4],key:'C',posR:60,
 skills:['readT','rhythm'],tags:['original'],
 note:'Thumb on C, index finger on D. Only two fingers move.',
 rh:'C4:1 D4 C4 D4 | C4:2 D4:2 | C4:1 D4 C4 D4 | C4:4'},

{id:'w1c',world:1,title:'Hot Cross Buns',sub:'traditional · England',bpm:88,ts:[4,4],key:'C',posR:60,
 skills:['readT','rhythm'],tags:['traditional'],
 note:'Three notes, three fingers: E-D-C is 3-2-1 coming down.',
 rh:'E4:1 D4 C4:2 | E4:1 D4 C4:2 | C4:1 C4 C4 C4 | D4:1 D4 D4 D4 | E4:1 D4 C4:2'},

{id:'w1d',world:1,title:'Mary Had a Little Lamb',sub:'traditional',bpm:92,ts:[4,4],key:'C',posR:60,
 skills:['readT','rhythm'],tags:['traditional'],
 note:'The whole tune uses only C, D and E. Sing the words while you play.',
 rh:'E4:1 D4 C4 D4 | E4 E4 E4:2 | D4:1 D4 D4:2 | E4:1 E4 E4:2 | '+
    'E4:1 D4 C4 D4 | E4 E4 E4 E4 | D4 D4 E4 D4 | C4:4'},

{id:'w1e',world:1,title:'Cuckoo Calls',sub:'listening game',bpm:76,ts:[4,4],key:'C',posR:60,
 skills:['readT','ear'],tags:['original'],
 note:'A cuckoo sings the same two notes over and over. Listen for the gap between them.',
 rh:'E4:2 C4:2 | E4:2 C4:2 | E4:1 D4 E4 C4 | E4:2 C4:2'},

{id:'w1f',world:1,title:'Up and Down the Meadow',sub:'steps',bpm:84,ts:[4,4],key:'C',posR:60,
 skills:['readT','rhythm'],tags:['original'],
 note:'Going up on the page means going right on the keyboard.',
 rh:'C4:1 D4 E4 D4 | C4:2 r:2 | E4:1 D4 C4 D4 | E4:4'},

{id:'w1g',world:1,title:'Tick-Tock Clock',sub:'skips',bpm:80,ts:[4,4],key:'C',posR:60,
 skills:['readT','rhythm'],tags:['original'],
 note:'C to E skips over D — on the staff it jumps from a line to the next line.',
 rh:'C4:1 E4 C4 E4 | D4 D4 C4:2 | C4:1 E4 C4 E4 | D4:2 C4:2'},

{id:'w1h',world:1,title:'Sana Que Sana',sub:'traditional · Latin America',bpm:88,ts:[4,4],key:'C',posR:60,
 skills:['readT','rhythm','latin'],tags:['traditional','colombia'],
 note:'The little rhyme every Colombian child hears after a scraped knee. Simple three-note arrangement.',
 rh:'E4:1 E4 D4 C4 | E4 E4 D4 C4 | D4 D4 E4 D4 | C4:4'},

{id:'w1i',world:1,title:'Pío Pío',sub:'baby chicks',bpm:96,ts:[4,4],key:'C',posR:60,
 skills:['readT','rhythm'],tags:['original'],
 note:'Short and cheeky, like a chick. Keep your wrist relaxed.',
 rh:'E4:1 E4 E4 D4 | C4:2 r:2 | E4:1 E4 E4 D4 | C4:4'},

{id:'w1j',world:1,title:'Echo Game',sub:'call and answer',bpm:80,ts:[4,4],key:'C',posR:60,
 skills:['readT','ear'],tags:['original'],
 note:'Bar 1 asks, bar 2 answers. Play the answer a little softer.',
 rh:'C4:1 D4 E4:2 | C4:1 D4 E4:2 | E4:1 D4 C4:2 | E4:1 D4 C4:2'},

{id:'w1k',world:1,title:'Meadow Lullaby',sub:'in waltz time',bpm:72,ts:[3,4],key:'C',posR:60,
 skills:['readT','rhythm'],tags:['original'],
 note:'Three beats in a bar instead of four. Lean gently on beat 1.',
 rh:'E4:2 D4:1 | C4:3 | D4:1 E4 D4 | C4:3 | E4:2 D4:1 | C4:1 D4 E4 | D4:2 C4:1 | C4:3'},

{id:'w1l',world:1,title:'Butterfly Steps',sub:'World 1 test',bpm:92,ts:[4,4],key:'C',posR:60,
 skills:['readT','rhythm'],tags:['original'],
 note:'Everything from World 1 in one short piece. Three stars here and the Lagoon opens.',
 rh:'C4:1 E4 D4 C4 | E4 D4 C4:2 | C4:1 E4 D4 E4 | C4:4 | '+
    'E4:1 D4 C4 D4 | E4:2 C4:2 | C4:1 D4 E4 D4 | C4:4'},

/* ===================== WORLD 2 — Left Hand Lagoon ========================
   Left hand alone, C position C3–G3 (pinky 5 on C3, thumb 1 on G3).       */
{id:'w2a',world:2,title:'Left Hand Lagoon',sub:'first left-hand song',bpm:78,ts:[4,4],key:'C',posL:48,
 skills:['readB','rhythm'],tags:['original'],
 note:'Left-hand pinky (5) goes on the C below middle C. Fingers count downwards: 5-4-3-2-1.',
 lh:'C3:1 D3 E3 D3 | C3:2 r:2 | E3:1 D3 C3 D3 | C3:4'},

{id:'w2b',world:2,title:'Down the Ladder',sub:'five steps down',bpm:80,ts:[4,4],key:'C',posL:48,
 skills:['readB','rhythm'],tags:['original'],
 note:'Thumb (1) starts on G3 and you walk down to the pinky.',
 lh:'G3:1 F3 E3 D3 | C3:4 | G3:1 F3 E3 D3 | C3:4'},

{id:'w2c',world:2,title:'Hot Cross Buns — Left Hand',sub:'traditional · England',bpm:86,ts:[4,4],key:'C',posL:48,
 skills:['readB','rhythm'],tags:['traditional'],
 note:'The same tune you know, now in the bass. E-D-C is 3-4-5 in the left hand.',
 lh:'E3:1 D3 C3:2 | E3:1 D3 C3:2 | C3:1 C3 C3 C3 | D3:1 D3 D3 D3 | E3:1 D3 C3:2'},

{id:'w2d',world:2,title:'Mary’s Left Hand',sub:'traditional',bpm:90,ts:[4,4],key:'C',posL:48,
 skills:['readB','rhythm'],tags:['traditional'],
 note:'Your left hand can carry a melody too. Keep the fingers curved.',
 lh:'E3:1 D3 C3 D3 | E3 E3 E3:2 | D3:1 D3 D3:2 | E3:1 E3 E3:2 | '+
    'E3:1 D3 C3 D3 | E3 E3 E3 E3 | D3 D3 E3 D3 | C3:4'},

{id:'w2e',world:2,title:'Frog on a Log',sub:'skips in the bass',bpm:84,ts:[4,4],key:'C',posL:48,
 skills:['readB','rhythm'],tags:['original'],
 note:'C-E-G is a skip, a skip and a leap: the shape of a chord, played one note at a time.',
 lh:'C3:1 C3 E3 E3 | G3:2 E3:2 | C3:1 E3 G3 E3 | C3:4'},

{id:'w2f',world:2,title:'Deep Water Waltz',sub:'in waltz time',bpm:76,ts:[3,4],key:'C',posL:48,
 skills:['readB','rhythm'],tags:['original'],
 note:'A waltz in the left hand — one big beat, two small ones.',
 lh:'C3:2 E3:1 | D3:3 | E3:1 D3 C3 | C3:3 | E3:2 G3:1 | F3:3 | E3:1 D3 C3 | C3:3'},

{id:'w2g',world:2,title:'Five Fingers Down',sub:'the whole position',bpm:84,ts:[4,4],key:'C',posL:48,
 skills:['readB','rhythm'],tags:['original'],
 note:'Up and down the full left-hand C position without looking at your hand.',
 lh:'C3:1 D3 E3 F3 | G3:2 r:2 | G3:1 F3 E3 D3 | C3:4'},

{id:'w2h',world:2,title:'Duérmete Mi Niño',sub:'traditional lullaby',bpm:70,ts:[3,4],key:'C',posL:48,
 skills:['readB','rhythm','latin'],tags:['traditional','colombia'],
 note:'A lullaby sung all over Latin America. Play it slowly and softly.',
 lh:'E3:1 E3 D3 | C3:2 E3:1 | D3 D3 C3 | C3:3 | E3:1 F3 G3 | E3:2 D3:1 | C3:1 D3 E3 | C3:3'},

{id:'w2i',world:2,title:'Bass Line Blues',sub:'walking bass',bpm:82,ts:[4,4],key:'C',posL:48,
 skills:['readB','rhythm'],tags:['original'],
 note:'A walking bass is what jazz pianists play with their left hand all night long.',
 lh:'C3:1 E3 G3 E3 | C3 E3 G3 E3 | F3 F3 E3 E3 | D3 D3 C3:1 C3'},

{id:'w2j',world:2,title:'Left Hand Echo',sub:'call and answer',bpm:80,ts:[4,4],key:'C',posL:48,
 skills:['readB','ear'],tags:['original'],
 note:'Ask loudly, answer quietly. Dynamics start here.',
 lh:'C3:1 D3 E3:2 | C3:1 D3 E3:2 | G3:1 F3 E3:2 | C3:4'},

{id:'w2k',world:2,title:'Rocking Boat',sub:'rocking fifths',bpm:78,ts:[3,4],key:'C',posL:48,
 skills:['readB','rhythm'],tags:['original'],
 note:'C and G, back and forth — the sound of a boat on calm water.',
 lh:'C3:1 G3 E3 | C3 G3 E3 | D3 G3 F3 | E3:2 C3:1 | C3:1 G3 E3 | C3 G3 E3 | D3 F3 E3 | C3:3'},

{id:'w2l',world:2,title:'Anchor Song',sub:'World 2 test',bpm:88,ts:[4,4],key:'C',posL:48,
 skills:['readB','rhythm'],tags:['original'],
 note:'Everything from the Lagoon. Steady, even, no rushing at the end.',
 lh:'C3:1 E3 D3 C3 | G3 F3 E3:2 | C3:1 D3 E3 F3 | G3:4 | '+
    'G3:1 F3 E3 D3 | C3:2 E3:2 | C3:1 D3 E3 D3 | C3:4'},

/* ===================== WORLD 3 — Five-Finger Forest ======================
   Full C pentascale, both hands (still one at a time).                     */
{id:'w3a',world:3,title:'The C Pentascale',sub:'warm-up',bpm:84,ts:[4,4],key:'C',posR:60,
 skills:['readT','tempo'],tags:['original'],
 note:'Five notes, five fingers, no thumb crossing. Play it every single day.',
 rh:'C4:1 D4 E4 F4 | G4:2 r:2 | G4:1 F4 E4 D4 | C4:4 | '+
    'C4:1 E4 D4 F4 | E4 G4 F4:2 | G4:1 F4 E4 D4 | C4:4'},

{id:'w3b',world:3,title:'Lightly Row',sub:'traditional · Germany',bpm:96,ts:[4,4],key:'C',posR:60,
 skills:['readT','rhythm'],tags:['traditional'],
 note:'A method-book classic. The whole melody fits under your five fingers.',
 rh:'G4:1 E4 E4:2 | F4:1 D4 D4:2 | C4:1 D4 E4 F4 | G4:1 G4 G4:2 | '+
    'G4:1 E4 E4:2 | F4:1 D4 D4:2 | C4:1 E4 G4 G4 | E4:2 C4:2 | '+
    'D4:1 D4 E4 E4 | F4 F4 G4:2 | D4:1 D4 E4 E4 | F4 F4 G4:2 | '+
    'G4:1 E4 E4:2 | F4:1 D4 D4:2 | C4:1 E4 G4 G4 | C4:4'},

{id:'w3c',world:3,title:'Jingle Bells',sub:'J. L. Pierpont, 1857',bpm:112,ts:[4,4],key:'C',posR:60,
 skills:['readT','rhythm'],tags:['traditional'],
 note:'The chorus, in five-finger position. Everyone knows if you get it wrong — good practice!',
 rh:'E4:1 E4 E4:2 | E4:1 E4 E4:2 | E4:1 G4 C4 D4 | E4:4 | '+
    'F4:1 F4 F4 F4 | F4 E4 E4:2 | E4:1 D4 D4 E4 | D4:2 G4:2 | '+
    'E4:1 E4 E4:2 | E4:1 E4 E4:2 | E4:1 G4 C4 D4 | E4:4 | '+
    'F4:1 F4 F4 F4 | F4 E4 E4:2 | G4:1 G4 F4 D4 | C4:4'},

{id:'w3d',world:3,title:'Ode to Joy',sub:'Beethoven · Symphony No. 9, 1824',bpm:96,ts:[4,4],key:'C',posR:60,
 skills:['readT','rhythm'],tags:['traditional','classical'],
 note:'Beethoven’s most famous tune, and it never leaves the five-finger position. Watch the dotted rhythm in bar 4.',
 rh:'E4:1 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | E4:1.5 D4:.5 D4:2 | '+
    'E4:1 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | D4:1.5 C4:.5 C4:2'},

{id:'w3e',world:3,title:'When the Saints Go Marching In',sub:'traditional · New Orleans',bpm:104,ts:[4,4],key:'C',posR:60,
 skills:['readT','rhythm'],tags:['traditional'],
 note:'Starts on beat 4 — an upbeat. Count "4" before you play the first note.',
 rh:'r:3 C4:1 | E4:1 F4 G4:2 | r:3 C4:1 | E4:1 F4 G4:2 | '+
    'r:3 C4:1 | E4:1 F4 G4:1 E4 | C4:1 E4 D4:2 | r:4 | '+
    'E4:2 E4:1 D4 | C4:2 C4:1 E4 | G4:3 F4:1 | E4:2 D4:2 | '+
    'C4:1 E4 D4 C4 | C4:4'},

{id:'w3f',world:3,title:'Aura Lee',sub:'G. R. Poulton, 1861',bpm:84,ts:[4,4],key:'C',posR:60,
 skills:['readT','rhythm'],tags:['traditional'],
 note:'A gentle Civil War-era melody. Try to make each phrase sound like one long breath.',
 rh:'E4:2 E4:1 F4 | G4:2 G4:1 F4 | E4:2 D4:2 | C4:2 D4:2 | '+
    'E4:2 E4:1 F4 | G4:2 G4:1 F4 | E4:2 D4:2 | C4:4'},

{id:'w3g',world:3,title:'Los Pollitos Dicen',sub:'traditional · Latin America',bpm:100,ts:[4,4],key:'C',posR:60,
 skills:['readT','rhythm','latin'],tags:['traditional','colombia'],
 note:'The first song most Colombian children learn. Five-finger arrangement.',
 rh:'G4:1 G4 G4 G4 | G4:2 E4:2 | F4:1 F4 F4 F4 | F4:2 D4:2 | '+
    'E4:1 E4 F4 G4 | E4:2 C4:2 | D4:1 D4 E4 F4 | C4:4'},

{id:'w3h',world:3,title:'Arroz con Leche',sub:'traditional · Latin America',bpm:108,ts:[4,4],key:'C',posR:60,
 skills:['readT','rhythm','latin'],tags:['traditional','colombia'],
 note:'A playground song from Bogotá to Buenos Aires. Bouncy, not heavy.',
 rh:'G4:1 G4 E4 G4 | G4:2 E4:2 | F4:1 F4 D4 F4 | F4:2 D4:2 | '+
    'E4:1 F4 G4 E4 | D4:2 C4:2 | E4:1 D4 C4 D4 | C4:4'},

{id:'w3i',world:3,title:'El Barquito Chiquitito',sub:'traditional',bpm:104,ts:[4,4],key:'C',posR:60,
 skills:['readT','rhythm','latin'],tags:['traditional','colombia'],
 note:'"Había una vez un barquito chiquitito…" — a little boat that could not sail.',
 rh:'C4:1 E4 G4 G4 | F4:2 E4:2 | D4:1 F4 E4 D4 | C4:4 | '+
    'C4:1 E4 G4 G4 | F4:2 E4:2 | D4:1 E4 F4 D4 | C4:4'},

{id:'w3j',world:3,title:'Naranja Dulce',sub:'traditional',bpm:88,ts:[3,4],key:'C',posR:60,
 skills:['readT','rhythm','latin'],tags:['traditional','colombia'],
 note:'A round game song in waltz time — "sweet orange, sliced lemon".',
 rh:'E4:1 G4 G4 | F4:2 E4:1 | D4 D4 E4 | C4:3 | '+
    'E4:1 G4 G4 | F4:2 E4:1 | D4 E4 D4 | C4:3'},

{id:'w3k',world:3,title:'Forest Path',sub:'left hand in the trees',bpm:88,ts:[4,4],key:'C',posL:48,
 skills:['readB','rhythm'],tags:['original'],
 note:'A left-hand piece using the whole pentascale. Read the bass clef, do not guess.',
 lh:'C3:1 E3 G3 F3 | E3 D3 C3:2 | D3:1 F3 E3 D3 | C3:4 | '+
    'G3:1 F3 E3 D3 | E3 F3 G3:2 | E3:1 D3 C3 D3 | C3:4'},

{id:'w3l',world:3,title:'Forest Test',sub:'World 3 test',bpm:100,ts:[4,4],key:'C',posR:60,
 skills:['readT','rhythm','tempo'],tags:['original'],
 note:'Steps, skips, upbeats and a dotted rhythm. If this is clean you are ready for Rhythm Ridge.',
 rh:'r:3 G4:1 | E4:1 C4 E4 G4 | F4:1.5 E4:.5 D4:2 | C4:1 E4 G4 F4 | E4:4 | '+
    'G4:1 F4 E4 D4 | C4:2 E4:2 | G4:1 E4 D4 F4 | C4:4'},

/* ===================== WORLD 4 — Rhythm Ridge ============================
   Whole notes, dotted halves, 3/4, ties, upbeats; range widens to A/B.     */
{id:'w4a',world:4,title:'Twinkle, Twinkle, Little Star',sub:'traditional · France, 1761',bpm:96,ts:[4,4],key:'C',
 skills:['readT','rhythm'],tags:['traditional'],
 note:'The tune Mozart wrote twelve variations on. Reach a little for the A with finger 5.',
 rh:'C4:1 C4 G4 G4 | A4 A4 G4:2 | F4:1 F4 E4 E4 | D4 D4 C4:2 | '+
    'G4:1 G4 F4 F4 | E4 E4 D4:2 | G4:1 G4 F4 F4 | E4 E4 D4:2 | '+
    'C4:1 C4 G4 G4 | A4 A4 G4:2 | F4:1 F4 E4 E4 | D4 D4 C4:2'},

{id:'w4b',world:4,title:'Frère Jacques',sub:'traditional · France',bpm:104,ts:[4,4],key:'C',
 skills:['readT','rhythm'],tags:['traditional'],
 note:'A round: the same four phrases, each played twice. The "din-dan-don" reaches below middle C.',
 rh:'C4:1 D4 E4 C4 | C4 D4 E4 C4 | E4 F4 G4:2 | E4:1 F4 G4:2 | '+
    'G4:.5 A4 G4 F4 E4:1 C4 | G4:.5 A4 G4 F4 E4:1 C4 | C4:1 G3 C4:2 | C4:1 G3 C4:2'},

{id:'w4c',world:4,title:'Happy Birthday to You',sub:'Hill sisters, 1893 · public domain',bpm:104,ts:[3,4],key:'C',
 skills:['readT','rhythm'],tags:['traditional'],
 note:'The most-played piano piece in the world. Learn it once and you will use it forever.',
 rh:'r:2 G4:.5 G4 | A4:1 G4 C5 | B4:3 | r:2 G4:.5 G4 | A4:1 G4 D5 | C5:3 | '+
    'r:2 G4:.5 G4 | G5:1 E5 C5 | D5:1 B4:2 | r:2 F5:.5 F5 | E5:1 C5 D5 | C5:3'},

{id:'w4d',world:4,title:'Amazing Grace',sub:'traditional · New Britain, 1835',bpm:76,ts:[3,4],key:'C',
 skills:['readT','rhythm'],tags:['traditional'],
 note:'Starts on beat 3 with an upbeat. Long notes are not resting time — keep counting.',
 rh:'r:2 C4:1 | F4:2 A4:.5 F4:.5 | A4:3 | G4:2 F4:1 | '+
    'D4:2 C4:1 | C4:2 D4:1 | F4:3 | F4:2 A4:1 | '+
    'C5:2 A4:1 | A4:2 G4:1 | A4:3 | F4:2 D4:1 | C4:2 D4:1 | F4:3 | F4:3'},

{id:'w4e',world:4,title:'Brahms’ Lullaby',sub:'Johannes Brahms, 1868',bpm:88,ts:[3,4],key:'C',
 skills:['readT','rhythm'],tags:['traditional','classical'],
 note:'Wiegenlied, Op. 49 No. 4. The repeated note at the start should feel like rocking, not tapping.',
 rh:'r:2 E4:.5 E4 | G4:3 | r:2 E4:.5 E4 | G4:3 | '+
    'E4:.5 G4 C5:1 B4:.5 A4 | A4:1 G4:2 | r:2 D4:.5 E4 | F4:1 D4:2 | '+
    'r:2 D4:.5 E4 | F4:1 D4:2 | F4:.5 A4 C5:1 B4:.5 A4 | G4:1 E4:2 | C4:3'},

{id:'w4f',world:4,title:'Lavender’s Blue',sub:'traditional · England, 1670s',bpm:96,ts:[3,4],key:'C',
 skills:['readT','rhythm'],tags:['traditional'],
 note:'One of the oldest tunes in this whole library — over 350 years old.',
 rh:'C4:1 C4 E4 | G4:2 G4:1 | A4 G4 F4 | E4:3 | '+
    'C4:1 C4 E4 | G4:2 G4:1 | A4 G4 F4 | E4:3 | '+
    'E4:1 E4 F4 | G4:2 F4:1 | E4 D4 C4 | C4:3'},

{id:'w4g',world:4,title:'London Bridge',sub:'traditional · England',bpm:108,ts:[4,4],key:'C',
 skills:['readT','rhythm'],tags:['traditional'],
 note:'Fits neatly in the C position with one reach up to A.',
 rh:'G4:1.5 A4:.5 G4:1 F4 | E4:1 F4 G4:2 | D4:1 E4 F4:2 | E4:1 F4 G4:2 | '+
    'G4:1.5 A4:.5 G4:1 F4 | E4:1 F4 G4:2 | D4:2 G4:1 E4 | C4:4'},

{id:'w4h',world:4,title:'Rain, Rain, Go Away',sub:'traditional',bpm:100,ts:[4,4],key:'C',
 skills:['readT','rhythm'],tags:['traditional'],
 note:'Three notes and a lot of rhythm. Feel the silence in the rests.',
 rh:'G4:1 E4 G4 E4 | A4:1 G4 E4:2 | G4:1 E4 G4 E4 | A4:1 G4 E4:2 | '+
    'G4:1 G4 E4 E4 | A4 A4 G4:2 | G4:1 E4 D4 E4 | C4:4'},

{id:'w4i',world:4,title:'Estaba la Rana',sub:'traditional · Latin America',bpm:104,ts:[4,4],key:'C',
 skills:['readT','rhythm','latin'],tags:['traditional','colombia'],
 note:'A cumulative song — each verse adds an animal. Play it once per animal!',
 rh:'E4:1 E4 F4 G4 | G4:2 E4:2 | D4:1 D4 E4 F4 | E4:2 C4:2 | '+
    'E4:1 F4 G4 A4 | G4:2 E4:2 | F4:1 E4 D4 C4 | C4:4'},

{id:'w4j',world:4,title:'Whole Note Wonder',sub:'the long ones',bpm:72,ts:[4,4],key:'C',
 skills:['readT','rhythm'],tags:['original'],
 note:'A whole note lasts a whole bar: 1-2-3-4. Most beginners cut them short — do not.',
 rh:'C4:4 | E4:4 | G4:4 | E4:4 | F4:3 D4:1 | E4:4 | D4:2 C4:2 | C4:4'},

{id:'w4k',world:4,title:'Tie It Together',sub:'ties and syncopation',bpm:88,ts:[4,4],key:'C',
 skills:['readT','rhythm'],tags:['original'],
 note:'A note held across the beat is the seed of every groove you will ever play.',
 rh:'C4:1.5 E4:.5 G4:2 | E4:1.5 C4:.5 D4:2 | E4:1.5 G4:.5 A4:2 | G4:1 E4 C4:2 | '+
    'C4:1.5 E4:.5 G4:1.5 E4:.5 | F4:2 D4:2 | E4:1.5 C4:.5 D4:2 | C4:4'},

{id:'w4l',world:4,title:'Ridge Test',sub:'World 4 test',bpm:92,ts:[3,4],key:'C',
 skills:['readT','rhythm','tempo'],tags:['original'],
 note:'Waltz time, dotted halves, an upbeat and a tie. Everything the Ridge taught you.',
 rh:'r:2 G4:1 | E4:2 C4:1 | D4:1.5 E4:.5 F4:1 | G4:3 | A4:1 G4 F4 | E4:3 | '+
    'F4:1 E4 D4 | C4:2 E4:1 | G4:1.5 F4:.5 E4:1 | C4:3'},

/* ===================== WORLD 5 — Two-Hand Harbour ========================
   Both hands together. Melody right, long supporting notes left.          */
{id:'w5a',world:5,title:'Ode to Joy',sub:'Beethoven · both hands',bpm:88,ts:[4,4],key:'C',
 skills:['readT','readB','hands'],tags:['traditional','classical'],
 note:'Your first hands-together piece. Learn each hand alone first, then put them together at Turtle speed.',
 rh:'E4:1 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | E4:1.5 D4:.5 D4:2 | '+
    'E4:1 E4 F4 G4 | G4 F4 E4 D4 | C4 C4 D4 E4 | D4:1.5 C4:.5 C4:2',
 lh:'C3:4 | G2:4 | C3:4 | G2:2 C3:2 | C3:4 | G2:4 | C3:4 | G2:2 C3:2'},

{id:'w5b',world:5,title:'When the Saints — Two Hands',sub:'traditional · New Orleans',bpm:100,ts:[4,4],key:'C',
 skills:['readT','readB','hands'],tags:['traditional'],
 note:'The left hand only changes on bar lines. Let it be simple and let the melody sing.',
 rh:'r:3 C4:1 | E4:1 F4 G4:2 | r:3 C4:1 | E4:1 F4 G4:2 | '+
    'r:3 C4:1 | E4:1 F4 G4:1 E4 | C4:1 E4 D4:2 | r:4 | '+
    'E4:2 E4:1 D4 | C4:2 C4:1 E4 | G4:3 F4:1 | E4:2 D4:2 | C4:1 E4 D4 C4 | C4:4',
 lh:'r:4 | C3:4 | r:4 | C3:4 | r:4 | C3:4 | G2:4 | r:4 | '+
    'C3:4 | C3:4 | F2:4 | G2:4 | C3:4 | C3:4'},

{id:'w5c',world:5,title:'Lightly Row — Two Hands',sub:'traditional · Germany',bpm:92,ts:[4,4],key:'C',
 skills:['readT','readB','hands'],tags:['traditional'],
 note:'Left-hand fifths under the melody. Keep the left hand quieter than the right.',
 rh:'G4:1 E4 E4:2 | F4:1 D4 D4:2 | C4:1 D4 E4 F4 | G4:1 G4 G4:2 | '+
    'G4:1 E4 E4:2 | F4:1 D4 D4:2 | C4:1 E4 G4 G4 | E4:2 C4:2',
 lh:'C3+E3:2 C3+E3:2 | B2+D3:2 B2+D3:2 | C3+E3:2 C3+E3:2 | C3+E3:2 D3+F3:2 | '+
    'C3+E3:2 C3+E3:2 | B2+D3:2 B2+D3:2 | C3+E3:2 C3+E3:2 | C3+E3:4'},

{id:'w5d',world:5,title:'Michael, Row the Boat Ashore',sub:'traditional · Georgia Sea Islands',bpm:88,ts:[4,4],key:'C',
 skills:['readT','readB','hands'],tags:['traditional'],
 note:'A spiritual from the 1860s. The left hand walks in half notes.',
 rh:'C4:1 E4 G4:2 | G4:1 A4 G4:2 | E4:1 G4 E4 C4 | D4:2 r:2 | '+
    'C4:1 E4 G4:2 | G4:1 A4 G4 E4 | G4:1 E4 D4 E4 | C4:4',
 lh:'C3:2 E3:2 | C3:2 E3:2 | C3:2 C3:2 | G2:2 G2:2 | '+
    'C3:2 E3:2 | C3:2 C3:2 | G2:2 G2:2 | C3:4'},

{id:'w5e',world:5,title:'Skip to My Lou',sub:'traditional · USA',bpm:112,ts:[4,4],key:'C',
 skills:['readT','readB','hands','rhythm'],tags:['traditional'],
 note:'Bright and bouncy. Keep the tempo absolutely steady — no speeding up in the easy bars.',
 rh:'G4:1 G4 G4 E4 | G4 G4 G4:2 | F4:1 F4 F4 D4 | F4 F4 F4:2 | '+
    'E4:1 E4 E4 C4 | E4 E4 E4:2 | G4:1 F4 E4 D4 | C4:4',
 lh:'C3+G3:2 C3+G3:2 | C3+G3:2 C3+G3:2 | B2+F3:2 B2+F3:2 | B2+F3:2 B2+F3:2 | '+
    'C3+G3:2 C3+G3:2 | C3+G3:2 C3+G3:2 | B2+F3:2 B2+F3:2 | C3+G3:4'},

{id:'w5f',world:5,title:'Long, Long Ago',sub:'Thomas Haynes Bayly, 1833',bpm:80,ts:[4,4],key:'C',
 skills:['readT','readB','hands'],tags:['traditional'],
 note:'A Victorian parlour song. Shape each four-bar phrase like a sentence.',
 rh:'E4:1 E4 F4 G4 | G4:2 E4:2 | E4:1 D4 E4 F4 | E4:2 D4:2 | '+
    'D4:1 D4 E4 D4 | C4:2 C4:2 | E4:1 G4 F4 E4 | D4:2 C4:2',
 lh:'C3:2 C3:2 | C3:2 C3:2 | G2:2 G2:2 | G2:2 G2:2 | '+
    'G2:2 G2:2 | C3:2 C3:2 | C3:2 G2:2 | G2:2 C3:2'},

{id:'w5g',world:5,title:'Auld Lang Syne',sub:'traditional · Scotland',bpm:84,ts:[4,4],key:'C',
 skills:['readT','readB','hands','rhythm'],tags:['traditional'],
 note:'Robert Burns set these words to an old Scots tune in 1788. Note the dotted upbeat.',
 rh:'r:3 C4:1 | F4:1.5 E4:.5 F4:1 A4 | G4:1.5 F4:.5 G4:2 | A4:1.5 G4:.5 A4:1 C5 | '+
    'A4:1.5 F4:.5 F4:1 D4 | C4:1.5 A3:.5 A3:1 F4 | F4:1.5 D4:.5 C4:2 | F4:4',
 lh:'r:4 | F2:2 C3:2 | C3:2 C3:2 | F2:2 F2:2 | '+
    'F2:2 D3:2 | C3:2 C3:2 | F2:2 C3:2 | F2:4'},

{id:'w5h',world:5,title:'Shenandoah',sub:'traditional · American river song',bpm:70,ts:[4,4],key:'C',
 skills:['readT','readB','hands'],tags:['traditional'],
 note:'One of the most beautiful melodies ever written. Play it slowly and let the notes ring.',
 rh:'C4:1 F4 A4:2 | G4:1 F4 A4:2 | C5:2 A4:1 G4 | F4:4 | '+
    'C4:1 F4 A4:2 | C5:1 D5 C5:2 | A4:2 G4:1 F4 | F4:4',
 lh:'F2:4 | F2:4 | C3:4 | F2:4 | F2:4 | F2:4 | C3:4 | F2:4'},

{id:'w5i',world:5,title:'Scarborough Fair',sub:'traditional · England',bpm:92,ts:[3,4],key:'Dm',
 skills:['readT','readB','hands'],tags:['traditional'],
 note:'A modal folk ballad — it sounds old because it uses the Dorian mode, not plain minor.',
 rh:'D4:1 D4 A4 | A4:2 B4:1 | A4:3 | F4:1 G4 A4 | '+
    'G4:2 E4:1 | D4:3 | D4:1 D4 F4 | E4:2 D4:1 | D4:3 | D4:3',
 lh:'D3:3 | D3:3 | D3:3 | F2:3 | C3:3 | D3:3 | D3:3 | A2:3 | D3:3 | D3:3'},

{id:'w5j',world:5,title:'De Colores',sub:'traditional · Latin America',bpm:104,ts:[3,4],key:'C',
 skills:['readT','readB','hands','latin'],tags:['traditional','colombia'],
 note:'Sung everywhere from Colombian schools to farmworker marches. A joyful waltz.',
 rh:'G4:1 C5 C5 | C5:2 B4:1 | A4:1 A4 A4 | A4:2 G4:1 | '+
    'G4:1 A4 B4 | C5:2 G4:1 | F4:1 E4 D4 | C4:3',
 lh:'C3:3 | C3:3 | F2:3 | F2:3 | G2:3 | C3:3 | G2:3 | C3:3'},

{id:'w5k',world:5,title:'Greensleeves',sub:'traditional · England, c. 1580',bpm:100,ts:[6,8],key:'Am',
 skills:['readT','readB','hands','rhythm'],tags:['traditional'],
 note:'Compound time: two big beats per bar, each divided into three. Count "1-2-3 2-2-3".',
 rh:'A3:.5 | C4:1 D4:.5 E4:.75 F4:.25 E4:.5 | D4:1 B3:.5 G3:.75 A3:.25 B3:.5 | '+
    'C4:1 A3:.5 A3:.75 G3:.25 A3:.5 | B3:1 G3:.5 E3:1.5 | '+
    'C4:1 D4:.5 E4:.75 F4:.25 E4:.5 | D4:1 B3:.5 G3:.75 A3:.25 B3:.5 | '+
    'C4:.75 B3:.25 A3:.5 G3:.75 F3:.25 G3:.5 | A3:3',
 lh:'r:.5 | A2+E3:1.5 A2+E3:1.5 | G2+D3:1.5 G2+D3:1.5 | '+
    'A2+E3:1.5 A2+E3:1.5 | E2+B2:1.5 E2+B2:1.5 | '+
    'A2+E3:1.5 A2+E3:1.5 | G2+D3:1.5 G2+D3:1.5 | '+
    'A2+E3:1.5 E2+B2:1.5 | A2+E3:3'},

{id:'w5l',world:5,title:'Harbour Test',sub:'World 5 test',bpm:88,ts:[4,4],key:'C',
 skills:['readT','readB','hands','tempo'],tags:['original'],
 note:'Both hands, both clefs, contrary motion in bar 5. Three stars means your hands are genuinely independent.',
 rh:'C4:1 E4 G4 E4 | F4:2 D4:2 | E4:1 G4 C5 G4 | E4:4 | '+
    'G4:1 F4 E4 D4 | C4:2 E4:2 | D4:1 F4 E4 D4 | C4:4',
 lh:'C3:2 G2:2 | F2:2 G2:2 | C3:2 C3:2 | C3:4 | '+
    'C3:1 D3 E3 F3 | G3:2 G2:2 | G2:2 G2:2 | C3:4'},

/* ===================== WORLD 6 — Eighth-Note Isles =======================
   Eighth notes, subdivision, faster fingers.                              */
{id:'w6a',world:6,title:'Row, Row, Row Your Boat',sub:'traditional · USA, 1852',bpm:88,ts:[6,8],key:'C',
 skills:['readT','readB','rhythm','hands'],tags:['traditional'],
 note:'The classic five-finger version. In 6/8 the eighth notes flow in threes.',
 rh:'C4:1 C4:1 C4:.5 D4:.5 | E4:.5 D4:.5 E4:.5 F4:.5 G4:1 | '+
    'G4:.5 E4 C4 G4 E4 C4 | G4:.5 F4 E4 D4 C4:1',
 lh:'C3:1.5 C3:1.5 | C3:1.5 G2:1.5 | C3:1.5 C3:1.5 | G2:1.5 C3:1.5'},

{id:'w6b',world:6,title:'Yankee Doodle',sub:'traditional · USA',bpm:120,ts:[4,4],key:'C',
 skills:['readT','readB','rhythm'],tags:['traditional'],
 note:'Fast, even eighths. Practise the first two bars alone until they are effortless.',
 rh:'C4:.5 C4 D4 E4 C4 E4 D4 G3 | C4:.5 C4 D4 E4 C4:1 B3 | '+
    'C4:.5 C4 D4 E4 F4 E4 D4 C4 | B3:.5 G3 A3 B3 C4:1 C4 | '+
    'D4:.5 E4 F4 D4 E4:.5 F4 G4:1 | E4:.5 F4 G4 E4 F4:1 E4 | '+
    'D4:.5 C4 B3 A3 G3:1 B3 | C4:.5 D4 E4 F4 E4:1 C4',
 lh:'C3:2 G2:2 | C3:2 G2:2 | C3:2 F2:2 | G2:2 C3:2 | '+
    'G2:2 C3:2 | C3:2 C3:2 | G2:2 G2:2 | C3:2 C3:2'},

{id:'w6c',world:6,title:'Oh! Susanna',sub:'Stephen Foster, 1848',bpm:116,ts:[4,4],key:'C',
 skills:['readT','readB','rhythm','hands'],tags:['traditional'],
 note:'Starts with two pickup eighths. Foster wrote this at 21 and sold it for $100.',
 rh:'r:3 C4:.5 D4 | E4:1 G4 G4:.5 A4 G4:1 | E4:1 C4 D4:.5 E4 D4:1 | '+
    'C4:1 C4 D4:.5 E4 D4:1 | C4:1 C4 E4:.5 D4 C4:1 | '+
    'r:3 C4:.5 D4 | E4:1 G4 G4:.5 A4 G4:1 | E4:1 C4 D4:.5 E4 D4:1 | C4:2 C4:2',
 lh:'r:4 | C3:2 C3:2 | G2:2 G2:2 | C3:2 G2:2 | C3:2 C3:2 | '+
    'r:4 | C3:2 C3:2 | G2:2 G2:2 | C3:2 C3:2'},

{id:'w6d',world:6,title:'Camptown Races',sub:'Stephen Foster, 1850',bpm:126,ts:[4,4],key:'C',
 skills:['readT','readB','rhythm'],tags:['traditional'],
 note:'All those "doo-dah"s are just repeated eighths. Keep them light and even.',
 rh:'G4:.5 G4 E4 G4 A4:1 G4 | E4:.5 E4 D4:1.5 r:1.5 | '+
    'G4:.5 G4 E4 G4 A4:1 G4 | E4:1 D4 C4:2 | '+
    'C4:.5 C4 D4 E4 G4:1 E4 | D4:.5 D4 C4:1.5 r:1.5 | '+
    'C4:.5 C4 D4 E4 G4:1 E4 | D4:1 C4 C4:2',
 lh:'C3:2 C3:2 | G2:2 G2:2 | C3:2 C3:2 | G2:2 C3:2 | '+
    'C3:2 C3:2 | G2:2 G2:2 | C3:2 G2:2 | G2:2 C3:2'},

{id:'w6e',world:6,title:'Turkey in the Straw',sub:'traditional · USA',bpm:132,ts:[4,4],key:'C',
 skills:['readT','readB','rhythm','tempo'],tags:['traditional'],
 note:'A real finger-twister. Start at Turtle. Do not move up until it is clean.',
 rh:'E4:.5 F4 G4:1 G4:.5 F4 E4 D4 | C4:1 C4 D4:.5 E4 F4:1 | '+
    'G4:.5 A4 G4 F4 E4:1 C4 | D4:.5 E4 F4 D4 C4:1 r | '+
    'E4:.5 F4 G4:1 G4:.5 F4 E4 D4 | C4:1 C4 D4:.5 E4 F4:1 | '+
    'G4:.5 A4 G4 F4 E4:.5 D4 C4 D4 | C4:2 C4:2',
 lh:'C3+G3:2 C3+G3:2 | C3+G3:2 C3+G3:2 | C3+G3:2 B2+F3:2 | C3+G3:2 C3+G3:2 | '+
    'C3+G3:2 C3+G3:2 | C3+G3:2 C3+G3:2 | C3+G3:2 B2+F3:2 | C3+G3:4'},

{id:'w6f',world:6,title:'This Old Man',sub:'traditional · England',bpm:120,ts:[4,4],key:'C',
 skills:['readT','readB','rhythm'],tags:['traditional'],
 note:'"Knick-knack paddywhack" is four fast eighths. Say the words while you play.',
 rh:'G4:1 E4 G4:.5 G4 E4:1 | G4:1 E4 G4:2 | A4:1 G4 F4 E4 | D4:2 r:2 | '+
    'C4:.5 D4 E4 F4 G4:1 G4 | E4:.5 F4 G4 E4 C4:1 r | '+
    'C4:.5 D4 E4 F4 G4:1 E4 | D4:1 F4 E4:.5 D4 C4:1',
 lh:'C3:2 C3:2 | C3:2 C3:2 | G2:2 G2:2 | G2:2 r:2 | '+
    'C3:2 C3:2 | G2:2 C3:2 | C3:2 C3:2 | G2:2 C3:2'},

{id:'w6g',world:6,title:'Pop Goes the Weasel',sub:'traditional · England, 1850s',bpm:126,ts:[6,8],key:'C',
 skills:['readT','readB','rhythm'],tags:['traditional'],
 note:'The "pop" is the big accent. Make everyone in the room jump.',
 rh:'C4:.5 | C4:.5 C4 D4 D4 E4 G4 | E4:.5 C4 C4 D4 D4 B3 | '+
    'C4:.5 C4 D4 D4 E4 G4 | E4:1 C4:.5 r:1.5 | '+
    'C4:.5 C4 D4 D4 E4 G4 | E4:.5 C4 C4 D4 D4 B3 | '+
    'C4:.5 E4 G4 E4 C4 D4 | C4:1 r:.5 C4:1.5',
 lh:'r:.5 | C3:1.5 C3:1.5 | G2:1.5 G2:1.5 | C3:1.5 C3:1.5 | G2:1.5 C3:1.5 | '+
    'C3:1.5 C3:1.5 | G2:1.5 G2:1.5 | C3:1.5 G2:1.5 | C3:3'},

{id:'w6h',world:6,title:'La Cucaracha',sub:'traditional · Mexico',bpm:132,ts:[4,4],key:'C',
 skills:['readT','readB','rhythm','latin'],tags:['traditional'],
 note:'Your first Latin rhythm. Three repeated eighths then a leap — light, dancing, never heavy.',
 rh:'C4:.5 C4 C4 F4 A4:1 r | C4:.5 C4 C4 F4 A4:1 r | '+
    'C4:.5 C4 C4 F4 A4:1 F4 | E4:.5 D4 C4:1.5 r:1.5 | '+
    'F4:.5 F4 E4 E4 D4 D4 C4:1 | F4:.5 F4 E4 E4 D4 D4 C4:1 | '+
    'C4:.5 D4 E4 F4 G4:1 E4 | F4:1 E4 F4:2',
 lh:'F2+C3:2 F2+C3:2 | F2+C3:2 F2+C3:2 | F2+C3:2 F2+C3:2 | C3+G3:2 C3+G3:2 | '+
    'C3+G3:2 C3+G3:2 | C3+G3:2 C3+G3:2 | F2+C3:2 C3+G3:2 | C3+G3:2 F2+C3:2'},

{id:'w6i',world:6,title:'Bella Ciao',sub:'traditional · Italy',bpm:112,ts:[4,4],key:'Am',
 skills:['readT','readB','rhythm'],tags:['traditional'],
 note:'A partisan song built on a folk tune. Minor key, driving eighths.',
 rh:'r:2.5 A3:.5 A3 A3 | A3:1 B3 C4:1.5 r:.5 | r:2 A3:.5 A3 A3 A3 | '+
    'A3:1 B3 C4:1.5 r:.5 | A3:1 C4 E4:.5 E4 E4:1 | '+
    'E4:.5 F4 E4:1 C4:.5 A3 C4:1 | B3:1 A3 A3:.5 B3 C4:1 | A3:2 r:2',
 lh:'A2:4 | A2:2 E3:2 | A2:4 | A2:2 E3:2 | A2:2 A2:2 | '+
    'D3:2 E3:2 | E3:2 A2:2 | A2:4'},

{id:'w6j',world:6,title:'Tarantella Napoletana',sub:'traditional · Naples',bpm:138,ts:[6,8],key:'Am',
 skills:['readT','readB','rhythm','tempo'],tags:['traditional'],
 note:'Named after the tarantula — supposedly you danced it to shake off the venom. Fast and relentless.',
 rh:'A3:.5 B3 C4 D4 E4 F4 | E4:1 A3:.5 A3:1 r:.5 | '+
    'A3:.5 B3 C4 D4 E4 F4 | E4:1 A3:.5 A3:1 r:.5 | '+
    'C4:.5 D4 E4 F4 G4 A4 | G4:1 C4:.5 C4:1 r:.5 | '+
    'B3:.5 C4 D4 E4 F4 G4 | A3:1.5 A3:1.5',
 lh:'A2+E3:1.5 A2+E3:1.5 | A2+E3:1.5 A2+E3:1.5 | '+
    'A2+E3:1.5 A2+E3:1.5 | A2+E3:1.5 A2+E3:1.5 | '+
    'C3+G3:1.5 C3+G3:1.5 | C3+G3:1.5 C3+G3:1.5 | '+
    'E2+B2:1.5 E2+B2:1.5 | A2+E3:3'},

{id:'w6k',world:6,title:'Cielito Lindo',sub:'Quirino Mendoza y Cortés, 1882',bpm:108,ts:[3,4],key:'C',
 skills:['readT','readB','rhythm','latin'],tags:['traditional'],
 note:'"Ay, ay, ay, ay — canta y no llores." A waltz that every Latin American knows by heart.',
 rh:'r:2 G4:.5 A4 | B4:1 C5 B4 | A4:2 G4:1 | G4:1 A4 B4 | C5:3 | '+
    'r:2 C5:.5 C5 | B4:1 A4 G4 | G4:2 F4:1 | E4:1 D4 E4 | C4:3 | '+
    'r:2 E4:.5 E4 | G4:1 G4 G4 | A4:2 G4:1 | F4:1 E4 D4 | C4:3',
 lh:'r:3 | C3:3 | C3:3 | G2:3 | C3:3 | r:3 | G2:3 | G2:3 | G2:3 | C3:3 | '+
    'r:3 | C3:3 | F2:3 | G2:3 | C3:3'},

{id:'w6l',world:6,title:'Isles Test',sub:'World 6 test',bpm:116,ts:[4,4],key:'C',
 skills:['readT','readB','rhythm','tempo','hands'],tags:['original'],
 note:'Continuous eighths in the right hand against quarters in the left. This is where real coordination starts.',
 rh:'C4:.5 D4 E4 F4 G4 F4 E4 D4 | C4 E4 G4 E4 C4:1 r | '+
    'E4:.5 F4 G4 A4 G4 F4 E4 D4 | C4:.5 E4 D4 F4 E4:1 C4 | '+
    'G4:.5 F4 E4 D4 C4 D4 E4 F4 | G4:.5 A4 G4 F4 E4:1 G4 | '+
    'C4:.5 E4 G4 E4 D4 F4 E4 D4 | C4:2 C4:2',
 lh:'C3:1 E3 G3 E3 | C3 E3 G3:2 | C3:1 F3 E3 D3 | C3:2 C3:2 | '+
    'G2:1 B2 D3 B2 | C3:1 E3 G3:2 | C3:1 G3 E3 G3 | C3:4'},

/* ===================== WORLD 7 — Sharps & Flats Summit ===================
   Black keys, accidentals, chromatic movement, the blues.                 */
{id:'w7a',world:7,title:'Chopsticks',sub:'Euphemia Allen, 1877',bpm:120,ts:[3,4],key:'C',
 skills:['readT','readB','keys','tempo'],tags:['traditional'],
 note:'Written by a 16-year-old girl and originally meant to be played with the sides of the hands.',
 rh:'F4:.5 G4 F4 G4 F4 G4 | F4:.5 G4 F4 G4 F4 G4 | '+
    'E4:.5 G4 E4 G4 E4 G4 | D4:.5 B4 D4 B4 D4 B4 | '+
    'C4:.5 C5 C4 C5 C4 C5 | E4:.5 G4 E4 G4 E4 G4 | '+
    'D4:.5 B4 D4 B4 D4 B4 | C4:1.5 C5:1.5',
 lh:'B3:.5 A3 B3 A3 B3 A3 | B3:.5 A3 B3 A3 B3 A3 | '+
    'G3:.5 C4 G3 C4 G3 C4 | F3:.5 D4 F3 D4 F3 D4 | '+
    'E3:.5 E4 E3 E4 E3 E4 | G3:.5 C4 G3 C4 G3 C4 | '+
    'F3:.5 D4 F3 D4 F3 D4 | E3:1.5 E4:1.5'},

{id:'w7b',world:7,title:'Habanera',sub:'Bizet · Carmen, 1875',bpm:96,ts:[4,4],key:'Dm',
 skills:['readT','readB','keys','rhythm','latin'],tags:['traditional','classical'],
 note:'A descending chromatic line — every semitone in order. The habanera bass came to Spain from Cuba.',
 rh:'D5:1 D5:.5 C#5 C5:1 B4:.5 Bb4 | A4:1 Bb4:.5 A4 G#4:1 A4:.5 Bb4 | '+
    'A4:1 Bb4:.5 A4 G#4:1 A4:.5 Bb4 | A4:2 r:2 | '+
    'D5:1 D5:.5 C#5 C5:1 B4:.5 Bb4 | A4:1 Bb4:.5 A4 G#4:1 A4:.5 Bb4 | '+
    'A4:1 F4:.5 E4 D4:1 E4:.5 F4 | D4:2 r:2',
 lh:'D3:1.5 A3:.5 D3:1 A3:1 | D3:1.5 A3:.5 D3:1 A3:1 | '+
    'D3:1.5 A3:.5 D3:1 A3:1 | D3:1.5 A3:.5 D3:2 | '+
    'D3:1.5 A3:.5 D3:1 A3:1 | D3:1.5 A3:.5 D3:1 A3:1 | '+
    'D3:1.5 A3:.5 D3:1 A3:1 | D3:2 D3:2'},

{id:'w7c',world:7,title:'Für Elise — Opening',sub:'Beethoven, 1810',bpm:80,ts:[6,8],key:'Am',
 skills:['readT','readB','keys'],tags:['traditional','classical'],
 note:'The most recognised eight bars in piano music. The G♯ is what makes it sound like Beethoven.',
 rh:'E5:.5 D#5 | E5:.5 D#5 E5 B4 D5 C5 | A4:1 r:.5 C4 E4 A4 | '+
    'B4:1 r:.5 E4 G#4 B4 | C5:1 r:.5 E4 E5 D#5 | '+
    'E5:.5 D#5 E5 B4 D5 C5 | A4:1 r:.5 C4 E4 A4 | '+
    'B4:1 r:.5 E4 C5 B4 | A4:3',
 lh:'r:1 | r:3 | A2:.5 E3 A3 r:1.5 | E2:.5 E3 G#3 r:1.5 | '+
    'A2:.5 E3 A3 r:1.5 | r:3 | A2:.5 E3 A3 r:1.5 | '+
    'E2:.5 E3 G#3 r:1.5 | A2:3'},

{id:'w7d',world:7,title:'Chromatic Cat',sub:'every key in order',bpm:96,ts:[4,4],key:'C',
 skills:['readT','keys','tempo'],tags:['original'],
 note:'The chromatic scale: fingers 1-3 for white keys, 2 for the blacks, all the way up.',
 rh:'C4:.5 C#4 D4 D#4 E4 F4 F#4 G4 | G#4 A4 A#4 B4 C5:1 r | '+
    'C5:.5 B4 A#4 A4 G#4 G4 F#4 F4 | E4 D#4 D4 C#4 C4:1 r | '+
    'C4:.5 C#4 D4 D#4 E4 F4 F#4 G4 | A4:1 F#4 D4:.5 D#4 E4 F4 | '+
    'F#4 G4 G#4 A4 A#4 B4 C5:1 | C4:4'},

{id:'w7e',world:7,title:'Blues in C',sub:'the blues scale',bpm:88,ts:[4,4],key:'C',
 skills:['readT','readB','keys','rhythm'],tags:['original'],
 note:'C Eb F Gb G Bb — the blue notes. Play it lazily, slightly behind the beat.',
 rh:'C4:1 Eb4:.5 F4 Gb4:1 G4 | Bb4:.5 G4 F4 Eb4 C4:2 | '+
    'C4:1 Eb4:.5 F4 Gb4:1 G4 | Bb4:2 r:2 | '+
    'F4:1 Ab4:.5 Bb4 B4:1 C5 | Bb4:.5 G4 F4 Eb4 C4:2 | '+
    'G4:1 Bb4:.5 C5 Bb4:1 G4 | C4:2 Eb4:.5 C4 C4:1',
 lh:'C3:1 C3 C3 C3 | C3 C3 C3 C3 | C3 C3 C3 C3 | C3 C3 C3 C3 | '+
    'F2 F2 F2 F2 | F2 F2 F2 F2 | G2 G2 G2 G2 | C3:2 C3:2'},

{id:'w7f',world:7,title:'Boogie-Woogie Bass',sub:'left-hand engine',bpm:104,ts:[4,4],key:'C',
 skills:['readB','keys','rhythm','hands'],tags:['original'],
 note:'The left hand is a machine here. Get it automatic, then add the right hand.',
 rh:'r:4 | r:4 | C5:.5 Bb4 G4 E4 G4:1 r | C5:.5 Bb4 G4 E4 C4:1 r | '+
    'F5:.5 Eb5 C5 A4 C5:1 r | C5:.5 Bb4 G4 E4 C4:1 r | '+
    'G4:.5 Bb4 C5 Bb4 G4:1 E4 | C4:2 r:2',
 lh:'C3:.5 E3 G3 A3 Bb3 A3 G3 E3 | C3:.5 E3 G3 A3 Bb3 A3 G3 E3 | '+
    'C3:.5 E3 G3 A3 Bb3 A3 G3 E3 | C3:.5 E3 G3 A3 Bb3 A3 G3 E3 | '+
    'F3:.5 A3 C4 D4 Eb4 D4 C4 A3 | C3:.5 E3 G3 A3 Bb3 A3 G3 E3 | '+
    'G3:.5 B3 D4 E4 F4 E4 D4 B3 | C3:.5 E3 G3 E3 C3:2'},

{id:'w7g',world:7,title:'St. Louis Blues',sub:'W. C. Handy, 1914',bpm:92,ts:[4,4],key:'C',
 skills:['readT','readB','keys','rhythm'],tags:['traditional'],
 note:'The song that made the blues famous. Handy called himself "the father of the blues" — fairly.',
 rh:'r:1 G4:.5 Ab4 G4:1 E4:.5 C4 | C4:1 E4 G4:2 | '+
    'r:1 G4:.5 Ab4 G4:1 E4:.5 C4 | C4:1 E4 D4:2 | '+
    'r:1 C5:.5 Bb4 G4:1 E4:.5 C4 | C4:1 Eb4 E4:2 | '+
    'G4:1 E4:.5 C4 C4:1 D4 | C4:2 r:2',
 lh:'C3+G3:2 C3+G3:2 | C3+G3:2 C3+G3:2 | F2+C3:2 F2+C3:2 | C3+G3:2 C3+G3:2 | '+
    'F2+C3:2 F2+C3:2 | C3+G3:2 C3+G3:2 | G2+D3:2 G2+D3:2 | C3+G3:4'},

{id:'w7h',world:7,title:'Song of the Volga Boatmen',sub:'traditional · Russia',bpm:66,ts:[4,4],key:'Am',
 skills:['readT','readB','keys'],tags:['traditional'],
 note:'Heavy, dragging, exhausted — that is the point. Play it as if you were hauling a barge.',
 rh:'A4:2 A4:1 A4 | A4:1.5 B4:.5 C5:1 A4 | A4:1 G#4 A4:2 | E4:4 | '+
    'A4:2 A4:1 A4 | A4:1.5 B4:.5 C5:1 A4 | A4:1 G#4 A4:1 E4 | A4:4',
 lh:'A2+E3:4 | A2+E3:4 | E2+B2:4 | A2+E3:4 | '+
    'A2+E3:4 | A2+E3:4 | E2+B2:4 | A2+E3:4'},

{id:'w7i',world:7,title:'Hava Nagila',sub:'traditional · Hebrew folk melody',bpm:100,ts:[4,4],key:'Dm',
 skills:['readT','readB','keys','rhythm','tempo'],tags:['traditional'],
 note:'Starts slow and gets faster and faster. Play it three times, quicker each round.',
 rh:'D4:.5 E4 F4:1 F4:.5 F4 E4:1 | E4:.5 F4 G4:1 F4:.5 E4 D4:1 | '+
    'D4:.5 E4 F4:1 F4:.5 F4 E4:1 | E4:.5 F4 G4:1 F4:.5 E4 D4:1 | '+
    'D4:.5 E4 F4:1 A4:.5 A4 G4:1 | Bb4:.5 A4 G4:1 A4:.5 G4 F4:1 | '+
    'F4:.5 G4 A4:1 D5:.5 C#5 D5:1 | D4:2 r:2',
 lh:'D3+A3:2 D3+A3:2 | A2+E3:2 A2+E3:2 | D3+A3:2 D3+A3:2 | A2+E3:2 D3+A3:2 | '+
    'D3+A3:2 D3+A3:2 | Bb2+F3:2 A2+E3:2 | D3+A3:2 A2+E3:2 | D3+A3:4'},

{id:'w7j',world:7,title:'Danny Boy',sub:'Londonderry Air · traditional Ireland',bpm:72,ts:[4,4],key:'C',
 skills:['readT','readB','keys','hands'],tags:['traditional'],
 note:'One long, soaring line. Aim for the high note in bar 6 and shape everything towards it.',
 rh:'r:3 C4:.5 D4 | E4:1.5 F4:.5 G4:2 | A4:1.5 G4:.5 E4:1 C4 | '+
    'D4:2 E4:1.5 D4:.5 | C4:2 r:1 C4:.5 D4 | '+
    'E4:1.5 F4:.5 G4:2 | A4:1.5 C5:.5 B4:1 A4 | G4:4 | C5:2 B4:1 A4 | G4:2 E4:2 | C4:4',
 lh:'r:4 | C3:2 C3:2 | F2:2 C3:2 | G2:2 G2:2 | C3:4 | '+
    'C3:2 C3:2 | F2:2 F2:2 | C3:4 | E3:2 F3:2 | C3:2 G2:2 | C3:4'},

{id:'w7k',world:7,title:'The Entertainer — Intro',sub:'Scott Joplin, 1902',bpm:88,ts:[4,4],key:'C',
 skills:['readT','readB','keys','rhythm','tempo'],tags:['traditional','classical'],
 note:'Ragtime: the right hand deliberately lands between the left hand’s beats. Turtle speed first, always.',
 rh:'D5:.5 E5 C5 | E5:1 C5 E5:2 | C5:.5 D5 E5 C5 D5 E5 C5 D5 | '+
    'E5:.5 C5 D5 E5 C5:1 r:.5 G4:.5 | A4 G4 A4 C5 D5:1 r:.5 A4:.5 | '+
    'B4 A4 B4 D5 C5:1 r:.5 C5:.5 | D5 E5 C5 D5 E5:1 C5:1',
 lh:'r:1.5 | C3+E3+G3:2 r:2 | C3:1 C3+E3+G3 G2:1 C3+E3+G3 | '+
    'C3:1 C3+E3+G3 G2:1 C3+E3+G3:.5 r:.5 | '+
    'C3:1 C3+E3+G3 G2:1 C3+E3+G3:.5 r:.5 | '+
    'C3:1 C3+E3+G3 G2:1 C3+E3+G3:.5 r:.5 | C3:1 C3+E3+G3 C3:2'},

{id:'w7l',world:7,title:'Summit Test',sub:'World 7 test',bpm:96,ts:[4,4],key:'C',
 skills:['readT','readB','keys','rhythm','tempo'],tags:['original'],
 note:'Sharps, flats, naturals and a chromatic run. If the black keys feel normal now, you have crossed the summit.',
 rh:'C4:.5 D4 Eb4 E4 F4 F#4 G4 Ab4 | A4:1 Bb4 B4:.5 A4 G4 F#4 | '+
    'F4:1 Eb4 D4:.5 Db4 C4:1 | E4:.5 F#4 G#4 A#4 C5:1 A4 | '+
    'Bb4:.5 Ab4 G4 Gb4 F4:1 E4 | Eb4:.5 D4 Db4 C4 E4:1 G4 | '+
    'C5:.5 B4 Bb4 A4 Ab4 G4 Gb4 F4 | E4:1 Eb4 C4:2',
 lh:'C3:2 C3:2 | F2:2 G2:2 | C3:2 C3:2 | E3:2 A2:2 | '+
    'Bb2:2 F2:2 | C3:2 G2:2 | C3:2 F2:2 | C3:4'},

/* ===================== WORLD 8 — Key Signature Kingdom ===================
   G, F and D major; scales, thumb-under, transposing.                     */
{id:'w8a',world:8,title:'Silent Night',sub:'Franz Gruber, 1818',bpm:80,ts:[3,4],key:'F',
 skills:['readT','readB','keys','hands'],tags:['traditional'],
 note:'Key of F: one flat, B♭. Written for guitar because the church organ had broken.',
 rh:'C4:1.5 D4:.5 C4:1 | A3:3 | C4:1.5 D4:.5 C4:1 | A3:3 | '+
    'G4:2 G4:1 | E4:3 | F4:2 F4:1 | C4:3 | '+
    'D4:2 D4:1 | F4:1.5 E4:.5 D4:1 | C4:1.5 D4:.5 C4:1 | A3:3 | '+
    'D4:2 D4:1 | F4:1.5 E4:.5 D4:1 | C4:1.5 D4:.5 C4:1 | A3:3 | '+
    'G4:2 G4:1 | Bb4:1.5 G4:.5 E4:1 | F4:3 | F4:2 C4:1 | A3:1.5 F3:.5 F3:1 | F3:3',
 lh:'F2+C3:3 | F2+C3:3 | F2+C3:3 | F2+C3:3 | C3+G3:3 | C3+G3:3 | F2+C3:3 | F2+C3:3 | '+
    'Bb2+F3:3 | Bb2+F3:3 | F2+C3:3 | F2+C3:3 | Bb2+F3:3 | Bb2+F3:3 | F2+C3:3 | F2+C3:3 | '+
    'C3+G3:3 | C3+G3:3 | F2+C3:3 | Bb2+F3:3 | F2+C3:3 | F2+C3:3'},

{id:'w8b',world:8,title:'O Come, All Ye Faithful',sub:'John F. Wade, c. 1751',bpm:88,ts:[4,4],key:'G',
 skills:['readT','readB','keys','hands'],tags:['traditional'],
 note:'Key of G: one sharp, F♯. Every F you meet is played on the black key above it.',
 rh:'G4:2 D4:2 | G4:2 A4:2 | D4:1.5 C5:.5 B4:1 A4 | B4:2 C5:2 | '+
    'B4:1 A4 G4:2 | G4:1 F#4 E4 F#4 | G4:1 A4 B4:.5 A4 G4:1 | F#4:2 E4:2 | '+
    'D4:2 D4:2 | B4:1.5 A4:.5 G4:2 | D5:2 C5:2 | B4:1 A4 G4:2',
 lh:'G2+D3:4 | G2+D3:4 | D3+A3:4 | G2+D3:4 | '+
    'D3+A3:4 | C3+G3:4 | G2+D3:2 D3+A3:2 | D3+A3:2 A2+E3:2 | '+
    'D3+A3:4 | G2+D3:4 | G2+D3:2 C3+G3:2 | D3+A3:2 G2+D3:2'},

{id:'w8c',world:8,title:'Simple Gifts',sub:'Joseph Brackett, 1848',bpm:104,ts:[4,4],key:'F',
 skills:['readT','readB','keys','rhythm','hands'],tags:['traditional'],
 note:'A Shaker dancing song. Light on your fingers, as if the piano barely needs pressing.',
 rh:'F4:1 F4 G4 A4 | A4:1.5 G4:.5 F4:1 A4 | C5:1 C5 D5:.5 C5 Bb4:1 | A4:2 F4:2 | '+
    'F4:1 F4 G4 A4 | A4:1.5 G4:.5 F4:1 A4 | C5:1 C5 D5:.5 C5 Bb4:1 | A4:2 A4:2 | '+
    'C5:1 Bb4 A4 G4 | F4:2 F4:1 A4 | C5:1 Bb4 A4 G4 | F4:2 F4:2',
 lh:'F2+C3:4 | F2+C3:4 | Bb2+F3:2 C3+G3:2 | F2+C3:4 | '+
    'F2+C3:4 | F2+C3:4 | Bb2+F3:2 C3+G3:2 | F2+C3:4 | '+
    'F2+C3:2 C3+G3:2 | F2+C3:4 | Bb2+F3:2 C3+G3:2 | F2+C3:4'},

{id:'w8d',world:8,title:'Morning Has Broken',sub:'Bunessan · traditional Scottish Gaelic',bpm:96,ts:[3,4],key:'G',
 skills:['readT','readB','keys','hands'],tags:['traditional'],
 note:'An old Hebridean melody. Three beats a bar, and it should feel like it is walking uphill gently.',
 rh:'D4:1 G4 A4 | B4:2 A4:1 | G4:1 B4 D5 | B4:3 | '+
    'A4:1 G4 E4 | D4:3 | E4:1 G4 A4 | G4:3 | '+
    'D4:1 G4 A4 | B4:2 A4:1 | G4:1 B4 D5 | B4:3 | '+
    'A4:1 D5 B4 | A4:2 G4:1 | G4:3 | G4:3',
 lh:'G2+D3:3 | G2+D3:3 | G2+D3:3 | G2+D3:3 | '+
    'D3+A3:3 | D3+A3:3 | C3+G3:3 | G2+D3:3 | '+
    'G2+D3:3 | G2+D3:3 | G2+D3:3 | G2+D3:3 | '+
    'D3+A3:3 | D3+A3:3 | G2+D3:3 | G2+D3:3'},

{id:'w8e',world:8,title:'Loch Lomond',sub:'traditional · Scotland',bpm:92,ts:[4,4],key:'G',
 skills:['readT','readB','keys','hands'],tags:['traditional'],
 note:'"By yon bonnie banks…" A pentatonic Scots melody — it avoids the 4th and 7th of the scale.',
 rh:'r:3 D4:1 | G4:1.5 A4:.5 B4:1 G4 | B4:1 A4 G4:1 E4 | D4:2 r:1 D4:1 | '+
    'G4:1.5 A4:.5 B4:1 D5 | B4:1 A4 G4:2 | '+
    'D5:1.5 B4:.5 D5:1 B4 | A4:1 G4 E4:2 | D4:1.5 E4:.5 G4:1 A4 | G4:4',
 lh:'r:4 | G2+D3:4 | G2+D3:2 C3+G3:2 | D3+A3:4 | '+
    'G2+D3:4 | G2+D3:2 D3+A3:2 | G2+D3:4 | C3+G3:2 D3+A3:2 | G2+D3:4 | G2+D3:4'},

{id:'w8f',world:8,title:'Sakura, Sakura',sub:'traditional · Japan, Edo period',bpm:76,ts:[4,4],key:'Am',
 skills:['readT','readB','keys','ear'],tags:['traditional'],
 note:'Built on the Japanese "in" scale — A B C E F. It sounds nothing like a European scale.',
 rh:'A4:2 A4:2 | B4:4 | A4:2 A4:2 | B4:4 | '+
    'A4:2 B4:2 | C5:1.5 B4:.5 A4:2 | B4:1 A4 F4:2 | E4:4 | '+
    'F4:2 E4:2 | C4:1.5 E4:.5 F4:2 | E4:2 C4:2 | B3:4 | '+
    'A4:2 B4:2 | C5:1.5 B4:.5 A4:2 | B4:1 A4 F4:2 | E4:4',
 lh:'A2+E3:4 | A2+E3:4 | A2+E3:4 | A2+E3:4 | '+
    'A2+E3:4 | A2+E3:4 | F2+C3:4 | E2+B2:4 | '+
    'F2+C3:4 | A2+E3:4 | A2+E3:4 | E2+B2:4 | '+
    'A2+E3:4 | A2+E3:4 | F2+C3:4 | A2+E3:4'},

{id:'w8g',world:8,title:'Alouette',sub:'traditional · French Canada',bpm:120,ts:[4,4],key:'G',
 skills:['readT','readB','keys','rhythm'],tags:['traditional'],
 note:'A call-and-response counting song. Bright, quick, and slightly ridiculous.',
 rh:'G4:1 G4 A4 B4 | G4:2 B4:1 A4 | G4:1 G4 A4 B4 | G4:2 r:2 | '+
    'D5:1 D5 C5:2 | B4:1 B4 A4:2 | D5:1 D5 C5:2 | B4:1 B4 A4:2 | '+
    'G4:1 G4 A4 B4 | G4:2 B4:1 A4 | G4:1 B4 A4 G4 | G4:4',
 lh:'G2+D3:2 G2+D3:2 | G2+D3:2 D3+A3:2 | G2+D3:2 G2+D3:2 | G2+D3:4 | '+
    'G2+D3:2 C3+G3:2 | D3+A3:2 D3+A3:2 | G2+D3:2 C3+G3:2 | D3+A3:2 D3+A3:2 | '+
    'G2+D3:2 G2+D3:2 | G2+D3:2 D3+A3:2 | G2+D3:2 D3+A3:2 | G2+D3:4'},

{id:'w8h',world:8,title:'Sur le Pont d’Avignon',sub:'traditional · France, 15th century',bpm:116,ts:[4,4],key:'G',
 skills:['readT','readB','keys','rhythm'],tags:['traditional'],
 note:'Six hundred years old and still a children’s dance. Crisp and even.',
 rh:'D4:1 G4 G4 G4 | A4 B4 A4 G4 | B4 A4 A4:2 | D4:1 G4 G4:2 | '+
    'D4:1 G4 G4 G4 | A4 B4 A4 G4 | B4 A4 G4 F#4 | G4:4',
 lh:'G2+D3:4 | D3+A3:4 | D3+A3:4 | G2+D3:4 | '+
    'G2+D3:4 | D3+A3:4 | G2+D3:2 D3+A3:2 | G2+D3:4'},

{id:'w8i',world:8,title:'El Cóndor Pasa',sub:'Daniel Alomía Robles, 1913',bpm:84,ts:[3,4],key:'Am',
 skills:['readT','readB','keys','latin','hands'],tags:['traditional'],
 note:'Peruvian, from a zarzuela of 1913 — built on the same Andean pentatonic scale that Colombian highland music uses.',
 rh:'A4:2 A4:1 | C5:2 C5:1 | E5:2 E5:1 | A5:3 | '+
    'G5:2 E5:1 | E5:2 C5:1 | C5:2 A4:1 | A4:3 | '+
    'A4:1 C5 E5 | A5:2 G5:1 | E5:2 C5:1 | A4:3 | '+
    'C5:1 B4 A4 | G4:2 E4:1 | A4:3 | A4:3',
 lh:'A2+E3:3 | A2+E3:3 | C3+G3:3 | C3+G3:3 | '+
    'C3+G3:3 | A2+E3:3 | E2+B2:3 | A2+E3:3 | '+
    'A2+E3:3 | C3+G3:3 | A2+E3:3 | A2+E3:3 | '+
    'E2+B2:3 | E2+B2:3 | A2+E3:3 | A2+E3:3'},

{id:'w8j',world:8,title:'Las Mañanitas',sub:'traditional · Mexico',bpm:100,ts:[3,4],key:'G',
 skills:['readT','readB','keys','rhythm','latin'],tags:['traditional'],
 note:'The birthday serenade of the Spanish-speaking world, sung at dawn outside the window.',
 rh:'r:2 D4:1 | G4:1.5 A4:.5 B4:1 | D5:2 B4:1 | A4:1.5 B4:.5 A4:1 | G4:3 | '+
    'r:2 D4:1 | G4:1.5 A4:.5 B4:1 | D5:2 D5:1 | E5:1.5 D5:.5 C5:1 | B4:3 | '+
    'r:2 B4:1 | C5:1.5 B4:.5 A4:1 | B4:2 G4:1 | A4:1.5 G4:.5 F#4:1 | G4:3',
 lh:'r:3 | G2+D3:3 | G2+D3:3 | D3+A3:3 | G2+D3:3 | '+
    'r:3 | G2+D3:3 | G2+D3:3 | D3+A3:3 | G2+D3:3 | '+
    'r:3 | C3+G3:3 | D3+A3:3 | D3+A3:3 | G2+D3:3'},

{id:'w8k',world:8,title:'Three Scales, Three Keys',sub:'G, F and D major',bpm:88,ts:[4,4],key:'G',
 skills:['readT','readB','keys','tempo'],tags:['original'],
 note:'The thumb tucks under after the third finger going up, and the third finger crosses over coming down.',
 rh:'G4:.5 A4 B4 C5 D5 E5 F#5 G5 | G5 F#5 E5 D5 C5 B4 A4 G4 | '+
    'F4:.5 G4 A4 Bb4 C5 D5 E5 F5 | F5 E5 D5 C5 Bb4 A4 G4 F4 | '+
    'D4:.5 E4 F#4 G4 A4 B4 C#5 D5 | D5 C#5 B4 A4 G4 F#4 E4 D4 | '+
    'G4:1 B4 D5 G5 | G4:4',
 lh:'G2:1 D3 G2 D3 | G2 D3 G2:2 | F2:1 C3 F2 C3 | F2 C3 F2:2 | '+
    'D2:1 A2 D2 A2 | D2 A2 D2:2 | G2:1 D3 G2 D3 | G2:4'},

{id:'w8l',world:8,title:'Kingdom Test',sub:'World 8 test · D major',bpm:100,ts:[4,4],key:'D',
 skills:['readT','readB','keys','hands','tempo'],tags:['original'],
 note:'Two sharps: F♯ and C♯. Check the key signature before you play a single note — that is the whole lesson.',
 rh:'D4:1 F#4 A4 F#4 | D5:2 A4:2 | B4:1 C#5 D5 A4 | F#4:2 D4:2 | '+
    'A4:1 B4 C#5 D5 | E5:2 C#5:2 | D5:1 A4 F#4 E4 | D4:4',
 lh:'D3:2 A2:2 | D3:2 D3:2 | G2:2 A2:2 | D3:2 D3:2 | '+
    'D3:2 G2:2 | A2:2 A2:2 | D3:2 A2:2 | D3:4'},

/* ===================== WORLD 9 — Chord Canyon =============================
   Triads, inversions, I–IV–V, Alberti bass, blues, lead-sheet playing.     */
{id:'w9a',world:9,title:'Triad Ladder',sub:'the seven triads of C major',bpm:80,ts:[4,4],key:'C',
 skills:['chords','readT','readB'],tags:['original'],
 note:'Every triad in C major, up and back. Notice which ones sound bright (major) and which sound sad (minor).',
 rh:'C4+E4+G4:2 D4+F4+A4:2 | E4+G4+B4:2 F4+A4+C5:2 | '+
    'G4+B4+D5:2 A4+C5+E5:2 | B4+D5+F5:2 C5+E5+G5:2 | '+
    'C5+E5+G5:2 B4+D5+F5:2 | A4+C5+E5:2 G4+B4+D5:2 | '+
    'F4+A4+C5:2 E4+G4+B4:2 | D4+F4+A4:2 C4+E4+G4:2',
 lh:'C3:2 D3:2 | E3:2 F3:2 | G3:2 A3:2 | B3:2 C4:2 | '+
    'C4:2 B3:2 | A3:2 G3:2 | F3:2 E3:2 | D3:2 C3:2'},

{id:'w9b',world:9,title:'I–IV–V–I',sub:'the three chords that built pop music',bpm:88,ts:[4,4],key:'C',
 skills:['chords','readB','hands'],tags:['original'],
 note:'C, F and G. With these three chords and a capo you could accompany half the songs ever written.',
 rh:'C4+E4+G4:4 | F4+A4+C5:4 | G4+B4+D5:4 | C4+E4+G4:4 | '+
    'C4+E4+G4:2 F4+A4+C5:2 | G4+B4+D5:2 C4+E4+G4:2 | '+
    'F4+A4+C5:2 G4+B4+D5:2 | C4+E4+G4:4',
 lh:'C3:1 G3 E3 G3 | F2:1 C3 A2 C3 | G2:1 D3 B2 D3 | C3:1 G3 E3 G3 | '+
    'C3:1 G3 F2 C3 | G2:1 D3 C3 G3 | F2:1 C3 G2 D3 | C3:1 G3 E3 C3'},

{id:'w9c',world:9,title:'Inversion Etude',sub:'the same chord, three ways',bpm:76,ts:[4,4],key:'C',
 skills:['chords','readT','tempo'],tags:['original'],
 note:'Root position, first inversion, second inversion. Your hand barely moves — that is the whole point.',
 rh:'C4+E4+G4:2 E4+G4+C5:2 | G4+C5+E5:2 C5+E5+G5:2 | '+
    'F4+A4+C5:2 A4+C5+F5:2 | C5+F5+A5:2 F4+A4+C5:2 | '+
    'G4+B4+D5:2 B4+D5+G5:2 | D5+G5+B5:2 G4+B4+D5:2 | '+
    'C4+E4+G4:2 E4+G4+C5:2 | C4+E4+G4:4',
 lh:'C3:4 | C3:4 | F2:4 | F2:4 | G2:4 | G2:4 | C3:2 C3:2 | C3:4'},

{id:'w9d',world:9,title:'Alberti Bass Etude',sub:'the Classical left hand',bpm:96,ts:[4,4],key:'C',
 skills:['chords','readB','hands','tempo'],tags:['original'],
 note:'Low–high–middle–high, over and over. Mozart used this in almost every sonata he wrote.',
 rh:'E4:1 G4 C5:2 | D5:1 B4 C5:2 | A4:1 C5 F5:2 | E5:1 D5 C5:2 | '+
    'G4:1 C5 E5 G5 | F5:1 E5 D5:2 | E5:1 D5 C5 B4 | C5:4',
 lh:'C3:.5 G3 E3 G3 C3 G3 E3 G3 | G2:.5 D3 B2 D3 G2 D3 B2 D3 | '+
    'F2:.5 C3 A2 C3 F2 C3 A2 C3 | C3:.5 G3 E3 G3 C3 G3 E3 G3 | '+
    'C3:.5 G3 E3 G3 C3 G3 E3 G3 | F2:.5 C3 A2 C3 G2 D3 B2 D3 | '+
    'C3:.5 G3 E3 G3 G2 D3 B2 D3 | C3:.5 G3 E3 G3 C3:2'},

{id:'w9e',world:9,title:'Prelude in C',sub:'J. S. Bach · Well-Tempered Clavier, 1722',bpm:72,ts:[4,4],key:'C',
 skills:['chords','readT','readB','hands'],tags:['traditional','classical'],
 note:'One broken chord per bar for 35 bars. Bach turns a finger exercise into something sublime. First four bars here.',
 rh:'r:.5 G3:.25 C4 E4 G4 C4 E4 r:.5 G3:.25 C4 E4 G4 C4 E4 | '+
    'r:.5 A3:.25 D4 F4 A4 D4 F4 r:.5 A3:.25 D4 F4 A4 D4 F4 | '+
    'r:.5 G3:.25 D4 F4 G4 D4 F4 r:.5 G3:.25 D4 F4 G4 D4 F4 | '+
    'r:.5 G3:.25 C4 E4 G4 C4 E4 r:.5 G3:.25 C4 E4 G4 C4 E4',
 lh:'C2:.25 E2 r:1.5 C2:.25 E2 r:1.5 | C2:.25 D2 r:1.5 C2:.25 D2 r:1.5 | '+
    'B1:.25 D2 r:1.5 B1:.25 D2 r:1.5 | C2:.25 E2 r:1.5 C2:.25 E2 r:1.5'},

{id:'w9f',world:9,title:'Minuet in G',sub:'Christian Petzold, c. 1725',bpm:120,ts:[3,4],key:'G',
 skills:['chords','readT','readB','hands','keys'],tags:['traditional','classical'],
 note:'For 200 years everyone thought Bach wrote this. He only copied it into his wife’s notebook.',
 rh:'D5:1 G4:.5 A4 B4 C5 | D5:1 G4 G4 | E5:1 C5:.5 D5 E5 F#5 | G5:1 G4 G4 | '+
    'C5:1 D5:.5 C5 B4 A4 | B4:1 C5:.5 B4 A4 G4 | F#4:1 G4:.5 A4 B4 G4 | B4:1 A4:2 | '+
    'D5:1 G4:.5 A4 B4 C5 | D5:1 G4 G4 | E5:1 C5:.5 D5 E5 F#5 | G5:1 G4 G4 | '+
    'C5:1 D5:.5 C5 B4 A4 | B4:1 C5:.5 B4 A4 G4 | A4:1 B4:.5 A4 G4 F#4 | G4:1 G3:2',
 lh:'G2:1 B2 D3 | G2:1 B2 D3 | C3:1 E3 G3 | B2:1 D3 G3 | '+
    'A2:1 C3 E3 | G2:1 B2 D3 | D3:1 C3 A2 | D3:1 D2:2 | '+
    'G2:1 B2 D3 | G2:1 B2 D3 | C3:1 E3 G3 | B2:1 D3 G3 | '+
    'A2:1 C3 E3 | G2:1 B2 D3 | D3:1 D3 D3 | G2:1 G2:2'},

{id:'w9g',world:9,title:'Canon in D',sub:'Johann Pachelbel, c. 1690',bpm:66,ts:[4,4],key:'D',
 skills:['chords','readT','readB','hands','keys'],tags:['traditional','classical'],
 note:'That eight-note bass line has been reused in a thousand pop songs. Learn the bass first — it never changes.',
 rh:'F#5:2 E5:2 | D5:2 C#5:2 | B4:2 A4:2 | B4:2 C#5:2 | '+
    'D5:2 C#5:2 | B4:2 A4:2 | G4:2 F#4:2 | G4:2 E4:2 | '+
    'D4:1 F#4 A4 G4 | F#4:1 D4 F#4 E4 | D4:1 B3 D4 A4 | G4:1 B4 A4 G4 | '+
    'F#4:1 D4 E4 C#4 | D4:1 F#4 A4 F#4 | G4:1 B4 D5 B4 | A4:2 D4:2',
 lh:'D3:2 A2:2 | B2:2 F#2:2 | G2:2 D3:2 | G2:2 A2:2 | '+
    'D3:2 A2:2 | B2:2 F#2:2 | G2:2 D3:2 | G2:2 A2:2 | '+
    'D3:2 A2:2 | B2:2 F#2:2 | G2:2 D3:2 | G2:2 A2:2 | '+
    'D3:2 A2:2 | B2:2 F#2:2 | G2:2 A2:2 | D3:4'},

{id:'w9h',world:9,title:'12-Bar Blues in C',sub:'the shape of the blues',bpm:96,ts:[4,4],key:'C',
 skills:['chords','readB','rhythm','keys'],tags:['original'],
 note:'Four bars of C, two of F, two of C, one G, one F, two C. Memorise it and you can jam with anyone.',
 rh:'C4+E4+G4:.5 r C4+E4+G4 r C4+E4+G4 r C4+E4+G4 r | '+
    'C4+E4+G4:.5 r C4+E4+G4 r C4+E4+G4 r C4+E4+G4 r | '+
    'C4+E4+G4:.5 r C4+E4+G4 r C4+E4+G4 r C4+E4+G4 r | '+
    'C4+E4+G4:.5 r C4+E4+G4 r C4+E4+G4 r C4+E4+G4 r | '+
    'F4+A4+C5:.5 r F4+A4+C5 r F4+A4+C5 r F4+A4+C5 r | '+
    'F4+A4+C5:.5 r F4+A4+C5 r F4+A4+C5 r F4+A4+C5 r | '+
    'C4+E4+G4:.5 r C4+E4+G4 r C4+E4+G4 r C4+E4+G4 r | '+
    'C4+E4+G4:.5 r C4+E4+G4 r C4+E4+G4 r C4+E4+G4 r | '+
    'G4+B4+D5:.5 r G4+B4+D5 r G4+B4+D5 r G4+B4+D5 r | '+
    'F4+A4+C5:.5 r F4+A4+C5 r F4+A4+C5 r F4+A4+C5 r | '+
    'C4+E4+G4:.5 r C4+E4+G4 r C4+E4+G4 r C4+E4+G4 r | '+
    'C4+E4+G4:2 G4+B4+D5:2',
 lh:'C3:.5 E3 G3 A3 Bb3 A3 G3 E3 | C3:.5 E3 G3 A3 Bb3 A3 G3 E3 | '+
    'C3:.5 E3 G3 A3 Bb3 A3 G3 E3 | C3:.5 E3 G3 A3 Bb3 A3 G3 E3 | '+
    'F3:.5 A3 C4 D4 Eb4 D4 C4 A3 | F3:.5 A3 C4 D4 Eb4 D4 C4 A3 | '+
    'C3:.5 E3 G3 A3 Bb3 A3 G3 E3 | C3:.5 E3 G3 A3 Bb3 A3 G3 E3 | '+
    'G3:.5 B3 D4 E4 F4 E4 D4 B3 | F3:.5 A3 C4 D4 Eb4 D4 C4 A3 | '+
    'C3:.5 E3 G3 A3 Bb3 A3 G3 E3 | C3:2 G2:2'},

{id:'w9i',world:9,title:'House of the Rising Sun',sub:'traditional · American folk',bpm:76,ts:[6,8],key:'Am',
 skills:['chords','readT','readB','hands'],tags:['traditional'],
 note:'Broken chords in 6/8 — Am C D F Am C E E. The left hand just names the chord, the right hand rolls it.',
 rh:'A3:.5 C4 E4 A4 E4 C4 | C4:.5 E4 A4 C5 A4 E4 | '+
    'D4:.5 F#4 A4 D5 A4 F#4 | F4:.5 A4 C5 F5 C5 A4 | '+
    'A3:.5 C4 E4 A4 E4 C4 | C4:.5 E4 A4 C5 A4 E4 | '+
    'E4:.5 G#4 B4 E5 B4 G#4 | E4:.5 G#4 B4 E5:1.5',
 lh:'A2:1.5 A2:1.5 | C3:1.5 C3:1.5 | D3:1.5 D3:1.5 | F2:1.5 F2:1.5 | '+
    'A2:1.5 A2:1.5 | C3:1.5 C3:1.5 | E2:1.5 E2:1.5 | E2:3'},

{id:'w9j',world:9,title:'Doo-Wop Canyon',sub:'I–vi–IV–V',bpm:88,ts:[4,4],key:'C',
 skills:['chords','readT','readB','hands'],tags:['original'],
 note:'C, Am, F, G — the "50s progression". Once you hear it you will hear it everywhere.',
 rh:'E4+G4+C5:2 E4+A4+C5:2 | F4+A4+C5:2 D4+G4+B4:2 | '+
    'E4+G4+C5:2 E4+A4+C5:2 | F4+A4+C5:2 D4+G4+B4:2 | '+
    'C5:1 B4 A4 G4 | A4:1 G4 F4 E4 | F4:1 E4 D4 C4 | E4+G4+C5:4',
 lh:'C3:1 G3 E3 G3 | A2:1 E3 C3 E3 | F2:1 C3 A2 C3 | G2:1 D3 B2 D3 | '+
    'C3:1 G3 E3 G3 | A2:1 E3 C3 E3 | F2:1 C3 A2 C3 | C3:1 G3 C3:2'},

{id:'w9k',world:9,title:'Wayfaring Stranger',sub:'traditional · American folk hymn',bpm:70,ts:[4,4],key:'Am',
 skills:['chords','readT','readB','hands'],tags:['traditional'],
 note:'A minor-key spiritual. Let the long notes ring and keep the chords underneath very soft.',
 rh:'r:3 A3:1 | C4:2 E4:1 A4 | A4:1.5 G4:.5 E4:2 | C4:1 E4 D4:2 | C4:4 | '+
    'r:3 A3:1 | C4:2 E4:1 A4 | C5:1.5 A4:.5 G4:2 | E4:1 D4 C4:2 | A3:4',
 lh:'r:4 | A2+E3:4 | A2+E3:4 | D3+A3:4 | A2+E3:4 | '+
    'r:4 | A2+E3:4 | F2+C3:4 | E2+B2:4 | A2+E3:4'},

{id:'w9l',world:9,title:'Canyon Test',sub:'World 9 test',bpm:92,ts:[4,4],key:'C',
 skills:['chords','readT','readB','hands','tempo'],tags:['original'],
 note:'Triads, inversions, Alberti bass and a walking line. Harmony is now part of your vocabulary.',
 rh:'C4+E4+G4:1 r E4+G4+C5 r | G4+C5+E5:2 C5+E5+G5:2 | '+
    'F4+A4+C5:1 r A4+C5+F5 r | G4+B4+D5:2 D5+G5+B5:2 | '+
    'E5:1 D5 C5 B4 | A4 G4 F4 E4 | D4:1 F4 E4 D4 | C4+E4+G4:4',
 lh:'C3:.5 G3 E3 G3 C3 G3 E3 G3 | C3:.5 G3 E3 G3 C3:2 | '+
    'F2:.5 C3 A2 C3 F2 C3 A2 C3 | G2:.5 D3 B2 D3 G2:2 | '+
    'C3:1 B2 A2 G2 | F2 E2 D2 C2 | G2:1 G2 G2 G2 | C3:1 G3 E3 C3'},

/* ===================== WORLD 10 — Cumbia Coast (Colombia) ================
   Original studies in the real genres of Colombia's Caribbean coast.
   Each one uses the authentic rhythmic cell of its genre, explained in the
   note, so you learn the groove and not just the tune.                     */
{id:'w10a',world:10,title:'Cumbia del Río',sub:'cumbia · original study',bpm:92,ts:[4,4],key:'Dm',
 skills:['latin','rhythm','chords','hands'],tags:['original','colombia'],
 note:'The cumbia engine: left hand plays BASS on 1 and 3, CHORD on 2 and 4. The melody leans off the beat, like the gaita flute it imitates.',
 rh:'r:.5 A4:.5 A4:1 F4:.5 A4 D5:1 | r:.5 C5:.5 C5:1 A4:.5 C5 F5:1 | '+
    'r:.5 D5:.5 D5:1 C5:.5 A4 F4:1 | E4:.5 F4 G4:1 A4:2 | '+
    'r:.5 A4:.5 A4:1 F4:.5 A4 D5:1 | r:.5 C5:.5 C5:1 A4:.5 C5 F5:1 | '+
    'D5:.5 C5 A4 F4 E4:1 D4 | D4:2 r:2',
 lh:'D3:1 D4+F4+A4:.5 r:.5 A2:1 D4+F4+A4:.5 r:.5 | '+
    'F2:1 F3+A3+C4:.5 r:.5 C3:1 F3+A3+C4:.5 r:.5 | '+
    'D3:1 D4+F4+A4:.5 r:.5 A2:1 D4+F4+A4:.5 r:.5 | '+
    'A2:1 E3+G#3+B3:.5 r:.5 E3:1 E3+G#3+B3:.5 r:.5 | '+
    'D3:1 D4+F4+A4:.5 r:.5 A2:1 D4+F4+A4:.5 r:.5 | '+
    'F2:1 F3+A3+C4:.5 r:.5 C3:1 F3+A3+C4:.5 r:.5 | '+
    'A2:1 E3+G#3+B3:.5 r:.5 E3:1 E3+G#3+B3:.5 r:.5 | '+
    'D3:1 D3+F3+A3:1 D3:2'},

{id:'w10b',world:10,title:'Porro Palmero',sub:'porro · original study',bpm:126,ts:[4,4],key:'C',
 skills:['latin','rhythm','tempo','hands'],tags:['original','colombia'],
 note:'Porro is cumbia’s brass-band cousin from Córdoba and Sucre — faster, louder, built for a whole village square.',
 rh:'G4:.5 G4 E4 G4 C5:1 r | A4:.5 A4 F4 A4 D5:1 r | '+
    'G4:.5 G4 E4 C5 G4:1 E4 | C4:.5 D4 E4 F4 G4:1 r | '+
    'C5:.5 C5 A4 C5 E5:1 r | D5:.5 D5 B4 D5 G5:1 r | '+
    'E5:.5 D5 C5 B4 A4 G4 F4 E4 | C4:2 r:2',
 lh:'C3:1 C4+E4+G4:.5 r:.5 G2:1 C4+E4+G4:.5 r:.5 | '+
    'D3:1 D4+F4+A4:.5 r:.5 A2:1 D4+F4+A4:.5 r:.5 | '+
    'C3:1 C4+E4+G4:.5 r:.5 G2:1 C4+E4+G4:.5 r:.5 | '+
    'G2:1 G3+B3+D4:.5 r:.5 D3:1 G3+B3+D4:.5 r:.5 | '+
    'C3:1 C4+E4+G4:.5 r:.5 G2:1 C4+E4+G4:.5 r:.5 | '+
    'G2:1 G3+B3+D4:.5 r:.5 D3:1 G3+B3+D4:.5 r:.5 | '+
    'C3:1 C4+E4+G4:.5 r:.5 G2:1 G3+B3+D4:.5 r:.5 | '+
    'C3:1 C4+E4+G4:1 C3:2'},

{id:'w10c',world:10,title:'Paseo Vallenato',sub:'vallenato paseo · original study',bpm:100,ts:[4,4],key:'F',
 skills:['latin','rhythm','hands','chords'],tags:['original','colombia'],
 note:'Paseo is the most common of the four vallenato rhythms. The bass anticipates: it lands just BEFORE beat 3, pulling the music forward.',
 rh:'r:.5 A4:.5 C5:1 A4:.5 F4 A4:1 | r:.5 Bb4:.5 D5:1 Bb4:.5 A4 F4:1 | '+
    'r:.5 C5:.5 F5:1 E5:.5 D5 C5:1 | Bb4:.5 A4 G4 A4 F4:1 r | '+
    'r:.5 A4:.5 C5:1 A4:.5 F4 A4:1 | r:.5 Bb4:.5 D5:1 C5:.5 Bb4 A4:1 | '+
    'G4:.5 A4 Bb4 C5 D5:1 C5 | F4:2 r:2',
 lh:'F2:1.5 C3:.5 F2:1.5 C3:.5 | Bb2:1.5 F3:.5 Bb2:1.5 F3:.5 | '+
    'F2:1.5 C3:.5 F2:1.5 C3:.5 | C3:1.5 G3:.5 C3:1.5 G3:.5 | '+
    'F2:1.5 C3:.5 F2:1.5 C3:.5 | Bb2:1.5 F3:.5 Bb2:1.5 F3:.5 | '+
    'C3:1.5 G3:.5 C3:1.5 G3:.5 | F2:2 F2:2'},

{id:'w10d',world:10,title:'Merengue Vallenato',sub:'merengue vallenato · original study',bpm:120,ts:[6,8],key:'Dm',
 skills:['latin','rhythm','tempo','hands'],tags:['original','colombia'],
 note:'Not the Dominican merengue — this is the 6/8 vallenato one. Count "1-2-3 2-2-3" and put the weight on 1 and 4.',
 rh:'D5:.5 C5 A4 D5:.5 C5 A4 | Bb4:.5 A4 G4 A4:1 r:.5 | '+
    'C5:.5 Bb4 A4 C5:.5 Bb4 A4 | G4:.5 F4 E4 D4:1 r:.5 | '+
    'F5:.5 E5 D5 F5:.5 E5 D5 | C5:.5 Bb4 A4 Bb4:1 r:.5 | '+
    'A4:.5 Bb4 C5 D5:.5 C5 Bb4 | A4:1.5 D4:1.5',
 lh:'D3:1 D4+F4+A4:.5 A2:1 D4+F4+A4:.5 | '+
    'A2:1 A3+C#4+E4:.5 E3:1 A3+C#4+E4:.5 | '+
    'D3:1 D4+F4+A4:.5 A2:1 D4+F4+A4:.5 | '+
    'D3:1 D4+F4+A4:.5 A2:1 D4+F4+A4:.5 | '+
    'Bb2:1 Bb3+D4+F4:.5 F3:1 Bb3+D4+F4:.5 | '+
    'F2:1 F3+A3+C4:.5 C3:1 F3+A3+C4:.5 | '+
    'A2:1 A3+C#4+E4:.5 E3:1 A3+C#4+E4:.5 | D3:1.5 D3:1.5'},

{id:'w10e',world:10,title:'Puya Sabanera',sub:'puya · original study',bpm:150,ts:[6,8],key:'Am',
 skills:['latin','rhythm','tempo'],tags:['original','colombia'],
 note:'The fastest vallenato rhythm — puya comes from the indigenous gaita tradition. Relentless. Start at Turtle and mean it.',
 rh:'A4:.5 B4 C5 A4 B4 C5 | D5:.5 C5 B4 A4 G4 A4 | '+
    'A4:.5 B4 C5 E5 D5 C5 | B4:.5 A4 G#4 A4:1 r:.5 | '+
    'C5:.5 D5 E5 C5 D5 E5 | F5:.5 E5 D5 C5 B4 C5 | '+
    'E5:.5 D5 C5 B4 A4 G#4 | A4:1.5 A4:1.5',
 lh:'A2:.5 E3 A3 A2 E3 A3 | A2:.5 E3 A3 A2 E3 A3 | '+
    'A2:.5 E3 A3 A2 E3 A3 | E2:.5 B2 E3 E2 B2 E3 | '+
    'C3:.5 G3 C4 C3 G3 C4 | C3:.5 G3 C4 C3 G3 C4 | '+
    'E2:.5 B2 E3 E2 B2 E3 | A2:1.5 A2:1.5'},

{id:'w10f',world:10,title:'Mapalé',sub:'mapalé · original study',bpm:138,ts:[4,4],key:'Dm',
 skills:['latin','rhythm','tempo'],tags:['original','colombia'],
 note:'An Afro-Colombian dance from the Magdalena river, danced almost at a run. All sixteenths, all energy.',
 rh:'D4:.25 F4 A4 F4 D4 F4 A4 F4 D4 F4 A4 D5 A4 F4 D4 F4 | '+
    'C4:.25 E4 G4 E4 C4 E4 G4 E4 C4 E4 G4 C5 G4 E4 C4 E4 | '+
    'D4:.25 F4 A4 F4 D4 F4 A4 F4 Bb4:.5 A4 G4 F4 | '+
    'E4:.25 G4 Bb4 G4 E4 G4 Bb4 G4 A4:.5 A4 D4:1',
 lh:'D3:.5 D3 A2 D3 D3 A2 D3 D3 | C3:.5 C3 G2 C3 C3 G2 C3 C3 | '+
    'D3:.5 D3 A2 D3 Bb2:.5 Bb2 F2 Bb2 | A2:.5 A2 E2 A2 D3:1 D3 '},

{id:'w10g',world:10,title:'Gaita Corrida',sub:'gaita · original study',bpm:112,ts:[4,4],key:'Am',
 skills:['latin','rhythm','ear','hands'],tags:['original','colombia'],
 note:'Gaita music comes from the Montes de María, played on cactus-stem flutes. The melody circles a few notes and hypnotises you.',
 rh:'A4:.5 A4 C5 A4 G4:1 A4 | A4:.5 A4 C5 D5 C5:1 A4 | '+
    'E5:.5 E5 D5 C5 A4:1 G4 | A4:.5 G4 E4 G4 A4:1 r | '+
    'A4:.5 A4 C5 A4 G4:1 A4 | C5:.5 C5 E5 D5 C5:1 A4 | '+
    'G4:.5 A4 C5 A4 G4 E4 D4 E4 | A4:2 r:2',
 lh:'A2:1 A3+C4+E4:.5 r:.5 E3:1 A3+C4+E4:.5 r:.5 | '+
    'A2:1 A3+C4+E4:.5 r:.5 E3:1 A3+C4+E4:.5 r:.5 | '+
    'G2:1 G3+B3+D4:.5 r:.5 D3:1 G3+B3+D4:.5 r:.5 | '+
    'A2:1 A3+C4+E4:.5 r:.5 E3:1 A3+C4+E4:.5 r:.5 | '+
    'A2:1 A3+C4+E4:.5 r:.5 E3:1 A3+C4+E4:.5 r:.5 | '+
    'A2:1 A3+C4+E4:.5 r:.5 E3:1 A3+C4+E4:.5 r:.5 | '+
    'G2:1 G3+B3+D4:.5 r:.5 D3:1 G3+B3+D4:.5 r:.5 | '+
    'A2:1 A3+C4+E4:1 A2:2'},

{id:'w10h',world:10,title:'Bullerengue Sentao',sub:'bullerengue · original study',bpm:100,ts:[6,8],key:'Am',
 skills:['latin','rhythm','hands'],tags:['original','colombia'],
 note:'Bullerengue is sung by women of the Afro-Colombian palenques, with handclaps and a single drum. Feel the 3-against-2.',
 rh:'A4:.5 A4 A4 C5:1 r:.5 | A4:.5 G4 E4 A4:1 r:.5 | '+
    'C5:.5 C5 C5 E5:1 r:.5 | D5:.5 C5 A4 G4:1 r:.5 | '+
    'A4:.5 A4 A4 C5:1 r:.5 | E5:.5 D5 C5 A4:1 r:.5 | '+
    'G4:.5 A4 C5 D5:.5 C5 A4 | A4:1.5 A4:1.5',
 lh:'A2:.5 r A3+C4+E4 A2 r A3+C4+E4 | A2:.5 r A3+C4+E4 A2 r A3+C4+E4 | '+
    'C3:.5 r C4+E4+G4 C3 r C4+E4+G4 | G2:.5 r G3+B3+D4 G2 r G3+B3+D4 | '+
    'A2:.5 r A3+C4+E4 A2 r A3+C4+E4 | A2:.5 r A3+C4+E4 A2 r A3+C4+E4 | '+
    'G2:.5 r G3+B3+D4 E2 r E3+G#3+B3 | A2:1.5 A2:1.5'},

{id:'w10i',world:10,title:'Champeta del Barrio',sub:'champeta · original study',bpm:108,ts:[4,4],key:'C',
 skills:['latin','rhythm','chords','hands'],tags:['original','colombia'],
 note:'Cartagena’s own sound, born from Congolese soukous records arriving at the port. Everything lands off the beat.',
 rh:'r:.5 E4+G4:.5 r E4+G4 r E4+G4 r E4+G4 | '+
    'r:.5 F4+A4:.5 r F4+A4 r D4+G4 r D4+G4 | '+
    'r:.5 E4+G4:.5 r E4+G4 r E4+G4 r E4+G4 | '+
    'C5:.5 B4 G4 E4 G4:1 r | '+
    'r:.5 E4+G4:.5 r E4+G4 r E4+G4 r E4+G4 | '+
    'r:.5 F4+A4:.5 r F4+A4 r D4+G4 r D4+G4 | '+
    'E5:.5 D5 C5 G4 E4 G4 C5:1 | C4:2 r:2',
 lh:'C3:1 r:.5 C3:.5 G2:1 r:.5 C3:.5 | F2:1 r:.5 F2:.5 G2:1 r:.5 G2:.5 | '+
    'C3:1 r:.5 C3:.5 G2:1 r:.5 C3:.5 | C3:1 G2 C3:2 | '+
    'C3:1 r:.5 C3:.5 G2:1 r:.5 C3:.5 | F2:1 r:.5 F2:.5 G2:1 r:.5 G2:.5 | '+
    'C3:1 G2 C3:1 G2 | C3:4'},

{id:'w10j',world:10,title:'Fandango de Sabana',sub:'fandango · original study',bpm:132,ts:[4,4],key:'F',
 skills:['latin','rhythm','tempo','hands'],tags:['original','colombia'],
 note:'The fandango is played by papayera brass bands in the bullring, all night, until the sun comes up.',
 rh:'F4:.5 A4 C5 A4 F4:1 r | Bb4:.5 D5 F5 D5 Bb4:1 r | '+
    'C5:.5 E5 G5 E5 C5:1 A4 | F4:.5 G4 A4 Bb4 C5:1 r | '+
    'F5:.5 E5 D5 C5 Bb4 A4 G4 F4 | Bb4:.5 A4 G4 F4 E4:1 F4 | '+
    'C5:.5 Bb4 A4 G4 F4 E4 D4 C4 | F4:2 r:2',
 lh:'F2:1 F3+A3+C4:.5 r:.5 C3:1 F3+A3+C4:.5 r:.5 | '+
    'Bb2:1 Bb3+D4+F4:.5 r:.5 F3:1 Bb3+D4+F4:.5 r:.5 | '+
    'C3:1 C4+E4+G4:.5 r:.5 G2:1 C4+E4+G4:.5 r:.5 | '+
    'F2:1 F3+A3+C4:.5 r:.5 C3:1 F3+A3+C4:.5 r:.5 | '+
    'Bb2:1 Bb3+D4+F4:.5 r:.5 F3:1 Bb3+D4+F4:.5 r:.5 | '+
    'C3:1 C4+E4+G4:.5 r:.5 G2:1 C4+E4+G4:.5 r:.5 | '+
    'C3:1 C4+E4+G4:1 F2:1 F3+A3+C4:1 | F2:2 F2:2'},

{id:'w10k',world:10,title:'Cumbia Soledeña',sub:'cumbia · original study',bpm:88,ts:[4,4],key:'Gm',
 skills:['latin','rhythm','chords','hands','keys'],tags:['original','colombia'],
 note:'Slower, heavier cumbia in the style of the Atlántico bands. Two flats — B♭ and E♭. Let the bass really settle.',
 rh:'r:.5 D5:.5 D5:1 Bb4:.5 D5 G5:1 | r:.5 F5:.5 F5:1 D5:.5 F5 Bb5:1 | '+
    'r:.5 G5:.5 F5:1 Eb5:.5 D5 C5:1 | Bb4:.5 C5 D5 Eb5 D5:1 r | '+
    'r:.5 D5:.5 D5:1 Bb4:.5 D5 G5:1 | r:.5 F5:.5 F5:1 D5:.5 Bb4 G4:1 | '+
    'A4:.5 Bb4 C5 D5 Eb5:.5 D5 C5 Bb4 | G4:2 r:2',
 lh:'G2:1 G3+Bb3+D4:.5 r:.5 D3:1 G3+Bb3+D4:.5 r:.5 | '+
    'Bb2:1 Bb3+D4+F4:.5 r:.5 F3:1 Bb3+D4+F4:.5 r:.5 | '+
    'Eb3:1 Eb3+G3+Bb3:.5 r:.5 Bb2:1 Eb3+G3+Bb3:.5 r:.5 | '+
    'D3:1 D3+F#3+A3:.5 r:.5 A2:1 D3+F#3+A3:.5 r:.5 | '+
    'G2:1 G3+Bb3+D4:.5 r:.5 D3:1 G3+Bb3+D4:.5 r:.5 | '+
    'Bb2:1 Bb3+D4+F4:.5 r:.5 F3:1 Bb3+D4+F4:.5 r:.5 | '+
    'D3:1 D3+F#3+A3:.5 r:.5 A2:1 D3+F#3+A3:.5 r:.5 | '+
    'G2:1 G3+Bb3+D4:1 G2:2'},

{id:'w10l',world:10,title:'Cumbión Final',sub:'World 10 test',bpm:104,ts:[4,4],key:'Dm',
 skills:['latin','rhythm','chords','hands','tempo'],tags:['original','colombia'],
 note:'Cumbia bass, porro melody, a puya run and a vallenato ending. Three stars here means the coastal groove is in your hands.',
 rh:'r:.5 A4:.5 D5:1 A4:.5 F4 D5:1 | r:.5 C5:.5 F5:1 C5:.5 A4 F5:1 | '+
    'D5:.25 E5 F5 E5 D5 C5 Bb4 A4 G4:.5 A4 Bb4 A4 | '+
    'A4:.5 G4 F4 E4 D4:1 r | '+
    'r:.5 A4:.5 D5:1 A4:.5 F4 D5:1 | F5:.25 E5 D5 C5 Bb4 A4 G4 F4 E4:.5 F4 G4 A4 | '+
    'D5:.5 C5 Bb4 A4 G4 F4 E4 D4 | D4:2 r:2',
 lh:'D3:1 D4+F4+A4:.5 r:.5 A2:1 D4+F4+A4:.5 r:.5 | '+
    'F2:1 F3+A3+C4:.5 r:.5 C3:1 F3+A3+C4:.5 r:.5 | '+
    'Bb2:1 Bb3+D4+F4:.5 r:.5 F3:1 Bb3+D4+F4:.5 r:.5 | '+
    'A2:1 A3+C#4+E4:.5 r:.5 E3:1 A3+C#4+E4:.5 r:.5 | '+
    'D3:1 D4+F4+A4:.5 r:.5 A2:1 D4+F4+A4:.5 r:.5 | '+
    'Bb2:1 Bb3+D4+F4:.5 r:.5 F3:1 Bb3+D4+F4:.5 r:.5 | '+
    'A2:1.5 E3:.5 A2:1.5 E3:.5 | D3:1 D3+F3+A3:1 D3:2'},

/* ===================== WORLD 11 — Andes Ascent (Colombia) ================
   Real traditional repertoire of the Colombian interior. All of these were
   published before 1930 or are anonymous folk music. The arrangements are
   simplified for two hands at the piano — use the song editor if you know
   a version closer to how it is played where you are from.                 */
{id:'w11a',world:11,title:'Himno Nacional de Colombia',sub:'Oreste Sindici, 1887',bpm:80,ts:[4,4],key:'C',
 skills:['latin','readT','readB','hands'],tags:['traditional','colombia'],
 note:'The chorus — “¡Oh gloria inmarcesible!”. Simplified arrangement in C so it sits comfortably under both hands.',
 rh:'r:2 G4:1 G4 | C5:2 C5:1 B4 | C5:1 D5 E5:2 | D5:1 C5 B4:2 | '+
    'C5:2 G4:1 G4 | A4:2 A4:1 B4 | C5:1 B4 A4 G4 | G4:4 | '+
    'r:2 E5:1 E5 | D5:2 C5:1 B4 | C5:1 D5 E5:2 | D5:2 G4:2 | '+
    'C5:1 B4 A4 G4 | F4:2 E4:2 | D4:1 E4 F4 G4 | C5:4',
 lh:'r:4 | C3+G3:4 | C3+G3:4 | G2+D3:4 | C3+G3:4 | F2+C3:4 | G2+D3:4 | C3+G3:4 | '+
    'r:4 | G2+D3:4 | C3+G3:4 | G2+D3:4 | C3+G3:4 | F2+C3:4 | G2+D3:4 | C3+G3:4'},

{id:'w11b',world:11,title:'La Guaneña',sub:'traditional bambuco · Nariño',bpm:104,ts:[6,8],key:'Am',
 skills:['latin','rhythm','hands','readB'],tags:['traditional','colombia'],
 note:'A 19th-century bambuco from Nariño, played by Colombian troops at the Battle of Ayacucho. Bass on eighths 1 and 4, chords on 3 and 6.',
 rh:'E4:.5 A4 A4 A4:.5 B4 C5 | B4:.5 A4 G#4 A4:1 r:.5 | '+
    'E4:.5 A4 A4 C5:.5 B4 A4 | B4:.5 G#4 E4 A4:1 r:.5 | '+
    'C5:.5 E5 E5 E5:.5 D5 C5 | B4:.5 A4 G#4 A4:1 r:.5 | '+
    'E5:.5 D5 C5 B4:.5 A4 G#4 | A4:1.5 A4:1.5',
 lh:'A2:1 A3+C4+E4:.5 E3:1 A3+C4+E4:.5 | '+
    'E2:1 E3+G#3+B3:.5 B2:1 E3+G#3+B3:.5 | '+
    'A2:1 A3+C4+E4:.5 E3:1 A3+C4+E4:.5 | '+
    'E2:1 E3+G#3+B3:.5 B2:1 E3+G#3+B3:.5 | '+
    'C3:1 C4+E4+G4:.5 G3:1 C4+E4+G4:.5 | '+
    'A2:1 A3+C4+E4:.5 E3:1 A3+C4+E4:.5 | '+
    'E2:1 E3+G#3+B3:.5 B2:1 E3+G#3+B3:.5 | A2:1.5 A2:1.5'},

{id:'w11c',world:11,title:'Guabina Chiquinquireña',sub:'Alberto Urdaneta, 1925',bpm:96,ts:[3,4],key:'C',
 skills:['latin','rhythm','hands','readT'],tags:['traditional','colombia'],
 note:'The guabina of Boyacá — the song of the tiple and the requinto. Simplified arrangement of the main melody.',
 rh:'G4:1 C5 C5 | C5:1.5 B4:.5 A4:1 | G4:1 A4 B4 | C5:3 | '+
    'E5:1 D5 C5 | B4:1.5 A4:.5 G4:1 | A4:1 G4 F4 | E4:3 | '+
    'G4:1 C5 E5 | D5:1.5 C5:.5 B4:1 | C5:1 D5 E5 | G5:3 | '+
    'E5:1 D5 C5 | B4:1 A4 G4 | A4:1.5 G4:.5 F4:1 | E4:2 C4:1 | C4:3',
 lh:'C3:1 G3+C4:1 G3+C4:1 | C3:1 G3+C4 G3+C4 | G2:1 D3+G3 D3+G3 | C3:1 G3+C4 G3+C4 | '+
    'C3:1 G3+C4 G3+C4 | G2:1 D3+G3 D3+G3 | F2:1 C3+F3 C3+F3 | C3:1 G3+C4 G3+C4 | '+
    'C3:1 G3+C4 G3+C4 | G2:1 D3+G3 D3+G3 | C3:1 G3+C4 G3+C4 | C3:1 G3+C4 G3+C4 | '+
    'C3:1 G3+C4 G3+C4 | G2:1 D3+G3 D3+G3 | F2:1 C3+F3 C3+F3 | G2:1 D3+G3 D3+G3 | C3:3'},

{id:'w11d',world:11,title:'El Bunde Tolimense',sub:'Cantalicio Rojas, 1914',bpm:100,ts:[6,8],key:'C',
 skills:['latin','rhythm','hands','tempo'],tags:['traditional','colombia'],
 note:'The unofficial anthem of Tolima. A bunde stitches together bambuco, guabina and torbellino. Simplified arrangement.',
 rh:'G4:.5 C5 C5 C5:.5 B4 C5 | D5:.5 C5 B4 C5:1 r:.5 | '+
    'E5:.5 D5 C5 D5:.5 C5 B4 | C5:.5 B4 A4 G4:1 r:.5 | '+
    'G4:.5 C5 E5 G5:.5 F5 E5 | D5:.5 C5 B4 C5:1 r:.5 | '+
    'E5:.5 D5 C5 B4:.5 A4 G4 | C5:1.5 C4:1.5',
 lh:'C3:1 C4+E4+G4:.5 G3:1 C4+E4+G4:.5 | '+
    'G2:1 G3+B3+D4:.5 D3:1 G3+B3+D4:.5 | '+
    'C3:1 C4+E4+G4:.5 G3:1 C4+E4+G4:.5 | '+
    'C3:1 C4+E4+G4:.5 G3:1 C4+E4+G4:.5 | '+
    'C3:1 C4+E4+G4:.5 G3:1 C4+E4+G4:.5 | '+
    'G2:1 G3+B3+D4:.5 D3:1 G3+B3+D4:.5 | '+
    'G2:1 G3+B3+D4:.5 D3:1 G3+B3+D4:.5 | C3:1.5 C3:1.5'},

{id:'w11e',world:11,title:'La Gata Golosa',sub:'Fulgencio García, c. 1910',bpm:152,ts:[3,4],key:'Am',
 skills:['latin','rhythm','tempo','hands'],tags:['traditional','colombia'],
 note:'The most famous pasillo fiestero ever written, named after a Bogotá café. Fast oom-pah-pah — start at Turtle.',
 rh:'E4:.5 A4 A4:1 A4:.5 B4 | C5:1 B4:.5 A4 G#4:.5 A4 | '+
    'B4:1 A4:.5 G#4 A4:.5 B4 | E4:2 r:1 | '+
    'E4:.5 A4 C5:1 C5:.5 B4 | A4:1 G#4:.5 A4 B4:.5 C5 | '+
    'D5:1 C5:.5 B4 A4:.5 G#4 | A4:2 r:1 | '+
    'C5:.5 E5 E5:1 E5:.5 D5 | C5:1 B4:.5 A4 B4:.5 C5 | '+
    'B4:1 A4:.5 G#4 A4:.5 E4 | A4:2 A4:1 | A4:3',
 lh:'A2:1 A3+C4+E4 A3+C4+E4 | E2:1 E3+G#3+B3 E3+G#3+B3 | '+
    'E2:1 E3+G#3+B3 E3+G#3+B3 | A2:1 A3+C4+E4 A3+C4+E4 | '+
    'A2:1 A3+C4+E4 A3+C4+E4 | E2:1 E3+G#3+B3 E3+G#3+B3 | '+
    'E2:1 E3+G#3+B3 E3+G#3+B3 | A2:1 A3+C4+E4 A3+C4+E4 | '+
    'C3:1 C4+E4+G4 C4+E4+G4 | G2:1 G3+B3+D4 G3+B3+D4 | '+
    'E2:1 E3+G#3+B3 E3+G#3+B3 | A2:1 A3+C4+E4 A3+C4+E4 | A2:3'},

{id:'w11f',world:11,title:'Vino Tinto',sub:'Fulgencio García · pasillo',bpm:144,ts:[3,4],key:'C',
 skills:['latin','rhythm','tempo','hands'],tags:['traditional','colombia'],
 note:'Another García pasillo. Notice the melody often starts on beat 3 — pasillos love an upbeat.',
 rh:'r:2 G4:1 | C5:1 B4:.5 C5 D5:.5 E5 | D5:1 C5:.5 B4 A4:.5 G4 | '+
    'G4:2 E4:1 | C5:1 B4:.5 A4 G4:.5 F4 | E4:1 D4:.5 E4 F4:.5 G4 | '+
    'E4:2 G4:1 | C5:1 D5 E5 | G5:1 F5:.5 E5 D5:.5 C5 | '+
    'B4:1 A4:.5 G4 A4:.5 B4 | C5:2 C4:1 | C4:3',
 lh:'r:3 | C3:1 G3+C4 G3+C4 | G2:1 D3+G3 D3+G3 | C3:1 G3+C4 G3+C4 | '+
    'C3:1 G3+C4 G3+C4 | G2:1 D3+G3 D3+G3 | C3:1 G3+C4 G3+C4 | '+
    'C3:1 G3+C4 G3+C4 | C3:1 G3+C4 G3+C4 | '+
    'G2:1 D3+G3 D3+G3 | C3:1 G3+C4 G3+C4 | C3:3'},

{id:'w11g',world:11,title:'Cuatro Preguntas',sub:'Emilio Murillo · bambuco, c. 1910',bpm:108,ts:[6,8],key:'Em',
 skills:['latin','rhythm','hands','keys'],tags:['traditional','colombia'],
 note:'A bambuco by one of the founders of Colombian art music. One sharp — F♯. Simplified arrangement.',
 rh:'B3:.5 E4 E4 G4:.5 F#4 E4 | F#4:.5 E4 D#4 E4:1 r:.5 | '+
    'B3:.5 E4 G4 B4:.5 A4 G4 | F#4:.5 E4 D#4 E4:1 r:.5 | '+
    'G4:.5 B4 B4 D5:.5 C5 B4 | A4:.5 G4 F#4 G4:1 r:.5 | '+
    'B4:.5 A4 G4 F#4:.5 E4 D#4 | E4:1.5 E4:1.5',
 lh:'E2:1 E3+G3+B3:.5 B2:1 E3+G3+B3:.5 | '+
    'B2:1 B3+D#4+F#4:.5 F#3:1 B3+D#4+F#4:.5 | '+
    'E2:1 E3+G3+B3:.5 B2:1 E3+G3+B3:.5 | '+
    'B2:1 B3+D#4+F#4:.5 F#3:1 B3+D#4+F#4:.5 | '+
    'G2:1 G3+B3+D4:.5 D3:1 G3+B3+D4:.5 | '+
    'C3:1 C4+E4+G4:.5 G3:1 C4+E4+G4:.5 | '+
    'B2:1 B3+D#4+F#4:.5 F#3:1 B3+D#4+F#4:.5 | E2:1.5 E2:1.5'},

{id:'w11h',world:11,title:'Antioqueñita',sub:'Pelón Santamarta · bambuco, c. 1920',bpm:112,ts:[6,8],key:'G',
 skills:['latin','rhythm','hands','keys'],tags:['traditional','colombia'],
 note:'A bambuco from Medellín by the duo Pelón y Marín, who took Colombian music to Mexico. Simplified arrangement.',
 rh:'D4:.5 G4 G4 B4:.5 A4 G4 | A4:.5 G4 F#4 G4:1 r:.5 | '+
    'D4:.5 G4 B4 D5:.5 C5 B4 | A4:.5 G4 F#4 G4:1 r:.5 | '+
    'B4:.5 D5 D5 G5:.5 F#5 E5 | D5:.5 C5 B4 A4:1 r:.5 | '+
    'D5:.5 C5 B4 A4:.5 G4 F#4 | G4:1.5 G4:1.5',
 lh:'G2:1 G3+B3+D4:.5 D3:1 G3+B3+D4:.5 | '+
    'D3:1 D4+F#4+A4:.5 A3:1 D4+F#4+A4:.5 | '+
    'G2:1 G3+B3+D4:.5 D3:1 G3+B3+D4:.5 | '+
    'D3:1 D4+F#4+A4:.5 A3:1 D4+F#4+A4:.5 | '+
    'G2:1 G3+B3+D4:.5 D3:1 G3+B3+D4:.5 | '+
    'C3:1 C4+E4+G4:.5 G3:1 C4+E4+G4:.5 | '+
    'D3:1 D4+F#4+A4:.5 A3:1 D4+F#4+A4:.5 | G2:1.5 G2:1.5'},

{id:'w11i',world:11,title:'Torbellino Boyacense',sub:'traditional · Boyacá',bpm:160,ts:[3,4],key:'C',
 skills:['latin','rhythm','tempo','hands'],tags:['traditional','colombia'],
 note:'The torbellino — “the whirlwind” — is the oldest surviving Andean Colombian dance. Fast, circular, never stopping.',
 rh:'C5:.5 B4 C5:.5 D5 E5:.5 D5 | C5:.5 B4 A4:.5 G4 G4:1 | '+
    'A4:.5 B4 C5:.5 D5 E5:.5 F5 | E5:.5 D5 C5:1 C5:1 | '+
    'G5:.5 F5 E5:.5 D5 C5:.5 B4 | A4:.5 G4 A4:.5 B4 C5:1 | '+
    'E5:.5 D5 C5:.5 B4 A4:.5 G4 | C5:2 C5:1 | C5:3',
 lh:'C3:1 G3+C4 G3+C4 | G2:1 D3+G3 D3+G3 | C3:1 G3+C4 G3+C4 | C3:1 G3+C4 G3+C4 | '+
    'C3:1 G3+C4 G3+C4 | G2:1 D3+G3 D3+G3 | G2:1 D3+G3 D3+G3 | '+
    'C3:1 G3+C4 G3+C4 | C3:3'},

{id:'w11j',world:11,title:'Bambuco de los Andes',sub:'bambuco · original study',bpm:104,ts:[6,8],key:'Am',
 skills:['latin','rhythm','hands','chords'],tags:['original','colombia'],
 note:'The bambuco puzzle: the melody feels like 6/8 while the accompaniment feels like 3/4. Play each hand alone and you will hear both at once.',
 rh:'A4:.5 C5 E5 A4:.5 C5 E5 | G#4:.5 B4 E5 A4:1 r:.5 | '+
    'C5:.5 E5 A5 C5:.5 E5 A5 | B4:.5 D5 G5 C5:1 r:.5 | '+
    'A4:.5 C5 E5 G4:.5 B4 D5 | F4:.5 A4 C5 E4:.5 G#4 B4 | '+
    'A4:.5 B4 C5 D5:.5 C5 B4 | A4:1.5 A4:1.5',
 lh:'A2:1 A3+E4:.5 E3:1 A3+E4:.5 | E2:1 E3+B3:.5 B2:1 E3+B3:.5 | '+
    'C3:1 C4+G4:.5 G3:1 C4+G4:.5 | G2:1 G3+D4:.5 D3:1 G3+D4:.5 | '+
    'A2:1 A3+E4:.5 E3:1 A3+E4:.5 | F2:1 F3+C4:.5 C3:1 E3+B3:.5 | '+
    'E2:1 E3+B3:.5 B2:1 E3+B3:.5 | A2:1.5 A2:1.5'},

{id:'w11k',world:11,title:'Pasillo Lento',sub:'pasillo lento · original study',bpm:84,ts:[3,4],key:'Em',
 skills:['latin','rhythm','hands','chords','keys'],tags:['original','colombia'],
 note:'Not every pasillo is fast. The pasillo lento is Colombia’s slow, aching waltz — the one played at funerals and at midnight.',
 rh:'B4:2 A4:1 | G4:1.5 F#4:.5 E4:1 | F#4:2 G4:1 | B4:3 | '+
    'E5:2 D5:1 | C5:1.5 B4:.5 A4:1 | B4:2 A4:1 | G4:3 | '+
    'G4:1 A4 B4 | C5:2 B4:1 | A4:1.5 G4:.5 F#4:1 | E4:2 D#4:1 | E4:3',
 lh:'E2:1 E3+G3+B3 E3+G3+B3 | B2:1 D#3+F#3+B3 D#3+F#3+B3 | '+
    'B2:1 D#3+F#3+B3 D#3+F#3+B3 | E2:1 E3+G3+B3 E3+G3+B3 | '+
    'A2:1 A3+C4+E4 A3+C4+E4 | E2:1 E3+G3+B3 E3+G3+B3 | '+
    'B2:1 D#3+F#3+B3 D#3+F#3+B3 | E2:1 E3+G3+B3 E3+G3+B3 | '+
    'C3:1 C4+E4+G4 C4+E4+G4 | G2:1 G3+B3+D4 G3+B3+D4 | '+
    'A2:1 A3+C4+E4 A3+C4+E4 | B2:1 D#3+F#3+B3 D#3+F#3+B3 | E2:3'},

{id:'w11l',world:11,title:'Ascenso Final',sub:'World 11 test',bpm:112,ts:[6,8],key:'Am',
 skills:['latin','rhythm','hands','tempo','chords'],tags:['original','colombia'],
 note:'Bambuco, then a torbellino run, then a pasillo ending. Three stars means you can play Colombian Andean music.',
 rh:'E4:.5 A4 C5 E5:.5 D5 C5 | B4:.5 A4 G#4 A4:1 r:.5 | '+
    'C5:.5 E5 A5 G5:.5 F5 E5 | D5:.5 C5 B4 A4:1 r:.5 | '+
    'A5:.25 G5 F5 E5 D5 C5 B4 A4 G#4:.5 A4 | '+
    'D5:.5 C5 B4 C5:.5 B4 A4 | E5:.5 D5 C5 B4:.5 A4 G#4 | A4:1.5 A4:1.5',
 lh:'A2:1 A3+C4+E4:.5 E3:1 A3+C4+E4:.5 | '+
    'E2:1 E3+G#3+B3:.5 B2:1 E3+G#3+B3:.5 | '+
    'C3:1 C4+E4+G4:.5 G3:1 C4+E4+G4:.5 | '+
    'D3:1 D4+F4+A4:.5 A3:1 D4+F4+A4:.5 | '+
    'A2:1 A3+C4+E4:.5 E3:1 A3+C4+E4:.5 | '+
    'D3:1 D4+F4+A4:.5 A3:1 D4+F4+A4:.5 | '+
    'E2:1 E3+G#3+B3:.5 B2:1 E3+G#3+B3:.5 | A2:1.5 A2:1.5'},

/* ===================== WORLD 12 — Classical Conservatory =================
   The standard repertoire, in playable arrangements of the main themes.    */
{id:'w12a',world:12,title:'Musette in D',sub:'J. S. Bach · Anna Magdalena Notebook',bpm:112,ts:[2,4],key:'D',
 skills:['readT','readB','hands','keys','tempo'],tags:['traditional','classical'],
 note:'A musette imitates a bagpipe: the left hand holds a drone while the right hand dances above it.',
 rh:'D5:.5 D5 D5 D5 | E5:.25 F#5 E5 D5 C#5:.5 D5 | '+
    'E5:.5 E5 E5 E5 | F#5:.25 G5 F#5 E5 D5:.5 E5 | '+
    'F#5:.5 D5 A5 F#5 | E5:.25 F#5 E5 D5 C#5:.5 A4 | '+
    'D5:.5 E5 F#5 G5 | A5:.5 F#5 D5:1',
 lh:'D3+A3:1 D3+A3:1 | D3+A3:1 D3+A3:1 | '+
    'D3+A3:1 D3+A3:1 | D3+A3:1 D3+A3:1 | '+
    'D3+A3:1 D3+A3:1 | A2+E3:1 A2+E3:1 | '+
    'D3+A3:1 D3+A3:1 | A2+E3:1 D3+A3:1'},

{id:'w12b',world:12,title:'Minuet in F',sub:'W. A. Mozart · K. 2, written aged six',bpm:120,ts:[3,4],key:'F',
 skills:['readT','readB','hands','keys'],tags:['traditional','classical'],
 note:'Mozart wrote this when he was six years old. That is a fact worth remembering on a bad practice day.',
 rh:'F4:1 A4 C5 | F5:2 E5:1 | D5:1 C5 Bb4 | A4:2 G4:1 | '+
    'F4:1 A4 C5 | F5:2 E5:1 | D5:1 Bb4 G4 | F4:3 | '+
    'C5:1 D5 E5 | F5:2 D5:1 | Bb4:1 C5 D5 | C5:2 A4:1 | '+
    'F4:1 G4 A4 | Bb4:2 G4:1 | E4:1 F4 G4 | F4:3',
 lh:'F2:1 C3+F3 C3+F3 | F2:1 C3+F3 C3+F3 | Bb2:1 F3+Bb3 F3+Bb3 | C3:1 G3+C4 G3+C4 | '+
    'F2:1 C3+F3 C3+F3 | F2:1 C3+F3 C3+F3 | C3:1 G3+C4 G3+C4 | F2:3 | '+
    'F2:1 C3+F3 C3+F3 | Bb2:1 F3+Bb3 F3+Bb3 | G2:1 D3+G3 D3+G3 | F2:1 C3+F3 C3+F3 | '+
    'F2:1 C3+F3 C3+F3 | Bb2:1 F3+Bb3 F3+Bb3 | C3:1 G3+C4 G3+C4 | F2:3'},

{id:'w12c',world:12,title:'Sonata in C — “Facile”',sub:'W. A. Mozart · K. 545, 1st movement',bpm:126,ts:[4,4],key:'C',
 skills:['readT','readB','hands','chords','tempo'],tags:['traditional','classical'],
 note:'Mozart called it “for beginners”. It is not, quite — but the opening theme is the cleanest melody ever written.',
 rh:'C5:1 E5 G5:.5 B4 C5 D5 | C5:2 r:2 | '+
    'D5:.5 C5 D5 E5 F5 E5 F5 G5 | E5:2 r:2 | '+
    'C5:1 E5 G5:.5 B4 C5 D5 | C5:2 r:2 | '+
    'G5:.5 F5 E5 D5 C5 B4 A4 G4 | C5:2 C5:2',
 lh:'C3:.5 G3 E3 G3 C3 G3 E3 G3 | C3:.5 G3 E3 G3 C3 G3 E3 G3 | '+
    'B2:.5 G3 D3 G3 B2 G3 D3 G3 | C3:.5 G3 E3 G3 C3 G3 E3 G3 | '+
    'C3:.5 G3 E3 G3 C3 G3 E3 G3 | C3:.5 G3 E3 G3 C3 G3 E3 G3 | '+
    'G2:.5 D3 B2 D3 G2 D3 B2 D3 | C3:.5 G3 E3 G3 C3:2'},

{id:'w12d',world:12,title:'Sonatina in C',sub:'Muzio Clementi · Op. 36 No. 1',bpm:120,ts:[4,4],key:'C',
 skills:['readT','readB','hands','chords','tempo'],tags:['traditional','classical'],
 note:'The first “real” classical piece most piano students are given. Crisp, articulate, no pedal.',
 rh:'C5:1 E5:.5 G5 C6:1 B5:.5 A5 | G5:1 F5 E5:.5 D5 C5:.5 B4 | '+
    'C5:1 E5 G5:2 | F5:.5 E5 D5 C5 B4:1 C5 | '+
    'D5:1 F5:.5 A5 G5:1 F5:.5 E5 | D5:1 C5 B4:.5 C5 D5:.5 E5 | '+
    'C5:1 E5 D5:.5 C5 B4:.5 A4 | G4:2 C5:2',
 lh:'C3+E3+G3:2 C3+E3+G3:2 | G2+D3+F3:2 G2+D3+F3:2 | '+
    'C3+E3+G3:2 C3+E3+G3:2 | G2+D3+F3:2 G2+D3+F3:2 | '+
    'F2+A2+C3:2 F2+A2+C3:2 | G2+B2+D3:2 G2+B2+D3:2 | '+
    'C3+E3+G3:2 G2+B2+D3:2 | C3+E3+G3:2 C3+E3+G3:2'},

{id:'w12e',world:12,title:'Für Elise',sub:'Beethoven · WoO 59, main theme',bpm:84,ts:[6,8],key:'Am',
 skills:['readT','readB','hands','keys','chords'],tags:['traditional','classical'],
 note:'The full A section, played twice as Beethoven wrote it. Keep the left hand feather-light under the melody.',
 rh:'E5:.5 D#5 | E5:.5 D#5 E5 B4 D5 C5 | A4:1 r:.5 C4 E4 A4 | '+
    'B4:1 r:.5 E4 G#4 B4 | C5:1 r:.5 E4 E5 D#5 | '+
    'E5:.5 D#5 E5 B4 D5 C5 | A4:1 r:.5 C4 E4 A4 | '+
    'B4:1 r:.5 E4 C5 B4 | A4:1 r:.5 B4 C5 D5 | '+
    'E5:1 r:.5 G4 F5 E5 | D5:1 r:.5 F4 E5 D5 | '+
    'C5:1 r:.5 E4 D5 C5 | B4:1 r:.5 E4 E5 r:.5 | '+
    'E5:.5 E6 r E5 D#5 E5 | D#5:.5 E5 D#5 E5 B4 D5 | '+
    'C5:1 r:.5 C4 E4 A4 | B4:1 r:.5 E4 G#4 B4 | '+
    'C5:1 r:.5 E4 E5 D#5 | E5:.5 D#5 E5 B4 D5 C5 | '+
    'A4:1 r:.5 C4 E4 A4 | B4:1 r:.5 E4 C5 B4 | A4:3',
 lh:'r:1 | r:3 | A2:.5 E3 A3 r:1.5 | E2:.5 E3 G#3 r:1.5 | '+
    'A2:.5 E3 A3 r:1.5 | r:3 | A2:.5 E3 A3 r:1.5 | '+
    'E2:.5 E3 G#3 r:1.5 | A2:.5 E3 A3 r:1.5 | '+
    'C3:.5 G3 C4 r:1.5 | G2:.5 G3 B3 r:1.5 | '+
    'A2:.5 E3 A3 r:1.5 | E2:.5 E3 G#3 r:1.5 | '+
    'r:3 | r:3 | '+
    'A2:.5 E3 A3 r:1.5 | E2:.5 E3 G#3 r:1.5 | '+
    'A2:.5 E3 A3 r:1.5 | r:3 | '+
    'A2:.5 E3 A3 r:1.5 | E2:.5 E3 G#3 r:1.5 | A2:3'},

{id:'w12f',world:12,title:'Moonlight Sonata',sub:'Beethoven · Op. 27 No. 2, 1st movement',bpm:56,ts:[12,8],key:'C#m',
 skills:['readT','readB','hands','keys','chords'],tags:['traditional','classical'],
 note:'Four sharps and endless triplets. Play the triplets absolutely evenly and let the melody float above them.',
 rh:'G#3:.5 C#4 E4 G#3 C#4 E4 G#3 C#4 E4 G#3 C#4 E4 | '+
    'G#3:.5 C#4 E4 G#3 C#4 E4 A3 C#4 E4 A3 C#4 E4 | '+
    'A3:.5 D4 F#4 A3 D4 F#4 G#3 B#3 F#4 G#3 B#3 F#4 | '+
    'G#3:.5 C#4 E4 G#3 C#4 E4 G#3 C#4 D#4 F#3 A#3 D#4 | '+
    'G#3:.5 C#4 E4 G#3 C#4 E4 G#3 C#4 E4 G#3 C#4 E4 | '+
    'G#3:.5 C#4 E4 G#3 C#4 E4 A3 C#4 E4 A3 C#4 E4',
 lh:'C#2+C#3:6 | B1+B2:6 | A1+A2:3 F#1+F#2:3 | G#1+G#2:6 | '+
    'C#2+C#3:6 | B1+B2:6'},

{id:'w12g',world:12,title:'Gymnopédie No. 1',sub:'Erik Satie, 1888',bpm:66,ts:[3,4],key:'G',
 skills:['readT','readB','hands','chords'],tags:['traditional','classical'],
 note:'Satie asked for it to be played “slowly and sorrowfully”. Do not rush a single bar. The pedal stays down through each chord.',
 rh:'r:3 | r:3 | r:3 | r:3 | '+
    'F#5:3 | A5:1.5 G5:.5 F#5:1 | C#5:3 | D5:3 | '+
    'F#5:3 | A5:1.5 G5:.5 F#5:1 | E5:3 | F#5:3 | '+
    'B5:3 | A5:1.5 G5:.5 F#5:1 | E5:3 | D5:3',
 lh:'G2:1 D3+F#3+B3:1 D3+F#3+B3:1 | D2:1 D3+F#3+A3:1 D3+F#3+A3:1 | '+
    'G2:1 D3+F#3+B3:1 D3+F#3+B3:1 | D2:1 D3+F#3+A3:1 D3+F#3+A3:1 | '+
    'G2:1 D3+F#3+B3:1 D3+F#3+B3:1 | D2:1 D3+F#3+A3:1 D3+F#3+A3:1 | '+
    'G2:1 D3+F#3+B3:1 D3+F#3+B3:1 | D2:1 D3+F#3+A3:1 D3+F#3+A3:1 | '+
    'G2:1 D3+F#3+B3:1 D3+F#3+B3:1 | D2:1 D3+F#3+A3:1 D3+F#3+A3:1 | '+
    'G2:1 D3+F#3+B3:1 D3+F#3+B3:1 | D2:1 D3+F#3+A3:1 D3+F#3+A3:1 | '+
    'G2:1 D3+F#3+B3:1 D3+F#3+B3:1 | D2:1 D3+F#3+A3:1 D3+F#3+A3:1 | '+
    'G2:1 D3+F#3+B3:1 D3+F#3+B3:1 | D2:1 D3+F#3+A3:1 D3+F#3+A3:1'},

{id:'w12h',world:12,title:'Prelude in A major',sub:'Chopin · Op. 28 No. 7',bpm:96,ts:[3,4],key:'A',
 skills:['readT','readB','hands','keys','chords'],tags:['traditional','classical'],
 note:'Sixteen bars and it is over — Chopin’s shortest prelude. A mazurka in miniature: lean on beat two.',
 rh:'r:2 C#5:.5 D#5 | E5:1.5 C#5:.5 E5:1 | A5:2 r:.5 C#5:.5 | D#5:1.5 C#5:.5 E5:1 | '+
    'A5:2 r:.5 C#5:.5 | D#5:1.5 C#5:.5 E5:1 | A5:2 r:.5 A5:.5 | B5:1.5 A5:.5 G#5:1 | '+
    'F#5:2 r:.5 C#5:.5 | D#5:1.5 C#5:.5 E5:1 | A5:2 r:.5 C#5:.5 | D#5:1.5 F#5:.5 E5:1 | '+
    'D#5:1 C#5 B4 | A4:2 r:1',
 lh:'r:3 | A2:1 C#3+E3+A3 C#3+E3+A3 | A2:1 C#3+E3+A3 C#3+E3+A3 | '+
    'B2:1 D#3+F#3+B3 D#3+F#3+B3 | E2:1 E3+G#3+B3 E3+G#3+B3 | '+
    'A2:1 C#3+E3+A3 C#3+E3+A3 | A2:1 C#3+E3+A3 C#3+E3+A3 | '+
    'E2:1 E3+G#3+B3 E3+G#3+B3 | '+
    'B2:1 D#3+F#3+B3 D#3+F#3+B3 | E2:1 E3+G#3+B3 E3+G#3+B3 | '+
    'A2:1 C#3+E3+A3 C#3+E3+A3 | B2:1 D#3+F#3+B3 D#3+F#3+B3 | '+
    'E2:1 E3+G#3+B3 E3+G#3+B3 | A2:1 C#3+E3+A3 A2:1'},

{id:'w12i',world:12,title:'Morning Mood',sub:'Edvard Grieg · Peer Gynt, 1875',bpm:80,ts:[6,8],key:'C',
 skills:['readT','readB','hands','ear'],tags:['traditional','classical'],
 note:'Pure pentatonic — five notes, no semitones anywhere. Grieg is painting a sunrise over a Norwegian fjord.',
 rh:'G5:.5 F5 D5 C5 D5 F5 | G5:.5 F5 D5 C5 D5 F5 | '+
    'G5:.5 A5 G5 F5 D5 C5 | D5:1.5 F5:1.5 | '+
    'G5:.5 F5 D5 C5 D5 F5 | G5:.5 F5 D5 C5 D5 F5 | '+
    'G5:.5 A5 G5 F5 D5 C5 | C5:3',
 lh:'C3+E3+G3:3 | C3+E3+G3:3 | F2+A2+C3:1.5 C3+E3+G3:1.5 | G2+B2+D3:1.5 C3+E3+G3:1.5 | '+
    'C3+E3+G3:3 | C3+E3+G3:3 | F2+A2+C3:1.5 G2+B2+D3:1.5 | C3+E3+G3:3'},

{id:'w12j',world:12,title:'Swan Lake',sub:'Tchaikovsky · Op. 20, 1876',bpm:76,ts:[4,4],key:'Am',
 skills:['readT','readB','hands','chords'],tags:['traditional','classical'],
 note:'The swan theme. Simplified arrangement — Tchaikovsky scored it for oboe over shivering strings.',
 rh:'A4:2 B4:1 C5 | D5:2 E5:2 | F5:2 E5:1 D5 | C5:4 | '+
    'A4:2 B4:1 C5 | D5:2 E5:2 | F5:1 E5 D5 C5 | B4:2 A4:2 | '+
    'E5:2 F5:1 E5 | D5:2 C5:2 | B4:2 A4:1 G#4 | A4:4',
 lh:'A2+E3:4 | A2+E3:4 | D3+A3:4 | E2+B2:4 | '+
    'A2+E3:4 | A2+E3:4 | D3+A3:2 E3+B3:2 | A2+E3:4 | '+
    'A2+E3:4 | F2+C3:4 | E2+B2:4 | A2+E3:4'},

{id:'w12k',world:12,title:'Air',sub:'J. S. Bach · Orchestral Suite No. 3, BWV 1068',bpm:60,ts:[4,4],key:'D',
 skills:['readT','readB','hands','keys'],tags:['traditional','classical'],
 note:'The “Air on the G String”. One of the longest melodic lines in music — try to play a whole phrase in one breath.',
 rh:'F#5:2 F#5:1.5 G5:.5 | A5:2 A5:1.5 B5:.5 | '+
    'C#6:1 B5:.5 A5 G5:1 F#5:.5 E5 | D5:2 F#5:2 | '+
    'A5:2 A5:1.5 G5:.5 | F#5:2 E5:1 D5 | '+
    'C#5:1 D5:.5 E5 F#5:1 G5:.5 A5 | D5:4',
 lh:'D2:1 A2 D3 A2 | D2:1 A2 D3 A2 | '+
    'D2:1 A2 D3 A2 | D2:1 A2 D3 A2 | '+
    'D2:1 A2 D3 A2 | A1:1 E2 A2 E2 | '+
    'A1:1 E2 A2 E2 | D2:1 A2 D3:2'},

{id:'w12l',world:12,title:'Conservatory Test',sub:'World 12 test',bpm:104,ts:[4,4],key:'C',
 skills:['readT','readB','hands','chords','tempo','keys'],tags:['original','classical'],
 note:'Written in Classical style: an Alberti bass, a singing theme, a scale run and a cadence. Everything World 12 taught you.',
 rh:'C5:1 E5 G5:.5 F5 E5 D5 | C5:1 D5 E5:2 | '+
    'D5:.5 E5 F5 G5 A5 G5 F5 E5 | D5:2 r:2 | '+
    'E5:1 G5 C6:.5 B5 A5 G5 | F5:1 E5 D5:2 | '+
    'C6:.5 B5 A5 G5 F5 E5 D5 C5 | B4:1 D5 C5:2',
 lh:'C3:.5 G3 E3 G3 C3 G3 E3 G3 | G2:.5 D3 B2 D3 C3 G3 E3 G3 | '+
    'G2:.5 D3 B2 D3 G2 D3 B2 D3 | G2:.5 D3 B2 D3 G2:2 | '+
    'C3:.5 G3 E3 G3 C3 G3 E3 G3 | F2:.5 C3 A2 C3 G2 D3 B2 D3 | '+
    'C3:.5 G3 E3 G3 F2 C3 A2 C3 | G2:.5 D3 B2 D3 C3:2'},

/* ===================== WORLD 13 — Virtuoso Vault =========================
   Long, fast and genuinely difficult. Use Practice Loop and Turtle speed.   */
{id:'w13a',world:13,title:'The Entertainer',sub:'Scott Joplin, 1902 · first strain',bpm:92,ts:[4,4],key:'C',
 skills:['readT','readB','hands','rhythm','tempo','chords'],tags:['traditional','classical'],
 note:'Classic ragtime. The right hand syncopates against a strict left hand — never let the left hand bend to the right.',
 rh:'D5:.5 E5 C5 | E5:1 C5 E5:2 | C5:.5 D5 E5 C5 D5 E5 C5 D5 | '+
    'E5:.5 C5 D5 E5 C5:1 r:.5 G4:.5 | A4 G4 A4 C5 D5:1 r:.5 A4:.5 | '+
    'B4 A4 B4 D5 C5:1 r:.5 C5:.5 | D5 E5 C5 D5 E5:1 C5:1 | '+
    'D5:.5 E5 C5 E5:1 C5 E5:.5 | '+
    'C5:.5 D5 E5 C5 D5 E5 C5 D5 | E5:.5 C5 D5 E5 C5:1 r:.5 G4:.5 | '+
    'A4 G4 A4 C5 D5:1 r:.5 A4:.5 | B4 A4 B4 D5 C5:1 r:.5 C5:.5 | '+
    'D5 E5 C5 D5 E5:.5 D5 C5 E5 | C5:2 r:2',
 lh:'r:1.5 | C3+E3+G3:2 r:2 | C3:1 C3+E3+G3 G2:1 C3+E3+G3 | '+
    'C3:1 C3+E3+G3 G2:1 C3+E3+G3:.5 r:.5 | '+
    'C3:1 C3+E3+G3 G2:1 C3+E3+G3:.5 r:.5 | '+
    'C3:1 C3+E3+G3 G2:1 C3+E3+G3:.5 r:.5 | '+
    'C3:1 C3+E3+G3 C3:1 C3+E3+G3 | G2:1 G3+B3+D4 G2:1 G3+B3+D4:.5 r:.5 | '+
    'C3:1 C3+E3+G3 G2:1 C3+E3+G3 | '+
    'C3:1 C3+E3+G3 G2:1 C3+E3+G3:.5 r:.5 | '+
    'F2:1 F3+A3+C4 C3:1 F3+A3+C4:.5 r:.5 | '+
    'G2:1 G3+B3+D4 D3:1 G3+B3+D4:.5 r:.5 | '+
    'C3:1 C3+E3+G3 G2:1 G3+B3+D4 | C3:2 C3+E3+G3:2'},

{id:'w13b',world:13,title:'Solfeggietto',sub:'C. P. E. Bach · H. 220, 1766',bpm:104,ts:[4,4],key:'Cm',
 skills:['readT','readB','hands','tempo','keys'],tags:['traditional','classical'],
 note:'A single line thrown between the hands at speed. Three flats. This is the piece that builds evenness.',
 rh:'r:2 Eb5:.25 D5 C5 B4 C5 G4 Eb4 C4 | '+
    'r:2 F5:.25 Eb5 D5 C5 D5 Ab4 F4 D4 | '+
    'r:2 G5:.25 F5 Eb5 D5 Eb5 Bb4 G4 Eb4 | '+
    'r:2 Ab5:.25 G5 F5 Eb5 F5 C5 Ab4 F4 | '+
    'G5:.25 F5 Eb5 D5 C5 B4 C5 D5 Eb5 D5 C5 B4 C5 G4 Eb4 C4 | '+
    'C5:2 r:2',
 lh:'C3:.25 Eb3 G3 C4 Eb4 D4 C4 B3 r:2 | '+
    'D3:.25 F3 Ab3 D4 F4 Eb4 D4 C4 r:2 | '+
    'Eb3:.25 G3 Bb3 Eb4 G4 F4 Eb4 D4 r:2 | '+
    'F3:.25 Ab3 C4 F4 Ab4 G4 F4 Eb4 r:2 | '+
    'r:4 | C2+C3:2 r:2'},

{id:'w13c',world:13,title:'Rondo Alla Turca',sub:'W. A. Mozart · K. 331, 3rd movement',bpm:112,ts:[2,4],key:'Am',
 skills:['readT','readB','hands','tempo','chords'],tags:['traditional','classical'],
 note:'The “Turkish March”. Those four-note turns must be perfectly even at speed — build them at Turtle, one bar at a time.',
 rh:'A4:.25 B4 A4 G#4 A4:.5 C5 | C5:.25 D5 C5 B4 C5:.5 E5 | '+
    'E5:.25 F5 E5 D#5 E5:.5 B5 | A5:.25 G5 F5 E5 D5:.25 C5 B4 A4 | '+
    'A4:.25 B4 A4 G#4 A4:.5 C5 | C5:.25 D5 C5 B4 C5:.5 E5 | '+
    'E5:.25 F5 E5 D#5 E5:.5 B5 | A5:.25 G5 F5 E5 A5:.5 r | '+
    'C6:.5 B5 C6:.5 B5 | A5:.25 G5 F5 E5 D5:.25 C5 B4 A4 | '+
    'A4:.25 B4 A4 G#4 A4:.5 C5 | E5:.5 A5 A5:1',
 lh:'A2+E3:1 A2+E3:1 | A2+E3:1 A2+E3:1 | '+
    'E2+B2:1 E2+B2:1 | E2+B2:1 A2+E3:1 | '+
    'A2+E3:1 A2+E3:1 | A2+E3:1 A2+E3:1 | '+
    'E2+B2:1 E2+B2:1 | A2+E3:1 r:1 | '+
    'r:2 | E2+B2:1 E2+B2:1 | '+
    'A2+E3:1 A2+E3:1 | A2+E3:1 A2+E3:1'},

{id:'w13d',world:13,title:'Invention No. 1 in C',sub:'J. S. Bach · BWV 772',bpm:88,ts:[4,4],key:'C',
 skills:['readT','readB','hands','tempo'],tags:['traditional','classical'],
 note:'Two independent voices, equal in importance. The hardest thing in this whole library: hearing both lines at once.',
 rh:'r:.5 C4:.25 D4 E4 F4 D4:.5 E4 C4:.5 G4 r:.5 | '+
    'r:.5 G4:.25 A4 B4 C5 A4:.5 B4 G4:.5 C5 r:.5 | '+
    'C5:.25 D5 C5 B4 C5 G4 A4 B4 C5:.5 D5 E5:.5 F5 | '+
    'E5:.25 D5 C5 B4 A4 G4 F4 E4 D4:.5 F4 E4:.5 C4 | '+
    'r:.5 D4:.25 E4 F4 G4 E4:.5 F4 D4:.5 A4 r:.5 | '+
    'r:.5 A4:.25 B4 C5 D5 B4:.5 C5 A4:.5 D5 r:.5 | '+
    'D5:.25 E5 D5 C5 B4 A4 G4 F4 E4:.5 G4 C5:.5 B4 | C5:2 r:2',
 lh:'r:4 | r:.5 C3:.25 D3 E3 F3 D3:.5 E3 C3:.5 G3 r:.5 | '+
    'r:.5 G3:.25 A3 B3 C4 A3:.5 B3 G3:.5 C4 r:.5 | '+
    'C4:.25 D4 C4 B3 C4 G3 A3 B3 C4:.5 E3 G3:.5 C3 | '+
    'r:.5 D3:.25 E3 F3 G3 E3:.5 F3 D3:.5 A3 r:.5 | '+
    'r:.5 A3:.25 B3 C4 D4 B3:.5 C4 A3:.5 D4 r:.5 | '+
    'G3:.25 F3 E3 D3 C3 B2 A2 G2 C3:.5 E3 G2:.5 C3 | C3:2 r:2'},

{id:'w13e',world:13,title:'Prelude in E minor',sub:'Chopin · Op. 28 No. 4',bpm:60,ts:[4,4],key:'Em',
 skills:['readT','readB','hands','chords','keys'],tags:['traditional','classical'],
 note:'The left hand is a slow chromatic descent — a chord on every single eighth note. The right hand barely moves. Devastating.',
 rh:'B4:2 B4:1.5 C5:.5 | B4:2 B4:1 A#4 | B4:2 B4:1.5 C5:.5 | B4:4 | '+
    'B4:2 C5:1.5 B4:.5 | A#4:2 B4:2 | G4:2 A4:1.5 G4:.5 | F#4:4',
 lh:'E2+G3+B3:.5 E2+G3+B3 E2+G3+B3 E2+G3+B3 E2+G3+B3 E2+G3+B3 E2+G3+B3 E2+G3+B3 | '+
    'E2+G3+A#3:.5 E2+G3+A#3 E2+F#3+A#3 E2+F#3+A#3 E2+F#3+B3 E2+F#3+B3 E2+G3+B3 E2+G3+B3 | '+
    'D#2+F#3+A3:.5 D#2+F#3+A3 D#2+F#3+A3 D#2+F#3+A3 D2+F#3+A3 D2+F#3+A3 D2+F3+A3 D2+F3+A3 | '+
    'C#2+E3+G3:.5 C#2+E3+G3 C#2+E3+G3 C#2+E3+G3 C2+E3+G3 C2+E3+G3 C2+E3+G3 C2+E3+G3 | '+
    'B1+D#3+F#3:.5 B1+D#3+F#3 B1+D3+F#3 B1+D3+F#3 B1+D3+G3 B1+D3+G3 B1+D3+G3 B1+D3+G3 | '+
    'A#1+C#3+F#3:.5 A#1+C#3+F#3 A#1+C#3+F#3 A#1+C#3+F#3 B1+D#3+F#3:2 | '+
    'G1+B2+D3:.5 G1+B2+D3 G1+B2+D3 G1+B2+D3 G1+B2+E3 G1+B2+E3 G1+B2+E3 G1+B2+E3 | '+
    'F#1+A#2+C#3:2 B1+D#3+F#3:2'},

{id:'w13f',world:13,title:'Waltz in A minor',sub:'Chopin · B. 150, posthumous',bpm:150,ts:[3,4],key:'Am',
 skills:['readT','readB','hands','chords','tempo'],tags:['traditional','classical'],
 note:'Chopin’s most approachable waltz. The left hand must be an absolutely reliable oom-pah-pah while the right hand sings freely.',
 rh:'r:2 E5:1 | A5:1.5 G5:.5 F5:1 | E5:1.5 D5:.5 C5:1 | B4:2 A4:1 | '+
    'A4:1.5 B4:.5 C5:1 | B4:2 E5:1 | A5:1.5 G5:.5 F5:1 | E5:3 | '+
    'r:2 E5:1 | A5:1.5 G5:.5 F5:1 | E5:1.5 D5:.5 C5:1 | B4:2 E5:1 | '+
    'D5:1.5 C5:.5 B4:1 | C5:1.5 B4:.5 A4:1 | G#4:2 B4:1 | A4:3',
 lh:'A2:1 A3+C4+E4 A3+C4+E4 | A2:1 A3+C4+E4 A3+C4+E4 | '+
    'E2:1 E3+G#3+B3 E3+G#3+B3 | E2:1 E3+G#3+B3 E3+G#3+B3 | '+
    'F2:1 F3+A3+C4 F3+A3+C4 | E2:1 E3+G#3+B3 E3+G#3+B3 | '+
    'A2:1 A3+C4+E4 A3+C4+E4 | A2:1 A3+C4+E4 A3+C4+E4 | '+
    'A2:1 A3+C4+E4 A3+C4+E4 | A2:1 A3+C4+E4 A3+C4+E4 | '+
    'E2:1 E3+G#3+B3 E3+G#3+B3 | E2:1 E3+G#3+B3 E3+G#3+B3 | '+
    'G2:1 G3+B3+D4 G3+B3+D4 | F2:1 F3+A3+C4 F3+A3+C4 | '+
    'E2:1 E3+G#3+B3 E3+G#3+B3 | A2:1 A3+C4+E4 A2:1'},

{id:'w13g',world:13,title:'Hungarian Dance No. 5',sub:'Johannes Brahms, 1869',bpm:126,ts:[2,4],key:'Fm',
 skills:['readT','readB','hands','tempo','rhythm','chords'],tags:['traditional','classical'],
 note:'Wild changes of tempo are part of the style — but learn it strictly in time first, then bend it.',
 rh:'F5:.5 F5 E5:.25 F5 G5:.5 | Ab5:.5 G5 F5:.25 G5 Ab5:.5 | '+
    'C6:.5 C6 B5:.25 C6 Db6:.5 | C6:1 F5 | '+
    'F5:.5 F5 E5:.25 F5 G5:.5 | Ab5:.5 G5 F5:.25 G5 Ab5:.5 | '+
    'C6:.25 Bb5 Ab5 G5 F5 E5 F5 G5 | F5:1 r | '+
    'C6:.5 C6 Bb5:.25 C6 Db6:.5 | Db6:.5 C6 Bb5:.25 C6 Db6:.5 | '+
    'Ab5:.25 G5 F5 E5 F5:.5 C5 | F5:1 r',
 lh:'F2+Ab2+C3:1 C3+F3+Ab3 | F2+Ab2+C3:1 C3+F3+Ab3 | '+
    'F2+Ab2+C3:1 C3+F3+Ab3 | C3:1 F2 | '+
    'F2+Ab2+C3:1 C3+F3+Ab3 | F2+Ab2+C3:1 C3+F3+Ab3 | '+
    'C3+E3+G3:1 C3+E3+G3 | F2+Ab2+C3:1 r | '+
    'F2+Ab2+C3:1 C3+F3+Ab3 | Bb2+Db3+F3:1 F3+Bb3+Db4 | '+
    'C3+E3+G3:1 C3+E3+G3 | F2+Ab2+C3:1 r'},

{id:'w13h',world:13,title:'Toccata in D minor',sub:'J. S. Bach · BWV 565, opening',bpm:80,ts:[4,4],key:'Dm',
 skills:['readT','readB','hands','tempo','keys'],tags:['traditional','classical'],
 note:'The most dramatic eight bars in Western music. Written for organ — play it as loudly as your piano allows.',
 rh:'A5:.25 G5 A5:2 r:1.5 | '+
    'G5:.25 F5 E5 D5 C#5 D5 E5:.5 r:.25 C#5 D5:.5 r:1 | '+
    'r:4 | D6:.25 C6 D6:2 r:1.5 | '+
    'C6:.25 Bb5 A5 G5 F5 G5 A5:.5 r:.25 F5 G5:.5 r:1 | '+
    'D5+F5+A5:4 | C#5+E5+A5:4 | D5+F5+A5:4',
 lh:'r:4 | r:4 | '+
    'A3:.25 G3 A3:2 r:1.5 | r:4 | '+
    'r:4 | D3+A3:4 | A2+E3:4 | D3+A3:4'},

{id:'w13i',world:13,title:'Gymnopédie No. 1 — Complete',sub:'Erik Satie, 1888',bpm:64,ts:[3,4],key:'G',
 skills:['readT','readB','hands','chords','tempo'],tags:['traditional','classical'],
 note:'Both halves, as Satie wrote them. Play with the pedal down through each bar and never once hurry.',
 rh:'r:3 | r:3 | r:3 | r:3 | '+
    'F#5:3 | A5:1.5 G5:.5 F#5:1 | C#5:3 | D5:3 | '+
    'F#5:3 | A5:1.5 G5:.5 F#5:1 | E5:3 | F#5:3 | '+
    'B5:3 | A5:1.5 G5:.5 F#5:1 | E5:3 | D5:3 | '+
    'A5:3 | B5:1.5 A5:.5 G5:1 | F#5:3 | E5:3 | '+
    'D5:3 | E5:1.5 D5:.5 C#5:1 | B4:3 | A4:3 | '+
    'C#5:3 | D5:1.5 C#5:.5 B4:1 | A4:3 | G4:3 | '+
    'B4:2 A4:1 | G4:1.5 F#4:.5 E4:1 | D4:3 | D4:3',
 lh:'G2:1 D3+F#3+B3:1 D3+F#3+B3:1 | D2:1 D3+F#3+A3:1 D3+F#3+A3:1 | '+
    'G2:1 D3+F#3+B3:1 D3+F#3+B3:1 | D2:1 D3+F#3+A3:1 D3+F#3+A3:1 | '+
    'G2:1 D3+F#3+B3:1 D3+F#3+B3:1 | D2:1 D3+F#3+A3:1 D3+F#3+A3:1 | '+
    'G2:1 D3+F#3+B3:1 D3+F#3+B3:1 | D2:1 D3+F#3+A3:1 D3+F#3+A3:1 | '+
    'G2:1 D3+F#3+B3:1 D3+F#3+B3:1 | D2:1 D3+F#3+A3:1 D3+F#3+A3:1 | '+
    'G2:1 D3+F#3+B3:1 D3+F#3+B3:1 | D2:1 D3+F#3+A3:1 D3+F#3+A3:1 | '+
    'G2:1 D3+F#3+B3:1 D3+F#3+B3:1 | D2:1 D3+F#3+A3:1 D3+F#3+A3:1 | '+
    'G2:1 D3+F#3+B3:1 D3+F#3+B3:1 | D2:1 D3+F#3+A3:1 D3+F#3+A3:1 | '+
    'D2:1 D3+F#3+A3:1 D3+F#3+A3:1 | G2:1 D3+F#3+B3:1 D3+F#3+B3:1 | '+
    'D2:1 D3+F#3+A3:1 D3+F#3+A3:1 | G2:1 D3+F#3+B3:1 D3+F#3+B3:1 | '+
    'G2:1 D3+G3+B3:1 D3+G3+B3:1 | C3:1 E3+G3+C4:1 E3+G3+C4:1 | '+
    'G2:1 D3+F#3+B3:1 D3+F#3+B3:1 | D2:1 D3+F#3+A3:1 D3+F#3+A3:1 | '+
    'A2:1 E3+A3+C#4:1 E3+A3+C#4:1 | D2:1 D3+F#3+A3:1 D3+F#3+A3:1 | '+
    'A2:1 E3+A3+C#4:1 E3+A3+C#4:1 | D2:1 D3+F#3+A3:1 D3+F#3+A3:1 | '+
    'G2:1 D3+G3+B3:1 D3+G3+B3:1 | C3:1 E3+G3+C4:1 E3+G3+C4:1 | '+
    'D2:1 D3+F#3+A3:1 D3+F#3+A3:1 | D2:1 D3+F#3+A3:1 D3+F#3+A3:1'},

{id:'w13j',world:13,title:'Moonlight Sonata — Extended',sub:'Beethoven · Op. 27 No. 2',bpm:54,ts:[12,8],key:'C#m',
 skills:['readT','readB','hands','chords','keys','tempo'],tags:['traditional','classical'],
 note:'Sixteen bars of unbroken triplets with a melody on top. This is an endurance piece — build it four bars at a time.',
 rh:'G#3:.5 C#4 E4 G#3 C#4 E4 G#3 C#4 E4 G#3 C#4 E4 | '+
    'G#3:.5 C#4 E4 G#3 C#4 E4 A3 C#4 E4 A3 C#4 E4 | '+
    'A3:.5 D4 F#4 A3 D4 F#4 G#3 B#3 F#4 G#3 B#3 F#4 | '+
    'G#3:.5 C#4 E4 G#3 C#4 E4 G#3 C#4 D#4 F#3 A#3 D#4 | '+
    'G#3:.5 C#4 G#4 G#3 C#4 G#4 G#3 C#4 G#4 G#3 C#4 G#4 | '+
    'G#3:.5 C#4 G#4 G#3 C#4 G#4 A3 C#4 A4 A3 C#4 A4 | '+
    'A3:.5 D4 A4 A3 D4 A4 G#3 B#3 G#4 G#3 B#3 G#4 | '+
    'G#3:.5 C#4 G#4 G#3 C#4 G#4 G#3 C#4 F#4 F#3 A#3 F#4 | '+
    'B2:.5 E3 G#3 B2 E3 G#3 B2 E3 G#3 B2 E3 G#3 | '+
    'C#3:.5 E3 A3 C#3 E3 A3 C#3 E3 A3 C#3 E3 A3 | '+
    'D3:.5 F#3 A3 D3 F#3 A3 D3 F#3 A3 D3 F#3 A3 | '+
    'B2:.5 D#3 F#3 B2 D#3 F#3 B2 D#3 F#3 B2 D#3 F#3 | '+
    'E3:.5 G#3 B3 E3 G#3 B3 E3 G#3 B3 E3 G#3 B3 | '+
    'C#3:.5 E3 G#3 C#3 E3 G#3 C#3 E3 G#3 C#3 E3 G#3',
 lh:'C#2+C#3:6 | B1+B2:6 | A1+A2:3 F#1+F#2:3 | G#1+G#2:6 | '+
    'C#2+C#3:6 | B1+B2:6 | A1+A2:3 F#1+F#2:3 | G#1+G#2:6 | '+
    'E2+E3:6 | A1+A2:6 | D2+D3:6 | G#1+G#2:6 | E2+E3:6 | C#2+C#3:6'},

{id:'w13k',world:13,title:'Pasillo Virtuoso',sub:'pasillo fiestero · original',bpm:168,ts:[3,4],key:'Am',
 skills:['latin','rhythm','tempo','hands','chords'],tags:['original','colombia'],
 note:'A Colombian showpiece: pasillo fiestero at full speed with a running right hand. Faster than La Gata Golosa, and just as Colombian.',
 rh:'E4:.25 F4 G4 A4 C5:.5 B4 A4:.5 G#4 | A4:.25 B4 C5 D5 E5:.5 D5 C5:.5 B4 | '+
    'A4:.25 B4 C5 E5 A5:.5 G5 F5:.5 E5 | D5:.5 C5 B4:.5 A4 E4:1 | '+
    'C5:.25 D5 E5 F5 G5:.5 F5 E5:.5 D5 | C5:.25 D5 E5 G5 C6:.5 B5 A5:.5 G5 | '+
    'F5:.25 E5 D5 C5 B4:.5 A4 G#4:.5 A4 | A4:2 A4:1 | '+
    'A5:.25 G5 F5 E5 D5 C5 B4 A4 G#4:.5 A4 | B4:.25 C5 D5 E5 F5 E5 D5 C5 B4:.5 C5 | '+
    'A4:.25 B4 C5 E5 A5:.5 G#5 A5:.5 E5 | A4:2 A4:1 | A4:3',
 lh:'A2:1 A3+C4+E4 A3+C4+E4 | A2:1 A3+C4+E4 A3+C4+E4 | '+
    'A2:1 A3+C4+E4 A3+C4+E4 | E2:1 E3+G#3+B3 E3+G#3+B3 | '+
    'C3:1 C4+E4+G4 C4+E4+G4 | C3:1 C4+E4+G4 C4+E4+G4 | '+
    'E2:1 E3+G#3+B3 E3+G#3+B3 | A2:1 A3+C4+E4 A3+C4+E4 | '+
    'D3:1 D4+F4+A4 D4+F4+A4 | E2:1 E3+G#3+B3 E3+G#3+B3 | '+
    'A2:1 A3+C4+E4 A3+C4+E4 | E2:1 E3+G#3+B3 E3+G#3+B3 | A2:3'},

{id:'w13l',world:13,title:'Gran Final',sub:'World 13 test · the whole journey',bpm:120,ts:[4,4],key:'C',
 skills:['readT','readB','hands','chords','tempo','rhythm','latin','keys'],tags:['original'],
 note:'Middle C, a Classical run, a ragtime bar, a cumbia bar and a big finish. Three stars on this and you are not a beginner any more.',
 rh:'C4:1 C4 C4:2 | C5:.5 B4 A4 G4 F4 E4 D4 C4 | '+
    'C5:.25 D5 E5 F5 G5 A5 B5 C6 B5 A5 G5 F5 E5 D5 C5 B4 | '+
    'C5:1 E5 G5:2 | '+
    'D5:.5 E5 C5 E5:1 C5 E5:.5 | '+
    'r:.5 A4:.5 D5:1 A4:.5 F4 D5:1 | '+
    'F5:.25 E5 D5 C5 Bb4 A4 G4 F4 E4:.5 F4 G4 A4 | '+
    'C6:.5 G5 E5 C5 G4 E4 C4:1 | '+
    'C4+E4+G4+C5:2 C4+E4+G4+C5:2',
 lh:'C3:2 C3:2 | C3:.5 G3 E3 G3 C3 G3 E3 G3 | '+
    'C3:1 G3 E3 G3 | C3:.5 G3 E3 G3 C3:2 | '+
    'C3:1 C3+E3+G3 G2:1 C3+E3+G3:.5 r:.5 | '+
    'D3:1 D4+F4+A4:.5 r:.5 A2:1 D4+F4+A4:.5 r:.5 | '+
    'Bb2:1 Bb3+D4+F4:.5 r:.5 F3:1 Bb3+D4+F4:.5 r:.5 | '+
    'G2:1 G3+B3+D4 C3:1 C4+E4+G4 | C2+C3:2 C2+C3:2'}
];
