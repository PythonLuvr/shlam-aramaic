// Shlam — Biblical Aramaic Prayer & Study App
// Clean vanilla JS controller (no external libraries)

(function () {
  'use strict';

  const STORAGE_KEY = 'shlam_srs_progress_v1';

  const state = {
    tab: 'prayers',
    traditionFilter: 'all',
    selectedPrayerId: window.ARAMAIC_PRAYERS[0].id,
    showPhonetics: true,
    showEnglish: true,
    focusMode: false,
    focusIndex: 0,
    deck: 'prayer',
    currentCard: null,
    cardRevealed: false,
    scriptView: 'alphabet',
    srs: loadProgress(),
    recordings: {} // lineKey -> objectURL
  };

  let activeRecorder = null;
  let activeRecordingBtn = null;

  // ==================== STORAGE ====================
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.srs));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  // ==================== NAVIGATION ====================
  function setTab(tabName) {
    state.tab = tabName;
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === 'tab-' + tabName);
    });
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    if (tabName === 'flashcards') {
      renderFlashcard();
    } else if (tabName === 'script') {
      renderScriptGuide();
    }
  }

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => setTab(btn.dataset.tab));
  });

  // ==================== PRAYERS TAB ====================
  function getFilteredPrayers() {
    if (state.traditionFilter === 'all') return window.ARAMAIC_PRAYERS;
    return window.ARAMAIC_PRAYERS.filter((p) => p.tradition === state.traditionFilter);
  }

  function renderPrayerSelector() {
    const container = document.getElementById('prayer-selector');
    const prayers = getFilteredPrayers();
    if (!prayers.some((p) => p.id === state.selectedPrayerId) && prayers.length > 0) {
      state.selectedPrayerId = prayers[0].id;
      state.focusIndex = 0;
    }

    container.innerHTML = '';
    prayers.forEach((prayer) => {
      const btn = document.createElement('button');
      btn.className = 'prayer-pick' + (prayer.id === state.selectedPrayerId ? ' active' : '');
      btn.innerHTML = `
        <span class="prayer-pick-title">${escapeHtml(prayer.title)}</span>
        <span class="prayer-pick-meta">${escapeHtml(prayer.reference)} · ${escapeHtml(prayer.tradition)}</span>
      `;
      btn.addEventListener('click', () => {
        state.selectedPrayerId = prayer.id;
        state.focusIndex = 0;
        hideWordInspector();
        renderPrayerSelector();
        renderPrayerReader();
      });
      container.appendChild(btn);
    });
  }

  function renderPrayerReader() {
    const prayer = window.ARAMAIC_PRAYERS.find((p) => p.id === state.selectedPrayerId);
    if (!prayer) return;

    document.getElementById('reader-badge').textContent = prayer.subtitle;
    document.getElementById('reader-title').textContent = prayer.title;
    document.getElementById('reader-ref').textContent = prayer.reference;
    document.getElementById('reader-context').textContent = prayer.context;
    document.getElementById('reader-source').textContent = 'Source: ' + prayer.source;

    const focusControls = document.getElementById('focus-controls');
    focusControls.classList.toggle('hidden', !state.focusMode);

    if (state.focusIndex >= prayer.lines.length) {
      state.focusIndex = 0;
    }
    document.getElementById('focus-counter').textContent =
      `Line ${state.focusIndex + 1} of ${prayer.lines.length}`;

    const linesToShow = state.focusMode
      ? [prayer.lines[state.focusIndex]]
      : prayer.lines;

    const linesContainer = document.getElementById('prayer-lines');
    linesContainer.innerHTML = '';

    const scriptClass = prayer.scriptType === 'syriac' ? 'script-syriac' : 'script-hebrew';

    linesToShow.forEach((line, idx) => {
      const lineKey = `${prayer.id}_${line.ref}`;
      const card = document.createElement('div');
      card.className = 'prayer-line';

      const top = document.createElement('div');
      top.className = 'line-top';
      top.innerHTML = `<span class="line-ref">${escapeHtml(line.ref)}</span>`;

      const voiceWrap = document.createElement('div');
      voiceWrap.className = 'voice-controls';
      const micBtn = document.createElement('button');
      micBtn.className = 'mic-btn';
      micBtn.textContent = 'Record Voice';
      micBtn.addEventListener('click', () => toggleVoiceRecord(lineKey, micBtn, card));
      voiceWrap.appendChild(micBtn);
      top.appendChild(voiceWrap);
      card.appendChild(top);

      // Tappable word chips
      const wordsWrap = document.createElement('div');
      wordsWrap.className = 'line-words';
      line.words.forEach((word) => {
        const chip = document.createElement('button');
        chip.className = `word-chip ${scriptClass}`;
        chip.textContent = word.script;
        chip.addEventListener('click', () => {
          document.querySelectorAll('.word-chip.selected').forEach((el) => el.classList.remove('selected'));
          chip.classList.add('selected');
          showWordInspector(word, scriptClass);
        });
        wordsWrap.appendChild(chip);
      });
      card.appendChild(wordsWrap);

      if (state.showPhonetics) {
        const phon = document.createElement('div');
        phon.className = 'line-phonetic';
        phon.textContent = line.phonetic;
        card.appendChild(phon);
      }

      if (state.showEnglish) {
        const eng = document.createElement('div');
        eng.className = 'line-english';
        eng.textContent = line.english;
        card.appendChild(eng);
      }

      if (state.recordings[lineKey]) {
        const audio = document.createElement('audio');
        audio.className = 'line-audio';
        audio.controls = true;
        audio.src = state.recordings[lineKey];
        card.appendChild(audio);
      }

      linesContainer.appendChild(card);
    });
  }

  function showWordInspector(word, scriptClass) {
    const panel = document.getElementById('word-inspector');
    const scriptEl = document.getElementById('insp-script');
    scriptEl.className = 'insp-script ' + scriptClass;
    scriptEl.textContent = word.script;
    document.getElementById('insp-phonetic').textContent = word.phonetic;
    document.getElementById('insp-meaning').textContent = word.meaning;
    document.getElementById('insp-root').textContent = word.root ? `Root: ${word.root}` : '';
    document.getElementById('insp-note').textContent = word.note || '';
    panel.classList.remove('hidden');
    panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function hideWordInspector() {
    document.getElementById('word-inspector').classList.add('hidden');
    document.querySelectorAll('.word-chip.selected').forEach((el) => el.classList.remove('selected'));
  }

  // Local voice practice recorder (stays on device)
  async function toggleVoiceRecord(lineKey, btn, cardEl) {
    if (activeRecorder && activeRecorder.state === 'recording') {
      activeRecorder.stop();
      if (activeRecordingBtn) {
        activeRecordingBtn.classList.remove('recording');
        activeRecordingBtn.textContent = 'Record Voice';
      }
      if (activeRecordingBtn === btn) {
        activeRecorder = null;
        activeRecordingBtn = null;
        return;
      }
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      alert('Voice recording requires HTTPS or localhost in your browser.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks = [];
      const recorder = new MediaRecorder(stream);
      activeRecorder = recorder;
      activeRecordingBtn = btn;
      btn.classList.add('recording');
      btn.textContent = 'Stop';

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.push(e.data);
      };

      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunks, { type: 'audio/webm' });
        if (state.recordings[lineKey]) {
          URL.revokeObjectURL(state.recordings[lineKey]);
        }
        state.recordings[lineKey] = URL.createObjectURL(blob);
        let audio = cardEl.querySelector('.line-audio');
        if (!audio) {
          audio = document.createElement('audio');
          audio.className = 'line-audio';
          audio.controls = true;
          cardEl.appendChild(audio);
        }
        audio.src = state.recordings[lineKey];
        btn.classList.remove('recording');
        btn.textContent = 'Re-record';
      };

      recorder.start();
    } catch (err) {
      alert('Microphone permission was denied or unavailable.');
    }
  }

  // Prayer filter & toggle listeners
  document.querySelectorAll('#tab-prayers .pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('#tab-prayers .pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      state.traditionFilter = pill.dataset.filter;
      renderPrayerSelector();
      renderPrayerReader();
    });
  });

  document.getElementById('toggle-phonetics').addEventListener('change', (e) => {
    state.showPhonetics = e.target.checked;
    renderPrayerReader();
  });

  document.getElementById('toggle-english').addEventListener('change', (e) => {
    state.showEnglish = e.target.checked;
    renderPrayerReader();
  });

  document.getElementById('toggle-focus').addEventListener('change', (e) => {
    state.focusMode = e.target.checked;
    state.focusIndex = 0;
    renderPrayerReader();
  });

  document.getElementById('focus-prev').addEventListener('click', () => {
    const prayer = window.ARAMAIC_PRAYERS.find((p) => p.id === state.selectedPrayerId);
    if (!prayer) return;
    state.focusIndex = (state.focusIndex - 1 + prayer.lines.length) % prayer.lines.length;
    hideWordInspector();
    renderPrayerReader();
  });

  document.getElementById('focus-next').addEventListener('click', () => {
    const prayer = window.ARAMAIC_PRAYERS.find((p) => p.id === state.selectedPrayerId);
    if (!prayer) return;
    state.focusIndex = (state.focusIndex + 1) % prayer.lines.length;
    hideWordInspector();
    renderPrayerReader();
  });

  document.getElementById('close-inspector').addEventListener('click', hideWordInspector);

  // ==================== FLASHCARDS (SRS) ====================
  function getActiveDeck() {
    if (state.deck === 'prayer') {
      return window.ARAMAIC_VOCAB.filter((w) => w.deck === 'prayer');
    }
    return window.ARAMAIC_VOCAB;
  }

  function pickNextCard() {
    const deck = getActiveDeck();
    const now = Date.now();
    const due = deck.filter((c) => {
      const rec = state.srs[c.id];
      return !rec || rec.nextDue <= now;
    });

    const mastered = deck.filter((c) => state.srs[c.id] && state.srs[c.id].interval >= 4).length;
    document.getElementById('stat-due').textContent = `Due: ${due.length}`;
    document.getElementById('stat-mastered').textContent = `Mastered: ${mastered}/${deck.length}`;

    if (due.length === 0) {
      // Allow extra review even if all due cards are done
      return deck[Math.floor(Math.random() * deck.length)];
    }
    // Prioritize cards due soonest or unseen
    due.sort((a, b) => {
      const ra = state.srs[a.id] ? state.srs[a.id].nextDue : 0;
      const rb = state.srs[b.id] ? state.srs[b.id].nextDue : 0;
      return ra - rb;
    });
    return due[0];
  }

  function renderFlashcard() {
    state.currentCard = pickNextCard();
    state.cardRevealed = false;
    const card = state.currentCard;
    if (!card) return;

    document.getElementById('fc-tag').textContent =
      card.deck === 'prayer' ? 'Prayer Core · Biblical Aramaic' : 'Glossary · Biblical Aramaic';
    document.getElementById('fc-aramaic').textContent = card.aramaic;
    document.getElementById('fc-phonetic').textContent = card.phonetic;
    document.getElementById('fc-english').textContent = card.english;
    document.getElementById('fc-source').textContent = card.source;

    document.getElementById('fc-back').classList.add('hidden');
    document.getElementById('fc-reveal-wrap').classList.remove('hidden');
    document.getElementById('fc-rate-wrap').classList.add('hidden');
  }

  function revealFlashcard() {
    if (state.cardRevealed) return;
    state.cardRevealed = true;
    document.getElementById('fc-back').classList.remove('hidden');
    document.getElementById('fc-reveal-wrap').classList.add('hidden');
    document.getElementById('fc-rate-wrap').classList.remove('hidden');
  }

  function rateFlashcard(quality) {
    const card = state.currentCard;
    if (!card) return;
    const prev = state.srs[card.id] || { interval: 0, reps: 0 };
    const DAY_MS = 24 * 60 * 60 * 1000;

    let nextInterval = 0;
    let nextReps = prev.reps;
    if (quality === 1) {
      nextInterval = 0;
      nextReps = 0;
    } else if (quality === 3) {
      nextInterval = prev.interval === 0 ? 2 : Math.round(prev.interval * 1.8);
      nextReps = prev.reps + 1;
    } else {
      nextInterval = prev.interval === 0 ? 5 : Math.round(prev.interval * 2.5);
      nextReps = prev.reps + 1;
    }

    state.srs[card.id] = {
      interval: nextInterval,
      reps: nextReps,
      nextDue: quality === 1 ? Date.now() + 60 * 1000 : Date.now() + nextInterval * DAY_MS
    };
    saveProgress();
    renderFlashcard();
  }

  document.querySelectorAll('#tab-flashcards .pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('#tab-flashcards .pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      state.deck = pill.dataset.deck;
      renderFlashcard();
    });
  });

  document.getElementById('flashcard').addEventListener('click', revealFlashcard);
  document.getElementById('fc-reveal-btn').addEventListener('click', revealFlashcard);

  document.querySelectorAll('.btn-rate').forEach((btn) => {
    btn.addEventListener('click', () => rateFlashcard(Number(btn.dataset.quality)));
  });

  // Progress export / import / reset
  document.getElementById('export-progress').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state.srs, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'shlam-aramaic-progress.json';
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById('import-progress').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        state.srs = parsed;
        saveProgress();
        renderFlashcard();
      } catch (err) {
        alert('Invalid progress file.');
      }
    };
    reader.readAsText(file);
  });

  document.getElementById('reset-progress').addEventListener('click', () => {
    if (confirm('Reset all flashcard progress on this device?')) {
      state.srs = {};
      saveProgress();
      renderFlashcard();
    }
  });

  // ==================== SCRIPT GUIDE ====================
  function renderScriptGuide() {
    const guide = window.ARAMAIC_SCRIPT_GUIDE;
    document.getElementById('script-source-note').textContent = 'Source: ' + guide.source;
    const container = document.getElementById('script-content');
    container.innerHTML = '';

    if (state.scriptView === 'alphabet') {
      const grid = document.createElement('div');
      grid.className = 'script-grid';
      guide.alphabet.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'letter-card';
        card.innerHTML = `
          <div class="letter-glyph" dir="rtl">${item.letter}${item.final ? ' · ' + item.final : ''}</div>
          <div class="letter-name">${escapeHtml(item.name)} <small>(${escapeHtml(item.translit)})</small></div>
          <div class="letter-sound">${escapeHtml(item.sound)}</div>
          ${item.note ? `<div class="rule-src">${escapeHtml(item.note)}</div>` : ''}
        `;
        grid.appendChild(card);
      });
      container.appendChild(grid);
    } else if (state.scriptView === 'vowels') {
      const grid = document.createElement('div');
      grid.className = 'script-grid';
      guide.vowels.forEach((v) => {
        const card = document.createElement('div');
        card.className = 'letter-card';
        card.innerHTML = `
          <div class="letter-glyph" dir="rtl">${v.mark}</div>
          <div class="letter-name">${escapeHtml(v.name)} <small>(${escapeHtml(v.translit)})</small></div>
          <div class="letter-sound">${escapeHtml(v.sound)}</div>
          <div class="rule-src">${escapeHtml(v.example)}</div>
        `;
        grid.appendChild(card);
      });
      container.appendChild(grid);
    } else {
      const list = document.createElement('div');
      list.className = 'rule-list';
      guide.speakingRules.forEach((r) => {
        const card = document.createElement('div');
        card.className = 'rule-card';
        card.innerHTML = `
          <h3>${escapeHtml(r.title)}</h3>
          <p>${escapeHtml(r.body)}</p>
          <span class="rule-src">${escapeHtml(r.source)}</span>
        `;
        list.appendChild(card);
      });
      container.appendChild(list);
    }
  }

  document.querySelectorAll('#tab-script .pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('#tab-script .pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      state.scriptView = pill.dataset.scriptView;
      renderScriptGuide();
    });
  });

  // ==================== HELPERS & INIT ====================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Register PWA service worker when served over http/https
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // Initial render
  renderPrayerSelector();
  renderPrayerReader();
})();
