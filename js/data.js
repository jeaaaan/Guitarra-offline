// ===== DATOS DE GUITARRA OFFLINE =====

// Formato de acorde: frets = [cuerda6,5,4,3,2,1]  (0=al aire, x=no tocar, número=traste)
// fingers = dedos sugeridos (opcional, para mostrar)
const CHORDS = {
  "C":  { name: "C",  full: "Do mayor",   frets: ["x",3,2,0,1,0], fingers: "x-3-2-0-1-0", cat: "mayores", tip: "Uno de los primeros acordes. El dedo 1 en la 2ª cuerda, traste 1." },
  "D":  { name: "D",  full: "Re mayor",   frets: ["x","x",0,2,3,2], fingers: "x-x-0-1-3-2", cat: "mayores", tip: "Forma triangular. No toques las cuerdas 5 y 6." },
  "E":  { name: "E",  full: "Mi mayor",   frets: [0,2,2,1,0,0], fingers: "0-2-3-1-0-0", cat: "mayores", tip: "Acordes abiertos muy resonantes. Base de muchas canciones." },
  "F":  { name: "F",  full: "Fa mayor",   frets: [1,3,3,2,1,1], fingers: "1-3-4-2-1-1", cat: "mayores", tip: "Barre en el traste 1. Empieza practicando solo las 4 cuerdas agudas." },
  "G":  { name: "G",  full: "Sol mayor",  frets: [3,2,0,0,0,3], fingers: "2-1-0-0-0-3", cat: "mayores", tip: "Versión clásica. También se puede hacer con dedo 4 en la 1ª cuerda." },
  "A":  { name: "A",  full: "La mayor",   frets: ["x",0,2,2,2,0], fingers: "x-0-1-2-3-0", cat: "mayores", tip: "Tres dedos juntos en el traste 2. No toques la 6ª cuerda." },
  "B":  { name: "B",  full: "Si mayor",   frets: ["x",2,4,4,4,2], fingers: "x-1-2-3-4-1", cat: "mayores", tip: "Barre en traste 2. Más avanzado." },

  "Am": { name: "Am", full: "La menor",   frets: ["x",0,2,2,1,0], fingers: "x-0-2-3-1-0", cat: "menores", tip: "Muy similar a C. Solo cambia un dedo." },
  "Dm": { name: "Dm", full: "Re menor",   frets: ["x","x",0,2,3,1], fingers: "x-x-0-2-3-1", cat: "menores", tip: "Como D mayor pero el dedo 1 en la 1ª cuerda." },
  "Em": { name: "Em", full: "Mi menor",   frets: [0,2,2,0,0,0], fingers: "0-2-3-0-0-0", cat: "menores", tip: "¡El acorde más fácil! Solo dos dedos." },
  "Fm": { name: "Fm", full: "Fa menor",   frets: [1,3,3,1,1,1], fingers: "1-3-4-1-1-1", cat: "menores", tip: "Barre completo en traste 1." },
  "Gm": { name: "Gm", full: "Sol menor",  frets: [3,5,5,3,3,3], fingers: "1-3-4-1-1-1", cat: "menores", tip: "Barre en traste 3." },
  "Bm": { name: "Bm", full: "Si menor",   frets: ["x",2,4,4,3,2], fingers: "x-1-3-4-2-1", cat: "menores", tip: "Barre en traste 2 + dedos en 3 y 4." },
  "Cm": { name: "Cm", full: "Do menor",   frets: ["x",3,5,5,4,3], fingers: "x-1-3-4-2-1", cat: "menores", tip: "Barre en traste 3." },

  "C7": { name: "C7", full: "Do 7",      frets: ["x",3,2,3,1,0], fingers: "x-3-2-4-1-0", cat: "septimas", tip: "Añade color bluesy al C." },
  "D7": { name: "D7", full: "Re 7",      frets: ["x","x",0,2,1,2], fingers: "x-x-0-2-1-3", cat: "septimas", tip: "Muy usado en blues y folk." },
  "E7": { name: "E7", full: "Mi 7",      frets: [0,2,0,1,0,0], fingers: "0-2-0-1-0-0", cat: "septimas", tip: "Fácil desde E mayor." },
  "G7": { name: "G7", full: "Sol 7",     frets: [3,2,0,0,0,1], fingers: "3-2-0-0-0-1", cat: "septimas", tip: "Clásico en progresiones." },
  "A7": { name: "A7", full: "La 7",      frets: ["x",0,2,0,2,0], fingers: "x-0-2-0-3-0", cat: "septimas", tip: "Muy común." },
  "B7": { name: "B7", full: "Si 7",      frets: ["x",2,1,2,0,2], fingers: "x-2-1-3-0-4", cat: "septimas", tip: "Útil para blues en E." },

  "Cadd9": { name: "Cadd9", full: "Do add9", frets: ["x",3,2,0,3,0], fingers: "x-2-1-0-3-0", cat: "otros", tip: "Suena moderno y abierto." },
  "Dsus4": { name: "Dsus4", full: "Re sus4", frets: ["x","x",0,2,3,3], fingers: "x-x-0-1-2-3", cat: "otros", tip: "Tensión que resuelve a D." },
  "Asus4": { name: "Asus4", full: "La sus4", frets: ["x",0,2,2,3,0], fingers: "x-0-1-2-3-0", cat: "otros", tip: "Muy usado en rock." },
  "Fmaj7": { name: "Fmaj7", full: "Fa maj7", frets: ["x",3,3,2,1,0], fingers: "x-3-4-2-1-0", cat: "otros", tip: "Versión fácil sin barre." },
  "G/B":  { name: "G/B", full: "Sol/Si",   frets: ["x",2,0,0,0,3], fingers: "x-1-0-0-0-3", cat: "otros", tip: "Bajo alternativo de G." },
  "D/F#": { name: "D/F#", full: "Re/Fa#",  frets: [2,0,0,2,3,2], fingers: "1-0-0-2-4-3", cat: "otros", tip: "Bajo cromático hacia G o Em." }
};

