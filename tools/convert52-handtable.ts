// HAND52 — hand values for the 52-character converter (tools/convert52.ts).
// Authored by Astra (FreeModel gpt-6.2-astra), reviewed + verified by رورو, 2026-12-02.
// Every value carries its source in its comment (JSON param / painter DEF / palette / PROSE / DEFAULT).
// A colour slot is an exact swatch or the value is omitted. Notes are evidence only; they are not spread into Look.
// Zero UNRESOLVED values remain in this table.

export const HAND52: Record<string, {
  hat?: string;
  hatCol?: string;
  hatBand?: string;
  outfit?: string;
  main?: string;
  second?: string;
  accent?: string;
  pants?: string;
  shoe?: string;
  hair?: string;
  wide?: number;
  notes?: readonly string[];
}> = {
  blind2_ines: {
    pants: "#634e46", // DEFAULT: shared PALETTE.pelvis
    notes: ["GAP: _doc says “grey knee A-line skirt”; no skirt swatch."],
  },

  blind2_theo: {
    hatCol: "#c8562e",  // hat.crown
    hatBand: "#a8431f", // hat.bill
    notes: ["darker green chest stripe"],
  },

  blind3_felix: {
    hatCol: "#d23a2e", // hat.crown; the scarf itself is the headband, with no separate band.
    notes: ["white vstripes pattern"],
  },

  blind3_nora: {
    pants: "#634e46", // DEFAULT: shared PALETTE.pelvis
    notes: ["GAP: _doc says “long green A-line skirt”; no skirt swatch."],
  },

  blind3_okafor: {
    hatCol: "#8a8a90",  // hat.crown
    hatBand: "#5e5e66", // hat.band
    notes: ["gold buttons"],
  },

  blind4_rosa: {
    pants: "#f0c93c", // JSON blouse swatch: _doc identifies blouse and skirt as one yellow dress.
  },

  blind4_sam: {
    notes: ["darker neck stripe"],
  },

  blind5_mo: {
    hatCol: "#2f5fb3",  // hat.crown
    hatBand: "#24488a", // hat.bill
  },

  blind6_bea: {
    pants: "#634e46", // DEFAULT: shared PALETTE.pelvis
    notes: ["plum glasses frames", "GAP: _doc says “plum ankle skirt”; no skirt swatch."],
  },

  blind6_otto: {
    hatCol: "#f4f0ec", // chef DEF.crown; the pleated base has no separate band analogue.
    notes: ["red/white apron stripes"],
  },

  blind_dot: {
    pants: "#634e46", // DEFAULT: shared PALETTE.pelvis
    notes: ["pink skirt dots", "GAP: _doc names a teal blouse and pink skirt dots, not the skirt ground."],
  },

  blind_gus: {
    hatCol: "#2f4566",  // hat.crown
    hatBand: "#26385a", // hat.cuff
  },

  boss: {
    hatCol: "#776c7a",  // bowler DEF.crownLit
    hatBand: "#1e1823", // bowler DEF.band
    outfit: "vest",     // buildBoss: mustard vest over a shirt V.
    main: "#b98d24",    // BOSS_PALETTE.mid
    second: "#f7f2f3",  // BOSS_PALETTE.white (shirt)
    accent: "#ecd17c",  // BOSS_PALETTE.button (also gold); button/chain trim, not a bow-tie swatch.
    pants: "#392734",   // DEFAULT: BOSS_PALETTE.pelvis
  },

  bouncer: {
    notes: ["#2c2733"], // Lit reference only.
  },

  br_guy: {
    notes: ["dark backpack strap"],
  },

  br_lena: {
    wide: 0.82, // _doc: approximate torso W, not a measured JSON value.
    notes: ["darker jumper stripe"],
  },

  br_w2: {
    hatCol: "#3a3940",  // hat.crown
    hatBand: "#2c2b31", // hat.cuff
  },

  br_w3: {
    pants: "#634e46", // DEFAULT: shared PALETTE.pelvis
    notes: ["GAP: _doc says “long charcoal skirt”; no skirt swatch."],
  },

  br_w4: {
    hatCol: "#34363e",  // hat.crown
    hatBand: "#26272d", // hat.bill
  },

  chef: {
    hatCol: "#f4f0ec", // chef DEF.crown; the pleated base has no separate band analogue.
  },

  docs4_rider: {
    hatCol: "#2f8f8a",  // hat.crown
    hatBand: "#f4eee6", // hat.stripe (the sweatband's contrasting stripe)
  },

  dotty: {
    pants: "#f2c63a", // JSON blouse swatch: _doc identifies one yellow dress.
    notes: ["white polka dots"],
  },

  engineer: {
    hat: "cap",         // hickory → src/cap.js
    hatCol: "#3a5a98",  // cap default track: blueLit
    hatBand: "#2a2433", // cap default track: bandColor
    outfit: "overalls", // Closest kit workwear proxy for the default engineer; not a source outfit name.
    main: "#2bafa8",    // Shared PALETTE.mid
    second: "#f0d6b0",  // Shared PALETTE.cream (secondary swatch)
    accent: "#a08a4e",  // Shared PALETTE.gold (trim swatch)
    pants: "#634e46",   // Shared PALETTE.pelvis (base, not pelvisDark)
    hair: "#2a1f1a",    // Way-doc missing-hair default.
    notes: ["GAP: cap stripe pattern"],
  },

  farmer: {
    hatCol: "#ddc279",  // strawhat DEF.crown
    hatBand: "#3d2f45", // strawhat DEF.band
  },

  greta: {
    hatCol: "#b8434e", // hat.crown; dots are a pattern, not a separate band.
    pants: "#634e46", // DEFAULT: shared PALETTE.pelvis
    notes: ["GAP: _doc says “long brown skirt”; no skirt swatch."],
  },

  inspector: {
    // Approved inspector proof throughout; neither officer DEF nor INSPECTOR_PALETTE supersedes it.
    hatCol: "#2e3c62",
    hatBand: "#16161c",
    outfit: "suit",
    main: "#2e3c62",
    second: "#e8eaf0",
    accent: "#d8b040",
    pants: "#26324e",
    shoe: "#16161c",
    notes: ["gold piping and winged badge"],
  },

  mara: {
    pants: "#634e46", // DEFAULT: shared PALETTE.pelvis
    notes: ["GAP: _doc refers to lab/body/specs/baker.json; it gives no skirt colour word or swatch."],
  },

  nurse: {
    pants: "#9cc3e0", // JSON blouse swatch: _doc identifies the dress as pale blue and the apron as white.
    notes: ["white collar"],
  },

  passenger: {
    hatCol: "#3d3742",  // tophat DEF.crownLit
    hatBand: "#d3ac3a", // tophat DEF.band, not the gold brim trim
    outfit: "suit",     // _doc: purple suit, V lapels, shirt sliver and dotted tie.
    main: "#70406f",    // PASSENGER_PALETTE.mid
    second: "#efe8ee",  // PASSENGER_PALETTE.white (shirt)
    accent: "#2b2230",  // PASSENGER_PALETTE.tie
    pants: "#634e46",   // DEFAULT: shared PALETTE.pelvis
  },

  pip: {
    hatCol: "#4f8640",     // hat.crown
    notes: ["GAP: ballcap bill defaults to the crown's dark tone; the kit cap painter uses hatCol for both crown and peak and ignores hatBand."],
  },

  postman: {
    hatCol: "#6f6a72",  // hat.crown
    hatBand: "#2f2b36", // hat.band
    notes: ["brass buttons"],
  },

  proof_june: {
    pants: "#634e46", // DEFAULT: shared PALETTE.pelvis
    notes: ["GAP: _doc says “mustard knee-length skirt”; no skirt swatch."],
  },

  proof_ray: {
    hatCol: "#8a6440",  // hat.crown
    hatBand: "#4e3826", // hat.band
  },

  ruby: {
    pants: "#634e46", // DEFAULT: shared PALETTE.pelvis
    notes: ["GAP: _doc says “long mustard skirt”; no skirt swatch."],
  },

  s4_big: {
    hatCol: "#31405f",  // hat.crown
    hatBand: "#26324f", // hat.cuff
  },

  s4_cook: {
    hatCol: "#b9913f",  // hat.crown
    hatBand: "#8e6d2c", // hat.band
  },

  s4_diver1: {
    hatCol: "#c79a3e",  // hat.shell
    hatBand: "#7e5d22", // hat.trim
  },

  s4_diver2: {
    hatCol: "#c4693a",  // hat.shell
    hatBand: "#7a3f22", // hat.trim
  },

  s4_lt: {
    hatCol: "#f0ece2",  // hat.crownLit, not officer DEF
    hatBand: "#20283c", // hat.band
    notes: ["brass buttons"],
  },

  s4_navy: {
    hatCol: "#27324f",  // hat.crown
    hatBand: "#1d2640", // hat.cuff
  },

  s4_skipper: {
    hatCol: "#2d3a58",  // hat.crownLit, not officer DEF
    hatBand: "#141a29", // hat.band
    notes: ["double row of gold buttons"],
  },

  s4_smuggler: {
    hatCol: "#6c6a66",  // hat.crown
    hatBand: "#4e4c49", // hat.band
  },

  teen: {
    hatCol: "#d0a032",     // hat.crown
    hatBand: "#d0a032",    // beanie DEF: cuff defaults to crown.
    notes: ["wide blue chest stripe"],
  },

  townsperson: {
    hatCol: "#c4bfbc",  // hat.crownLit
    hatBand: "#3c3438", // hat.band
    outfit: "suit",     // Closest to buildJacket's lapelled jacket, shirt V and tie.
    main: "#665041",    // JACKET_PALETTE.mid
    second: "#f4eeec",  // JACKET_PALETTE.white (shirt)
    accent: "#2e2530",  // JACKET_PALETTE.tie
    pants: "#634e46",   // DEFAULT: shared PALETTE.pelvis
    notes: ["side hair #7e5c48"],
  },

  tycoon: {
    hatCol: "#3d3742",  // tophat DEF.crownLit
    hatBand: "#d3ac3a", // tophat DEF.band
    outfit: "suit",     // Closest to the frock coat over the waistcoat; vest alone would omit the outer coat.
    main: "#28222f",    // TYCOON_PALETTE.mid (coat)
    accent: "#e3c25a",  // TYCOON_PALETTE.gold (buttons and chain)
    pants: "#634e46",   // DEFAULT: shared PALETTE.pelvis
    notes: ["silver hair wings #a79a9c", "Gold waistcoat #d3ac3a has no separate suit-painter slot."],
  },
};
