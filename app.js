// Shlam v4 — Calm Editorial Biblical Aramaic & Prayer PWA
// Warm neural audio (he-IL-AvriNeural) + real human CC0 recitation for Abun d-bashmayo

(function () {
  'use strict';

  const PROGRESS_KEY = 'shlam_lessons_v2';
  const SRS_KEY = 'shlam_srs_progress_v1';
  const PREFS_KEY = 'shlam_prefs_v2';
  const MY_PRAYERS_KEY = 'shlam_my_prayers_v1';

  const prefs = loadJSON(PREFS_KEY, { phonetics: true, theme: 'light' });
  const completedLessons = new Set(loadJSON(PROGRESS_KEY, []));
  let srs = loadJSON(SRS_KEY, {});
  let myPrayers = loadJSON(MY_PRAYERS_KEY, []);

  const SVG = {
    sun: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>',
    moon: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><path d="M6 4l14 8-14 8z"/></svg>',
    stop: '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><rect x="5" y="5" width="14" height="14" rx="2"/></svg>',
    chev: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
    practice: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
    milestone: '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'
  };

  const state = {
    tab: 'learn',
    openPrayerId: null, // null = Prayer Book Index, string = open prayer reader
    playRate: 1.0,
    playingFullPrayer: false,
    deck: 'learned', // 'learned' | 'prayer' | 'all'
    reviewMode: 'read', // 'read' | 'listen'
    dailyCount: 0,
    dailyGoal: 5,
    currentCard: null,
    cardRevealed: false,
    guideTab: 'alphabet',
    activeLesson: null,
    lessonQueue: [],
    stepIndex: 0,
    stepSolved: false,
    stepAttemptedWrong: false,
    mcqPick: null,
    mcqWrongPick: null,
    buildChosen: [],
    showBuildHints: false,
    hideTraceArrows: false,
    typeInputMode: 'type', // 'type' | 'write'
    showWordOutline: false,
    wordWriteRevealed: false,
    wordCanvasHasInk: false,
    matchLeftSel: null,
    matchRightSel: null,
    matchSolvedIds: new Set(),
    matchLeftOrder: [],
    matchRightOrder: [],
    dictCat: 'all',
    dictQuery: '',
    typedAnswer: '',
  };

  const audioPlayer = new Audio();
  audioPlayer.preload = 'auto';
  audioPlayer.playsInline = true;
  let currentAudio = null;
  let activeRecorder = null;
  let strokeAnimFrame = null;
  let strokeAnimTimer = null;
  let autoPlayTimer = null;

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  }

  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  // ==================== PREFS ====================
  function applyPrefs() {
    document.documentElement.dataset.theme = prefs.theme;
    document.getElementById('btn-theme').innerHTML = prefs.theme === 'dark' ? SVG.sun : SVG.moon;
    document.getElementById('btn-phonetics').classList.toggle('active', prefs.phonetics);
    saveJSON(PREFS_KEY, prefs);
  }

  document.getElementById('btn-theme').addEventListener('click', () => {
    prefs.theme = prefs.theme === 'dark' ? 'light' : 'dark';
    applyPrefs();
  });

  document.getElementById('btn-phonetics').addEventListener('click', () => {
    prefs.phonetics = !prefs.phonetics;
    applyPrefs();
    if (state.tab === 'pray') renderPrayer();
    if (state.activeLesson) renderLessonStep();
  });

  // ==================== AUDIO ====================
  function playAudio(audioKey, rate = 1.0, btnEl = null) {
    if (!audioKey) return;
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.onended = null;
      currentAudio.onerror = null;
    }
    document.querySelectorAll('.btn-audio.playing').forEach((b) => b.classList.remove('playing'));

    audioPlayer.src = `audio/${audioKey}.mp3`;
    audioPlayer.playbackRate = rate;
    currentAudio = audioPlayer;
    if (btnEl) btnEl.classList.add('playing');
    audioPlayer.onended = () => { if (btnEl) btnEl.classList.remove('playing'); };
    audioPlayer.onerror = () => { if (btnEl) btnEl.classList.remove('playing'); };
    audioPlayer.play().catch(() => { if (btnEl) btnEl.classList.remove('playing'); });
  }

  function audioButtonsHTML(audioKey, small = false) {
    if (!audioKey) return '';
    const cls = small ? 'btn-audio btn-audio-sm' : 'btn-audio';
    return `
      <div class="audio-row" ${small ? 'style="margin:0;"' : ''}>
        <button class="${cls}" data-play="${audioKey}" data-rate="1">${SVG.play} Listen</button>
        <button class="${cls}" data-play="${audioKey}" data-rate="0.75">0.75×</button>
      </div>`;
  }

  // ==================== NAVIGATION ====================
  function setTab(name) {
    if (typeof stopFullPrayer === 'function') stopFullPrayer();
    state.tab = name;
    document.querySelectorAll('.tab-panel').forEach((p) => {
      p.classList.toggle('active', p.id === 'tab-' + name);
    });
    document.querySelectorAll('.nav-tab').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === name);
    });
    if (name === 'learn') renderLearnPath();
    if (name === 'pray') renderPrayer();
    if (name === 'review') renderFlashcard();
    if (name === 'dictionary') renderDictionary();
  }

  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => setTab(btn.dataset.tab));
  });

  // ==================== LEARN PATH (UNBROKEN BIBLICAL BACKDROP JOURNEY) ====================
  let hasAutoScrolled = false;

  function renderLearnPath() {
    const units = window.ARAMAIC_UNITS;
    const allLessons = [];
    const eraSpans = [];

    units.forEach((unit) => {
      const startIdx = allLessons.length;
      unit.lessons.forEach((lesson) => {
        allLessons.push({ lesson, unit });
      });
      eraSpans.push({
        unit,
        startIdx,
        endIdx: allLessons.length - 1,
        era: (window.BIBLICAL_ERAS && window.BIBLICAL_ERAS[unit.id]) || { era: unit.title, scripture: '', image: '' }
      });
    });

    const doneCount = allLessons.filter((item) => completedLessons.has(item.lesson.id)).length;
    const pct = allLessons.length ? Math.round((doneCount / allLessons.length) * 100) : 0;

    document.getElementById('path-progress-label').textContent =
      `${doneCount} of ${allLessons.length} steps · Eden to New Jerusalem`;
    document.getElementById('path-bar-fill').style.width = `${pct}%`;

    const nextEntry = allLessons.find((item) => !completedLessons.has(item.lesson.id));
    const container = document.getElementById('unit-path');
    container.className = '';
    container.innerHTML = '';

    // Spacious unbroken S-curve across all 33 stepping stones
    const stepY = 132;
    const topPad = 78;
    const totalH = topPad + (allLessons.length - 1) * stepY + 120;
    const svgW = 560;

    const pts = allLessons.map((_, i) => {
      const xPct = 50 + Math.sin(i * 0.85) * 26;
      return {
        xPct,
        x: (xPct / 100) * svgW,
        y: topPad + i * stepY
      };
    });

    const canvas = document.createElement('div');
    canvas.className = 'journey-canvas';
    canvas.style.height = `${totalH}px`;

    // Layer 1: Soft watercolor biblical backdrops (4-5 stones per era = generous scenic room)
    eraSpans.forEach((span, idx) => {
      const yStart = pts[span.startIdx].y;
      const yEnd = pts[span.endIdx].y;
      const bgTop = Math.max(0, yStart - 84);
      const bgH = (yEnd - yStart) + 178;

      const bg = document.createElement('div');
      bg.className = 'era-backdrop';
      bg.style.top = `${bgTop}px`;
      bg.style.height = `${bgH}px`;
      bg.innerHTML = `<img src="${esc(span.era.image)}?v=9" alt="" loading="${idx < 2 ? 'eager' : 'lazy'}">`;
      canvas.appendChild(bg);

      // Quiet era title tucked into the open margin opposite the era's first stone
      const whisperSide = pts[span.startIdx].xPct > 50 ? 'side-left' : 'side-right';
      const w = document.createElement('div');
      w.className = `era-whisper ${whisperSide}`;
      w.style.top = `${yStart - 24}px`;
      w.innerHTML = `
        <div class="era-whisper-loc">${esc(span.era.era)}</div>
        <div class="era-whisper-title">${esc(span.unit.title)}</div>`;
      canvas.appendChild(w);
    });

    // Layer 2: Continuous unbroken SVG trail from Stone 1 -> Stone 33
    let pathsSVG = '';
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const midY = (a.y + b.y) / 2;
      const d = `M ${a.x} ${a.y} C ${a.x} ${midY}, ${b.x} ${midY}, ${b.x} ${b.y}`;
      const segDone = completedLessons.has(allLessons[i].lesson.id);
      pathsSVG += segDone
        ? `<path d="${d}" fill="none" stroke="var(--sage)" stroke-width="2.6" stroke-linecap="round"/>`
        : `<path d="${d}" fill="none" stroke="var(--border)" stroke-width="2.2" stroke-dasharray="5 6" stroke-linecap="round"/>`;
    }
    const svgEl = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svgEl.setAttribute('class', 'journey-trail-svg');
    svgEl.setAttribute('viewBox', `0 0 ${svgW} ${totalH}`);
    svgEl.setAttribute('preserveAspectRatio', 'none');
    svgEl.innerHTML = pathsSVG;
    canvas.appendChild(svgEl);

    // Layer 3: Stepping Stones (New, Practice, Era Milestone)
    allLessons.forEach((item, i) => {
      const { lesson } = item;
      const kind = lesson.kind || 'new';
      const isDone = completedLessons.has(lesson.id);
      const isCurrent = nextEntry && nextEntry.lesson.id === lesson.id;

      const glyph = isDone
        ? SVG.check
        : kind === 'milestone'
          ? SVG.milestone
          : kind === 'practice'
            ? SVG.practice
            : i + 1;

      const node = document.createElement('div');
      node.className = 'stone-node';
      node.style.left = `${pts[i].xPct}%`;
      node.style.top = `${pts[i].y}px`;
      node.innerHTML = `
        ${isCurrent ? '<span class="stone-callout">Continue</span>' : ''}
        <button class="stone-btn kind-${kind} ${isDone ? 'done' : ''} ${isCurrent ? 'current' : ''}" aria-label="${esc(lesson.title)}">
          ${glyph}
        </button>
        <span class="stone-caption">${esc(lesson.title)}</span>`;
      node.querySelector('.stone-btn').addEventListener('click', () => startLesson(lesson));
      canvas.appendChild(node);
    });

    container.appendChild(canvas);

    if (!hasAutoScrolled && doneCount > 0) {
      hasAutoScrolled = true;
      const cur = canvas.querySelector('.stone-btn.current');
      if (cur) setTimeout(() => cur.scrollIntoView({ behavior: 'smooth', block: 'center' }), 150);
    }
  }

  // ==================== WORD LEXICON & TAP-TO-PEEK (v11) ====================
  function stripVowels(str) {
    return String(str || '').replace(/[\u0591-\u05C7\s\-־]/g, '');
  }

  const WORD_LEXICON = (function buildWordLexicon() {
    const exact = new Map();
    const stripped = new Map();

    function register(script, info) {
      if (!script) return;
      const clean = String(script).trim();
      if (!clean) return;
      const prev = exact.get(clean) || {};
      exact.set(clean, {
        phonetic: prev.phonetic || info.phonetic || '',
        english: prev.english || info.english || '',
        audioKey: prev.audioKey || info.audioKey || ''
      });
      const st = stripVowels(clean);
      if (st) {
        const prevS = stripped.get(st) || {};
        stripped.set(st, {
          phonetic: prevS.phonetic || info.phonetic || '',
          english: prevS.english || info.english || '',
          audioKey: prevS.audioKey || info.audioKey || ''
        });
      }
    }

    // 1. Explicit compound/lesson tokens with dedicated audio clips
    const compoundTokens = {
      'וְרַב': { phonetic: 've-rav', english: 'and great', audioKey: 'tok_verav' },
      'חַיָּא': { phonetic: 'chai-ya', english: 'the living', audioKey: 'tok_chaiya' },
      'לְעָלְמִין': { phonetic: 'le-al-min', english: 'forever', audioKey: 'tok_lealmin' },
      'בִּשְׁמַיָּא': { phonetic: 'bi-shmay-ya', english: 'in heaven', audioKey: 'tok_bishmayya' },
      'וּבְאַרְעָא': { phonetic: 'u-ve-ar-a', english: 'and on earth', audioKey: 'tok_uveara' },
      'וּמְשַׁבַּח': { phonetic: 'u-me-shab-bach', english: 'and praising', audioKey: 'tok_umeshabbach' },
      'דִּי־אֱלָהָא': { phonetic: 'di e-la-ha', english: 'of God', audioKey: 'tok_di_elaha' },
      'לַנָא': { phonetic: 'la-na', english: 'to us', audioKey: 'tok_lana' },
      'אֱלָהּ': { phonetic: 'e-lah', english: 'God (of…)', audioKey: 'tok_elah' },
      'דִּי': { phonetic: 'di', english: 'who / that / for', audioKey: 'tok_di' },
      'וּגְבוּרְתָא': { phonetic: 'u-ge-vur-ta', english: 'and might', audioKey: 'tok_ugevurta' },
      'וְאַנְתָּה': { phonetic: 've-an-ta', english: 'and You', audioKey: 'tok_veanta' },
      'וְחָכְמְתָא': { phonetic: 've-chokh-me-ta', english: 'and wisdom', audioKey: 'tok_vechokhmeta' },
      'מִן־עָלְמָא': { phonetic: 'min al-ma', english: 'from eternity', audioKey: 'tok_min_alma' },
      'וְעַד': { phonetic: 've-ad', english: 'and until', audioKey: 'tok_vead' },
      'עָלְמָא': { phonetic: 'al-ma', english: 'eternity / forever', audioKey: 'tok_alma' },
      'וִיקָר': { phonetic: 'vi-QAR', english: 'and honor', audioKey: 'p2_viqar' },
      'וּמְהוֹדֵא': { phonetic: 'u-me-ho-DE', english: 'and giving thanks', audioKey: 'p2_umehode' },
      'וְדִין': { phonetic: 've-DIN', english: 'and justice', audioKey: 'p2_vedin' },
      'וִישֵׁיזִב': { phonetic: 'vi-shei-ZIV', english: 'and will deliver', audioKey: 'p2_visheiziv' },
      'וּשְׁלָם': { phonetic: 'u-sh-LAM', english: 'and peace', audioKey: 'p2_ushlam' },
      'שָׁלְטָנֵהּ': { phonetic: 'shol-ta-NEH', english: 'His dominion', audioKey: 'p2_sholtaneh' }
    };
    Object.keys(compoundTokens).forEach((k) => register(k, compoundTokens[k]));

    // 2. All lesson intro cards (verified audio + meanings)
    (window.ARAMAIC_UNITS || []).forEach((u) => {
      u.lessons.forEach((l) => {
        l.steps.forEach((s) => {
          if (s.type === 'intro') {
            register(s.script, { phonetic: s.phonetic, english: s.english, audioKey: s.audioKey });
          }
        });
      });
    });

    // 3. Prayer Core & Glossary vocabulary
    (window.ARAMAIC_VOCAB || []).forEach((v) => {
      register(v.aramaic, { phonetic: v.phonetic, english: v.english, audioKey: v.audioKey });
    });

    // 4. Verified prayer words (Daniel & Peshitta Lord's Prayer)
    (window.ARAMAIC_PRAYERS || []).forEach((p) => {
      p.lines.forEach((ln) => {
        ln.words.forEach((w) => {
          register(w.script, { phonetic: w.phonetic, english: w.meaning });
        });
      });
    });

    // 5. All 22 individual alphabet letters + final forms mapped to spoken phonetic SOUNDS
    const letterAudioMap = {
      'א': 'snd_alef', 'ב': 'snd_bet', 'ג': 'snd_gimel', 'ד': 'snd_dalet',
      'ה': 'snd_he', 'ו': 'snd_vav', 'ז': 'snd_zayin', 'ח': 'snd_chet',
      'ט': 'snd_tet', 'י': 'snd_yod', 'כ': 'snd_kaf', 'ך': 'snd_kaf',
      'ל': 'snd_lamed', 'מ': 'snd_mem', 'ם': 'snd_mem', 'נ': 'snd_nun',
      'ן': 'snd_nun', 'ס': 'snd_samekh', 'ע': 'snd_ayin', 'פ': 'snd_pe',
      'ף': 'snd_pe', 'צ': 'snd_tsadi', 'ץ': 'snd_tsadi', 'ק': 'snd_qof',
      'ר': 'snd_resh', 'ש': 'snd_shin', 'ת': 'snd_tav'
    };
    ((window.ARAMAIC_SCRIPT_GUIDE && window.ARAMAIC_SCRIPT_GUIDE.alphabet) || []).forEach((a) => {
      const variants = String(a.letter || '').split('/').map((s) => s.trim()).filter(Boolean);
      if (a.final) variants.push(a.final.trim());
      variants.forEach((v) => {
        const bare = stripVowels(v);
        const audioKey = letterAudioMap[bare] || '';
        register(v, { phonetic: a.sound, english: `Letter: ${a.name}`, audioKey });
        if (bare && bare !== v) register(bare, { phonetic: a.sound, english: `Letter: ${a.name}`, audioKey });
      });
    });

    return { exact, stripped, letterAudioMap };
  })();

  function lookupWord(raw) {
    if (!raw) return null;
    const clean = String(raw).trim().replace(/^[\s.,;:!?()·→←]+|[\s.,;:!?()·→←]+$/g, '');
    if (!clean || /^[A-Za-z0-9\s\-']+$/i.test(clean)) return null;
    if (WORD_LEXICON.exact.has(clean)) return WORD_LEXICON.exact.get(clean);
    const st = stripVowels(clean);
    if (st && WORD_LEXICON.stripped.has(st)) return WORD_LEXICON.stripped.get(st);
    return null;
  }

  // Verified gender, 1-word tone, and plain-English real-life usage sentence
  // (grounded in Pappas, Rosenthal, Masoretic Daniel & Peshitta)
  const WORD_CONTEXT = (function buildWordContext() {
    const entries = {
      'אַב': { gender: 'Masculine', tone: 'Everyday', use: 'Use this for your biological father or ancestors.' },
      'אַבָּא': { gender: 'Masculine', tone: 'Holy', use: 'Use this when calling on God as Father in prayer.' },
      'אֲבָהָתִי': { gender: 'Masculine', tone: 'Everyday', use: 'Use this when referring to your forefathers or ancestors.' },
      'אֱלָהָא': { gender: 'Masculine', tone: 'Holy', use: 'Use this when speaking to or about the one true God.' },
      'אֱלָהּ': { gender: 'Masculine', tone: 'Holy', use: 'Use this for God before another word (like "God of heaven").' },
      'אֱלָהִי': { gender: 'Masculine', tone: 'Holy', use: 'Use this when addressing God personally as "my God."' },
      'אֱלָהַנָא': { gender: 'Masculine', tone: 'Holy', use: 'Use this when praying together as "our God."' },
      'עִלַּי': { gender: 'Masculine', tone: 'Holy', use: 'Use this exclusively for God ("Most High") — never for a person.' },
      'עִלָּאָה': { gender: 'Masculine', tone: 'Holy', use: 'Use this exclusively for God ("the Most High") — never for a person.' },
      'מָרֵא': { gender: 'Masculine', tone: 'Formal', use: 'Use this as a respectful title for God or a king.' },
      'אַנְתָּה': { gender: 'Masculine', tone: 'Formal', use: 'Use this for "You" when speaking to God or a man.' },
      'וְאַנְתָּה': { gender: 'Masculine', tone: 'Formal', use: 'Use this for "and You" when speaking to God or a man.' },
      'לָךְ': { gender: 'Masculine', tone: 'Formal', use: 'Use this for "to You" when praying to God or speaking to a man.' },
      'שְׁמֵהּ': { gender: 'Masculine', tone: 'Holy', use: 'Use this when honoring God’s name ("His name").' },
      'אֲנָה': { gender: 'Neutral', tone: 'Everyday', use: 'Use this for "I" — works for any speaker.' },
      'אֲנַחְנָא': { gender: 'Neutral', tone: 'Everyday', use: 'Use this for "we" when praying or speaking as a group.' },
      'הוּא': { gender: 'Masculine', tone: 'Everyday', use: 'Use this for "He" when speaking about God or a man.' },
      'לִי': { gender: 'Neutral', tone: 'Everyday', use: 'Use this for "to me" — works for any speaker.' },
      'לַנָא': { gender: 'Neutral', tone: 'Everyday', use: 'Use this for "to us" when praying for yourself and others.' },
      'שְׁמַיָּא': { gender: 'Masculine', tone: 'Everyday', use: 'Use this for heaven or the sky (always plural in Aramaic).' },
      'בִּשְׁמַיָּא': { gender: 'Masculine', tone: 'Everyday', use: 'Use this for "in heaven" when praying or reading scripture.' },
      'שְׁלָם': { gender: 'Masculine', tone: 'Everyday', use: 'Use this as a greeting or when praying for peace.' },
      'חַי': { gender: 'Masculine', tone: 'Prayer', use: 'Use this to describe God as "living" (or anything alive).' },
      'חַיָּא': { gender: 'Masculine', tone: 'Prayer', use: 'Use this to describe God as "the living" God.' },
      'קַדִּישׁ': { gender: 'Masculine', tone: 'Holy', use: 'Use this for "holy" when describing God or sacred things.' },
      'טָב': { gender: 'Masculine', tone: 'Everyday', use: 'Use this for "good" — works for God, people, or everyday things.' },
      'רַב': { gender: 'Masculine', tone: 'Formal', use: 'Use this for "great" when honoring God or something mighty.' },
      'וְרַב': { gender: 'Masculine', tone: 'Formal', use: 'Use this for "and great" when honoring God.' },
      'קַיָּם': { gender: 'Masculine', tone: 'Prayer', use: 'Use this to describe God as steadfast and enduring.' },
      'עָלַם': { gender: 'Masculine', tone: 'Everyday', use: 'Use this for eternity or forever.' },
      'עָלְמָא': { gender: 'Masculine', tone: 'Everyday', use: 'Use this for eternity or the world.' },
      'לְעָלְמִין': { gender: 'Masculine', tone: 'Prayer', use: 'Use this at the end of praise to say "forever."' },
      'מַלְכוּתָא': { gender: 'Feminine', tone: 'Formal', use: 'Use this for God’s kingdom or an earthly kingdom.' },
      'מִן': { gender: 'Neutral', tone: 'Everyday', use: 'Use this for "from" or "out of" in any sentence.' },
      'עִם': { gender: 'Neutral', tone: 'Everyday', use: 'Use this for "with" — works for God, people, or things.' },
      'קֳדָם': { gender: 'Neutral', tone: 'Formal', use: 'Use this for "before" when standing in the presence of God or a king.' },
      'אַרְעָא': { gender: 'Feminine', tone: 'Everyday', use: 'Use this for the earth or land.' },
      'וּבְאַרְעָא': { gender: 'Feminine', tone: 'Everyday', use: 'Use this for "and on earth."' },
      'כֹּל': { gender: 'Neutral', tone: 'Everyday', use: 'Use this for "all" or "every" in any sentence.' },
      'כְּעַן': { gender: 'Neutral', tone: 'Everyday', use: 'Use this for "now" when transitioning in prayer or speech.' },
      'דִּי': { gender: 'Neutral', tone: 'Everyday', use: 'Use this connector for "that," "who," or "of."' },
      'מְבָרַךְ': { gender: 'Masculine', tone: 'Prayer', use: 'Use this when blessing God ("blessed be").' },
      'מְהוֹדֵא': { gender: 'Masculine', tone: 'Prayer', use: 'Use this when a man says "I give thanks" to God.' },
      'מְשַׁבַּח': { gender: 'Masculine', tone: 'Prayer', use: 'Use this when a man says "I praise" God.' },
      'וּמְשַׁבַּח': { gender: 'Masculine', tone: 'Prayer', use: 'Use this when a man says "and I praise" God.' },
      'חָכְמְתָא': { gender: 'Feminine', tone: 'Everyday', use: 'Use this when asking God for wisdom or praising His wisdom.' },
      'וְחָכְמְתָא': { gender: 'Feminine', tone: 'Everyday', use: 'Use this for "and wisdom" in prayer.' },
      'גְּבוּרְתָא': { gender: 'Feminine', tone: 'Formal', use: 'Use this for might or power (often praising God’s strength).' },
      'וּגְבוּרְתָא': { gender: 'Feminine', tone: 'Formal', use: 'Use this for "and might" when praising God.' },
      'יָהֵב': { gender: 'Masculine', tone: 'Prayer', use: 'Use this to say God "gives" (or any male subject gives).' },
      'יָדַע': { gender: 'Masculine', tone: 'Prayer', use: 'Use this to say God "knows" (or any male subject knows).' },
      'הַב': { gender: 'Masculine', tone: 'Prayer', use: 'Use this to ask God directly: "Give!" (male listener).' },
      'שְׁמַע': { gender: 'Masculine', tone: 'Prayer', use: 'Use this to ask God directly: "Hear!" (male listener).' },
      'בָּרֵךְ': { gender: 'Masculine', tone: 'Prayer', use: 'Use this to ask God directly: "Bless!" (male listener).' },
      'רוּחַ': { gender: 'Feminine', tone: 'Everyday', use: 'Use this for spirit, breath, or wind.' },
      'לֵב': { gender: 'Masculine', tone: 'Everyday', use: 'Use this for heart or inner mind.' },
      'יַד': { gender: 'Feminine', tone: 'Everyday', use: 'Use this for hand or power.' },
      'יוֹם': { gender: 'Masculine', tone: 'Everyday', use: 'Use this for day.' },
      'נְהוֹרָא': { gender: 'Masculine', tone: 'Everyday', use: 'Use this for light (physical or spiritual).' },
      'בָּרְכֵת': { gender: 'Neutral', tone: 'Prayer', use: 'Use this for "I blessed" — works for any speaker.' },
      'יְהַבְתְּ': { gender: 'Masculine', tone: 'Prayer', use: 'Use this to thank God: "You have given" (male listener).' },
      'לָא': { gender: 'Neutral', tone: 'Everyday', use: 'Use this for "no" or "not" in any sentence.' },
      'אִיתַי': { gender: 'Neutral', tone: 'Everyday', use: 'Use this for "there is" in any sentence.' },
      'לֶהֱוֵא': { gender: 'Masculine', tone: 'Prayer', use: 'Use this to open a blessing: "May it be."' },
      'אֲבוּן': { gender: 'Masculine', tone: 'Holy', use: 'Use this when praying to God as "Our Father."' },
      'אֲבוּן דְּבַשְׁמַיָּא': { gender: 'Masculine', tone: 'Holy', use: 'Use this to open the Lord’s Prayer ("Our Father in heaven").' },
      'נֶתְקַדַּשׁ שְׁמָךְ': { gender: 'Masculine', tone: 'Holy', use: 'Use this in prayer to honor God’s name ("Hallowed be Your name").' },
      'מֶלֶךְ': { gender: 'Masculine', tone: 'Formal', use: 'Use this for an earthly king or for God ("King of heaven").' },
      'עַם': { gender: 'Masculine', tone: 'Everyday', use: 'Use this for a people, community, or nation.' },
      'עֲבֵד': { gender: 'Masculine', tone: 'Formal', use: 'Use this for a servant (often calling yourself a servant of God).' },
      'מַלְאַךְ': { gender: 'Masculine', tone: 'Holy', use: 'Use this for an angel or God’s messenger.' },
      'יְקָר': { gender: 'Masculine', tone: 'Formal', use: 'Use this for honor or glory (often given to God).' },
      'וִיקָר': { gender: 'Masculine', tone: 'Formal', use: 'Use this for "and honor" in praise.' },
      'שָׁלְטָן': { gender: 'Masculine', tone: 'Formal', use: 'Use this for dominion, rule, or authority.' },
      'שָׁלְטָנֵהּ': { gender: 'Masculine', tone: 'Holy', use: 'Use this for "His dominion" when honoring God’s rule.' },
      'עַמְמַיָּא': { gender: 'Masculine', tone: 'Everyday', use: 'Use this for "the peoples" or all nations (plural).' },
      'אֱלָהִין': { gender: 'Masculine', tone: 'Formal', use: 'Use this for "gods" (plural) or in Daniel’s court speech.' },
      'מְצַלֵּא': { gender: 'Masculine', tone: 'Prayer', use: 'Use this when a man says "I am praying" (Daniel 6:11).' },
      'בָּעֵא': { gender: 'Masculine', tone: 'Prayer', use: 'Use this when a man says "I am seeking" or asking God.' },
      'בַּיִת': { gender: 'Masculine', tone: 'Everyday', use: 'Use this for a home, family house, or the house of God.' },
      'מִלָּה': { gender: 'Feminine', tone: 'Everyday', use: 'Use this for a word, speech, or matter.' },
      'אֲמַר': { gender: 'Masculine', tone: 'Everyday', use: 'Use this for "he said" or "he spoke."' },
      'חָזֵה': { gender: 'Masculine', tone: 'Everyday', use: 'Use this for "seeing" or "beholding" (male subject).' },
      'מְהַלֵּךְ': { gender: 'Masculine', tone: 'Everyday', use: 'Use this for "walking" — physical or walking with God.' },
      'קָם': { gender: 'Masculine', tone: 'Everyday', use: 'Use this for "he rose" or "he stood up."' },
      'וּמְהוֹדֵא': { gender: 'Masculine', tone: 'Prayer', use: 'Use this when a man says "and giving thanks" to God.' },
      'רַחֲמִין': { gender: 'Masculine', tone: 'Prayer', use: 'Use this when asking God for mercy or compassion.' },
      'קְשֹׁט': { gender: 'Masculine', tone: 'Formal', use: 'Use this for truth or faithfulness.' },
      'דִּין': { gender: 'Masculine', tone: 'Formal', use: 'Use this for justice, fairness, or judgment.' },
      'וְדִין': { gender: 'Masculine', tone: 'Formal', use: 'Use this for "and justice."' },
      'אֹרְחָתֵהּ': { gender: 'Feminine', tone: 'Holy', use: 'Use this for "His ways" when praising God’s paths (Daniel 4:34).' },
      'יָכִל': { gender: 'Masculine', tone: 'Prayer', use: 'Use this to say God (or a man) "is able."' },
      'יְשֵׁיזִב': { gender: 'Masculine', tone: 'Prayer', use: 'Use this to declare "He will deliver / save" (Daniel 3:17).' },
      'וִישֵׁיזִב': { gender: 'Masculine', tone: 'Prayer', use: 'Use this for "and He will deliver / save."' },
      'אֶבְרֵךְ': { gender: 'Neutral', tone: 'Prayer', use: 'Use this for "I will bless" — works for any speaker.' },
      'יִפְלְחוּן': { gender: 'Masculine', tone: 'Prayer', use: 'Use this for "they will serve" or worship God (Daniel 7:14).' },
      'חַיִל': { gender: 'Masculine', tone: 'Everyday', use: 'Use this for strength, courage, or power.' },
      'רְבוּ': { gender: 'Feminine', tone: 'Formal', use: 'Use this for greatness or majesty (often praising God).' },
      'עִדָּן': { gender: 'Masculine', tone: 'Everyday', use: 'Use this for a time, season, or appointed moment.' },
      'בַּר אֱנָשׁ': { gender: 'Masculine', tone: 'Holy', use: 'Use this for "Son of Man" (Daniel 7:13 — Jesus’ title for Himself).' },
      'וּשְׁלָם': { gender: 'Masculine', tone: 'Everyday', use: 'Use this for "and peace" in prayer or greeting.' },
      'לָא יֶעְדֵּה': { gender: 'Masculine', tone: 'Holy', use: 'Use this for "will not pass away" (Daniel 7:14).' },
      'כָּל עַמְמַיָּא': { gender: 'Masculine', tone: 'Everyday', use: 'Use this for "all the peoples" or all nations.' }
    };
    const exact = new Map();
    const stripped = new Map();
    Object.keys(entries).forEach((k) => {
      exact.set(k, entries[k]);
      const st = stripVowels(k);
      if (st && !stripped.has(st)) stripped.set(st, entries[k]);
    });
    return { exact, stripped };
  })();

  function lookupWordContext(raw) {
    if (!raw) return null;
    const clean = String(raw).trim().replace(/^[\s.,;:!?()·→←]+|[\s.,;:!?()·→←]+$/g, '');
    if (!clean) return null;
    if (WORD_CONTEXT.exact.has(clean)) return WORD_CONTEXT.exact.get(clean);
    const st = stripVowels(clean);
    if (st && WORD_CONTEXT.stripped.has(st)) return WORD_CONTEXT.stripped.get(st);
    return null;
  }

  function contextTagsHTML(raw) {
    const ctx = lookupWordContext(raw);
    if (!ctx) return '';
    return `
      <div class="ctx-tags">
        <span class="ctx-tag">${esc(ctx.gender)}</span>
        <span class="ctx-tag tone">${esc(ctx.tone)}</span>
      </div>
      ${ctx.use ? `<div class="ctx-use">${esc(ctx.use)}</div>` : ''}`;
  }

  function renderPeekPhrase(text, scriptCls, fontSize = '2.05rem') {
    const tokens = String(text || '').trim().split(/\s+/).filter(Boolean);
    let interactiveCount = 0;
    const parts = tokens.map((tok) => {
      const hit = lookupWord(tok);
      if (hit && (hit.english || hit.audioKey)) {
        interactiveCount += 1;
        return `<button type="button" class="peek-word ${scriptCls}" style="font-size:${fontSize};" data-peek="${esc(tok)}">${esc(tok)}</button>`;
      }
      return `<span class="${scriptCls}" style="font-size:${fontSize};align-self:center;color:var(--ink-soft);">${esc(tok)}</span>`;
    }).join('');
    return {
      interactiveCount,
      html: `<div class="peek-flow">${parts}</div><div id="lesson-peek-pill" class="peek-pill hidden"></div>`
    };
  }

  // ==================== LESSON RUNNER (v13 SMOOTH LOOP) ====================
  function cancelStepTimers() {
    if (strokeAnimFrame) { cancelAnimationFrame(strokeAnimFrame); strokeAnimFrame = null; }
    if (strokeAnimTimer) { clearTimeout(strokeAnimTimer); strokeAnimTimer = null; }
    if (autoPlayTimer) { clearTimeout(autoPlayTimer); autoPlayTimer = null; }
  }

  function shuffleArr(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function resetStepInteractionState(nextStep = null) {
    state.stepSolved = false;
    state.stepAttemptedWrong = false;
    state.mcqPick = null;
    state.mcqWrongPick = null;
    state.buildChosen = [];
    state.showBuildHints = false;
    state.hideTraceArrows = false;
    state.typeInputMode = (nextStep && nextStep.preferWrite) ? 'write' : 'type';
    state.showWordOutline = false;
    state.wordWriteRevealed = false;
    state.wordCanvasHasInk = false;
    state.matchLeftSel = null;
    state.matchRightSel = null;
    state.matchSolvedIds = new Set();
    if (nextStep && nextStep.type === 'match' && Array.isArray(nextStep.pairs)) {
      state.matchLeftOrder = shuffleArr(nextStep.pairs);
      let r = shuffleArr(nextStep.pairs);
      // Avoid identical top-to-bottom alignment
      if (r.length > 1 && r.every((p, idx) => p.id === state.matchLeftOrder[idx].id)) {
        r.push(r.shift());
      }
      state.matchRightOrder = r;
    } else {
      state.matchLeftOrder = [];
      state.matchRightOrder = [];
    }
    state.typedAnswer = '';
  }

  function startLesson(lesson) {
    state.activeLesson = lesson;
    state.lessonQueue = lesson.steps.map((step) => ({ step, isRetry: false, missedOnce: false }));
    state.stepIndex = 0;
    resetStepInteractionState(state.lessonQueue[0] ? state.lessonQueue[0].step : null);
    document.getElementById('lesson-overlay').classList.remove('hidden');
    renderLessonStep(true);
  }

  function closeLesson() {
    cancelStepTimers();
    if (currentAudio) { currentAudio.pause(); currentAudio = null; }
    state.activeLesson = null;
    state.lessonQueue = [];
    document.getElementById('lesson-overlay').classList.add('hidden');
    renderLearnPath();
  }

  function clearFeedback() {
    const fb = document.getElementById('lesson-feedback');
    if (fb) {
      fb.className = 'lesson-feedback hidden';
      fb.textContent = '';
    }
  }

  function showFeedback(kind, text) {
    const fb = document.getElementById('lesson-feedback');
    if (fb) {
      fb.className = `lesson-feedback ${kind}`;
      fb.textContent = text;
    }
  }

  function buildTraceOverlaySVG(strokeData, hidden = false) {
    if (!strokeData || !strokeData.strokes || !strokeData.strokes.length) return '';
    const paths = strokeData.strokes.map((st, idx) => `
      <path class="guide-stroke-path" data-stroke-idx="${idx}" d="${st.d}"
            fill="none" stroke="var(--sage)" stroke-width="2.4"
            stroke-dasharray="4 4" stroke-linecap="round" opacity="0.62"
            marker-end="url(#stroke-arrow)"/>
    `).join('');

    const badges = strokeData.strokes.map((st, idx) => {
      const sx = st.start[0];
      const sy = st.start[1];
      return `
        <circle cx="${sx}" cy="${sy}" r="9.5" fill="var(--sage)" opacity="0.92"/>
        <text x="${sx}" y="${sy + 3.5}" text-anchor="middle"
              font-family="var(--font-sans)" font-size="10.5" font-weight="600" fill="#fdfcf8">${idx + 1}</text>`;
    }).join('');

    return `
      <svg id="trace-overlay" class="trace-overlay ${hidden ? 'hidden' : ''}" viewBox="0 0 220 220" aria-hidden="true">
        <defs>
          <marker id="stroke-arrow" viewBox="0 0 10 10" refX="7" refY="5"
                  markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
            <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--sage)"/>
          </marker>
        </defs>
        ${paths}
        ${badges}
        <circle id="trace-pen-dot" cx="0" cy="0" r="6" fill="var(--sage)" stroke="#fdfcf8" stroke-width="2" opacity="0"/>
      </svg>`;
  }

  function animateLetterStrokes() {
    if (strokeAnimFrame) { cancelAnimationFrame(strokeAnimFrame); strokeAnimFrame = null; }
    if (strokeAnimTimer) { clearTimeout(strokeAnimTimer); strokeAnimTimer = null; }
    const overlay = document.getElementById('trace-overlay');
    const dot = document.getElementById('trace-pen-dot');
    if (!overlay || !dot || overlay.classList.contains('hidden')) return;
    const paths = Array.from(overlay.querySelectorAll('.guide-stroke-path'));
    if (!paths.length) return;

    let idx = 0;

    function runStroke() {
      if (idx >= paths.length || overlay.classList.contains('hidden')) {
        dot.setAttribute('opacity', '0');
        return;
      }
      const path = paths[idx];
      const len = path.getTotalLength();
      const duration = Math.max(480, Math.min(950, len * 4.5));
      const startTime = performance.now();
      dot.setAttribute('opacity', '0.95');

      function frame(now) {
        if (overlay.classList.contains('hidden')) {
          dot.setAttribute('opacity', '0');
          return;
        }
        const rawT = Math.min(1, (now - startTime) / duration);
        // Smooth ease-in-out
        const t = rawT < 0.5 ? 2 * rawT * rawT : -1 + (4 - 2 * rawT) * rawT;
        const pt = path.getPointAtLength(len * t);
        dot.setAttribute('cx', pt.x.toFixed(1));
        dot.setAttribute('cy', pt.y.toFixed(1));

        if (rawT < 1) {
          strokeAnimFrame = requestAnimationFrame(frame);
        } else {
          idx += 1;
          strokeAnimTimer = setTimeout(runStroke, 240);
        }
      }
      strokeAnimFrame = requestAnimationFrame(frame);
    }

    runStroke();
  }

  function initTraceCanvas() {
    const canvas = document.getElementById('trace-canvas');
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = 220 * dpr;
    canvas.height = 220 * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--sage').trim() || '#4e6e50';

    let drawing = false;
    const getPos = (e) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    canvas.addEventListener('pointerdown', (e) => {
      drawing = true;
      canvas.setPointerCapture(e.pointerId);
      const p = getPos(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!drawing) return;
      const p = getPos(e);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });
    const stop = () => { drawing = false; };
    canvas.addEventListener('pointerup', stop);
    canvas.addEventListener('pointercancel', stop);

    const clearBtn = document.getElementById('trace-clear');
    if (clearBtn) clearBtn.addEventListener('click', () => ctx.clearRect(0, 0, 220, 220));

    const replayBtn = document.getElementById('trace-replay');
    if (replayBtn) {
      replayBtn.addEventListener('click', () => {
        // Watching the stroke temporarily ensures the arrows are visible
        if (state.hideTraceArrows) {
          state.hideTraceArrows = false;
          const ov = document.getElementById('trace-overlay');
          if (ov) ov.classList.remove('hidden');
          const tog = document.getElementById('trace-toggle-arrows');
          if (tog) tog.textContent = 'Hide arrows';
        }
        animateLetterStrokes();
      });
    }

    const toggleBtn = document.getElementById('trace-toggle-arrows');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        state.hideTraceArrows = !state.hideTraceArrows;
        const ov = document.getElementById('trace-overlay');
        if (ov) ov.classList.toggle('hidden', state.hideTraceArrows);
        if (state.hideTraceArrows) {
          if (strokeAnimFrame) { cancelAnimationFrame(strokeAnimFrame); strokeAnimFrame = null; }
          if (strokeAnimTimer) { clearTimeout(strokeAnimTimer); strokeAnimTimer = null; }
        }
        toggleBtn.textContent = state.hideTraceArrows ? 'Show arrows' : 'Hide arrows';
      });
    }
  }

  function initWordWriteCanvas() {
    const canvas = document.getElementById('word-trace-canvas');
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(240, Math.round(rect.width || 310));
    const h = Math.max(120, Math.round(rect.height || 152));
    const dpr = window.devicePixelRatio || 1;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--sage').trim() || '#4e6e50';

    let drawing = false;
    const getPos = (e) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    canvas.addEventListener('pointerdown', (e) => {
      drawing = true;
      canvas.setPointerCapture(e.pointerId);
      const p = getPos(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      if (!state.wordCanvasHasInk) {
        state.wordCanvasHasInk = true;
        const nb = document.getElementById('lesson-next-btn');
        if (nb) nb.disabled = false;
      }
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!drawing) return;
      const p = getPos(e);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    });
    const stop = () => { drawing = false; };
    canvas.addEventListener('pointerup', stop);
    canvas.addEventListener('pointercancel', stop);

    const clearBtn = document.getElementById('word-clear');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        ctx.clearRect(0, 0, w, h);
        state.wordCanvasHasInk = false;
        if (!state.wordWriteRevealed && !state.stepSolved) {
          const nb = document.getElementById('lesson-next-btn');
          if (nb) nb.disabled = true;
        }
      });
    }

    const outlineBtn = document.getElementById('word-toggle-outline');
    if (outlineBtn) {
      outlineBtn.addEventListener('click', () => {
        state.showWordOutline = !state.showWordOutline;
        const g = document.getElementById('word-trace-guide');
        if (g) g.classList.toggle('hidden', !state.showWordOutline);
        outlineBtn.textContent = state.showWordOutline ? 'Hide outline' : 'Show outline';
      });
    }
  }

  function renderLessonStep(isNewStep = false) {
    cancelStepTimers();
    const lesson = state.activeLesson;
    if (!lesson) return;

    const total = state.lessonQueue.length;
    const isComplete = state.stepIndex >= total;
    const fillPct = Math.round((Math.min(state.stepIndex, total) / Math.max(1, total)) * 100);
    document.getElementById('lesson-progress-fill').style.width = `${fillPct}%`;

    const currentItem = !isComplete ? state.lessonQueue[state.stepIndex] : null;
    if (isComplete) {
      document.getElementById('lesson-step-count').textContent = '';
    } else if (currentItem.isRetry) {
      const remaining = total - state.stepIndex;
      document.getElementById('lesson-step-count').textContent = `Review · ${remaining} left`;
    } else {
      document.getElementById('lesson-step-count').textContent = `${state.stepIndex + 1} / ${total}`;
    }

    const stage = document.getElementById('lesson-stage');
    const nextBtn = document.getElementById('lesson-next-btn');
    if (isNewStep) clearFeedback();

    const enterCls = isNewStep ? 'step-enter' : '';

    if (isComplete) {
      completedLessons.add(lesson.id);
      saveJSON(PROGRESS_KEY, Array.from(completedLessons));
      syncProgress();
      const recapItems = buildLessonRecapItems(lesson);
      const recapHTML = recapItems.length ? `
        <div class="recap-label">Quick recap · Tap to hear</div>
        <div class="recap-grid">
          ${recapItems.map((it) => `
            <button type="button" class="recap-chip" ${it.audioKey ? `data-play="${esc(it.audioKey)}"` : `data-sound-key="${esc(it.soundKey)}"`}>
              <span class="rc-scr ${it.scriptCls || ''}" dir="rtl">${esc(it.script)}</span>
              <span class="rc-sub">${esc(it.sub)}</span>
            </button>`).join('')}
        </div>` : '';

      stage.innerHTML = `
        <div class="open-card ${enterCls}">
          <div class="display-script script-hebrew" dir="rtl">שְׁלָם</div>
          <h2 class="display-english">${esc(lesson.title)}</h2>
          <p class="meta-line">Lesson complete.</p>
          ${recapHTML}
        </div>`;
      nextBtn.textContent = 'Return to lessons';
      nextBtn.disabled = false;
      return;
    }

    const step = currentItem.step;
    const retryBadgeHTML = currentItem.isRetry ? `<div class="retry-badge">Let's try this one again</div>` : '';
    const scriptCls = step.scriptType === 'syriac' ? 'script-syriac' : 'script-hebrew';
    let autoPlayKey = null;

    if (step.type === 'rule') {
      const peek = renderPeekPhrase(step.exampleScript, scriptCls, '1.75rem');
      stage.innerHTML = `
        <div class="open-card ${enterCls}">
          <h2 class="step-prompt">${esc(step.title)}</h2>
          <p style="margin:0;">${esc(step.body)}</p>
          <div class="rule-example">
            ${peek.interactiveCount > 0 ? peek.html : `<div class="display-script ${scriptCls}" style="font-size:1.75rem;" dir="rtl">${esc(step.exampleScript)}</div>`}
            ${prefs.phonetics ? `<div class="display-phonetic" style="font-size:0.9rem;">${esc(step.examplePhonetic)}</div>` : ''}
          </div>
          ${peek.interactiveCount > 0 ? `<p class="footnote" style="margin-top:0.45rem;">Tap underlined words to hear</p>` : ''}
        </div>`;
      nextBtn.textContent = 'Continue';
      nextBtn.disabled = false;
    } else if (step.type === 'match') {
      const leftHTML = state.matchLeftOrder.map((p) => {
        const isDone = state.matchSolvedIds.has(p.id);
        const isSel = state.matchLeftSel === p.id;
        return `<button type="button" class="match-tile is-script ${isDone ? 'matched' : ''} ${isSel ? 'selected' : ''}" data-match-left="${esc(p.id)}" dir="rtl">${esc(p.left)}</button>`;
      }).join('');
      const rightHTML = state.matchRightOrder.map((p) => {
        const isDone = state.matchSolvedIds.has(p.id);
        const isSel = state.matchRightSel === p.id;
        return `<button type="button" class="match-tile ${isDone ? 'matched' : ''} ${isSel ? 'selected' : ''}" data-match-right="${esc(p.id)}">${esc(p.right)}</button>`;
      }).join('');

      stage.innerHTML = `
        <div class="open-card ${enterCls}">
          <h2 class="step-prompt">${esc(step.prompt || 'Match the pairs')}</h2>
          <p class="step-guide">Tap a letter, then its match</p>
          <div class="match-grid">
            <div class="match-col">${leftHTML}</div>
            <div class="match-col">${rightHTML}</div>
          </div>
        </div>`;
      const allDone = state.matchSolvedIds.size >= (step.pairs ? step.pairs.length : 0);
      nextBtn.textContent = 'Continue';
      nextBtn.disabled = !allDone;
    } else if (step.type === 'trace') {
      const strokeData = window.ARAMAIC_STROKES && window.ARAMAIC_STROKES[step.letter];
      if (strokeData && strokeData.audioKey) autoPlayKey = strokeData.audioKey;
      stage.innerHTML = `
        <div class="open-card ${enterCls}">
          <h2 class="step-prompt">${esc(step.sound)}</h2>
          <div class="trace-letter-name">Letter name: ${esc(step.name)}</div>
          <div class="trace-wrap">
            <div class="trace-guide" dir="rtl">${esc(step.letter)}</div>
            ${buildTraceOverlaySVG(strokeData, state.hideTraceArrows)}
            <canvas id="trace-canvas" class="trace-canvas"></canvas>
          </div>
          <p class="footnote">${esc(step.hint || 'Trace the letter.')}</p>
          <div class="trace-controls">
            ${strokeData && strokeData.audioKey ? `<button class="btn-audio btn-audio-sm" data-play="${strokeData.audioKey}" data-rate="1">${SVG.play} Listen</button>` : ''}
            ${strokeData ? `<button type="button" id="trace-replay" class="btn-audio btn-audio-sm">Watch stroke</button>` : ''}
            ${strokeData ? `<button type="button" id="trace-toggle-arrows" class="link-btn">${state.hideTraceArrows ? 'Show arrows' : 'Hide arrows'}</button>` : ''}
            <button type="button" id="trace-clear" class="link-btn">Clear</button>
          </div>
        </div>`;
      initTraceCanvas();
      if (strokeData && !state.hideTraceArrows) {
        strokeAnimTimer = setTimeout(() => animateLetterStrokes(), 260);
      }
      nextBtn.textContent = 'Continue';
      nextBtn.disabled = false;
    } else if (step.type === 'breakdown') {
      if (step.audioKey) autoPlayKey = step.audioKey;
      const tilesHTML = (step.parts || []).map((pt) => `
        <button type="button" class="breakdown-tile" data-sound-key="${esc(pt.char)}">
          <span class="bt-char" dir="rtl">${esc(pt.char)}</span>
          <span class="bt-sound">${esc(pt.sound)}</span>
          <span class="bt-note">${esc(pt.note || '')}</span>
        </button>`).join('');

      stage.innerHTML = `
        <div class="open-card ${enterCls}">
          <p class="step-guide" style="margin-top:0;">Tap each letter · Right to left</p>
          <div class="display-script ${scriptCls}" dir="rtl">${esc(step.script)}</div>
          ${prefs.phonetics ? `<div class="display-phonetic">${esc(step.phonetic)}</div>` : ''}
          <div class="display-english">${esc(step.english)}</div>
          ${contextTagsHTML(step.script)}
          ${audioButtonsHTML(step.audioKey)}
          <div class="breakdown-row">${tilesHTML}</div>
          <p class="footnote">${esc(step.explanation || '')}</p>
        </div>`;
      nextBtn.textContent = 'Continue';
      nextBtn.disabled = false;
    } else if (step.type === 'type') {
      if (step.audioKey) autoPlayKey = step.audioKey;
      const isWrite = state.typeInputMode === 'write';
      const modeToggleHTML = `
        <div class="type-mode-bar">
          <div class="mode-switch" role="group" aria-label="Input mode">
            <button type="button" class="mode-btn ${!isWrite ? 'active' : ''}" data-tmode="type">Type</button>
            <button type="button" class="mode-btn ${isWrite ? 'active' : ''}" data-tmode="write">Write</button>
          </div>
        </div>`;

      if (isWrite) {
        stage.innerHTML = `
          <div class="open-card ${enterCls}">
            ${retryBadgeHTML}
            <h2 class="step-prompt">${esc(step.prompt)}</h2>
            ${modeToggleHTML}
            <p class="step-guide">Write right to left · Compare when done</p>
            ${prefs.phonetics ? `<div class="display-phonetic">${esc(step.phonetic)}</div>` : ''}
            ${audioButtonsHTML(step.audioKey)}
            <div class="word-trace-wrap">
              <div class="word-trace-line"></div>
              <div id="word-trace-guide" class="word-trace-guide ${state.showWordOutline ? '' : 'hidden'}" dir="rtl">${esc(step.targetScript)}</div>
              <canvas id="word-trace-canvas" class="trace-canvas"></canvas>
            </div>
            <div class="trace-controls">
              <button type="button" id="word-toggle-outline" class="link-btn">${state.showWordOutline ? 'Hide outline' : 'Show outline'}</button>
              <button type="button" id="word-clear" class="link-btn">Clear</button>
            </div>
            <div id="write-reveal-slot"></div>
          </div>`;
        initWordWriteCanvas();
        nextBtn.textContent = state.stepSolved ? 'Continue' : (state.wordWriteRevealed ? 'Got it · Continue' : 'Check');
        nextBtn.disabled = !state.stepSolved && !state.wordWriteRevealed && !state.wordCanvasHasInk;
      } else {
        const vowelBtnsHTML = getVowelButtonsForTarget(step.targetScript).map((v) => `
          <button type="button" class="vowel-btn" data-vowel="${v.cls}" data-vowel-mark="${esc(v.mark)}" aria-label="Vowel ${v.label}">
            <span class="vb-mark">◌${v.mark}</span>
            <span class="vb-lbl">${v.label}</span>
          </button>`).join('');

        const keysHTML = (step.keys || []).map((k) =>
          `<button type="button" class="key-btn" data-key="${esc(k)}">${esc(k)}</button>`
        ).join('') + `<button type="button" class="key-btn key-back" data-key-back ${state.stepSolved ? 'disabled' : ''}>⌫</button>`;

        stage.innerHTML = `
          <div class="open-card ${enterCls}">
            ${retryBadgeHTML}
            <h2 class="step-prompt">${esc(step.prompt)}</h2>
            ${modeToggleHTML}
            <p class="step-guide">Tap a letter, then a vowel mark</p>
            ${prefs.phonetics ? `<div class="display-phonetic">${esc(step.phonetic)}</div>` : ''}
            ${audioButtonsHTML(step.audioKey)}
            <input id="type-input" class="type-input" dir="rtl" lang="arc" autocomplete="off" spellcheck="false"
                   placeholder="Type here" value="${esc(state.typedAnswer)}" ${state.stepSolved ? 'disabled' : ''}>
            <div class="vowel-bar" aria-label="Vowel marks">${vowelBtnsHTML}</div>
            <div class="keypad">${keysHTML}</div>
            ${!state.stepSolved ? `
              <div class="step-sub-actions">
                <button type="button" id="btn-type-hint" class="link-btn">Hint</button>
                ${state.stepAttemptedWrong ? `<button type="button" id="btn-show-answer" class="link-btn">Show answer</button>` : ''}
              </div>` : ''}
          </div>`;
        const inp = document.getElementById('type-input');
        if (inp) {
          inp.addEventListener('input', () => {
            if (state.stepSolved) return;
            const prevLen = state.typedAnswer.length;
            state.typedAnswer = inp.value;
            if (state.typedAnswer.length > prevLen) {
              const lastRaw = state.typedAnswer.slice(-1);
              const vCls = vowelClassOf(lastRaw);
              if (vCls) {
                playAudio(`vow_${vCls}`, 1.0);
              } else {
                playLetterKeySound(lastRaw);
              }
            }
            stage.querySelectorAll('.key-hint').forEach((b) => b.classList.remove('key-hint'));
            clearFeedback();
            nextBtn.disabled = state.typedAnswer.trim().length === 0;
          });
        }
        nextBtn.textContent = state.stepSolved ? 'Continue' : 'Check';
        nextBtn.disabled = !state.stepSolved && state.typedAnswer.trim().length === 0;
      }
    } else if (step.type === 'intro') {
      if (step.audioKey) autoPlayKey = step.audioKey;
      stage.innerHTML = `
        <div class="open-card ${enterCls}">
          <div class="display-script ${scriptCls}" dir="rtl">${esc(step.script)}</div>
          ${prefs.phonetics ? `<div class="display-phonetic">${esc(step.phonetic)}</div>` : ''}
          ${audioButtonsHTML(step.audioKey)}
          <div class="display-english">${esc(step.english)}</div>
          ${contextTagsHTML(step.script)}
          <p class="footnote">${esc(step.note || '')}</p>
        </div>`;
      nextBtn.textContent = 'Continue';
      nextBtn.disabled = false;
    } else if (step.type === 'mcq') {
      if (step.audioKey) autoPlayKey = step.audioKey;
      const opts = step.options.map((opt) => {
        let cls = 'mcq-opt';
        if (state.stepSolved) {
          if (opt === step.answer) cls += ' correct';
          else if (opt === state.mcqWrongPick) cls += ' wrong';
        } else {
          if (opt === state.mcqPick) cls += ' selected';
          if (opt === state.mcqWrongPick) cls += ' wrong';
        }
        return `<button type="button" class="${cls}" data-mcq="${esc(opt)}">${esc(opt)}</button>`;
      }).join('');

      stage.innerHTML = `
        <div class="open-card ${enterCls}">
          ${retryBadgeHTML}
          <h2 class="step-prompt">${esc(step.prompt)}</h2>
          ${step.script ? `<div class="display-script ${scriptCls}" dir="rtl">${esc(step.script)}</div>` : ''}
          ${step.phonetic && prefs.phonetics ? `<div class="display-phonetic">${esc(step.phonetic)}</div>` : ''}
          ${audioButtonsHTML(step.audioKey)}
          <div class="mcq-list">${opts}</div>
          ${!state.stepSolved && state.stepAttemptedWrong ? `
            <div class="step-sub-actions">
              <button type="button" id="btn-show-answer" class="link-btn">Show answer</button>
            </div>` : ''}
        </div>`;
      nextBtn.textContent = state.stepSolved ? 'Continue' : 'Check';
      nextBtn.disabled = !state.stepSolved && !state.mcqPick;
    } else if (step.type === 'build') {
      const usedSet = new Set(state.buildChosen.map((c) => c.poolIdx));
      const slotsHTML = state.buildChosen.length
        ? state.buildChosen.map((c, i) => `
            <button type="button" class="token-btn" data-remove-slot="${i}">
              <span class="t-scr">${esc(c.script)}</span>
              ${prefs.phonetics ? `<span class="t-ph">${esc(c.phonetic)}</span>` : ''}
            </button>`).join('')
        : `<span class="meta-line" style="direction:ltr;align-self:center;">Tap words in order</span>`;

      const poolHTML = step.pool.map((tok, idx) => {
        const hit = state.showBuildHints ? lookupWord(tok.script) : null;
        return `
          <button type="button" class="token-btn ${usedSet.has(idx) ? 'used' : ''}" data-add-pool="${idx}">
            <span class="t-scr">${esc(tok.script)}</span>
            ${prefs.phonetics ? `<span class="t-ph">${esc(tok.phonetic)}</span>` : ''}
            ${state.showBuildHints && hit && hit.english ? `<span class="t-en">${esc(hit.english)}</span>` : ''}
          </button>`;
      }).join('');

      stage.innerHTML = `
        <div class="open-card ${enterCls}">
          ${retryBadgeHTML}
          <h2 class="step-prompt">${esc(step.prompt)}</h2>
          <p class="step-guide">Tap words · Right to left</p>
          ${step.hint ? `<p class="footnote" style="margin-top:-0.35rem;">${esc(step.hint)}</p>` : ''}
          <div class="build-slots">${slotsHTML}</div>
          <div class="build-pool">${poolHTML}</div>
          ${!state.stepSolved ? `
            <div class="step-sub-actions">
              <button type="button" id="toggle-build-hints" class="link-btn">${state.showBuildHints ? 'Hide meanings' : 'Show meanings'}</button>
              ${state.stepAttemptedWrong ? `<button type="button" id="btn-show-answer" class="link-btn">Show answer</button>` : ''}
            </div>` : ''}
          ${state.stepSolved ? audioButtonsHTML(step.audioKey) : ''}
        </div>`;
      nextBtn.textContent = state.stepSolved ? 'Continue' : 'Check';
      nextBtn.disabled = !state.stepSolved && state.buildChosen.length === 0;
    } else if (step.type === 'speak') {
      if (step.audioKey) autoPlayKey = step.audioKey;
      const peek = renderPeekPhrase(step.script, scriptCls, '2.15rem');
      stage.innerHTML = `
        <div class="open-card ${enterCls}">
          <h2 class="step-prompt">${esc(step.prompt)}</h2>
          <p class="step-guide">${peek.interactiveCount > 0 ? 'Tap any word · Speak aloud' : 'Listen · Speak aloud'}</p>
          ${peek.interactiveCount > 0 ? peek.html : `<div class="display-script ${scriptCls}" style="font-size:2.15rem;" dir="rtl">${esc(step.script)}</div>`}
          ${prefs.phonetics ? `<div class="display-phonetic">${esc(step.phonetic)}</div>` : ''}
          <div class="display-english">${esc(step.english)}</div>
          ${audioButtonsHTML(step.audioKey)}
          <div style="margin-top:0.85rem;">
            <button id="speak-mic-btn" class="link-btn">Record yourself</button>
            <div id="speak-audio-slot"></div>
          </div>
        </div>`;
      nextBtn.textContent = 'Continue';
      nextBtn.disabled = false;
      const micBtn = document.getElementById('speak-mic-btn');
      if (micBtn) micBtn.addEventListener('click', () => recordVoice(micBtn, document.getElementById('speak-audio-slot')));
    }

    // Automatically speak audio when a new card enters
    if (isNewStep && autoPlayKey) {
      autoPlayTimer = setTimeout(() => playAudio(autoPlayKey, 1.0), 180);
    }
  }

  // Vowel mark helpers for interactive typing with niqqud
  function vowelClassOf(ch) {
    if (ch === '\u05B7' || ch === '\u05B8' || ch === '\u05B2') return 'a';
    if (ch === '\u05B6' || ch === '\u05B5' || ch === '\u05B1') return 'e';
    if (ch === '\u05B4') return 'i';
    if (ch === '\u05B9' || ch === '\u05B3') return 'o';
    if (ch === '\u05BB') return 'u';
    return null;
  }

  function getVowelButtonsForTarget(targetScript) {
    const str = String(targetScript || '');
    const pickMark = (chars, fallback) => chars.find((c) => str.includes(c)) || fallback;
    const btns = [
      { cls: 'a', label: 'a', mark: pickMark(['\u05B7', '\u05B8', '\u05B2'], '\u05B7') },
      { cls: 'e', label: 'e', mark: pickMark(['\u05B1', '\u05B5', '\u05B6'], '\u05B6') },
      { cls: 'i', label: 'i', mark: '\u05B4' },
      { cls: 'o', label: 'o', mark: pickMark(['\u05B9', '\u05B3'], '\u05B9') }
    ];
    if (str.includes('\u05BB')) btns.push({ cls: 'u', label: 'u', mark: '\u05BB' });
    return btns;
  }

  function tokenizeWithVowels(str) {
    const out = [];
    for (const ch of String(str || '')) {
      if (ch >= '\u05D0' && ch <= '\u05EA') {
        out.push({ type: 'letter', value: ch, raw: ch });
      } else {
        const vc = vowelClassOf(ch);
        if (vc) out.push({ type: 'vowel', value: vc, raw: ch });
      }
    }
    return out;
  }

  function tokensEqual(a, b) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (a[i].type !== b[i].type || a[i].value !== b[i].value) return false;
    }
    return true;
  }

  const SILENT_LETTERS = new Set(['א', 'ע']);

  function playSilentTap() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!playSilentTap.ctx) playSilentTap.ctx = new AC();
      const ctx = playSilentTap.ctx;
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(240, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 0.045);
      gain.gain.setValueAtTime(0.11, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.055);
    } catch {}
  }

  function playLetterKeySound(rawChar) {
    const str = String(rawChar || '');
    const bare = stripVowels(str);
    // If a silent letter already carries a vowel mark (e.g. אַ, אֱ, עִ on breakdown cards), speak that vowel!
    if (SILENT_LETTERS.has(bare)) {
      for (const ch of str) {
        const vc = vowelClassOf(ch);
        if (vc) { playAudio(`vow_${vc}`, 1.0); return false; }
      }
      playSilentTap();
      return true; // indicates silent bare letter
    }
    const lk = WORD_LEXICON.letterAudioMap[bare];
    if (lk) playAudio(lk, 1.0);
    return false;
  }

  function giveTypeHint() {
    const item = state.lessonQueue[state.stepIndex];
    if (!item || item.step.type !== 'type' || state.stepSolved) return;
    const step = item.step;
    const targetTokens = tokenizeWithVowels(step.targetScript);
    const typedTokens = tokenizeWithVowels(state.typedAnswer);

    let matchLen = 0;
    while (
      matchLen < typedTokens.length &&
      matchLen < targetTokens.length &&
      typedTokens[matchLen].type === targetTokens[matchLen].type &&
      typedTokens[matchLen].value === targetTokens[matchLen].value
    ) {
      matchLen += 1;
    }

    // Trim back to the valid prefix if user mistyped beyond it
    if (typedTokens.length > matchLen) {
      state.typedAnswer = targetTokens.slice(0, matchLen).map((t) => t.raw).join('');
      const inp = document.getElementById('type-input');
      if (inp) inp.value = state.typedAnswer;
      document.getElementById('lesson-next-btn').disabled = state.typedAnswer.trim().length === 0;
    }

    const nextTok = targetTokens[matchLen];
    if (!nextTok) return;

    const stage = document.getElementById('lesson-stage');
    stage.querySelectorAll('.key-hint').forEach((b) => b.classList.remove('key-hint'));

    if (nextTok.type === 'vowel') {
      const vBtn = stage.querySelector(`[data-vowel="${nextTok.value}"]`);
      if (vBtn) vBtn.classList.add('key-hint');
      playAudio(`vow_${nextTok.value}`, 1.0);
      showFeedback('good', `Tap the "${nextTok.value}" vowel mark.`);
    } else {
      const btn = Array.from(stage.querySelectorAll('[data-key]')).find((b) => stripVowels(b.dataset.key) === nextTok.value);
      if (btn) btn.classList.add('key-hint');
      const isSilent = playLetterKeySound(nextTok.value);
      showFeedback('good', isSilent ? 'Tap the highlighted silent letter.' : 'Tap the highlighted letter.');
    }
  }

  function revealMissedAnswer() {
    const item = state.lessonQueue[state.stepIndex];
    if (!item || state.stepSolved) return;
    const step = item.step;
    state.stepSolved = true;
    renderLessonStep(false);
    const msg = step.type === 'mcq'
      ? `Answer: ${step.answer}`
      : step.type === 'type'
        ? `Spelling: ${step.targetScript}`
        : `${step.fullScript} (${step.fullPhonetic})`;
    showFeedback('bad', msg);
    if (step.audioKey) playAudio(step.audioKey, 1.0);
  }

  function buildLessonRecapItems(lesson) {
    const items = [];
    const seen = new Set();
    function pushItem(obj) {
      if (!obj.script || seen.has(obj.script) || items.length >= 6) return;
      seen.add(obj.script);
      items.push(obj);
    }
    (lesson.steps || []).forEach((s) => {
      if (s.type === 'trace') {
        const short = String(s.sound || '').split('·')[0].split('(')[0].trim();
        pushItem({ script: s.letter, sub: short || s.name, soundKey: s.letter });
      } else if (s.type === 'intro') {
        pushItem({
          script: s.script,
          sub: String(s.english || '').split('/')[0].trim(),
          audioKey: s.audioKey,
          scriptCls: s.scriptType === 'syriac' ? 'script-syriac' : ''
        });
      } else if (s.type === 'breakdown') {
        pushItem({ script: s.script, sub: String(s.english || s.phonetic).split('/')[0].trim(), audioKey: s.audioKey });
      } else if (s.type === 'type') {
        pushItem({ script: s.targetScript, sub: String(s.english || s.phonetic).split('/')[0].trim(), audioKey: s.audioKey });
      }
    });
    // Fallback for practice/recap lessons made mostly of match/build/speak steps
    if (items.length < 2) {
      (lesson.steps || []).forEach((s) => {
        if (s.type === 'match' && Array.isArray(s.pairs)) {
          s.pairs.forEach((p) => pushItem({ script: p.left, sub: p.right, audioKey: p.audioKey, soundKey: p.soundKey || p.left }));
        } else if (s.type === 'speak') {
          pushItem({
            script: s.script,
            sub: String(s.english || '').slice(0, 28),
            audioKey: s.audioKey,
            scriptCls: s.scriptType === 'syriac' ? 'script-syriac' : ''
          });
        }
      });
    }
    return items;
  }

  function evaluateMatchPair() {
    if (!state.matchLeftSel || !state.matchRightSel) return;
    const item = state.lessonQueue[state.stepIndex];
    if (!item || item.step.type !== 'match') return;
    const stage = document.getElementById('lesson-stage');
    const lId = state.matchLeftSel;
    const rId = state.matchRightSel;
    const lEl = stage.querySelector(`[data-match-left="${CSS.escape(lId)}"]`);
    const rEl = stage.querySelector(`[data-match-right="${CSS.escape(rId)}"]`);

    state.matchLeftSel = null;
    state.matchRightSel = null;

    if (lId === rId) {
      state.matchSolvedIds.add(lId);
      if (lEl) { lEl.classList.remove('selected', 'wrong'); lEl.classList.add('matched'); }
      if (rEl) { rEl.classList.remove('selected', 'wrong'); rEl.classList.add('matched'); }
      if (state.matchSolvedIds.size >= item.step.pairs.length) {
        state.stepSolved = true;
        showFeedback('good', 'All matched!');
        const nb = document.getElementById('lesson-next-btn');
        if (nb) nb.disabled = false;
      }
    } else {
      if (lEl) { lEl.classList.remove('selected'); lEl.classList.add('wrong'); }
      if (rEl) { rEl.classList.remove('selected'); rEl.classList.add('wrong'); }
      setTimeout(() => {
        if (lEl) lEl.classList.remove('wrong');
        if (rEl) rEl.classList.remove('wrong');
      }, 380);
    }
  }

  document.getElementById('lesson-stage').addEventListener('click', (e) => {
    const playBtn = e.target.closest('[data-play]');
    if (playBtn) { playAudio(playBtn.dataset.play, Number(playBtn.dataset.rate || 1), playBtn); return; }

    const soundBtn = e.target.closest('[data-sound-key]');
    if (soundBtn) {
      playLetterKeySound(soundBtn.dataset.soundKey);
      return;
    }

    const matchL = e.target.closest('[data-match-left]');
    if (matchL) {
      const id = matchL.dataset.matchLeft;
      if (state.matchSolvedIds.has(id)) return;
      const item = state.lessonQueue[state.stepIndex];
      const pair = item && item.step.pairs ? item.step.pairs.find((p) => p.id === id) : null;
      if (pair) {
        if (pair.audioKey) playAudio(pair.audioKey, 1.0);
        else playLetterKeySound(pair.soundKey || pair.left);
      }
      const stage = document.getElementById('lesson-stage');
      stage.querySelectorAll('[data-match-left].selected').forEach((b) => b.classList.remove('selected'));
      state.matchLeftSel = id;
      matchL.classList.add('selected');
      evaluateMatchPair();
      return;
    }

    const matchR = e.target.closest('[data-match-right]');
    if (matchR) {
      const id = matchR.dataset.matchRight;
      if (state.matchSolvedIds.has(id)) return;
      const stage = document.getElementById('lesson-stage');
      stage.querySelectorAll('[data-match-right].selected').forEach((b) => b.classList.remove('selected'));
      state.matchRightSel = id;
      matchR.classList.add('selected');
      evaluateMatchPair();
      return;
    }

    const peekBtn = e.target.closest('[data-peek]');
    if (peekBtn) {
      const stage = document.getElementById('lesson-stage');
      stage.querySelectorAll('.peek-word.active').forEach((b) => b.classList.remove('active'));
      peekBtn.classList.add('active');
      const entry = lookupWord(peekBtn.dataset.peek);
      if (entry) {
        if (entry.audioKey) playAudio(entry.audioKey, 1.0);
        const pill = document.getElementById('lesson-peek-pill');
        if (pill) {
          const ctx = lookupWordContext(peekBtn.dataset.peek);
          const ctxLine = ctx ? `<div style="font-size:0.72rem;color:var(--ink-soft);margin-top:0.15rem;">${esc(ctx.gender)} · ${esc(ctx.tone)}</div>` : '';
          pill.innerHTML = `${entry.phonetic ? `<strong>${esc(entry.phonetic)}</strong>` : ''}${entry.phonetic && entry.english ? ' · ' : ''}${esc(entry.english || '')}${ctxLine}`;
          pill.classList.remove('hidden');
        }
      }
      return;
    }

    const tmodeBtn = e.target.closest('[data-tmode]');
    if (tmodeBtn) {
      const nextMode = tmodeBtn.dataset.tmode;
      if (state.typeInputMode !== nextMode) {
        state.typeInputMode = nextMode;
        state.wordWriteRevealed = false;
        state.wordCanvasHasInk = false;
        clearFeedback();
        renderLessonStep(false);
      }
      return;
    }

    if (e.target.closest('#btn-write-retry')) {
      const item = state.lessonQueue[state.stepIndex];
      if (item && !item.isRetry && !item.missedOnce) {
        item.missedOnce = true;
        state.lessonQueue.push({ step: item.step, isRetry: true, missedOnce: false });
      }
      state.wordWriteRevealed = false;
      state.wordCanvasHasInk = false;
      state.stepAttemptedWrong = true;
      clearFeedback();
      renderLessonStep(false);
      return;
    }

    if (e.target.closest('#btn-write-gotit')) {
      state.stepSolved = true;
      state.stepIndex += 1;
      const nextItem = state.lessonQueue[state.stepIndex];
      resetStepInteractionState(nextItem ? nextItem.step : null);
      renderLessonStep(true);
      return;
    }

    if (e.target.closest('#btn-type-hint')) {
      giveTypeHint();
      return;
    }

    if (e.target.closest('#btn-show-answer')) {
      revealMissedAnswer();
      return;
    }

    if (e.target.closest('#toggle-build-hints') && !state.stepSolved) {
      state.showBuildHints = !state.showBuildHints;
      renderLessonStep(false);
      return;
    }

    const vowelBtn = e.target.closest('[data-vowel]');
    if (vowelBtn) {
      const vCls = vowelBtn.dataset.vowel;
      const mark = vowelBtn.dataset.vowelMark;
      playAudio(`vow_${vCls}`, 1.0);
      if (!state.stepSolved) {
        if (state.typedAnswer.trim().length === 0) {
          showFeedback('bad', 'Tap a letter first, then add a vowel mark.');
          return;
        }
        vowelBtn.classList.remove('key-hint');
        // Replace trailing vowel mark if one is already attached to the last letter
        if (vowelClassOf(state.typedAnswer.slice(-1))) {
          state.typedAnswer = state.typedAnswer.slice(0, -1) + mark;
        } else {
          state.typedAnswer += mark;
        }
        const inp = document.getElementById('type-input');
        if (inp) inp.value = state.typedAnswer;
        clearFeedback();
        document.getElementById('lesson-next-btn').disabled = state.typedAnswer.trim().length === 0;
      }
      return;
    }

    const keyBtn = e.target.closest('[data-key]');
    if (keyBtn) {
      const ch = keyBtn.dataset.key;
      const isSilent = playLetterKeySound(ch);
      if (!state.stepSolved) {
        keyBtn.classList.remove('key-hint');
        state.typedAnswer += ch;
        const inp = document.getElementById('type-input');
        if (inp) inp.value = state.typedAnswer;
        if (isSilent) {
          showFeedback('good', 'Silent letter — tap a vowel mark (a, e, i, o) to give it a sound.');
        } else {
          clearFeedback();
        }
        document.getElementById('lesson-next-btn').disabled = state.typedAnswer.trim().length === 0;
      }
      return;
    }

    if (e.target.closest('[data-key-back]') && !state.stepSolved) {
      state.typedAnswer = state.typedAnswer.slice(0, -1);
      const inp = document.getElementById('type-input');
      if (inp) inp.value = state.typedAnswer;
      document.getElementById('lesson-stage').querySelectorAll('.key-hint').forEach((b) => b.classList.remove('key-hint'));
      if (state.stepAttemptedWrong) clearFeedback();
      document.getElementById('lesson-next-btn').disabled = state.typedAnswer.trim().length === 0;
      return;
    }

    const mcqBtn = e.target.closest('[data-mcq]');
    if (mcqBtn && !state.stepSolved) {
      state.mcqPick = mcqBtn.dataset.mcq;
      state.mcqWrongPick = null;
      const stage = document.getElementById('lesson-stage');
      stage.querySelectorAll('.mcq-opt').forEach((b) => {
        b.classList.toggle('selected', b === mcqBtn);
        b.classList.remove('wrong');
      });
      if (state.stepAttemptedWrong) clearFeedback();
      document.getElementById('lesson-next-btn').disabled = false;
      return;
    }

    const addBtn = e.target.closest('[data-add-pool]');
    if (addBtn) {
      const idx = Number(addBtn.dataset.addPool);
      const item = state.lessonQueue[state.stepIndex];
      const tok = item && item.step.pool ? item.step.pool[idx] : null;
      if (tok) {
        const hit = lookupWord(tok.script);
        if (hit && hit.audioKey) playAudio(hit.audioKey, 1.0);
        if (!state.stepSolved) {
          state.buildChosen.push({ poolIdx: idx, ...tok });
          if (state.stepAttemptedWrong) clearFeedback();
          renderLessonStep(false);
        }
      }
      return;
    }

    const remBtn = e.target.closest('[data-remove-slot]');
    if (remBtn) {
      const slotIdx = Number(remBtn.dataset.removeSlot);
      const chosen = state.buildChosen[slotIdx];
      if (chosen) {
        const hit = lookupWord(chosen.script);
        if (hit && hit.audioKey) playAudio(hit.audioKey, 1.0);
      }
      if (!state.stepSolved) {
        state.buildChosen.splice(slotIdx, 1);
        if (state.stepAttemptedWrong) clearFeedback();
        renderLessonStep(false);
      }
    }
  });

  document.getElementById('lesson-next-btn').addEventListener('click', () => {
    const lesson = state.activeLesson;
    if (!lesson) return;
    if (state.stepIndex >= state.lessonQueue.length) { closeLesson(); return; }

    const item = state.lessonQueue[state.stepIndex];
    const step = item.step;

    // Write mode on a spelling card: reveal verified word in-place so user's drawing stays visible
    if (step.type === 'type' && state.typeInputMode === 'write' && !state.stepSolved) {
      if (!state.wordWriteRevealed) {
        state.wordWriteRevealed = true;
        const slot = document.getElementById('write-reveal-slot');
        if (slot) {
          slot.innerHTML = `
            <div class="write-reveal">
              <div class="display-script script-hebrew" style="font-size:2.35rem;margin-bottom:0.1rem;" dir="rtl">${esc(step.targetScript)}</div>
              ${prefs.phonetics ? `<div class="display-phonetic" style="font-size:0.86rem;margin-bottom:0.15rem;">${esc(step.phonetic)}</div>` : ''}
              <div class="write-reveal-actions">
                <button type="button" id="btn-write-retry" class="btn-soft">Try again</button>
                <button type="button" id="btn-write-gotit" class="btn-soft primary">Got it</button>
              </div>
            </div>`;
        }
        const nb = document.getElementById('lesson-next-btn');
        if (nb) { nb.textContent = 'Got it · Continue'; nb.disabled = false; }
        if (step.audioKey) playAudio(step.audioKey, 1.0);
        return;
      }
      state.stepSolved = true;
    }

    if ((step.type === 'mcq' || step.type === 'build' || step.type === 'type') && !state.stepSolved) {
      let isRight = false;
      let wrongVowelOnly = false;
      if (step.type === 'mcq') isRight = state.mcqPick === step.answer;
      else if (step.type === 'build') isRight = state.buildChosen.map((c) => c.script).join(' ') === step.answerTokens.join(' ');
      else if (step.type === 'type') {
        const typedTok = tokenizeWithVowels(state.typedAnswer);
        const targetTok = tokenizeWithVowels(step.targetScript);
        const typedHasVowel = typedTok.some((t) => t.type === 'vowel');
        const consonantsMatch = stripVowels(state.typedAnswer) === stripVowels(step.targetConsonants);
        if (tokensEqual(typedTok, targetTok)) {
          isRight = true;
        } else if (!typedHasVowel && consonantsMatch) {
          // Consonants-only (e.g. Gboard Hebrew or skipping optional vowel marks) counts as correct
          isRight = true;
        } else if (typedHasVowel && consonantsMatch) {
          wrongVowelOnly = true;
        }
      }

      if (isRight) {
        state.stepSolved = true;
        state.stepAttemptedWrong = false;
        renderLessonStep(false);
        showFeedback('good', step.type === 'type' ? `Correct — ${step.targetScript}` : 'Correct');
        if (step.audioKey) playAudio(step.audioKey, 1.0);
        return;
      }

      // Option C: Keep controls unlocked so user can hear letters/words and fix it,
      // and queue this step to return once more at the end of the lesson.
      state.stepAttemptedWrong = true;
      if (!item.isRetry && !item.missedOnce) {
        item.missedOnce = true;
        state.lessonQueue.push({ step: item.step, isRetry: true, missedOnce: false });
      }
      if (step.type === 'mcq') state.mcqWrongPick = state.mcqPick;

      renderLessonStep(false);
      const nudge = step.type === 'type'
        ? (wrongVowelOnly
            ? 'Right letters — check the vowel mark you added (or skip vowels).'
            : 'Not quite — tap letters to hear them, or tap Hint.')
        : step.type === 'build'
          ? 'Not quite — tap words to hear them, or show meanings.'
          : 'Not quite — try another choice.';
      showFeedback('bad', nudge);
      return;
    }

    state.stepIndex += 1;
    const nextItem = state.lessonQueue[state.stepIndex];
    resetStepInteractionState(nextItem ? nextItem.step : null);
    renderLessonStep(true);
  });

  document.getElementById('lesson-close').addEventListener('click', closeLesson);

  async function recordVoice(btn, slot) {
    if (activeRecorder && activeRecorder.state === 'recording') {
      activeRecorder.stop(); activeRecorder = null; btn.textContent = 'Record again'; return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      alert('Microphone requires HTTPS or localhost.'); return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = [];
      const rec = new MediaRecorder(stream);
      activeRecorder = rec;
      btn.textContent = 'Stop recording';
      rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const url = URL.createObjectURL(new Blob(chunks, { type: 'audio/webm' }));
        slot.innerHTML = `<audio class="line-audio" controls src="${url}"></audio>`;
        btn.textContent = 'Record again';
      };
      rec.start();
    } catch { alert('Microphone permission denied.'); }
  }

  // ==================== PRAY TAB (QUIET PRAYER BOOK + MY PRAYERS) ====================
  function stopFullPrayer() {
    state.playingFullPrayer = false;
    if (currentAudio) { currentAudio.pause(); currentAudio = null; }
    document.querySelectorAll('.pray-line.speaking').forEach((el) => el.classList.remove('speaking'));
    const btn = document.getElementById('btn-play-all');
    if (btn) {
      btn.classList.remove('playing');
      btn.innerHTML = `${SVG.play} Play prayer`;
    }
  }

  function renderPrayer() {
    stopFullPrayer();
    const indexEl = document.getElementById('pray-index');
    const readerEl = document.getElementById('pray-reader');

    if (!state.openPrayerId) {
      indexEl.classList.remove('hidden');
      readerEl.classList.add('hidden');
      renderPrayerIndex();
      return;
    }

    indexEl.classList.add('hidden');
    readerEl.classList.remove('hidden');

    const isCustom = state.openPrayerId.startsWith('my_');
    const prayer = isCustom
      ? myPrayers.find((p) => p.id === state.openPrayerId)
      : window.ARAMAIC_PRAYERS.find((p) => p.id === state.openPrayerId);

    if (!prayer) {
      state.openPrayerId = null;
      renderPrayer();
      return;
    }

    document.getElementById('pray-title').textContent = prayer.title;
    document.getElementById('pray-ref').textContent = isCustom
      ? 'Personal prayer · Saved on this device'
      : `${prayer.reference} · ${prayer.tradition}`;
    document.getElementById('pray-source').textContent = isCustom ? '' : prayer.source;

    document.getElementById('pray-play-controls').classList.toggle('hidden', isCustom);
    document.getElementById('pray-custom-actions').classList.toggle('hidden', !isCustom);
    document.getElementById('btn-play-speed').textContent = state.playRate === 1 ? '1×' : '0.75×';

    const humanWrap = document.getElementById('human-audio-wrap');
    if (!isCustom && prayer.id === 'matt-6-9-13') {
      humanWrap.classList.remove('hidden');
      humanWrap.innerHTML = `
        <div class="meta-line">Human recitation · Western Syriac Rite (Public Domain)</div>
        <audio controls preload="none" src="audio/human_abun_dbashmayo.mp3"></audio>`;
    } else {
      humanWrap.classList.add('hidden');
      humanWrap.innerHTML = '';
    }

    const linesEl = document.getElementById('pray-lines');
    linesEl.innerHTML = '';

    if (isCustom) {
      const div = document.createElement('div');
      div.className = 'pray-line';
      div.innerHTML = `
        ${prayer.script ? `<div class="display-script script-hebrew" style="font-size:2rem;margin-bottom:0.65rem;" dir="rtl" lang="arc">${esc(prayer.script)}</div>` : ''}
        ${prefs.phonetics ? `<div class="pray-phonetic" style="font-size:1rem;">${esc(prayer.phonetic)}</div>` : ''}
        <div class="pray-english" style="margin-top:0.45rem;">${esc(prayer.english)}</div>`;
      linesEl.appendChild(div);
      return;
    }

    const scriptCls = prayer.scriptType === 'syriac' ? 'script-syriac' : 'script-hebrew';
    prayer.lines.forEach((line, idx) => {
      const audioKey = `${prayer.id}_${idx}`;
      const div = document.createElement('div');
      div.className = 'pray-line';
      div.dataset.lineIdx = String(idx);
      div.innerHTML = `
        <div class="pray-line-top">
          <span class="meta-line">${esc(line.ref)}</span>
          <button class="line-play-mini" data-play="${audioKey}" aria-label="Play ${esc(line.ref)}">${SVG.play} Listen</button>
        </div>
        <div class="word-flow"></div>
        ${prefs.phonetics ? `<div class="pray-phonetic">${esc(line.phonetic)}</div>` : ''}
        <div class="pray-english">${esc(line.english)}</div>`;

      const flow = div.querySelector('.word-flow');
      line.words.forEach((w) => {
        const b = document.createElement('button');
        b.className = `word-tap ${scriptCls}`;
        b.textContent = w.script;
        b.addEventListener('click', () => openWordSheet(w, scriptCls));
        flow.appendChild(b);
      });
      linesEl.appendChild(div);
    });
  }

  function renderPrayerIndex() {
    const scList = document.getElementById('pray-scripture-list');
    scList.innerHTML = '';
    window.ARAMAIC_PRAYERS.forEach((p) => {
      const incipit = p.lines[0]?.words.slice(0, 2).map((w) => w.script).join(' ') || '';
      const cls = p.scriptType === 'syriac' ? 'script-syriac' : 'script-hebrew';
      const btn = document.createElement('button');
      btn.className = 'index-row';
      btn.innerHTML = `
        <div>
          <span class="index-row-title">${esc(p.title)}</span>
          <span class="index-row-ref">${esc(p.reference)} · ${esc(p.tradition)}</span>
        </div>
        <span class="index-row-incipit ${cls}" dir="rtl">${esc(incipit)}</span>`;
      btn.addEventListener('click', () => {
        state.openPrayerId = p.id;
        renderPrayer();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      scList.appendChild(btn);
    });

    const myList = document.getElementById('pray-custom-list');
    myList.innerHTML = '';
    if (myPrayers.length === 0) {
      myList.innerHTML = `<div class="index-empty">Save your own Aramaic prayers here — including ones you compose with NotebookLM.</div>`;
    } else {
      myPrayers.forEach((p) => {
        const btn = document.createElement('button');
        btn.className = 'index-row';
        btn.innerHTML = `
          <div>
            <span class="index-row-title">${esc(p.title)}</span>
            <span class="index-row-ref">${esc(p.english.slice(0, 60))}${p.english.length > 60 ? '…' : ''}</span>
          </div>`;
        btn.addEventListener('click', () => {
          state.openPrayerId = p.id;
          renderPrayer();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        myList.appendChild(btn);
      });
    }
  }

  function playFullPrayerSequence() {
    const prayer = window.ARAMAIC_PRAYERS.find((p) => p.id === state.openPrayerId);
    if (!prayer) return;

    if (state.playingFullPrayer) {
      stopFullPrayer();
      return;
    }

    state.playingFullPrayer = true;
    const btn = document.getElementById('btn-play-all');
    btn.classList.add('playing');
    btn.innerHTML = `${SVG.stop} Stop`;

    let idx = 0;
    function playNext() {
      if (!state.playingFullPrayer || idx >= prayer.lines.length) {
        stopFullPrayer();
        return;
      }
      document.querySelectorAll('.pray-line.speaking').forEach((el) => el.classList.remove('speaking'));
      const lineEl = document.querySelector(`.pray-line[data-line-idx="${idx}"]`);
      if (lineEl) {
        lineEl.classList.add('speaking');
        lineEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      audioPlayer.pause();
      audioPlayer.onended = null;
      audioPlayer.onerror = null;
      audioPlayer.src = `audio/${prayer.id}_${idx}.mp3`;
      audioPlayer.playbackRate = state.playRate;
      currentAudio = audioPlayer;
      audioPlayer.onended = () => {
        idx += 1;
        if (state.playingFullPrayer) setTimeout(playNext, 350);
      };
      audioPlayer.onerror = () => {
        idx += 1;
        if (state.playingFullPrayer) playNext();
      };
      audioPlayer.play().catch(() => stopFullPrayer());
    }
    playNext();
  }

  document.getElementById('pray-back').addEventListener('click', () => {
    stopFullPrayer();
    state.openPrayerId = null;
    renderPrayer();
  });

  document.getElementById('btn-play-all').addEventListener('click', playFullPrayerSequence);

  document.getElementById('btn-play-speed').addEventListener('click', () => {
    state.playRate = state.playRate === 1 ? 0.75 : 1;
    document.getElementById('btn-play-speed').textContent = state.playRate === 1 ? '1×' : '0.75×';
    if (currentAudio) currentAudio.playbackRate = state.playRate;
  });

  document.getElementById('pray-lines').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-play]');
    if (!btn) return;
    stopFullPrayer();
    playAudio(btn.dataset.play, state.playRate, btn);
  });

  // Personal Prayer modal
  document.getElementById('btn-new-prayer').addEventListener('click', () => {
    document.getElementById('my-prayer-modal').classList.remove('hidden');
  });
  document.getElementById('close-my-prayer').addEventListener('click', () => {
    document.getElementById('my-prayer-modal').classList.add('hidden');
  });
  document.getElementById('my-prayer-modal').addEventListener('click', (e) => {
    if (e.target.id === 'my-prayer-modal') e.target.classList.add('hidden');
  });
  document.getElementById('my-prayer-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const entry = {
      id: 'my_' + Date.now(),
      title: document.getElementById('mp-title').value.trim(),
      script: document.getElementById('mp-script').value.trim(),
      phonetic: document.getElementById('mp-phonetic').value.trim(),
      english: document.getElementById('mp-english').value.trim(),
    };
    myPrayers.unshift(entry);
    saveJSON(MY_PRAYERS_KEY, myPrayers);
    syncProgress();
    e.target.reset();
    document.getElementById('my-prayer-modal').classList.add('hidden');
    state.openPrayerId = entry.id;
    renderPrayer();
  });

  document.getElementById('btn-delete-prayer').addEventListener('click', () => {
    if (!confirm('Delete this personal prayer?')) return;
    myPrayers = myPrayers.filter((p) => p.id !== state.openPrayerId);
    saveJSON(MY_PRAYERS_KEY, myPrayers);
    syncProgress({ replacePrayers: true });
    state.openPrayerId = null;
    renderPrayer();
  });

  function openWordSheet(word, scriptCls) {
    const sc = document.getElementById('ws-script');
    sc.className = 'display-script ' + scriptCls;
    sc.textContent = word.script;
    document.getElementById('ws-phonetic').textContent = word.phonetic;
    document.getElementById('ws-meaning').textContent = word.meaning;
    document.getElementById('ws-tags').innerHTML = contextTagsHTML(word.script);
    document.getElementById('ws-root').textContent = word.root ? `Root: ${word.root}` : '';
    document.getElementById('ws-note').textContent = word.note || '';
    document.getElementById('word-sheet').classList.remove('hidden');
  }

  document.getElementById('close-word-sheet').addEventListener('click', () => document.getElementById('word-sheet').classList.add('hidden'));
  document.getElementById('word-sheet').addEventListener('click', (e) => { if (e.target.id === 'word-sheet') e.target.classList.add('hidden'); });

  // ==================== REVIEW TAB (LEARNED SO FAR + DAILY 5 + LISTEN MODE) ====================
  function getLearnedDeck() {
    // Collect all unique intro words from completed lessons (or Unit 1 starters if none completed yet)
    const seen = new Set();
    const cards = [];
    const targetLessons = [];

    window.ARAMAIC_UNITS.forEach((u) => {
      u.lessons.forEach((l) => {
        if (completedLessons.has(l.id)) targetLessons.push(l);
      });
    });

    // If user hasn't finished any word-introducing lessons yet, seed with Unit 1 Lesson 1 & 2
    const hasIntros = targetLessons.some((l) => l.steps.some((s) => s.type === 'intro'));
    const sourceLessons = hasIntros
      ? targetLessons
      : window.ARAMAIC_UNITS[1].lessons;

    sourceLessons.forEach((l) => {
      l.steps.forEach((s) => {
        if (s.type === 'intro' && !seen.has(s.script)) {
          seen.add(s.script);
          cards.push({
            id: 'lrn_' + (s.audioKey || s.script),
            aramaic: s.script,
            scriptType: s.scriptType || 'hebrew',
            phonetic: s.phonetic,
            english: s.english,
            audioKey: s.audioKey,
            source: s.note || l.title
          });
        }
      });
    });
    return cards;
  }

  function getDeck() {
    if (state.deck === 'learned') return getLearnedDeck();
    if (state.deck === 'prayer') return window.ARAMAIC_VOCAB.filter((w) => w.deck === 'prayer');
    return window.ARAMAIC_VOCAB;
  }

  function renderFlashcard() {
    const activeWrap = document.getElementById('review-active');
    const doneWrap = document.getElementById('review-done');

    const pct = Math.min(100, Math.round((state.dailyCount / state.dailyGoal) * 100));
    document.getElementById('review-bar-fill').style.width = `${pct}%`;

    if (state.dailyCount >= state.dailyGoal) {
      document.getElementById('review-daily-label').textContent = `Daily ${state.dailyGoal} · Complete`;
      activeWrap.classList.add('hidden');
      doneWrap.classList.remove('hidden');
      return;
    }

    activeWrap.classList.remove('hidden');
    doneWrap.classList.add('hidden');
    document.getElementById('review-daily-label').textContent =
      `Daily ${state.dailyGoal} · ${state.dailyCount + 1} of ${state.dailyGoal}`;

    let deck = getDeck();
    // In Listen mode, prefer cards that have audio
    if (state.reviewMode === 'listen') {
      const withAudio = deck.filter((c) => c.audioKey);
      if (withAudio.length > 0) deck = withAudio;
    }

    const now = Date.now();
    const due = deck.filter((c) => !srs[c.id] || srs[c.id].nextDue <= now);
    const mastered = deck.filter((c) => srs[c.id] && srs[c.id].interval >= 4).length;
    document.getElementById('review-stat').textContent = `${mastered}/${deck.length} mastered`;

    due.sort((a, b) => (srs[a.id]?.nextDue || 0) - (srs[b.id]?.nextDue || 0));
    // Avoid showing the exact same card twice in a row if deck has >1 card
    const pool = due.length > 0 ? due : deck;
    const filtered = pool.length > 1 && state.currentCard
      ? pool.filter((c) => c.id !== state.currentCard.id)
      : pool;
    state.currentCard = filtered[0] || pool[0];
    state.cardRevealed = false;

    const c = state.currentCard;
    const scriptCls = c.scriptType === 'syriac' ? 'script-syriac' : 'script-hebrew';
    const frontEl = document.getElementById('fc-front-script');
    const revealScriptEl = document.getElementById('fc-reveal-script');
    const audioSlot = document.getElementById('fc-audio-slot');

    frontEl.className = 'display-script ' + scriptCls;
    revealScriptEl.className = 'display-script ' + scriptCls;
    revealScriptEl.textContent = c.aramaic;

    if (state.reviewMode === 'listen' && c.audioKey) {
      frontEl.classList.add('hidden');
      revealScriptEl.classList.remove('hidden');
      document.getElementById('fc-hint').textContent = 'Listen, recall the meaning, then tap to reveal';
    } else {
      frontEl.classList.remove('hidden');
      frontEl.textContent = c.aramaic;
      revealScriptEl.classList.add('hidden');
      document.getElementById('fc-hint').textContent = 'Tap to reveal';
    }

    audioSlot.innerHTML = c.audioKey ? audioButtonsHTML(c.audioKey) : '';
    document.getElementById('fc-phonetic').textContent = c.phonetic;
    document.getElementById('fc-english').textContent = c.english;
    document.getElementById('fc-tags').innerHTML = contextTagsHTML(c.aramaic);
    document.getElementById('fc-source').textContent = c.source;
    document.getElementById('fc-back').classList.add('hidden');
    document.getElementById('fc-hint').classList.remove('hidden');
    document.getElementById('fc-reveal-wrap').classList.remove('hidden');
    document.getElementById('fc-rate-wrap').classList.add('hidden');

    if (state.reviewMode === 'listen' && c.audioKey && state.tab === 'review') {
      playAudio(c.audioKey, 1.0);
    }
  }

  function revealCard() {
    if (state.cardRevealed) return;
    state.cardRevealed = true;
    document.getElementById('fc-back').classList.remove('hidden');
    document.getElementById('fc-hint').classList.add('hidden');
    document.getElementById('fc-reveal-wrap').classList.add('hidden');
    document.getElementById('fc-rate-wrap').classList.remove('hidden');
  }

  document.getElementById('flashcard').addEventListener('click', (e) => {
    const playBtn = e.target.closest('[data-play]');
    if (playBtn) {
      e.stopPropagation();
      playAudio(playBtn.dataset.play, Number(playBtn.dataset.rate || 1), playBtn);
      return;
    }
    revealCard();
  });
  document.getElementById('fc-reveal-btn').addEventListener('click', revealCard);

  document.querySelectorAll('#tab-review .seg-btn').forEach((p) => {
    p.addEventListener('click', () => {
      document.querySelectorAll('#tab-review .seg-btn').forEach((x) => x.classList.remove('active'));
      p.classList.add('active');
      state.deck = p.dataset.deck;
      renderFlashcard();
    });
  });

  document.querySelectorAll('[data-rmode]').forEach((b) => {
    b.addEventListener('click', () => {
      document.querySelectorAll('[data-rmode]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      state.reviewMode = b.dataset.rmode;
      renderFlashcard();
    });
  });

  document.querySelectorAll('.btn-rate').forEach((b) => {
    b.addEventListener('click', () => {
      const q = Number(b.dataset.quality);
      const id = state.currentCard.id;
      const prev = srs[id] || { interval: 0 };
      const DAY = 86400000;
      const interval = q === 1 ? 0 : q === 3 ? (prev.interval ? Math.round(prev.interval * 1.8) : 2) : (prev.interval ? Math.round(prev.interval * 2.5) : 5);
      srs[id] = { interval, nextDue: q === 1 ? Date.now() + 60000 : Date.now() + interval * DAY };
      saveJSON(SRS_KEY, srs);
      syncProgress();
      state.dailyCount += 1;
      renderFlashcard();
    });
  });

  document.getElementById('btn-review-more').addEventListener('click', () => {
    state.dailyCount = 0;
    renderFlashcard();
  });

  document.getElementById('export-progress').addEventListener('click', () => {
    const payload = { lessons: Array.from(completedLessons), srs, myPrayers };
    const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a'); a.href = url; a.download = 'shlam-progress.json'; a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById('import-progress').addEventListener('change', (e) => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const d = JSON.parse(r.result);
        if (Array.isArray(d.lessons)) { completedLessons.clear(); d.lessons.forEach((id) => completedLessons.add(id)); saveJSON(PROGRESS_KEY, Array.from(completedLessons)); }
        if (d.srs) { srs = d.srs; saveJSON(SRS_KEY, srs); }
        if (Array.isArray(d.myPrayers)) { myPrayers = d.myPrayers; saveJSON(MY_PRAYERS_KEY, myPrayers); }
        syncProgress();
        renderLearnPath(); renderFlashcard(); renderPrayer();
        if (state.tab === 'dictionary') renderDictionary();
      } catch { alert('Invalid progress file.'); }
    };
    r.readAsText(f);
  });

  document.getElementById('reset-progress').addEventListener('click', () => {
    if (confirm('Reset lesson and flashcard progress across your synced devices?')) {
      completedLessons.clear(); srs = {}; state.dailyCount = 0;
      saveJSON(PROGRESS_KEY, []); saveJSON(SRS_KEY, {});
      syncProgress({ reset: true });
      renderLearnPath(); renderFlashcard();
      if (state.tab === 'dictionary') renderDictionary();
    }
  });

  // ==================== DICTIONARY TAB ====================
  function classifyDictWord(entry) {
    const en = String(entry.english || '').toLowerCase();
    const ctx = lookupWordContext(entry.script);
    if (ctx && (ctx.tone === 'Holy' || ctx.tone === 'Prayer')) return 'god';
    if (/\b(god|lord|holy|most high|pray|bless|praise|mercy|grace|hallow|angel|dominion|glory|honor|thanks|worship|deliver|save|son of man|kingdom|abba)\b/.test(en)) return 'god';
    if (/\b(father|mother|son|daughter|brother|man|woman|king|queen|people|nation|servant|slave|governor|sage|wise man|you|i\b|he\b|we\b|us\b|me\b|ancestor|friend|hand|heart|eye|head|face|mouth|knee)\b/.test(en)) return 'people';
    if (/^(to |give|hear|listen|bless|seek|ask|say|speak|see|walk|rise|stand|know|write|come|go|enter|serve|make|show|able|rose|said|praying|seeking|walking|seeing|giving|praising|will )/.test(en)) return 'verbs';
    if (/\b(heaven|sky|earth|land|world|day|night|time|season|moment|year|eternity|forever|house|temple|stone|fire|water|wind|spirit|light|way|path|city|wall|river|gold|silver|bronze|iron|tree|bread|food|lion|beast|cloud)\b/.test(en)) return 'world';
    return 'other';
  }

  const DICTIONARY_ENTRIES = (function buildDictionaryEntries() {
    const byKey = new Map();

    function upsert(obj) {
      if (!obj.script || !obj.english) return;
      const key = stripVowels(obj.script) || obj.script;
      const prev = byKey.get(key);
      if (!prev) {
        byKey.set(key, { ...obj, cat: classifyDictWord(obj) });
      } else {
        // Prefer richer audioKey, cleaner phonetic, and lesson intro metadata
        if (!prev.audioKey && obj.audioKey) prev.audioKey = obj.audioKey;
        if (obj.fromLesson && !prev.fromLesson) {
          prev.script = obj.script;
          prev.phonetic = obj.phonetic || prev.phonetic;
          prev.english = obj.english || prev.english;
          prev.fromLesson = true;
          prev.lessonIds = obj.lessonIds;
          prev.cat = classifyDictWord(prev);
        } else if (obj.lessonIds) {
          prev.lessonIds = Array.from(new Set([...(prev.lessonIds || []), ...obj.lessonIds]));
        }
      }
    }

    // 1. All words introduced in Units 0-11 (rich audio + lesson tracking)
    (window.ARAMAIC_UNITS || []).forEach((u) => {
      u.lessons.forEach((l) => {
        l.steps.forEach((s) => {
          if (s.type === 'intro' || s.type === 'breakdown') {
            upsert({
              script: s.script,
              scriptType: s.scriptType || 'hebrew',
              phonetic: s.phonetic || '',
              english: s.english || '',
              audioKey: s.audioKey || '',
              source: s.note || l.title,
              fromLesson: true,
              lessonIds: [l.id]
            });
          }
        });
      });
    });

    // 2. All verified glossary & prayer-core entries in ARAMAIC_VOCAB
    (window.ARAMAIC_VOCAB || []).forEach((v) => {
      upsert({
        script: v.aramaic,
        scriptType: v.scriptType || 'hebrew',
        phonetic: v.phonetic || '',
        english: v.english || '',
        audioKey: v.audioKey || '',
        source: v.source || '',
        fromLesson: false,
        lessonIds: []
      });
    });

    return Array.from(byKey.values()).sort((a, b) => a.english.localeCompare(b.english));
  })();

  function isDictEntryLearned(entry) {
    return Array.isArray(entry.lessonIds) && entry.lessonIds.some((id) => completedLessons.has(id));
  }

  function renderDictionary() {
    const q = (state.dictQuery || '').trim().toLowerCase();
    const qBare = stripVowels(q);
    const cat = state.dictCat || 'all';

    const filtered = DICTIONARY_ENTRIES.filter((entry) => {
      if (cat === 'learned' && !isDictEntryLearned(entry)) return false;
      if (cat !== 'all' && cat !== 'learned' && entry.cat !== cat) return false;
      if (!q) return true;
      if (entry.english.toLowerCase().includes(q)) return true;
      if (entry.phonetic.toLowerCase().includes(q)) return true;
      if (entry.script.includes(q)) return true;
      if (qBare && stripVowels(entry.script).includes(qBare)) return true;
      return false;
    });

    const countEl = document.getElementById('dict-count');
    const listEl = document.getElementById('dict-list');
    if (!countEl || !listEl) return;

    countEl.textContent = `${filtered.length} word${filtered.length === 1 ? '' : 's'}${cat === 'learned' ? ' learned so far' : ''}`;

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="index-empty">${cat === 'learned' ? 'Complete a lesson to see your learned words here.' : 'No matching words found.'}</div>`;
      return;
    }

    listEl.innerHTML = filtered.map((entry, idx) => {
      const ctx = lookupWordContext(entry.script);
      const cls = entry.scriptType === 'syriac' ? 'script-syriac' : '';
      return `
        <button type="button" class="dict-row" data-dict-idx="${idx}">
          <div class="dict-left">
            <span class="dict-en">${esc(entry.english)}</span>
            <span class="dict-ph">${esc(entry.phonetic)}</span>
            ${ctx ? `<span class="dict-meta">· ${esc(ctx.gender)} · ${esc(ctx.tone)}</span>` : ''}
          </div>
          <div class="dict-right">
            <span class="dict-scr ${cls}" dir="rtl">${esc(entry.script)}</span>
            ${entry.audioKey ? `<span class="dict-audio-dot" aria-hidden="true">${SVG.play}</span>` : ''}
          </div>
        </button>`;
    }).join('');

    listEl._filtered = filtered;
  }

  const dictSearchEl = document.getElementById('dict-search');
  if (dictSearchEl) {
    dictSearchEl.addEventListener('input', () => {
      state.dictQuery = dictSearchEl.value;
      renderDictionary();
    });
  }

  document.querySelectorAll('[data-dcat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-dcat]').forEach((x) => x.classList.remove('active'));
      btn.classList.add('active');
      state.dictCat = btn.dataset.dcat;
      renderDictionary();
    });
  });

  const dictListEl = document.getElementById('dict-list');
  if (dictListEl) {
    dictListEl.addEventListener('click', (e) => {
      const row = e.target.closest('[data-dict-idx]');
      if (!row || !dictListEl._filtered) return;
      const entry = dictListEl._filtered[Number(row.dataset.dictIdx)];
      if (!entry) return;
      if (entry.audioKey) playAudio(entry.audioKey, 1.0);
      openWordSheet({
        script: entry.script,
        phonetic: entry.phonetic,
        meaning: entry.english,
        root: '',
        note: entry.source || ''
      }, entry.scriptType === 'syriac' ? 'script-syriac' : 'script-hebrew');
    });
  }

  // ==================== CROSS-DEVICE SYNC (HOMELAB CT117 /api/progress) ====================
  let syncInFlight = false;

  async function syncProgress(opts = {}) {
    if (syncInFlight || !location.protocol.startsWith('http')) return;
    syncInFlight = true;
    const statusEl = document.getElementById('sync-status');
    try {
      const resp = await fetch('./api/progress', {
        method: 'POST',
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessons: Array.from(completedLessons),
          srs,
          myPrayers,
          reset: !!opts.reset,
          replacePrayers: !!opts.replacePrayers
        })
      });
      if (!resp.ok) return;
      const data = await resp.json();
      if (Array.isArray(data.lessons)) {
        const before = completedLessons.size;
        completedLessons.clear();
        data.lessons.forEach((id) => completedLessons.add(id));
        saveJSON(PROGRESS_KEY, Array.from(completedLessons));
        if (completedLessons.size !== before && state.tab === 'learn') renderLearnPath();
      }
      if (data.srs && typeof data.srs === 'object') {
        srs = data.srs;
        saveJSON(SRS_KEY, srs);
      }
      if (Array.isArray(data.myPrayers)) {
        myPrayers = data.myPrayers;
        saveJSON(MY_PRAYERS_KEY, myPrayers);
        if (state.tab === 'pray' && !state.openPrayerId) renderPrayer();
      }
      if (state.tab === 'dictionary') renderDictionary();
      if (statusEl) {
        statusEl.textContent = 'Synced across your devices';
        statusEl.classList.remove('hidden');
      }
    } catch {
      // Offline or static GitHub Pages host — stay quietly on localStorage
    } finally {
      syncInFlight = false;
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') syncProgress();
  });

  // ==================== REFERENCE SHEET ====================
  function renderGuide() {
    const g = window.ARAMAIC_SCRIPT_GUIDE;
    const body = document.getElementById('guide-body');
    if (state.guideTab === 'alphabet') {
      body.innerHTML = `<div class="mini-grid">${g.alphabet.map((a) => `
        <div class="mini-card">
          <div class="mini-glyph" dir="rtl">${a.letter}${a.final ? ' · ' + a.final : ''}</div>
          <div><strong>${esc(a.name)}</strong> (${esc(a.translit)})</div>
          <div class="footnote">${esc(a.sound)}</div>
        </div>`).join('')}</div>`;
    } else if (state.guideTab === 'vowels') {
      body.innerHTML = `<div class="mini-grid">${g.vowels.map((v) => `
        <div class="mini-card">
          <div class="mini-glyph" dir="rtl">${v.mark}</div>
          <div><strong>${esc(v.name)}</strong> (${esc(v.translit)})</div>
          <div class="footnote">${esc(v.sound)} · ${esc(v.example)}</div>
        </div>`).join('')}</div>`;
    } else if (state.guideTab === 'rules') {
      body.innerHTML = g.speakingRules.map((r) => `
        <div class="mini-card" style="margin-bottom:0.5rem;">
          <strong>${esc(r.title)}</strong>
          <p class="meta-line" style="margin:0.25rem 0;">${esc(r.body)}</p>
          <span class="footnote">${esc(r.source)}</span>
        </div>`).join('');
    } else {
      body.innerHTML = `
        <div class="mini-card" style="margin-bottom:0.5rem;"><strong>Biblical Aramaic Basic Grammar (PDF)</strong><p class="footnote">John Pappas, Th.M., Th.D. — Glossary, Alphabet, Vowels, Pronouns, Nouns, Adjectives &amp; Verbs.</p></div>
        <div class="mini-card" style="margin-bottom:0.5rem;"><strong>Franz Rosenthal — A Grammar of Biblical Aramaic</strong><p class="footnote">Standard academic reference grammar.</p></div>
        <div class="mini-card" style="margin-bottom:0.5rem;"><strong>Masoretic Biblical Aramaic (Daniel)</strong><p class="footnote">Westminster Leningrad Codex (Daniel 2:20–23, 4:31–32, 6:27–28, 7:13–14).</p></div>
        <div class="mini-card" style="margin-bottom:0.5rem;"><strong>Peshitta.org &amp; Dukhrana (SEDRA)</strong><p class="footnote">Matthew 6:9–13 (The Lord's Prayer — Abun d-bashmayo).</p></div>
        <div class="mini-card"><strong>Audio</strong><p class="footnote">Human recitation of Abun d-bashmayo (CC0 Public Domain, Wikimedia Commons); lesson word &amp; sentence clips rendered with Microsoft Neural he-IL-AvriNeural.</p></div>`;
    }
  }

  document.getElementById('btn-guide').addEventListener('click', () => { document.getElementById('guide-modal').classList.remove('hidden'); renderGuide(); });
  document.getElementById('close-guide').addEventListener('click', () => document.getElementById('guide-modal').classList.add('hidden'));
  document.getElementById('guide-modal').addEventListener('click', (e) => { if (e.target.id === 'guide-modal') e.target.classList.add('hidden'); });
  document.querySelectorAll('[data-guide-tab]').forEach((b) => {
    b.addEventListener('click', () => {
      document.querySelectorAll('[data-guide-tab]').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      state.guideTab = b.dataset.guideTab;
      renderGuide();
    });
  });

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  applyPrefs();
  renderLearnPath();
  syncProgress();
})();
