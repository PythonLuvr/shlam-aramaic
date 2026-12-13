// Verified Script, Vowel, and Pronunciation Reference
// Source: Biblical Aramaic Basic Grammar (John Pappas, Bible_Aramaic_vpod.pdf, pp. 4–9)
// citing Franz Rosenthal, A Grammar of Biblical Aramaic.

window.ARAMAIC_SCRIPT_GUIDE = {
  source: 'Biblical Aramaic Basic Grammar (John Pappas, Bible_Aramaic_vpod.pdf, pp. 4–9) & Rosenthal',
  alphabet: [
    { letter: 'א', final: '', name: 'Alef', translit: '’ (silent)', sound: 'Silent glottal carrier', note: 'Guttural' },
    { letter: 'בּ / ב', final: '', name: 'Bet', translit: 'b / v', sound: 'boy (with dot) / vine (no dot)', note: 'BeGaD KeFaT' },
    { letter: 'גּ / ג', final: '', name: 'Gimel', translit: 'g', sound: 'gold', note: 'BeGaD KeFaT' },
    { letter: 'דּ / ד', final: '', name: 'Dalet', translit: 'd', sound: 'door', note: 'BeGaD KeFaT' },
    { letter: 'ה', final: '', name: 'He', translit: 'h', sound: 'hay (silent at end unless dotted)', note: 'Guttural' },
    { letter: 'ו', final: '', name: 'Vav / Waw', translit: 'v or w', sound: 'vine or way (also vowel o/u)', note: 'Vowel letter' },
    { letter: 'ז', final: '', name: 'Zayin', translit: 'z', sound: 'Zion', note: '' },
    { letter: 'ח', final: '', name: 'Chet', translit: 'ch (ḥ)', sound: 'Bach (throat friction)', note: 'Guttural' },
    { letter: 'ט', final: '', name: 'Tet', translit: 't (ṭ)', sound: 'tall (emphatic t)', note: '' },
    { letter: 'י', final: '', name: 'Yod', translit: 'y', sound: 'yes (also vowel i/e)', note: 'Vowel letter' },
    { letter: 'כּ / כ', final: 'ך', name: 'Kaf', translit: 'k / ch', sound: 'king (dot) / Bach (no dot)', note: 'BeGaD KeFaT · Final ך' },
    { letter: 'ל', final: '', name: 'Lamed', translit: 'l', sound: 'lion', note: '' },
    { letter: 'מ', final: 'ם', name: 'Mem', translit: 'm', sound: 'man', note: 'Final ם' },
    { letter: 'נ', final: 'ן', name: 'Nun', translit: 'n', sound: 'no', note: 'Final ן' },
    { letter: 'ס', final: '', name: 'Samekh', translit: 's', sound: 'sin', note: '' },
    { letter: 'ע', final: '', name: 'Ayin', translit: '‘ (silent)', sound: 'Deep throat silent/voiced', note: 'Guttural' },
    { letter: 'פּ / פ', final: 'ף', name: 'Pe', translit: 'p / f', sound: 'pet (dot) / fat (no dot)', note: 'BeGaD KeFaT · Final ף' },
    { letter: 'צ', final: 'ץ', name: 'Tsade', translit: 'ts (ṣ)', sound: 'nets', note: 'Final ץ' },
    { letter: 'ק', final: '', name: 'Qof', translit: 'q / k', sound: 'king (back of throat)', note: '' },
    { letter: 'ר', final: '', name: 'Resh', translit: 'r', sound: 'run', note: 'Behaves like guttural' },
    { letter: 'שׂ / שׁ', final: '', name: 'Sin / Shin', translit: 's / sh', sound: 'sin (left dot) / shine (right dot)', note: '' },
    { letter: 'תּ / ת', final: '', name: 'Tav', translit: 't / th', sound: 'toy (dot) / throne (no dot)', note: 'BeGaD KeFaT' }
  ],
  vowels: [
    { group: 'a', mark: 'אָ', name: 'Qamets', translit: 'ā', sound: 'a as in car', example: 'אַב (av — father)' },
    { group: 'a', mark: 'אַ', name: 'Pathach', translit: 'ă', sound: 'a as in bat', example: 'בַּת (bat — daughter)' },
    { group: 'e', mark: 'אֵ', name: 'Tsere', translit: 'ē', sound: 'e as in they', example: 'אֵל (el — God)' },
    { group: 'e', mark: 'אֶ', name: 'Seghol', translit: 'ĕ', sound: 'e as in met', example: 'מֶלֶךְ (melekh — king)' },
    { group: 'i', mark: 'אִי', name: 'Hireq-Yod', translit: 'î', sound: 'i as in marine', example: 'דִּין (din — judgment)' },
    { group: 'i', mark: 'אִ', name: 'Hireq', translit: 'ĭ', sound: 'i as in sit', example: 'עִם (im — with)' },
    { group: 'o', mark: 'אוֹ / אֹ', name: 'Holem / Holem-Vav', translit: 'ō / ô', sound: 'o as in row', example: 'יוֹם (yom — day)' },
    { group: 'o', mark: 'אָ', name: 'Qamets-Hatuf', translit: 'ŏ', sound: 'o as in cost (closed unaccented)', example: 'כָּל (kol — all)' },
    { group: 'u', mark: 'אוּ', name: 'Shureq', translit: 'û', sound: 'u as in rule', example: 'הוּא (hu — he)' },
    { group: 'u', mark: 'אֻ', name: 'Qibbuts', translit: 'ŭ', sound: 'u as in rule', example: 'אֻמָּה (ummah — nation)' },
    { group: 'half', mark: 'אְ', name: 'Sheva', translit: 'e / silent', sound: 'Quick "e" at start of syllable, silent at end', example: 'שְׁלָם (shlam — peace)' },
    { group: 'half', mark: 'אֲ / אֱ / אֳ', name: 'Compound Shevas', translit: 'a / e / o', sound: 'Hurried vowel under gutturals (א ה ח ע)', example: 'אֱלָהּ (elah — God)' }
  ],
  speakingRules: [
    {
      title: 'BeGaD KeFaT (The Dot Rule)',
      body: 'Six letters (ב ג ד כ פ ת) take a dot (Daghesh Lene) for a hard sound (b, g, d, k, p, t) and soften without it (v, ch, f, th).',
      source: 'Bible_Aramaic_vpod.pdf, p. 5'
    },
    {
      title: 'Syllables Always Begin with a Consonant',
      body: 'Every Aramaic syllable begins with a consonant and holds one full vowel (or half-vowel). Open syllables end in a vowel (usually long); closed syllables end in a consonant (usually short).',
      source: 'Bible_Aramaic_vpod.pdf, p. 8'
    },
    {
      title: 'Furtive Pathach (Speaking רוּחַ)',
      body: 'When a word ends in a guttural (ח or ע) with a Pathach under it, pronounce the "a" sound BEFORE the final consonant: רוּחַ is spoken "RU-ach" (spirit, wind).',
      source: 'Bible_Aramaic_vpod.pdf, p. 8'
    },
    {
      title: 'Aramaic Emphatic State (-א / -a)',
      body: 'Instead of putting "the" (הַ) at the front like Hebrew, Aramaic attaches "-a" (א) to the END of a noun: אֱלָהּ (God) → אֱלָהָא (the God); עָלַם (eternity) → עָלְמָא (the eternity).',
      source: 'Bible_Aramaic_vpod.pdf, Nouns'
    },
    {
      title: 'Aramaic vs. Hebrew Sound Shifts',
      body: 'Recognize familiar roots across Hebrew & Aramaic: Hebrew "z" → Aramaic "d" (זָהָב → דְּהַב gold); Hebrew "o" → Aramaic "a" (שָׁלוֹם → שְׁלָם peace); Hebrew "ts" → Aramaic "ayin" (אֶרֶץ → אַרְעָא earth).',
      source: 'Bible_Aramaic_vpod.pdf, pp. 8–9'
    }
  ]
};
