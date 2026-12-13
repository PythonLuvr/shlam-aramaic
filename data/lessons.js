// Shlam v9 — 8-Era Spiral Curriculum (33 Stones: New -> Practice -> New -> Era Milestone)
// 100% grounded in Bible_Aramaic_vpod.pdf (John Pappas), Franz Rosenthal,
// Masoretic Daniel (Leningrad Codex), and Peshitta.org / Dukhrana.com.

window.ARAMAIC_UNITS = [
  {
    id: 'unit-0',
    number: 0,
    title: 'Script, Writing & Typing',
    subtitle: 'Trace, recognize & type all 22 Biblical Aramaic letters',
    lessons: [
      {
        id: 'u0-l1',
        kind: 'new',
        title: 'Letters 1–6 (א ב ג ד ה ו)',
        subtitle: 'Trace & hear the first six letters',
        steps: [
          {
            type: 'rule',
            title: 'Right to Left · Tap to Hear',
            body: 'Big letters = consonants. Tiny marks underneath = vowels (a, e, i, o).',
            exampleScript: 'א  ב  ג  ד  ה  ו',
            examplePhonetic: 'א silent · ב v/b · ג g · ד d · ה h · ו w/o/u',
            source: 'Bible_Aramaic_vpod.pdf, pp. 4–5'
          },
          { type: 'trace', letter: 'א', name: 'Alef', sound: 'Silent — holds a vowel (a, e, i)', hint: 'No sound alone — add a vowel mark underneath.' },
          { type: 'trace', letter: 'ב', name: 'Bet', sound: '"v" (vine) · "b" with dot בּ', hint: 'No dot = "v". Dot inside = "b".' },
          { type: 'trace', letter: 'ה', name: 'He', sound: '"h" (hay)', hint: 'Roof + right leg, short detached left leg.' },
          { type: 'trace', letter: 'ו', name: 'Waw (Vav)', sound: '"w" (way) · or vowel "o / u"', hint: 'One short hook straight down.' },
          {
            type: 'match',
            prompt: 'Match each letter to its sound',
            pairs: [
              { id: 'alef', left: 'א', right: 'silent (holds a vowel)', soundKey: 'א' },
              { id: 'bet', left: 'ב', right: '"v" (or "b")', soundKey: 'ב' },
              { id: 'he', left: 'ה', right: '"h"', soundKey: 'ה' },
              { id: 'vav', left: 'ו', right: '"w" (or o/u)', soundKey: 'ו' }
            ]
          },
          {
            type: 'breakdown',
            title: 'Father',
            script: 'אַב',
            phonetic: 'AV',
            english: 'Father',
            audioKey: 'av',
            explanation: 'a + v = AV · Right to left',
            parts: [
              { char: 'אַ', sound: 'a', note: 'letter + "a" mark', key: 'א' },
              { char: 'ב', sound: 'v', note: 'no dot = "v"', key: 'ב' }
            ]
          },
          {
            type: 'type',
            prompt: 'Spell "Father" (AV)',
            english: 'Father',
            targetScript: 'אַב',
            targetConsonants: 'אב',
            phonetic: 'AV',
            audioKey: 'av',
            keys: ['א', 'ב', 'ג', 'ד', 'ה', 'ו']
          }
        ]
      },
      {
        id: 'u0-l2',
        kind: 'new',
        title: 'Letters 7–12 (ז ח ט י כ ל)',
        subtitle: 'Throat "ch", Yod, Kaf & Lamed',
        steps: [
          {
            type: 'rule',
            title: 'Throat "ch" & Tall "l"',
            body: 'ח = throat "ch" (Bach). ל = tall "l" (rises above the line).',
            exampleScript: 'ז  ח  ט  י  כ  ל',
            examplePhonetic: 'ז z · ח ch · ט t · י y/i · כ k · ל l',
            source: 'Bible_Aramaic_vpod.pdf, p. 4'
          },
          { type: 'trace', letter: 'ח', name: 'Chet', sound: '"ch" (Bach)', hint: 'Closed roof — both legs connect.' },
          { type: 'trace', letter: 'י', name: 'Yod', sound: '"y" (yes) · or vowel "i"', hint: 'Tiny letter near the top line.' },
          { type: 'trace', letter: 'ל', name: 'Lamed', sound: '"l" (lion)', hint: 'Tall neck rising above the top.' },
          {
            type: 'match',
            prompt: 'Match each letter to its sound',
            pairs: [
              { id: 'chet', left: 'ח', right: '"ch" (Bach)', soundKey: 'ח' },
              { id: 'yod', left: 'י', right: '"y" (or "i")', soundKey: 'י' },
              { id: 'lamed', left: 'ל', right: '"l"', soundKey: 'ל' },
              { id: 'zayin', left: 'ז', right: '"z"', soundKey: 'ז' }
            ]
          },
          {
            type: 'breakdown',
            title: 'God',
            script: 'אֱלָהָא',
            phonetic: 'e-la-HA',
            english: 'God / the God',
            audioKey: 'elaha',
            explanation: 'e + la + ha = e-la-HA · Last א is silent',
            parts: [
              { char: 'אֱ', sound: 'e', note: '"e" mark', key: 'א' },
              { char: 'לָ', sound: 'la', note: '"l" + "a"', key: 'ל' },
              { char: 'הָ', sound: 'ha', note: '"h" + "a"', key: 'ה' },
              { char: 'א', sound: '—', note: 'silent ending', key: 'א' }
            ]
          },
          {
            type: 'type',
            prompt: 'Spell "God" (e-la-HA)',
            english: 'God / the God',
            targetScript: 'אֱלָהָא',
            targetConsonants: 'אלהא',
            phonetic: 'e-la-HA',
            audioKey: 'elaha',
            keys: ['א', 'ל', 'ה', 'ח', 'י', 'ב']
          }
        ]
      },
      {
        id: 'u0-l3',
        kind: 'new',
        title: 'Letters 13–17 (מ נ ס ע פ)',
        subtitle: 'Mem, Nun, Ayin & final shapes',
        steps: [
          {
            type: 'rule',
            title: 'End-of-Word Shapes',
            body: 'Like a capital letter, except at the END of a word: מ ("m") closes into ם when it is the very last letter (like in עִם), and נ ("n") drops down into ן. Same sound — just a closing shape.',
            exampleScript: 'מ → ם  (עִם)   ·   נ → ן  (מִן)',
            examplePhonetic: 'מ/ם = "m" · נ/ן = "n" · ס = "s" · ע = silent · פ = "p/f"',
            source: 'Bible_Aramaic_vpod.pdf, p. 5'
          },
          { type: 'trace', letter: 'מ', name: 'Mem', sound: '"m" (start or middle of a word)', hint: 'When "m" is the LAST letter of a word, it closes into a box: ם.' },
          { type: 'trace', letter: 'נ', name: 'Nun', sound: '"n" (start or middle of a word)', hint: 'When "n" is the LAST letter of a word, it stretches down: ן.' },
          { type: 'trace', letter: 'ע', name: 'Ayin', sound: 'Silent — holds any vowel (just like א)', hint: 'No sound alone — the mark under it makes the vowel (like "i" in IM).' },
          {
            type: 'match',
            prompt: 'Match each letter to its sound',
            pairs: [
              { id: 'mem', left: 'מ', right: '"m"', soundKey: 'מ' },
              { id: 'fmem', left: 'ם', right: 'end-of-word "m"', soundKey: 'ם' },
              { id: 'nun', left: 'נ', right: '"n"', soundKey: 'נ' },
              { id: 'ayin', left: 'ע', right: 'silent (holds a vowel)', soundKey: 'ע' }
            ]
          },
          {
            type: 'breakdown',
            title: 'With',
            script: 'עִם',
            phonetic: 'IM',
            english: 'With',
            audioKey: 'im',
            explanation: 'i + m = IM · Right to left',
            parts: [
              { char: 'עִ', sound: 'i', note: '"i" dot underneath', key: 'ע' },
              { char: 'ם', sound: 'm', note: 'end-of-word "m"', key: 'ם' }
            ]
          },
          {
            type: 'type',
            prompt: 'Spell "With" (IM)',
            english: 'With',
            targetScript: 'עִם',
            targetConsonants: 'עם',
            phonetic: 'IM',
            audioKey: 'im',
            keys: ['ע', 'ם', 'מ', 'נ', 'ן', 'א']
          }
        ]
      },
      {
        id: 'u0-l4',
        kind: 'new',
        title: 'Letters 18–22 (צ ק ר שׁ ת)',
        subtitle: 'Shin, Resh, Qof, Tav & "Peace"',
        steps: [
          {
            type: 'rule',
            title: '"sh" vs. "s"',
            body: 'Dot right שׁ = "sh" (shine). Dot left שׂ = "s" (sin).',
            exampleScript: 'צ  ק  ר  שׁ  ת',
            examplePhonetic: 'צ ts · ק k · ר r · שׁ sh · ת t',
            source: 'Bible_Aramaic_vpod.pdf, p. 4'
          },
          { type: 'trace', letter: 'ש', name: 'Shin', sound: '"sh" (shine)', hint: 'U-frame + middle branch.' },
          { type: 'trace', letter: 'ר', name: 'Resh', sound: '"r" (run)', hint: 'One smooth curved corner.' },
          { type: 'trace', letter: 'ת', name: 'Tav', sound: '"t" (toy)', hint: 'Roof + right leg + left leg with tiny foot.' },
          {
            type: 'match',
            prompt: 'Match each letter to its sound',
            pairs: [
              { id: 'shin', left: 'שׁ', right: '"sh"', soundKey: 'ש' },
              { id: 'resh', left: 'ר', right: '"r"', soundKey: 'ר' },
              { id: 'tav', left: 'ת', right: '"t"', soundKey: 'ת' },
              { id: 'qof', left: 'ק', right: '"k"', soundKey: 'ק' }
            ]
          },
          {
            type: 'breakdown',
            title: 'Peace',
            script: 'שְׁלָם',
            phonetic: 'sh-LAM',
            english: 'Peace / well-being',
            audioKey: 'shlam',
            explanation: 'sh + la + m = sh-LAM · Right to left',
            parts: [
              { char: 'שְׁ', sound: 'sh', note: 'dot right = "sh"', key: 'ש' },
              { char: 'לָ', sound: 'la', note: '"l" + "a"', key: 'ל' },
              { char: 'ם', sound: 'm', note: 'end-of-word "m"', key: 'ם' }
            ]
          },
          {
            type: 'type',
            prompt: 'Spell "Peace" (sh-LAM)',
            english: 'Peace / well-being',
            targetScript: 'שְׁלָם',
            targetConsonants: 'שלם',
            phonetic: 'sh-LAM',
            audioKey: 'shlam',
            keys: ['ש', 'ל', 'ם', 'ר', 'ת', 'א']
          },
          {
            type: 'speak',
            prompt: 'Speak aloud',
            script: 'שְׁלָם',
            phonetic: 'sh-LAM',
            english: 'Peace.',
            audioKey: 'shlam'
          }
        ]
      },
      {
        id: 'u0-m',
        kind: 'milestone',
        title: 'Eden Recap & Script Check',
        subtitle: 'Review all 22 letters & your first words',
        steps: [
          {
            type: 'match',
            prompt: 'Match your first four words',
            pairs: [
              { id: 'av', left: 'אַב', right: 'Father', audioKey: 'av' },
              { id: 'elaha', left: 'אֱלָהָא', right: 'God', audioKey: 'elaha' },
              { id: 'im', left: 'עִם', right: 'With', audioKey: 'im' },
              { id: 'shlam', left: 'שְׁלָם', right: 'Peace', audioKey: 'shlam' }
            ]
          },
          {
            type: 'type',
            prompt: 'Write "Peace" from memory',
            english: 'Peace',
            targetScript: 'שְׁלָם',
            targetConsonants: 'שלם',
            phonetic: 'sh-LAM',
            audioKey: 'shlam',
            preferWrite: true,
            keys: ['ש', 'ל', 'ם', 'א', 'ה', 'ב']
          },
          {
            type: 'type',
            prompt: 'Spell "God" (e-la-HA) from memory',
            english: 'God / the God',
            targetScript: 'אֱלָהָא',
            targetConsonants: 'אלהא',
            phonetic: 'e-la-HA',
            audioKey: 'elaha',
            keys: ['א', 'ל', 'ה', 'ש', 'ם', 'ע']
          },
          {
            type: 'speak',
            prompt: 'Speak both words aloud to leave Eden',
            script: 'שְׁלָם · אֱלָהָא',
            phonetic: 'sh-LAM · e-la-HA',
            english: 'Peace · God.',
            audioKey: 'elaha'
          }
        ]
      }
    ]
  },
  {
    id: 'unit-1',
    number: 1,
    title: 'Addressing God',
    subtitle: 'Pronouns, core nouns & saying "my" and "Your"',
    lessons: [
      {
        id: 'u1-l1',
        kind: 'new',
        title: 'I, You, He & God',
        subtitle: 'Pronouns + the "-a" rule',
        steps: [
          {
            type: 'rule',
            title: 'How Aramaic says "the"',
            body: 'Instead of putting "the" in front of a word, Biblical Aramaic attaches an "-a" sound (א) to the END of the noun.',
            exampleScript: 'אֱלָהּ  ←  אֱלָהָא',
            examplePhonetic: 'e-LAH (God)  →  e-la-HA (the God)',
            source: 'Bible_Aramaic_vpod.pdf, Ch. 6 (Nouns)'
          },
          { type: 'intro', script: 'אֱלָהָא', phonetic: 'e-la-HA', english: 'God / the God', note: 'Emphatic state of אֱלָהּ (e-LAH).', audioKey: 'elaha' },
          { type: 'intro', script: 'אֲנָה', phonetic: 'a-NA', english: 'I', note: '1st-person pronoun (Ch. 3, p. 12).', audioKey: 'ana' },
          { type: 'intro', script: 'אַנְתָּה', phonetic: 'an-TA', english: 'You (masculine singular)', note: 'Used when addressing God directly (Ch. 3, p. 12).', audioKey: 'anta' },
          { type: 'intro', script: 'הוּא', phonetic: 'HU', english: 'He', note: 'Used in Daniel 2:22 and 6:26.', audioKey: 'hu' },
          {
            type: 'mcq',
            prompt: 'What does this mean?',
            script: 'אַנְתָּה',
            phonetic: 'an-TA',
            audioKey: 'anta',
            options: ['You (addressing God)', 'I', 'He', 'God'],
            answer: 'You (addressing God)'
          },
          {
            type: 'build',
            prompt: 'Build: "You are God"',
            hint: 'Aramaic needs no word for "are" — just "You" + "the God".',
            answerTokens: ['אַנְתָּה', 'אֱלָהָא'],
            pool: [
              { script: 'אַנְתָּה', phonetic: 'an-TA' },
              { script: 'אֱלָהָא', phonetic: 'e-la-HA' },
              { script: 'אֲנָה', phonetic: 'a-NA' },
              { script: 'הוּא', phonetic: 'HU' }
            ],
            fullScript: 'אַנְתָּה אֱלָהָא',
            fullPhonetic: 'an-TA e-la-HA',
            audioKey: 's_anta_elaha'
          },
          {
            type: 'speak',
            prompt: 'Speak this aloud',
            script: 'הוּא אֱלָהָא',
            phonetic: 'HU e-la-HA',
            english: 'He is God.',
            audioKey: 's_hu_elaha'
          }
        ]
      },
      {
        id: 'u1-l2',
        kind: 'new',
        title: 'Calling on God',
        subtitle: 'Abba, Lord, Heaven & Peace',
        steps: [
          { type: 'intro', script: 'אַבָּא', phonetic: 'ab-BA', english: 'Father (to God)', note: 'Mark 14:36 · Romans 8:15.', audioKey: 'abba' },
          { type: 'intro', script: 'מָרֵא', phonetic: 'ma-RE', english: 'Lord / Master', note: 'Daniel 2:47 · 5:23.', audioKey: 'mare' },
          { type: 'intro', script: 'שְׁמַיָּא', phonetic: 'sh-may-YA', english: 'Heaven / the heavens', note: 'Daniel 2:18.', audioKey: 'shmayya' },
          { type: 'intro', script: 'שְׁלָם', phonetic: 'sh-LAM', english: 'Peace / well-being', note: 'Daniel 4:1 · 6:26.', audioKey: 'shlam' },
          {
            type: 'type',
            prompt: 'Spell "Lord" (ma-RE)',
            english: 'Lord / Master',
            targetScript: 'מָרֵא',
            targetConsonants: 'מרא',
            phonetic: 'ma-RE',
            audioKey: 'mare',
            keys: ['מ', 'ר', 'א', 'ל', 'ש', 'ב']
          },
          {
            type: 'build',
            prompt: 'Build: "Lord of heaven"',
            hint: 'Put "Lord" followed by "heaven".',
            answerTokens: ['מָרֵא', 'שְׁמַיָּא'],
            pool: [
              { script: 'מָרֵא', phonetic: 'ma-RE' },
              { script: 'שְׁמַיָּא', phonetic: 'sh-may-YA' },
              { script: 'שְׁלָם', phonetic: 'sh-LAM' },
              { script: 'אַבָּא', phonetic: 'ab-BA' }
            ],
            fullScript: 'מָרֵא שְׁמַיָּא',
            fullPhonetic: 'ma-RE sh-may-YA',
            audioKey: 's_mare_shmayya'
          },
          {
            type: 'speak',
            prompt: 'Speak aloud',
            script: 'אֱלָהּ שְׁמַיָּא',
            phonetic: 'e-LAH sh-may-YA',
            english: 'God of heaven.',
            audioKey: 's_elah_shmayya'
          }
        ]
      },
      {
        id: 'u1-l3',
        kind: 'new',
        title: 'Saying "My", "Your" & "His"',
        subtitle: 'Possessive endings for personal prayer',
        steps: [
          {
            type: 'rule',
            title: 'Possessive Endings Attach to the End',
            body: 'To say "my", "Your", or "His", attach a short ending directly to the noun or preposition.',
            exampleScript: 'לִי (to me) · לָךְ (to You) · שְׁמֵהּ (His name)',
            examplePhonetic: '-i = my/me · -akh = Your/You · -eh = His',
            source: 'Bible_Aramaic_vpod.pdf, Ch. 3 & Ch. 6'
          },
          { type: 'intro', script: 'לָךְ', phonetic: 'LAKH', english: 'To You', note: 'Daniel 2:23 opens with לָךְ.', audioKey: 'lakh' },
          { type: 'intro', script: 'לִי', phonetic: 'LI', english: 'To me', note: 'Preposition לְ + 1st-person ending -i.', audioKey: 'li' },
          { type: 'intro', script: 'שְׁמֵהּ', phonetic: 'sh-MEH', english: 'His name', note: 'שֻׁם (name) + 3ms ending -eh (Dan 2:20).', audioKey: 'shmeh' },
          { type: 'intro', script: 'אֱלָהִי', phonetic: 'e-la-HI', english: 'My God', note: 'אֱלָהּ (God) + 1st-person ending -i.', audioKey: 'elahi' },
          {
            type: 'build',
            prompt: 'Build: "You are my God"',
            hint: 'Just "You" + "my God".',
            answerTokens: ['אַנְתָּה', 'אֱלָהִי'],
            pool: [
              { script: 'אַנְתָּה', phonetic: 'an-TA' },
              { script: 'אֱלָהִי', phonetic: 'e-la-HI' },
              { script: 'לִי', phonetic: 'LI' },
              { script: 'שְׁמֵהּ', phonetic: 'sh-MEH' }
            ],
            fullScript: 'אַנְתָּה אֱלָהִי',
            fullPhonetic: 'an-TA e-la-HI',
            audioKey: 's_anta_elahi'
          },
          {
            type: 'speak',
            prompt: 'Speak this aloud',
            script: 'לָךְ אֱלָהִי',
            phonetic: 'LAKH e-la-HI',
            english: 'To You, my God.',
            audioKey: 's_lakh_elahi'
          }
        ]
      },
      {
        id: 'u1-m',
        kind: 'milestone',
        title: 'Abraham Recap: Addressing God',
        subtitle: 'Mix pronouns, heaven & possessives',
        steps: [
          {
            type: 'mcq',
            prompt: 'Listen and pick the meaning',
            script: 'שְׁמֵהּ',
            phonetic: 'sh-MEH',
            audioKey: 'shmeh',
            options: ['His name', 'My God', 'To You', 'Heaven'],
            answer: 'His name'
          },
          {
            type: 'mcq',
            prompt: 'Listen and pick the meaning',
            script: 'שְׁמַיָּא',
            phonetic: 'sh-may-YA',
            audioKey: 'shmayya',
            options: ['Heaven', 'Peace', 'Lord', 'Father'],
            answer: 'Heaven'
          },
          {
            type: 'type',
            prompt: 'Write "My God" (e-la-HI)',
            english: 'My God',
            targetScript: 'אֱלָהִי',
            targetConsonants: 'אלהי',
            phonetic: 'e-la-HI',
            audioKey: 'elahi',
            preferWrite: true,
            keys: ['א', 'ל', 'ה', 'י', 'מ', 'ר']
          },
          {
            type: 'build',
            prompt: 'Build: "To You, my God"',
            hint: 'To You + my God.',
            answerTokens: ['לָךְ', 'אֱלָהִי'],
            pool: [
              { script: 'לָךְ', phonetic: 'LAKH' },
              { script: 'אֱלָהִי', phonetic: 'e-la-HI' },
              { script: 'לִי', phonetic: 'LI' },
              { script: 'הוּא', phonetic: 'HU' }
            ],
            fullScript: 'לָךְ אֱלָהִי',
            fullPhonetic: 'LAKH e-la-HI',
            audioKey: 's_lakh_elahi'
          },
          {
            type: 'speak',
            prompt: 'Speak aloud to complete Abraham’s Tent',
            script: 'אַנְתָּה אֱלָהִי · מָרֵא שְׁמַיָּא',
            phonetic: 'an-TA e-la-HI · ma-RE sh-may-YA',
            english: 'You are my God, Lord of heaven.',
            audioKey: 's_anta_elahi'
          }
        ]
      }
    ]
  },
  {
    id: 'unit-2',
    number: 2,
    title: 'Describing God',
    subtitle: 'Adjectives & building your own praise sentences',
    lessons: [
      {
        id: 'u2-l1',
        kind: 'new',
        title: 'Living, Holy, Good & Great',
        subtitle: '4 core adjectives',
        steps: [
          {
            type: 'rule',
            title: 'Adjectives Come AFTER the Noun',
            body: 'In Biblical Aramaic, an adjective follows the noun it describes and matches its state.',
            exampleScript: 'אֱלָהָא חַיָּא',
            examplePhonetic: 'e-la-HA chai-YA ("the God, the living")',
            source: 'Bible_Aramaic_vpod.pdf, Ch. 8 (p. 38)'
          },
          { type: 'intro', script: 'חַי', phonetic: 'CHAI', english: 'Living', note: 'Emphatic: חַיָּא (chai-YA).', audioKey: 'chai' },
          { type: 'intro', script: 'קַדִּישׁ', phonetic: 'qad-DISH', english: 'Holy', note: 'Glossary p. 57.', audioKey: 'qaddish' },
          { type: 'intro', script: 'טָב', phonetic: 'TAV', english: 'Good', note: 'Glossary p. 55.', audioKey: 'tav' },
          { type: 'intro', script: 'רַב', phonetic: 'RAV', english: 'Great', note: 'Glossary p. 57.', audioKey: 'rav' },
          {
            type: 'build',
            prompt: 'Build: "God is good and great"',
            hint: 'Subject first ("the God"), then "good", then "and great" (וְרַב).',
            answerTokens: ['אֱלָהָא', 'טָב', 'וְרַב'],
            pool: [
              { script: 'אֱלָהָא', phonetic: 'e-la-HA' },
              { script: 'טָב', phonetic: 'TAV' },
              { script: 'וְרַב', phonetic: 've-RAV' },
              { script: 'חַי', phonetic: 'CHAI' }
            ],
            fullScript: 'אֱלָהָא טָב וְרַב',
            fullPhonetic: 'e-la-HA TAV ve-RAV',
            audioKey: 's_elaha_tav_verav'
          },
          {
            type: 'speak',
            prompt: 'Speak this aloud',
            script: 'אַנְתָּה אֱלָהָא חַיָּא',
            phonetic: 'an-TA e-la-HA chai-YA',
            english: 'You are the living God.',
            audioKey: 's_anta_elaha_chaiya'
          }
        ]
      },
      {
        id: 'u2-p1',
        kind: 'practice',
        title: 'Practice: Describing God',
        subtitle: 'Reinforce adjectives with zero new words',
        steps: [
          {
            type: 'mcq',
            prompt: 'Listen and choose the meaning',
            script: 'קַדִּישׁ',
            phonetic: 'qad-DISH',
            audioKey: 'qaddish',
            options: ['Holy', 'Living', 'Great', 'Good'],
            answer: 'Holy'
          },
          {
            type: 'mcq',
            prompt: 'Listen and choose the meaning',
            script: 'רַב',
            phonetic: 'RAV',
            audioKey: 'rav',
            options: ['Great', 'Living', 'Holy', 'Peace'],
            answer: 'Great'
          },
          {
            type: 'type',
            prompt: 'Type "Good" (TAV)',
            english: 'Good',
            targetScript: 'טָב',
            targetConsonants: 'טב',
            phonetic: 'TAV',
            audioKey: 'tav',
            keys: ['ט', 'ב', 'ר', 'ח', 'י', 'ק']
          },
          {
            type: 'build',
            prompt: 'Build: "You are the living God"',
            hint: 'You + the God + the living.',
            answerTokens: ['אַנְתָּה', 'אֱלָהָא', 'חַיָּא'],
            pool: [
              { script: 'אַנְתָּה', phonetic: 'an-TA' },
              { script: 'אֱלָהָא', phonetic: 'e-la-HA' },
              { script: 'חַיָּא', phonetic: 'chai-YA' },
              { script: 'טָב', phonetic: 'TAV' }
            ],
            fullScript: 'אַנְתָּה אֱלָהָא חַיָּא',
            fullPhonetic: 'an-TA e-la-HA chai-YA',
            audioKey: 's_anta_elaha_chaiya'
          },
          {
            type: 'speak',
            prompt: 'Speak aloud with confidence',
            script: 'אֱלָהָא טָב וְרַב',
            phonetic: 'e-la-HA TAV ve-RAV',
            english: 'God is good and great.',
            audioKey: 's_elaha_tav_verav'
          }
        ]
      },
      {
        id: 'u2-l2',
        kind: 'new',
        title: 'Most High, Enduring & Kingdom',
        subtitle: 'Words of eternity from Daniel 4 & 6',
        steps: [
          { type: 'intro', script: 'עִלַּי', phonetic: 'il-LAI', english: 'Most High', note: 'Glossary p. 57. Emphatic: עִלָּאָה.', audioKey: 'illay' },
          { type: 'intro', script: 'קַיָּם', phonetic: 'qai-YAM', english: 'Enduring / steadfast', note: 'Glossary p. 57 (from root קום).', audioKey: 'qayyam' },
          { type: 'intro', script: 'עָלַם', phonetic: 'a-LAM', english: 'Eternity / forever', note: 'Glossary p. 57.', audioKey: 'alam' },
          { type: 'intro', script: 'מַלְכוּתָא', phonetic: 'mal-khu-TA', english: 'The kingdom', note: 'Daniel 4:34, 6:26 & Matt 6:10.', audioKey: 'malkuta' },
          {
            type: 'build',
            prompt: 'Build: "He is enduring forever"',
            hint: 'לְעָלְמִין (le-al-MIN) means "forever / to the ages".',
            answerTokens: ['הוּא', 'קַיָּם', 'לְעָלְמִין'],
            pool: [
              { script: 'הוּא', phonetic: 'HU' },
              { script: 'קַיָּם', phonetic: 'qai-YAM' },
              { script: 'לְעָלְמִין', phonetic: 'le-al-MIN' },
              { script: 'טָב', phonetic: 'TAV' }
            ],
            fullScript: 'הוּא קַיָּם לְעָלְמִין',
            fullPhonetic: 'HU qai-YAM le-al-MIN',
            audioKey: 's_hu_qayyam_lealmin'
          },
          {
            type: 'speak',
            prompt: 'Speak this aloud (Daniel 6:26)',
            script: 'הוּא אֱלָהָא חַיָּא וְקַיָּם לְעָלְמִין',
            phonetic: 'HU e-la-HA chai-YA ve-qai-YAM le-al-MIN',
            english: 'He is the living God, enduring forever.',
            audioKey: 's_dan6_26'
          }
        ]
      },
      {
        id: 'u2-m',
        kind: 'milestone',
        title: 'Sinai Recap: Praise & Eternity',
        subtitle: 'Callbacks to Unit 1 + full Mount Sinai praise',
        steps: [
          {
            type: 'mcq',
            prompt: 'Callback: What does מָרֵא (ma-RE) mean?',
            script: 'מָרֵא',
            phonetic: 'ma-RE',
            audioKey: 'mare',
            options: ['Lord', 'Kingdom', 'Most High', 'Enduring'],
            answer: 'Lord'
          },
          {
            type: 'mcq',
            prompt: 'What does מַלְכוּתָא (mal-khu-TA) mean?',
            script: 'מַלְכוּתָא',
            phonetic: 'mal-khu-TA',
            audioKey: 'malkuta',
            options: ['The kingdom', 'Eternity', 'Holy', 'Heaven'],
            answer: 'The kingdom'
          },
          {
            type: 'type',
            prompt: 'Type "Eternity" (a-LAM)',
            english: 'Eternity / forever',
            targetScript: 'עָלַם',
            targetConsonants: 'עלם',
            phonetic: 'a-LAM',
            audioKey: 'alam',
            keys: ['ע', 'ל', 'ם', 'ק', 'י', 'ח']
          },
          {
            type: 'build',
            prompt: 'Build: "He is enduring forever"',
            hint: 'He + enduring + forever.',
            answerTokens: ['הוּא', 'קַיָּם', 'לְעָלְמִין'],
            pool: [
              { script: 'הוּא', phonetic: 'HU' },
              { script: 'קַיָּם', phonetic: 'qai-YAM' },
              { script: 'לְעָלְמִין', phonetic: 'le-al-MIN' },
              { script: 'רַב', phonetic: 'RAV' }
            ],
            fullScript: 'הוּא קַיָּם לְעָלְמִין',
            fullPhonetic: 'HU qai-YAM le-al-MIN',
            audioKey: 's_hu_qayyam_lealmin'
          },
          {
            type: 'speak',
            prompt: 'Speak Daniel 6:26 aloud to complete Mount Sinai',
            script: 'הוּא אֱלָהָא חַיָּא וְקַיָּם לְעָלְמִין',
            phonetic: 'HU e-la-HA chai-YA ve-qai-YAM le-al-MIN',
            english: 'He is the living God, enduring forever.',
            audioKey: 's_dan6_26'
          }
        ]
      }
    ]
  },
  {
    id: 'unit-3',
    number: 3,
    title: 'Connecting Ideas & "We / Our"',
    subtitle: 'Prepositions, earth & praying together',
    lessons: [
      {
        id: 'u3-l1',
        kind: 'new',
        title: 'In, From, With & Before',
        subtitle: 'Essential prayer prepositions',
        steps: [
          {
            type: 'rule',
            title: 'Short Prepositions Attach to the Front',
            body: 'Single-letter prepositions בְּ (in/on) and לְ (to/for) attach directly to the noun. Longer prepositions stand alone.',
            exampleScript: 'בִּשְׁמַיָּא (in heaven) · בְּאַרְעָא (on earth)',
            examplePhonetic: 'bish-may-YA · be-ar-A',
            source: 'Bible_Aramaic_vpod.pdf, Ch. 8'
          },
          { type: 'intro', script: 'מִן', phonetic: 'MIN', english: 'From / out of', note: 'Glossary p. 56.', audioKey: 'min' },
          { type: 'intro', script: 'עִם', phonetic: 'IM', english: 'With', note: 'Glossary p. 57.', audioKey: 'im' },
          { type: 'intro', script: 'קֳדָם', phonetic: 'qo-DAM', english: 'Before / in the presence of', note: 'Glossary p. 57.', audioKey: 'qodam' },
          { type: 'intro', script: 'אַרְעָא', phonetic: 'ar-A', english: 'The earth / land', note: 'Page 9 (compare Hebrew Erets).', audioKey: 'ara' },
          {
            type: 'build',
            prompt: 'Build: "In heaven and on earth"',
            hint: 'Notice בְּ (in) and וּבְ (and in/on).',
            answerTokens: ['בִּשְׁמַיָּא', 'וּבְאַרְעָא'],
            pool: [
              { script: 'בִּשְׁמַיָּא', phonetic: 'bish-may-YA' },
              { script: 'וּבְאַרְעָא', phonetic: 'u-ve-ar-A' },
              { script: 'קֳדָם', phonetic: 'qo-DAM' },
              { script: 'מִן', phonetic: 'MIN' }
            ],
            fullScript: 'בִּשְׁמַיָּא וּבְאַרְעָא',
            fullPhonetic: 'bish-may-YA u-ve-ar-A',
            audioKey: 's_bishmayya_uveara'
          },
          {
            type: 'speak',
            prompt: 'Speak this aloud',
            script: 'אֲנָה קֳדָם אֱלָהָא',
            phonetic: 'a-NA qo-DAM e-la-HA',
            english: 'I am before God.',
            audioKey: 's_ana_qodam_elaha'
          }
        ]
      },
      {
        id: 'u3-p1',
        kind: 'practice',
        title: 'Practice: Space & Presence',
        subtitle: 'Drill prepositions without new words',
        steps: [
          {
            type: 'mcq',
            prompt: 'Listen and choose the meaning',
            script: 'קֳדָם',
            phonetic: 'qo-DAM',
            audioKey: 'qodam',
            options: ['Before / in the presence of', 'From', 'With', 'Earth'],
            answer: 'Before / in the presence of'
          },
          {
            type: 'type',
            prompt: 'Type "From" (MIN)',
            english: 'From / out of',
            targetScript: 'מִן',
            targetConsonants: 'מן',
            phonetic: 'MIN',
            audioKey: 'min',
            keys: ['מ', 'ן', 'נ', 'ע', 'ם', 'א']
          },
          {
            type: 'build',
            prompt: 'Build: "I am before God"',
            hint: 'I + before + the God.',
            answerTokens: ['אֲנָה', 'קֳדָם', 'אֱלָהָא'],
            pool: [
              { script: 'אֲנָה', phonetic: 'a-NA' },
              { script: 'קֳדָם', phonetic: 'qo-DAM' },
              { script: 'אֱלָהָא', phonetic: 'e-la-HA' },
              { script: 'מִן', phonetic: 'MIN' }
            ],
            fullScript: 'אֲנָה קֳדָם אֱלָהָא',
            fullPhonetic: 'a-NA qo-DAM e-la-HA',
            audioKey: 's_ana_qodam_elaha'
          },
          {
            type: 'speak',
            prompt: 'Speak aloud',
            script: 'בִּשְׁמַיָּא וּבְאַרְעָא',
            phonetic: 'bish-may-YA u-ve-ar-A',
            english: 'In heaven and on earth.',
            audioKey: 's_bishmayya_uveara'
          }
        ]
      },
      {
        id: 'u3-l2',
        kind: 'new',
        title: 'We, Our, All & Now',
        subtitle: 'Praying together for family & others',
        steps: [
          {
            type: 'rule',
            title: 'Saying "We" and "Our"',
            body: 'The pronoun for "we" is אֲנַחְנָא (a-nach-NA), and the ending "-na" (נָא) attaches to words to mean "our / us".',
            exampleScript: 'אֲנַחְנָא (we) · אֱלָהַנָא (our God) · לַנָא (to us)',
            examplePhonetic: 'a-nach-NA · e-la-ha-NA · la-NA',
            source: 'Bible_Aramaic_vpod.pdf, Ch. 3 (p. 12) & Ch. 6'
          },
          { type: 'intro', script: 'אֲנַחְנָא', phonetic: 'a-nach-NA', english: 'We', note: '1cp independent pronoun (Ch. 3, p. 12).', audioKey: 'anachna' },
          { type: 'intro', script: 'אֱלָהַנָא', phonetic: 'e-la-ha-NA', english: 'Our God', note: 'Daniel 3:17 ("our God whom we serve").', audioKey: 'elahana' },
          { type: 'intro', script: 'כֹּל', phonetic: 'KOL', english: 'All / every / whole', note: 'Glossary p. 56 & Ch. 10 p. 47.', audioKey: 'kol' },
          { type: 'intro', script: 'כְּעַן', phonetic: 'ke-AN', english: 'Now', note: 'Ch. 10 p. 46; Daniel 2:23 ("and now...").', audioKey: 'kean' },
          {
            type: 'build',
            prompt: 'Build: "We are before our God"',
            hint: 'We + before + our God.',
            answerTokens: ['אֲנַחְנָא', 'קֳדָם', 'אֱלָהַנָא'],
            pool: [
              { script: 'אֲנַחְנָא', phonetic: 'a-nach-NA' },
              { script: 'קֳדָם', phonetic: 'qo-DAM' },
              { script: 'אֱלָהַנָא', phonetic: 'e-la-ha-NA' },
              { script: 'כְּעַן', phonetic: 'ke-AN' }
            ],
            fullScript: 'אֲנַחְנָא קֳדָם אֱלָהַנָא',
            fullPhonetic: 'a-nach-NA qo-DAM e-la-ha-NA',
            audioKey: 's_anachna_qodam_elahana'
          },
          {
            type: 'speak',
            prompt: 'Speak this aloud',
            script: 'אַנְתָּה אֱלָהַנָא',
            phonetic: 'an-TA e-la-ha-NA',
            english: 'You are our God.',
            audioKey: 's_anta_elahana'
          }
        ]
      },
      {
        id: 'u3-m',
        kind: 'milestone',
        title: 'Jerusalem Recap: Praying Together',
        subtitle: 'Prepositions + "We / Our" + Unit 2 callback',
        steps: [
          {
            type: 'mcq',
            prompt: 'Callback: What does חַי (CHAI) mean?',
            script: 'חַי',
            phonetic: 'CHAI',
            audioKey: 'chai',
            options: ['Living', 'All', 'Now', 'Earth'],
            answer: 'Living'
          },
          {
            type: 'mcq',
            prompt: 'What does כֹּל (KOL) mean?',
            script: 'כֹּל',
            phonetic: 'KOL',
            audioKey: 'kol',
            options: ['All / every', 'Before', 'With', 'Now'],
            answer: 'All / every'
          },
          {
            type: 'type',
            prompt: 'Type "All" (KOL)',
            english: 'All / every',
            targetScript: 'כֹּל',
            targetConsonants: 'כל',
            phonetic: 'KOL',
            audioKey: 'kol',
            keys: ['כ', 'ל', 'ע', 'ם', 'מ', 'ן']
          },
          {
            type: 'build',
            prompt: 'Build: "We are before our God"',
            hint: 'We + before + our God.',
            answerTokens: ['אֲנַחְנָא', 'קֳדָם', 'אֱלָהַנָא'],
            pool: [
              { script: 'אֲנַחְנָא', phonetic: 'a-nach-NA' },
              { script: 'קֳדָם', phonetic: 'qo-DAM' },
              { script: 'אֱלָהַנָא', phonetic: 'e-la-ha-NA' },
              { script: 'כֹּל', phonetic: 'KOL' }
            ],
            fullScript: 'אֲנַחְנָא קֳדָם אֱלָהַנָא',
            fullPhonetic: 'a-nach-NA qo-DAM e-la-ha-NA',
            audioKey: 's_anachna_qodam_elahana'
          },
          {
            type: 'speak',
            prompt: 'Speak aloud to complete Jerusalem',
            script: 'אֲנַחְנָא קֳדָם אֱלָהַנָא',
            phonetic: 'a-nach-NA qo-DAM e-la-ha-NA',
            english: 'We are before our God.',
            audioKey: 's_anachna_qodam_elahana'
          }
        ]
      }
    ]
  },
  {
    id: 'unit-4',
    number: 4,
    title: 'Praising & Knowing',
    subtitle: 'Present participles for thanking, praising & wisdom',
    lessons: [
      {
        id: 'u4-l1',
        kind: 'new',
        title: 'Thanking, Praising & Blessing',
        subtitle: 'Participles for "I am praising / giving thanks"',
        steps: [
          {
            type: 'rule',
            title: 'How to Say "I Praise" Right Now',
            body: 'Biblical Aramaic uses a participle (often starting with מְ "me-") plus אֲנָה ("I") to express present action.',
            exampleScript: 'מְהוֹדֵא וּמְשַׁבַּח אֲנָה',
            examplePhonetic: 'me-ho-DE u-me-shab-BACH a-NA ("I give thanks and praise")',
            source: 'Masoretic Daniel 2:23 & Bible_Aramaic_vpod.pdf Ch. 7'
          },
          { type: 'intro', script: 'מְבָרַךְ', phonetic: 'me-va-RAKH', english: 'Blessed', note: 'Root ברך (Glossary p. 54).', audioKey: 'mevarakh' },
          { type: 'intro', script: 'מְהוֹדֵא', phonetic: 'me-ho-DE', english: 'Giving thanks / acknowledging', note: 'Daniel 2:23.', audioKey: 'mehode' },
          { type: 'intro', script: 'מְשַׁבַּח', phonetic: 'me-shab-BACH', english: 'Praising', note: 'Root שׁבח (to praise).', audioKey: 'meshabbach' },
          {
            type: 'build',
            prompt: 'Build: "To You I give thanks and praise"',
            hint: 'Start with לָךְ (To You), then the two participles, then אֲנָה (I).',
            answerTokens: ['לָךְ', 'מְהוֹדֵא', 'וּמְשַׁבַּח', 'אֲנָה'],
            pool: [
              { script: 'לָךְ', phonetic: 'LAKH' },
              { script: 'מְהוֹדֵא', phonetic: 'me-ho-DE' },
              { script: 'וּמְשַׁבַּח', phonetic: 'u-me-shab-BACH' },
              { script: 'אֲנָה', phonetic: 'a-NA' }
            ],
            fullScript: 'לָךְ מְהוֹדֵא וּמְשַׁבַּח אֲנָה',
            fullPhonetic: 'LAKH me-ho-DE u-me-shab-BACH a-NA',
            audioKey: 's_lakh_mehode'
          },
          {
            type: 'speak',
            prompt: 'Speak this aloud',
            script: 'לָךְ אֱלָהִי מְהוֹדֵא וּמְשַׁבַּח אֲנָה',
            phonetic: 'LAKH e-la-HI me-ho-DE u-me-shab-BACH a-NA',
            english: 'To You, my God, I give thanks and praise.',
            audioKey: 's_lakh_elahi_mehode'
          }
        ]
      },
      {
        id: 'u4-p1',
        kind: 'practice',
        title: 'Practice: Prayers of Thanks',
        subtitle: 'Lock in Daniel’s praise rhythm',
        steps: [
          {
            type: 'mcq',
            prompt: 'Listen and choose the meaning',
            script: 'מְבָרַךְ',
            phonetic: 'me-va-RAKH',
            audioKey: 'mevarakh',
            options: ['Blessed', 'Praising', 'Giving thanks', 'Before'],
            answer: 'Blessed'
          },
          {
            type: 'mcq',
            prompt: 'Listen and choose the meaning',
            script: 'מְשַׁבַּח',
            phonetic: 'me-shab-BACH',
            audioKey: 'meshabbach',
            options: ['Praising', 'Blessed', 'Holy', 'Great'],
            answer: 'Praising'
          },
          {
            type: 'build',
            prompt: 'Build: "To You, my God, I give thanks and praise"',
            hint: 'To You + my God + giving thanks + and praising + I.',
            answerTokens: ['לָךְ', 'אֱלָהִי', 'מְהוֹדֵא', 'וּמְשַׁבַּח', 'אֲנָה'],
            pool: [
              { script: 'לָךְ', phonetic: 'LAKH' },
              { script: 'אֱלָהִי', phonetic: 'e-la-HI' },
              { script: 'מְהוֹדֵא', phonetic: 'me-ho-DE' },
              { script: 'וּמְשַׁבַּח', phonetic: 'u-me-shab-BACH' },
              { script: 'אֲנָה', phonetic: 'a-NA' }
            ],
            fullScript: 'לָךְ אֱלָהִי מְהוֹדֵא וּמְשַׁבַּח אֲנָה',
            fullPhonetic: 'LAKH e-la-HI me-ho-DE u-me-shab-BACH a-NA',
            audioKey: 's_lakh_elahi_mehode'
          },
          {
            type: 'speak',
            prompt: 'Pray aloud slowly',
            script: 'לָךְ אֱלָהִי מְהוֹדֵא וּמְשַׁבַּח אֲנָה',
            phonetic: 'LAKH e-la-HI me-ho-DE u-me-shab-BACH a-NA',
            english: 'To You, my God, I give thanks and praise.',
            audioKey: 's_lakh_elahi_mehode'
          }
        ]
      },
      {
        id: 'u4-l2',
        kind: 'new',
        title: 'Wisdom, Might & Giving',
        subtitle: 'Vocabulary for gratitude & insight',
        steps: [
          { type: 'intro', script: 'חָכְמְתָא', phonetic: 'chokh-me-TA', english: 'Wisdom', note: 'Glossary p. 55; Daniel 2:20, 23.', audioKey: 'chokhmeta' },
          { type: 'intro', script: 'גְּבוּרְתָא', phonetic: 'ge-vur-TA', english: 'Might / power', note: 'Daniel 2:20, 23.', audioKey: 'gevurta' },
          { type: 'intro', script: 'יָהֵב', phonetic: 'ya-HEV', english: 'Gives / is giving', note: 'Peal participle of יהב (p. 55).', audioKey: 'yahev' },
          { type: 'intro', script: 'יָדַע', phonetic: 'ya-DA', english: 'Knows', note: 'Peal participle of ידע (p. 55).', audioKey: 'yada' },
          {
            type: 'build',
            prompt: 'Build: "You give me wisdom"',
            hint: 'You + gives + to me + wisdom.',
            answerTokens: ['אַנְתָּה', 'יָהֵב', 'לִי', 'חָכְמְתָא'],
            pool: [
              { script: 'אַנְתָּה', phonetic: 'an-TA' },
              { script: 'יָהֵב', phonetic: 'ya-HEV' },
              { script: 'לִי', phonetic: 'LI' },
              { script: 'חָכְמְתָא', phonetic: 'chokh-me-TA' }
            ],
            fullScript: 'אַנְתָּה יָהֵב לִי חָכְמְתָא',
            fullPhonetic: 'an-TA ya-HEV LI chokh-me-TA',
            audioKey: 's_anta_yahev_li_chokhmeta'
          },
          {
            type: 'speak',
            prompt: 'Speak this aloud',
            script: 'אַנְתָּה יָדַע וְאַנְתָּה יָהֵב חָכְמְתָא',
            phonetic: 'an-TA ya-DA ve-an-TA ya-HEV chokh-me-TA',
            english: 'You know, and You give wisdom.',
            audioKey: 's_anta_yada_yahev'
          }
        ]
      },
      {
        id: 'u4-m',
        kind: 'milestone',
        title: 'Babylon Recap: Daniel’s Praise',
        subtitle: 'Combine praise, wisdom & earlier units',
        steps: [
          {
            type: 'mcq',
            prompt: 'Callback: What does אֱלָהַנָא (e-la-ha-NA) mean?',
            script: 'אֱלָהַנָא',
            phonetic: 'e-la-ha-NA',
            audioKey: 'elahana',
            options: ['Our God', 'My God', 'The God', 'Wisdom'],
            answer: 'Our God'
          },
          {
            type: 'mcq',
            prompt: 'What does גְּבוּרְתָא (ge-vur-TA) mean?',
            script: 'גְּבוּרְתָא',
            phonetic: 'ge-vur-TA',
            audioKey: 'gevurta',
            options: ['Might / power', 'Wisdom', 'Kingdom', 'Blessing'],
            answer: 'Might / power'
          },
          {
            type: 'build',
            prompt: 'Build: "You give me wisdom"',
            hint: 'You + gives + to me + wisdom.',
            answerTokens: ['אַנְתָּה', 'יָהֵב', 'לִי', 'חָכְמְתָא'],
            pool: [
              { script: 'אַנְתָּה', phonetic: 'an-TA' },
              { script: 'יָהֵב', phonetic: 'ya-HEV' },
              { script: 'לִי', phonetic: 'LI' },
              { script: 'חָכְמְתָא', phonetic: 'chokh-me-TA' }
            ],
            fullScript: 'אַנְתָּה יָהֵב לִי חָכְמְתָא',
            fullPhonetic: 'an-TA ya-HEV LI chokh-me-TA',
            audioKey: 's_anta_yahev_li_chokhmeta'
          },
          {
            type: 'speak',
            prompt: 'Speak Daniel 2:23a aloud to complete Babylon',
            script: 'לָךְ אֱלָהּ אֲבָהָתִי מְהוֹדֵא וּמְשַׁבַּח אֲנָה',
            phonetic: 'LAKH e-LAH a-va-ha-TI me-ho-DE u-me-shab-BACH a-NA',
            english: 'To You, O God of my fathers, I give thanks and praise.',
            audioKey: 'dan-2-20-23_6'
          }
        ]
      }
    ]
  },
  {
    id: 'unit-5',
    number: 5,
    title: 'Asking in Prayer (Imperatives)',
    subtitle: 'Direct requests: "Give!", "Hear!", "Bless!" + core nouns',
    lessons: [
      {
        id: 'u5-l1',
        kind: 'new',
        title: 'Give!, Hear!, Bless! & Spirit',
        subtitle: 'Core prayer imperatives (Ch. 5, 7, 11)',
        steps: [
          {
            type: 'rule',
            title: 'Making a Request (The Imperative)',
            body: 'In prayer, you use the Imperative to ask God directly. Weak verbs starting with י (like יהב "give") drop the initial י in the imperative.',
            exampleScript: 'יהב → הַב (Give!) · שְׁמַע (Hear!) · בָּרֵךְ (Bless!)',
            examplePhonetic: 'HAV · sh-MA · ba-REKH',
            source: 'Bible_Aramaic_vpod.pdf, Ch. 5 & Ch. 11 (p. 50)'
          },
          { type: 'intro', script: 'הַב', phonetic: 'HAV', english: 'Give!', note: 'Imperative of יהב (initial י drops; Matt 6:11).', audioKey: 'hav' },
          { type: 'intro', script: 'שְׁמַע', phonetic: 'sh-MA', english: 'Hear! / Listen!', note: 'Peal imperative of שׁמע (p. 58).', audioKey: 'shma' },
          { type: 'intro', script: 'בָּרֵךְ', phonetic: 'ba-REKH', english: 'Bless!', note: 'Pael imperative of ברך (p. 54).', audioKey: 'barekh' },
          { type: 'intro', script: 'רוּחַ', phonetic: 'RU-ach', english: 'Spirit / wind', note: 'Furtive Pathach rule (p. 8): pronounce "a" before final ח.', audioKey: 'ruach' },
          {
            type: 'build',
            prompt: 'Build: "Give me wisdom"',
            hint: 'Give! + to me + wisdom.',
            answerTokens: ['הַב', 'לִי', 'חָכְמְתָא'],
            pool: [
              { script: 'הַב', phonetic: 'HAV' },
              { script: 'לִי', phonetic: 'LI' },
              { script: 'חָכְמְתָא', phonetic: 'chokh-me-TA' },
              { script: 'שְׁמַע', phonetic: 'sh-MA' }
            ],
            fullScript: 'הַב לִי חָכְמְתָא',
            fullPhonetic: 'HAV LI chokh-me-TA',
            audioKey: 's_hav_li_chokhmeta'
          },
          {
            type: 'speak',
            prompt: 'Pray this request aloud',
            script: 'אֱלָהִי הַב לִי שְׁלָם וְחָכְמְתָא',
            phonetic: 'e-la-HI HAV LI sh-LAM ve-chokh-me-TA',
            english: 'My God, give me peace and wisdom.',
            audioKey: 's_elahi_hav_li_shlam'
          }
        ]
      },
      {
        id: 'u5-p1',
        kind: 'practice',
        title: 'Practice: Direct Requests',
        subtitle: 'Reinforce imperatives for daily prayer',
        steps: [
          {
            type: 'mcq',
            prompt: 'Listen and choose the meaning',
            script: 'שְׁמַע',
            phonetic: 'sh-MA',
            audioKey: 'shma',
            options: ['Hear! / Listen!', 'Give!', 'Bless!', 'Spirit'],
            answer: 'Hear! / Listen!'
          },
          {
            type: 'type',
            prompt: 'Type "Give!" (HAV)',
            english: 'Give!',
            targetScript: 'הַב',
            targetConsonants: 'הב',
            phonetic: 'HAV',
            audioKey: 'hav',
            keys: ['ה', 'ב', 'ש', 'מ', 'ע', 'ל']
          },
          {
            type: 'build',
            prompt: 'Build: "My God, hear me"',
            hint: 'My God + Hear! + to me.',
            answerTokens: ['אֱלָהִי', 'שְׁמַע', 'לִי'],
            pool: [
              { script: 'אֱלָהִי', phonetic: 'e-la-HI' },
              { script: 'שְׁמַע', phonetic: 'sh-MA' },
              { script: 'לִי', phonetic: 'LI' },
              { script: 'הַב', phonetic: 'HAV' }
            ],
            fullScript: 'אֱלָהִי שְׁמַע לִי',
            fullPhonetic: 'e-la-HI sh-MA LI',
            audioKey: 's_elahi_shma'
          },
          {
            type: 'speak',
            prompt: 'Speak aloud',
            script: 'אֱלָהִי שְׁמַע לִי',
            phonetic: 'e-la-HI sh-MA LI',
            english: 'My God, hear me.',
            audioKey: 's_elahi_shma'
          }
        ]
      },
      {
        id: 'u5-l2',
        kind: 'new',
        title: 'Heart, Hand, Day & Light',
        subtitle: '4 everyday Biblical Aramaic nouns (Glossary pp. 55–56)',
        steps: [
          { type: 'intro', script: 'לֵב', phonetic: 'LEV', english: 'Heart', note: 'Glossary p. 56 (also לְבַב).', audioKey: 'lev' },
          { type: 'intro', script: 'יַד', phonetic: 'YAD', english: 'Hand / power', note: 'Glossary p. 55 (Daniel 6:27).', audioKey: 'yad' },
          { type: 'intro', script: 'יוֹם', phonetic: 'YOM', english: 'Day', note: 'Glossary p. 55 (compare Peshitta yawmana "today").', audioKey: 'yom' },
          { type: 'intro', script: 'נְהוֹרָא', phonetic: 'ne-ho-RA', english: 'The light', note: 'Daniel 2:22 ("and the light dwells with Him").', audioKey: 'nehora' },
          {
            type: 'mcq',
            prompt: 'What does נְהוֹרָא (ne-ho-RA) mean?',
            script: 'נְהוֹרָא',
            phonetic: 'ne-ho-RA',
            audioKey: 'nehora',
            options: ['The light', 'Heart', 'Day', 'Hand / power'],
            answer: 'The light'
          },
          {
            type: 'speak',
            prompt: 'Speak this line from Daniel 2:22 aloud',
            script: 'וּנְהוֹרָא עִמֵּהּ שְׁרֵא',
            phonetic: 'u-ne-ho-RA im-MEH sh-RE',
            english: 'And the light dwells with Him.',
            audioKey: 's_nehora_immeh'
          }
        ]
      },
      {
        id: 'u5-m',
        kind: 'milestone',
        title: 'Jordan Recap: Asking in Prayer',
        subtitle: 'Imperatives + nouns + earlier callbacks',
        steps: [
          {
            type: 'mcq',
            prompt: 'Callback: What does יָדַע (ya-DA) mean?',
            script: 'יָדַע',
            phonetic: 'ya-DA',
            audioKey: 'yada',
            options: ['Knows', 'Gives', 'Heart', 'Spirit'],
            answer: 'Knows'
          },
          {
            type: 'type',
            prompt: 'Type "Heart" (LEV)',
            english: 'Heart',
            targetScript: 'לֵב',
            targetConsonants: 'לב',
            phonetic: 'LEV',
            audioKey: 'lev',
            keys: ['ל', 'ב', 'י', 'ד', 'ו', 'ם']
          },
          {
            type: 'build',
            prompt: 'Build: "Bless us, our God"',
            hint: 'Bless! + to us + our God.',
            answerTokens: ['בָּרֵךְ', 'לַנָא', 'אֱלָהַנָא'],
            pool: [
              { script: 'בָּרֵךְ', phonetic: 'ba-REKH' },
              { script: 'לַנָא', phonetic: 'la-NA' },
              { script: 'אֱלָהַנָא', phonetic: 'e-la-ha-NA' },
              { script: 'שְׁמַע', phonetic: 'sh-MA' }
            ],
            fullScript: 'בָּרֵךְ לַנָא אֱלָהַנָא',
            fullPhonetic: 'ba-REKH la-NA e-la-ha-NA',
            audioKey: 's_barekh_elahi'
          },
          {
            type: 'speak',
            prompt: 'Pray aloud to complete the Jordan Wilderness',
            script: 'אֱלָהִי הַב לִי שְׁלָם וְחָכְמְתָא',
            phonetic: 'e-la-HI HAV LI sh-LAM ve-chokh-me-TA',
            english: 'My God, give me peace and wisdom.',
            audioKey: 's_elahi_hav_li_shlam'
          }
        ]
      }
    ]
  },
  {
    id: 'unit-6',
    number: 6,
    title: 'Past Tense & Negation',
    subtitle: 'Thanking God for what He did & Daniel 4’s doxology',
    lessons: [
      {
        id: 'u6-l1',
        kind: 'new',
        title: '"I Blessed", "You Gave" & "Not"',
        subtitle: 'Peal/Pael Perfect (Ch. 5) + Particles (Ch. 10)',
        steps: [
          {
            type: 'rule',
            title: 'Past Tense Endings (Perfect)',
            body: 'To talk about completed action: add -ֵת (-et) for "I did" and -ְתְּ (-t) for "You did".',
            exampleScript: 'בָּרְכֵת (I blessed) · יְהַבְתְּ (You gave)',
            examplePhonetic: 'ba-re-KHET (Dan 4:34) · ye-HAVT (Dan 2:23)',
            source: 'Bible_Aramaic_vpod.pdf, Ch. 5 (p. 20) & Daniel 2:23, 4:34'
          },
          { type: 'intro', script: 'בָּרְכֵת', phonetic: 'ba-re-KHET', english: 'I blessed', note: 'Pael perfect 1cs (Daniel 4:34).', audioKey: 'barekhet' },
          { type: 'intro', script: 'יְהַבְתְּ', phonetic: 'ye-HAVT', english: 'You have given', note: 'Peal perfect 2ms (Daniel 2:23).', audioKey: 'yehavt' },
          { type: 'intro', script: 'לָא', phonetic: 'LA', english: 'No / not', note: 'Ch. 10, p. 47.', audioKey: 'la' },
          { type: 'intro', script: 'אִיתַי', phonetic: 'i-TAI', english: 'There is / exists', note: 'Ch. 10, p. 47. With לָא: "there is none" (Dan 4:35).', audioKey: 'itai' },
          {
            type: 'build',
            prompt: 'Build: "You have given me wisdom"',
            hint: 'Wisdom + You have given + to me (Daniel 2:23 word order).',
            answerTokens: ['חָכְמְתָא', 'יְהַבְתְּ', 'לִי'],
            pool: [
              { script: 'חָכְמְתָא', phonetic: 'chokh-me-TA' },
              { script: 'יְהַבְתְּ', phonetic: 'ye-HAVT' },
              { script: 'לִי', phonetic: 'LI' },
              { script: 'לָא', phonetic: 'LA' }
            ],
            fullScript: 'חָכְמְתָא יְהַבְתְּ לִי',
            fullPhonetic: 'chokh-me-TA ye-HAVT LI',
            audioKey: 's_chokhmeta_yehavt_li'
          },
          {
            type: 'speak',
            prompt: 'Speak Daniel 2:23b aloud',
            script: 'דִּי חָכְמְתָא וּגְבוּרְתָא יְהַבְתְּ לִי',
            phonetic: 'di chokh-me-TA u-ge-vur-TA ye-HAVT LI',
            english: 'For You have given me wisdom and might.',
            audioKey: 'dan-2-20-23_7'
          }
        ]
      },
      {
        id: 'u6-p1',
        kind: 'practice',
        title: 'Practice: Thanksgiving & Truth',
        subtitle: 'Drill past tense & negation',
        steps: [
          {
            type: 'mcq',
            prompt: 'What does לָא אִיתַי (LA i-TAI) mean?',
            script: 'לָא אִיתַי',
            phonetic: 'LA i-TAI',
            audioKey: 's_la_itai',
            options: ['There is none', 'I blessed', 'You gave', 'Forever'],
            answer: 'There is none'
          },
          {
            type: 'type',
            prompt: 'Type "Not" (LA)',
            english: 'No / not',
            targetScript: 'לָא',
            targetConsonants: 'לא',
            phonetic: 'LA',
            audioKey: 'la',
            keys: ['ל', 'א', 'ת', 'י', 'ב', 'ה']
          },
          {
            type: 'mcq',
            prompt: 'Listen and choose the meaning',
            script: 'בָּרְכֵת',
            phonetic: 'ba-re-KHET',
            audioKey: 'barekhet',
            options: ['I blessed', 'You gave', 'Bless!', 'Blessed'],
            answer: 'I blessed'
          },
          {
            type: 'speak',
            prompt: 'Speak aloud',
            script: 'חָכְמְתָא יְהַבְתְּ לִי',
            phonetic: 'chokh-me-TA ye-HAVT LI',
            english: 'You have given me wisdom.',
            audioKey: 's_chokhmeta_yehavt_li'
          }
        ]
      },
      {
        id: 'u6-l2',
        kind: 'new',
        title: 'Lifting Eyes to Heaven (Dan 4:34)',
        subtitle: 'Real Biblical Aramaic praise in past tense',
        steps: [
          {
            type: 'rule',
            title: 'Three Past Verbs in One Verse',
            body: 'In Daniel 4:34, Nebuchadnezzar strings three 1st-person past verbs (-et) together: "I lifted" (נִטְלֵת), "I blessed" (בָּרְכֵת), and "I praised" (שַׁבְּחֵת).',
            exampleScript: 'עַיְנַי לִשְׁמַיָּא נִטְלֵת',
            examplePhonetic: 'ay-NAI lish-may-YA nit-LET ("I lifted my eyes to heaven")',
            source: 'Masoretic Daniel 4:31 (English 4:34)'
          },
          {
            type: 'speak',
            prompt: 'Speak Daniel 4:34a aloud',
            script: 'עַיְנַי לִשְׁמַיָּא נִטְלֵת',
            phonetic: 'ay-NAI lish-may-YA nit-LET',
            english: 'I lifted my eyes to heaven.',
            audioKey: 'dan-4-34-35_0'
          },
          {
            type: 'speak',
            prompt: 'Speak Daniel 4:34b aloud',
            script: 'וּלְעִלָּאָה בָּרְכֵת וּלְחַי עָלְמָא שַׁבְּחֵת וְהַדְּרֵת',
            phonetic: 'u-le-il-la-A ba-re-KHET u-le-CHAI al-MA shab-be-CHET ve-had-de-RET',
            english: 'I blessed the Most High, and praised and honored the Ever-Living One.',
            audioKey: 'dan-4-34-35_1'
          }
        ]
      },
      {
        id: 'u6-m',
        kind: 'milestone',
        title: 'Galilee Recap: Past & Doxology',
        subtitle: 'Review Units 4–6 before entering Calvary',
        steps: [
          {
            type: 'mcq',
            prompt: 'Callback: What does רוּחַ (RU-ach) mean?',
            script: 'רוּחַ',
            phonetic: 'RU-ach',
            audioKey: 'ruach',
            options: ['Spirit / wind', 'Light', 'Heart', 'Day'],
            answer: 'Spirit / wind'
          },
          {
            type: 'mcq',
            prompt: 'What does יְהַבְתְּ (ye-HAVT) mean?',
            script: 'יְהַבְתְּ',
            phonetic: 'ye-HAVT',
            audioKey: 'yehavt',
            options: ['You have given', 'Give!', 'He gives', 'I blessed'],
            answer: 'You have given'
          },
          {
            type: 'speak',
            prompt: 'Speak Daniel 4:34c aloud to complete Galilee',
            script: 'דִּי שָׁלְטָנֵהּ שָׁלְטָן עָלַם וּמַלְכוּתֵהּ עִם־דָּר וְדָר',
            phonetic: 'di shol-ta-NEH shol-TAN a-LAM u-mal-khu-TEH im-DAR ve-DAR',
            english: 'For His dominion is an everlasting dominion, and His kingdom from generation to generation.',
            audioKey: 'dan-4-34-35_2'
          }
        ]
      }
    ]
  },
  {
    id: 'unit-7',
    number: 7,
    title: 'Biblical Prayers Capstone',
    subtitle: 'Speak Daniel & The Lord’s Prayer from start to finish',
    lessons: [
      {
        id: 'u7-l1',
        kind: 'new',
        title: "Daniel's Blessing (Dan 2:20)",
        subtitle: 'Speak the opening blessing aloud',
        steps: [
          {
            type: 'rule',
            title: 'Opening a Blessing ("Let it be...")',
            body: 'Biblical Aramaic uses לֶהֱוֵא (le-he-WE, "let it be / may it be") to open a blessing or prayer.',
            exampleScript: 'לֶהֱוֵא שְׁמֵהּ דִּי־אֱלָהָא מְבָרַךְ',
            examplePhonetic: 'le-he-WE sh-MEH di-e-la-HA me-va-RAKH',
            source: 'Masoretic Daniel 2:20'
          },
          { type: 'intro', script: 'לֶהֱוֵא', phonetic: 'le-he-WE', english: 'Let it be / may it be', note: 'Root הוה (Glossary p. 55).', audioKey: 'lehewe' },
          {
            type: 'build',
            prompt: 'Assemble Daniel 2:20a: "Let the name of God be blessed"',
            hint: 'May it be · His name · of God · blessed',
            answerTokens: ['לֶהֱוֵא', 'שְׁמֵהּ', 'דִּי־אֱלָהָא', 'מְבָרַךְ'],
            pool: [
              { script: 'לֶהֱוֵא', phonetic: 'le-he-WE' },
              { script: 'שְׁמֵהּ', phonetic: 'sh-MEH' },
              { script: 'דִּי־אֱלָהָא', phonetic: 'di-e-la-HA' },
              { script: 'מְבָרַךְ', phonetic: 'me-va-RAKH' }
            ],
            fullScript: 'לֶהֱוֵא שְׁמֵהּ דִּי־אֱלָהָא מְבָרַךְ',
            fullPhonetic: 'le-he-WE sh-MEH di-e-la-HA me-va-RAKH',
            audioKey: 's_dan2_20a'
          },
          {
            type: 'speak',
            prompt: 'Pray Daniel 2:20a aloud',
            script: 'לֶהֱוֵא שְׁמֵהּ דִּי־אֱלָהָא מְבָרַךְ מִן־עָלְמָא וְעַד עָלְמָא',
            phonetic: 'le-he-WE sh-MEH di-e-la-HA me-va-RAKH min-al-MA ve-AD al-MA',
            english: 'Let the name of God be blessed forever and ever.',
            audioKey: 's_dan2_20a_full'
          }
        ]
      },
      {
        id: 'u7-l2',
        kind: 'new',
        title: "Lord's Prayer · Opening (Matt 6:9–10)",
        subtitle: 'Classical Syriac Peshitta — Abun d-bashmayo',
        steps: [
          {
            type: 'rule',
            title: 'Biblical Aramaic → Classical Syriac',
            body: 'The Peshitta uses Syriac script, but you already know almost every root: ܐܒܘܢ (Our Father), ܫܡܝܐ (heaven), ܡܠܟܘܬܟ (Your kingdom), ܐܪܥܐ (earth).',
            exampleScript: 'ܐܒܘܢ ܕܒܫܡܝܐ',
            examplePhonetic: 'a-VUN d-vash-may-YA (Our Father in heaven)',
            source: 'Peshitta.org & Dukhrana.com (Matthew 6:9)'
          },
          { type: 'intro', script: 'ܐܒܘܢ ܕܒܫܡܝܐ', scriptType: 'syriac', phonetic: 'a-VUN d-vash-may-YA', english: 'Our Father in heaven', note: 'Root ܐܒ (father) + ܫܡܝܐ (heaven).', audioKey: 'p_avun' },
          { type: 'intro', script: 'ܢܬܩܕܫ ܫܡܟ', scriptType: 'syriac', phonetic: 'net-qad-DASH sh-MAKH', english: 'Hallowed be Your name', note: 'Same roots as Biblical Aramaic קַדִּישׁ + שֻׁם.', audioKey: 'p_netqaddash' },
          {
            type: 'speak',
            prompt: 'Pray Matthew 6:9 aloud',
            script: 'ܐܒܘܢ ܕܒܫܡܝܐ ܢܬܩܕܫ ܫܡܟ',
            scriptType: 'syriac',
            phonetic: 'a-VUN d-vash-may-YA net-qad-DASH sh-MAKH',
            english: 'Our Father in heaven, hallowed be Your name.',
            audioKey: 'matt-6-9-13_0'
          },
          {
            type: 'speak',
            prompt: 'Pray Matthew 6:10 aloud',
            script: 'ܬܐܬܐ ܡܠܟܘܬܟ ܢܗܘܐ ܨܒܝܢܟ ܐܝܟܢܐ ܕܒܫܡܝܐ ܐܦ ܒܐܪܥܐ',
            scriptType: 'syriac',
            phonetic: 'TE-te mal-ku-TAKH neh-WE tsev-ya-NAKH ai-kan-NA d-vash-may-YA af b-ar-A',
            english: 'Your kingdom come, Your will be done, as in heaven, so also on earth.',
            audioKey: 'matt-6-9-13_1'
          }
        ]
      },
      {
        id: 'u7-l3',
        kind: 'practice',
        title: "Lord's Prayer · Bread & Forgiveness",
        subtitle: 'Matthew 6:11–12 (Peshitta)',
        steps: [
          {
            type: 'speak',
            prompt: 'Pray Matthew 6:11 aloud',
            script: 'ܗܒ ܠܢ ܠܚܡܐ ܕܣܘܢܩܢܢ ܝܘܡܢܐ',
            scriptType: 'syriac',
            phonetic: 'HAV lan lach-MA d-sun-qa-NAN yau-ma-NA',
            english: 'Give us the bread of our need this day.',
            audioKey: 'matt-6-9-13_3'
          },
          {
            type: 'speak',
            prompt: 'Pray Matthew 6:12 aloud',
            script: 'ܘܫܒܘܩ ܠܢ ܚܘܒܝܢ ܐܝܟܢܐ ܕܐܦ ܚܢܢ ܫܒܩܢ ܠܚܝܒܝܢ',
            scriptType: 'syriac',
            phonetic: 'wa-sh-VOQ lan chau-BAIN ai-kan-NA d-af ch-NAN sh-VAQN l-chai-ya-VAIN',
            english: 'And forgive us our debts, as we also have forgiven our debtors.',
            audioKey: 'matt-6-9-13_4'
          }
        ]
      },
      {
        id: 'u7-m',
        kind: 'milestone',
        title: 'Calvary Capstone · Kingdom & Glory',
        subtitle: 'Matthew 6:13 — Complete the journey',
        steps: [
          {
            type: 'speak',
            prompt: 'Pray Matthew 6:13a aloud',
            script: 'ܘܠܐ ܬܥܠܢ ܠܢܣܝܘܢܐ ܐܠܐ ܦܨܢ ܡܢ ܒܝܫܐ',
            scriptType: 'syriac',
            phonetic: 'w-LA ta-LAN l-nes-yu-NA el-LA pats-TSAN men bi-SHA',
            english: 'And do not bring us into trial, but deliver us from the evil one.',
            audioKey: 'matt-6-9-13_5'
          },
          {
            type: 'speak',
            prompt: 'Pray the final doxology (Matthew 6:13b) aloud',
            script: 'ܡܛܠ ܕܕܝܠܟ ܗܝ ܡܠܟܘܬܐ ܘܚܝܠܐ ܘܬܫܒܘܚܬܐ ܠܥܠܡ ܥܠܡܝܢ',
            scriptType: 'syriac',
            phonetic: 'me-TUL d-di-LAKH hi mal-ku-TA w-chai-LA w-tesh-buch-TA l-a-LAM al-MIN',
            english: 'For Yours is the kingdom, and the power, and the glory, forever and ever.',
            audioKey: 'matt-6-9-13_6'
          }
        ]
      }
    ]
  }
];
