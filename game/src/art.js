// EMBERFALL art: every sprite and card illustration is hand-drawn SVG generated here —
// layered silhouettes, radial glows and ember flecks. No image files, no network.

const ART_BG = {
  flame: ['#5a1e08', '#2a0e04'], shield: ['#2c3e50', '#141e28'], spark: ['#6b4a10', '#2e1e06'],
  arc: ['#6b2408', '#2e1004'], twin: ['#5a2c10', '#261206'], veil: ['#33333d', '#17171f'],
  coal: ['#4a2010', '#200c06'], bell: ['#5c4712', '#2a1e06'], stoke: ['#6b3208', '#2e1404'],
  bark: ['#2e4423', '#141f0e'], moth: ['#3d2c50', '#1a1226'], lance: ['#6b1e1e', '#2e0a0a'],
  shards: ['#274b5c', '#10222c'], heart: ['#6b1420', '#2e060c'], wildfire: ['#7a2c06', '#361204'],
  wind: ['#24504a', '#0e2422'], anvil: ['#3d3d47', '#1a1a20'], ward: ['#5c3a10', '#2a1a06'],
  smoke: ['#3a3a42', '#1c1c22'], nova: ['#7a3a06', '#3a1802'], phoenix: ['#7a1e2c', '#360a12'],
  core: ['#6b3208', '#2e1404'], bellvoice: ['#5c4712', '#2a1e06'], phalanx: ['#4a3a28', '#20180e'],
  ash: ['#44444c', '#202027'],
};

