// Shlam v3 — Complete 8-Unit Guided Biblical Aramaic Curriculum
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
        title: 'Letters 1–6 (א ב ג ד ה ו)',
        subtitle: 'Trace & hear the first six letters',
        steps: [
          {
            type: 'rule',
            title: 'Right-to-Left & The Dot Rule',
            body: 'Biblical Aramaic is written from right to left. A dot inside בּ makes a hard "b" (boy); without the dot ב sounds like "v" (vine).',
            exampleScript: 'א  ב  ג  ד  ה  ו',
            examplePhonetic: 'Alef (silent) · Bet (b/v) · Gimel (g) · Dalet (d) · He (h) · Vav (v/o/u)',
            source: 'Bible_Aramaic_vpod.pdf, pp. 4–5'
          },
          { type: 'trace', letter: 'א', name: 'Alef', sound: 'Silent consonant carrier', hint: 'Diagonal stroke first, then upper-right and lower-left legs.' },
          { type: 'trace', letter: 'ב', name: 'Bet', sound: 'b (with dot בּ) / v (without dot)', hint: 'Top bar left-to-right, down the right side, wide bottom base.' },
          { type: 'trace', letter: 'ה', name: 'He', sound: 'h as in hay (silent at word end)', hint: 'Roof + right leg, then short detached left leg.' },
          { type: 'trace', letter: 'ו', name: 'Vav', sound: 'v (or vowel o/u)', hint: 'Short top hook straight down — a single vertical stroke.' },
          {
            type: 'mcq',
            prompt: 'Which letter makes the "h" sound?',
            script: '',
            phonetic: '',
            options: ['ה (He)', 'ב (Bet)', 'ד (Dalet)', 'ו (Vav)'],
            answer: 'ה (He)'
          },
          {
            type: 'type',
            prompt: 'Type your first Aramaic word: "Father"',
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
        title: 'Letters 7–12 (ז ח ט י כ ל)',
        subtitle: 'Throat "ch", Yod, Kaf & Lamed',
        steps: [
          {
            type: 'rule',
            title: 'The Throat "ch" & Tall Lamed',
            body: 'ח (Chet) is pronounced from the back of the throat like "ch" in Bach. ל (Lamed) is the tallest letter — it rises above the top line.',
            exampleScript: 'ז  ח  ט  י  כ  ל',
            examplePhonetic: 'Zayin (z) · Chet (ch) · Tet (t) · Yod (y) · Kaf (k/ch) · Lamed (l)',
            source: 'Bible_Aramaic_vpod.pdf, p. 4'
          },
          { type: 'trace', letter: 'ח', name: 'Chet', sound: 'ch as in Bach', hint: 'Like ה, but the left leg connects completely to the roof.' },
          { type: 'trace', letter: 'י', name: 'Yod', sound: 'y as in yes (or vowel i)', hint: 'The smallest letter — hangs near the top line.' },
          { type: 'trace', letter: 'ל', name: 'Lamed', sound: 'l as in lion', hint: 'Tall neck rising above the line, curving down and left.' },
          {
            type: 'mcq',
            prompt: 'Which letter sounds like "ch" in Bach?',
            script: '',
            phonetic: '',
            options: ['ח (Chet)', 'ל (Lamed)', 'י (Yod)', 'ז (Zayin)'],
            answer: 'ח (Chet)'
          },
          {
            type: 'type',
            prompt: 'Type the word for "God" (e-la-HA)',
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
        title: 'Letters 13–17 (מ נ ס ע פ)',
        subtitle: 'Mem, Nun, Ayin & final letter shapes',
        steps: [
          {
            type: 'rule',
            title: 'Final Forms (At the End of a Word)',
            body: 'Five letters change shape when they appear at the END of a word: כ→ך, מ→ם, נ→ן, פ→ף, צ→ץ.',
            exampleScript: 'מ → ם   ·   נ → ן',
            examplePhonetic: 'Mem (m) · Nun (n) · Samekh (s) · Ayin (silent throat) · Pe (p/f)',
            source: 'Bible_Aramaic_vpod.pdf, p. 5'
          },
          { type: 'trace', letter: 'מ', name: 'Mem', sound: 'm as in man (final: ם)', hint: 'Rounded arch with a small opening at the bottom-left.' },
          { type: 'trace', letter: 'נ', name: 'Nun', sound: 'n as in no (final: ן)', hint: 'Narrow top, vertical right stroke, flat bottom foot.' },
          { type: 'trace', letter: 'ע', name: 'Ayin', sound: 'Deep throat silent/voiced', hint: 'Two curved arms meeting at a tilted base.' },
          {
            type: 'mcq',
            prompt: 'What is the final form of מ (Mem) at the end of a word?',
            script: '',
            phonetic: '',
            options: ['ם (Final Mem)', 'ן (Final Nun)', 'ך (Final Kaf)', 'ף (Final Pe)'],
            answer: 'ם (Final Mem)'
          },
          {
            type: 'type',
            prompt: 'Type "With" (IM)',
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
        title: 'Letters 18–22 (צ ק ר שׁ ת)',
        subtitle: 'Shin, Resh, Qof, Tav & your first full word',
        steps: [
          {
            type: 'rule',
            title: 'Shin (שׁ) vs. Sin (שׂ)',
            body: 'A dot on the RIGHT side of שׁ says "sh" (shine). A dot on the LEFT side of שׂ says "s" (sin).',
            exampleScript: 'צ  ק  ר  שׁ  ת',
            examplePhonetic: 'Tsade (ts) · Qof (q) · Resh (r) · Shin (sh) · Tav (t)',
            source: 'Bible_Aramaic_vpod.pdf, p. 4'
          },
          { type: 'trace', letter: 'ש', name: 'Shin', sound: 'sh (dot right) / s (dot left)', hint: 'Curved U-frame with a middle branch inside.' },
          { type: 'trace', letter: 'ר', name: 'Resh', sound: 'r as in run', hint: 'Smooth curved corner from top-left down the right.' },
          { type: 'trace', letter: 'ת', name: 'Tav', sound: 't as in toy', hint: 'Roof + right leg + left leg with a tiny outward foot.' },
          {
            type: 'type',
            prompt: 'Type "Peace" (sh-LAM)',
            english: 'Peace / well-being',
            targetScript: 'שְׁלָם',
            targetConsonants: 'שלם',
            phonetic: 'sh-LAM',
            audioKey: 'shlam',
            keys: ['ש', 'ל', 'ם', 'ר', 'ת', 'א']
          },
          {
            type: 'speak',
            prompt: 'Speak your greeting of peace aloud',
            script: 'שְׁלָם',
            phonetic: 'sh-LAM',
            english: 'Peace.',
            audioKey: 'shlam'
          }
        ]
      }
    ]
  },
  {
    id: 'unit-1',
    number: 1,
    title: 'Addressing God',
    subtitle: 'Pronouns, core nouns & how Aramaic says "the" and "my"',
    lessons: [
      {
        id: 'u1-l1',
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
            script: 'אֱלָהָא',
            phonetic: 'e-la-HA',
            audioKey: 'elaha',
            options: ['God / the God', 'He', 'I', 'Peace'],
            answer: 'God / the God'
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
        title: 'Father, Lord, Heaven & Peace',
        subtitle: '4 core prayer nouns',
        steps: [
          { type: 'intro', script: 'אַב', phonetic: 'AV', english: 'Father', note: 'Glossary p. 54.', audioKey: 'av' },
          { type: 'intro', script: 'מָרֵא', phonetic: 'ma-RE', english: 'Lord / Master', note: 'Glossary p. 56 (Daniel 2:47).', audioKey: 'mare' },
          { type: 'intro', script: 'שְׁמַיָּא', phonetic: 'sh-may-YA', english: 'Heaven / the heavens', note: 'Always plural in Aramaic (Dan 2:18).', audioKey: 'shmayya' },
          { type: 'intro', script: 'שְׁלָם', phonetic: 'sh-LAM', english: 'Peace / well-being', note: 'Compare Hebrew Shalom (o → a shift, p. 9).', audioKey: 'shlam' },
          {
            type: 'mcq',
            prompt: 'Tap the meaning',
            script: 'מָרֵא',
            phonetic: 'ma-RE',
            audioKey: 'mare',
            options: ['Lord', 'Peace', 'Heaven', 'Father'],
            answer: 'Lord'
          },
          {
            type: 'type',
            prompt: 'Type "Lord" (ma-RE)',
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
              { script: 'אַב', phonetic: 'AV' }
            ],
            fullScript: 'מָרֵא שְׁמַיָּא',
            fullPhonetic: 'ma-RE sh-may-YA',
            audioKey: 's_mare_shmayya'
          },
          {
            type: 'speak',
            prompt: 'Speak this aloud',
            script: 'אֱלָהּ שְׁמַיָּא',
            phonetic: 'e-LAH sh-may-YA',
            english: 'God of heaven.',
            audioKey: 's_elah_shmayya'
          }
        ]
      },
      {
        id: 'u1-l3',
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
        id: 'u2-l2',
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
        id: 'u3-l2',
        title: 'We, Our & All (Praying for Others)',
        subtitle: 'Plural pronouns, "all" & "now"',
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
          { type: 'intro', script: 'אֱלָהַנָא', phonetic: 'e-la-ha-NA', english: 'Our God', note: 'Used in Daniel 3:17 ("our God whom we serve").', audioKey: 'elahana' },
          { type: 'intro', script: 'כֹּל', phonetic: 'KOL', english: 'All / every / whole', note: 'Glossary p. 56 & Ch. 10 p. 47.', audioKey: 'kol' },
          { type: 'intro', script: 'כְּעַן', phonetic: 'ke-AN', english: 'Now', note: 'Ch. 10 p. 46; used in Daniel 2:23 ("and now...").', audioKey: 'kean' },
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
        id: 'u4-l2',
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
      }
    ]
  },
  {
    id: 'unit-5',
    number: 5,
    title: 'Asking in Prayer (Imperatives)',
    subtitle: 'Direct prayer requests: "Give!", "Hear!", "Bless!"',
    lessons: [
      {
        id: 'u5-l1',
        title: 'Give!, Hear!, Know! & Bless!',
        subtitle: 'Core prayer imperatives (Ch. 5, 7, 11)',
        steps: [
          {
            type: 'rule',
            title: 'Making a Request (The Imperative)',
            body: 'In prayer, you use the Imperative to ask God directly. Weak verbs starting with י (like יהב "give" and ידע "know") drop the initial י in the imperative!',
            exampleScript: 'יהב → הַב (Give!) · ידע → דַּע (Know!) · שְׁמַע (Hear!)',
            examplePhonetic: 'HAV · DA · sh-MA',
            source: 'Bible_Aramaic_vpod.pdf, Ch. 5 & Ch. 11 (p. 50)'
          },
          { type: 'intro', script: 'הַב', phonetic: 'HAV', english: 'Give!', note: 'Imperative of יהב (initial י drops; Matt 6:11).', audioKey: 'hav' },
          { type: 'intro', script: 'שְׁמַע', phonetic: 'sh-MA', english: 'Hear! / Listen!', note: 'Peal imperative of שׁמע ("to hear, obey", p. 58).', audioKey: 'shma' },
          { type: 'intro', script: 'בָּרֵךְ', phonetic: 'ba-REKH', english: 'Bless!', note: 'Pael imperative of ברך ("to bless", p. 54).', audioKey: 'barekh' },
          { type: 'intro', script: 'רוּחַ', phonetic: 'RU-ach', english: 'Spirit / wind', note: 'Furtive Pathach rule (p. 8): pronounce "a" before final ח.', audioKey: 'ruach' },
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
      }
    ]
  },
  {
    id: 'unit-6',
    number: 6,
    title: 'Past Tense & Negation',
    subtitle: 'Thanking God for what He did & saying "not / there is none"',
    lessons: [
      {
        id: 'u6-l1',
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
            type: 'mcq',
            prompt: 'What does לָא אִיתַי (LA i-TAI) mean?',
            script: 'לָא אִיתַי',
            phonetic: 'LA i-TAI',
            audioKey: 's_la_itai',
            options: ['There is none', 'I blessed', 'You gave', 'Forever'],
            answer: 'There is none'
          },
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
            prompt: 'Speak this thanksgiving aloud (Daniel 2:23b)',
            script: 'דִּי חָכְמְתָא וּגְבוּרְתָא יְהַבְתְּ לִי',
            phonetic: 'di chokh-me-TA u-ge-vur-TA ye-HAVT LI',
            english: 'For You have given me wisdom and might.',
            audioKey: 'dan-2-20-23_7'
          }
        ]
      }
    ]
  },
  {
    id: 'unit-7',
    number: 7,
    title: 'Biblical Prayers Capstone',
    subtitle: 'Speak complete passages from Daniel & the Peshitta',
    lessons: [
      {
        id: 'u7-l1',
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
        title: "The Lord's Prayer — Opening",
        subtitle: 'Classical Syriac Peshitta (Matt 6:9–10)',
        steps: [
          {
            type: 'rule',
            title: 'Biblical Aramaic → Classical Syriac',
            body: 'The Peshitta uses Syriac script, but you already know almost every root! Notice ܐܒܘܢ (Our Father), ܫܡܝܐ (heaven), ܡܠܟܘܬܟ (Your kingdom), and ܐܪܥܐ (earth).',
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
            audioKey: 'p_matt6_9'
          }
        ]
      }
    ]
  }
];
