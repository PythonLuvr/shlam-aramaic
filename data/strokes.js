// Visual stroke-order guides for Biblical Aramaic square script (220x220 canvas space)
// Each stroke has: d (SVG path), start [x, y] for numbered start dot, and audioKey for letter name.

window.ARAMAIC_STROKES = {
  'א': {
    audioKey: 'ltr_alef',
    strokes: [
      { d: 'M 72 62 L 148 158', start: [72, 62] },
      { d: 'M 146 66 Q 134 94 114 110', start: [146, 66] },
      { d: 'M 102 108 Q 78 128 74 158', start: [102, 108] }
    ]
  },
  'ב': {
    audioKey: 'snd_bet',
    strokes: [
      { d: 'M 66 68 L 138 68 Q 144 68 144 78 L 144 152', start: [66, 68] },
      { d: 'M 60 152 L 160 152', start: [60, 152] }
    ]
  },
  'ה': {
    audioKey: 'snd_he',
    strokes: [
      { d: 'M 64 70 L 146 70 L 146 156', start: [64, 70] },
      { d: 'M 74 96 L 74 156', start: [74, 96] }
    ]
  },
  'ו': {
    audioKey: 'snd_vav',
    strokes: [
      { d: 'M 100 68 L 116 68 L 116 158', start: [100, 68] }
    ]
  },
  'ח': {
    audioKey: 'snd_chet',
    strokes: [
      { d: 'M 66 70 L 148 70 L 148 156', start: [66, 70] },
      { d: 'M 74 70 L 74 156', start: [74, 70] }
    ]
  },
  'י': {
    audioKey: 'snd_yod',
    strokes: [
      { d: 'M 98 68 L 118 68 L 118 106', start: [98, 68] }
    ]
  },
  'ל': {
    audioKey: 'snd_lamed',
    strokes: [
      { d: 'M 86 38 L 86 80 L 142 80 Q 144 124 98 160', start: [86, 38] }
    ]
  },
  'מ': {
    audioKey: 'snd_mem',
    strokes: [
      { d: 'M 70 66 Q 112 58 146 74 L 146 154 L 84 154', start: [70, 66] },
      { d: 'M 74 86 L 74 146', start: [74, 86] }
    ]
  },
  'נ': {
    audioKey: 'snd_nun',
    strokes: [
      { d: 'M 96 68 L 122 68 L 122 152 L 84 152', start: [96, 68] }
    ]
  },
  'ע': {
    audioKey: 'ltr_ayin',
    strokes: [
      { d: 'M 70 68 Q 76 118 96 146', start: [70, 68] },
      { d: 'M 146 68 Q 142 126 114 148 L 68 156', start: [146, 68] }
    ]
  },
  'ש': {
    audioKey: 'snd_shin',
    strokes: [
      { d: 'M 66 68 Q 68 148 112 154 Q 152 148 154 68', start: [66, 68] },
      { d: 'M 110 70 Q 108 112 90 132', start: [110, 70] },
      { d: 'M 110 104 L 136 124', start: [110, 104] }
    ]
  },
  'ר': {
    audioKey: 'snd_resh',
    strokes: [
      { d: 'M 70 70 L 136 70 Q 146 70 146 84 L 146 156', start: [70, 70] }
    ]
  },
  'ת': {
    audioKey: 'snd_tav',
    strokes: [
      { d: 'M 72 70 L 148 70 L 148 156', start: [72, 70] },
      { d: 'M 80 70 L 80 144 Q 78 156 64 156', start: [80, 70] }
    ]
  }
};
