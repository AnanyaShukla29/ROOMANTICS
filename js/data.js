/* ============================================================
   roomantic — catalogue + generative product artwork
   Replace `art` with real photos later: give a product an
   `img: "images/xyz.jpg"` field and app.js will use it instead.
   ============================================================ */

const CATEGORIES = {
  product: [
    { key: "poster",  name: "Posters",            blurb: "A4 & A3 matte prints",  tint: "#F4D9C6" },
    { key: "flag",    name: "Flags",              blurb: "tapestry wall flags",   tint: "#D9E4D2" },
    { key: "mirror",  name: "Mirrors",            blurb: "wavy, cloud & arch",    tint: "#DCD6EE" },
    { key: "incense", name: "Incense Cigarettes", blurb: "tobacco-free aroma",    tint: "#F1E2B8" }
  ],
  space: [
    { key: "bedroom", name: "The Bedroom",     blurb: "soft, sleepy, dreamy",       scene: "bedroom" },
    { key: "office",  name: "Home Office",     blurb: "focus mode, but pretty",     scene: "office" },
    { key: "living",  name: "The Living Room", blurb: "for the friends who visit",  scene: "living" }
  ],
  corner: [
    { key: "coffee",  name: "Coffee Corner",    blurb: "brew, sip, repeat",        emoji: "☕", tint: "#EBD3BD" },
    { key: "reading", name: "Reading Corner",   blurb: "one more chapter",         emoji: "📖", tint: "#D8E0CC" },
    { key: "gaming",  name: "The Gaming Space", blurb: "rgb & good vibes",         emoji: "🎮", tint: "#D9D2F0" },
    { key: "study",   name: "Study Nook",       blurb: "exam szn survival",        emoji: "✏️", tint: "#F3DFE3" },
    { key: "chill",   name: "Chill Corner",     blurb: "lights low, incense on",   emoji: "🕯️", tint: "#E9E1CF" }
  ]
};

/* palettes: [bg, accent A, accent B, ink] */
const PAL = {
  sunset:  ["#F7E3D2", "#E8774F", "#F3B676", "#3A2622"],
  night:   ["#232445", "#F4E3B5", "#8C86C9", "#F4E3B5"],
  blush:   ["#F8E1E1", "#E79CA8", "#C9615F", "#4A2A2E"],
  sage:    ["#E4EAD9", "#93A982", "#5E7A5A", "#2F3A2C"],
  lilac:   ["#ECE5F7", "#A99AD9", "#F0B8C9", "#3B3157"],
  butter:  ["#FAF0CF", "#F2C14E", "#E2774E", "#3B2F1E"],
  ocean:   ["#DDEBF0", "#6FA3B8", "#2F6880", "#173544"],
  cocoa:   ["#EADBC8", "#8A5A3C", "#C99A6B", "#3A2418"],
  cherry:  ["#FBE4DF", "#D7263D", "#F49FA7", "#3B1418"],
  arcade:  ["#1D1B33", "#FF6FB5", "#6FE3FF", "#F7F3FF"],
  cream:   ["#F6EFE4", "#2C2A28", "#C9B79C", "#2C2A28"],
  matcha:  ["#EEF1DC", "#A3B85C", "#5B6B2E", "#2E3418"]
};