const GLYPH = {
  flame: '<path d="M50 12 C58 30 74 38 74 58 a24 24 0 1 1 -48 0 C26 40 40 32 44 20 C47 28 52 30 54 26 C52 20 50 16 50 12Z" fill="#ff7a33"/><path d="M50 38 C56 48 64 52 64 62 a14 14 0 1 1 -28 0 C36 52 46 47 50 38Z" fill="#ffb347"/><circle cx="50" cy="66" r="6" fill="#ffe2ae"/>',
  shield: '<path d="M50 10 L78 20 V48 C78 68 64 82 50 90 C36 82 22 68 22 48 V20Z" fill="#7fb6d9" stroke="#cfe8f7" stroke-width="3"/><path d="M50 22 L66 28 V48 C66 61 58 71 50 77 C42 71 34 61 34 48 V28Z" fill="#3a6b8f"/><path d="M50 34 l4 9 10 1 -7 7 2 10 -9 -5 -9 5 2 -10 -7 -7 10 -1Z" fill="#ffe2ae"/>',
  spark: '<path d="M54 6 L28 54 H46 L40 94 L74 40 H55Z" fill="#ffd98a" stroke="#e8a34b" stroke-width="2"/>',
  arc: '<path d="M14 74 A44 44 0 0 1 86 74" fill="none" stroke="#ff7a33" stroke-width="9" stroke-linecap="round"/><path d="M26 74 A30 30 0 0 1 74 74" fill="none" stroke="#ffb347" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="74" r="7" fill="#ffe2ae"/>',
  twin: '<circle cx="34" cy="52" r="17" fill="#ff7a33"/><circle cx="66" cy="52" r="17" fill="#ffb347"/><circle cx="34" cy="52" r="8" fill="#ffe2ae"/><circle cx="66" cy="52" r="8" fill="#fff3d9"/><path d="M34 20 q3 8 0 14 M66 20 q3 8 0 14" stroke="#ff9a55" stroke-width="4" fill="none" stroke-linecap="round"/>',
  veil: '<path d="M18 84 C26 40 40 22 50 14 C60 22 74 40 82 84 C68 72 60 78 50 70 C40 78 32 72 18 84Z" fill="#9a9ab0" opacity=".9"/><circle cx="40" cy="44" r="4" fill="#17171f"/><circle cx="60" cy="44" r="4" fill="#17171f"/>',
  coal: '<path d="M28 66 L40 38 L64 34 L78 58 L66 80 L38 80Z" fill="#2b2b33" stroke="#55555f" stroke-width="2"/><path d="M40 54 L54 48 L62 62 L48 70Z" fill="#ff7a33"/><circle cx="52" cy="59" r="5" fill="#ffb347"/>',
  bell: '<path d="M50 14 a6 6 0 1 1 0 12 M50 24 C36 24 30 38 30 54 L26 70 H74 L70 54 C70 38 64 24 50 24Z" fill="#e8b34b" stroke="#a87a24" stroke-width="2"/><circle cx="50" cy="78" r="7" fill="#c98f2e"/><path d="M38 36 q-4 14 -2 28" stroke="#ffe2ae" stroke-width="4" fill="none" stroke-linecap="round"/>',
  stoke: '<rect x="24" y="62" width="52" height="10" rx="5" fill="#6b4a2a" transform="rotate(-8 50 67)"/><rect x="24" y="72" width="52" height="10" rx="5" fill="#54381e" transform="rotate(6 50 77)"/><path d="M50 14 C56 28 68 34 68 48 a18 18 0 1 1 -36 0 C32 36 44 30 47 20 C49 27 53 28 54 24 C53 20 51 17 50 14Z" fill="#ff7a33"/><circle cx="50" cy="52" r="6" fill="#ffe2ae"/>',
  bark: '<path d="M34 90 C30 58 34 30 50 10 C66 30 70 58 66 90Z" fill="#4a6b3a"/><path d="M50 16 V86 M50 36 L38 26 M50 52 L64 40 M50 66 L37 56" stroke="#2e4423" stroke-width="4" fill="none"/><circle cx="50" cy="30" r="6" fill="#9fe08a"/>',
  moth: '<ellipse cx="30" cy="42" rx="22" ry="14" fill="#b78cff" opacity=".85" transform="rotate(-24 30 42)"/><ellipse cx="70" cy="42" rx="22" ry="14" fill="#b78cff" opacity=".85" transform="rotate(24 70 42)"/><ellipse cx="34" cy="66" rx="16" ry="10" fill="#8a5fd0" opacity=".8" transform="rotate(20 34 66)"/><ellipse cx="66" cy="66" rx="16" ry="10" fill="#8a5fd0" opacity=".8" transform="rotate(-20 66 66)"/><ellipse cx="50" cy="56" rx="7" ry="22" fill="#3d2c50"/><circle cx="50" cy="32" r="7" fill="#2a1e3d"/><path d="M46 27 q-8 -12 -16 -14 M54 27 q8 -12 16 -14" stroke="#d9c2ff" stroke-width="3" fill="none" stroke-linecap="round"/>',
  lance: '<path d="M50 4 L60 34 L54 34 L54 78 L46 78 L46 34 L40 34Z" fill="#d9d9e2" stroke="#8a8a99" stroke-width="2"/><path d="M36 78 h28 l-4 12 h-20Z" fill="#8f3a10"/><path d="M50 44 q8 10 0 22 q-8 -12 0 -22Z" fill="#ff7a33"/>',
  shards: '<path d="M30 14 L42 52 L26 88 L18 46Z" fill="#a8d8f0"/><path d="M54 8 L64 46 L52 92 L44 40Z" fill="#d9f2ff"/><path d="M76 20 L84 54 L72 86 L66 48Z" fill="#7fb6d9"/>',
  heart: '<path d="M50 86 C20 62 14 44 22 30 C30 17 46 18 50 32 C54 18 70 17 78 30 C86 44 80 62 50 86Z" fill="#c22e3e"/><path d="M50 40 C55 50 62 54 62 63 a12 12 0 1 1 -24 0 C38 54 46 49 50 40Z" fill="#ffb347"/>',
  wildfire: '<path d="M20 88 C14 62 26 50 30 34 C34 44 38 46 40 40 C42 26 52 16 58 8 C60 22 72 30 76 44 C82 40 84 34 84 28 C92 44 90 70 82 88Z" fill="#ff7a33"/><path d="M34 88 C32 70 42 62 46 50 C50 60 58 58 60 48 C68 60 70 74 66 88Z" fill="#ffb347"/><rect x="14" y="86" width="72" height="7" rx="3" fill="#54381e"/>',
  wind: '<path d="M14 38 h44 a12 12 0 1 0 -12 -12 M10 56 h58 a12 12 0 1 1 -12 12 M20 74 h30" stroke="#4fd8c4" stroke-width="7" fill="none" stroke-linecap="round"/>',
  anvil: '<path d="M16 34 h56 l12 8 -12 6 H58 v14 h10 v12 H32 V62 h10 V48 H28 l-12 -6Z" fill="#8a8a99" stroke="#55555f" stroke-width="2"/><path d="M24 40 h44" stroke="#d9d9e2" stroke-width="4" stroke-linecap="round"/>',
  ward: '<circle cx="50" cy="50" r="34" fill="none" stroke="#e8b34b" stroke-width="4" stroke-dasharray="8 6"/><path d="M50 28 C55 39 63 44 63 54 a13 13 0 1 1 -26 0 C37 45 46 40 50 28Z" fill="#ff7a33"/>',
  smoke: '<circle cx="38" cy="62" r="18" fill="#9a9ab0" opacity=".75"/><circle cx="60" cy="50" r="22" fill="#b8b8c9" opacity=".65"/><circle cx="48" cy="32" r="15" fill="#d9d9e2" opacity=".55"/>',
  nova: '<circle cx="50" cy="50" r="17" fill="#ffe2ae"/><g stroke="#ffb347" stroke-width="6" stroke-linecap="round"><path d="M50 8 v16 M50 76 v16 M8 50 h16 M76 50 h16 M20 20 l11 11 M69 69 l11 11 M80 20 L69 31 M31 69 L20 80"/></g><circle cx="50" cy="50" r="9" fill="#fff8ec"/>',
  phoenix: '<path d="M50 88 C44 68 30 62 16 64 C26 52 24 38 14 28 C30 30 40 24 46 12 C50 22 56 24 60 18 C64 30 74 34 86 32 C76 42 76 54 84 64 C70 60 58 70 54 88Z" fill="#e04a3a"/><circle cx="50" cy="46" r="9" fill="#ffb347"/><path d="M50 58 q7 12 0 24 q-7 -12 0 -24Z" fill="#ffe2ae"/>',
  core: '<circle cx="50" cy="52" r="30" fill="#3d2412" stroke="#8a5a2a" stroke-width="3"/><path d="M50 28 C57 42 68 48 68 60 a18 18 0 1 1 -36 0 C32 48 44 42 48 32 C50 39 54 40 55 36 C54 32 52 30 50 28Z" fill="#ff7a33"/><circle cx="50" cy="64" r="7" fill="#ffe2ae"/>',
  bellvoice: '<path d="M50 20 C38 20 33 32 33 45 L30 58 H70 L67 45 C67 32 62 20 50 20Z" fill="#e8b34b"/><circle cx="50" cy="65" r="6" fill="#c98f2e"/><path d="M18 34 a26 26 0 0 0 0 30 M82 34 a26 26 0 0 1 0 30 M8 26 a40 40 0 0 0 0 46 M92 26 a40 40 0 0 1 0 46" stroke="#ffd98a" stroke-width="4" fill="none" stroke-linecap="round"/>',
  phalanx: '<g fill="#c98f2e" stroke="#8a5a2a" stroke-width="2"><path d="M22 26 h18 v26 c0 12 -9 18 -9 18 s-9 -6 -9 -18Z"/><path d="M41 20 h18 v30 c0 13 -9 20 -9 20 s-9 -7 -9 -20Z"/><path d="M60 26 h18 v26 c0 12 -9 18 -9 18 s-9 -6 -9 -18Z"/></g>',
  ash: '<path d="M24 78 C30 56 42 46 50 44 C58 46 70 56 76 78Z" fill="#8a8a99"/><circle cx="38" cy="36" r="4" fill="#b8b8c9"/><circle cx="58" cy="26" r="3" fill="#9a9ab0"/><circle cx="68" cy="42" r="2.5" fill="#b8b8c9"/>',
};

