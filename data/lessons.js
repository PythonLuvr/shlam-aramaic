// Structured Duolingo-style Biblical Aramaic Curriculum
// 100% grounded in Bible_Aramaic_vpod.pdf (John Pappas), Franz Rosenthal,
// Masoretic Daniel (Leningrad Codex), and Peshitta.org / Dukhrana.com.

window.ARAMAIC_UNITS = [
  {
    id: 'unit-1',
    number: 1,
    title: 'Addressing God',
    subtitle: 'Pronouns, core nouns & how Aramaic says "the" and "my"',
    lessons: [
      {
        id: 'u1-l1',
        title: 'I, You, He & God',
        subtitle: '5 words · The "-a" rule',
        vocabIds: ['w-ana', 'w-anta', 'w-hu', 'w-elah', 'w-elaha'],
        steps: [
          {
            type: 'rule',
            title: 'How Aramaic says "the"',
            body: 'Instead of putting "the" in front of a word, Biblical Aramaic attaches an "-a" sound (א) to the END of the noun.',
            exampleScript: 'אֱלָהּ  ←  אֱלָהָא',
            examplePhonetic: 'e-LAH (God)  →  e-la-HA (the God)',
            source: 'Bible_Aramaic_vpod.pdf, Ch. 6 (Nouns)'
          },
          {
            type: 'intro',
            script: 'אֱלָהָא',
            phonetic: 'e-la-HA',
            english: 'God / the God',
            note: 'Emphatic state of אֱלָהּ (e-LAH). Used throughout Daniel.',
            audioKey: 'elaha'
          },
          {
            type: 'intro',
            script: 'אֲנָה',
            phonetic: 'a-NA',
            english: 'I',
            note: 'Independent 1st-person pronoun (Ch. 3, p. 12).',
            audioKey: 'ana'
          },
          {
            type: 'intro',
            script: 'אַנְתָּה',
            phonetic: 'an-TA',
            english: 'You (masculine singular)',
            note: 'Used when addressing God directly in prayer (Ch. 3, p. 12).',
            audioKey: 'anta'
          },
          {
            type: 'intro',
            script: 'הוּא',
            phonetic: 'HU',
            english: 'He',
            note: 'Used in Daniel 2:22 and 6:26 to speak about God.',
            audioKey: 'hu'
          },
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
            type: 'mcq',
            prompt: 'How do you say "You" when addressing God?',
            script: '',
            phonetic: '',
            options: ['אַנְתָּה (an-TA)', 'אֲנָה (a-NA)', 'הוּא (HU)', 'אֱלָהָא (e-la-HA)'],
            answer: 'אַנְתָּה (an-TA)'
          },
          {
            type: 'build',
            prompt: 'Build this sentence: "You are God"',
            hint: 'Aramaic needs no word for "are" — just put "You" + "the God".',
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
        title: 'Father, Lord, Name & Peace',
        subtitle: '4 core prayer nouns',
        vocabIds: ['w-av', 'w-mare', 'w-shum', 'w-shlam'],
        steps: [
          {
            type: 'intro',
            script: 'אַב',
            phonetic: 'AV',
            english: 'Father',
            note: 'Glossary p. 54. With "our" it becomes Abun (Peshitta).',
            audioKey: 'av'
          },
          {
            type: 'intro',
            script: 'מָרֵא',
            phonetic: 'ma-RE',
            english: 'Lord / Master',
            note: 'Glossary p. 56. Used in Daniel 2:47 ("Lord of kings").',
            audioKey: 'mare'
          },
          {
            type: 'intro',
            script: 'שְׁמַיָּא',
            phonetic: 'sh-may-YA',
            english: 'Heaven / the heavens',
            note: 'Always plural in Aramaic, as in "God of heaven" (Dan 2:18).',
            audioKey: 'shmayya'
          },
          {
            type: 'intro',
            script: 'שְׁלָם',
            phonetic: 'sh-LAM',
            english: 'Peace / well-being',
            note: 'Compare Hebrew Shalom — Aramaic shifts "o" to "a" (p. 9).',
            audioKey: 'shlam'
          },
          {
            type: 'mcq',
            prompt: 'Tap the meaning',
            script: 'שְׁמַיָּא',
            phonetic: 'sh-may-YA',
            audioKey: 'shmayya',
            options: ['Heaven', 'Father', 'Lord', 'Peace'],
            answer: 'Heaven'
          },
          {
            type: 'mcq',
            prompt: 'Tap the meaning',
            script: 'מָרֵא',
            phonetic: 'ma-RE',
            audioKey: 'mare',
            options: ['Lord', 'Peace', 'Name', 'God'],
            answer: 'Lord'
          },
          {
            type: 'build',
            prompt: 'Build: "Lord of heaven"',
            hint: 'Put "Lord" followed by "heaven" (construct chain).',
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
        vocabIds: ['w-elahi', 'w-shmeh', 'w-lakh', 'w-li'],
        steps: [
          {
            type: 'rule',
            title: 'Possessive Endings Attach to the End',
            body: 'To say "my", "Your", or "His", attach a short ending directly to the noun or preposition.',
            exampleScript: 'לִי (to me) · לָךְ (to You) · שְׁמֵהּ (His name)',
            examplePhonetic: '-i = my/me · -akh = Your/You · -eh = His',
            source: 'Bible_Aramaic_vpod.pdf, Ch. 3 & Ch. 6'
          },
          {
            type: 'intro',
            script: 'לָךְ',
            phonetic: 'LAKH',
            english: 'To You',
            note: 'Daniel 2:23 opens with לָךְ ("To You, O God of my fathers...").',
            audioKey: 'lakh'
          },
          {
            type: 'intro',
            script: 'לִי',
            phonetic: 'LI',
            english: 'To me',
            note: 'Preposition לְ (to) + 1st-person ending -i (Dan 2:23).',
            audioKey: 'li'
          },
          {
            type: 'intro',
            script: 'שְׁמֵהּ',
            phonetic: 'sh-MEH',
            english: 'His name',
            note: 'שֻׁם (name) + 3ms ending -eh (Dan 2:20).',
            audioKey: 'shmeh'
          },
          {
            type: 'intro',
            script: 'אֱלָהִי',
            phonetic: 'e-la-HI',
            english: 'My God',
            note: 'אֱלָהּ (God) + 1st-person ending -i.',
            audioKey: 'elahi'
          },
          {
            type: 'mcq',
            prompt: 'What does this mean?',
            script: 'לָךְ',
            phonetic: 'LAKH',
            audioKey: 'lakh',
            options: ['To You', 'To me', 'His name', 'My God'],
            answer: 'To You'
          },
          {
            type: 'build',
            prompt: 'Build: "You are my God"',
            hint: 'No word needed for "are" — just "You" + "my God".',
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
        vocabIds: ['w-chai', 'w-qaddish', 'w-tav', 'w-rav'],
        steps: [
          {
            type: 'rule',
            title: 'Adjectives Come AFTER the Noun',
            body: 'In Biblical Aramaic, an adjective follows the noun it describes and matches its state.',
            exampleScript: 'אֱלָהָא חַיָּא',
            examplePhonetic: 'e-la-HA chai-YA (literally: "the God, the living")',
            source: 'Bible_Aramaic_vpod.pdf, Ch. 8 (p. 38)'
          },
          {
            type: 'intro',
            script: 'חַי',
            phonetic: 'CHAI',
            english: 'Living',
            note: 'Glossary p. 55. Emphatic: חַיָּא (chai-YA — "the living").',
            audioKey: 'chai'
          },
          {
            type: 'intro',
            script: 'קַדִּישׁ',
            phonetic: 'qad-DISH',
            english: 'Holy',
            note: 'Glossary p. 57. Root קדשׁ (holiness).',
            audioKey: 'qaddish'
          },
          {
            type: 'intro',
            script: 'טָב',
            phonetic: 'TAV',
            english: 'Good',
            note: 'Glossary p. 55. Compare Hebrew Tov (Aramaic o → a shift).',
            audioKey: 'tav'
          },
          {
            type: 'intro',
            script: 'רַב',
            phonetic: 'RAV',
            english: 'Great',
            note: 'Glossary p. 57. Used of God’s greatness in Daniel.',
            audioKey: 'rav'
          },
          {
            type: 'mcq',
            prompt: 'What does this mean?',
            script: 'קַדִּישׁ',
            phonetic: 'qad-DISH',
            audioKey: 'qaddish',
            options: ['Holy', 'Living', 'Good', 'Great'],
            answer: 'Holy'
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
        vocabIds: ['w-illay', 'w-qayyam', 'w-alam', 'w-malkuta'],
        steps: [
          {
            type: 'intro',
            script: 'עִלַּי',
            phonetic: 'il-LAI',
            english: 'Most High',
            note: 'Glossary p. 57. Emphatic: עִלָּאָה (il-la-A, "the Most High").',
            audioKey: 'illay'
          },
          {
            type: 'intro',
            script: 'קַיָּם',
            phonetic: 'qai-YAM',
            english: 'Enduring / steadfast',
            note: 'Glossary p. 57. From root קום (to stand).',
            audioKey: 'qayyam'
          },
          {
            type: 'intro',
            script: 'עָלַם',
            phonetic: 'a-LAM',
            english: 'Eternity / forever',
            note: 'Glossary p. 57. Emphatic: עָלְמָא (al-MA).',
            audioKey: 'alam'
          },
          {
            type: 'intro',
            script: 'מַלְכוּתָא',
            phonetic: 'mal-khu-TA',
            english: 'The kingdom',
            note: 'From מֶלֶךְ (king). Appears in Daniel 4:34, 6:26 & Matt 6:10.',
            audioKey: 'malkuta'
          },
          {
            type: 'mcq',
            prompt: 'What does this mean?',
            script: 'קַיָּם',
            phonetic: 'qai-YAM',
            audioKey: 'qayyam',
            options: ['Enduring / steadfast', 'Eternity', 'Most High', 'Kingdom'],
            answer: 'Enduring / steadfast'
          },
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
            prompt: 'Speak this aloud (from Daniel 6:26)',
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
    title: 'Connecting Ideas',
    subtitle: 'Prepositions & building full prayer phrases',
    lessons: [
      {
        id: 'u3-l1',
        title: 'In, From, With & Before',
        subtitle: 'Essential prayer prepositions',
        vocabIds: ['w-min', 'w-im', 'w-qodam', 'w-ara'],
        steps: [
          {
            type: 'rule',
            title: 'Short Prepositions Attach to the Word',
            body: 'Single-letter prepositions בְּ (in/on) and לְ (to/for) attach directly to the front of a noun. Longer prepositions stand alone.',
            exampleScript: 'בִּשְׁמַיָּא (in heaven) · בְּאַרְעָא (on earth)',
            examplePhonetic: 'bish-may-YA · be-ar-A',
            source: 'Bible_Aramaic_vpod.pdf, Ch. 8'
          },
          {
            type: 'intro',
            script: 'מִן',
            phonetic: 'MIN',
            english: 'From / out of',
            note: 'Glossary p. 56. E.g., מִן־עָלְמָא ("from eternity").',
            audioKey: 'min'
          },
          {
            type: 'intro',
            script: 'עִם',
            phonetic: 'IM',
            english: 'With',
            note: 'Glossary p. 57. With suffix: עִמֵּהּ ("with Him", Dan 2:22).',
            audioKey: 'im'
          },
          {
            type: 'intro',
            script: 'קֳדָם',
            phonetic: 'qo-DAM',
            english: 'Before / in the presence of',
            note: 'Glossary p. 57. Used constantly in Aramaic prayer ("before God").',
            audioKey: 'qodam'
          },
          {
            type: 'intro',
            script: 'אַרְעָא',
            phonetic: 'ar-A',
            english: 'The earth / land',
            note: 'Page 9 (compare Hebrew Erets — tsade shifts to ayin).',
            audioKey: 'ara'
          },
          {
            type: 'mcq',
            prompt: 'What does this mean?',
            script: 'קֳדָם',
            phonetic: 'qo-DAM',
            audioKey: 'qodam',
            options: ['Before / in the presence of', 'From', 'With', 'Earth'],
            answer: 'Before / in the presence of'
          },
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
      }
    ]
  },
  {
    id: 'unit-4',
    number: 4,
    title: 'Praising & Asking',
    subtitle: 'Core prayer verbs so you can thank, bless, and ask',
    lessons: [
      {
        id: 'u4-l1',
        title: 'Thanking, Praising & Blessing',
        subtitle: 'Participles for "I am praising / giving thanks"',
        vocabIds: ['w-mevarakh', 'w-mehode', 'w-meshabbach'],
        steps: [
          {
            type: 'rule',
            title: 'How to Say "I Praise" Right Now',
            body: 'Biblical Aramaic uses a participle (often starting with מְ "me-") plus אֲנָה ("I") to express present action.',
            exampleScript: 'מְהוֹדֵא וּמְשַׁבַּח אֲנָה',
            examplePhonetic: 'me-ho-DE u-me-shab-BACH a-NA ("I give thanks and praise")',
            source: 'Masoretic Daniel 2:23 & Bible_Aramaic_vpod.pdf Ch. 7'
          },
          {
            type: 'intro',
            script: 'מְבָרַךְ',
            phonetic: 'me-va-RAKH',
            english: 'Blessed',
            note: 'From root ברך ("to bless, praise", Glossary p. 54).',
            audioKey: 'mevarakh'
          },
          {
            type: 'intro',
            script: 'מְהוֹדֵא',
            phonetic: 'me-ho-DE',
            english: 'Giving thanks / acknowledging',
            note: 'Used by Daniel in Dan 2:23.',
            audioKey: 'mehode'
          },
          {
            type: 'intro',
            script: 'מְשַׁבַּח',
            phonetic: 'me-shab-BACH',
            english: 'Praising',
            note: 'From root שׁבח ("to praise").',
            audioKey: 'meshabbach'
          },
          {
            type: 'mcq',
            prompt: 'What does this mean?',
            script: 'מְהוֹדֵא',
            phonetic: 'me-ho-DE',
            audioKey: 'mehode',
            options: ['Giving thanks', 'Blessed', 'Asking', 'Knowing'],
            answer: 'Giving thanks'
          },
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
        subtitle: 'Vocabulary for petition & gratitude',
        vocabIds: ['w-chokhmeta', 'w-gevurta', 'w-yahev', 'w-yada'],
        steps: [
          {
            type: 'intro',
            script: 'חָכְמְתָא',
            phonetic: 'chokh-me-TA',
            english: 'Wisdom',
            note: 'Emphatic of חָכְמָה (Glossary p. 55; Daniel 2:20, 23).',
            audioKey: 'chokhmeta'
          },
          {
            type: 'intro',
            script: 'גְּבוּרְתָא',
            phonetic: 'ge-vur-TA',
            english: 'Might / power',
            note: 'Paired with wisdom in Daniel 2:20 and 2:23.',
            audioKey: 'gevurta'
          },
          {
            type: 'intro',
            script: 'יָהֵב',
            phonetic: 'ya-HEV',
            english: 'Gives / is giving',
            note: 'Peal participle of יהב ("to give", Glossary p. 55).',
            audioKey: 'yahev'
          },
          {
            type: 'intro',
            script: 'יָדַע',
            phonetic: 'ya-DA',
            english: 'Knows',
            note: 'Peal participle of ידע ("to know", Glossary p. 55; Dan 2:22).',
            audioKey: 'yada'
          },
          {
            type: 'mcq',
            prompt: 'What does this mean?',
            script: 'חָכְמְתָא',
            phonetic: 'chokh-me-TA',
            audioKey: 'chokhmeta',
            options: ['Wisdom', 'Might', 'Light', 'Peace'],
            answer: 'Wisdom'
          },
          {
            type: 'build',
            prompt: 'Build: "You give me wisdom"',
            hint: 'Put "You" + "gives" + "to me" + "wisdom".',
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
    title: 'Biblical Prayers Capstone',
    subtitle: 'Speak real passages from Daniel & the Peshitta',
    lessons: [
      {
        id: 'u5-l1',
        title: "Daniel's Blessing (Dan 2:20)",
        subtitle: 'Speak the opening blessing aloud',
        vocabIds: ['w-lehewe'],
        steps: [
          {
            type: 'rule',
            title: 'Expressing a Blessing ("Let it be...")',
            body: 'Biblical Aramaic uses לֶהֱוֵא (le-he-WE, "let it be / may it be") to open a blessing or prayer.',
            exampleScript: 'לֶהֱוֵא שְׁמֵהּ דִּי־אֱלָהָא מְבָרַךְ',
            examplePhonetic: 'le-he-WE sh-MEH di-e-la-HA me-va-RAKH',
            source: 'Masoretic Daniel 2:20'
          },
          {
            type: 'intro',
            script: 'לֶהֱוֵא',
            phonetic: 'le-he-WE',
            english: 'Let it be / may it be',
            note: 'From root הוה ("to be", Glossary p. 55).',
            audioKey: 'lehewe'
          },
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
        id: 'u5-l2',
        title: "The Lord's Prayer — Opening",
        subtitle: 'Classical Syriac Peshitta (Matt 6:9–10)',
        vocabIds: ['w-avun'],
        steps: [
          {
            type: 'rule',
            title: 'Biblical Aramaic → Classical Syriac',
            body: 'The Peshitta uses Syriac script, but you already know almost every root! Notice ܐܒܘܢ (Our Father), ܫܡܝܐ (heaven), ܡܠܟܘܬܟ (Your kingdom), and ܐܪܥܐ (earth).',
            exampleScript: 'ܐܒܘܢ ܕܒܫܡܝܐ',
            examplePhonetic: 'a-VUN d-vash-may-YA (Our Father in heaven)',
            source: 'Peshitta.org & Dukhrana.com (Matthew 6:9)'
          },
          {
            type: 'intro',
            script: 'ܐܒܘܢ ܕܒܫܡܝܐ',
            scriptType: 'syriac',
            phonetic: 'a-VUN d-vash-may-YA',
            english: 'Our Father in heaven',
            note: 'Root ܐܒ (father) + ܫܡܝܐ (heaven).',
            audioKey: 'p_avun'
          },
          {
            type: 'intro',
            script: 'ܢܬܩܕܫ ܫܡܟ',
            scriptType: 'syriac',
            phonetic: 'net-qad-DASH sh-MAKH',
            english: 'Hallowed be Your name',
            note: 'Same roots as Biblical Aramaic קַדִּישׁ (holy) + שֻׁם (name).',
            audioKey: 'p_netqaddash'
          },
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