const PRODUCTS = [
  // ---------- POSTERS · LIVING ROOM COLLECTION (real prints) ----------
  { id: "lv1",  name: "Contrast",        type: "poster", price: 299, mrp: 449, rating: 4.9, reviews: 184, tag: "living room drop", img: "images/posters/contrast.webp",
    spaces: ["living"], corners: ["chill"], vibe: "dreamy",
    desc: "Lilac grain, a surf-trip silhouette and big bold type. Swiss-style poster energy for your main wall." },
  { id: "lv2",  name: "Blue Dice",       type: "poster", price: 279, mrp: 399, rating: 4.8, reviews: 236, tag: "trending", img: "images/posters/blue-dice.webp",
    spaces: ["living", "bedroom"], corners: ["gaming"], vibe: "y2k",
    desc: "A glossy cobalt die tumbling over a wavy checkerboard. Roll the dice on your decor." },
  { id: "lv3",  name: "Fragments",       type: "poster", price: 279, mrp: 399, rating: 4.8, reviews: 152, img: "images/posters/fragments.webp",
    spaces: ["living", "office"], corners: ["study"], vibe: "academia",
    desc: "Bauhaus-inspired black shapes with one bright orange sun. Minimal, graphic, gallery-wall ready." },
  { id: "lv4",  name: "Bronze Muse",     type: "poster", price: 299, mrp: 449, rating: 4.9, reviews: 121, img: "images/posters/bronze-muse.webp",
    spaces: ["living", "bedroom"], corners: ["chill"], vibe: "academia",
    desc: "A warm, golden-lit portrait with soft film grain. Moody, artsy and quietly powerful." },
  { id: "lv5",  name: "Symbiosis",       type: "poster", price: 279, mrp: 399, rating: 4.8, reviews: 198, tag: "new", img: "images/posters/symbiosis.webp",
    spaces: ["living", "bedroom"], corners: ["chill"], vibe: "y2k",
    desc: "Two reaching hands in dreamy 80s thermal colours, from The Elysian Series exhibition print." },
  { id: "lv6",  name: "Get Out",         type: "poster", price: 299, mrp: 449, rating: 4.9, reviews: 267, tag: "bestseller", img: "images/posters/get-out.webp",
    spaces: ["living", "office"], corners: ["reading"], vibe: "academia",
    desc: "Minimal cinema-style poster with huge type and a grainy monochrome image. For the film buffs." },
  { id: "lv7",  name: "Vision",          type: "poster", price: 279, mrp: 399, rating: 4.8, reviews: 175, img: "images/posters/vision.webp",
    spaces: ["living", "office"], corners: ["study"], vibe: "y2k",
    desc: "Halftone red-orange eye close-up: \"your own vision is all you need.\" Daily motivation, but make it art." },
  { id: "lv8",  name: "Monaco",          type: "poster", price: 299, mrp: 449, rating: 4.9, reviews: 289, tag: "fan fav", img: "images/posters/monaco.webp",
    spaces: ["living", "bedroom"], corners: ["gaming"], vibe: "academia",
    desc: "The famous hairpin at night with racing cars weaving through. A must for every F1 fan's wall." },
  { id: "lv9",  name: "Blue Wave",       type: "poster", price: 279, mrp: 399, rating: 4.7, reviews: 143, img: "images/posters/blue-wave.webp",
    spaces: ["living"], corners: ["chill", "reading"], vibe: "sage",
    desc: "A deep indigo wave on textured Japanese-style print paper. Calm, bold and timeless." },
  { id: "lv10", name: "Urbn.",           type: "poster", price: 279, mrp: 399, rating: 4.8, reviews: 112, tag: "new", img: "images/posters/urbn.webp",
    spaces: ["living", "office"], corners: ["study"], vibe: "sage",
    desc: "Green halftone architecture with editorial type: \"simplicity is the ultimate sophistication.\"" },

  // ---------- POSTERS · HOME OFFICE COLLECTION (real prints) ----------
  { id: "of1", name: "Hotel California", type: "poster", price: 299, mrp: 449, rating: 4.9, reviews: 231, tag: "bestseller", img: "images/posters/hotel-california.webp",
    spaces: ["office", "living"], corners: ["chill"], vibe: "academia",
    desc: "A dreamy desert collage with twin moons, an old hotel and a winding road. Retro road-trip energy." },
  { id: "of2", name: "Draw Your Line", type: "poster", price: 279, mrp: 399, rating: 4.8, reviews: 164, tag: "trending", img: "images/posters/draw-your-line.webp",
    spaces: ["office", "bedroom"], corners: ["study"], vibe: "y2k",
    desc: "Motion-blurred skis in electric blue and orange. Fast, bold and made for focus mode." },
  { id: "of3", name: "SU-57", type: "poster", price: 299, mrp: 449, rating: 4.8, reviews: 203, img: "images/posters/su-57.webp",
    spaces: ["office", "bedroom"], corners: ["gaming", "study"], vibe: "y2k",
    desc: "A fighter jet climbing through deep blue sky with huge editorial type. For the aviation nerds." },
  { id: "of4", name: "Digital Audio", type: "poster", price: 279, mrp: 399, rating: 4.7, reviews: 128, img: "images/posters/digital-audio.webp",
    spaces: ["office", "living"], corners: ["study"], vibe: "academia",
    desc: "A vintage 80s CD-player ad with a rainbow disc. Peak retro-tech desk vibes." },
  { id: "of5", name: "Benz", type: "poster", price: 279, mrp: 399, rating: 4.8, reviews: 176, tag: "new", img: "images/posters/benz.webp",
    spaces: ["office", "bedroom"], corners: ["gaming"], vibe: "y2k",
    desc: "Gritty blue and yellow risograph-style print with a giant star emblem. Street-poster attitude." },
  { id: "of6", name: "Daft Punk Drive", type: "poster", price: 299, mrp: 449, rating: 4.9, reviews: 288, tag: "fan fav", img: "images/posters/daft-punk.webp",
    spaces: ["office", "bedroom"], corners: ["gaming", "chill"], vibe: "y2k",
    desc: "Two helmeted robots cruising a blue convertible under a giant sun. Put on your headphones." },
  { id: "of7", name: "Luna", type: "poster", price: 279, mrp: 399, rating: 4.8, reviews: 141, img: "images/posters/luna.webp",
    spaces: ["office", "living"], corners: ["chill", "reading"], vibe: "dreamy",
    desc: "Space-age egg chair and floating TV on soft sky blue. 70s minimalism at its dreamiest." },
  { id: "of8", name: "Fly Me To The Moon", type: "poster", price: 299, mrp: 449, rating: 4.9, reviews: 219, tag: "new", img: "images/posters/fly-me-to-the-moon.webp",
    spaces: ["office", "living"], corners: ["chill"], vibe: "dreamy",
    desc: "A retro space collage with a ringed planet, flying 1958 car and big vintage type." },
  { id: "of9", name: "Drum and Bass", type: "poster", price: 279, mrp: 399, rating: 4.7, reviews: 117, img: "images/posters/drum-and-bass.webp",
    spaces: ["office", "bedroom"], corners: ["gaming", "study"], vibe: "y2k",
    desc: "Liquid black shapes and glitchy type on aqua blur. Turn the volume up while you work." },
  { id: "of10", name: "Night Walk", type: "poster", price: 299, mrp: 449, rating: 4.9, reviews: 156, tag: "new", img: "images/posters/night-walk.webp",
    spaces: ["office", "bedroom"], corners: ["chill", "study"], vibe: "academia",
    desc: "A lone walker and a Doberman beneath glowing monoliths. Cinematic, mysterious, very main character." },

  // ---------- POSTERS ----------
  { id: "p1",  name: "Golden Hour Sun",      type: "poster", price: 199, mrp: 299, rating: 4.9, reviews: 812, tag: "bestseller",
    spaces: ["bedroom", "living"], corners: ["chill"], vibe: "dreamy", pal: "sunset", motif: "sun", line: "golden hour",
    desc: "A retro sunset melting into soft peach bands. The poster that started it all." },
  { id: "p2",  name: "Moon Phases",          type: "poster", price: 199, mrp: 299, rating: 4.8, reviews: 640, tag: "fan fav",
    spaces: ["bedroom"], corners: ["reading", "chill"], vibe: "academia", pal: "night", motif: "moon", line: "phases",
    desc: "Eight lunar phases on midnight navy. For the 3am overthinkers." },
  { id: "p3",  name: "Rainbow Arches",       type: "poster", price: 249, mrp: 349, rating: 4.7, reviews: 395,
    spaces: ["living", "office"], corners: ["study"], vibe: "sage", pal: "sage", motif: "arch", line: "slow down",
    desc: "Boho nested arches in earthy greens. Calm in A3." },
  { id: "p4",  name: "Checker Smile",        type: "poster", price: 179, mrp: 249, rating: 4.8, reviews: 520, tag: "under ₹199",
    spaces: ["bedroom"], corners: ["chill", "gaming"], vibe: "y2k", pal: "blush", motif: "checker", line: "have a nice day",
    desc: "Wobbly checkerboard + a smiley that's just happy you're here." },
  { id: "p5",  name: "Café de Room",         type: "poster", price: 229, mrp: 299, rating: 4.9, reviews: 433, tag: "new",
    spaces: ["living", "bedroom"], corners: ["coffee"], vibe: "academia", pal: "cocoa", motif: "coffee", line: "café de room",
    desc: "A tiny café menu for your coffee corner. Espresso sold separately." },
  { id: "p6",  name: "Read More Books",      type: "poster", price: 199, mrp: 279, rating: 4.8, reviews: 301,
    spaces: ["bedroom", "office"], corners: ["reading", "study"], vibe: "academia", pal: "cream", motif: "books", line: "read more books",
    desc: "A leaning stack of spines. Library energy, hostel budget." },
  { id: "p7",  name: "Press Start",          type: "poster", price: 249, mrp: 349, rating: 4.9, reviews: 287, tag: "new",
    spaces: ["bedroom", "office"], corners: ["gaming"], vibe: "y2k", pal: "arcade", motif: "pixel", line: "press start",
    desc: "8-bit heart on neon night. Player one has entered the room." },
  { id: "p8",  name: "Bloom Club",           type: "poster", price: 199, mrp: 279, rating: 4.7, reviews: 366,
    spaces: ["bedroom", "living"], corners: ["chill", "reading"], vibe: "sage", pal: "butter", motif: "flower", line: "bloom club",
    desc: "Big, bold daisies for people who can't keep real plants alive." },
  { id: "p9",  name: "Ocean Mood",           type: "poster", price: 179, mrp: 249, rating: 4.6, reviews: 214,
    spaces: ["bedroom", "office"], corners: ["study"], vibe: "dreamy", pal: "ocean", motif: "wave", line: "ocean mood",
    desc: "Layered waves in sea-glass blues. Instant deep breath." },
  { id: "p10", name: "Lilac Dream",          type: "poster", price: 199, mrp: 279, rating: 4.8, reviews: 258,
    spaces: ["bedroom"], corners: ["chill"], vibe: "dreamy", pal: "lilac", motif: "leaves", line: "dream a little",
    desc: "Soft organic blobs in lilac & pink. Like a cloud you can hang." },

  // ---------- FLAGS · BEDROOM COLLECTION (real photos) ----------
  { id: "bf1", name: "The Coolest Woman", type: "flag", price: 449, mrp: 649, rating: 4.9, reviews: 198, tag: "bestseller", img: "images/flags/coolest-woman.webp",
    spaces: ["bedroom"], corners: ["chill"], vibe: "academia",
    desc: "Leopard print meets an F1 grid, with a bold red 'The Coolest Woman You Know' patch. Main character wall flag." },
  { id: "bf2", name: "Golden Lap", type: "flag", price: 449, mrp: 649, rating: 4.8, reviews: 176, tag: "trending", img: "images/flags/golden-lap.webp",
    spaces: ["bedroom", "office"], corners: ["gaming", "chill"], vibe: "y2k",
    desc: "A race car streaking through a burnt-orange sunset blur. Pure speed and warm colour for your wall." },
  { id: "bf3", name: "Diamond Glove", type: "flag", price: 399, mrp: 599, rating: 4.8, reviews: 154, tag: "new", img: "images/flags/diamond-glove.webp",
    spaces: ["bedroom"], corners: ["chill"], vibe: "y2k",
    desc: "A crystal-covered glove flashing the OK sign on deep black. Sparkly, cheeky and very extra." },
  { id: "bf4", name: "Chequered Finish", type: "flag", price: 449, mrp: 649, rating: 4.9, reviews: 211, tag: "fan fav", img: "images/flags/chequered-finish.webp",
    spaces: ["bedroom", "living"], corners: ["gaming"], vibe: "academia",
    desc: "Vintage sepia F1 finish line with a waving chequered flag. Old-money, minimalist motorsport vibes." },
  { id: "bf5", name: "Muse in Monochrome", type: "flag", price: 449, mrp: 649, rating: 4.7, reviews: 132, img: "images/flags/gucci-muse.webp",
    spaces: ["bedroom"], corners: ["chill", "reading"], vibe: "academia",
    desc: "A moody black-and-white fashion portrait with retro glasses. Editorial magazine energy on fabric." },

  // ---------- FLAGS ----------
  { id: "f1",  name: "Good Vibes Only",       type: "flag", price: 349, mrp: 499, rating: 4.9, reviews: 702, tag: "bestseller",
    spaces: ["bedroom", "living"], corners: ["chill"], vibe: "y2k", pal: "cherry", text: ["GOOD VIBES", "ONLY"],
    desc: "90×60 cm polyester tapestry with brass grommets. The hostel classic." },
  { id: "f2",  name: "Main Character Energy", type: "flag", price: 399, mrp: 549, rating: 4.8, reviews: 488, tag: "trending",
    spaces: ["bedroom"], corners: ["chill"], vibe: "dreamy", pal: "lilac", text: ["MAIN CHARACTER", "ENERGY"],
    desc: "For when your life is the movie and everyone else is an extra." },
  { id: "f3",  name: "Do Not Disturb",        type: "flag", price: 349, mrp: 499, rating: 4.7, reviews: 351,
    spaces: ["office", "bedroom"], corners: ["study"], vibe: "sage", pal: "matcha", text: ["DO NOT DISTURB", "(studying)"],
    desc: "Hang it on the door during exam szn. Roommates: warned." },
  { id: "f4",  name: "Game On",               type: "flag", price: 399, mrp: 549, rating: 4.9, reviews: 299, tag: "new",
    spaces: ["bedroom", "office"], corners: ["gaming"], vibe: "y2k", pal: "arcade", text: ["GAME ON", "★ 1UP ★"],
    desc: "Neon-ink flag for the battle-station wall." },
  { id: "f5",  name: "But First, Coffee",     type: "flag", price: 349, mrp: 499, rating: 4.8, reviews: 267,
    spaces: ["living"], corners: ["coffee"], vibe: "academia", pal: "cocoa", text: ["BUT FIRST", "COFFEE"],
    desc: "Above the kettle. Next to the instant coffee. Perfect." },
  { id: "f6",  name: "Sunday Reset",          type: "flag", price: 379, mrp: 529, rating: 4.7, reviews: 198,
    spaces: ["bedroom", "living"], corners: ["chill", "reading"], vibe: "sage", pal: "sage", text: ["SUNDAY", "RESET"],
    desc: "Earthy sage tapestry for slow mornings and clean sheets." },

  // ---------- MIRRORS · BEDROOM COLLECTION (real photos) ----------
  { id: "bm1", name: "Iconic Mirror",          type: "mirror", price: 899,  mrp: 1299, rating: 4.9, reviews: 214, tag: "bestseller", img: "images/mirrors/iconic.webp",
    spaces: ["bedroom"], corners: ["chill"], vibe: "academia",
    desc: "Square mirror set in a plush leopard-print frame with silver 'Iconic' script and crystal studs. Pure glam." },
  { id: "bm2", name: "Diamond Touch Mirror",   type: "mirror", price: 999,  mrp: 1399, rating: 4.8, reviews: 167, tag: "trending", img: "images/mirrors/diamond-touch.webp",
    spaces: ["bedroom"], corners: ["chill"], vibe: "y2k",
    desc: "A crystal-studded glove framing the mirror on a starry black backdrop. Sparkle every time you check your fit." },
  { id: "bm3", name: "Fashion Killa Mirror",   type: "mirror", price: 949,  mrp: 1349, rating: 4.8, reviews: 143, tag: "new", img: "images/mirrors/fashion-killa.webp",
    spaces: ["bedroom"], corners: ["chill"], vibe: "academia",
    desc: "Bold editorial 'FASHION KILLA' type in textured gold tones around a square mirror. For your OOTD corner." },
  { id: "bm4", name: "Out Of Time Mirror",     type: "mirror", price: 899,  mrp: 1299, rating: 4.7, reviews: 128, img: "images/mirrors/out-of-time.webp",
    spaces: ["bedroom", "living"], corners: ["chill", "reading"], vibe: "academia",
    desc: "Grungy black-and-cream music-zine collage frame with lyrics and film strips. Moody, nostalgic, 3am energy." },
  { id: "bm5", name: "Absolute Baddie Mirror", type: "mirror", price: 849,  mrp: 1199, rating: 4.9, reviews: 239, tag: "fan fav", img: "images/mirrors/absolute-baddie.webp",
    spaces: ["bedroom"], corners: ["chill"], vibe: "y2k",
    desc: "Minimal black frame with huge cobalt-blue 'ABSOLUTE BADDIE' type. Confidence boost included." },

  // ---------- MIRRORS ----------
  { id: "m1",  name: "Cloud Mirror",          type: "mirror", price: 899,  mrp: 1299, rating: 4.9, reviews: 410, tag: "bestseller",
    spaces: ["bedroom"], corners: ["chill"], vibe: "dreamy", pal: "blush", shape: "cloud",
    desc: "Shatter-proof acrylic cloud mirror, 40 cm. Your new selfie spot." },
  { id: "m2",  name: "Squiggle Mirror",       type: "mirror", price: 1099, mrp: 1499, rating: 4.8, reviews: 276, tag: "trending",
    spaces: ["bedroom", "living"], corners: ["chill"], vibe: "y2k", pal: "lilac", shape: "wavy",
    desc: "The wavy one from every Pinterest board. 60 cm, removable strips." },
  { id: "m3",  name: "Arch Mirror",           type: "mirror", price: 1299, mrp: 1799, rating: 4.9, reviews: 189,
    spaces: ["living", "bedroom"], corners: ["reading"], vibe: "academia", pal: "cocoa", shape: "arch",
    desc: "Tall arch with a faux-wood frame. Makes tiny rooms feel bigger." },
  { id: "m4",  name: "Blob Desk Mirror",      type: "mirror", price: 649,  mrp: 899,  rating: 4.7, reviews: 233, tag: "under ₹699",
    spaces: ["office", "bedroom"], corners: ["study", "gaming"], vibe: "sage", pal: "sage", shape: "blob",
    desc: "Free-standing organic mirror for your desk. Morning routine approved." },

  // ---------- INCENSE CIGARETTES ----------
  { id: "i1",  name: "Lavender Haze",         type: "incense", price: 249, mrp: 349, rating: 4.9, reviews: 590, tag: "bestseller",
    spaces: ["bedroom"], corners: ["chill", "reading"], vibe: "dreamy", pal: "lilac", scent: "lavender",
    desc: "10 tobacco-free incense cigarettes. Lavender + vanilla. For aroma only." },
  { id: "i2",  name: "Chai & Cinnamon",       type: "incense", price: 249, mrp: 349, rating: 4.8, reviews: 412, tag: "desi fav",
    spaces: ["living"], corners: ["coffee"], vibe: "academia", pal: "cocoa", scent: "chai",
    desc: "Smells like 5pm chai with your hostel gang. Tobacco-free, 10 sticks." },
  { id: "i3",  name: "Sandalwood Night",      type: "incense", price: 279, mrp: 379, rating: 4.8, reviews: 305,
    spaces: ["bedroom", "office"], corners: ["study", "reading"], vibe: "academia", pal: "night", scent: "sandal",
    desc: "Warm, woody & grounding. The focus scent. Tobacco-free, 10 sticks." },
  { id: "i4",  name: "Rose Petal",            type: "incense", price: 249, mrp: 349, rating: 4.7, reviews: 244,
    spaces: ["bedroom", "living"], corners: ["chill"], vibe: "y2k", pal: "blush", scent: "rose",
    desc: "Soft rose & musk. Romantic, obviously. Tobacco-free, 10 sticks." },
  { id: "i5",  name: "Matcha Mint",           type: "incense", price: 279, mrp: 379, rating: 4.6, reviews: 120, tag: "new",
    spaces: ["office"], corners: ["study", "gaming"], vibe: "sage", pal: "matcha", scent: "mint",
    desc: "Fresh green tea & spearmint to keep you awake through the all-nighter." }
];