const SONGS = [
  {
    id: "wonderwall",
    title: "Wonderwall",
    artist: "Oasis",
    level: "principiante",
    capo: 2,
    key: "Em (con cejilla 2 → F#m)",
    chords: ["Em", "G", "D", "A", "C"],
    strum: "↓ ↓↑ ↑↓↑  (patrón 8 corcheas)",
    body: `Em          G
Today is gonna be the day
         D                A
That they're gonna throw it back to you
Em              G
By now you should've somehow
         D                A
Realized what you gotta do
Em                    G
I don't believe that anybody
     D            A        C
Feels the way I do about you now

Em        G           D       A
Backbeat, the word is on the street
          Em            G
That the fire in your heart is out
         D                A
I'm sure you've heard it all before
         Em              G
But you never really had a doubt
         D            A        C
I don't believe that anybody feels
         D            A
The way I do about you now

C         D          Em
And all the roads we have to walk are winding
C         D             Em
And all the lights that lead us there are blinding
C         D
There are many things that I
        G     D     Em    D
Would like to say to you but I don't know how

C       Em    G
Because maybe
D           Em              C
You're gonna be the one that saves me
     Em    G
And after all
D         Em
You're my wonderwall`
  },
  {
    id: "let-it-be",
    title: "Let It Be",
    artist: "The Beatles",
    level: "principiante",
    capo: 0,
    key: "C",
    chords: ["C", "G", "Am", "F", "Em", "Dm"],
    strum: "↓ ↓↑ ↓↑↓↑  o arpegio suave",
    body: `C                G
When I find myself in times of trouble
Am              F
Mother Mary comes to me
C                 G              F   C/E  Dm  C
Speaking words of wisdom, let it be
C                 G
And in my hour of darkness
Am                 F
She is standing right in front of me
C                 G              F   C/E  Dm  C
Speaking words of wisdom, let it be

Am         G          F          C
Let it be, let it be, let it be, let it be
C                 G              F   C/E  Dm  C
Whisper words of wisdom, let it be`
  },
  {
    id: "horse-whisperer",
    title: "Horse With No Name",
    artist: "America",
    level: "principiante",
    capo: 0,
    key: "Em",
    chords: ["Em", "D6/9"],
    strum: "↓ ↓↑ ↓↑  (simple y constante)",
    body: `Em                D6/9
On the first part of the journey
Em                    D6/9
I was looking at all the life
Em                   D6/9
There were plants and birds and rocks and things
Em                    D6/9
There was sand and hills and rings

Em              D6/9
The first thing I met was a fly with a buzz
Em                   D6/9
And the sky with no clouds
Em                    D6/9
The heat was hot and the ground was dry
Em                   D6/9
But the air was full of sound

Em                    D6/9
I've been through the desert on a horse with no name
Em                    D6/9
It felt good to be out of the rain
Em                 D6/9
In the desert you can remember your name
Em                      D6/9
'Cause there ain't no one for to give you no pain`
  },
  {
    id: "zombie",
    title: "Zombie",
    artist: "The Cranberries",
    level: "principiante",
    capo: 0,
    key: "Em",
    chords: ["Em", "C", "G", "D"],
    strum: "↓↓↓↓  (potente) o ↓ ↓↑ ↑↓↑",
    body: `Em          C
Another head hangs lowly
G               D
Child is slowly taken
Em               C
And the violence caused such silence
G              D
Who are we mistaken?

Em                        C
But you see, it's not me, it's not my family
G                           D
In your head, in your head, they are fighting
Em                      C
With their tanks and their bombs
G                        D
And their bombs and their guns
Em                      C         G    D
In your head, in your head, they are crying

Em         C
In your head, in your head
G           D
Zombie, zombie, zombie
Em         C
In your head, in your head
G           D
Zombie, zombie, zombie`
  },
  {
    id: "riptide",
    title: "Riptide",
    artist: "Vance Joy",
    level: "principiante",
    capo: 1,
    key: "Am",
    chords: ["Am", "G", "C"],
    strum: "↓ ↓↑ ↑↓↑",
    body: `Am      G            C
I was scared of dentists and the dark
Am       G              C
I was scared of pretty girls and starting conversations
Am              G                C
Oh, all my friends are turning green
Am             G               C
You're the magician's assistant in their dreams

Am    G     C
Ooh, ooh, ooh
Am    G     C
Ooh, ooh and they come unstuck

Am         G            C
Lady, running down to the riptide
Am              G               C
Taken away to the dark side
Am         G            C
I wanna be your left hand man
Am              G               C
I love you when you're singing that song and
Am              G               C
I got a lump in my throat 'cause
Am              G               C
You're gonna sing the words wrong`
  },
  {
    id: "hallelujah",
    title: "Hallelujah",
    artist: "Leonard Cohen / Jeff Buckley",
    level: "intermedio",
    capo: 0,
    key: "C",
    chords: ["C", "Am", "F", "G", "Em"],
    strum: "Arpegio lento o ↓ ↓↑ ↓↑",
    body: `C                 Am
I heard there was a secret chord
C                    Am
That David played and it pleased the Lord
F                G               C        G
But you don't really care for music, do you?
C                  F               G
It goes like this, the fourth, the fifth
Am               F
The minor fall, the major lift
G               Em            Am
The baffled king composing Hallelujah

F           Am          F           C   G   C
Hallelujah, Hallelujah, Hallelujah, Hallelujah`
  },
  {
    id: "wish-you-were-here",
    title: "Wish You Were Here",
    artist: "Pink Floyd",
    level: "intermedio",
    capo: 0,
    key: "G",
    chords: ["Em", "G", "A", "D", "C"],
    strum: "Arpegio / fingerpicking intro",
    body: `Em                      G
So, so you think you can tell
A                         D
Heaven from hell
D                         C
Blue skies from pain
C                          G
Can you tell a green field
G                       D
From a cold steel rail?
D                        C
A smile from a veil?
C                     G
Do you think you can tell?

Em                       G
Did they get you to trade
A                    D
Your heroes for ghosts
D                      C
Hot ashes for trees
C                      G
Hot air for a cool breeze
G                      D
Cold comfort for change
D                          C
And did you exchange
C                        G
A walk-on part in the war
G                      D
For a lead role in a cage?`
  },
  {
    id: "knocking",
    title: "Knockin' on Heaven's Door",
    artist: "Bob Dylan",
    level: "principiante",
    capo: 0,
    key: "G",
    chords: ["G", "D", "Am", "C"],
    strum: "↓ ↓↑ ↑↓↑",
    body: `G            D           Am
Mama, take this badge off of me
G          D         C
I can't use it anymore
G              D                Am
It's gettin' dark, too dark to see
G               D              C
I feel I'm knockin' on heaven's door

G            D              Am
Knock, knock, knockin' on heaven's door
G            D              C
Knock, knock, knockin' on heaven's door
G            D              Am
Knock, knock, knockin' on heaven's door
G            D              C
Knock, knock, knockin' on heaven's door`
  },
  {
    id: "creep",
    title: "Creep",
    artist: "Radiohead",
    level: "principiante",
    capo: 0,
    key: "G",
    chords: ["G", "B", "C", "Cm"],
    strum: "↓ ↓ ↓ ↓  (potente en estribillo)",
    body: `G                B
When you were here before
C                Cm
Couldn't look you in the eye
G              B
You're just like an angel
C                 Cm
Your skin makes me cry

G              B
You float like a feather
C               Cm
In a beautiful world
G              B
I wish I was special
C               Cm
You're so fuckin' special

G      B
But I'm a creep
C         Cm
I'm a weirdo
G                    B
What the hell am I doing here?
C               Cm
I don't belong here`
  },
  {
    id: "good-riddance",
    title: "Good Riddance (Time of Your Life)",
    artist: "Green Day",
    level: "principiante",
    capo: 0,
    key: "G",
    chords: ["G", "C", "D", "Em"],
    strum: "↓ ↓↑ ↑↓↑  o arpegio",
    body: `G                       C
Another turning point, a fork stuck in the road
G                          C
Time grabs you by the wrist, directs you where to go
Em          D          C            G
So make the best of this test and don't ask why
Em         D           C              G
It's not a question but a lesson learned in time

Em               G              Em            G
It's something unpredictable but in the end it's right
Em            D              G
I hope you had the time of your life`
  },
  {
    id: "house-rising-sun",
    title: "House of the Rising Sun",
    artist: "The Animals",
    level: "intermedio",
    capo: 0,
    key: "Am",
    chords: ["Am", "C", "D", "F", "E"],
    strum: "Arpegio o ↓ ↓↑ ↓↑",
    body: `Am    C       D      F
There is a house in New Orleans
Am       C      E
They call the Rising Sun
Am       C       D           F
And it's been the ruin of many a poor boy
Am      E      Am
And God, I know I'm one

Am     C     D      F
My mother was a tailor
Am      C       E
She sewed my new blue jeans
Am     C     D         F
My father was a gamblin' man
Am      E      Am
Down in New Orleans`
  },
  {
    id: "stand-by-me",
    title: "Stand By Me",
    artist: "Ben E. King",
    level: "principiante",
    capo: 0,
    key: "G",
    chords: ["G", "Em", "C", "D"],
    strum: "↓ ↓↑ ↑↓↑",
    body: `G
When the night has come
Em
And the land is dark
C                D           G
And the moon is the only light we'll see
G
No I won't be afraid
Em
No I won't be afraid
C              D              G
Just as long as you stand, stand by me

G
So darling, darling stand by me
Em
Oh stand by me
C         D           G
Oh stand, stand by me, stand by me`
  },
  {
    id: "perfect",
    title: "Perfect",
    artist: "Ed Sheeran",
    level: "intermedio",
    capo: 0,
    key: "G",
    chords: ["G", "Em", "C", "D"],
    strum: "↓ ↓↑ ↑↓↑  (suave)",
    body: `G
I found a love for me
Em
Darling, just dive right in and follow my lead
C
Well, I found a girl, beautiful and sweet
D
Oh, I never knew you were the someone waiting for me

G
'Cause we were just kids when we fell in love
Em
Not knowing what it was
C                          D                G
I will not give you up this time
G
But darling, just kiss me slow
Em
Your heart is all I own
C                     D
And in your eyes, you're holding mine

Em      C          G         D
Baby, I'm dancing in the dark
Em         C           G         D
With you between my arms
Em      C            G         D
Barefoot on the grass
Em         C         D
Listening to our favourite song`
  },
  {
    id: "imagine",
    title: "Imagine",
    artist: "John Lennon",
    level: "principiante",
    capo: 0,
    key: "C",
    chords: ["C", "F", "Am", "Dm", "G"],
    strum: "↓ ↓↑ ↓↑  o arpegio",
    body: `C                F
Imagine there's no heaven
C                F
It's easy if you try
C                F
No hell below us
C                F
Above us only sky
F        Am      Dm         F
Imagine all the people
G
Living for today

C                F
Imagine there's no countries
C                F
It isn't hard to do
C                   F
Nothing to kill or die for
C                F
And no religion too
F        Am      Dm         F
Imagine all the people
G
Living life in peace

F          G          C         E7
You may say I'm a dreamer
F          G          C
But I'm not the only one
F             G         C         E7
I hope someday you'll join us
F          G          C
And the world will be as one`
  },
  {
    id: "sweet-home",
    title: "Sweet Home Alabama",
    artist: "Lynyrd Skynyrd",
    level: "principiante",
    capo: 0,
    key: "D",
    chords: ["D", "C", "G"],
    strum: "↓ ↓↑ ↑↓↑  (rock)",
    body: `D                 C       G
Big wheels keep on turning
D                    C         G
Carry me home to see my kin
D                  C       G
Singing songs about the Southland
D                      C         G
I miss Alabamy once again and I think it's a sin

D
Well I heard Mister Young sing about her
C              G
Well I heard ole Neil put her down
D
Well I hope Neil Young will remember
C                 G
A Southern man don't need him around anyhow

D        C        G
Sweet home Alabama
D              C         G
Where the skies are so blue
D        C        G
Sweet home Alabama
D              C         G
Lord, I'm coming home to you`
  }
];

