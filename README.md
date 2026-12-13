# Shlam (שְׁלָם) — Biblical Aramaic Prayer & Study App

A calm, offline-capable, mobile-first Progressive Web App (PWA) for learning to speak Biblical Aramaic and Classical Syriac (Peshitta) prayers aloud.

## Features
- **Prayer Reader:** Masoretic Biblical Aramaic prayers (Daniel 2:20–23, Daniel 4:34–35, Daniel 6:26–27) and the Classical Syriac Peshitta Lord's Prayer (*Abun d-bashmayo*, Matthew 6:9–13).
- **Word-by-Word Breakdown:** Tap any Aramaic word to inspect its root, phonetic pronunciation, literal meaning, and grammatical note.
- **Speaking Practice:** Toggle phonetics/English on or off, step through line-by-line, and record your own voice locally to listen back.
- **Spaced-Repetition Flashcards:** 59 Prayer Core cards + 184 Full Glossary cards saved locally in your browser with JSON export/import.
- **Script & Vowels Reference:** 22 Biblical Aramaic consonants, 12 Masoretic vowel signs, and core speaking rules.

## Verified Sources (Zero AI Hallucination)
All text, vowel pointing, grammar notes, and vocabulary are drawn directly from primary and academic sources:
1. **Biblical Aramaic Basic Grammar (PDF)** — John Pappas, Th.M., Th.D. ([Free PDF](http://biblegreekvpod.com/Aramaic/Bible_Aramaic_vpod.pdf))
2. **A Grammar of Biblical Aramaic** — Franz Rosenthal ([Reference PDF](https://www.theswissbay.ch/pdf/Books/Linguistics/Mega%20linguistics%20pack/Afro-Asiatic/Semitic/Aramaic%2C%20A%20Grammar%20of%20Biblical%20%28Rosenthal%29.pdf))
3. **Masoretic Biblical Aramaic Text** — Westminster Leningrad Codex (Daniel 2:20–23, 4:31–32, 6:27–28)
4. **Classical Syriac Peshitta** — [Peshitta.org](http://peshitta.org/) & [Dukhrana Biblical Research](http://www.dukhrana.com/) (SEDRA)

## Running Locally
Open `index.html` in any browser, or serve locally over HTTP/HTTPS (required for PWA installation and microphone voice recording):
```bash
python -m http.server 8000
```
