// Verified Prayer & Doxology Corpus
// Sources:
// 1. Masoretic Biblical Aramaic (Westminster Leningrad Codex via Sefaria API) + Bible_Aramaic_vpod.pdf (John Pappas) + Rosenthal
// 2. Classical Syriac Peshitta (Matthew 6:9-13) via Peshitta.org Interlinear API & Dukhrana.com (SEDRA)

window.ARAMAIC_PRAYERS = [
  {
    id: 'dan-2-20-23',
    title: "Daniel's Prayer of Praise",
    reference: 'Daniel 2:20–23',
    tradition: 'Biblical Aramaic',
    scriptType: 'hebrew',
    subtitle: 'Old Testament · Masoretic Biblical Aramaic',
    context: 'Daniel blesses the God of heaven after the mystery of the king’s dream is revealed to him in a night vision. One of the richest spoken prayers in Biblical Aramaic.',
    source: 'Masoretic Text (Leningrad Codex, Daniel 2:20–23); vocabulary cross-checked with Bible_Aramaic_vpod.pdf (John Pappas) & Rosenthal.',
    lines: [
      {
        ref: 'Dan 2:20a',
        script: 'לֶהֱוֵא שְׁמֵהּ דִּי־אֱלָהָא מְבָרַךְ מִן־עָלְמָא וְעַד עָלְמָא',
        phonetic: 'le-he-WE shmeh di-e-la-HA me-va-RAKH min-al-MA ve-AD al-MA',
        english: 'Let the name of God be blessed forever and ever,',
        words: [
          { script: 'לֶהֱוֵא', phonetic: 'le-he-WE', meaning: 'let it be / may it be', root: 'הוה (to be)', note: '3ms imperfect jussive with l- prefix (characteristic of Biblical Aramaic)' },
          { script: 'שְׁמֵהּ', phonetic: 'shmeh', meaning: 'His name', root: 'שֻׁם (name)', note: 'Noun + 3ms suffix (-eh)' },
          { script: 'דִּי־אֱלָהָא', phonetic: 'di-e-la-HA', meaning: 'of God', root: 'אֱלָהּ (God)', note: 'דִּי (of/that) + emphatic state אֱלָהָא (the God)' },
          { script: 'מְבָרַךְ', phonetic: 'me-va-RAKH', meaning: 'blessed', root: 'ברך (to bless, praise)', note: 'Pael passive participle, ms' },
          { script: 'מִן־עָלְמָא', phonetic: 'min-al-MA', meaning: 'from eternity', root: 'עָלַם (eternity, forever)', note: 'מִן (from) + emphatic state' },
          { script: 'וְעַד', phonetic: 've-AD', meaning: 'and until / to', root: 'עַד (until)', note: 'Conjunction וְ + preposition עַד' },
          { script: 'עָלְמָא', phonetic: 'al-MA', meaning: 'eternity (forever)', root: 'עָלַם (eternity)', note: 'Idiom: from eternity to eternity' }
        ]
      },
      {
        ref: 'Dan 2:20b',
        script: 'דִּי חָכְמְתָא וּגְבוּרְתָא דִּי לֵהּ־הִיא',
        phonetic: 'di chokh-me-TA u-ge-vur-TA di leh-HI',
        english: 'For wisdom and might belong to Him.',
        words: [
          { script: 'דִּי', phonetic: 'di', meaning: 'for / because', root: 'דִּי (that/for)', note: 'Relative/causal particle' },
          { script: 'חָכְמְתָא', phonetic: 'chokh-me-TA', meaning: 'the wisdom', root: 'חָכְמָה (wisdom)', note: 'Feminine singular emphatic state (-ta)' },
          { script: 'וּגְבוּרְתָא', phonetic: 'u-ge-vur-TA', meaning: 'and the might / power', root: 'גְּבוּרָה (might)', note: 'Feminine singular emphatic state' },
          { script: 'דִּי לֵהּ־הִיא', phonetic: 'di leh-HI', meaning: 'to Him it belongs', root: 'לְ + הִיא', note: 'Literally: "which to Him is it"' }
        ]
      },
      {
        ref: 'Dan 2:21a',
        script: 'וְהוּא מְהַשְׁנֵא עִדָּנַיָּא וְזִמְנַיָּא',
        phonetic: 've-HU me-hash-NE id-da-nay-YA ve-zim-nay-YA',
        english: 'And He changes the times and the seasons;',
        words: [
          { script: 'וְהוּא', phonetic: 've-HU', meaning: 'and He', root: 'הוּא (he)', note: '3ms independent pronoun' },
          { script: 'מְהַשְׁנֵא', phonetic: 'me-hash-NE', meaning: 'changes / alters', root: 'שׁנה (to change)', note: 'Haphel active participle, ms' },
          { script: 'עִדָּנַיָּא', phonetic: 'id-da-nay-YA', meaning: 'the times / moments', root: 'עִדָּן (time, moment)', note: 'Masculine plural emphatic' },
          { script: 'וְזִמְנַיָּא', phonetic: 've-zim-nay-YA', meaning: 'and the seasons / appointed times', root: 'זְמַן (time, turn)', note: 'Masculine plural emphatic' }
        ]
      },
      {
        ref: 'Dan 2:21b',
        script: 'מְהַעְדֵּה מַלְכִין וּמְהָקֵים מַלְכִין',
        phonetic: 'me-ha-DE mal-KHIN u-me-ha-QEIM mal-KHIN',
        english: 'He removes kings and sets up kings;',
        words: [
          { script: 'מְהַעְדֵּה', phonetic: 'me-ha-DE', meaning: 'removes / takes away', root: 'עדה (to pass, take away)', note: 'Haphel participle, ms' },
          { script: 'מַלְכִין', phonetic: 'mal-KHIN', meaning: 'kings', root: 'מֶלֶךְ (king)', note: 'Masculine plural absolute (-in)' },
          { script: 'וּמְהָקֵים', phonetic: 'u-me-ha-QEIM', meaning: 'and raises up / establishes', root: 'קום (to rise, stand)', note: 'Haphel participle, ms' },
          { script: 'מַלְכִין', phonetic: 'mal-KHIN', meaning: 'kings', root: 'מֶלֶךְ (king)', note: 'Masculine plural absolute' }
        ]
      },
      {
        ref: 'Dan 2:21c',
        script: 'יָהֵב חָכְמְתָא לְחַכִּימִין וּמַנְדְּעָא לְיָדְעֵי בִינָה',
        phonetic: 'ya-HEV chokh-me-TA le-chak-ki-MIN u-man-de-A le-yad-EI vi-NA',
        english: 'He gives wisdom to the wise, and knowledge to those who know understanding.',
        words: [
          { script: 'יָהֵב', phonetic: 'ya-HEV', meaning: 'gives / is giving', root: 'יהב (to give)', note: 'Peal active participle, ms' },
          { script: 'חָכְמְתָא', phonetic: 'chokh-me-TA', meaning: 'wisdom', root: 'חָכְמָה (wisdom)', note: 'Emphatic state' },
          { script: 'לְחַכִּימִין', phonetic: 'le-chak-ki-MIN', meaning: 'to the wise', root: 'חַכִּים (wise)', note: 'Preposition לְ + masc. pl.' },
          { script: 'וּמַנְדְּעָא', phonetic: 'u-man-de-A', meaning: 'and knowledge', root: 'ידע (to know)', note: 'Dissimilated nun (mand-a) — hallmark of Aramaic' },
          { script: 'לְיָדְעֵי', phonetic: 'le-yad-EI', meaning: 'to those knowing', root: 'ידע (to know)', note: 'Peal participle, mp construct' },
          { script: 'בִינָה', phonetic: 'vi-NA', meaning: 'understanding / insight', root: 'בין (to discern)', note: 'Feminine singular noun' }
        ]
      },
      {
        ref: 'Dan 2:22',
        script: 'הוּא גָּלֵא עַמִּיקָתָא וּמְסַתְּרָתָא יָדַע מָה בַחֲשׁוֹכָא וּנְהוֹרָא עִמֵּהּ שְׁרֵא',
        phonetic: 'HU ga-LE am-mi-qa-TA u-me-sat-te-ra-TA ya-DA ma va-cha-sho-KHA u-ne-ho-RA im-MEH shre',
        english: 'He reveals the deep and hidden things; He knows what is in the darkness, and the light dwells with Him.',
        words: [
          { script: 'הוּא', phonetic: 'HU', meaning: 'He', root: 'הוּא', note: '3ms pronoun' },
          { script: 'גָּלֵא', phonetic: 'ga-LE', meaning: 'reveals', root: 'גלה (to reveal)', note: 'Peal participle, ms' },
          { script: 'עַמִּיקָתָא', phonetic: 'am-mi-qa-TA', meaning: 'the deep things', root: 'עַמִּיק (deep)', note: 'Feminine plural emphatic' },
          { script: 'וּמְסַתְּרָתָא', phonetic: 'u-me-sat-te-ra-TA', meaning: 'and the hidden things', root: 'סתר (to hide)', note: 'Pael passive participle, fp emphatic' },
          { script: 'יָדַע', phonetic: 'ya-DA', meaning: 'knows', root: 'ידע (to know)', note: 'Peal participle, ms' },
          { script: 'מָה', phonetic: 'ma', meaning: 'what', root: 'מָה (what)', note: 'Interrogative/relative pronoun' },
          { script: 'בַחֲשׁוֹכָא', phonetic: 'va-cha-sho-KHA', meaning: 'in the darkness', root: 'חֲשׁוֹךְ (darkness)', note: 'בְ (in) + emphatic state' },
          { script: 'וּנְהוֹרָא', phonetic: 'u-ne-ho-RA', meaning: 'and the light', root: 'נְהוֹר (light)', note: 'Qere reading (Ketiv: ונהירא)' },
          { script: 'עִמֵּהּ', phonetic: 'im-MEH', meaning: 'with Him', root: 'עִם (with)', note: 'Preposition עִם + 3ms suffix' },
          { script: 'שְׁרֵא', phonetic: 'shre', meaning: 'dwells / abides', root: 'שׁרא (to dwell, loosen)', note: 'Peal passive/intransitive participle' }
        ]
      },
      {
        ref: 'Dan 2:23a',
        script: 'לָךְ אֱלָהּ אֲבָהָתִי מְהוֹדֵא וּמְשַׁבַּח אֲנָה',
        phonetic: 'LAKH e-LAH a-va-ha-TI me-ho-DE u-me-shab-BACH a-NA',
        english: 'To You, O God of my fathers, I give thanks and praise,',
        words: [
          { script: 'לָךְ', phonetic: 'LAKH', meaning: 'to You', root: 'לְ (to)', note: 'Preposition לְ + 2ms suffix (note Qamets in final kaf)' },
          { script: 'אֱלָהּ', phonetic: 'e-LAH', meaning: 'O God (of)', root: 'אֱלָהּ (God)', note: 'Construct state before "my fathers"' },
          { script: 'אֲבָהָתִי', phonetic: 'a-va-ha-TI', meaning: 'my fathers / ancestors', root: 'אַב (father)', note: 'Plural + 1cs suffix (-i)' },
          { script: 'מְהוֹדֵא', phonetic: 'me-ho-DE', meaning: 'giving thanks / acknowledging', root: 'ידה (to thank, praise)', note: 'Haphel participle, ms' },
          { script: 'וּמְשַׁבַּח', phonetic: 'u-me-shab-BACH', meaning: 'and praising', root: 'שׁבח (to praise)', note: 'Pael participle, ms' },
          { script: 'אֲנָה', phonetic: 'a-NA', meaning: 'I', root: 'אֲנָה (I)', note: '1cs independent pronoun' }
        ]
      },
      {
        ref: 'Dan 2:23b',
        script: 'דִּי חָכְמְתָא וּגְבוּרְתָא יְהַבְתְּ לִי',
        phonetic: 'di chokh-me-TA u-ge-vur-TA ye-HAVT li',
        english: 'For You have given me wisdom and might.',
        words: [
          { script: 'דִּי', phonetic: 'di', meaning: 'for / because', root: 'דִּי', note: 'Causal conjunction' },
          { script: 'חָכְמְתָא', phonetic: 'chokh-me-TA', meaning: 'wisdom', root: 'חָכְמָה (wisdom)', note: 'Emphatic state' },
          { script: 'וּגְבוּרְתָא', phonetic: 'u-ge-vur-TA', meaning: 'and might', root: 'גְּבוּרָה (might)', note: 'Emphatic state' },
          { script: 'יְהַבְתְּ', phonetic: 'ye-HAVT', meaning: 'You have given', root: 'יהב (to give)', note: 'Peal perfect, 2ms' },
          { script: 'לִי', phonetic: 'li', meaning: 'to me', root: 'לְ (to)', note: 'Preposition לְ + 1cs suffix' }
        ]
      }
    ]
  },
  {
    id: 'dan-4-34-35',
    title: 'Blessing the Most High',
    reference: 'Daniel 4:34–35 (Masoretic 4:31–32)',
    tradition: 'Biblical Aramaic',
    scriptType: 'hebrew',
    subtitle: 'Old Testament · Masoretic Biblical Aramaic',
    context: 'A royal doxology lifting the eyes to heaven to bless the Most High (Illaya) and the Ever-Living One (Chai Alma).',
    source: 'Masoretic Text (Leningrad Codex, Daniel 4:31–32); verified with Bible_Aramaic_vpod.pdf.',
    lines: [
      {
        ref: 'Dan 4:34a',
        script: 'עַיְנַי לִשְׁמַיָּא נִטְלֵת',
        phonetic: 'ay-NAI lish-may-YA nit-LET',
        english: 'I lifted my eyes to heaven,',
        words: [
          { script: 'עַיְנַי', phonetic: 'ay-NAI', meaning: 'my eyes', root: 'עַיִן (eye)', note: 'Dual/plural + 1cs suffix' },
          { script: 'לִשְׁמַיָּא', phonetic: 'lish-may-YA', meaning: 'to heaven', root: 'שְׁמַיָּא (heaven)', note: 'Preposition לְ + heaven' },
          { script: 'נִטְלֵת', phonetic: 'nit-LET', meaning: 'I lifted up', root: 'נטל (to lift)', note: 'Peal perfect, 1cs' }
        ]
      },
      {
        ref: 'Dan 4:34b',
        script: 'וּלְעִלָּאָה בָּרְכֵת וּלְחַי עָלְמָא שַׁבְּחֵת וְהַדְּרֵת',
        phonetic: 'u-le-il-la-A ba-re-KHET u-le-CHAI al-MA shab-be-CHET ve-had-de-RET',
        english: 'And I blessed the Most High, and I praised and honored Him who lives forever:',
        words: [
          { script: 'וּלְעִלָּאָה', phonetic: 'u-le-il-la-A', meaning: 'and the Most High', root: 'עִלַּי (Most High)', note: 'Qere reading; emphatic state' },
          { script: 'בָּרְכֵת', phonetic: 'ba-re-KHET', meaning: 'I blessed', root: 'ברך (to bless)', note: 'Pael perfect, 1cs' },
          { script: 'וּלְחַי', phonetic: 'u-le-CHAI', meaning: 'and the Living One (of)', root: 'חַי (living)', note: 'Construct before eternity' },
          { script: 'עָלְמָא', phonetic: 'al-MA', meaning: 'eternity (forever)', root: 'עָלַם (eternity)', note: 'Idiom: "the Ever-Living One"' },
          { script: 'שַׁבְּחֵת', phonetic: 'shab-be-CHET', meaning: 'I praised', root: 'שׁבח (to praise)', note: 'Pael perfect, 1cs' },
          { script: 'וְהַדְּרֵת', phonetic: 've-had-de-RET', meaning: 'and I glorified / honored', root: 'הדר (to honor, glorify)', note: 'Pael perfect, 1cs' }
        ]
      },
      {
        ref: 'Dan 4:34c',
        script: 'דִּי שָׁלְטָנֵהּ שָׁלְטָן עָלַם וּמַלְכוּתֵהּ עִם־דָּר וְדָר',
        phonetic: 'di shol-ta-NEH shol-TAN a-LAM u-mal-khu-TEH im-DAR ve-DAR',
        english: 'For His dominion is an everlasting dominion, and His kingdom is from generation to generation.',
        words: [
          { script: 'דִּי', phonetic: 'di', meaning: 'for / whose', root: 'דִּי', note: 'Relative/causal particle' },
          { script: 'שָׁלְטָנֵהּ', phonetic: 'shol-ta-NEH', meaning: 'His dominion', root: 'שָׁלְטָן (dominion, power)', note: 'Noun + 3ms suffix' },
          { script: 'שָׁלְטָן', phonetic: 'shol-TAN', meaning: 'a dominion (of)', root: 'שָׁלְטָן (dominion)', note: 'Construct state' },
          { script: 'עָלַם', phonetic: 'a-LAM', meaning: 'eternity / everlasting', root: 'עָלַם (eternity)', note: 'Absolute state' },
          { script: 'וּמַלְכוּתֵהּ', phonetic: 'u-mal-khu-TEH', meaning: 'and His kingdom', root: 'מַלְכוּ (kingdom)', note: 'Feminine noun + 3ms suffix' },
          { script: 'עִם־דָּר וְדָר', phonetic: 'im-DAR ve-DAR', meaning: 'with generation and generation', root: 'דָּר (generation)', note: 'Idiom: throughout all generations' }
        ]
      }
    ]
  },
  {
    id: 'dan-6-26-27',
    title: 'Doxology to the Living God',
    reference: 'Daniel 6:26–27 (Masoretic 6:27–28)',
    tradition: 'Biblical Aramaic',
    scriptType: 'hebrew',
    subtitle: 'Old Testament · Masoretic Biblical Aramaic',
    context: 'A proclamation of praise to the Living God who rescues, delivers, and performs signs and wonders in heaven and on earth.',
    source: 'Masoretic Text (Leningrad Codex, Daniel 6:27–28); verified with Bible_Aramaic_vpod.pdf.',
    lines: [
      {
        ref: 'Dan 6:26b',
        script: 'דִּי־הוּא אֱלָהָא חַיָּא וְקַיָּם לְעָלְמִין',
        phonetic: 'di-HU e-la-HA chai-YA ve-qai-YAM le-al-MIN',
        english: 'For He is the living God, enduring forever;',
        words: [
          { script: 'דִּי־הוּא', phonetic: 'di-HU', meaning: 'for He (is)', root: 'דִּי + הוּא', note: 'Causal particle + 3ms pronoun' },
          { script: 'אֱלָהָא', phonetic: 'e-la-HA', meaning: 'the God', root: 'אֱלָהּ (God)', note: 'Emphatic state' },
          { script: 'חַיָּא', phonetic: 'chai-YA', meaning: 'the living', root: 'חַי (living)', note: 'Adjective, ms emphatic' },
          { script: 'וְקַיָּם', phonetic: 've-qai-YAM', meaning: 'and enduring / steadfast', root: 'קַיָּם (enduring)', note: 'Adjective from root קום (to stand)' },
          { script: 'לְעָלְמִין', phonetic: 'le-al-MIN', meaning: 'forever (to the ages)', root: 'עָלַם (eternity)', note: 'לְ + masculine plural absolute' }
        ]
      },
      {
        ref: 'Dan 6:26c',
        script: 'וּמַלְכוּתֵהּ דִּי־לָא תִתְחַבַּל וְשָׁלְטָנֵהּ עַד־סוֹפָא',
        phonetic: 'u-mal-khu-TEH di-LA tit-chab-BAL ve-shol-ta-NEH ad-so-FA',
        english: 'And His kingdom shall never be destroyed, and His dominion shall be to the end.',
        words: [
          { script: 'וּמַלְכוּתֵהּ', phonetic: 'u-mal-khu-TEH', meaning: 'and His kingdom', root: 'מַלְכוּ (kingdom)', note: 'Noun + 3ms suffix' },
          { script: 'דִּי־לָא', phonetic: 'di-LA', meaning: 'which not', root: 'לָא (not)', note: 'Relative + negative particle' },
          { script: 'תִתְחַבַּל', phonetic: 'tit-chab-BAL', meaning: 'shall be destroyed', root: 'חבל (to destroy)', note: 'Hithpaal imperfect, 3fs' },
          { script: 'וְשָׁלְטָנֵהּ', phonetic: 've-shol-ta-NEH', meaning: 'and His dominion', root: 'שָׁלְטָן (dominion)', note: 'Noun + 3ms suffix' },
          { script: 'עַד־סוֹפָא', phonetic: 'ad-so-FA', meaning: 'until the end', root: 'סוֹף (end)', note: 'Preposition עַד + emphatic state' }
        ]
      },
      {
        ref: 'Dan 6:27a',
        script: 'מְשֵׁיזִב וּמַצִּל וְעָבֵד אָתִין וְתִמְהִין בִּשְׁמַיָּא וּבְאַרְעָא',
        phonetic: 'me-shei-ZIV u-mats-TSIL ve-a-VED a-TIN ve-tim-HIN bish-may-YA u-ve-ar-A',
        english: 'He delivers and rescues; He works signs and wonders in heaven and on earth.',
        words: [
          { script: 'מְשֵׁיזִב', phonetic: 'me-shei-ZIV', meaning: 'delivers / rescues', root: 'שׁיזב (to deliver)', note: 'Shaphel participle, ms' },
          { script: 'וּמַצִּל', phonetic: 'u-mats-TSIL', meaning: 'and saves / rescues', root: 'נצל (to rescue)', note: 'Haphel participle, ms' },
          { script: 'וְעָבֵד', phonetic: 've-a-VED', meaning: 'and does / performs', root: 'עבד (to do, make)', note: 'Peal participle, ms' },
          { script: 'אָתִין', phonetic: 'a-TIN', meaning: 'signs', root: 'אָת (sign)', note: 'Plural absolute' },
          { script: 'וְתִמְהִין', phonetic: 've-tim-HIN', meaning: 'and wonders', root: 'תְּמַהּ (wonder)', note: 'Plural absolute' },
          { script: 'בִּשְׁמַיָּא', phonetic: 'bish-may-YA', meaning: 'in heaven', root: 'שְׁמַיָּא (heaven)', note: 'בְ (in) + heaven' },
          { script: 'וּבְאַרְעָא', phonetic: 'u-ve-ar-A', meaning: 'and on earth', root: 'אַרְעָא (earth)', note: 'וּבְ (and in/on) + earth' }
        ]
      }
    ]
  },
  {
    id: 'matt-6-9-13',
    title: "The Lord's Prayer (Abun d-bashmayo)",
    reference: 'Matthew 6:9–13 (Peshitta)',
    tradition: 'Aramaic Peshitta (Hebrew script)',
    scriptType: 'hebrew',
    subtitle: 'New Testament · Aramaic Peshitta in Square Script',
    context: 'The prayer Jesus taught His disciples from the Aramaic Peshitta, transliterated letter-for-letter into the same square Hebrew script you learn in Biblical Aramaic.',
    source: 'Peshitta.org Interlinear NT (Matthew 6:9–13) & Dukhrana.com (SEDRA vocalization & morphological parsing), rendered 1-to-1 in square Aramaic/Hebrew script.',
    lines: [
      {
        ref: 'Matt 6:9',
        script: 'אֲבוּן דְּבַשְׁמַיָּא נֶתְקַדַּשׁ שְׁמָךְ',
        phonetic: 'a-VUN d-vash-may-YA net-qad-DASH sh-MAKH',
        english: 'Our Father in heaven, hallowed be Your name.',
        words: [
          { script: 'אֲבוּן', phonetic: 'a-VUN', meaning: 'Our Father', root: 'אַב (father)', note: 'Ab (father) + 1cp suffix (-un)' },
          { script: 'דְּבַשְׁמַיָּא', phonetic: 'd-vash-may-YA', meaning: 'who is in heaven', root: 'שְׁמַיָּא (heaven)', note: 'd- (who) + b- (in) + shmayya (heaven)' },
          { script: 'נֶתְקַדַּשׁ', phonetic: 'net-qad-DASH', meaning: 'hallowed / sanctified be', root: 'קדשׁ (holy)', note: 'Ethpaal imperfect 3ms' },
          { script: 'שְׁמָךְ', phonetic: 'sh-MAKH', meaning: 'Your name', root: 'שֻׁם (name)', note: 'Noun + 2ms suffix (-akh)' }
        ]
      },
      {
        ref: 'Matt 6:10a',
        script: 'תֵּאתֵא מַלְכוּתָךְ נֶהְוֵא צֶבְיָנָךְ',
        phonetic: 'TE-te mal-ku-TAKH neh-WE tsev-ya-NAKH',
        english: 'Your kingdom come, Your will be done,',
        words: [
          { script: 'תֵּאתֵא', phonetic: 'TE-te', meaning: 'may it come', root: 'אתא (to come)', note: 'Peal imperfect 3fs (agrees with fem. malkuta)' },
          { script: 'מַלְכוּתָךְ', phonetic: 'mal-ku-TAKH', meaning: 'Your kingdom', root: 'מלך (king)', note: 'Feminine noun + 2ms suffix' },
          { script: 'נֶהְוֵא', phonetic: 'neh-WE', meaning: 'may it be / be done', root: 'הוא (to be)', note: 'Peal imperfect 3ms' },
          { script: 'צֶבְיָנָךְ', phonetic: 'tsev-ya-NAKH', meaning: 'Your will / desire', root: 'צבא (to desire)', note: 'Noun + 2ms suffix' }
        ]
      },
      {
        ref: 'Matt 6:10b',
        script: 'אַיְכַּנָּא דְּבַשְׁמַיָּא אַף בְּאַרְעָא',
        phonetic: 'ai-kan-NA d-vash-may-YA af b-ar-A',
        english: 'As in heaven, so also on earth.',
        words: [
          { script: 'אַיְכַּנָּא', phonetic: 'ai-kan-NA', meaning: 'just as / in the manner', root: 'איך (as)', note: 'Comparative adverb' },
          { script: 'דְּבַשְׁמַיָּא', phonetic: 'd-vash-may-YA', meaning: 'in heaven', root: 'שְׁמַיָּא (heaven)', note: 'Same form as v. 9' },
          { script: 'אַף', phonetic: 'af', meaning: 'also / so', root: 'אַף (also)', note: 'Same particle as Biblical Aramaic אַף' },
          { script: 'בְּאַרְעָא', phonetic: 'b-ar-A', meaning: 'on earth', root: 'אַרְעָא (earth)', note: 'Compare Biblical Aramaic בְּאַרְעָא' }
        ]
      },
      {
        ref: 'Matt 6:11',
        script: 'הַב לַן לַחְמָא דְּסוּנְקָנַן יַוְמָנָא',
        phonetic: 'HAV lan lach-MA d-sun-qa-NAN yau-ma-NA',
        english: 'Give us the bread of our need this day.',
        words: [
          { script: 'הַב', phonetic: 'HAV', meaning: 'give!', root: 'יהב (to give)', note: 'Peal imperative 2ms (initial yod drops)' },
          { script: 'לַן', phonetic: 'lan', meaning: 'to us', root: 'לְ (to)', note: 'Preposition + 1cp suffix' },
          { script: 'לַחְמָא', phonetic: 'lach-MA', meaning: 'the bread', root: 'לְחֵם (bread)', note: 'Emphatic state' },
          { script: 'דְּסוּנְקָנַן', phonetic: 'd-sun-qa-NAN', meaning: 'of our need', root: 'סנק (to need)', note: 'd- (of) + sunqan (need) + -an (our)' },
          { script: 'יַוְמָנָא', phonetic: 'yau-ma-NA', meaning: 'today / this day', root: 'יוֹם (day)', note: 'Compare Biblical Aramaic יוֹם' }
        ]
      },
      {
        ref: 'Matt 6:12',
        script: 'וַשְׁבוֹק לַן חַוְבַּיְן אַיְכַּנָּא דְּאַף חְנַן שְׁבַקְן לְחַיָּבַיְן',
        phonetic: 'wa-sh-VOQ lan chau-BAIN ai-kan-NA d-af ch-NAN sh-VAQN l-chai-ya-VAIN',
        english: 'And forgive us our debts, as we also have forgiven our debtors.',
        words: [
          { script: 'וַשְׁבוֹק', phonetic: 'wa-sh-VOQ', meaning: 'and forgive / release', root: 'שׁבק (to leave, forgive)', note: 'Peal imperative 2ms' },
          { script: 'לַן', phonetic: 'lan', meaning: 'to us', root: 'לְ', note: 'Preposition + 1cp suffix' },
          { script: 'חַוְבַּיְן', phonetic: 'chau-BAIN', meaning: 'our debts / offenses', root: 'חוב (debt, guilt)', note: 'Plural + 1cp suffix' },
          { script: 'אַיְכַּנָּא דְּאַף', phonetic: 'ai-kan-NA d-af', meaning: 'just as also', root: 'איך + אַף', note: 'Comparative clause' },
          { script: 'חְנַן', phonetic: 'ch-NAN', meaning: 'we', root: 'חְנַן (we)', note: '1cp independent pronoun' },
          { script: 'שְׁבַקְן', phonetic: 'sh-VAQN', meaning: 'we have forgiven', root: 'שׁבק (to forgive)', note: 'Peal perfect 1cp' },
          { script: 'לְחַיָּבַיְן', phonetic: 'l-chai-ya-VAIN', meaning: 'to our debtors / those who wronged us', root: 'חיב (debtor)', note: 'l- + plural + 1cp suffix' }
        ]
      },
      {
        ref: 'Matt 6:13a',
        script: 'וְלָא תַּעְלַן לְנֶסְיוּנָא אֶלָּא פַּצָּן מֶן בִּישָׁא',
        phonetic: 'w-LA ta-LAN l-nes-yu-NA el-LA pats-TSAN men bi-SHA',
        english: 'And do not bring us into trial, but deliver us from the evil one.',
        words: [
          { script: 'וְלָא', phonetic: 'w-LA', meaning: 'and not', root: 'לָא (not)', note: 'Same as Biblical Aramaic וְלָא' },
          { script: 'תַּעְלַן', phonetic: 'ta-LAN', meaning: 'bring us / lead us in', root: 'עלל (to enter)', note: 'Aphel imperfect 2ms + 1cp suffix (Dukhrana)' },
          { script: 'לְנֶסְיוּנָא', phonetic: 'l-nes-yu-NA', meaning: 'into trial / temptation', root: 'נסא (to test)', note: 'l- + emphatic state' },
          { script: 'אֶלָּא', phonetic: 'el-LA', meaning: 'but / rather', root: 'אֶלָּא', note: 'Adversative particle' },
          { script: 'פַּצָּן', phonetic: 'pats-TSAN', meaning: 'deliver us!', root: 'פצא (to deliver)', note: 'Pael imperative 2ms + 1cp suffix (Dukhrana)' },
          { script: 'מֶן', phonetic: 'men', meaning: 'from', root: 'מִן (from)', note: 'Same as Biblical Aramaic מִן' },
          { script: 'בִּישָׁא', phonetic: 'bi-SHA', meaning: 'the evil (one)', root: 'באשׁ (evil)', note: 'Masculine singular emphatic (Dukhrana)' }
        ]
      },
      {
        ref: 'Matt 6:13b',
        script: 'מֶטּוּל דְּדִילָךְ הִי מַלְכוּתָא וְחַיְלָא וְתֶשְׁבּוּחְתָּא לְעָלַם עָלְמִין',
        phonetic: 'me-TUL d-di-LAKH hi mal-ku-TA w-chai-LA w-tesh-buch-TA l-a-LAM al-MIN',
        english: 'For Yours is the kingdom, and the power, and the glory, forever and ever.',
        words: [
          { script: 'מֶטּוּל', phonetic: 'me-TUL', meaning: 'for / because', root: 'מטל', note: 'Causal particle' },
          { script: 'דְּדִילָךְ הִי', phonetic: 'd-di-LAKH hi', meaning: 'Yours is', root: 'דיל (own)', note: '2ms possessive + 3fs enclitic pronoun' },
          { script: 'מַלְכוּתָא', phonetic: 'mal-ku-TA', meaning: 'the kingdom', root: 'מלך (king)', note: 'Compare Daniel 4:34 מַלְכוּתֵהּ' },
          { script: 'וְחַיְלָא', phonetic: 'w-chai-LA', meaning: 'and the power / strength', root: 'חַיִל (power)', note: 'Compare Biblical Aramaic חַיִל' },
          { script: 'וְתֶשְׁבּוּחְתָּא', phonetic: 'w-tesh-buch-TA', meaning: 'and the glory / praise', root: 'שׁבח (to praise)', note: 'Same root as Daniel 2:23 מְשַׁבַּח' },
          { script: 'לְעָלַם עָלְמִין', phonetic: 'l-a-LAM al-MIN', meaning: 'to the age of ages (forever)', root: 'עָלַם (eternity)', note: 'Compare Daniel 6:26 לְעָלְמִין' }
        ]
      }
    ]
  }
];