export function cardArt(kind, w = 138, h = 78) {
  const [a, b] = ART_BG[kind] || ART_BG.flame;
  const id = kind + Math.random().toString(36).slice(2, 7);
  return `<svg viewBox="0 0 100 100" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice">
    <defs><radialGradient id="${id}" cx="50%" cy="38%" r="80%">
      <stop offset="0%" stop-color="${a}"/><stop offset="100%" stop-color="${b}"/></radialGradient></defs>
    <rect width="100" height="100" fill="url(#${id})"/>
    <circle cx="18" cy="18" r="1.6" fill="#ffb347" opacity=".8"/><circle cx="84" cy="26" r="1.3" fill="#ffb347" opacity=".7"/>
    <circle cx="74" cy="84" r="1.5" fill="#ff7a33" opacity=".8"/><circle cx="14" cy="78" r="1.2" fill="#ffd98a" opacity=".7"/>
    ${GLYPH[kind] || GLYPH.flame}</svg>`;
}

// ---- fighters: big silhouettes, viewBox 0 0 200 220 ----
const FIGHTERS = {
  hero: `<path d="M100 30 C76 30 62 52 62 84 L54 196 h92 L138 84 C138 52 124 30 100 30Z" fill="#4a2c3d"/>
    <path d="M100 30 C84 30 72 46 70 70 L66 196 h68 L130 70 C128 46 116 30 100 30Z" fill="#6b3a4a"/>
    <circle cx="100" cy="66" r="24" fill="#2a1a20"/><circle cx="91" cy="64" r="3.4" fill="#ffb347"/><circle cx="109" cy="64" r="3.4" fill="#ffb347"/>
    <path d="M100 8 C106 20 116 24 116 36 a16 16 0 1 1 -32 0 C84 25 95 20 98 12 C100 18 104 19 105 16 C104 12 101 10 100 8Z" fill="#ff7a33"/>
    <path d="M62 110 L26 150 l10 12 34 -30Z" fill="#54303f"/><path d="M138 108 L172 74 l12 8 -32 40Z" fill="#54303f"/>
    <circle cx="178" cy="66" r="13" fill="#ffb347"/><circle cx="178" cy="66" r="7" fill="#ffe2ae"/>
    <rect x="74" y="128" width="52" height="9" rx="4" fill="#e8b34b"/>
    <path d="M84 150 h32 l-4 34 h-24Z" fill="#3d2432"/><circle cx="100" cy="164" r="7" fill="#ff7a33"/>`,
  imp: `<path d="M100 66 C72 66 56 92 56 126 L50 192 h100 L144 126 C144 92 128 66 100 66Z" fill="#7a2c14"/>
    <circle cx="100" cy="58" r="30" fill="#9c3d1c"/>
    <path d="M76 40 q-18 -26 -34 -28 q10 18 20 34Z" fill="#e8dcc0"/><path d="M124 40 q18 -26 34 -28 q-10 18 -20 34Z" fill="#e8dcc0"/>
    <circle cx="89" cy="56" r="4.5" fill="#ffd98a"/><circle cx="111" cy="56" r="4.5" fill="#ffd98a"/>
    <path d="M86 74 q14 10 28 0 l-5 10 h-18Z" fill="#fff3d9"/>
    <path d="M58 118 L22 150 l10 12 34 -28Z" fill="#8f3418"/><path d="M142 118 L178 96 l8 14 -36 22Z" fill="#8f3418"/>
    <path d="M100 104 C106 116 114 120 114 132 a14 14 0 1 1 -28 0 C86 121 96 116 100 104Z" fill="#ffb347"/>`,
  moth: `<ellipse cx="52" cy="86" rx="52" ry="30" fill="#b78cff" opacity=".8" transform="rotate(-26 52 86)"/>
    <ellipse cx="148" cy="86" rx="52" ry="30" fill="#b78cff" opacity=".8" transform="rotate(26 148 86)"/>
    <ellipse cx="60" cy="140" rx="38" ry="21" fill="#8a5fd0" opacity=".75" transform="rotate(22 60 140)"/>
    <ellipse cx="140" cy="140" rx="38" ry="21" fill="#8a5fd0" opacity=".75" transform="rotate(-22 140 140)"/>
    <circle cx="52" cy="80" r="9" fill="#3d2c50" opacity=".7"/><circle cx="148" cy="80" r="9" fill="#3d2c50" opacity=".7"/>
    <ellipse cx="100" cy="122" rx="17" ry="52" fill="#4a3670"/><circle cx="100" cy="62" r="17" fill="#3d2c50"/>
    <circle cx="93" cy="60" r="4" fill="#d9c2ff"/><circle cx="107" cy="60" r="4" fill="#d9c2ff"/>
    <path d="M90 48 q-16 -28 -36 -34 M110 48 q16 -28 36 -34" stroke="#d9c2ff" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="52" cy="12" r="5" fill="#ffd98a"/><circle cx="148" cy="12" r="5" fill="#ffd98a"/>`,
  hound: `<path d="M38 150 C38 104 66 82 108 82 L150 92 C168 96 178 112 176 128 L172 150 L156 150 L152 128 L84 128 L78 150 L62 150 L58 130 C46 132 38 140 38 150Z" fill="#4a3a33"/>
    <path d="M150 92 L188 70 C198 64 206 74 200 86 L182 116 L160 110Z" fill="#5c483e"/>
    <path d="M158 78 L150 44 L174 66Z" fill="#3d2e28"/><circle cx="182" cy="84" r="4" fill="#ffb347"/>
    <path d="M186 100 l14 4 -12 8Z" fill="#fff3d9"/>
    <path d="M40 118 C22 108 14 88 20 66 C32 84 44 92 54 96Z" fill="#5c483e"/>
    <path d="M70 96 q6 14 0 28 M96 90 q6 16 0 32 M122 92 q6 14 0 28" stroke="#ff7a33" stroke-width="5" fill="none" stroke-linecap="round"/>
    <rect x="58" y="148" width="15" height="44" rx="6" fill="#3d2e28"/><rect x="140" y="148" width="15" height="44" rx="6" fill="#3d2e28"/>`,
  wraith: `<path d="M100 26 C72 26 58 52 58 88 L50 186 l18 -14 14 16 18 -16 18 16 14 -16 18 14 -8 -98 C142 52 128 26 100 26Z" fill="#33424a" opacity=".96"/>
    <circle cx="100" cy="66" r="25" fill="#1c262c"/><circle cx="90" cy="64" r="4" fill="#4fd8c4"/><circle cx="110" cy="64" r="4" fill="#4fd8c4"/>
    <path d="M100 92 C88 92 82 104 82 118 L79 132 H121 L118 118 C118 104 112 92 100 92Z" fill="#e8b34b"/>
    <circle cx="100" cy="139" r="6" fill="#c98f2e"/>
    <path d="M60 104 L24 132 l8 12 36 -22Z" fill="#2a363e"/><path d="M140 104 L176 132 l-8 12 -36 -22Z" fill="#2a363e"/>`,
  golem: `<rect x="52" y="74" width="96" height="104" rx="18" fill="#5c4632"/>
    <rect x="66" y="30" width="68" height="52" rx="14" fill="#6b543c"/>
    <rect x="80" y="50" width="12" height="8" rx="3" fill="#ffb347"/><rect x="108" y="50" width="12" height="8" rx="3" fill="#ffb347"/>
    <path d="M84 68 h32" stroke="#2e2015" stroke-width="5" stroke-linecap="round"/>
    <rect x="18" y="84" width="34" height="92" rx="15" fill="#4a3826"/><rect x="148" y="84" width="34" height="92" rx="15" fill="#4a3826"/>
    <circle cx="100" cy="124" r="24" fill="#2e2015"/><path d="M100 106 C106 118 114 122 114 134 a14 14 0 1 1 -28 0 C86 123 96 118 100 106Z" fill="#ff7a33"/>
    <path d="M60 92 l18 12 M140 92 l-18 12 M66 160 l20 -8 M134 160 l-20 -8" stroke="#ff9a55" stroke-width="4" stroke-linecap="round"/>
    <rect x="62" y="178" width="30" height="20" rx="7" fill="#3d2c1c"/><rect x="108" y="178" width="30" height="20" rx="7" fill="#3d2c1c"/>`,
  archer: `<path d="M100 40 C80 40 68 60 68 92 L62 194 h76 L132 92 C132 60 120 40 100 40Z" fill="#333d33"/>
    <circle cx="100" cy="72" r="22" fill="#1e2620"/><circle cx="92" cy="70" r="3.4" fill="#9fe08a"/><circle cx="108" cy="70" r="3.4" fill="#9fe08a"/>
    <path d="M146 40 C172 76 172 130 146 168" fill="none" stroke="#8a6a3d" stroke-width="7" stroke-linecap="round"/>
    <path d="M146 40 L146 168" stroke="#e8dcc0" stroke-width="2.5"/>
    <path d="M84 104 L146 104" stroke="#c9b48c" stroke-width="5" stroke-linecap="round"/>
    <path d="M146 104 l-14 -7 v14Z" fill="#d9d9e2"/><path d="M84 104 l-12 -8 M84 104 l-12 8" stroke="#e04a3a" stroke-width="5" stroke-linecap="round"/>
    <path d="M68 108 L40 140 l10 10 26 -28Z" fill="#2a332a"/><rect x="76" y="132" width="48" height="8" rx="4" fill="#6b4a2a"/>`,
  knight: `<path d="M100 54 C74 54 60 80 60 116 L56 194 h88 L140 116 C140 80 126 54 100 54Z" fill="#4a4a55"/>
    <path d="M100 54 C84 54 72 72 70 100 L68 194 h64 L130 100 C128 72 116 54 100 54Z" fill="#5f5f6e"/>
    <rect x="76" y="18" width="48" height="46" rx="10" fill="#6e6e7d"/>
    <path d="M100 18 C104 6 116 2 128 6 C118 12 112 18 110 26Z" fill="#e04a3a"/>
    <rect x="84" y="38" width="32" height="7" rx="3" fill="#14141a"/>
    <circle cx="92" cy="41" r="2.6" fill="#ffb347"/><circle cx="108" cy="41" r="2.6" fill="#ffb347"/>
    <path d="M100 92 C106 104 114 108 114 120 a14 14 0 1 1 -28 0 C86 109 96 104 100 92Z" fill="#ff7a33"/>
    <path d="M142 96 L186 40 l10 8 -40 62Z" fill="#d9d9e2"/><rect x="134" y="104" width="26" height="8" rx="4" fill="#e8b34b" transform="rotate(-38 147 108)"/>
    <path d="M58 100 h-26 v52 c0 20 13 30 13 30 s13 -10 13 -30Z" fill="#7a2c14" stroke="#e8b34b" stroke-width="3"/>`,
  queen: `<ellipse cx="46" cy="78" rx="56" ry="34" fill="#8a5fd0" opacity=".85" transform="rotate(-28 46 78)"/>
    <ellipse cx="154" cy="78" rx="56" ry="34" fill="#8a5fd0" opacity=".85" transform="rotate(28 154 78)"/>
    <ellipse cx="56" cy="142" rx="42" ry="23" fill="#6b439f" opacity=".8" transform="rotate(24 56 142)"/>
    <ellipse cx="144" cy="142" rx="42" ry="23" fill="#6b439f" opacity=".8" transform="rotate(-24 144 142)"/>
    <path d="M100 58 C82 58 72 78 72 108 L68 194 h64 L128 108 C128 78 118 58 100 58Z" fill="#3d2c50"/>
    <circle cx="100" cy="50" r="19" fill="#2a1e3d"/><circle cx="93" cy="48" r="3.6" fill="#ffd98a"/><circle cx="107" cy="48" r="3.6" fill="#ffd98a"/>
    <path d="M84 36 l6 -16 10 12 10 -12 6 16Z" fill="#e8b34b"/>
    <path d="M88 32 q-14 -24 -32 -30 M112 32 q14 -24 32 -30" stroke="#d9c2ff" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="100" cy="112" r="12" fill="#b78cff"/><circle cx="100" cy="112" r="6" fill="#e8d9ff"/>`,
  keeper: `<path d="M100 44 C68 44 50 74 50 116 L42 198 h116 L150 116 C150 74 132 44 100 44Z" fill="#24343d"/>
    <path d="M100 44 C80 44 66 68 64 104 L60 198 h80 L136 104 C134 68 120 44 100 44Z" fill="#2f4552"/>
    <circle cx="100" cy="80" r="27" fill="#141e24"/><circle cx="89" cy="78" r="4.4" fill="#4fd8c4"/><circle cx="111" cy="78" r="4.4" fill="#4fd8c4"/>
    <path d="M100 8 a8 8 0 1 1 0 16 M100 22 C82 22 74 38 74 56 L70 72 H130 L126 56 C126 38 118 22 100 22Z" fill="#c98f2e" opacity=".92"/>
    <path d="M100 118 C86 118 78 134 78 152 L74 170 H126 L122 152 C122 134 114 118 100 118Z" fill="#e8b34b"/>
    <circle cx="100" cy="178" r="8" fill="#a87a24"/>
    <path d="M52 112 L12 146 l10 13 38 -30Z" fill="#1e2c34"/><path d="M148 112 L188 146 l-10 13 -38 -30Z" fill="#1e2c34"/>
    <path d="M70 196 q30 -12 60 0" stroke="#4fd8c4" stroke-width="4" fill="none" opacity=".7"/>`,
};

export function fighterArt(kind, size = 190) {
  return `<svg viewBox="0 0 200 220" width="${size}" height="${Math.round(size * 1.1)}">${FIGHTERS[kind] || FIGHTERS.imp}</svg>`;
}
