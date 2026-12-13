// Minimal engraved-style inline SVG biblical scenes for each Unit (00 -> 07)
// Uses currentColor & CSS opacity so it harmonizes with both light parchment and dark mode.

window.BIBLICAL_ERAS = {
  'unit-0': {
    era: 'The Garden of Eden',
    scripture: 'Genesis 2',
    svg: `<svg viewBox="0 0 360 160" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M0 132 Q90 118 180 130 T360 124" opacity="0.5"/>
      <path d="M120 130 C145 140 165 150 215 156" opacity="0.4"/>
      <path d="M168 128 C185 138 205 148 255 156" opacity="0.4"/>
      <circle cx="180" cy="48" r="22" opacity="0.28"/>
      <path d="M74 126 V80 M74 96 L56 84 M74 90 L92 78" opacity="0.55"/>
      <circle cx="74" cy="64" r="24" opacity="0.35"/>
      <path d="M286 126 V86 M286 100 L270 90 M286 96 L302 86" opacity="0.55"/>
      <circle cx="286" cy="70" r="22" opacity="0.35"/>
    </svg>`
  },
  'unit-1': {
    era: "Abraham's Tent",
    scripture: 'Genesis 15',
    svg: `<svg viewBox="0 0 360 160" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M0 134 Q120 122 240 134 T360 128" opacity="0.5"/>
      <path d="M118 132 L166 86 L236 132" opacity="0.65"/>
      <path d="M166 86 L176 132 M146 132 L166 104 L184 132" opacity="0.45"/>
      <circle cx="62" cy="36" r="1.8" fill="currentColor" opacity="0.55"/>
      <circle cx="110" cy="24" r="1.4" fill="currentColor" opacity="0.45"/>
      <circle cx="220" cy="30" r="2" fill="currentColor" opacity="0.55"/>
      <circle cx="276" cy="48" r="1.5" fill="currentColor" opacity="0.45"/>
      <circle cx="312" cy="28" r="1.3" fill="currentColor" opacity="0.4"/>
      <path d="M294 58 A14 14 0 1 1 280 42 A11 11 0 1 0 294 58 Z" opacity="0.35"/>
    </svg>`
  },
  'unit-2': {
    era: 'Mount Sinai',
    scripture: 'Exodus 19',
    svg: `<svg viewBox="0 0 360 160" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M12 140 L108 62 L156 104 L214 48 L348 140" opacity="0.55"/>
      <path d="M108 62 L134 106 M214 48 L244 102" opacity="0.3"/>
      <path d="M150 38 Q180 20 212 34 Q236 22 254 38" opacity="0.35"/>
      <path d="M162 128 V104 A8 8 0 0 1 178 104 V128 Z M182 128 V104 A8 8 0 0 1 198 104 V128 Z" opacity="0.45"/>
    </svg>`
  },
  'unit-3': {
    era: 'Jerusalem',
    scripture: '1 Kings 8',
    svg: `<svg viewBox="0 0 360 160" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M0 136 H360" opacity="0.45"/>
      <path d="M96 136 V88 H264 V136" opacity="0.55"/>
      <path d="M132 136 V104 A16 16 0 0 1 164 104 V136" opacity="0.45"/>
      <path d="M196 136 V104 A16 16 0 0 1 228 104 V136" opacity="0.45"/>
      <path d="M126 88 V66 H234 V88" opacity="0.5"/>
      <path d="M154 66 A26 22 0 0 1 206 66" opacity="0.45"/>
      <path d="M84 88 H276" opacity="0.6"/>
    </svg>`
  },
  'unit-4': {
    era: 'Babylon · Daniel',
    scripture: 'Daniel 2 & 6',
    svg: `<svg viewBox="0 0 360 160" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M0 136 H360" opacity="0.45"/>
      <path d="M110 136 V56 H250 V136" opacity="0.5"/>
      <path d="M148 136 V96 A32 32 0 0 1 212 96 V136" opacity="0.55"/>
      <path d="M110 56 V44 H128 V56 M146 56 V44 H164 V56 M196 56 V44 H214 V56 M232 56 V44 H250 V56" opacity="0.5"/>
      <circle cx="180" cy="78" r="10" opacity="0.35"/>
      <path d="M180 62 V56 M162 78 H156 M198 78 H204" opacity="0.35"/>
    </svg>`
  },
  'unit-5': {
    era: 'The Jordan Wilderness',
    scripture: 'Matthew 3',
    svg: `<svg viewBox="0 0 360 160" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M0 112 Q85 92 175 108 T360 100" opacity="0.45"/>
      <path d="M145 108 C120 124 190 136 160 156" opacity="0.55"/>
      <path d="M185 108 C165 124 230 136 205 156" opacity="0.55"/>
      <path d="M158 58 Q174 44 186 56 Q198 44 214 58" opacity="0.45"/>
    </svg>`
  },
  'unit-6': {
    era: 'Galilee & Mount of Olives',
    scripture: 'Matthew 5–6',
    svg: `<svg viewBox="0 0 360 160" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M0 126 Q110 108 210 126 T360 118" opacity="0.5"/>
      <path d="M40 138 H140 M180 144 H290" opacity="0.3"/>
      <path d="M96 120 C94 102 98 88 94 74 M96 94 L78 82 M96 88 L114 78" opacity="0.55"/>
      <ellipse cx="96" cy="64" rx="28" ry="18" opacity="0.32"/>
      <path d="M266 122 C264 106 268 94 264 82 M266 98 L252 88 M266 94 L280 86" opacity="0.55"/>
      <ellipse cx="266" cy="72" rx="24" ry="15" opacity="0.32"/>
    </svg>`
  },
  'unit-7': {
    era: 'Calvary · The Cross',
    scripture: 'Matthew 27',
    svg: `<svg viewBox="0 0 360 160" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M0 144 Q180 96 360 144" opacity="0.55"/>
      <path d="M180 30 V120 M150 56 H210" opacity="0.8"/>
      <circle cx="180" cy="56" r="34" opacity="0.16"/>
      <path d="M180 12 V18 M130 56 H136 M224 56 H230 M146 24 L151 29 M214 24 L209 29" opacity="0.32"/>
    </svg>`
  }
};