/* ============================================================
   ART GENERATORS — return inline SVG strings
   ============================================================ */
const Art = (() => {
  const svg = (vb, inner, cls = "") =>
    `<svg class="art ${cls}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${inner}</svg>`;

  const serif = `font-family="Fraunces, Georgia, serif"`;
  const sans = `font-family="'Plus Jakarta Sans', sans-serif"`;

  function poster(p, uid) {
    const [bg, a, b, ink] = PAL[p.pal];
    let m = "";
    switch (p.motif) {
      case "sun":
        m = `<circle cx="150" cy="215" r="92" fill="${b}"/><circle cx="150" cy="215" r="66" fill="${a}"/>
             ${[0, 1, 2, 3].map(i => `<rect x="30" y="${232 + i * 16}" width="240" height="${8 - i}" fill="${bg}"/>`).join("")}
             <rect x="30" y="300" width="240" height="0.5" fill="${ink}" opacity=".3"/>`;
        break;
      case "moon": {
        const phases = [0, 0.25, 0.5, 0.75, 1, 0.75, 0.5, 0.25];
        m = phases.map((f, i) => {
          const col = i % 4, row = Math.floor(i / 4);
          const cx = 75 + col * 50, cy = 140 + row * 90;
          return `<circle cx="${cx}" cy="${cy}" r="18" fill="${a}" opacity=".18"/>
                  <clipPath id="${uid}c${i}"><circle cx="${cx}" cy="${cy}" r="18"/></clipPath>
                  <g clip-path="url(#${uid}c${i})"><circle cx="${cx + (i < 4 ? -1 : 1) * 36 * (1 - f)}" cy="${cy}" r="18" fill="${a}"/></g>`;
        }).join("") + [...Array(18)].map((_, i) => `<circle cx="${(i * 67) % 260 + 20}" cy="${(i * 41) % 300 + 40}" r="${i % 3 ? 0.9 : 1.6}" fill="${a}" opacity=".7"/>`).join("");
        break;
      }
      case "arch":
        m = [a, b, bg, a, b].map((c, i) => `<path d="M${60 + i * 18} 290 V${200} A${90 - i * 18} ${90 - i * 18} 0 0 1 ${240 - i * 18} 200 V290 Z" fill="${c}"/>`).join("") +
            `<circle cx="150" cy="125" r="0" /><rect x="40" y="290" width="220" height="4" fill="${ink}" opacity=".25"/>`;
        break;
      case "checker": {
        let c = "";
        for (let r = 0; r < 8; r++) for (let k = 0; k < 6; k++)
          if ((r + k) % 2 === 0) c += `<rect x="${k * 50}" y="${r * 50}" width="50" height="50" fill="${a}" opacity=".55"/>`;
        m = c + `<circle cx="150" cy="190" r="78" fill="#FFE066" stroke="${ink}" stroke-width="5"/>
             <ellipse cx="124" cy="172" rx="8" ry="14" fill="${ink}"/><ellipse cx="176" cy="172" rx="8" ry="14" fill="${ink}"/>
             <path d="M108 205 Q150 250 192 205" stroke="${ink}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
        break;
      }
      case "coffee":
        m = `<path d="M95 150 h110 l-10 100 a20 20 0 0 1 -20 18 h-50 a20 20 0 0 1 -20 -18z" fill="${a}"/>
             <path d="M205 170 a25 25 0 0 1 0 50" stroke="${a}" stroke-width="12" fill="none"/>
             <ellipse cx="150" cy="150" rx="55" ry="10" fill="${b}"/>
             ${[120, 150, 180].map(x => `<path d="M${x} 130 q-10 -15 0 -30 q10 -15 0 -30" stroke="${ink}" stroke-width="3" fill="none" opacity=".45" stroke-linecap="round"/>`).join("")}
             <ellipse cx="150" cy="275" rx="80" ry="8" fill="${ink}" opacity=".12"/>
             <text x="150" y="58" text-anchor="middle" ${sans} font-size="11" letter-spacing="4" fill="${ink}" opacity=".7">ESPRESSO · LATTE · CHAI</text>`;
        break;
      case "books": {
        const cols = [a, b, "#B9573E", "#6B7F5E", b, a, "#D9A441"];
        let x = 62;
        m = cols.map((c, i) => {
          const w = 22 + (i * 7) % 12, h = 120 + (i * 23) % 60;
          const tilt = i === 5 ? `transform="rotate(12 ${x + w} 280)"` : "";
          const r = `<rect x="${x}" y="${280 - h}" width="${w}" height="${h}" rx="3" fill="${c}" ${tilt}/>
                     <rect x="${x + 4}" y="${290 - h}" width="${w - 8}" height="3" fill="${bg}" opacity=".6" ${tilt}/>`;
          x += w + 3;
          return r;
        }).join("") + `<rect x="45" y="280" width="210" height="6" rx="3" fill="${ink}"/>`;
        break;
      }
      case "pixel": {
        const heart = ["0110110", "1111111", "1111111", "0111110", "0011100", "0001000"];
        m = heart.map((row, r) => [...row].map((v, c) => v === "1" ? `<rect x="${80 + c * 20}" y="${120 + r * 20}" width="19" height="19" fill="${c < 2 && r < 2 ? b : a}"/>` : "").join("")).join("") +
            [...Array(14)].map((_, i) => `<rect x="${(i * 53) % 270 + 10}" y="${(i * 37) % 90 + 30}" width="4" height="4" fill="${b}" opacity=".8"/>`).join("") +
            `<rect x="70" y="270" width="160" height="2" fill="${b}" opacity=".6"/>`;
        break;
      }
      case "flower": {
        const fl = (cx, cy, r, c) => [...Array(8)].map((_, i) => {
          const ang = (i * Math.PI) / 4;
          return `<ellipse cx="${cx + Math.cos(ang) * r}" cy="${cy + Math.sin(ang) * r}" rx="${r * 0.62}" ry="${r * 0.38}" fill="${c}" transform="rotate(${i * 45} ${cx + Math.cos(ang) * r} ${cy + Math.sin(ang) * r})"/>`;
        }).join("") + `<circle cx="${cx}" cy="${cy}" r="${r * 0.55}" fill="${b}"/>`;
        m = fl(110, 160, 42, "#FFFFFF") + fl(205, 245, 30, a) + fl(90, 270, 18, "#FFFFFF");
        break;
      }
      case "wave":
        m = [a, b, ink, a].map((c, i) => `<path d="M0 ${170 + i * 38} q37.5 -25 75 0 t75 0 t75 0 t75 0 V400 H0Z" fill="${c}" opacity="${i === 3 ? 0.35 : 1}"/>`).join("") +
            `<circle cx="210" cy="105" r="28" fill="${b}" opacity=".5"/>`;
        break;
      case "leaves":
        m = `<path d="M60 120 C 40 60, 150 40, 170 100 S 260 160, 220 210 S 90 230, 60 120Z" fill="${a}"/>
             <path d="M120 230 C 90 190, 200 170, 230 220 S 230 300, 180 300 S 140 280, 120 230Z" fill="${b}"/>
             <circle cx="90" cy="250" r="26" fill="${ink}" opacity=".15"/>
             <path d="M200 70 l6 14 14 6 -14 6 -6 14 -6 -14 -14 -6 14 -6z" fill="${ink}" opacity=".6"/>`;
        break;
    }
    const inner = `
      <rect x="-10" y="-10" width="320" height="420" fill="#FFFFFF"/>
      <clipPath id="${uid}pc"><rect width="300" height="400"/></clipPath>
      <rect width="300" height="400" fill="${bg}"/>
      <g clip-path="url(#${uid}pc)">${m}</g>
      <text x="150" y="${p.motif === "wave" ? 120 : 345}" text-anchor="middle" ${serif} font-style="italic" font-size="30" fill="${p.motif === "wave" ? ink : ink}">${p.line}</text>
      <text x="150" y="${p.motif === "wave" ? 142 : 370}" text-anchor="middle" ${sans} font-size="8" letter-spacing="3" fill="${ink}" opacity=".55">ROOMANTIC · NO. ${p.id.toUpperCase()}</text>`;
    return svg("-10 -10 320 420", inner, "art--poster");
  }

  function flag(p, uid) {
    const [bg, a, b, ink] = PAL[p.pal];
    const fill = p.pal === "arcade" || p.pal === "night" ? bg : a;
    const txt = p.pal === "arcade" || p.pal === "night" ? a : "#FFFDF8";
    const shape = `M14 30 Q110 14 200 30 T386 30 L386 230 Q290 246 200 230 T14 230 Z`;
    const inner = `
      <defs>
        <linearGradient id="${uid}g" x1="0" x2="1">
          <stop offset="0" stop-color="#000" stop-opacity=".12"/><stop offset=".25" stop-color="#fff" stop-opacity=".12"/>
          <stop offset=".5" stop-color="#000" stop-opacity=".08"/><stop offset=".75" stop-color="#fff" stop-opacity=".14"/>
          <stop offset="1" stop-color="#000" stop-opacity=".12"/>
        </linearGradient>
      </defs>
      <path d="${shape}" fill="${fill}"/>
      <path d="M34 50 Q110 36 200 50 T366 50 L366 210 Q290 224 200 210 T34 210 Z" fill="none" stroke="${txt}" stroke-width="2" stroke-dasharray="6 6" opacity=".7"/>
      ${[[30, 42], [370, 42], [30, 218], [370, 218]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#D9B46A" stroke="#8A6A2E" stroke-width="2"/>`).join("")}
      <text x="200" y="128" text-anchor="middle" ${serif} font-weight="800" font-size="${p.text[0].length > 12 ? 30 : p.text[0].length > 9 ? 38 : 50}" fill="${txt}" letter-spacing="1">${p.text[0]}</text>
      <text x="200" y="${p.text[1].startsWith("(") ? 172 : 180}" text-anchor="middle" ${p.text[1].startsWith("(") ? sans : serif} font-style="italic" font-weight="600" font-size="${p.text[1].startsWith("(") ? 22 : 42}" fill="${txt}">${p.text[1]}</text>
      <path d="M58 66 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="${b}"/>
      <path d="M340 186 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="${b}"/>
      <path d="${shape}" fill="url(#${uid}g)"/>`;
    return svg("0 0 400 260", inner, "art--flag");
  }

  function mirror(p, uid) {
    const [bg, a, b] = PAL[p.pal];
    const shapes = {
      cloud: `M80 230 a45 45 0 0 1 10 -88 a60 60 0 0 1 110 -20 a50 50 0 0 1 60 60 a40 40 0 0 1 -10 78 Z`,
      wavy: (() => {
        let d = "", n = 22, cx = 150, cy = 200;
        for (let i = 0; i <= n; i++) {
          const t = (i / n) * Math.PI * 2;
          const r = 1 + 0.06 * Math.sin(t * 6);
          const x = cx + Math.cos(t) * 95 * r, y = cy + Math.sin(t) * 140 * r;
          d += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
        }
        return d + "Z";
      })(),
      arch: `M80 350 V160 A70 70 0 0 1 220 160 V350 Z`,
      blob: `M150 70 C 230 60, 250 150, 230 220 S 190 340, 130 330 S 50 250, 70 170 S 100 75, 150 70Z`
    };
    const d = shapes[p.shape];
    const inner = `
      <defs>
        <linearGradient id="${uid}m" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#FFFFFF"/><stop offset=".45" stop-color="#E7ECF2"/>
          <stop offset=".55" stop-color="#C9D3DE"/><stop offset="1" stop-color="#F5F7FA"/>
        </linearGradient>
        <clipPath id="${uid}k"><path d="${d}"/></clipPath>
      </defs>
      <ellipse cx="150" cy="372" rx="90" ry="8" fill="#000" opacity=".08"/>
      <path d="${d}" fill="${a}" transform="translate(150 200) scale(1.08) translate(-150 -200)"/>
      <path d="${d}" fill="url(#${uid}m)"/>
      <g clip-path="url(#${uid}k)" opacity=".85">
        <rect x="60" y="260" width="200" height="120" fill="${b}" opacity=".35"/>
        <path d="M70 60 L260 250" stroke="#fff" stroke-width="22" opacity=".7"/>
        <path d="M70 110 L240 280" stroke="#fff" stroke-width="7" opacity=".6"/>
      </g>`;
    return svg("0 0 300 400", inner, "art--mirror");
  }

  function incense(p, uid) {
    const [bg, a, b, ink] = PAL[p.pal];
    const dark = p.pal === "night";
    const sticks = [...Array(5)].map((_, i) => {
      const x = 104 + i * 20, h = 70 + (i % 2) * 18;
      return `<rect x="${x}" y="${150 - h}" width="11" height="${h + 10}" rx="5" fill="#FBF7EF" stroke="${ink}" stroke-opacity=".15"/>
              <rect x="${x}" y="${150 - h}" width="11" height="14" rx="5" fill="${b}"/>`;
    }).join("");
    const inner = `
      <path d="M140 70 C 120 40, 170 30, 150 0" stroke="${dark ? a : ink}" stroke-width="2.5" fill="none" opacity=".3" stroke-linecap="round"/>
      <path d="M180 60 C 200 30, 160 20, 185 -5" stroke="${dark ? a : ink}" stroke-width="2" fill="none" opacity=".22" stroke-linecap="round"/>
      <rect x="117" y="56" width="5" height="5" rx="2.5" fill="#FF8A3D"/>
      ${sticks}
      <rect x="84" y="140" width="132" height="210" rx="10" fill="${a}"/>
      <rect x="84" y="140" width="132" height="34" rx="10" fill="${dark ? bg : ink}" opacity=".9"/>
      <rect x="96" y="194" width="108" height="118" rx="54" fill="${bg}" opacity=".95"/>
      <text x="150" y="162" text-anchor="middle" ${sans} font-size="9" letter-spacing="3" fill="${dark ? a : bg}">ROOMANTIC</text>
      <text x="150" y="246" text-anchor="middle" ${serif} font-style="italic" font-size="${p.name.split(" ")[0].length > 7 ? 16 : 21}" fill="${dark ? a : ink}">${p.name.split(" ")[0].toLowerCase()}</text>
      <text x="150" y="268" text-anchor="middle" ${serif} font-style="italic" font-size="14" fill="${dark ? a : ink}" opacity=".8">${p.name.split(" ").slice(1).join(" ").toLowerCase()}</text>
      <text x="150" y="335" text-anchor="middle" ${sans} font-size="6.5" letter-spacing="1" fill="${dark ? bg : "#fff"}">TOBACCO-FREE · 10 STICKS</text>
      <ellipse cx="150" cy="364" rx="80" ry="7" fill="#000" opacity=".08"/>`;
    return svg("0 0 300 400", inner, "art--incense");
  }

  let counter = 0;
  function render(p) {
    if (p.img) return `<img class="art art--photo" src="${p.img}" alt="${p.name}" loading="lazy"/>`;
    const uid = "a" + p.id + "_" + (counter++);
    return ({ poster, flag, mirror, incense })[p.type](p, uid);
  }

  /* room scenes for "by space" */
  function scene(kind) {
    const wall = "var(--scene-wall)", floor = "var(--scene-floor)", acc = "var(--accent)", acc2 = "var(--accent-2)", ink = "var(--ink)";
    const lights = [...Array(11)].map((_, i) => {
      const x = 30 + i * 34, y = 34 + Math.sin(i / 10 * Math.PI) * 18;
      return `<circle cx="${x}" cy="${y}" r="4" fill="#FFE29A" class="twinkle" style="animation-delay:${i * 0.17}s"/>`;
    }).join("");
    const base = `<rect width="400" height="300" fill="${wall}"/><rect y="235" width="400" height="65" fill="${floor}"/>
                  <path d="M10 30 Q200 70 390 30" stroke="${ink}" stroke-opacity=".25" fill="none"/>${lights}`;
    const scenes = {
      bedroom: `${base}
        <rect x="60" y="80" width="56" height="74" rx="3" fill="${acc}"/><circle cx="88" cy="112" r="16" fill="${acc2}"/>
        <rect x="130" y="70" width="46" height="62" rx="3" fill="${acc2}" opacity=".85"/><path d="M140 120 q13 -30 26 0" fill="${acc}"/>
        <path d="M250 70 Q300 60 350 70 L350 140 Q300 130 250 140Z" fill="${acc}" opacity=".9"/>
        <text x="300" y="110" text-anchor="middle" font-family="Fraunces" font-style="italic" font-size="14" fill="#fff">vibes</text>
        <rect x="40" y="180" width="300" height="60" rx="10" fill="#fff"/><rect x="40" y="205" width="300" height="35" rx="6" fill="${acc2}" opacity=".7"/>
        <rect x="56" y="168" width="70" height="28" rx="14" fill="#fff" stroke="${ink}" stroke-opacity=".1"/>
        <rect x="134" y="170" width="60" height="26" rx="13" fill="${acc}" opacity=".6"/>
        <rect x="350" y="200" width="36" height="40" rx="4" fill="${ink}" opacity=".7"/><circle cx="368" cy="190" r="10" fill="#FFE29A"/>`,
      office: `${base}
        <rect x="70" y="70" width="60" height="80" rx="3" fill="${acc2}"/><path d="M80 140 q20-40 40 0z" fill="${acc}"/>
        <rect x="145" y="85" width="44" height="58" rx="3" fill="${acc}"/>
        <ellipse cx="290" cy="105" rx="34" ry="46" fill="#E8EEF4" stroke="${acc}" stroke-width="5"/><path d="M272 85 l30 30" stroke="#fff" stroke-width="6" opacity=".8"/>
        <rect x="40" y="185" width="320" height="10" rx="4" fill="${ink}" opacity=".8"/>
        <rect x="60" y="195" width="8" height="45" fill="${ink}" opacity=".7"/><rect x="332" y="195" width="8" height="45" fill="${ink}" opacity=".7"/>
        <rect x="150" y="132" width="90" height="56" rx="5" fill="${ink}"/><rect x="156" y="138" width="78" height="44" rx="2" fill="${acc2}" opacity=".7"/>
        <path d="M95 185 L105 135 L125 135" stroke="${ink}" stroke-width="4" fill="none"/><path d="M115 128 l26 0 -8 14 -10 0z" fill="${acc}"/>
        <rect x="270" y="160" width="22" height="26" rx="4" fill="#fff"/><path d="M276 158 q4 -10 0 -18" stroke="${ink}" stroke-opacity=".3" fill="none"/>`,
      living: `${base}
        <rect x="80" y="70" width="80" height="58" rx="3" fill="${acc}"/><path d="M90 120 q30 -40 60 0" fill="${acc2}"/>
        <path d="M200 140 V90 A30 30 0 0 1 260 90 V140Z" fill="#E8EEF4" stroke="${acc2}" stroke-width="5"/>
        <rect x="290" y="72" width="54" height="40" rx="3" fill="${acc2}" opacity=".8"/>
        <rect x="70" y="170" width="250" height="60" rx="22" fill="${acc}" opacity=".85"/>
        <rect x="56" y="160" width="34" height="78" rx="16" fill="${acc}"/><rect x="300" y="160" width="34" height="78" rx="16" fill="${acc}"/>
        <rect x="100" y="152" width="60" height="34" rx="14" fill="#fff" opacity=".9"/><rect x="230" y="152" width="60" height="34" rx="14" fill="${acc2}"/>
        <path d="M360 238 V200" stroke="${ink}" stroke-width="3"/><ellipse cx="350" cy="190" rx="14" ry="26" fill="#7E9A6E"/><ellipse cx="372" cy="196" rx="12" ry="22" fill="#93A982"/>
        <rect x="346" y="218" width="28" height="22" rx="4" fill="${ink}" opacity=".7"/>`
    };
    return `<svg class="scene" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${scenes[kind]}</svg>`;
  }

  return { render, scene };
})();

const TESTIMONIALS = [
  { q: "my warden literally asked where i got the cloud mirror. 10/10 no notes.", n: "Ishita, 19", w: "NIFT Delhi hostel" },
  { q: "turned my 10×12 PG room into a pinterest board for under ₹1500. obsessed.", n: "Aarav, 21", w: "Bangalore PG" },
  { q: "chai & cinnamon incense = smells like home. ordered 3 more packs.", n: "Meher, 20", w: "Pune" },
  { q: "the tape actually peels off clean. got my full deposit back!!", n: "Riya, 22", w: "Manipal" },
  { q: "press start poster + game on flag and my setup finally looks finished.", n: "Kabir, 18", w: "IIT hostel" },
  { q: "packaging was so cute i kept the box. posters are thick and matte.", n: "Ananya, 20", w: "Jaipur" },
  { q: "bought the glow-up kit for my roommate's birthday. now we both have one lol", n: "Sana, 19", w: "Hyderabad" }
];

const QUIZ = [
  { q: "it's a free sunday. you're…", a: [
    { t: "napping under fairy lights ☁️", v: "dreamy" },
    { t: "reading in a café with cold coffee ☕", v: "academia" },
    { t: "gaming / making playlists till 4am 🎧", v: "y2k" },
    { t: "watering plants & journaling 🌿", v: "sage" } ] },
  { q: "pick a colour that feels like you", a: [
    { t: "soft pink & lilac", v: "dreamy" },
    { t: "chocolate brown & cream", v: "academia" },
    { t: "neon pink & electric blue", v: "y2k" },
    { t: "sage green & butter yellow", v: "sage" } ] },
  { q: "your room needs to smell like…", a: [
    { t: "lavender & vanilla", v: "dreamy" },
    { t: "sandalwood & old books", v: "academia" },
    { t: "rose & something sweet", v: "y2k" },
    { t: "fresh mint & green tea", v: "sage" } ] }
];

const VIBES = {
  dreamy:   { name: "Dreamy Soft-Girl", line: "clouds, fairy lights & pastel everything. your room is a hug." },
  academia: { name: "Dark Academia",    line: "old books, warm browns & candlelit study sessions. very poetic of you." },
  y2k:      { name: "Y2K Pop",          line: "loud, playful & unapologetically fun. your room has a soundtrack." },
  sage:     { name: "Cottagecore",      line: "earthy greens, florals & slow mornings. you're basically a meadow." }
};
