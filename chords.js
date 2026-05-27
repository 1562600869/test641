const CHORD_DATABASE = [
  {
    name: 'C',
    fullName: 'C Major',
    positions: [
      { fret: 'x', finger: 0 },
      { fret: 3, finger: 3 },
      { fret: 2, finger: 2 },
      { fret: 0, finger: 0 },
      { fret: 1, finger: 1 },
      { fret: 0, finger: 0 }
    ],
    baseFret: 1
  },
  {
    name: 'G',
    fullName: 'G Major',
    positions: [
      { fret: 3, finger: 2 },
      { fret: 2, finger: 1 },
      { fret: 0, finger: 0 },
      { fret: 0, finger: 0 },
      { fret: 0, finger: 0 },
      { fret: 3, finger: 3 }
    ],
    baseFret: 1
  },
  {
    name: 'Am',
    fullName: 'A Minor',
    positions: [
      { fret: 'x', finger: 0 },
      { fret: 0, finger: 0 },
      { fret: 2, finger: 2 },
      { fret: 2, finger: 3 },
      { fret: 1, finger: 1 },
      { fret: 0, finger: 0 }
    ],
    baseFret: 1
  },
  {
    name: 'F',
    fullName: 'F Major',
    positions: [
      { fret: 1, finger: 1 },
      { fret: 3, finger: 3 },
      { fret: 3, finger: 4 },
      { fret: 2, finger: 2 },
      { fret: 1, finger: 1 },
      { fret: 1, finger: 1 }
    ],
    baseFret: 1
  },
  {
    name: 'Em',
    fullName: 'E Minor',
    positions: [
      { fret: 0, finger: 0 },
      { fret: 2, finger: 2 },
      { fret: 2, finger: 3 },
      { fret: 0, finger: 0 },
      { fret: 0, finger: 0 },
      { fret: 0, finger: 0 }
    ],
    baseFret: 1
  },
  {
    name: 'Dm',
    fullName: 'D Minor',
    positions: [
      { fret: 'x', finger: 0 },
      { fret: 'x', finger: 0 },
      { fret: 0, finger: 0 },
      { fret: 2, finger: 2 },
      { fret: 3, finger: 3 },
      { fret: 1, finger: 1 }
    ],
    baseFret: 1
  },
  {
    name: 'A',
    fullName: 'A Major',
    positions: [
      { fret: 'x', finger: 0 },
      { fret: 0, finger: 0 },
      { fret: 2, finger: 1 },
      { fret: 2, finger: 2 },
      { fret: 2, finger: 3 },
      { fret: 0, finger: 0 }
    ],
    baseFret: 1
  },
  {
    name: 'D',
    fullName: 'D Major',
    positions: [
      { fret: 'x', finger: 0 },
      { fret: 'x', finger: 0 },
      { fret: 0, finger: 0 },
      { fret: 2, finger: 1 },
      { fret: 3, finger: 3 },
      { fret: 2, finger: 2 }
    ],
    baseFret: 1
  },
  {
    name: 'E',
    fullName: 'E Major',
    positions: [
      { fret: 0, finger: 0 },
      { fret: 2, finger: 2 },
      { fret: 2, finger: 3 },
      { fret: 1, finger: 1 },
      { fret: 0, finger: 0 },
      { fret: 0, finger: 0 }
    ],
    baseFret: 1
  },
  {
    name: 'Bm',
    fullName: 'B Minor',
    positions: [
      { fret: 2, finger: 1 },
      { fret: 4, finger: 3 },
      { fret: 4, finger: 4 },
      { fret: 3, finger: 2 },
      { fret: 2, finger: 1 },
      { fret: 2, finger: 1 }
    ],
    baseFret: 1
  },
  {
    name: 'G7',
    fullName: 'G7',
    positions: [
      { fret: 3, finger: 1 },
      { fret: 2, finger: 2 },
      { fret: 0, finger: 0 },
      { fret: 0, finger: 0 },
      { fret: 0, finger: 0 },
      { fret: 1, finger: 1 }
    ],
    baseFret: 1
  },
  {
    name: 'C7',
    fullName: 'C7',
    positions: [
      { fret: 'x', finger: 0 },
      { fret: 3, finger: 3 },
      { fret: 2, finger: 2 },
      { fret: 3, finger: 4 },
      { fret: 1, finger: 1 },
      { fret: 0, finger: 0 }
    ],
    baseFret: 1
  },
  {
    name: 'D7',
    fullName: 'D7',
    positions: [
      { fret: 'x', finger: 0 },
      { fret: 'x', finger: 0 },
      { fret: 0, finger: 0 },
      { fret: 2, finger: 2 },
      { fret: 1, finger: 1 },
      { fret: 2, finger: 3 }
    ],
    baseFret: 1
  },
  {
    name: 'Am7',
    fullName: 'A Minor 7',
    positions: [
      { fret: 'x', finger: 0 },
      { fret: 0, finger: 0 },
      { fret: 2, finger: 2 },
      { fret: 0, finger: 0 },
      { fret: 1, finger: 1 },
      { fret: 0, finger: 0 }
    ],
    baseFret: 1
  },
  {
    name: 'Em7',
    fullName: 'E Minor 7',
    positions: [
      { fret: 0, finger: 0 },
      { fret: 2, finger: 2 },
      { fret: 0, finger: 0 },
      { fret: 0, finger: 0 },
      { fret: 0, finger: 0 },
      { fret: 0, finger: 0 }
    ],
    baseFret: 1
  },
  {
    name: 'Fmaj7',
    fullName: 'F Major 7',
    positions: [
      { fret: 'x', finger: 0 },
      { fret: 'x', finger: 0 },
      { fret: 3, finger: 3 },
      { fret: 2, finger: 2 },
      { fret: 1, finger: 1 },
      { fret: 0, finger: 0 }
    ],
    baseFret: 1
  },
  {
    name: 'Cmaj7',
    fullName: 'C Major 7',
    positions: [
      { fret: 'x', finger: 0 },
      { fret: 3, finger: 3 },
      { fret: 2, finger: 2 },
      { fret: 0, finger: 0 },
      { fret: 0, finger: 0 },
      { fret: 0, finger: 0 }
    ],
    baseFret: 1
  },
  {
    name: 'Asus2',
    fullName: 'A Sus2',
    positions: [
      { fret: 'x', finger: 0 },
      { fret: 0, finger: 0 },
      { fret: 2, finger: 2 },
      { fret: 2, finger: 3 },
      { fret: 0, finger: 0 },
      { fret: 0, finger: 0 }
    ],
    baseFret: 1
  },
  {
    name: 'Esus4',
    fullName: 'E Sus4',
    positions: [
      { fret: 0, finger: 0 },
      { fret: 2, finger: 2 },
      { fret: 2, finger: 3 },
      { fret: 2, finger: 4 },
      { fret: 0, finger: 0 },
      { fret: 0, finger: 0 }
    ],
    baseFret: 1
  },
  {
    name: 'B7',
    fullName: 'B7',
    positions: [
      { fret: 'x', finger: 0 },
      { fret: 2, finger: 2 },
      { fret: 1, finger: 1 },
      { fret: 2, finger: 3 },
      { fret: 0, finger: 0 },
      { fret: 2, finger: 4 }
    ],
    baseFret: 1
  },
  {
    name: 'A7',
    fullName: 'A7',
    positions: [
      { fret: 'x', finger: 0 },
      { fret: 0, finger: 0 },
      { fret: 2, finger: 1 },
      { fret: 0, finger: 0 },
      { fret: 2, finger: 3 },
      { fret: 0, finger: 0 }
    ],
    baseFret: 1
  },
  {
    name: 'E7',
    fullName: 'E7',
    positions: [
      { fret: 0, finger: 0 },
      { fret: 2, finger: 2 },
      { fret: 0, finger: 0 },
      { fret: 1, finger: 1 },
      { fret: 0, finger: 0 },
      { fret: 0, finger: 0 }
    ],
    baseFret: 1
  },
  {
    name: 'Dm7',
    fullName: 'D Minor 7',
    positions: [
      { fret: 'x', finger: 0 },
      { fret: 'x', finger: 0 },
      { fret: 0, finger: 0 },
      { fret: 2, finger: 2 },
      { fret: 1, finger: 1 },
      { fret: 1, finger: 1 }
    ],
    baseFret: 1
  },
  {
    name: 'Gmaj7',
    fullName: 'G Major 7',
    positions: [
      { fret: 3, finger: 2 },
      { fret: 2, finger: 1 },
      { fret: 0, finger: 0 },
      { fret: 0, finger: 0 },
      { fret: 0, finger: 0 },
      { fret: 2, finger: 3 }
    ],
    baseFret: 1
  }
];
