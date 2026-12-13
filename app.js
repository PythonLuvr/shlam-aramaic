// Shlam v2 — Duolingo-style Guided Biblical Aramaic & Prayer PWA
// Clean vanilla JS controller with pre-rendered MP3 audio + 0.75x slow playback

(function () {
  'use strict';

  const PROGRESS_KEY = 'shlam_lessons_v2';
  const SRS_KEY = 'shlam_srs_progress_v1';
  const PREFS_KEY = 'shlam_prefs_v2';

  const prefs = loadJSON(PREFS_KEY, { phonetics: true, theme: 'light' });
  const completedLessons = new Set(loadJSON(PROGRESS_KEY, []));
  let srs = loadJSON(SRS_KEY, {});

  const state = {
    tab: 'learn',
    selectedPrayerId: window.ARAMAIC_PRAYERS[0].id,
    deck: 'prayer',
    currentCard: null,
    cardRevealed: false,
    guideTab: 'alphabet',
    // Active lesson state
    activeLesson: null,
    stepIndex: 0,
    stepChecked: false,
    mcqPick: null,
    buildChosen: [], // array of { poolIdx, script, phonetic }
  };

  let currentAudio = null;
  let activeRecorder = null;

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  }

  function saveJSON(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  // ==================== PREFS (THEME + PHONETICS) ====================
  function applyPrefs() {
    document.documentElement.dataset.theme = prefs.theme;
    document.getElementById('btn-theme').textContent = prefs.theme === 'dark' ? '☀' : '☾';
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

  // ==================== AUDIO PLAYBACK (1.0x & 0.75x) ====================
  function playAudio(audioKey, rate = 1.0, btnEl = null) {
    if (!audioKey) return;
    if (currentAudio) {
      currentAudio.pause();
      currentAudio = null;
    }
    document.querySelectorAll('.btn-audio.playing').forEach((b) => b.classList.remove('playing'));

    const audio = new Audio(`audio/${audioKey}.mp3`);
    audio.playbackRate = rate;
    currentAudio = audio;
    if (btnEl) btnEl.classList.add('playing');
    audio.onended = () => { if (btnEl) btnEl.classList.remove('playing'); };
    audio.onerror = () => { if (btnEl) btnEl.classList.remove('playing'); };
    audio.play().catch(() => {});
  }

  function audioButtonsHTML(audioKey, small = false) {
    if (!audioKey) return '';
    const cls = small ? 'btn-audio btn-audio-sm' : 'btn-audio';
    return `
      <div class="audio-row" ${small ? 'style="margin:0;"' : ''}>
        <button class="${cls}" data-play="${audioKey}" data-rate="1">▶ Listen</button>
        <button class="${cls}" data-play="${audioKey}" data-rate="0.75">0.75×</button>
      </div>`;
  }

  // ==================== NAVIGATION ====================
  function setTab(name) {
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
  }

  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => setTab(btn.dataset.tab));
  });

  // ==================== LEARN PATH ====================
  function renderLearnPath() {
    const allLessons = window.ARAMAIC_UNITS.flatMap((u) => u.lessons);
    const doneCount = allLessons.filter((l) => completedLessons.has(l.id)).length;
    const pct = allLessons.length ? Math.round((doneCount / allLessons.length) * 100) : 0;

    document.getElementById('path-progress-label').textContent =
      `${doneCount} of ${allLessons.length} lessons complete`;
    document.getElementById('path-bar-fill').style.width = `${pct}%`;

    const nextLesson = allLessons.find((l) => !completedLessons.has(l.id));
    const container = document.getElementById('unit-path');
    container.innerHTML = '';

    window.ARAMAIC_UNITS.forEach((unit) => {
      const block = document.createElement('div');
      block.className = 'unit-block';
      block.innerHTML = `
        <div class="unit-banner">
          <div class="unit-kicker">Unit ${unit.number}</div>
          <h2>${esc(unit.title)}</h2>
          <p>${esc(unit.subtitle)}</p>
        </div>`;

      unit.lessons.forEach((lesson, idx) => {
        const isDone = completedLessons.has(lesson.id);
        const isNext = nextLesson && nextLesson.id === lesson.id;
        const btn = document.createElement('button');
        btn.className = 'lesson-node' + (isDone ? ' done' : '') + (isNext ? ' next-up' : '');
        btn.innerHTML = `
          <div class="lesson-node-left">
            <span class="node-dot">${isDone ? '✓' : idx + 1}</span>
            <div>
              <span class="node-title">${esc(lesson.title)}</span>
              <span class="node-sub">${esc(lesson.subtitle)}</span>
            </div>
          </div>
          <span class="node-go">${isDone ? 'Practice' : isNext ? 'Start →' : 'Open'}</span>`;
        btn.addEventListener('click', () => startLesson(lesson));
        block.appendChild(btn);
      });
      container.appendChild(block);
    });
  }

  // ==================== LESSON RUNNER ====================
  function startLesson(lesson) {
    state.activeLesson = lesson;
    state.stepIndex = 0;
    state.stepChecked = false;
    state.mcqPick = null;
    state.buildChosen = [];
    document.getElementById('lesson-overlay').classList.remove('hidden');
    renderLessonStep();
  }

  function closeLesson() {
    if (currentAudio) { currentAudio.pause(); currentAudio = null; }
    state.activeLesson = null;
    document.getElementById('lesson-overlay').classList.add('hidden');
    renderLearnPath();
  }

  function renderLessonStep() {
    const lesson = state.activeLesson;
    if (!lesson) return;

    const total = lesson.steps.length;
    const isComplete = state.stepIndex >= total;
    const fillPct = Math.round((Math.min(state.stepIndex, total) / total) * 100);
    document.getElementById('lesson-progress-fill').style.width = `${fillPct}%`;
    document.getElementById('lesson-step-count').textContent =
      isComplete ? 'Done' : `${state.stepIndex + 1}/${total}`;

    const stage = document.getElementById('lesson-stage');
    const fb = document.getElementById('lesson-feedback');
    const nextBtn = document.getElementById('lesson-next-btn');
    fb.className = 'lesson-feedback hidden';
    fb.textContent = '';

    if (isComplete) {
      completedLessons.add(lesson.id);
      saveJSON(PROGRESS_KEY, Array.from(completedLessons));
      stage.innerHTML = `
        <div class="lesson-card">
          <span class="step-label">Lesson Complete</span>
          <div class="big-script script-hebrew" dir="rtl">שְׁלָם</div>
          <h2 class="big-english">${esc(lesson.title)}</h2>
          <p class="muted-sm">Well done. These words and structures are now part of your foundation.</p>
        </div>`;
      nextBtn.textContent = 'Back to Path';
      nextBtn.disabled = false;
      return;
    }

    const step = lesson.steps[state.stepIndex];
    const scriptCls = step.scriptType === 'syriac' ? 'script-syriac' : 'script-hebrew';

    if (step.type === 'rule') {
      stage.innerHTML = `
        <div class="lesson-card">
          <span class="step-label">Language Structure</span>
          <h2 class="step-prompt">${esc(step.title)}</h2>
          <p>${esc(step.body)}</p>
          <div class="rule-box">
            <div class="big-script ${scriptCls}" style="font-size:1.65rem;" dir="rtl">${esc(step.exampleScript)}</div>
            ${prefs.phonetics ? `<div class="big-phonetic" style="font-size:0.86rem;">${esc(step.examplePhonetic)}</div>` : ''}
          </div>
          <p class="muted-xs">Source: ${esc(step.source)}</p>
        </div>`;
      nextBtn.textContent = 'Continue';
      nextBtn.disabled = false;
    } else if (step.type === 'intro') {
      stage.innerHTML = `
        <div class="lesson-card">
          <span class="step-label">New Word</span>
          <div class="big-script ${scriptCls}" dir="rtl">${esc(step.script)}</div>
          ${prefs.phonetics ? `<div class="big-phonetic">${esc(step.phonetic)}</div>` : ''}
          ${audioButtonsHTML(step.audioKey)}
          <div class="big-english">${esc(step.english)}</div>
          <p class="muted-sm">${esc(step.note || '')}</p>
        </div>`;
      nextBtn.textContent = 'Continue';
      nextBtn.disabled = false;
    } else if (step.type === 'mcq') {
      const opts = step.options.map((opt) => {
        let cls = 'mcq-opt';
        if (state.stepChecked) {
          if (opt === step.answer) cls += ' correct';
          else if (opt === state.mcqPick) cls += ' wrong';
        } else if (opt === state.mcqPick) {
          cls += ' selected';
        }
        return `<button class="${cls}" data-mcq="${esc(opt)}">${esc(opt)}</button>`;
      }).join('');

      stage.innerHTML = `
        <div class="lesson-card">
          <span class="step-label">Quick Check</span>
          <h2 class="step-prompt">${esc(step.prompt)}</h2>
          ${step.script ? `<div class="big-script ${scriptCls}" dir="rtl">${esc(step.script)}</div>` : ''}
          ${step.phonetic && prefs.phonetics ? `<div class="big-phonetic">${esc(step.phonetic)}</div>` : ''}
          ${audioButtonsHTML(step.audioKey)}
          <div class="mcq-list">${opts}</div>
        </div>`;
      nextBtn.textContent = state.stepChecked ? 'Continue' : 'Check';
      nextBtn.disabled = !state.stepChecked && !state.mcqPick;
    } else if (step.type === 'build') {
      const usedSet = new Set(state.buildChosen.map((c) => c.poolIdx));
      const slotsHTML = state.buildChosen.length
        ? state.buildChosen.map((c, i) => `
            <button class="token-btn" data-remove-slot="${i}">
              <span class="t-scr">${esc(c.script)}</span>
              ${prefs.phonetics ? `<span class="t-ph">${esc(c.phonetic)}</span>` : ''}
            </button>`).join('')
        : `<span class="muted-sm" style="direction:ltr;align-self:center;">Tap words below in order</span>`;

      const poolHTML = step.pool.map((tok, idx) => `
        <button class="token-btn ${usedSet.has(idx) ? 'used' : ''}" data-add-pool="${idx}">
          <span class="t-scr">${esc(tok.script)}</span>
          ${prefs.phonetics ? `<span class="t-ph">${esc(tok.phonetic)}</span>` : ''}
        </button>`).join('');

      stage.innerHTML = `
        <div class="lesson-card">
          <span class="step-label">Build the Sentence</span>
          <h2 class="step-prompt">${esc(step.prompt)}</h2>
          <p class="muted-xs">${esc(step.hint || '')}</p>
          <div class="build-slots">${slotsHTML}</div>
          <div class="build-pool">${poolHTML}</div>
          ${state.stepChecked ? audioButtonsHTML(step.audioKey) : ''}
        </div>`;
      nextBtn.textContent = state.stepChecked ? 'Continue' : 'Check';
      nextBtn.disabled = !state.stepChecked && state.buildChosen.length === 0;
    } else if (step.type === 'speak') {
      stage.innerHTML = `
        <div class="lesson-card">
          <span class="step-label">Speak Aloud</span>
          <h2 class="step-prompt">${esc(step.prompt)}</h2>
          <div class="big-script ${scriptCls}" style="font-size:2rem;" dir="rtl">${esc(step.script)}</div>
          ${prefs.phonetics ? `<div class="big-phonetic">${esc(step.phonetic)}</div>` : ''}
          <div class="big-english">${esc(step.english)}</div>
          ${audioButtonsHTML(step.audioKey)}
          <div style="margin-top:0.75rem;">
            <button id="speak-mic-btn" class="btn-ghost">Record yourself to listen back</button>
            <div id="speak-audio-slot"></div>
          </div>
        </div>`;
      nextBtn.textContent = 'I Spoke It Aloud →';
      nextBtn.disabled = false;
      const micBtn = document.getElementById('speak-mic-btn');
      if (micBtn) micBtn.addEventListener('click', () => recordVoice(micBtn, document.getElementById('speak-audio-slot')));
    }
  }

  document.getElementById('lesson-stage').addEventListener('click', (e) => {
    const playBtn = e.target.closest('[data-play]');
    if (playBtn) {
      playAudio(playBtn.dataset.play, Number(playBtn.dataset.rate || 1), playBtn);
      return;
    }
    const mcqBtn = e.target.closest('[data-mcq]');
    if (mcqBtn && !state.stepChecked) {
      state.mcqPick = mcqBtn.dataset.mcq;
      renderLessonStep();
      return;
    }
    const addBtn = e.target.closest('[data-add-pool]');
    if (addBtn && !state.stepChecked) {
      const idx = Number(addBtn.dataset.addPool);
      const step = state.activeLesson.steps[state.stepIndex];
      state.buildChosen.push({ poolIdx: idx, ...step.pool[idx] });
      renderLessonStep();
      return;
    }
    const remBtn = e.target.closest('[data-remove-slot]');
    if (remBtn && !state.stepChecked) {
      state.buildChosen.splice(Number(remBtn.dataset.removeSlot), 1);
      renderLessonStep();
    }
  });

  document.getElementById('lesson-next-btn').addEventListener('click', () => {
    const lesson = state.activeLesson;
    if (!lesson) return;
    if (state.stepIndex >= lesson.steps.length) {
      closeLesson();
      return;
    }
    const step = lesson.steps[state.stepIndex];
    const fb = document.getElementById('lesson-feedback');

    if ((step.type === 'mcq' || step.type === 'build') && !state.stepChecked) {
      state.stepChecked = true;
      let isRight = false;
      if (step.type === 'mcq') {
        isRight = state.mcqPick === step.answer;
      } else {
        const built = state.buildChosen.map((c) => c.script).join(' ');
        isRight = built === step.answerTokens.join(' ');
      }
      renderLessonStep();
      fb.className = 'lesson-feedback ' + (isRight ? 'good' : 'bad');
      fb.textContent = isRight
        ? 'Correct!'
        : (step.type === 'mcq' ? `Answer: ${step.answer}` : `Answer: ${step.fullScript} (${step.fullPhonetic})`);
      if (step.audioKey) playAudio(step.audioKey, 1.0);
      return;
    }

    state.stepIndex += 1;
    state.stepChecked = false;
    state.mcqPick = null;
    state.buildChosen = [];
    renderLessonStep();
  });

  document.getElementById('lesson-close').addEventListener('click', closeLesson);

  async function recordVoice(btn, slot) {
    if (activeRecorder && activeRecorder.state === 'recording') {
      activeRecorder.stop();
      activeRecorder = null;
      btn.textContent = 'Record again';
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      alert('Microphone requires HTTPS or localhost.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = [];
      const rec = new MediaRecorder(stream);
      activeRecorder = rec;
      btn.textContent = 'Stop recording...';
      rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const url = URL.createObjectURL(new Blob(chunks, { type: 'audio/webm' }));
        slot.innerHTML = `<audio class="line-audio" controls src="${url}"></audio>`;
        btn.textContent = 'Record again';
      };
      rec.start();
    } catch {
      alert('Microphone permission denied.');
    }
  }

  // ==================== PRAY TAB ====================
  function renderPrayer() {
    const pills = document.getElementById('pray-pills');
    pills.innerHTML = window.ARAMAIC_PRAYERS.map((p) =>
      `<button class="pill ${p.id === state.selectedPrayerId ? 'active' : ''}" data-pray-id="${p.id}">${esc(p.title)}</button>`
    ).join('');

    const prayer = window.ARAMAIC_PRAYERS.find((p) => p.id === state.selectedPrayerId);
    if (!prayer) return;

    document.getElementById('pray-title').textContent = prayer.title;
    document.getElementById('pray-ref').textContent = `${prayer.reference} · ${prayer.tradition}`;
    document.getElementById('pray-source').textContent = 'Source: ' + prayer.source;

    const scriptCls = prayer.scriptType === 'syriac' ? 'script-syriac' : 'script-hebrew';
    const linesEl = document.getElementById('pray-lines');
    linesEl.innerHTML = '';

    prayer.lines.forEach((line, idx) => {
      const audioKey = `${prayer.id}_${idx}`;
      const div = document.createElement('div');
      div.className = 'pray-line';
      div.innerHTML = `
        <div class="pray-line-top">
          <span class="muted-xs">${esc(line.ref)}</span>
          ${audioButtonsHTML(audioKey, true)}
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

  document.getElementById('pray-pills').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-pray-id]');
    if (!btn) return;
    state.selectedPrayerId = btn.dataset.prayId;
    renderPrayer();
  });

  document.getElementById('pray-lines').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-play]');
    if (btn) playAudio(btn.dataset.play, Number(btn.dataset.rate || 1), btn);
  });

  function openWordSheet(word, scriptCls) {
    const sc = document.getElementById('ws-script');
    sc.className = 'big-script ' + scriptCls;
    sc.textContent = word.script;
    document.getElementById('ws-phonetic').textContent = word.phonetic;
    document.getElementById('ws-meaning').textContent = word.meaning;
    document.getElementById('ws-root').textContent = word.root ? `Root: ${word.root}` : '';
    document.getElementById('ws-note').textContent = word.note || '';
    document.getElementById('word-sheet').classList.remove('hidden');
  }

  document.getElementById('close-word-sheet').addEventListener('click', () => {
    document.getElementById('word-sheet').classList.add('hidden');
  });
  document.getElementById('word-sheet').addEventListener('click', (e) => {
    if (e.target.id === 'word-sheet') e.target.classList.add('hidden');
  });

  // ==================== REVIEW TAB (SRS) ====================
  function getDeck() {
    return state.deck === 'prayer'
      ? window.ARAMAIC_VOCAB.filter((w) => w.deck === 'prayer')
      : window.ARAMAIC_VOCAB;
  }

  function renderFlashcard() {
    const deck = getDeck();
    const now = Date.now();
    const due = deck.filter((c) => !srs[c.id] || srs[c.id].nextDue <= now);
    const mastered = deck.filter((c) => srs[c.id] && srs[c.id].interval >= 4).length;
    document.getElementById('review-stat').textContent = `Due ${due.length} · Mastered ${mastered}`;

    due.sort((a, b) => (srs[a.id]?.nextDue || 0) - (srs[b.id]?.nextDue || 0));
    state.currentCard = due[0] || deck[Math.floor(Math.random() * deck.length)];
    state.cardRevealed = false;
    const c = state.currentCard;

    document.getElementById('fc-tag').textContent = c.deck === 'prayer' ? 'Prayer Core' : 'Full Glossary';
    document.getElementById('fc-aramaic').textContent = c.aramaic;
    document.getElementById('fc-phonetic').textContent = c.phonetic;
    document.getElementById('fc-english').textContent = c.english;
    document.getElementById('fc-source').textContent = c.source;
    document.getElementById('fc-back').classList.add('hidden');
    document.getElementById('fc-hint').classList.remove('hidden');
    document.getElementById('fc-reveal-wrap').classList.remove('hidden');
    document.getElementById('fc-rate-wrap').classList.add('hidden');
  }

  function revealCard() {
    if (state.cardRevealed) return;
    state.cardRevealed = true;
    document.getElementById('fc-back').classList.remove('hidden');
    document.getElementById('fc-hint').classList.add('hidden');
    document.getElementById('fc-reveal-wrap').classList.add('hidden');
    document.getElementById('fc-rate-wrap').classList.remove('hidden');
  }

  document.getElementById('flashcard').addEventListener('click', revealCard);
  document.getElementById('fc-reveal-btn').addEventListener('click', revealCard);

  document.querySelectorAll('#tab-review .pill').forEach((p) => {
    p.addEventListener('click', () => {
      document.querySelectorAll('#tab-review .pill').forEach((x) => x.classList.remove('active'));
      p.classList.add('active');
      state.deck = p.dataset.deck;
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
      renderFlashcard();
    });
  });

  document.getElementById('export-progress').addEventListener('click', () => {
    const payload = { lessons: Array.from(completedLessons), srs };
    const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url; a.download = 'shlam-progress.json'; a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById('import-progress').addEventListener('change', (e) => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      try {
        const d = JSON.parse(r.result);
        if (Array.isArray(d.lessons)) {
          completedLessons.clear();
          d.lessons.forEach((id) => completedLessons.add(id));
          saveJSON(PROGRESS_KEY, Array.from(completedLessons));
        }
        if (d.srs) { srs = d.srs; saveJSON(SRS_KEY, srs); }
        renderLearnPath(); renderFlashcard();
      } catch { alert('Invalid progress file.'); }
    };
    r.readAsText(f);
  });

  document.getElementById('reset-progress').addEventListener('click', () => {
    if (confirm('Reset lesson & flashcard progress on this device?')) {
      completedLessons.clear(); srs = {};
      saveJSON(PROGRESS_KEY, []); saveJSON(SRS_KEY, {});
      renderLearnPath(); renderFlashcard();
    }
  });

  // ==================== SCRIPT & SOURCES MODAL ====================
  function renderGuide() {
    const g = window.ARAMAIC_SCRIPT_GUIDE;
    const body = document.getElementById('guide-body');
    if (state.guideTab === 'alphabet') {
      body.innerHTML = `<div class="mini-grid">${g.alphabet.map((a) => `
        <div class="mini-card">
          <div class="mini-glyph" dir="rtl">${a.letter}${a.final ? ' · ' + a.final : ''}</div>
          <div><strong>${esc(a.name)}</strong> (${esc(a.translit)})</div>
          <div class="muted-xs">${esc(a.sound)}</div>
        </div>`).join('')}</div>`;
    } else if (state.guideTab === 'vowels') {
      body.innerHTML = `<div class="mini-grid">${g.vowels.map((v) => `
        <div class="mini-card">
          <div class="mini-glyph" dir="rtl">${v.mark}</div>
          <div><strong>${esc(v.name)}</strong> (${esc(v.translit)})</div>
          <div class="muted-xs">${esc(v.sound)} · ${esc(v.example)}</div>
        </div>`).join('')}</div>`;
    } else if (state.guideTab === 'rules') {
      body.innerHTML = g.speakingRules.map((r) => `
        <div class="mini-card" style="margin-bottom:0.55rem;">
          <strong>${esc(r.title)}</strong>
          <p class="muted-sm" style="margin:0.25rem 0;">${esc(r.body)}</p>
          <span class="muted-xs">${esc(r.source)}</span>
        </div>`).join('');
    } else {
      body.innerHTML = `
        <div class="mini-card" style="margin-bottom:0.55rem;"><strong>1. Biblical Aramaic Basic Grammar (PDF)</strong><p class="muted-xs">John Pappas, Th.M., Th.D. — Glossary (pp. 54–58), Alphabet, Vowels, Pronouns, Nouns, Adjectives &amp; Verbs.</p></div>
        <div class="mini-card" style="margin-bottom:0.55rem;"><strong>2. Franz Rosenthal — A Grammar of Biblical Aramaic</strong><p class="muted-xs">Standard academic reference grammar for verifying paradigms &amp; weak roots.</p></div>
        <div class="mini-card" style="margin-bottom:0.55rem;"><strong>3. Masoretic Biblical Aramaic (Daniel)</strong><p class="muted-xs">Westminster Leningrad Codex (Daniel 2:20–23, 4:31–32, 6:27–28).</p></div>
        <div class="mini-card"><strong>4. Peshitta.org &amp; Dukhrana (SEDRA)</strong><p class="muted-xs">Matthew 6:9–13 (The Lord's Prayer — Abun d-bashmayo).</p></div>`;
    }
  }

  document.getElementById('btn-guide').addEventListener('click', () => {
    document.getElementById('guide-modal').classList.remove('hidden');
    renderGuide();
  });
  document.getElementById('close-guide').addEventListener('click', () => {
    document.getElementById('guide-modal').classList.add('hidden');
  });
  document.getElementById('guide-modal').addEventListener('click', (e) => {
    if (e.target.id === 'guide-modal') e.target.classList.add('hidden');
  });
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
})();