// Nota: D6/9 se puede tocar como Dxx000 o similar; para simplicidad en app usamos D
// Ajustamos referencias
SONGS.forEach(s => {
  if (s.chords.includes("D6/9")) {
    s.chords = s.chords.map(c => c === "D6/9" ? "D" : c);
    s.body = s.body.replace(/D6\/9/g, "D");
  }
  if (s.chords.includes("C/E")) {
    s.chords = s.chords.filter(c => c !== "C/E");
  }
  if (s.chords.includes("E7") && !CHORDS["E7"]) {
    // already have E7
  }
});

const LESSONS = [
  {
    id: "postura",
    num: 1,
    title: "Postura y cómo sujetar la guitarra",
    summary: "La base de todo: cómo sentarte y sujetar el instrumento.",
    content: `
<h3>Postura sentado</h3>
<p>Siéntate en el borde de una silla (sin respaldo o con respaldo bajo). La pierna izquierda (si eres diestro) puede elevarse un poco con un banquito o apoyando el pie.</p>
<p>La guitarra descansa sobre el muslo derecho. El mástil debe quedar inclinado hacia arriba, no paralelo al suelo.</p>

<h3>Mano izquierda</h3>
<ul>
  <li>El pulgar va detrás del mástil, más o menos a la altura de los dedos 1-2.</li>
  <li>No agarres el mástil como un bate de béisbol.</li>
  <li>Los dedos se acercan a las cuerdas de forma perpendicular (curvados).</li>
  <li>Presiona lo más cerca posible del traste (justo detrás), no en medio.</li>
</ul>

<h3>Mano derecha</h3>
<p>Con púa: sujétala entre el pulgar y el índice, dejando asomar solo una puntita. El movimiento sale de la muñeca, no del brazo.</p>
<p>Con dedos (fingerstyle): pulgar para bordones, índice-medio-anular para las cuerdas agudas.</p>

<div class="tip"><strong>Consejo:</strong> Practica 10-15 minutos al día con buena postura. Más tiempo con mala postura refuerza malos hábitos.</div>
`
  },
  {
    id: "acordes-abiertos",
    num: 2,
    title: "Primeros acordes abiertos",
    summary: "Em, G, C, D, Am — los más usados al empezar.",
    content: `
<h3>Orden recomendado de aprendizaje</h3>
<p>1. <strong>Em</strong> — solo 2 dedos. El más fácil.</p>
<p>2. <strong>G</strong> y <strong>C</strong> — los dos más importantes en muchas canciones.</p>
<p>3. <strong>D</strong> y <strong>Am</strong> — completan el set básico.</p>
<p>4. Luego A, E, Dm...</p>

<div class="chords-row" id="lesson-chords-2"></div>

<h3>Cómo practicar cambios</h3>
<ul>
  <li>Cambia de un acorde a otro lo más lento que necesites, pero sin parar el ritmo.</li>
  <li>Cuenta 1-2-3-4 y cambia en el 1.</li>
  <li>Cuando salga limpio, acelera poco a poco.</li>
</ul>

<div class="tip"><strong>Meta:</strong> Poder cambiar Em → G → C → D → Em sin mirar la mano y con sonido limpio.</div>
`
  },
  {
    id: "rasgueo",
    num: 3,
    title: "Rasgueo básico",
    summary: "Patrones de strumming para acompañar canciones.",
    content: `
<h3>Símbolos</h3>
<p><strong>↓</strong> = golpe hacia abajo &nbsp;&nbsp; <strong>↑</strong> = golpe hacia arriba</p>

<h3>Patrón 1 — El más simple</h3>
<p class="strum-pattern">↓  ↓  ↓  ↓</p>
<p>Un golpe por tiempo. Ideal para empezar y para baladas lentas.</p>

<h3>Patrón 2 — El más usado</h3>
<p class="strum-pattern">↓  ↓↑  ↑↓↑</p>
<p>Cuenta: 1  2&  &4& &nbsp;&nbsp; (el 3 se “salta” a veces)</p>
<p>Este patrón funciona en Wonderwall, Riptide, Knockin' on Heaven's Door, etc.</p>

<h3>Consejos de rasgueo</h3>
<ul>
  <li>Relaja la muñeca. El movimiento es de muñeca, no de codo.</li>
  <li>La púa no debe clavarse: roza las cuerdas.</li>
  <li>Practica primero solo con la mano derecha (sin acordes).</li>
  <li>Luego añade un solo acorde y mantén el patrón.</li>
</ul>

<div class="tip"><strong>Ejercicio:</strong> 2 minutos solo ↓↓↓↓ con Em. Luego 2 minutos con el patrón ↓↓↑↑↓↑. Después cambia de acorde cada 4 compases.</div>
`
  },
  {
    id: "progresiones",
    num: 4,
    title: "Progresiones de acordes",
    summary: "Las secuencias que se repiten en miles de canciones.",
    content: `
<h3>Progresión I–V–vi–IV (la más famosa)</h3>
<p>En Do: <strong>C – G – Am – F</strong></p>
<p>En Sol: <strong>G – D – Em – C</strong></p>
<p>Aparece en: Let It Be, Perfect, Don't Stop Believin', y muchísimas más.</p>

<h3>Progresión vi–IV–I–V</h3>
<p>En Do: <strong>Am – F – C – G</strong></p>
<p>Muy usada en pop y rock moderno.</p>

<h3>Blues de 12 compases (simplificado)</h3>
<p>En La: <strong>A7 – D7 – E7</strong></p>
<p>Base del blues y del rock and roll.</p>

<div class="tip"><strong>Práctica:</strong> Elige una progresión, pon un metrónomo a 60-70 BPM y toca 4 compases de cada acorde. Cuando suene limpio, sube la velocidad.</div>
`
  },
  {
    id: "cejilla",
    num: 5,
    title: "Cejilla (capo) y transporte",
    summary: "Cómo usar el capo para tocar en otras tonalidades.",
    content: `
<h3>¿Qué es el capo?</h3>
<p>Es una pinza que se pone en un traste y “acorta” el mástil. Sube la tonalidad de todos los acordes abiertos.</p>

<h3>Ejemplo práctico</h3>
<p>Si pones capo en el <strong>traste 2</strong> y tocas la forma de <strong>Em</strong>, en realidad estás sonando <strong>F#m</strong>.</p>
<p>Por eso en Wonderwall (capo 2) usamos formas de Em, G, D, A... y suena más agudo.</p>

<h3>Ventajas</h3>
<ul>
  <li>Puedes usar acordes fáciles en canciones que están en tonalidades difíciles.</li>
  <li>Adapta la canción a tu voz.</li>
</ul>

<div class="tip"><strong>Consejo:</strong> Coloca el capo justo detrás del traste (no encima) y aprieta bien para que no zumben las cuerdas.</div>
`
  },
  {
    id: "practica",
    num: 6,
    title: "Cómo practicar con sentido",
    summary: "Rutina diaria para mejorar más rápido.",
    content: `
<h3>Rutina de 20-25 minutos</h3>
<ol>
  <li><strong>5 min</strong> — Calentamiento: cambios lentos entre 2-3 acordes.</li>
  <li><strong>5 min</strong> — Rasgueo solo con la mano derecha (sin acordes o con uno solo).</li>
  <li><strong>10 min</strong> — Una canción completa (o la parte que más te cueste).</li>
  <li><strong>5 min</strong> — Algo nuevo o repaso de lo de ayer.</li>
</ol>

<h3>Principios</h3>
<ul>
  <li>Mejor 15 minutos todos los días que 2 horas un solo día.</li>
  <li>Toca despacio y limpio antes de tocar rápido.</li>
  <li>Grábate de vez en cuando para oír cómo suenas realmente.</li>
  <li>Si un cambio no sale, aíslalo y repítelo 20 veces seguidas.</li>
</ul>

<div class="tip"><strong>Mentalidad:</strong> Los dedos duelen al principio. Es normal. En 1-2 semanas se forma callo y deja de doler. No abandones en la primera semana.</div>
`
  }
];
