# Creatorize conversion audit

Keys are file stems. Neutral shapes are not reproductions. Painter type presence is not visual verification.

## blind2_ines

### LOOKS
- key: MAPPED — blind2_ines.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#262027": MAPPED — hair.colour = "black"; hair.js COLOURS
- hairStyle = "bob": MAPPED — hair.style = "bob"; hair style conversion table
- outfit = "dress": MAPPED — no torso.outfit.trousers or trousers layer; torso.outfit.layers: ["blouse","jacket","pocket"]
- main = "#6e727b": MAPPED — torso.outfit.layers[1].color = "#6e727b"; outer garment for kit outfit
- second = "#f4f1ec": MAPPED — torso.outfit.layers[0].color = "#f4f1ec"; shirt/blouse layer
- accent = "#2e3036": MAPPED — torso.outfit.layers[1].buttonColor = "#2e3036"; torso trim priority
- pants = "#634e46": DEFAULT — HAND52["blind2_ines"].pants = "#634e46"
- wide = 0.66: JSON — torso.body.W = 0.66
- glasses = true: MAPPED — glasses.kind = "square"; presence only; one kit glasses painter

### SHAPES
- key: MAPPED — blind2_ines.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — blind2_ines.json file stem
- id = "blind2_ines": MAPPED — blind2_ines.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['blind2_ines'], SHAPES['blind2_ines']": MAPPED — catalog code-reference template + file stem
- role = "blind2: 'Ines, a tall businesswoman with a black bob, square glasses and a grey": PROSE — _doc first clause (max 80 chars): "blind2: 'Ines, a tall businesswoman with a black bob, square glasses and a grey"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "blouse, jacket, pocket, square": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["blouse","jacket","pocket"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "slim": PROSE — _doc build word: "Slim"; torso.body.build = "slim"

### Losses, review and stage handoff
- hat.kind = "none": omit hat.
- Glasses kind "square" reduced to presence.
- _doc = "blind2: 'Ines, a tall businesswoman with a black bob, square glasses and a grey suit with a skirt.' Slim W .66, tall legs 1.44; black bob, no hat; square glasses; white blouse + grey suit jacket (lapels, 2 buttons, welts) + grey knee A-line skirt; owned colour = a deep red tie-scarf accent (scarf)." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 0.96 — rig-driven expressions.
- face.mouthWidth = 0.92 — rig-driven expressions.
- face.browThick = 1.25 — rig-driven expressions.
- hair.seed = 3 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "slim" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.95 — fixed SK skeleton.
- torso.outfit.layers[0].t = "blouse" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].collar = "point" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "jacket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].buttons = 2 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].tip = 0.45 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].openW = 0.42 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "pocket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].x = -0.55 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].y = 0.78 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].w = 0.22 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].h = 0.05 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].color = "#a8323a" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.color = "#6e727b" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.length = "knee" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.shape = "aline" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.flare = 1.2 — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.44 — fixed SK skeleton.
- limbs.armLen = 0.97 — fixed SK skeleton.
- limbs.width = 0.056 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.058 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: GAP: _doc says “grey knee A-line skirt”; no skirt swatch.

## blind2_theo

### LOOKS
- key: MAPPED — blind2_theo.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#d5b979": MAPPED — hair.colour = "blond"; hair.js COLOURS
- hairStyle = "part": MAPPED — hair.style = "short"; hair style conversion table
- hat = "cap": MAPPED — hat.kind = "ballcap"; hat painter conversion table
- hatCol = "#c8562e": JSON — hat.crown = "#c8562e"
- hatBand = "#a8431f": JSON — hat.bill = "#a8431f"
- backwards = true: MAPPED — hat.backwards = true; backwards cap
- outfit = "vest": MAPPED — jumper or vest layer; torso.outfit.layers: ["jumper"]
- main = "#4f8a48": MAPPED — torso.outfit.layers[0].color = "#4f8a48"; outer garment for kit outfit
- second = "#f4ead6": DEFAULT — kit standard shirt cream; no under-garment layer
- accent = "#d8b040": DEFAULT — kit standard gold trim; no trim colour in spec
- pants = "#33405e": JSON — torso.outfit.trousers = "#33405e"
- wide = 0.95: JSON — torso.body.W = 0.95

### SHAPES
- key: MAPPED — blind2_theo.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — blind2_theo.json file stem
- id = "blind2_theo": MAPPED — blind2_theo.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['blind2_theo'], SHAPES['blind2_theo']": MAPPED — catalog code-reference template + file stem
- role = "blind2: 'Theo, a chubby teenage boy with messy blond hair, a green jumper and a": PROSE — _doc first clause (max 80 chars): "blind2: 'Theo, a chubby teenage boy with messy blond hair, a green jumper and a"
- age = "teen": PROSE — _doc age phrase: "teen"
- costume = "ballcap #c8562e, jumper, trousers": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["jumper"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "stout": PROSE — _doc build word: "Stout"; torso.body.build = "stout"

### Losses, review and stage handoff
- Cap painter ignores hatBand; peak uses hatCol.
- _doc = "blind2: 'Theo, a chubby teenage boy with messy blond hair, a green jumper and a ball cap worn backwards.' Stout W .95, teen legs 1.08 / arms .86; short blond hair (messy = seed + front tuft) under a backwards mustard-red cap; green jumper with a darker green chest stripe; dark denim trousers." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 1.04 — rig-driven expressions.
- face.mouthSize = 1.08 — rig-driven expressions.
- face.mouthWidth = 1.05 — rig-driven expressions.
- hair.seed = 21 — no specified Look/Shape conversion; review source detail.
- hair.front = 1 — no specified Look/Shape conversion; review source detail.
- hat.backwards = true — no specified Look/Shape conversion; review source detail.
- torso.body.build = "stout" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.86 — fixed SK skeleton.
- torso.outfit.layers[0].t = "jumper" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckW = 0.38 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckD = 0.09 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.type = "stripes" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.color = "#3a6a36" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.every = 0.5 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.width = 0.06 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.from = 0.45 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.to = 0.55 — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.08 — fixed SK skeleton.
- limbs.armLen = 0.86 — fixed SK skeleton.
- limbs.width = 0.06 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.06 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: darker green chest stripe

## blind3_felix

### LOOKS
- key: MAPPED — blind3_felix.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#2e2429": MAPPED — hair.colour = "dark"; hair.js COLOURS
- hairStyle = "bob": MAPPED — hair.style = "lobe"; hair style conversion table
- hat = "headscarf": MAPPED — hat.kind = "headscarf"; hat painter conversion table
- hatCol = "#d23a2e": JSON — hat.crown = "#d23a2e"
- outfit = "vest": MAPPED — jumper or vest layer; torso.outfit.layers: ["jumper","placket"]
- main = "#2f55a8": MAPPED — torso.outfit.layers[0].color = "#2f55a8"; outer garment for kit outfit
- second = "#f4ead6": DEFAULT — kit standard shirt cream; no under-garment layer
- accent = "#d8b040": DEFAULT — kit standard gold trim; no trim colour in spec
- pants = "#2f55a8": JSON — torso.outfit.trousers = "#2f55a8"
- wide = 0.62: JSON — torso.body.W = 0.62

### SHAPES
- key: MAPPED — blind3_felix.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — blind3_felix.json file stem
- id = "blind3_felix": MAPPED — blind3_felix.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['blind3_felix'], SHAPES['blind3_felix']": MAPPED — catalog code-reference template + file stem
- role = "blind3: 'Felix, a tall skinny young jogger with a red headscarf tied as a headba": PROSE — _doc first clause (max 80 chars): "blind3: 'Felix, a tall skinny young jogger with a red headscarf tied as a headba"
- age = "young": PROSE — _doc age phrase: "young"
- costume = "headscarf #d23a2e, jumper, placket, trousers": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["jumper","placket"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "slim": PROSE — _doc build word: "Slim"; torso.body.build = "slim"

### Losses, review and stage handoff
- _doc = "blind3: 'Felix, a tall skinny young jogger with a red headscarf tied as a headband and a blue tracksuit.' Slim W .62, tall legs 1.45; red headscarf (closest hat kind to a headband); short dark hair under it; blue tracksuit = blue jumper with white vstripes pattern + zip placket + blue trousers; owned colour = red on blue." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 1 — rig-driven expressions.
- face.browThick = 1.35 — rig-driven expressions.
- face.mouthWidth = 1 — rig-driven expressions.
- hair.seed = 2 — no specified Look/Shape conversion; review source detail.
- hat.dots = false — no specified Look/Shape conversion; review source detail.
- hat.knot = "back" — no specified Look/Shape conversion; review source detail.
- torso.body.build = "slim" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.95 — fixed SK skeleton.
- torso.outfit.layers[0].t = "jumper" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckW = 0.3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckD = 0.06 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "placket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].x = 0 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].to = 0.95 — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.45 — fixed SK skeleton.
- limbs.armLen = 0.98 — fixed SK skeleton.
- limbs.width = 0.056 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.058 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: white vstripes pattern

## blind3_nora

### LOOKS
- key: MAPPED — blind3_nora.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#f2ece5": MAPPED — hair.colour = "white"; hair.js COLOURS
- hairStyle = "bun": MAPPED — hair.style = "bun"; hair style conversion table
- outfit = "dress": MAPPED — no torso.outfit.trousers or trousers layer; torso.outfit.layers: ["blouse","jacket","pocket"]
- main = "#7a4a9e": MAPPED — torso.outfit.layers[1].color = "#7a4a9e"; outer garment for kit outfit
- second = "#f4eeec": MAPPED — torso.outfit.layers[0].color = "#f4eeec"; shirt/blouse layer
- accent = "#3f2552": MAPPED — torso.outfit.layers[1].buttonColor = "#3f2552"; torso trim priority
- pants = "#634e46": DEFAULT — HAND52["blind3_nora"].pants = "#634e46"
- wide = 0.78: JSON — torso.body.W = 0.78

### SHAPES
- key: MAPPED — blind3_nora.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — blind3_nora.json file stem
- id = "blind3_nora": MAPPED — blind3_nora.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['blind3_nora'], SHAPES['blind3_nora']": MAPPED — catalog code-reference template + file stem
- role = "blind3: 'Nora, a small elderly lady with a white bun, a purple cardigan and a lo": PROSE — _doc first clause (max 80 chars): "blind3: 'Nora, a small elderly lady with a white bun, a purple cardigan and a lo"
- age = "elderly": PROSE — _doc age phrase: "elderly"
- costume = "blouse, jacket, pocket": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["blouse","jacket","pocket"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "medium": PROSE — _doc build word: "Medium"; torso.body.build = "medium"

### Losses, review and stage handoff
- hat.kind = "none": omit hat.
- _doc = "blind3: 'Nora, a small elderly lady with a white bun, a purple cardigan and a long green skirt, with a paper bag of breadcrumbs.' Medium W .78, short legs 1.12; white bun; white blouse + purple cardigan (jacket, no lapels, 4 buttons) + long green A-line skirt; owned colour = purple." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 0.98 — rig-driven expressions.
- face.browThick = 1.35 — rig-driven expressions.
- face.mouthWidth = 0.9 — rig-driven expressions.
- hair.seed = 4 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "medium" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.92 — fixed SK skeleton.
- torso.outfit.layers[0].t = "blouse" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].collar = "round" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "jacket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].lapels = false — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].buttons = 4 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].tip = 0.45 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].openW = 0.38 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "pocket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].x = 0.5 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].y = 0.3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].w = 0.24 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].h = 0.05 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].color = "#5e3680" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.color = "#3f7a4a" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.length = "ankle" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.shape = "aline" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.flare = 1.3 — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.12 — fixed SK skeleton.
- limbs.armLen = 0.92 — fixed SK skeleton.
- limbs.width = 0.056 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.058 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: GAP: _doc says “long green A-line skirt”; no skirt swatch.

## blind3_okafor

### LOOKS
- key: MAPPED — blind3_okafor.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#262027": MAPPED — hair.colour = "black"; hair.js COLOURS
- hairStyle = "bob": MAPPED — hair.style = "lobe"; hair style conversion table
- hat = "cap": MAPPED — hat.kind = "flatcap"; hat painter conversion table
- hatCol = "#8a8a90": JSON — hat.crown = "#8a8a90"
- hatBand = "#5e5e66": JSON — hat.band = "#5e5e66"
- outfit = "suit": MAPPED — jacket or coat layer; torso.outfit.layers: ["jacket","belt","pocket"]
- main = "#3d6e48": MAPPED — torso.outfit.layers[0].color = "#3d6e48"; outer garment for kit outfit
- second = "#f4ead6": DEFAULT — kit standard shirt cream; no under-garment layer
- accent = "#c9a24a": MAPPED — torso.outfit.layers[0].buttonColor = "#c9a24a"; torso trim priority
- pants = "#2c4a33": JSON — torso.outfit.trousers = "#2c4a33"
- wide = 0.96: JSON — torso.body.W = 0.96
- beard = "full": JSON — facialHair.kind = "full"

### SHAPES
- key: MAPPED — blind3_okafor.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — blind3_okafor.json file stem
- id = "blind3_okafor": MAPPED — blind3_okafor.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['blind3_okafor'], SHAPES['blind3_okafor']": MAPPED — catalog code-reference template + file stem
- role = "blind3: 'Mr Okafor, a stout park keeper with a grey flat cap, a full black beard": PROSE — _doc first clause (max 80 chars): "blind3: 'Mr Okafor, a stout park keeper with a grey flat cap, a full black beard"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "flatcap #8a8a90, jacket, belt, pocket, trousers, beard": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["jacket","belt","pocket"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "stout": PROSE — _doc build word: "stout"; torso.body.build = "stout"

### Losses, review and stage handoff
- Cap painter ignores hatBand; peak uses hatCol.
- Dropped facialHair.colour = "black" (beard.js BEARD_COLOURS: #262027); Look has no independent beard colour.
- _doc = "blind3: 'Mr Okafor, a stout park keeper with a grey flat cap, a full black beard and a dark green uniform, carrying a broom.' Stout W .96, legs 1.15; grey flatcap; full black beard scale .7; lobe hair under the cap; dark green uniform jacket (gold buttons, belt, pockets) + dark green trousers. (A first try with shirt + belt h .06 + flap pockets turned the whole torso near-black: see lab/blind3/LOG.md.)" — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 0.97 — rig-driven expressions.
- face.browThick = 1.4 — rig-driven expressions.
- face.mouthSize = 1.05 — rig-driven expressions.
- hair.seed = 3 — no specified Look/Shape conversion; review source detail.
- facialHair.scale = 0.7 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "stout" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.95 — fixed SK skeleton.
- torso.outfit.layers[0].t = "jacket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].lapels = false — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].buttons = 4 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].tip = 0.42 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].openW = 0.2 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "belt" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].y = 0.22 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].color = "#3a2a22" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].buckle = "#c9a24a" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "pocket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].x = -0.5 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].y = 0.62 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].w = 0.24 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].h = 0.05 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].color = "#2f5a3a" — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.15 — fixed SK skeleton.
- limbs.armLen = 0.95 — fixed SK skeleton.
- limbs.width = 0.062 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.062 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: gold buttons

## blind4_rosa

### LOOKS
- key: MAPPED — blind4_rosa.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#807872": MAPPED — hair.colour = "grey"; hair.js COLOURS
- hairStyle = "wave": MAPPED — hair.style = "curly"; hair style conversion table
- outfit = "dress": MAPPED — no torso.outfit.trousers or trousers layer; torso.outfit.layers: ["blouse","apron","pocket"]
- main = "#f0c93c": MAPPED — torso.outfit.layers[0].color = "#f0c93c"; first torso layer
- second = "#f0c93c": MAPPED — torso.outfit.layers[0].color = "#f0c93c"; shirt/blouse layer
- accent = "#d8b040": DEFAULT — kit standard gold trim; no trim colour in spec
- apron = true: MAPPED — apron torso layer present
- apronCol = "#cf3b32": MAPPED — torso.outfit.layers[1].color = "#cf3b32"; apron layer colour
- pants = "#f0c93c": DEFAULT — HAND52["blind4_rosa"].pants = "#f0c93c"
- wide = 0.96: JSON — torso.body.W = 0.96
- glasses = true: MAPPED — glasses.kind = "round"; presence only; one kit glasses painter

### SHAPES
- key: MAPPED — blind4_rosa.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — blind4_rosa.json file stem
- id = "blind4_rosa": MAPPED — blind4_rosa.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['blind4_rosa'], SHAPES['blind4_rosa']": MAPPED — catalog code-reference template + file stem
- role = "blind4: 'Rosa, a plump grandmother with grey curly hair, round glasses, and a re": PROSE — _doc first clause (max 80 chars): "blind4: 'Rosa, a plump grandmother with grey curly hair, round glasses, and a re"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "blouse, apron, pocket, round": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["blouse","apron","pocket"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "plump stout": PROSE — _doc build word: "plump"; torso.body.build = "stout"

### Losses, review and stage handoff
- hat.kind = "none": omit hat.
- Glasses kind "round" reduced to presence.
- _doc = "blind4: 'Rosa, a plump grandmother with grey curly hair, round glasses, and a red apron over a yellow dress.' Stout W .96, short legs 1.15; curly grey hair, round glasses; dress = yellow blouse + yellow knee skirt; red bib apron with a pocket; no hat." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 0.98 — rig-driven expressions.
- face.browThick = 1.35 — rig-driven expressions.
- face.mouthWidth = 0.95 — rig-driven expressions.
- hair.seed = 5 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "stout" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.92 — fixed SK skeleton.
- torso.outfit.layers[0].t = "blouse" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].collar = "round" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "apron" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].bib = 0.6 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].width = 0.66 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].bibW = 0.48 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].waist = 0.18 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].to = 0.8 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "pocket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].x = 0 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].y = 0.3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].w = 0.26 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].h = 0.1 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].color = "#a82c25" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.color = "#f0c93c" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.length = "knee" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.shape = "aline" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.flare = 1.3 — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.15 — fixed SK skeleton.
- limbs.armLen = 0.92 — fixed SK skeleton.
- limbs.width = 0.06 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.062 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.

## blind4_sam

### LOOKS
- key: MAPPED — blind4_sam.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#262027": MAPPED — hair.colour = "black"; hair.js COLOURS
- hairStyle = "part": MAPPED — hair.style = "short"; hair style conversion table
- outfit = "vest": MAPPED — jumper or vest layer; torso.outfit.layers: ["jumper"]
- main = "#7a4fa8": MAPPED — torso.outfit.layers[0].color = "#7a4fa8"; outer garment for kit outfit
- second = "#f4ead6": DEFAULT — kit standard shirt cream; no under-garment layer
- accent = "#d8b040": DEFAULT — kit standard gold trim; no trim colour in spec
- pants = "#8b8d92": JSON — torso.outfit.trousers = "#8b8d92"
- wide = 0.62: JSON — torso.body.W = 0.62

### SHAPES
- key: MAPPED — blind4_sam.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — blind4_sam.json file stem
- id = "blind4_sam": MAPPED — blind4_sam.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['blind4_sam'], SHAPES['blind4_sam']": MAPPED — catalog code-reference template + file stem
- role = "blind4: 'Sam, a lanky teenage boy with messy black hair, a purple jumper and gre": PROSE — _doc first clause (max 80 chars): "blind4: 'Sam, a lanky teenage boy with messy black hair, a purple jumper and gre"
- age = "teen": PROSE — _doc age phrase: "teen"
- costume = "jumper, trousers": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["jumper"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "slim": PROSE — _doc build word: "Slim"; torso.body.build = "slim"

### Losses, review and stage handoff
- hat.kind = "none": omit hat.
- _doc = "blind4: 'Sam, a lanky teenage boy with messy black hair, a purple jumper and grey shorts.' Slim W .62, long teen legs 1.36 / arms .94 (lanky); short black hair, messy = seed + front tuft; purple jumper with a darker neck stripe; grey trousers colour = the shorts; no hat." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 1.02 — rig-driven expressions.
- face.browThick = 1.35 — rig-driven expressions.
- face.mouthSize = 1.05 — rig-driven expressions.
- face.mouthWidth = 1 — rig-driven expressions.
- hair.seed = 9 — no specified Look/Shape conversion; review source detail.
- hair.front = 0.5 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "slim" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.9 — fixed SK skeleton.
- torso.outfit.layers[0].t = "jumper" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckW = 0.32 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckD = 0.08 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.type = "stripes" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.color = "#5e3a86" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.from = 0.48 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.to = 0.58 — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.36 — fixed SK skeleton.
- limbs.armLen = 0.94 — fixed SK skeleton.
- limbs.width = 0.056 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.058 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: darker neck stripe

## blind5_lena

### LOOKS
- key: MAPPED — blind5_lena.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#262027": MAPPED — hair.colour = "black"; hair.js COLOURS
- hairStyle = "ponytail": MAPPED — hair.style = "ponytail"; hair style conversion table
- outfit = "suit": MAPPED — jacket or coat layer; torso.outfit.layers: ["blouse","coat","belt"]
- main = "#c23a36": MAPPED — torso.outfit.layers[1].color = "#c23a36"; outer garment for kit outfit
- second = "#f4f1ec": MAPPED — torso.outfit.layers[0].color = "#f4f1ec"; shirt/blouse layer
- accent = "#5a1a1a": MAPPED — torso.outfit.layers[1].buttonColor = "#5a1a1a"; torso trim priority
- pants = "#2e2c34": JSON — torso.outfit.trousers = "#2e2c34"
- wide = 0.66: JSON — torso.body.W = 0.66

### SHAPES
- key: MAPPED — blind5_lena.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — blind5_lena.json file stem
- id = "blind5_lena": MAPPED — blind5_lena.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['blind5_lena'], SHAPES['blind5_lena']": MAPPED — catalog code-reference template + file stem
- role = "blind5: 'Lena, a tall woman with long black hair in a ponytail, sunglasses and a": PROSE — _doc first clause (max 80 chars): "blind5: 'Lena, a tall woman with long black hair in a ponytail, sunglasses and a"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "blouse, coat, belt, trousers": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["blouse","coat","belt"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "slim": PROSE — _doc build word: "Slim"; torso.body.build = "slim"

### Losses, review and stage handoff
- hat.kind = "none": omit hat.
- _doc = "blind5: 'Lena, a tall woman with long black hair in a ponytail, sunglasses and a red coat.' Slim W .66, tall legs 1.44; black ponytail; no hat; red coat (owned colour) over a white blouse, belt; black jeans. Sunglasses are NOT in the spec (spec glasses can't come off and 'sun' hides the eyes): they are a film prop she holds at her eyes and lowers (films/blind5/props/shades.js)." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 1 — rig-driven expressions.
- face.mouthWidth = 0.92 — rig-driven expressions.
- face.browThick = 1.35 — rig-driven expressions.
- hair.seed = 4 — no specified Look/Shape conversion; review source detail.
- hair.length = 0.75 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "slim" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.95 — fixed SK skeleton.
- torso.outfit.layers[0].t = "blouse" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].collar = "round" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "coat" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].buttons = 4 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].tip = 0.45 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].openW = 0.3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "belt" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].y = 0.42 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].h = 0.06 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].color = "#7a2222" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].buckle = "#e3c25a" — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.44 — fixed SK skeleton.
- limbs.armLen = 0.96 — fixed SK skeleton.
- limbs.width = 0.056 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.058 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.

## blind5_mo

### LOOKS
- key: MAPPED — blind5_mo.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#b0582c": MAPPED — hair.colour = "ginger"; hair.js COLOURS
- hairStyle = "bob": MAPPED — hair.style = "lobe"; hair style conversion table
- hat = "cap": MAPPED — hat.kind = "ballcap"; hat painter conversion table
- hatCol = "#2f5fb3": JSON — hat.crown = "#2f5fb3"
- hatBand = "#24488a": JSON — hat.bill = "#24488a"
- outfit = "suit": MAPPED — jacket or coat layer; torso.outfit.layers: ["shirt","jacket","pocket"]
- main = "#8a5a36": MAPPED — torso.outfit.layers[1].color = "#8a5a36"; outer garment for kit outfit
- second = "#e9e2d2": MAPPED — torso.outfit.layers[0].color = "#e9e2d2"; shirt/blouse layer
- accent = "#3a2a22": MAPPED — torso.outfit.layers[1].buttonColor = "#3a2a22"; torso trim priority
- pants = "#33313a": JSON — torso.outfit.trousers = "#33313a"
- wide = 0.95: JSON — torso.body.W = 0.95
- beard = "full": JSON — facialHair.kind = "full"

### SHAPES
- key: MAPPED — blind5_mo.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — blind5_mo.json file stem
- id = "blind5_mo": MAPPED — blind5_mo.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['blind5_mo'], SHAPES['blind5_mo']": MAPPED — catalog code-reference template + file stem
- role = "blind5: 'Mo, a short stout delivery man with a ginger beard, a blue ball cap and": PROSE — _doc first clause (max 80 chars): "blind5: 'Mo, a short stout delivery man with a ginger beard, a blue ball cap and"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "ballcap #2f5fb3, shirt, jacket, pocket, trousers, beard": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["shirt","jacket","pocket"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "stout": PROSE — _doc build word: "stout"; torso.body.build = "stout"

### Losses, review and stage handoff
- Cap painter ignores hatBand; peak uses hatCol.
- Dropped facialHair.colour = "ginger" (beard.js BEARD_COLOURS: #b0582c); Look has no independent beard colour.
- _doc = "blind5: 'Mo, a short stout delivery man with a ginger beard, a blue ball cap and a brown jacket, carrying a parcel.' Stout W .95, short legs 1.12; blue ballcap (owned colour); lobe ginger hair under the cap; full ginger beard scale .7; brown jacket (no lapels, buttons, chest pocket) over a pale shirt; dark trousers." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 0.98 — rig-driven expressions.
- face.browThick = 1.4 — rig-driven expressions.
- face.mouthSize = 1.05 — rig-driven expressions.
- hair.seed = 5 — no specified Look/Shape conversion; review source detail.
- facialHair.scale = 0.7 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "stout" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.95 — fixed SK skeleton.
- torso.outfit.layers[0].t = "shirt" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].collar = "point" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "jacket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].lapels = false — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].buttons = 3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].tip = 0.42 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].openW = 0.24 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "pocket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].x = -0.5 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].y = 0.66 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].w = 0.24 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].h = 0.06 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].color = "#6e4528" — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.12 — fixed SK skeleton.
- limbs.armLen = 0.95 — fixed SK skeleton.
- limbs.width = 0.062 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.062 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.

## blind6_bea

### LOOKS
- key: MAPPED — blind6_bea.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#b9a0d8": JSON — hair.colour = "#b9a0d8"
- hairStyle = "bun": MAPPED — hair.style = "bun"; hair style conversion table
- outfit = "dress": MAPPED — no torso.outfit.trousers or trousers layer; torso.outfit.layers: ["blouse","jacket","pocket"]
- main = "#4f8a4a": MAPPED — torso.outfit.layers[1].color = "#4f8a4a"; outer garment for kit outfit
- second = "#f4eeec": MAPPED — torso.outfit.layers[0].color = "#f4eeec"; shirt/blouse layer
- accent = "#2c5228": MAPPED — torso.outfit.layers[1].buttonColor = "#2c5228"; torso trim priority
- pants = "#634e46": DEFAULT — HAND52["blind6_bea"].pants = "#634e46"
- wide = 0.62: JSON — torso.body.W = 0.62
- glasses = true: MAPPED — glasses.kind = "square"; presence only; one kit glasses painter

### SHAPES
- key: MAPPED — blind6_bea.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — blind6_bea.json file stem
- id = "blind6_bea": MAPPED — blind6_bea.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['blind6_bea'], SHAPES['blind6_bea']": MAPPED — catalog code-reference template + file stem
- role = "blind6: 'Bea, a skinny old lady with a lilac bun, cat-eye glasses and a green ca": PROSE — _doc first clause (max 80 chars): "blind6: 'Bea, a skinny old lady with a lilac bun, cat-eye glasses and a green ca"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "blouse, jacket, pocket, square": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["blouse","jacket","pocket"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "slim": PROSE — _doc build word: "slim"; torso.body.build = "slim"

### Losses, review and stage handoff
- hat.kind = "none": omit hat.
- Glasses kind "square" reduced to presence.
- _doc = "blind6: 'Bea, a skinny old lady with a lilac bun, cat-eye glasses and a green cardigan, carrying a handbag.' From blind3_nora: slim W .62, legs 1.36; lilac bun; cat-eye = square frames in a plum colour (no cat-eye kind); white blouse + green cardigan (jacket, no lapels, 4 buttons) + plum ankle skirt; owned colour = green. Handbag = a film prop (bag)." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 0.98 — rig-driven expressions.
- face.browThick = 1.35 — rig-driven expressions.
- face.mouthWidth = 0.88 — rig-driven expressions.
- hair.seed = 4 — no specified Look/Shape conversion; review source detail.
- glasses.colour = "#6a2f5e" — no specified Look/Shape conversion; review source detail.
- torso.body.build = "slim" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.93 — fixed SK skeleton.
- torso.outfit.layers[0].t = "blouse" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].collar = "round" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "jacket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].lapels = false — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].buttons = 4 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].tip = 0.45 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].openW = 0.36 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "pocket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].x = 0.5 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].y = 0.3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].w = 0.22 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].h = 0.05 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].color = "#3c6c38" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.color = "#5e3b63" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.length = "ankle" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.shape = "aline" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.flare = 1.25 — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.36 — fixed SK skeleton.
- limbs.armLen = 0.94 — fixed SK skeleton.
- limbs.width = 0.054 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.056 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: plum glasses frames
- HAND52: GAP: _doc says “plum ankle skirt”; no skirt swatch.

## blind6_otto

### LOOKS
- key: MAPPED — blind6_otto.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#262027": MAPPED — hair.colour = "black"; hair.js COLOURS
- hairStyle = "part": MAPPED — hair.style = "short"; hair style conversion table
- hat = "chef": MAPPED — hat.kind = "chef"; hat painter conversion table
- hatCol = "#f4f0ec": PROSE — HAND52["blind6_otto"].hatCol = "#f4f0ec"
- outfit = "vest": MAPPED — jumper or vest layer; torso.outfit.layers: ["jumper","buttons","buttons","apron"]
- main = "#f6f2ee": MAPPED — torso.outfit.layers[0].color = "#f6f2ee"; outer garment for kit outfit
- second = "#f4ead6": DEFAULT — kit standard shirt cream; no under-garment layer
- accent = "#c9c3bc": MAPPED — torso.outfit.layers[1].color = "#c9c3bc"; torso trim priority
- apron = true: MAPPED — apron torso layer present
- apronCol = "#c8423a": MAPPED — torso.outfit.layers[3].color = "#c8423a"; apron layer colour
- apronStripes = "#f4eee6": MAPPED — torso.outfit.layers[3].pattern.color = "#f4eee6"; apron pattern colour
- pants = "#3b3a44": JSON — torso.outfit.trousers = "#3b3a44"
- wide = 0.98: JSON — torso.body.W = 0.98
- mustache = true: MAPPED — facialHair.kind = "handlebar"; single kit mustache painter

### SHAPES
- key: MAPPED — blind6_otto.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — blind6_otto.json file stem
- id = "blind6_otto": MAPPED — blind6_otto.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['blind6_otto'], SHAPES['blind6_otto']": MAPPED — catalog code-reference template + file stem
- role = "blind6: 'Otto, a big round chef with a black curly moustache, a white chef's hat": PROSE — _doc first clause (max 80 chars): "blind6: 'Otto, a big round chef with a black curly moustache, a white chef's hat"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "chef #f4f0ec, jumper, buttons, buttons, apron, trousers, mustache": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["jumper","buttons","buttons","apron"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "stout": PROSE — _doc build word: "stout"; torso.body.build = "stout"

### Losses, review and stage handoff
- Facial-hair kind "handlebar" reduced to mustache presence.
- Dropped facialHair.colour = "black" (beard.js BEARD_COLOURS: #262027); Look has no independent beard colour.
- _doc = "blind6: 'Otto, a big round chef with a black curly moustache, a white chef's hat and a striped apron.' From specs/chef.json: stout W .98, short legs 1.12; white chef jacket (jumper + 2 button rows); striped apron (red/white stripes, the one pattern); black handlebar moustache (curly ends), short black hair under the toque; owned colour = the red of the apron." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 0.98 — rig-driven expressions.
- face.browThick = 1.4 — rig-driven expressions.
- face.mouthSize = 1.05 — rig-driven expressions.
- hair.seed = 3 — no specified Look/Shape conversion; review source detail.
- hat.height = 0.55 — no specified Look/Shape conversion; review source detail.
- hat.puff = 0.11 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "stout" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.95 — fixed SK skeleton.
- torso.outfit.layers[0].t = "jumper" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckW = 0.36 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckD = 0.08 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "buttons" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].n = 2 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].from = 0.86 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].to = 0.76 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].x = -0.3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].r = 0.03 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "buttons" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].n = 2 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].from = 0.86 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].to = 0.76 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].x = 0.3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].r = 0.03 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].color = "#c9c3bc" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[3].t = "apron" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[3].pattern.type = "vstripes" — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.12 — fixed SK skeleton.
- limbs.armLen = 0.94 — fixed SK skeleton.
- limbs.width = 0.064 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.064 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: red/white apron stripes

## blind_dot

### LOOKS
- key: MAPPED — blind_dot.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#7c4628": MAPPED — hair.colour = "red"; hair.js COLOURS
- hairStyle = "wave": MAPPED — hair.style = "curly"; hair style conversion table
- outfit = "dress": MAPPED — no torso.outfit.trousers or trousers layer; torso.outfit.layers: ["blouse","belt"]
- main = "#2f9e98": MAPPED — torso.outfit.layers[0].color = "#2f9e98"; first torso layer
- second = "#2f9e98": MAPPED — torso.outfit.layers[0].color = "#2f9e98"; shirt/blouse layer
- accent = "#f2e6c8": MAPPED — torso.outfit.layers[1].buckle = "#f2e6c8"; torso trim priority
- pants = "#634e46": DEFAULT — HAND52["blind_dot"].pants = "#634e46"
- wide = 0.96: JSON — torso.body.W = 0.96
- glasses = true: MAPPED — glasses.kind = "sun"; presence only; one kit glasses painter

### SHAPES
- key: MAPPED — blind_dot.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — blind_dot.json file stem
- id = "blind_dot": MAPPED — blind_dot.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['blind_dot'], SHAPES['blind_dot']": MAPPED — catalog code-reference template + file stem
- role = "Dot, a short round tourist woman with curly red hair, round sunglasses, a flower": PROSE — _doc first clause (max 80 chars): "Dot, a short round tourist woman with curly red hair, round sunglasses, a flower"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "blouse, belt, sun": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["blouse","belt"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "stout": PROSE — _doc build word: "Stout"; torso.body.build = "stout"

### Losses, review and stage handoff
- hat.kind = "none": omit hat.
- Glasses kind "sun" reduced to presence.
- _doc = "Dot, a short round tourist woman with curly red hair, round sunglasses, a flowery dress and a camera (blind1). Stout W .96, short legs 1.12; curly red hair, no hat; sun glasses; dress = teal blouse + knee bell skirt with pink dots (flowery = dots). The camera is a film prop." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 1.05 — rig-driven expressions.
- face.mouthWidth = 1.05 — rig-driven expressions.
- face.mouthSize = 1.05 — rig-driven expressions.
- hair.seed = 6 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "stout" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.94 — fixed SK skeleton.
- torso.outfit.layers[0].t = "blouse" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].collar = "round" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].placket = false — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.type = "dots" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.color = "#f4a6c0" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "belt" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].y = 0.14 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].h = 0.035 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].color = "#f2e6c8" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.color = "#2f9e98" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.length = "knee" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.shape = "bell" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.flare = 1.35 — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.pleats = 0 — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.pattern.type = "dots" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.pattern.color = "#f4a6c0" — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.12 — fixed SK skeleton.
- limbs.armLen = 0.92 — fixed SK skeleton.
- limbs.width = 0.062 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.062 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: pink skirt dots
- HAND52: GAP: _doc names a teal blouse and pink skirt dots, not the skirt ground.

## blind_gus

### LOOKS
- key: MAPPED — blind_gus.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#807872": MAPPED — hair.colour = "grey"; hair.js COLOURS
- hairStyle = "bob": MAPPED — hair.style = "lobe"; hair style conversion table
- hat = "beanie": MAPPED — hat.kind = "beanie"; hat painter conversion table
- hatCol = "#2f4566": JSON — hat.crown = "#2f4566"
- hatBand = "#26385a": JSON — hat.cuff = "#26385a"
- outfit = "suit": MAPPED — jacket or coat layer; torso.outfit.layers: ["jumper","coat","pocket"]
- main = "#e6be36": MAPPED — torso.outfit.layers[1].color = "#e6be36"; outer garment for kit outfit
- second = "#f4ead6": DEFAULT — kit standard shirt cream; no under-garment layer
- accent = "#8a6a1a": MAPPED — torso.outfit.layers[1].buttonColor = "#8a6a1a"; torso trim priority
- pants = "#3d4250": JSON — torso.outfit.trousers = "#3d4250"
- wide = 0.66: JSON — torso.body.W = 0.66
- beard = "full": JSON — facialHair.kind = "full"

### SHAPES
- key: MAPPED — blind_gus.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — blind_gus.json file stem
- id = "blind_gus": MAPPED — blind_gus.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['blind_gus'], SHAPES['blind_gus']": MAPPED — catalog code-reference template + file stem
- role = "Gus, a lanky old fisherman with a grey beard, a yellow raincoat and a beanie (bl": PROSE — _doc first clause (max 80 chars): "Gus, a lanky old fisherman with a grey beard, a yellow raincoat and a beanie (bl"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "beanie #2f4566, jumper, coat, pocket, trousers, beard": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["jumper","coat","pocket"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "slim": PROSE — _doc build word: "Slim"; torso.body.build = "slim"

### Losses, review and stage handoff
- Dropped facialHair.colour = "grey" (beard.js BEARD_COLOURS: #d7cec6); Look has no independent beard colour.
- _doc = "Gus, a lanky old fisherman with a grey beard, a yellow raincoat and a beanie (blind1). Slim W .64, tall legs 1.44; navy beanie with cuff; grey lobe hair under the hat; full grey beard .8; yellow raincoat over a navy jumper." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 0.92 — rig-driven expressions.
- face.browThick = 1.3 — rig-driven expressions.
- face.mouthWidth = 0.95 — rig-driven expressions.
- hair.seed = 3 — no specified Look/Shape conversion; review source detail.
- facialHair.scale = 0.66 — no specified Look/Shape conversion; review source detail.
- hat.mount.y = 0.19 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "slim" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.98 — fixed SK skeleton.
- torso.outfit.layers[0].t = "jumper" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].color = "#2f4566" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckW = 0.3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckD = 0.06 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "coat" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].tip = 0.45 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].openW = 0.32 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].buttons = 3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "pocket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].x = 0.5 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].y = 0.22 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].w = 0.22 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].h = 0.12 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].color = "#d4ab2a" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].flap = true — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.44 — fixed SK skeleton.
- limbs.armLen = 0.98 — fixed SK skeleton.
- limbs.width = 0.056 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.058 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.

## boss

### LOOKS
- key: MAPPED — boss.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#5e565c": JSON — head.hairDark = "#5e565c"
- hairStyle = "part": DEFAULT — legacy/absent hair.style; documented part fallback
- hat = "fedora": MAPPED — hat.kind = "bowler"; hat painter conversion table
- hatCol = "#776c7a": PROSE — HAND52["boss"].hatCol = "#776c7a"
- hatBand = "#1e1823": PROSE — HAND52["boss"].hatBand = "#1e1823"
- outfit = "vest": PROSE — HAND52["boss"].outfit = "vest"
- main = "#b98d24": PROSE — HAND52["boss"].main = "#b98d24"
- second = "#f7f2f3": PROSE — HAND52["boss"].second = "#f7f2f3"
- accent = "#ecd17c": PROSE — HAND52["boss"].accent = "#ecd17c"
- pants = "#392734": PROSE — HAND52["boss"].pants = "#392734"

### SHAPES
- key: MAPPED — boss.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — boss.json file stem
- id = "boss": MAPPED — boss.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['boss'], SHAPES['boss']": MAPPED — catalog code-reference template + file stem
- role = "The Boss": PROSE — _doc first clause (max 80 chars): "The Boss"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "bowler #776c7a": MAPPED — hat.kind + hatCol, no layers: [], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "round ball head": DEFAULT — no build word or structured body build; kit round ball head

### Losses, review and stage handoff
- _doc = "The Boss. Head, face, bowler by the head/face/hat agent 2026-11-03 (tracks/boss/head.json face.json cap.json). Body by the body builder 2026-11-03: torso outfit 'boss' (src/torso.js buildBoss: egg body, mustard vest, shirt V, bow tie, 5 gold buttons, 3 welt pockets, gold chain), limbs width .064 handR .064, prop cane (src/props/cane.js). Tracks: tracks/boss/*.json (torso.json limbs.json props.json written by tools/bossbody_track.py)." — design intent; review detailing and neutral shape against render.
- head.hairLit = "#8a838a" — kit shades hair.
- head.hairHi = "#b0aab0" — kit shades hair.
- head.hairRim = "#8a838a" — kit shades hair.
- head.litDir[0] = -0.2 — kit shades hair.
- head.litDir[1] = 0.3 — kit shades hair.
- head.litDir[2] = 0.93 — kit shades hair.
- face = {} — rig-driven expressions.
- backHair.color = "#5e565c" — derived from hair and hairStyle.
- backHair.back = 92 — derived from hair and hairStyle.
- torso.outfit = "boss" — no specified Look/Shape conversion; review source detail.
- limbs.width = 0.064 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.064 — fixed LIMB_W / hand geometry.
- props[0].kind = "cane" — stage-author handoff; not a Look field.
- props[0].length = 2 — stage-author handoff; not a Look field.
- props[1].kind = "purple" — stage-author handoff; not a Look field.
- props[2].kind = "steam" — stage-author handoff; not a Look field.
- hide = [] — no specified Look/Shape conversion; review source detail.

## bouncer

### LOOKS
- key: MAPPED — bouncer.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#2e2429": MAPPED — hair.colour = "dark"; hair.js COLOURS
- hairStyle = "bald": MAPPED — hair.style = "bald"; hair style conversion table
- outfit = "suit": MAPPED — jacket or coat layer; torso.outfit.layers: ["shirt","jacket","tie"]
- main = "#2f2a38": MAPPED — torso.outfit.layers[1].color = "#2f2a38"; outer garment for kit outfit
- second = "#f4eeec": MAPPED — torso.outfit.layers[0].color = "#f4eeec"; shirt/blouse layer
- accent = "#2f2a38": MAPPED — torso.outfit.layers[1].buttonColor = "#2f2a38"; torso trim priority
- pants = "#2a2530": JSON — torso.outfit.trousers = "#2a2530"
- wide = 1: JSON — torso.body.W = 1
- beard = "stubble": JSON — facialHair.kind = "stubble"

### SHAPES
- key: MAPPED — bouncer.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — bouncer.json file stem
- id = "bouncer": MAPPED — bouncer.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['bouncer'], SHAPES['bouncer']": MAPPED — catalog code-reference template + file stem
- role = "Sentence (agent S, 2026-11-04): 'A big bald bouncer with stubble, in a black sui": PROSE — _doc first clause (max 80 chars): "Sentence (agent S, 2026-11-04): 'A big bald bouncer with stubble, in a black sui"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "shirt, jacket, tie, trousers, beard": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["shirt","jacket","tie"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "stout": PROSE — _doc build word: "Stout"; torso.body.build = "stout"

### Losses, review and stage handoff
- hat.kind = "none": omit hat.
- Dropped facialHair.colour = "dark" (beard.js BEARD_COLOURS: #2e2429); Look has no independent beard colour.
- _doc = "Sentence (agent S, 2026-11-04): 'A big bald bouncer with stubble, in a black suit with a white shirt and a thin black tie.' Stout W 1.0 H 1.0, legs 1.3, thick limbs; bald + stubble; dark suit kept lighter than the ink (#2c2733 lit, bible dark-outfit rule). ~2 min." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 0.9 — rig-driven expressions.
- face.browThick = 1.4 — rig-driven expressions.
- torso.body.build = "stout" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 1 — fixed SK skeleton.
- torso.outfit.layers[0].t = "shirt" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].collar = "point" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "jacket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].tip = 0.42 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].openW = 0.4 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].buttons = 1 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "tie" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].color = "#1e1a24" — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.3 — fixed SK skeleton.
- limbs.armLen = 1 — fixed SK skeleton.
- limbs.width = 0.068 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.068 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: #2c2733

## br_guy

### LOOKS
- key: MAPPED — br_guy.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#563727": MAPPED — hair.colour = "brown"; hair.js COLOURS
- hairStyle = "wave": MAPPED — hair.style = "messy"; hair style conversion table
- outfit = "suit": MAPPED — jacket or coat layer; torso.outfit.layers: ["shirt","jacket","pocket"]
- main = "#2c3a5c": MAPPED — torso.outfit.layers[1].color = "#2c3a5c"; outer garment for kit outfit
- second = "#9a3b2c": MAPPED — torso.outfit.layers[0].color = "#9a3b2c"; shirt/blouse layer
- accent = "#d8b040": DEFAULT — kit standard gold trim; no trim colour in spec
- pants = "#33303a": JSON — torso.outfit.trousers = "#33303a"
- wide = 0.82: JSON — torso.body.W = 0.82
- openShirt = true: PROSE — HAND52["br_guy"].openShirt = true
- beard = "stubble": JSON — facialHair.kind = "stubble"

### SHAPES
- key: MAPPED — br_guy.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — br_guy.json file stem
- id = "br_guy": MAPPED — br_guy.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['br_guy'], SHAPES['br_guy']": MAPPED — catalog code-reference template + file stem
- role = "backrooms (agent C, 2026-11-04): 'Cal, the guy Maya grabs by the collar: average": PROSE — _doc first clause (max 80 chars): "backrooms (agent C, 2026-11-04): 'Cal, the guy Maya grabs by the collar: average"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "shirt, jacket, pocket, trousers, beard": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["shirt","jacket","pocket"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "medium": PROSE — _doc build word: "Medium"; torso.body.build = "medium"

### Losses, review and stage handoff
- hat.kind = "none": omit hat.
- Dropped facialHair.colour = "dark" (beard.js BEARD_COLOURS: #2e2429); Look has no independent beard colour.
- _doc = "backrooms (agent C, 2026-11-04): 'Cal, the guy Maya grabs by the collar: average build, messy brown hair, a rust-red flannel shirt with a big pointed collar under an open navy work jacket with lapels, a dark backpack strap, dark trousers; unshaven after nine days.' Medium W .82 + band, legs 1.3; messy brown hair; the COLLAR reads twice (the shirt's point collar inside the jacket's lapels, collarW .55); owned colour rust red + navy; stubble." — design intent; review detailing and neutral shape against render.
- id = "br_guy" — identity comes from file stem.
- name = "Cal" — identity comes from file stem.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 1 — rig-driven expressions.
- face.browThick = 1.38 — rig-driven expressions.
- face.mouthSize = 1.05 — rig-driven expressions.
- hair.seed = 7 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "medium" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.93 — fixed SK skeleton.
- torso.body.band = 0.1 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].t = "shirt" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].collar = "point" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].collarW = 0.55 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].placket = true — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.type = "tartan" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.color = "#6e2a22" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.every = 0.2 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "jacket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].lapels = true — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].buttons = 0 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].tip = 0.3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].openW = 0.5 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].pattern.type = "speckle" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].pattern.color = "#243050" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "pocket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].x = -0.55 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].y = 0.3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].w = 0.24 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].h = 0.07 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].color = "#232f4c" — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.3 — fixed SK skeleton.
- limbs.armLen = 0.95 — fixed SK skeleton.
- limbs.width = 0.058 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.06 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: dark backpack strap

## br_lena

### LOOKS
- key: MAPPED — br_lena.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#b0582c": MAPPED — hair.colour = "ginger"; hair.js COLOURS
- hairStyle = "ponytail": PROSE — HAND52["br_lena"].hairStyle = "ponytail"
- outfit = "vest": MAPPED — jumper or vest layer; torso.outfit.layers: ["jumper","scarf"]
- main = "#a33a5e": MAPPED — torso.outfit.layers[0].color = "#a33a5e"; outer garment for kit outfit
- second = "#f4ead6": DEFAULT — kit standard shirt cream; no under-garment layer
- accent = "#2f3542": MAPPED — torso.outfit.layers[1].color = "#2f3542"; torso trim priority
- scarf = true: MAPPED — scarf torso layer present
- pants = "#3f5a86": JSON — torso.outfit.trousers = "#3f5a86"
- wide = 0.82: PROSE — HAND52["br_lena"].wide = 0.82

### SHAPES
- key: MAPPED — br_lena.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — br_lena.json file stem
- id = "br_lena": MAPPED — br_lena.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['br_lena'], SHAPES['br_lena']": MAPPED — catalog code-reference template + file stem
- role = "backrooms (agent C, 2026-11-04): 'Lena, the one who went missing on day two (fla": PROSE — _doc first clause (max 80 chars): "backrooms (agent C, 2026-11-04): 'Lena, the one who went missing on day two (fla"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "jumper, scarf, trousers": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["jumper","scarf"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "medium curvy": PROSE — _doc build word: "medium"; torso.body.build = "curvy"

### Losses, review and stage handoff
- hat.kind = "none": omit hat.
- _doc = "backrooms (agent C, 2026-11-04): 'Lena, the one who went missing on day two (flashback): medium build, a long ginger ponytail, a raspberry jumper with a darker stripe, dark jeans, a dark scarf.' Curvy pear torso (W ~.82) with a band so the jeans show, legs 1.3; ginger ponytail (Maya is a black bob); owned colour raspberry. Clean-ish: she was lost only two days." — design intent; review detailing and neutral shape against render.
- id = "br_lena" — identity comes from file stem.
- name = "Lena" — identity comes from file stem.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 1.02 — rig-driven expressions.
- face.browThick = 1.3 — rig-driven expressions.
- face.mouthWidth = 0.95 — rig-driven expressions.
- hair.style = "long" — no specified Look/Shape conversion; review source detail.
- hair.seed = 8 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "curvy" — no specified Look/Shape conversion; review source detail.
- torso.body.band = 0.1 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].t = "jumper" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckW = 0.34 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckD = 0.09 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.type = "stripes" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.color = "#842b4a" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.from = 0.5 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.to = 0.62 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "scarf" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].tail = 0.36 — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.3 — fixed SK skeleton.
- limbs.armLen = 0.93 — fixed SK skeleton.
- limbs.width = 0.056 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.058 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: darker jumper stripe

## br_maya

### LOOKS
- key: MAPPED — br_maya.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#262027": MAPPED — hair.colour = "black"; hair.js COLOURS
- hairStyle = "bun": MAPPED — hair.style = "bun"; hair style conversion table
- outfit = "suit": MAPPED — jacket or coat layer; torso.outfit.layers: ["shirt","coat","belt"]
- main = "#1f6e70": MAPPED — torso.outfit.layers[1].color = "#1f6e70"; outer garment for kit outfit
- second = "#3b3940": MAPPED — torso.outfit.layers[0].color = "#3b3940"; shirt/blouse layer
- accent = "#123f41": MAPPED — torso.outfit.layers[1].buttonColor = "#123f41"; torso trim priority
- pants = "#2a2830": JSON — torso.outfit.trousers = "#2a2830"
- wide = 0.64: JSON — torso.body.W = 0.64

### SHAPES
- key: MAPPED — br_maya.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — br_maya.json file stem
- id = "br_maya": MAPPED — br_maya.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['br_maya'], SHAPES['br_maya']": MAPPED — catalog code-reference template + file stem
- role = "backrooms (agent C, 2026-11-04): 'Maya, the calm one the film turns on: tall and": PROSE — _doc first clause (max 80 chars): "backrooms (agent C, 2026-11-04): 'Maya, the calm one the film turns on: tall and"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "shirt, coat, belt, trousers": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["shirt","coat","belt"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "slim": PROSE — _doc build word: "slim"; torso.body.build = "slim"

### Losses, review and stage handoff
- hat.kind = "none": omit hat.
- _doc = "backrooms (agent C, 2026-11-04): 'Maya, the calm one the film turns on: tall and slim, a sharp black bob, a long dark-teal coat buttoned to the neck over a charcoal top, black jeans; nine days lost, so the coat is dusty.' Slim W .64, tall legs 1.43 (the tallest woman: a narrow vertical silhouette); black bob = the helmet shape nobody else has; owned colour TEAL (cold, stands out on the yellow walls); no hat, no props. Face: big eyes + heavy brows (she acts with the stare: face key { eyes: 'stare', brow: 'down', mouth: 'tight' }, blink false all film, lab/cast/BR_EXPRESSIONS.md)." — design intent; review detailing and neutral shape against render.
- id = "br_maya" — identity comes from file stem.
- name = "Maya" — identity comes from file stem.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 1.02 — rig-driven expressions.
- face.browThick = 1.45 — rig-driven expressions.
- face.mouthWidth = 0.9 — rig-driven expressions.
- hair.seed = 3 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "slim" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.96 — fixed SK skeleton.
- torso.outfit.layers[0].t = "shirt" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].collar = "none" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "coat" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].lapels = false — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].buttons = 5 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].buttonGap = 0.08 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].tip = 0.86 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].openW = 0.16 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].pattern.type = "speckle" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].pattern.color = "#1a5c5e" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "belt" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].y = 0.36 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].h = 0.05 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].color = "#16494b" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].buckle = "#9aa3a3" — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.43 — fixed SK skeleton.
- limbs.armLen = 0.96 — fixed SK skeleton.
- limbs.width = 0.056 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.058 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.

## br_w1

### LOOKS
- key: MAPPED — br_w1.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#807872": MAPPED — hair.colour = "grey"; hair.js COLOURS
- hairStyle = "bald_sides": MAPPED — hair.style = "bald_sides"; hair style conversion table
- outfit = "suit": MAPPED — jacket or coat layer; torso.outfit.layers: ["shirt","coat","belt","pocket"]
- main = "#355a40": MAPPED — torso.outfit.layers[1].color = "#355a40"; outer garment for kit outfit
- second = "#bdb6ae": MAPPED — torso.outfit.layers[0].color = "#bdb6ae"; shirt/blouse layer
- accent = "#22382a": MAPPED — torso.outfit.layers[1].buttonColor = "#22382a"; torso trim priority
- pants = "#4a3a33": JSON — torso.outfit.trousers = "#4a3a33"
- wide = 0.99: JSON — torso.body.W = 0.99
- beard = "full": JSON — facialHair.kind = "full"

### SHAPES
- key: MAPPED — br_w1.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — br_w1.json file stem
- id = "br_w1": MAPPED — br_w1.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['br_w1'], SHAPES['br_w1']": MAPPED — catalog code-reference template + file stem
- role = "backrooms (agent C, 2026-11-04): 'Hank, a big older man: wide and heavy, bald on": PROSE — _doc first clause (max 80 chars): "backrooms (agent C, 2026-11-04): 'Hank, a big older man: wide and heavy, bald on"
- age = "old man": PROSE — _doc age phrase: "old man"
- costume = "shirt, coat, belt, pocket, trousers, beard": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["shirt","coat","belt","pocket"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "stout": PROSE — _doc build word: "Stout"; torso.body.build = "stout"

### Losses, review and stage handoff
- hat.kind = "none": omit hat.
- Dropped facialHair.colour = "grey" (beard.js BEARD_COLOURS: #d7cec6); Look has no independent beard colour.
- _doc = "backrooms (agent C, 2026-11-04): 'Hank, a big older man: wide and heavy, bald on top with grey sides, a grey full beard, a dirty forest-green work coat with a belt, brown trousers.' Stout W .99 (the widest), short legs 1.15; bald_sides grey + full beard = the old man; owned colour deep forest green." — design intent; review detailing and neutral shape against render.
- id = "br_w1" — identity comes from file stem.
- name = "Hank" — identity comes from file stem.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 0.98 — rig-driven expressions.
- face.browThick = 1.5 — rig-driven expressions.
- face.mouthSize = 1.05 — rig-driven expressions.
- hair.seed = 2 — no specified Look/Shape conversion; review source detail.
- facialHair.scale = 0.72 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "stout" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.97 — fixed SK skeleton.
- torso.outfit.layers[0].t = "shirt" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].collar = "point" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "coat" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].lapels = false — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].buttons = 3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].tip = 0.52 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].openW = 0.3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].pattern.type = "speckle" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].pattern.color = "#2c4b35" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "belt" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].y = 0.2 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].h = 0.045 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].color = "#2b2622" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].buckle = "#a39a8a" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[3].t = "pocket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[3].x = 0.55 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[3].y = 0.42 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[3].w = 0.22 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[3].h = 0.07 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[3].color = "#2b4934" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[3].flap = true — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.15 — fixed SK skeleton.
- limbs.armLen = 0.98 — fixed SK skeleton.
- limbs.width = 0.064 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.064 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.

## br_w2

### LOOKS
- key: MAPPED — br_w2.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#262027": MAPPED — hair.colour = "black"; hair.js COLOURS
- hairStyle = "bob": MAPPED — hair.style = "lobe"; hair style conversion table
- hat = "beanie": MAPPED — hat.kind = "beanie"; hat painter conversion table
- hatCol = "#3a3940": JSON — hat.crown = "#3a3940"
- hatBand = "#2c2b31": JSON — hat.cuff = "#2c2b31"
- outfit = "vest": MAPPED — jumper or vest layer; torso.outfit.layers: ["jumper","pocket"]
- main = "#5a3f84": MAPPED — torso.outfit.layers[0].color = "#5a3f84"; outer garment for kit outfit
- second = "#f4ead6": DEFAULT — kit standard shirt cream; no under-garment layer
- accent = "#d8b040": DEFAULT — kit standard gold trim; no trim colour in spec
- pants = "#5c5e66": JSON — torso.outfit.trousers = "#5c5e66"
- wide = 0.6: JSON — torso.body.W = 0.6

### SHAPES
- key: MAPPED — br_w2.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — br_w2.json file stem
- id = "br_w2": MAPPED — br_w2.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['br_w2'], SHAPES['br_w2']": MAPPED — catalog code-reference template + file stem
- role = "backrooms (agent C, 2026-11-04): 'Kip, a lanky teenager: very thin and tall, a s": PROSE — _doc first clause (max 80 chars): "backrooms (agent C, 2026-11-04): 'Kip, a lanky teenager: very thin and tall, a s"
- age = "teenager": PROSE — _doc age phrase: "teenager"
- costume = "beanie #3a3940, jumper, pocket, trousers": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["jumper","pocket"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "slim": PROSE — _doc build word: "Slim"; torso.body.build = "slim"

### Losses, review and stage handoff
- _doc = "backrooms (agent C, 2026-11-04): 'Kip, a lanky teenager: very thin and tall, a slouchy charcoal beanie over messy black hair, a faded purple hoodie with a kangaroo pocket, grey jeans.' Slim W .60 (the thinnest), long legs 1.42, long arms; beanie = his hat shape; owned colour purple." — design intent; review detailing and neutral shape against render.
- id = "br_w2" — identity comes from file stem.
- name = "Kip" — identity comes from file stem.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 1.03 — rig-driven expressions.
- face.browThick = 1.32 — rig-driven expressions.
- face.mouthWidth = 0.95 — rig-driven expressions.
- hair.seed = 9 — no specified Look/Shape conversion; review source detail.
- hat.slouch = 0.12 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "slim" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.92 — fixed SK skeleton.
- torso.outfit.layers[0].t = "jumper" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckW = 0.44 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckD = 0.14 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.type = "speckle" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.color = "#4b346f" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "pocket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].x = 0 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].y = 0.26 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].w = 0.44 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].h = 0.12 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].color = "#46316a" — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.42 — fixed SK skeleton.
- limbs.armLen = 0.98 — fixed SK skeleton.
- limbs.width = 0.055 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.058 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.

## br_w3

### LOOKS
- key: MAPPED — br_w3.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#2e2429": MAPPED — hair.colour = "dark"; hair.js COLOURS
- hairStyle = "wave": MAPPED — hair.style = "curly"; hair style conversion table
- outfit = "dress": MAPPED — no torso.outfit.trousers or trousers layer; torso.outfit.layers: ["blouse","jacket","pocket"]
- main = "#7a2a3c": MAPPED — torso.outfit.layers[1].color = "#7a2a3c"; outer garment for kit outfit
- second = "#9a979c": MAPPED — torso.outfit.layers[0].color = "#9a979c"; shirt/blouse layer
- accent = "#4a1824": MAPPED — torso.outfit.layers[1].buttonColor = "#4a1824"; torso trim priority
- pants = "#634e46": DEFAULT — HAND52["br_w3"].pants = "#634e46"
- wide = 0.94: JSON — torso.body.W = 0.94
- glasses = true: MAPPED — glasses.kind = "round"; presence only; one kit glasses painter

### SHAPES
- key: MAPPED — br_w3.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — br_w3.json file stem
- id = "br_w3": MAPPED — br_w3.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['br_w3'], SHAPES['br_w3']": MAPPED — catalog code-reference template + file stem
- role = "backrooms (agent C, 2026-11-04): 'Dee, a short stout woman: dark curly hair, rou": PROSE — _doc first clause (max 80 chars): "backrooms (agent C, 2026-11-04): 'Dee, a short stout woman: dark curly hair, rou"
- age = "adult": PROSE — _doc age phrase: "adult"
- costume = "blouse, jacket, pocket, round": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["blouse","jacket","pocket"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "stout": PROSE — _doc build word: "stout"; torso.body.build = "stout"

### Losses, review and stage handoff
- hat.kind = "none": omit hat.
- Glasses kind "round" reduced to presence.
- _doc = "backrooms (agent C, 2026-11-04): 'Dee, a short stout woman: dark curly hair, round glasses, a wine-red cardigan over a grey blouse, a long charcoal skirt.' Stout W .94, short legs 1.12 (the shortest adult); curly dark brown hair + round glasses; owned colour wine red." — design intent; review detailing and neutral shape against render.
- id = "br_w3" — identity comes from file stem.
- name = "Dee" — identity comes from file stem.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 1 — rig-driven expressions.
- face.browThick = 1.35 — rig-driven expressions.
- face.mouthSize = 1 — rig-driven expressions.
- hair.seed = 5 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "stout" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.94 — fixed SK skeleton.
- torso.outfit.layers[0].t = "blouse" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].collar = "round" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "jacket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].lapels = false — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].buttons = 4 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].tip = 0.4 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].openW = 0.34 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].pattern.type = "speckle" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].pattern.color = "#66222f" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "pocket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].x = -0.55 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].y = 0.22 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].w = 0.24 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].h = 0.08 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].color = "#61202f" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.color = "#3c3a42" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.length = "ankle" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.shape = "aline" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.flare = 1.25 — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.12 — fixed SK skeleton.
- limbs.armLen = 0.92 — fixed SK skeleton.
- limbs.width = 0.06 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.062 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: GAP: _doc says “long charcoal skirt”; no skirt swatch.

## br_w4

### LOOKS
- key: MAPPED — br_w4.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#262027": MAPPED — hair.colour = "black"; hair.js COLOURS
- hairStyle = "part": MAPPED — hair.style = "short"; hair style conversion table
- hat = "cap": MAPPED — hat.kind = "ballcap"; hat painter conversion table
- hatCol = "#34363e": JSON — hat.crown = "#34363e"
- hatBand = "#26272d": JSON — hat.bill = "#26272d"
- outfit = "vest": MAPPED — jumper or vest layer; torso.outfit.layers: ["jumper","placket","suspenders"]
- main = "#3d6386": MAPPED — torso.outfit.layers[0].color = "#3d6386"; outer garment for kit outfit
- second = "#f4ead6": DEFAULT — kit standard shirt cream; no under-garment layer
- accent = "#d8b040": DEFAULT — kit standard gold trim; no trim colour in spec
- suspCol = "#2a2a30": MAPPED — torso.outfit.layers[2].color = "#2a2a30"; suspenders layer colour
- pants = "#2e2c34": JSON — torso.outfit.trousers = "#2e2c34"
- wide = 0.78: JSON — torso.body.W = 0.78
- glasses = true: MAPPED — glasses.kind = "square"; presence only; one kit glasses painter
- beard = "stubble": JSON — facialHair.kind = "stubble"

### SHAPES
- key: MAPPED — br_w4.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — br_w4.json file stem
- id = "br_w4": MAPPED — br_w4.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['br_w4'], SHAPES['br_w4']": MAPPED — catalog code-reference template + file stem
- role = "backrooms (agent C, 2026-11-04): 'Omar, an average-height guy in a charcoal ball": PROSE — _doc first clause (max 80 chars): "backrooms (agent C, 2026-11-04): 'Omar, an average-height guy in a charcoal ball"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "ballcap #34363e, jumper, placket, suspenders, trousers, square, beard": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["jumper","placket","suspenders"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "medium": PROSE — _doc build word: "Medium"; torso.body.build = "medium"

### Losses, review and stage handoff
- Cap painter ignores hatBand; peak uses hatCol.
- Glasses kind "square" reduced to presence.
- Dropped facialHair.colour = "black" (beard.js BEARD_COLOURS: #262027); Look has no independent beard colour.
- _doc = "backrooms (agent C, 2026-11-04): 'Omar, an average-height guy in a charcoal ball cap and square glasses, a steel-blue windbreaker with backpack straps over it, black jeans, unshaven.' Medium W .78 + band, legs 1.33; ballcap + square glasses = his head shape; owned colour steel blue; the dark suspenders read as backpack straps (they cross at the back)." — design intent; review detailing and neutral shape against render.
- id = "br_w4" — identity comes from file stem.
- name = "Omar" — identity comes from file stem.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 1 — rig-driven expressions.
- face.browThick = 1.4 — rig-driven expressions.
- hair.seed = 4 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "medium" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.93 — fixed SK skeleton.
- torso.body.band = 0.1 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].t = "jumper" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckW = 0.3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckD = 0.06 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.type = "speckle" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.color = "#33557a" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "placket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].x = 0 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].to = 0.8 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "suspenders" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].x = 0.5 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].dash = "#2a2a30" — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.33 — fixed SK skeleton.
- limbs.armLen = 0.95 — fixed SK skeleton.
- limbs.width = 0.058 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.06 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.

## chef

### LOOKS
- key: MAPPED — chef.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#262027": MAPPED — hair.colour = "black"; hair.js COLOURS
- hairStyle = "part": MAPPED — hair.style = "short"; hair style conversion table
- hat = "chef": MAPPED — hat.kind = "chef"; hat painter conversion table
- hatCol = "#f4f0ec": PROSE — HAND52["chef"].hatCol = "#f4f0ec"
- outfit = "vest": MAPPED — jumper or vest layer; torso.outfit.layers: ["jumper","buttons","buttons","scarf"]
- main = "#f6f2ee": MAPPED — torso.outfit.layers[0].color = "#f6f2ee"; outer garment for kit outfit
- second = "#f4ead6": DEFAULT — kit standard shirt cream; no under-garment layer
- accent = "#c23a32": MAPPED — torso.outfit.layers[3].color = "#c23a32"; torso trim priority
- scarf = true: MAPPED — scarf torso layer present
- pants = "#3b3a44": JSON — torso.outfit.trousers = "#3b3a44"
- wide = 0.98: JSON — torso.body.W = 0.98
- beard = "full": JSON — facialHair.kind = "full"

### SHAPES
- key: MAPPED — chef.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — chef.json file stem
- id = "chef": MAPPED — chef.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['chef'], SHAPES['chef']": MAPPED — catalog code-reference template + file stem
- role = "Sentence (agent S, 2026-11-04): 'A stout chef with a tall white toque, a full bl": PROSE — _doc first clause (max 80 chars): "Sentence (agent S, 2026-11-04): 'A stout chef with a tall white toque, a full bl"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "chef #f4f0ec, jumper, buttons, buttons, scarf, trousers, beard": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["jumper","buttons","buttons","scarf"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "stout": PROSE — _doc build word: "stout"; torso.body.build = "stout"

### Losses, review and stage handoff
- Dropped facialHair.colour = "black" (beard.js BEARD_COLOURS: #262027); Look has no independent beard colour.
- _doc = "Sentence (agent S, 2026-11-04): 'A stout chef with a tall white toque, a full black beard, a white double-breasted jacket with two rows of buttons and a red neckerchief.' Stout egg W .98, short legs 1.1; jacket white + 2 button rows + red scarf; beard full black at scale .82 (1.0 swallowed the chest); hair short black (lobe read as a black band at the side under the toque); hat = W2's engine/hats/chef.js (the first render used a white-recoloured tophat before it existed). ~3 min." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 0.95 — rig-driven expressions.
- face.browThick = 1.3 — rig-driven expressions.
- face.mouthSize = 1.05 — rig-driven expressions.
- hair.seed = 3 — no specified Look/Shape conversion; review source detail.
- facialHair.scale = 0.82 — no specified Look/Shape conversion; review source detail.
- hat.height = 0.55 — no specified Look/Shape conversion; review source detail.
- hat.puff = 0.11 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "stout" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.95 — fixed SK skeleton.
- torso.outfit.layers[0].t = "jumper" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckW = 0.36 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckD = 0.08 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "buttons" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].n = 3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].from = 0.62 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].to = 0.24 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].x = -0.3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].r = 0.03 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].color = "#f6f2ee" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "buttons" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].n = 3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].from = 0.62 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].to = 0.24 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].x = 0.3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].r = 0.03 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].color = "#f6f2ee" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[3].t = "scarf" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[3].tail = 0.3 — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.1 — fixed SK skeleton.
- limbs.armLen = 0.92 — fixed SK skeleton.
- limbs.width = 0.064 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.064 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.

## docs4_rider

### LOOKS
- key: MAPPED — docs4_rider.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#b0582c": MAPPED — hair.colour = "ginger"; hair.js COLOURS
- hairStyle = "wave": MAPPED — hair.style = "curly"; hair style conversion table
- hat = "headband": MAPPED — hat.kind = "headband"; hat painter conversion table
- hatCol = "#2f8f8a": JSON — hat.crown = "#2f8f8a"
- hatBand = "#f4eee6": PROSE — HAND52["docs4_rider"].hatBand = "#f4eee6"
- outfit = "vest": MAPPED — jumper or vest layer; torso.outfit.layers: ["jumper","placket","pocket"]
- main = "#e8b62e": MAPPED — torso.outfit.layers[0].color = "#e8b62e"; outer garment for kit outfit
- second = "#f4ead6": DEFAULT — kit standard shirt cream; no under-garment layer
- accent = "#d8b040": DEFAULT — kit standard gold trim; no trim colour in spec
- pants = "#2b2730": JSON — torso.outfit.trousers = "#2b2730"
- wide = 0.64: JSON — torso.body.W = 0.64

### SHAPES
- key: MAPPED — docs4_rider.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — docs4_rider.json file stem
- id = "docs4_rider": MAPPED — docs4_rider.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['docs4_rider'], SHAPES['docs4_rider']": MAPPED — catalog code-reference template + file stem
- role = "docs4: 'a wiry young woman cyclist with curly ginger hair, a teal sweatband with": PROSE — _doc first clause (max 80 chars): "docs4: 'a wiry young woman cyclist with curly ginger hair, a teal sweatband with"
- age = "young": PROSE — _doc age phrase: "young"
- costume = "headband #2f8f8a, jumper, placket, pocket, trousers": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["jumper","placket","pocket"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "slim": PROSE — _doc build word: "slim"; torso.body.build = "slim"

### Losses, review and stage handoff
- _doc = "docs4: 'a wiry young woman cyclist with curly ginger hair, a teal sweatband with a white stripe round her head, a yellow jersey and black cycling shorts'. headband (sweatband = knot false + stripe), curly ginger, slim, yellow jumper with one stripes pattern, black trousers, tall." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 0.98 — rig-driven expressions.
- face.browThick = 1.35 — rig-driven expressions.
- face.mouthWidth = 0.95 — rig-driven expressions.
- hair.seed = 3 — no specified Look/Shape conversion; review source detail.
- hat.stripe = "#f4eee6" — no specified Look/Shape conversion; review source detail.
- hat.knot = false — no specified Look/Shape conversion; review source detail.
- torso.body.build = "slim" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.93 — fixed SK skeleton.
- torso.outfit.layers[0].t = "jumper" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckW = 0.3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckD = 0.07 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.type = "stripes" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.color = "#2f8f8a" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.from = 0.55 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.to = 0.7 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "placket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].x = 0 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].to = 0.9 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "pocket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].x = 0.5 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].y = 0.3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].w = 0.2 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].h = 0.07 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].color = "#c99a22" — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.38 — fixed SK skeleton.
- limbs.armLen = 0.95 — fixed SK skeleton.
- limbs.width = 0.056 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.058 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.

## dotty

### LOOKS
- key: MAPPED — dotty.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#563727": MAPPED — hair.colour = "brown"; hair.js COLOURS
- hairStyle = "pigtails": MAPPED — hair.style = "pigtails"; hair style conversion table
- outfit = "dress": MAPPED — no torso.outfit.trousers or trousers layer; torso.outfit.layers: ["blouse","belt"]
- main = "#f2c63a": MAPPED — torso.outfit.layers[0].color = "#f2c63a"; first torso layer
- second = "#f2c63a": MAPPED — torso.outfit.layers[0].color = "#f2c63a"; shirt/blouse layer
- accent = "#c23a32": MAPPED — torso.outfit.layers[1].buckle = "#c23a32"; torso trim priority
- pants = "#f2c63a": DEFAULT — HAND52["dotty"].pants = "#f2c63a"
- dots = "#f4f1ec": PROSE — HAND52["dotty"].dots = "#f4f1ec"
- scale = 0.64: MAPPED — torso.body.build = "kid"; kit kid scale
- headK = 1.12: MAPPED — torso.body.build = "kid"; kit kid headK

### SHAPES
- key: MAPPED — dotty.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — dotty.json file stem
- id = "dotty": MAPPED — dotty.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['dotty'], SHAPES['dotty']": MAPPED — catalog code-reference template + file stem
- role = "Sentence (agent S, 2026-11-04): 'A little girl with brown pigtails in a yellow d": PROSE — _doc first clause (max 80 chars): "Sentence (agent S, 2026-11-04): 'A little girl with brown pigtails in a yellow d"
- age = "child": MAPPED — torso.body.build = "kid"; child marker
- costume = "blouse, belt": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["blouse","belt"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "kid": DEFAULT — torso.body.build = "kid"

### Losses, review and stage handoff
- hat.kind = "none": omit hat.
- _doc = "Sentence (agent S, 2026-11-04): 'A little girl with brown pigtails in a yellow dress with white polka dots and a red belt.' Kid build; pigtails brown; blouse yellow + bell skirt knee with dots; red belt. ~2 min." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 1.12 — rig-driven expressions.
- face.mouthSize = 1.05 — rig-driven expressions.
- hair.seed = 5 — no specified Look/Shape conversion; review source detail.
- hair.tieColour = "#c23a32" — no specified Look/Shape conversion; review source detail.
- torso.body.build = "kid" — no specified Look/Shape conversion; review source detail.
- torso.body.band = 0 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].t = "blouse" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].collar = "round" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].placket = false — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.type = "dots" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.color = "#fbf3dc" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "belt" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].y = 0.12 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].h = 0.035 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].color = "#c23a32" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.color = "#f2c63a" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.length = "knee" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.shape = "bell" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.flare = 1.6 — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.pleats = 0 — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.pattern.type = "dots" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.pattern.color = "#fbf3dc" — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 0.72 — fixed SK skeleton.
- limbs.armLen = 0.62 — fixed SK skeleton.
- limbs.width = 0.058 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.058 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: white polka dots

## engineer

### LOOKS
- key: MAPPED — engineer.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#2a1f1a": DEFAULT — HAND52["engineer"].hair = "#2a1f1a"
- hairStyle = "part": DEFAULT — legacy/absent hair.style; documented part fallback
- hat = "cap": PROSE — HAND52["engineer"].hat = "cap" for hat.kind = "hickory"
- hatCol = "#3a5a98": PROSE — HAND52["engineer"].hatCol = "#3a5a98"
- hatBand = "#2a2433": PROSE — HAND52["engineer"].hatBand = "#2a2433"
- outfit = "overalls": PROSE — HAND52["engineer"].outfit = "overalls"
- main = "#2bafa8": PROSE — HAND52["engineer"].main = "#2bafa8"
- second = "#f0d6b0": PROSE — HAND52["engineer"].second = "#f0d6b0"
- accent = "#a08a4e": PROSE — HAND52["engineer"].accent = "#a08a4e"
- pants = "#634e46": PROSE — HAND52["engineer"].pants = "#634e46"

### SHAPES
- key: MAPPED — engineer.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — engineer.json file stem
- id = "engineer": MAPPED — engineer.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['engineer'], SHAPES['engineer']": MAPPED — catalog code-reference template + file stem
- role = "The young engineer (f0-108)": PROSE — _doc first clause (max 80 chars): "The young engineer (f0-108)"
- age = "young": PROSE — _doc age phrase: "young"
- costume = "hickory #3a5a98": MAPPED — hat.kind + hatCol, no layers: [], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "round ball head": DEFAULT — no build word or structured body build; kit round ball head

### Losses, review and stage handoff
- hickory.js uses cap.js; stripe pattern lost.
- Cap painter ignores hatBand; peak uses hatCol.
- _doc = "The young engineer (f0-108). Empty part objects = every part's measured defaults (src/*.js); docs/API.md lists every param. Renders pixel-identical to `--part char`." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face = {} — rig-driven expressions.
- torso = {} — no specified Look/Shape conversion; review source detail.
- limbs = {} — no specified Look/Shape conversion; review source detail.
- props[0].kind = "saw" — stage-author handoff; not a Look field.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: GAP: cap stripe pattern

## farmer

### LOOKS
- key: MAPPED — farmer.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#807872": MAPPED — hair.colour = "grey"; hair.js COLOURS
- hairStyle = "bob": MAPPED — hair.style = "lobe"; hair style conversion table
- hat = "boater": MAPPED — hat.kind = "strawhat"; hat painter conversion table
- hatCol = "#ddc279": PROSE — HAND52["farmer"].hatCol = "#ddc279"
- hatBand = "#3d2f45": PROSE — HAND52["farmer"].hatBand = "#3d2f45"
- outfit = "vest": DEFAULT — shirt + trousers default; no more specific outfit rule matched
- main = "#b8403a": MAPPED — torso.outfit.layers[0].color = "#b8403a"; first torso layer
- second = "#b8403a": MAPPED — torso.outfit.layers[0].color = "#b8403a"; shirt/blouse layer
- accent = "#d8b040": DEFAULT — kit standard gold trim; no trim colour in spec
- suspCol = "#6b4a33": MAPPED — torso.outfit.layers[1].color = "#6b4a33"; suspenders layer colour
- pants = "#4a5a7a": JSON — torso.outfit.trousers = "#4a5a7a"
- wide = 0.82: JSON — torso.body.W = 0.82
- beard = "goatee": JSON — facialHair.kind = "goatee"

### SHAPES
- key: MAPPED — farmer.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — farmer.json file stem
- id = "farmer": MAPPED — farmer.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['farmer'], SHAPES['farmer']": MAPPED — catalog code-reference template + file stem
- role = "Sentence (agent S, 2026-11-04): 'A weathered farmer with a wide straw sun hat, a": PROSE — _doc first clause (max 80 chars): "Sentence (agent S, 2026-11-04): 'A weathered farmer with a wide straw sun hat, a"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "strawhat #ddc279, shirt, suspenders, pocket, trousers, beard": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["shirt","suspenders","pocket"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "medium": PROSE — _doc build word: "Medium"; torso.body.build = "medium"

### Losses, review and stage handoff
- Dropped facialHair.colour = "grey" (beard.js BEARD_COLOURS: #d7cec6); Look has no independent beard colour.
- _doc = "Sentence (agent S, 2026-11-04): 'A weathered farmer with a wide straw sun hat, a grey goatee, a red check shirt and brown suspenders.' Medium build, legs 1.3; sun-hat strawhat; buzz grey hair under it; goatee grey; red tartan shirt + suspenders. ~2 min." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 0.95 — rig-driven expressions.
- face.browThick = 1.15 — rig-driven expressions.
- hair.seed = 12 — no specified Look/Shape conversion; review source detail.
- hat.sun = true — no specified Look/Shape conversion; review source detail.
- hat.mount.y = 0.33 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "medium" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].t = "shirt" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].collar = "point" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.type = "tartan" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.color = "#7a2420" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.line = "#e8c8a0" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.every = 0.16 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "suspenders" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].x = 0.42 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].dash = "#a8865e" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "pocket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].x = -0.45 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].y = 0.55 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].w = 0.18 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].h = 0.08 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].color = "#b8403a" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].flap = true — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.3 — fixed SK skeleton.
- limbs.armLen = 0.95 — fixed SK skeleton.
- limbs.width = 0.06 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.062 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.

## greta

### LOOKS
- key: MAPPED — greta.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#563727": MAPPED — hair.colour = "brown"; hair.js COLOURS
- hairStyle = "part": MAPPED — hair.style = "short"; hair style conversion table
- hat = "headscarf": MAPPED — hat.kind = "headscarf"; hat painter conversion table
- hatCol = "#b8434e": JSON — hat.crown = "#b8434e"
- outfit = "dress": MAPPED — no torso.outfit.trousers or trousers layer; torso.outfit.layers: ["blouse","jacket"]
- main = "#4f7a4a": MAPPED — torso.outfit.layers[1].color = "#4f7a4a"; outer garment for kit outfit
- second = "#f1e6d0": MAPPED — torso.outfit.layers[0].color = "#f1e6d0"; shirt/blouse layer
- accent = "#e9dcc0": MAPPED — torso.outfit.layers[1].buttonColor = "#e9dcc0"; torso trim priority
- pants = "#634e46": DEFAULT — HAND52["greta"].pants = "#634e46"
- wide = 0.9: JSON — torso.body.W = 0.9
- dots = "#e9dcc0": PROSE — HAND52["greta"].dots = "#e9dcc0"

### SHAPES
- key: MAPPED — greta.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — greta.json file stem
- id = "greta": MAPPED — greta.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['greta'], SHAPES['greta']": MAPPED — catalog code-reference template + file stem
- role = "Sentence (agent S, 2026-11-04): 'A plump market woman in a red polka-dot headsca": PROSE — _doc first clause (max 80 chars): "Sentence (agent S, 2026-11-04): 'A plump market woman in a red polka-dot headsca"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "headscarf #b8434e, blouse, jacket": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["blouse","jacket"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "plump curvy": PROSE — _doc build word: "plump"; torso.body.build = "curvy"

### Losses, review and stage handoff
- _doc = "Sentence (agent S, 2026-11-04): 'A plump market woman in a red polka-dot headscarf, a green cardigan over a cream blouse and a long brown skirt.' Curvy W .9 (plump), legs 1.15; headscarf red dots knot back; blouse cream + green jacket-style cardigan (no lapels, 3 buttons) + ankle brown skirt; grey-brown hair peeking under. ~2 min." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 0.98 — rig-driven expressions.
- face.mouthWidth = 1 — rig-driven expressions.
- hair.seed = 15 — no specified Look/Shape conversion; review source detail.
- hat.dots = true — no specified Look/Shape conversion; review source detail.
- torso.body.build = "curvy" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].t = "blouse" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].collar = "round" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "jacket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].tip = 0.3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].openW = 0.5 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].lapels = false — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].buttons = 3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].welts = false — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.color = "#7a5640" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.length = "ankle" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.shape = "aline" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.flare = 1.3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.pleats = 0 — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.15 — fixed SK skeleton.
- limbs.armLen = 0.9 — fixed SK skeleton.
- limbs.width = 0.058 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.06 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: GAP: _doc says “long brown skirt”; no skirt swatch.

## inspector

### LOOKS
- key: MAPPED — inspector.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#ddd5d8": JSON — head.hairDark = "#ddd5d8"
- hairStyle = "part": DEFAULT — legacy/absent hair.style; documented part fallback
- hat = "officer": MAPPED — hat.kind = "officer"; hat painter conversion table
- hatCol = "#2e3c62": PROSE — HAND52["inspector"].hatCol = "#2e3c62"
- hatBand = "#16161c": PROSE — HAND52["inspector"].hatBand = "#16161c"
- outfit = "suit": PROSE — HAND52["inspector"].outfit = "suit"
- main = "#2e3c62": PROSE — HAND52["inspector"].main = "#2e3c62"
- second = "#e8eaf0": PROSE — HAND52["inspector"].second = "#e8eaf0"
- accent = "#d8b040": PROSE — HAND52["inspector"].accent = "#d8b040"
- pants = "#26324e": PROSE — HAND52["inspector"].pants = "#26324e"
- shoe = "#16161c": DEFAULT — HAND52["inspector"].shoe = "#16161c"

### SHAPES
- key: MAPPED — inspector.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — inspector.json file stem
- id = "inspector": MAPPED — inspector.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['inspector'], SHAPES['inspector']": MAPPED — catalog code-reference template + file stem
- role = "The Rival Inspector (2026-11-03, inspector builder)": PROSE — _doc first clause (max 80 chars): "The Rival Inspector (2026-11-03, inspector builder)"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "officer #2e3c62": MAPPED — hat.kind + hatCol, no layers: [], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "round ball head": DEFAULT — no build word or structured body build; kit round ball head

### Losses, review and stage handoff
- _doc = "The Rival Inspector (2026-11-03, inspector builder). Head: white hair under the cap (inked wavy hairline), grey tuft on the far side (tracks/inspector/head.json hair + hi). Hat: src/hats/officer.js (blue crown, black glossy band + visor, one gold piping line, gold winged badge). Torso: outfit 'inspector' in src/torso.js (navy coat pill, rim streak, 4 gold buttons + 2 collar, lighter chest pocket, black belt, gold buckle). Limbs .058, hands .06. Prop marble (src/props/marble.js). Tracks: tracks/inspector/*.json + per shot *.s07.json / *.s06.json (tools/s07_build.py, tools/s06_build.py)." — design intent; review detailing and neutral shape against render.
- head.hairLit = "#f4efea" — kit shades hair.
- head.hairHi = "#a49ea8" — kit shades hair.
- head.hairRim = "#f4efea" — kit shades hair.
- head.litDir[0] = -0.3 — kit shades hair.
- head.litDir[1] = 0.4 — kit shades hair.
- head.litDir[2] = 0.86 — kit shades hair.
- backHair.color = "#ddd5d8" — derived from hair and hairStyle.
- backHair.back = 100 — derived from hair and hairStyle.
- backHair.seed = 6 — derived from hair and hairStyle.
- face = {} — rig-driven expressions.
- torso.outfit = "inspector" — no specified Look/Shape conversion; review source detail.
- torso.beltY = 0.22 — no specified Look/Shape conversion; review source detail.
- limbs.width = 0.058 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.06 — fixed LIMB_W / hand geometry.
- props[0].kind = "marble" — stage-author handoff; not a Look field.
- props[0].r = 0.05 — stage-author handoff; not a Look field.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: gold piping and winged badge
- Visual review: visor, gold piping, winged badge, buttons, buckle and coat detailing.

## mara

### LOOKS
- key: MAPPED — mara.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#2e2429": MAPPED — hair.colour = "dark"; hair.js COLOURS
- hairStyle = "bun": MAPPED — hair.style = "bun"; hair style conversion table
- outfit = "dress": MAPPED — no torso.outfit.trousers or trousers layer; torso.outfit.layers: ["blouse","buttons","apron"]
- main = "#f4eeec": MAPPED — torso.outfit.layers[0].color = "#f4eeec"; first torso layer
- second = "#f4eeec": MAPPED — torso.outfit.layers[0].color = "#f4eeec"; shirt/blouse layer
- accent = "#f4eeec": MAPPED — torso.outfit.layers[1].color = "#f4eeec"; torso trim priority
- pants = "#634e46": DEFAULT — HAND52["mara"].pants = "#634e46"

### SHAPES
- key: MAPPED — mara.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — mara.json file stem
- id = "mara": MAPPED — mara.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['mara'], SHAPES['mara']": MAPPED — catalog code-reference template + file stem
- role = "Mara, the baker (The Last Loaf, agent F)": PROSE — _doc first clause (max 80 chars): "Mara, the baker (The Last Loaf, agent F)"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "blouse, buttons, apron": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["blouse","buttons","apron"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "curvy": DEFAULT — torso.body.build = "curvy"

### Losses, review and stage handoff
- hat.kind = "none": omit hat.
- _doc = "Mara, the baker (The Last Loaf, agent F). Body/outfit = agent E's lab/body/specs/baker.json; hair = W's bun, dark brown. Voice af_heart." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 1.05 — rig-driven expressions.
- face.mouthWidth = 0.95 — rig-driven expressions.
- hair.seed = 4 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "curvy" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].t = "blouse" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].collar = "round" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "buttons" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].n = 3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].from = 0.74 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].to = 0.62 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].r = 0.013 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "apron" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].color = "#efe2c4" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].bib = 0.6 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].width = 0.62 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].bibW = 0.5 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].waist = 0.16 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].to = 0.82 — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.color = "#a8442f" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.length = "ankle" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.shape = "aline" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.flare = 1.4 — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.pleats = 16 — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.2 — fixed SK skeleton.
- limbs.armLen = 0.92 — fixed SK skeleton.
- limbs.width = 0.058 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.06 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: GAP: _doc refers to lab/body/specs/baker.json; it gives no skirt colour word or swatch.

## nurse

### LOOKS
- key: MAPPED — nurse.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#d5b979": MAPPED — hair.colour = "blond"; hair.js COLOURS
- hairStyle = "ponytail": MAPPED — hair.style = "ponytail"; hair style conversion table
- outfit = "dress": MAPPED — no torso.outfit.trousers or trousers layer; torso.outfit.layers: ["blouse","apron","buttons"]
- main = "#9cc3e0": MAPPED — torso.outfit.layers[0].color = "#9cc3e0"; first torso layer
- second = "#f6f2ee": PROSE — HAND52["nurse"].second = "#f6f2ee"
- accent = "#d6b04a": MAPPED — torso.outfit.layers[2].color = "#d6b04a"; torso trim priority
- apron = true: MAPPED — apron torso layer present
- apronCol = "#f6f2ee": MAPPED — torso.outfit.layers[1].color = "#f6f2ee"; apron layer colour
- pants = "#9cc3e0": DEFAULT — HAND52["nurse"].pants = "#9cc3e0"
- wide = 0.66: JSON — torso.body.W = 0.66

### SHAPES
- key: MAPPED — nurse.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — nurse.json file stem
- id = "nurse": MAPPED — nurse.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['nurse'], SHAPES['nurse']": MAPPED — catalog code-reference template + file stem
- role = "Sentence (agent S, 2026-11-04): 'A tall slim nurse with a blonde ponytail, in a": PROSE — _doc first clause (max 80 chars): "Sentence (agent S, 2026-11-04): 'A tall slim nurse with a blonde ponytail, in a"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "blouse, apron, buttons": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["blouse","apron","buttons"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "slim": PROSE — _doc build word: "slim"; torso.body.build = "slim"

### Losses, review and stage handoff
- hat.kind = "none": omit hat.
- _doc = "Sentence (agent S, 2026-11-04): 'A tall slim nurse with a blonde ponytail, in a pale blue dress to the knee with a white apron, white collar and a fob watch.' Slim + tall legs 1.42; blouse pale blue + white bib apron + knee A-line skirt; ponytail blond (hat none: no nurse cap exists, the ponytail is the silhouette). ~3 min from the sentence." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 1.04 — rig-driven expressions.
- face.mouthWidth = 0.92 — rig-driven expressions.
- hair.seed = 6 — no specified Look/Shape conversion; review source detail.
- hair.length = 0.75 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "slim" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.92 — fixed SK skeleton.
- torso.outfit.layers[0].t = "blouse" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].collar = "round" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "apron" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].bib = 0.6 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].width = 0.6 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].bibW = 0.46 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].waist = 0.18 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].to = 0.8 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "buttons" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].n = 1 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].from = 0.56 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].to = 0.56 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].x = -0.32 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].r = 0.03 — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.color = "#9cc3e0" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.length = "knee" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.shape = "aline" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.flare = 1.3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.pleats = 0 — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.42 — fixed SK skeleton.
- limbs.armLen = 0.95 — fixed SK skeleton.
- limbs.width = 0.056 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.058 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: white collar

## passenger

### LOOKS
- key: MAPPED — passenger.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#211b26": JSON — head.hairDark = "#211b26"
- hairStyle = "part": DEFAULT — legacy/absent hair.style; documented part fallback
- hat = "fedora": MAPPED — hat.kind = "tophat"; hat painter conversion table
- hatCol = "#3d3742": PROSE — HAND52["passenger"].hatCol = "#3d3742"
- hatBand = "#d3ac3a": PROSE — HAND52["passenger"].hatBand = "#d3ac3a"
- outfit = "suit": PROSE — HAND52["passenger"].outfit = "suit"
- main = "#70406f": PROSE — HAND52["passenger"].main = "#70406f"
- second = "#efe8ee": PROSE — HAND52["passenger"].second = "#efe8ee"
- accent = "#2b2230": PROSE — HAND52["passenger"].accent = "#2b2230"
- pants = "#634e46": PROSE — HAND52["passenger"].pants = "#634e46"

### SHAPES
- key: MAPPED — passenger.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — passenger.json file stem
- id = "passenger": MAPPED — passenger.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['passenger'], SHAPES['passenger']": MAPPED — catalog code-reference template + file stem
- role = "The Passenger (2026-11-03, s09 fitter)": PROSE — _doc first clause (max 80 chars): "The Passenger (2026-11-03, s09 fitter)"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "tophat #3d3742": MAPPED — hat.kind + hatCol, no layers: [], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "round ball head": DEFAULT — no build word or structured body build; kit round ball head

### Losses, review and stage handoff
- _doc = "The Passenger (2026-11-03, s09 fitter). Same body + hat as the Tycoon: src/hats/tophat.js with its gold band + gold brim trim (his f816-852 show both, so bandOn/trimOn stay 1), no hair visible (tracks/passenger/head.json: a tiny hair patch hidden under the crown). Torso: outfit 'passenger' in src/torso.js (Tycoon pill, purple suit, lined fabric, inked V lapels, shirt sliver + dotted tie, 2 dark buttons, 2 welt pockets). Limbs .056 / hands .058 as the Tycoon. Prop: src/props/teacup.js (cup + saucer + the far hand's oval thumb). Tracks: tracks/passenger/*.json + per shot *.s09.json (tools/s09_build.py)." — design intent; review detailing and neutral shape against render.
- head.hairLit = "#211b26" — kit shades hair.
- head.hairHi = "#211b26" — kit shades hair.
- head.hairRim = "#211b26" — kit shades hair.
- head.litDir[0] = -0.3 — kit shades hair.
- head.litDir[1] = 0.5 — kit shades hair.
- head.litDir[2] = 0.8 — kit shades hair.
- face = {} — rig-driven expressions.
- backHair.color = "#3f3238" — derived from hair and hairStyle.
- backHair.back = 94 — derived from hair and hairStyle.
- backHair.seed = 5 — derived from hair and hairStyle.
- torso.outfit = "passenger" — no specified Look/Shape conversion; review source detail.
- limbs.width = 0.056 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.058 — fixed LIMB_W / hand geometry.
- props[0].kind = "teacup" — stage-author handoff; not a Look field.
- props[0].r = 0.125 — stage-author handoff; not a Look field.
- props[0].h = 0.15 — stage-author handoff; not a Look field.
- props[0].saucerR = 0.23 — stage-author handoff; not a Look field.
- props[0].thumbW = 0.032 — stage-author handoff; not a Look field.
- props[0].thumbH = 0.06 — stage-author handoff; not a Look field.
- props[0].thumbAt[0] = 0.15 — stage-author handoff; not a Look field.
- props[0].thumbAt[1] = 0.05 — stage-author handoff; not a Look field.
- props[0].thumbAt[2] = 0.04 — stage-author handoff; not a Look field.
- hide = [] — no specified Look/Shape conversion; review source detail.

## pip

### LOOKS
- key: MAPPED — pip.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#b0582c": MAPPED — hair.colour = "ginger"; hair.js COLOURS
- hairStyle = "part": MAPPED — hair.style = "short"; hair style conversion table
- hat = "cap": MAPPED — hat.kind = "ballcap"; hat painter conversion table
- hatCol = "#4f8640": JSON — hat.crown = "#4f8640"
- backwards = true: MAPPED — hat.backwards = true; backwards cap
- outfit = "vest": MAPPED — jumper or vest layer; torso.outfit.layers: ["jumper"]
- main = "#e2772c": MAPPED — torso.outfit.layers[0].color = "#e2772c"; outer garment for kit outfit
- second = "#f4ead6": DEFAULT — kit standard shirt cream; no under-garment layer
- accent = "#d8b040": DEFAULT — kit standard gold trim; no trim colour in spec
- pants = "#3d5a9c": JSON — torso.outfit.trousers = "#3d5a9c"
- scale = 0.64: MAPPED — torso.body.build = "kid"; kit kid scale
- headK = 1.12: MAPPED — torso.body.build = "kid"; kit kid headK

### SHAPES
- key: MAPPED — pip.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — pip.json file stem
- id = "pip": MAPPED — pip.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['pip'], SHAPES['pip']": MAPPED — catalog code-reference template + file stem
- role = "Pip, the kid (The Last Loaf, agent F)": PROSE — _doc first clause (max 80 chars): "Pip, the kid (The Last Loaf, agent F)"
- age = "child": MAPPED — torso.body.build = "kid"; child marker
- costume = "ballcap #4f8640, jumper, trousers": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["jumper"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "kid": DEFAULT — torso.body.build = "kid"

### Losses, review and stage handoff
- _doc = "Pip, the kid (The Last Loaf, agent F). Body/outfit = agent E's lab/body/specs/kid.json; hair = W's short ginger under the cap; cap = W2 engine/hats/ballcap.js, green, backwards. Voice af_bella pitched up." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 1.12 — rig-driven expressions.
- face.mouthSize = 1.1 — rig-driven expressions.
- hair.seed = 9 — no specified Look/Shape conversion; review source detail.
- hat.backwards = true — no specified Look/Shape conversion; review source detail.
- torso.body.build = "kid" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].t = "jumper" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckW = 0.42 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckD = 0.09 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.type = "stripes" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.color = "#f3dfb6" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.every = 0.11 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.width = 0.045 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.to = 0.5 — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 0.72 — fixed SK skeleton.
- limbs.armLen = 0.74 — fixed SK skeleton.
- limbs.width = 0.058 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.058 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: GAP: ballcap bill defaults to the crown's dark tone; the kit cap painter uses hatCol for both crown and peak and ignores hatBand.

## postman

### LOOKS
- key: MAPPED — postman.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#6e3226": MAPPED — hair.colour = "auburn"; hair.js COLOURS
- hairStyle = "part": MAPPED — hair.style = "short"; hair style conversion table
- hat = "cap": MAPPED — hat.kind = "flatcap"; hat painter conversion table
- hatCol = "#6f6a72": JSON — hat.crown = "#6f6a72"
- hatBand = "#2f2b36": JSON — hat.band = "#2f2b36"
- outfit = "suit": MAPPED — jacket or coat layer; torso.outfit.layers: ["shirt","jacket","belt","pocket"]
- main = "#33406e": MAPPED — torso.outfit.layers[1].color = "#33406e"; outer garment for kit outfit
- second = "#eae6e0": MAPPED — torso.outfit.layers[0].color = "#eae6e0"; shirt/blouse layer
- accent = "#d9b440": MAPPED — torso.outfit.layers[1].buttonColor = "#d9b440"; torso trim priority
- pants = "#2c3150": JSON — torso.outfit.trousers = "#2c3150"
- wide = 0.7: JSON — torso.body.W = 0.7
- satchel = true: PROSE — HAND52["postman"].satchel = true
- satchelCol = "#8a5a34": PROSE — HAND52["postman"].satchelCol = "#8a5a34"

### SHAPES
- key: MAPPED — postman.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — postman.json file stem
- id = "postman": MAPPED — postman.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['postman'], SHAPES['postman']": MAPPED — catalog code-reference template + file stem
- role = "Sentence (agent S, 2026-11-04): 'A lanky postman in a navy uniform jacket with b": PROSE — _doc first clause (max 80 chars): "Sentence (agent S, 2026-11-04): 'A lanky postman in a navy uniform jacket with b"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "flatcap #6f6a72, shirt, jacket, belt, pocket, trousers": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["shirt","jacket","belt","pocket"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "slim": PROSE — _doc build word: "Slim"; torso.body.build = "slim"

### Losses, review and stage handoff
- Cap painter ignores hatBand; peak uses hatCol.
- _doc = "Sentence (agent S, 2026-11-04): 'A lanky postman in a navy uniform jacket with brass buttons, a grey flat cap and a brown leather satchel at his hip.' Slim, legs 1.38; shirt + navy jacket 4 brass buttons + belt; satchel = a big brown flapped pocket at the hip (no satchel prop/strap layer exists); hat = W2 engine/hats/flatcap.js (first render used a grey bowler before it existed). ~3 min." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 0.98 — rig-driven expressions.
- hair.seed = 7 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "slim" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.95 — fixed SK skeleton.
- torso.outfit.layers[0].t = "shirt" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].collar = "point" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "jacket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].tip = 0.62 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].openW = 0.3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].lapels = false — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].buttons = 4 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].buttonGap = 0.1 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "belt" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].y = 0.2 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].color = "#2b2024" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].buckle = "#d9b440" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[3].t = "pocket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[3].x = 0.62 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[3].y = 0.1 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[3].w = 0.34 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[3].h = 0.2 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[3].color = "#8a5a34" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[3].flap = true — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.38 — fixed SK skeleton.
- limbs.armLen = 0.98 — fixed SK skeleton.
- limbs.width = 0.058 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.06 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: brass buttons

## proof_june

### LOOKS
- key: MAPPED — proof_june.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#6e3226": MAPPED — hair.colour = "auburn"; hair.js COLOURS
- hairStyle = "bob": MAPPED — hair.style = "bob"; hair style conversion table
- outfit = "dress": MAPPED — no torso.outfit.trousers or trousers layer; torso.outfit.layers: ["blouse","jacket","pocket"]
- main = "#2f8a86": MAPPED — torso.outfit.layers[1].color = "#2f8a86"; outer garment for kit outfit
- second = "#f4f1ec": MAPPED — torso.outfit.layers[0].color = "#f4f1ec"; shirt/blouse layer
- accent = "#1d5552": MAPPED — torso.outfit.layers[1].buttonColor = "#1d5552"; torso trim priority
- pants = "#634e46": DEFAULT — HAND52["proof_june"].pants = "#634e46"
- wide = 0.66: JSON — torso.body.W = 0.66
- glasses = true: MAPPED — glasses.kind = "sun"; presence only; one kit glasses painter

### SHAPES
- key: MAPPED — proof_june.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — proof_june.json file stem
- id = "proof_june": MAPPED — proof_june.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['proof_june'], SHAPES['proof_june']": MAPPED — catalog code-reference template + file stem
- role = "fix1 proof: 'June, a slim young woman with an auburn bob, sunglasses, a white bl": PROSE — _doc first clause (max 80 chars): "fix1 proof: 'June, a slim young woman with an auburn bob, sunglasses, a white bl"
- age = "young": PROSE — _doc age phrase: "young"
- costume = "blouse, jacket, pocket, sun": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["blouse","jacket","pocket"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "slim": PROSE — _doc build word: "slim"; torso.body.build = "slim"

### Losses, review and stage handoff
- hat.kind = "none": omit hat.
- Glasses kind "sun" reduced to presence.
- _doc = "fix1 proof: 'June, a slim young woman with an auburn bob, sunglasses, a white blouse under a teal cardigan and a mustard knee-length skirt.' Slim W .66, legs 1.38; auburn bob; spec sunglasses (taken off on screen); owned colour = teal + mustard." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 1 — rig-driven expressions.
- face.browThick = 1.35 — rig-driven expressions.
- face.mouthWidth = 0.92 — rig-driven expressions.
- hair.seed = 6 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "slim" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.94 — fixed SK skeleton.
- torso.outfit.layers[0].t = "blouse" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].collar = "round" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "jacket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].lapels = false — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].buttons = 3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].tip = 0.45 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].openW = 0.36 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "pocket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].x = 0.5 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].y = 0.32 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].w = 0.24 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].h = 0.05 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].color = "#246c69" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.color = "#d9a23a" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.length = "knee" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.shape = "aline" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.flare = 1.2 — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.38 — fixed SK skeleton.
- limbs.armLen = 0.95 — fixed SK skeleton.
- limbs.width = 0.056 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.058 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: GAP: _doc says “mustard knee-length skirt”; no skirt swatch.

## proof_ray

### LOOKS
- key: MAPPED — proof_ray.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#2e2429": MAPPED — hair.colour = "dark"; hair.js COLOURS
- hairStyle = "bob": MAPPED — hair.style = "lobe"; hair style conversion table
- hat = "cap": MAPPED — hat.kind = "flatcap"; hat painter conversion table
- hatCol = "#8a6440": JSON — hat.crown = "#8a6440"
- hatBand = "#4e3826": JSON — hat.band = "#4e3826"
- outfit = "suit": MAPPED — jacket or coat layer; torso.outfit.layers: ["shirt","jacket"]
- main = "#2c3c66": MAPPED — torso.outfit.layers[1].color = "#2c3c66"; outer garment for kit outfit
- second = "#e9e2d0": MAPPED — torso.outfit.layers[0].color = "#e9e2d0"; shirt/blouse layer
- accent = "#1a2440": MAPPED — torso.outfit.layers[1].buttonColor = "#1a2440"; torso trim priority
- pants = "#6e7078": JSON — torso.outfit.trousers = "#6e7078"
- wide = 0.82: JSON — torso.body.W = 0.82
- beard = "stubble": JSON — facialHair.kind = "stubble"

### SHAPES
- key: MAPPED — proof_ray.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — proof_ray.json file stem
- id = "proof_ray": MAPPED — proof_ray.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['proof_ray'], SHAPES['proof_ray']": MAPPED — catalog code-reference template + file stem
- role = "fix1 proof: 'Ray, a medium-built middle-aged man in a brown flat cap, short dark": PROSE — _doc first clause (max 80 chars): "fix1 proof: 'Ray, a medium-built middle-aged man in a brown flat cap, short dark"
- age = "middle-aged": PROSE — _doc age phrase: "middle-aged"
- costume = "flatcap #8a6440, shirt, jacket, trousers, beard": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["shirt","jacket"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "medium": PROSE — _doc build word: "medium"; torso.body.build = "medium"

### Losses, review and stage handoff
- Cap painter ignores hatBand; peak uses hatCol.
- Dropped facialHair.colour = "dark" (beard.js BEARD_COLOURS: #2e2429); Look has no independent beard colour.
- _doc = "fix1 proof: 'Ray, a medium-built middle-aged man in a brown flat cap, short dark hair, a stubble beard, a navy jacket over a checked shirt and grey trousers.' Medium W .82, legs 1.3; brown flatcap; stubble; owned colour = navy." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 0.98 — rig-driven expressions.
- face.browThick = 1.4 — rig-driven expressions.
- face.mouthSize = 1 — rig-driven expressions.
- hair.seed = 2 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "medium" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.95 — fixed SK skeleton.
- torso.body.band = 0.1 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].t = "shirt" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.type = "tartan" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.color = "#b44a3a" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "jacket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].buttons = 3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].tip = 0.42 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].openW = 0.34 — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.3 — fixed SK skeleton.
- limbs.armLen = 0.95 — fixed SK skeleton.
- limbs.width = 0.058 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.06 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.

## ruby

### LOOKS
- key: MAPPED — ruby.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#7c4628": MAPPED — hair.colour = "red"; hair.js COLOURS
- hairStyle = "wave": MAPPED — hair.style = "curly"; hair style conversion table
- outfit = "dress": MAPPED — no torso.outfit.trousers or trousers layer; torso.outfit.layers: ["jumper"]
- main = "#2f8f8a": MAPPED — torso.outfit.layers[0].color = "#2f8f8a"; first torso layer
- second = "#f4ead6": DEFAULT — kit standard shirt cream; no under-garment layer
- accent = "#d8b040": DEFAULT — kit standard gold trim; no trim colour in spec
- pants = "#c9a227": DEFAULT — HAND52["ruby"].pants = "#c9a227"
- wide = 0.8: JSON — torso.body.W = 0.8
- skirt = true: PROSE — HAND52["ruby"].skirt = true
- glasses = true: MAPPED — glasses.kind = "sun"; presence only; one kit glasses painter

### SHAPES
- key: MAPPED — ruby.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — ruby.json file stem
- id = "ruby": MAPPED — ruby.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['ruby'], SHAPES['ruby']": MAPPED — catalog code-reference template + file stem
- role = "Sentence (agent S, 2026-11-04): 'A young woman with red curly hair and round sun": PROSE — _doc first clause (max 80 chars): "Sentence (agent S, 2026-11-04): 'A young woman with red curly hair and round sun"
- age = "young": PROSE — _doc age phrase: "young"
- costume = "jumper, sun": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["jumper"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "curvy": PROSE — _doc build word: "Curvy"; torso.body.build = "curvy"

### Losses, review and stage handoff
- hat.kind = "none": omit hat.
- Glasses kind "sun" reduced to presence.
- _doc = "Sentence (agent S, 2026-11-04): 'A young woman with red curly hair and round sunglasses, in a teal jumper and a long mustard skirt.' Curvy build; curly red; glasses sun; teal jumper + ankle A-line mustard skirt. ~2 min." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 1.02 — rig-driven expressions.
- face.mouthWidth = 0.95 — rig-driven expressions.
- hair.seed = 11 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "curvy" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].t = "jumper" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckW = 0.38 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckD = 0.1 — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.color = "#d6a432" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.length = "ankle" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.shape = "aline" — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.flare = 1.35 — no specified Look/Shape conversion; review source detail.
- torso.outfit.skirt.pleats = 10 — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.25 — fixed SK skeleton.
- limbs.armLen = 0.9 — fixed SK skeleton.
- limbs.width = 0.056 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.058 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: long mustard skirt — hand mustard #c9a227 (prose-only, no skirt swatch)

## s4_big

### LOOKS
- key: MAPPED — s4_big.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#262027": MAPPED — hair.colour = "black"; hair.js COLOURS
- hairStyle = "bob": MAPPED — hair.style = "lobe"; hair style conversion table
- hat = "beanie": MAPPED — hat.kind = "beanie"; hat painter conversion table
- hatCol = "#31405f": JSON — hat.crown = "#31405f"
- hatBand = "#26324f": JSON — hat.cuff = "#26324f"
- outfit = "suit": MAPPED — jacket or coat layer; torso.outfit.layers: ["shirt","coat"]
- main = "#2a3550": MAPPED — torso.outfit.layers[1].color = "#2a3550"; outer garment for kit outfit
- second = "#8a93a0": MAPPED — torso.outfit.layers[0].color = "#8a93a0"; shirt/blouse layer
- accent = "#c7c0ae": MAPPED — torso.outfit.layers[1].buttonColor = "#c7c0ae"; torso trim priority
- pants = "#1f2432": JSON — torso.outfit.trousers = "#1f2432"
- wide = 1: JSON — torso.body.W = 1
- beard = "full": JSON — facialHair.kind = "full"

### SHAPES
- key: MAPPED — s4_big.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — s4_big.json file stem
- id = "s4_big": MAPPED — s4_big.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['s4_big'], SHAPES['s4_big']": MAPPED — catalog code-reference template + file stem
- role = "S-4: the giant torpedoman, tall and wide, black full beard, navy watch cap, dark": PROSE — _doc first clause (max 80 chars): "S-4: the giant torpedoman, tall and wide, black full beard, navy watch cap, dark"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "beanie #31405f, shirt, coat, trousers, beard": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["shirt","coat"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "stout": DEFAULT — torso.body.build = "stout"

### Losses, review and stage handoff
- Dropped facialHair.colour = "black" (beard.js BEARD_COLOURS: #262027); Look has no independent beard colour.
- _doc = "S-4: the giant torpedoman, tall and wide, black full beard, navy watch cap, dark pea coat." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 0.97 — rig-driven expressions.
- face.browThick = 1.5 — rig-driven expressions.
- face.mouthWidth = 0.95 — rig-driven expressions.
- facialHair.scale = 0.74 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "stout" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 1 — fixed SK skeleton.
- torso.outfit.layers[0].t = "shirt" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].collar = "none" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "coat" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].buttons = 4 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].tip = 0.4 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].openW = 0.3 — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.42 — fixed SK skeleton.
- limbs.armLen = 1 — fixed SK skeleton.
- limbs.width = 0.064 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.064 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.

## s4_chief

### LOOKS
- key: MAPPED — s4_chief.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#807872": MAPPED — hair.colour = "grey"; hair.js COLOURS
- hairStyle = "bald_sides": MAPPED — hair.style = "bald_sides"; hair style conversion table
- outfit = "vest": MAPPED — jumper or vest layer; torso.outfit.layers: ["jumper","suspenders","belt"]
- main = "#d9d3c2": MAPPED — torso.outfit.layers[0].color = "#d9d3c2"; outer garment for kit outfit
- second = "#f4ead6": DEFAULT — kit standard shirt cream; no under-garment layer
- accent = "#b7a15a": MAPPED — torso.outfit.layers[2].buckle = "#b7a15a"; torso trim priority
- suspCol = "#5a3e28": MAPPED — torso.outfit.layers[1].color = "#5a3e28"; suspenders layer colour
- pants = "#39404f": JSON — torso.outfit.trousers = "#39404f"
- wide = 0.98: JSON — torso.body.W = 0.98
- beard = "walrus": JSON — facialHair.kind = "walrus"

### SHAPES
- key: MAPPED — s4_chief.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — s4_chief.json file stem
- id = "s4_chief": MAPPED — s4_chief.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['s4_chief'], SHAPES['s4_chief']": MAPPED — catalog code-reference template + file stem
- role = "S-4: the old chief, stout, bald on top, grey walrus moustache, undershirt and br": PROSE — _doc first clause (max 80 chars): "S-4: the old chief, stout, bald on top, grey walrus moustache, undershirt and br"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "jumper, suspenders, belt, trousers, beard": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["jumper","suspenders","belt"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "stout": PROSE — _doc build word: "stout"; torso.body.build = "stout"

### Losses, review and stage handoff
- hat.kind = "none": omit hat.
- Dropped facialHair.colour = "grey" (beard.js BEARD_COLOURS: #d7cec6); Look has no independent beard colour.
- _doc = "S-4: the old chief, stout, bald on top, grey walrus moustache, undershirt and brown suspenders, oil on his belly." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 0.97 — rig-driven expressions.
- face.browThick = 1.5 — rig-driven expressions.
- face.mouthWidth = 1 — rig-driven expressions.
- torso.body.build = "stout" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.94 — fixed SK skeleton.
- torso.outfit.layers[0].t = "jumper" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckW = 0.4 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckD = 0.16 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "suspenders" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "belt" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].color = "#2f2620" — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.14 — fixed SK skeleton.
- limbs.armLen = 0.96 — fixed SK skeleton.
- limbs.width = 0.062 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.064 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.

## s4_cook

### LOOKS
- key: MAPPED — s4_cook.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#6e3226": MAPPED — hair.colour = "auburn"; hair.js COLOURS
- hairStyle = "bob": MAPPED — hair.style = "lobe"; hair style conversion table
- hat = "cap": MAPPED — hat.kind = "flatcap"; hat painter conversion table
- hatCol = "#b9913f": JSON — hat.crown = "#b9913f"
- hatBand = "#8e6d2c": JSON — hat.band = "#8e6d2c"
- outfit = "vest": DEFAULT — shirt + trousers default; no more specific outfit rule matched
- main = "#5f7f9e": MAPPED — torso.outfit.layers[0].color = "#5f7f9e"; first torso layer
- second = "#5f7f9e": MAPPED — torso.outfit.layers[0].color = "#5f7f9e"; shirt/blouse layer
- accent = "#d8b040": DEFAULT — kit standard gold trim; no trim colour in spec
- apron = true: MAPPED — apron torso layer present
- apronCol = "#cfc6ae": MAPPED — torso.outfit.layers[1].color = "#cfc6ae"; apron layer colour
- pants = "#3a3a44": JSON — torso.outfit.trousers = "#3a3a44"
- wide = 0.94: JSON — torso.body.W = 0.94
- beard = "stubble": JSON — facialHair.kind = "stubble"

### SHAPES
- key: MAPPED — s4_cook.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — s4_cook.json file stem
- id = "s4_cook": MAPPED — s4_cook.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['s4_cook'], SHAPES['s4_cook']": MAPPED — catalog code-reference template + file stem
- role = "S-4: the ship's cook, short and round, stubble, ochre flat cap, stained apron ov": PROSE — _doc first clause (max 80 chars): "S-4: the ship's cook, short and round, stubble, ochre flat cap, stained apron ov"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "flatcap #b9913f, shirt, apron, trousers, beard": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["shirt","apron"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "stout": DEFAULT — torso.body.build = "stout"

### Losses, review and stage handoff
- Cap painter ignores hatBand; peak uses hatCol.
- Dropped facialHair.colour = "auburn" (beard.js BEARD_COLOURS: unresolved); Look has no independent beard colour.
- _doc = "S-4: the ship's cook, short and round, stubble, ochre flat cap, stained apron over a chambray shirt." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 1 — rig-driven expressions.
- face.browThick = 1.3 — rig-driven expressions.
- face.mouthWidth = 1.05 — rig-driven expressions.
- torso.body.build = "stout" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.9 — fixed SK skeleton.
- torso.outfit.layers[0].t = "shirt" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].collar = "round" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "apron" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].bib = true — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].width = 0.92 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].bibW = 0.6 — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.06 — fixed SK skeleton.
- limbs.armLen = 0.92 — fixed SK skeleton.
- limbs.width = 0.06 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.062 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.

## s4_diver1

### LOOKS
- key: MAPPED — s4_diver1.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#807872": MAPPED — hair.colour = "grey"; hair.js COLOURS
- hairStyle = "bob": MAPPED — hair.style = "lobe"; hair style conversion table
- hat = "diver": MAPPED — hat.kind = "diver"; hat painter conversion table
- hatCol = "#c79a3e": JSON — hat.shell = "#c79a3e"
- hatBand = "#7e5d22": JSON — hat.trim = "#7e5d22"
- outfit = "vest": MAPPED — jumper or vest layer; torso.outfit.layers: ["jumper","apron","belt"]
- main = "#b7a278": MAPPED — torso.outfit.layers[0].color = "#b7a278"; outer garment for kit outfit
- second = "#f4ead6": DEFAULT — kit standard shirt cream; no under-garment layer
- accent = "#c79a3e": MAPPED — torso.outfit.layers[2].buckle = "#c79a3e"; torso trim priority
- pants = "#8d7a54": JSON — torso.outfit.trousers = "#8d7a54"
- wide = 1: JSON — torso.body.W = 1
- mustache = true: MAPPED — facialHair.kind = "moustache"; single kit mustache painter

### SHAPES
- key: MAPPED — s4_diver1.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — s4_diver1.json file stem
- id = "s4_diver1": MAPPED — s4_diver1.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['s4_diver1'], SHAPES['s4_diver1']": MAPPED — catalog code-reference template + file stem
- role = "S-4: the veteran hard-hat diver, bulky tan canvas suit, brass helmet with a roun": PROSE — _doc first clause (max 80 chars): "S-4: the veteran hard-hat diver, bulky tan canvas suit, brass helmet with a roun"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "diver #c79a3e, jumper, apron, belt, trousers, mustache": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["jumper","apron","belt"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "stout": DEFAULT — torso.body.build = "stout"

### Losses, review and stage handoff
- Facial-hair kind "moustache" reduced to mustache presence.
- Dropped facialHair.colour = "grey" (beard.js BEARD_COLOURS: #d7cec6); Look has no independent beard colour.
- _doc = "S-4: the veteran hard-hat diver, bulky tan canvas suit, brass helmet with a round port, lead weight on the chest. Grey stubble in the port." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 1 — rig-driven expressions.
- face.browThick = 1.5 — rig-driven expressions.
- face.mouthWidth = 0.9 — rig-driven expressions.
- torso.body.build = "stout" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 1 — fixed SK skeleton.
- torso.outfit.layers[0].t = "jumper" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckW = 0.5 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckD = 0.1 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "apron" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].color = "#3f434a" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].bib = true — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].width = 0.7 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].bibW = 0.62 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].to = 0.45 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "belt" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].color = "#2c2a26" — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.2 — fixed SK skeleton.
- limbs.armLen = 0.98 — fixed SK skeleton.
- limbs.width = 0.072 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.072 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.

## s4_diver2

### LOOKS
- key: MAPPED — s4_diver2.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#6e3226": MAPPED — hair.colour = "auburn"; hair.js COLOURS
- hairStyle = "bob": MAPPED — hair.style = "lobe"; hair style conversion table
- hat = "diver": MAPPED — hat.kind = "diver"; hat painter conversion table
- hatCol = "#c4693a": JSON — hat.shell = "#c4693a"
- hatBand = "#7a3f22": JSON — hat.trim = "#7a3f22"
- outfit = "vest": MAPPED — jumper or vest layer; torso.outfit.layers: ["jumper","apron","belt"]
- main = "#8a9068": MAPPED — torso.outfit.layers[0].color = "#8a9068"; outer garment for kit outfit
- second = "#f4ead6": DEFAULT — kit standard shirt cream; no under-garment layer
- accent = "#c4693a": MAPPED — torso.outfit.layers[2].buckle = "#c4693a"; torso trim priority
- pants = "#6f7654": JSON — torso.outfit.trousers = "#6f7654"
- wide = 0.9: JSON — torso.body.W = 0.9

### SHAPES
- key: MAPPED — s4_diver2.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — s4_diver2.json file stem
- id = "s4_diver2": MAPPED — s4_diver2.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['s4_diver2'], SHAPES['s4_diver2']": MAPPED — catalog code-reference template + file stem
- role = "S-4: the young hard-hat diver who gets snagged, slimmer olive canvas suit, coppe": PROSE — _doc first clause (max 80 chars): "S-4: the young hard-hat diver who gets snagged, slimmer olive canvas suit, coppe"
- age = "young": PROSE — _doc age phrase: "young"
- costume = "diver #c4693a, jumper, apron, belt, trousers": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["jumper","apron","belt"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "stout": DEFAULT — torso.body.build = "stout"

### Losses, review and stage handoff
- _doc = "S-4: the young hard-hat diver who gets snagged, slimmer olive canvas suit, copper helmet with a round port, clean shaven." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 1.03 — rig-driven expressions.
- face.browThick = 1.35 — rig-driven expressions.
- face.mouthWidth = 0.9 — rig-driven expressions.
- torso.body.build = "stout" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.98 — fixed SK skeleton.
- torso.outfit.layers[0].t = "jumper" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckW = 0.5 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckD = 0.1 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "apron" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].color = "#3f434a" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].bib = true — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].width = 0.7 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].bibW = 0.62 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].to = 0.45 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "belt" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].color = "#2c2a26" — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.26 — fixed SK skeleton.
- limbs.armLen = 0.96 — fixed SK skeleton.
- limbs.width = 0.07 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.07 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.

## s4_kid

### LOOKS
- key: MAPPED — s4_kid.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#262027": MAPPED — hair.colour = "black"; hair.js COLOURS
- hairStyle = "wave": MAPPED — hair.style = "messy"; hair style conversion table
- outfit = "vest": DEFAULT — shirt + trousers default; no more specific outfit rule matched
- main = "#7c9cbd": MAPPED — torso.outfit.layers[0].color = "#7c9cbd"; first torso layer
- second = "#7c9cbd": MAPPED — torso.outfit.layers[0].color = "#7c9cbd"; shirt/blouse layer
- accent = "#b8352c": MAPPED — torso.outfit.layers[2].color = "#b8352c"; torso trim priority
- scarf = true: MAPPED — scarf torso layer present
- pants = "#2c3346": JSON — torso.outfit.trousers = "#2c3346"
- wide = 0.68: JSON — torso.body.W = 0.68

### SHAPES
- key: MAPPED — s4_kid.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — s4_kid.json file stem
- id = "s4_kid": MAPPED — s4_kid.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['s4_kid'], SHAPES['s4_kid']": MAPPED — catalog code-reference template + file stem
- role = "S-4: the youngest sailor, skinny, big eyes, messy black hair, faded chambray dun": PROSE — _doc first clause (max 80 chars): "S-4: the youngest sailor, skinny, big eyes, messy black hair, faded chambray dun"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "shirt, pocket, scarf, trousers": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["shirt","pocket","scarf"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "slim": DEFAULT — torso.body.build = "slim"

### Losses, review and stage handoff
- hat.kind = "none": omit hat.
- _doc = "S-4: the youngest sailor, skinny, big eyes, messy black hair, faded chambray dungaree shirt, red neckerchief. The face of the film." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 1.04 — rig-driven expressions.
- face.browThick = 1.35 — rig-driven expressions.
- face.mouthWidth = 0.9 — rig-driven expressions.
- hair.seed = 7 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "slim" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.92 — fixed SK skeleton.
- torso.outfit.layers[0].t = "shirt" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].collar = "point" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "pocket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].x = 0.4 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].y = 0.62 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].w = 0.2 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].h = 0.12 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].color = "#6a8aab" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "scarf" — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.14 — fixed SK skeleton.
- limbs.armLen = 0.9 — fixed SK skeleton.
- limbs.width = 0.056 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.058 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.

## s4_lt

### LOOKS
- key: MAPPED — s4_lt.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#2e2429": MAPPED — hair.colour = "dark"; hair.js COLOURS
- hairStyle = "bob": MAPPED — hair.style = "lobe"; hair style conversion table
- hat = "officer": MAPPED — hat.kind = "officer"; hat painter conversion table
- hatCol = "#f0ece2": JSON — hat.crownLit = "#f0ece2"
- hatBand = "#20283c": JSON — hat.band = "#20283c"
- outfit = "suit": MAPPED — jacket or coat layer; torso.outfit.layers: ["shirt","tie","jacket"]
- main = "#26304a": MAPPED — torso.outfit.layers[2].color = "#26304a"; outer garment for kit outfit
- second = "#efe9dc": MAPPED — torso.outfit.layers[0].color = "#efe9dc"; shirt/blouse layer
- accent = "#d8b24a": MAPPED — torso.outfit.layers[2].buttonColor = "#d8b24a"; torso trim priority
- pants = "#1c2233": JSON — torso.outfit.trousers = "#1c2233"
- wide = 0.7: JSON — torso.body.W = 0.7
- mustache = true: MAPPED — facialHair.kind = "moustache"; single kit mustache painter

### SHAPES
- key: MAPPED — s4_lt.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — s4_lt.json file stem
- id = "s4_lt": MAPPED — s4_lt.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['s4_lt'], SHAPES['s4_lt']": MAPPED — catalog code-reference template + file stem
- role = "S-4: the lieutenant, tall and thin, officer cap, navy coat with brass buttons, t": PROSE — _doc first clause (max 80 chars): "S-4: the lieutenant, tall and thin, officer cap, navy coat with brass buttons, t"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "officer #f0ece2, shirt, tie, jacket, trousers, mustache": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["shirt","tie","jacket"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "slim": DEFAULT — torso.body.build = "slim"

### Losses, review and stage handoff
- Facial-hair kind "moustache" reduced to mustache presence.
- Dropped facialHair.colour = "dark" (beard.js BEARD_COLOURS: #2e2429); Look has no independent beard colour.
- _doc = "S-4: the lieutenant, tall and thin, officer cap, navy coat with brass buttons, thin moustache. He sends the messages." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 0.98 — rig-driven expressions.
- face.browThick = 1.4 — rig-driven expressions.
- face.mouthWidth = 0.85 — rig-driven expressions.
- hat.crownMid = "#d8d2c4" — no specified Look/Shape conversion; review source detail.
- hat.crownDark = "#a8a294" — no specified Look/Shape conversion; review source detail.
- hat.visor = "#20283c" — no specified Look/Shape conversion; review source detail.
- hat.gold = "#d8b24a" — no specified Look/Shape conversion; review source detail.
- torso.body.build = "slim" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.98 — fixed SK skeleton.
- torso.outfit.layers[0].t = "shirt" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].collar = "point" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "tie" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].color = "#1c2233" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "jacket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].lapels = true — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].buttons = 4 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].tip = 0.45 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].openW = 0.34 — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.42 — fixed SK skeleton.
- limbs.armLen = 0.98 — fixed SK skeleton.
- limbs.width = 0.056 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.058 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: brass buttons

## s4_navy

### LOOKS
- key: MAPPED — s4_navy.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#563727": MAPPED — hair.colour = "brown"; hair.js COLOURS
- hairStyle = "bob": MAPPED — hair.style = "lobe"; hair style conversion table
- hat = "beanie": MAPPED — hat.kind = "beanie"; hat painter conversion table
- hatCol = "#27324f": JSON — hat.crown = "#27324f"
- hatBand = "#1d2640": JSON — hat.cuff = "#1d2640"
- outfit = "suit": MAPPED — jacket or coat layer; torso.outfit.layers: ["jumper","coat"]
- main = "#d9b12e": MAPPED — torso.outfit.layers[1].color = "#d9b12e"; outer garment for kit outfit
- second = "#f4ead6": DEFAULT — kit standard shirt cream; no under-garment layer
- accent = "#4a3c14": MAPPED — torso.outfit.layers[1].buttonColor = "#4a3c14"; torso trim priority
- pants = "#2a2f3c": JSON — torso.outfit.trousers = "#2a2f3c"
- wide = 0.84: JSON — torso.body.W = 0.84

### SHAPES
- key: MAPPED — s4_navy.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — s4_navy.json file stem
- id = "s4_navy": MAPPED — s4_navy.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['s4_navy'], SHAPES['s4_navy']": MAPPED — catalog code-reference template + file stem
- role = "S-4: the Navy signalman on the rescue ship, medium build, yellow oilskin coat, n": PROSE — _doc first clause (max 80 chars): "S-4: the Navy signalman on the rescue ship, medium build, yellow oilskin coat, n"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "beanie #27324f, jumper, coat, trousers": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["jumper","coat"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "medium": PROSE — _doc build word: "medium"; torso.body.build = "medium"

### Losses, review and stage handoff
- _doc = "S-4: the Navy signalman on the rescue ship, medium build, yellow oilskin coat, navy watch cap. He sends the pings back." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 0.99 — rig-driven expressions.
- face.browThick = 1.4 — rig-driven expressions.
- face.mouthWidth = 0.9 — rig-driven expressions.
- torso.body.build = "medium" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.96 — fixed SK skeleton.
- torso.body.band = 0.1 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].t = "jumper" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].color = "#3c4a66" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckW = 0.4 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckD = 0.1 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "coat" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].buttons = 3 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].tip = 0.42 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].openW = 0.24 — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.26 — fixed SK skeleton.
- limbs.armLen = 0.96 — fixed SK skeleton.
- limbs.width = 0.058 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.06 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.

## s4_skipper

### LOOKS
- key: MAPPED — s4_skipper.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#807872": MAPPED — hair.colour = "grey"; hair.js COLOURS
- hairStyle = "bob": MAPPED — hair.style = "lobe"; hair style conversion table
- hat = "officer": MAPPED — hat.kind = "officer"; hat painter conversion table
- hatCol = "#2d3a58": JSON — hat.crownLit = "#2d3a58"
- hatBand = "#141a29": JSON — hat.band = "#141a29"
- outfit = "suit": MAPPED — jacket or coat layer; torso.outfit.layers: ["shirt","coat"]
- main = "#23304e": MAPPED — torso.outfit.layers[1].color = "#23304e"; outer garment for kit outfit
- second = "#efe9dc": MAPPED — torso.outfit.layers[0].color = "#efe9dc"; shirt/blouse layer
- accent = "#e0b94c": MAPPED — torso.outfit.layers[1].buttonColor = "#e0b94c"; torso trim priority
- pants = "#1b2130": JSON — torso.outfit.trousers = "#1b2130"
- wide = 0.96: JSON — torso.body.W = 0.96
- mustache = true: MAPPED — facialHair.kind = "handlebar"; single kit mustache painter

### SHAPES
- key: MAPPED — s4_skipper.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — s4_skipper.json file stem
- id = "s4_skipper": MAPPED — s4_skipper.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['s4_skipper'], SHAPES['s4_skipper']": MAPPED — catalog code-reference template + file stem
- role = "S-4: the Coast Guard skipper, stout, handlebar moustache, dark officer cap, doub": PROSE — _doc first clause (max 80 chars): "S-4: the Coast Guard skipper, stout, handlebar moustache, dark officer cap, doub"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "officer #2d3a58, shirt, coat, trousers, mustache": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["shirt","coat"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "stout": PROSE — _doc build word: "stout"; torso.body.build = "stout"

### Losses, review and stage handoff
- Facial-hair kind "handlebar" reduced to mustache presence.
- Dropped facialHair.colour = "grey" (beard.js BEARD_COLOURS: #d7cec6); Look has no independent beard colour.
- _doc = "S-4: the Coast Guard skipper, stout, handlebar moustache, dark officer cap, double row of gold buttons." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 0.98 — rig-driven expressions.
- face.browThick = 1.5 — rig-driven expressions.
- face.mouthWidth = 0.95 — rig-driven expressions.
- hat.crownMid = "#232d46" — no specified Look/Shape conversion; review source detail.
- hat.crownDark = "#1a2133" — no specified Look/Shape conversion; review source detail.
- hat.visor = "#141a29" — no specified Look/Shape conversion; review source detail.
- hat.gold = "#e0b94c" — no specified Look/Shape conversion; review source detail.
- torso.body.build = "stout" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.96 — fixed SK skeleton.
- torso.outfit.layers[0].t = "shirt" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].collar = "point" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "coat" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].buttons = 4 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].tip = 0.42 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].openW = 0.28 — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.2 — fixed SK skeleton.
- limbs.armLen = 0.96 — fixed SK skeleton.
- limbs.width = 0.06 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.062 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: double row of gold buttons

## s4_smuggler

### LOOKS
- key: MAPPED — s4_smuggler.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#262027": MAPPED — hair.colour = "black"; hair.js COLOURS
- hairStyle = "bob": MAPPED — hair.style = "lobe"; hair style conversion table
- hat = "cap": MAPPED — hat.kind = "flatcap"; hat painter conversion table
- hatCol = "#6c6a66": JSON — hat.crown = "#6c6a66"
- hatBand = "#4e4c49": JSON — hat.band = "#4e4c49"
- outfit = "vest": MAPPED — jumper or vest layer; torso.outfit.layers: ["jumper","belt"]
- main = "#ece6d8": MAPPED — torso.outfit.layers[0].color = "#ece6d8"; outer garment for kit outfit
- second = "#f4ead6": DEFAULT — kit standard shirt cream; no under-garment layer
- accent = "#b7a15a": MAPPED — torso.outfit.layers[1].buckle = "#b7a15a"; torso trim priority
- pants = "#3b342c": JSON — torso.outfit.trousers = "#3b342c"
- wide = 0.72: JSON — torso.body.W = 0.72
- beard = "stubble": JSON — facialHair.kind = "stubble"

### SHAPES
- key: MAPPED — s4_smuggler.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — s4_smuggler.json file stem
- id = "s4_smuggler": MAPPED — s4_smuggler.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['s4_smuggler'], SHAPES['s4_smuggler']": MAPPED — catalog code-reference template + file stem
- role = "S-4: a whiskey smuggler, lanky, black stubble, grey flat cap, striped sailor jer": PROSE — _doc first clause (max 80 chars): "S-4: a whiskey smuggler, lanky, black stubble, grey flat cap, striped sailor jer"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "flatcap #6c6a66, jumper, belt, trousers, beard": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["jumper","belt"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "slim": DEFAULT — torso.body.build = "slim"

### Losses, review and stage handoff
- Cap painter ignores hatBand; peak uses hatCol.
- Dropped facialHair.colour = "black" (beard.js BEARD_COLOURS: #262027); Look has no independent beard colour.
- _doc = "S-4: a whiskey smuggler, lanky, black stubble, grey flat cap, striped sailor jersey." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 0.99 — rig-driven expressions.
- face.browThick = 1.35 — rig-driven expressions.
- face.mouthWidth = 1 — rig-driven expressions.
- torso.body.build = "slim" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.94 — fixed SK skeleton.
- torso.outfit.layers[0].t = "jumper" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckW = 0.38 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckD = 0.1 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.type = "stripes" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.color = "#b5372c" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "belt" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].color = "#2f2620" — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.34 — fixed SK skeleton.
- limbs.armLen = 0.96 — fixed SK skeleton.
- limbs.width = 0.056 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.058 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.

## s4_wire

### LOOKS
- key: MAPPED — s4_wire.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#563727": MAPPED — hair.colour = "brown"; hair.js COLOURS
- hairStyle = "slick": MAPPED — hair.style = "buzz"; hair style conversion table
- outfit = "vest": MAPPED — jumper or vest layer; torso.outfit.layers: ["jumper","apron"]
- main = "#a8a89c": MAPPED — torso.outfit.layers[0].color = "#a8a89c"; outer garment for kit outfit
- second = "#f4ead6": DEFAULT — kit standard shirt cream; no under-garment layer
- accent = "#d8b040": DEFAULT — kit standard gold trim; no trim colour in spec
- pants = "#556046": JSON — torso.outfit.trousers = "#556046"
- wide = 0.6: JSON — torso.body.W = 0.6
- glasses = true: MAPPED — glasses.kind = "round"; presence only; one kit glasses painter

### SHAPES
- key: MAPPED — s4_wire.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — s4_wire.json file stem
- id = "s4_wire": MAPPED — s4_wire.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['s4_wire'], SHAPES['s4_wire']": MAPPED — catalog code-reference template + file stem
- role = "S-4: the wiry machinist, very thin, buzz cut, round glasses, olive overall bib o": PROSE — _doc first clause (max 80 chars): "S-4: the wiry machinist, very thin, buzz cut, round glasses, olive overall bib o"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "jumper, apron, trousers, round": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["jumper","apron"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "slim": DEFAULT — torso.body.build = "slim"

### Losses, review and stage handoff
- hat.kind = "none": omit hat.
- Glasses kind "round" reduced to presence.
- _doc = "S-4: the wiry machinist, very thin, buzz cut, round glasses, olive overall bib over a grey undershirt." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 0.98 — rig-driven expressions.
- face.browThick = 1.3 — rig-driven expressions.
- face.mouthWidth = 0.82 — rig-driven expressions.
- torso.body.build = "slim" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.96 — fixed SK skeleton.
- torso.outfit.layers[0].t = "jumper" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckW = 0.36 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckD = 0.12 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "apron" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].color = "#6b7a58" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].bib = true — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].width = 0.9 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].bibW = 0.56 — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.36 — fixed SK skeleton.
- limbs.armLen = 0.94 — fixed SK skeleton.
- limbs.width = 0.054 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.056 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.

## teen

### LOOKS
- key: MAPPED — teen.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#2e2429": MAPPED — hair.colour = "dark"; hair.js COLOURS
- hairStyle = "part": MAPPED — hair.style = "fringe"; hair style conversion table
- hat = "beanie": MAPPED — hat.kind = "beanie"; hat painter conversion table
- hatCol = "#d0a032": JSON — hat.crown = "#d0a032"
- hatBand = "#d0a032": PROSE — HAND52["teen"].hatBand = "#d0a032"
- pom = true: MAPPED — hat.pom = true; beanie pompom
- outfit = "vest": MAPPED — jumper or vest layer; torso.outfit.layers: ["jumper","pocket"]
- main = "#8e8c94": MAPPED — torso.outfit.layers[0].color = "#8e8c94"; outer garment for kit outfit
- second = "#f4ead6": DEFAULT — kit standard shirt cream; no under-garment layer
- accent = "#d8b040": DEFAULT — kit standard gold trim; no trim colour in spec
- pants = "#3a3f52": JSON — torso.outfit.trousers = "#3a3f52"
- wide = 0.62: JSON — torso.body.W = 0.62

### SHAPES
- key: MAPPED — teen.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — teen.json file stem
- id = "teen": MAPPED — teen.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['teen'], SHAPES['teen']": MAPPED — catalog code-reference template + file stem
- role = "Sentence (agent S, 2026-11-04): 'A skinny teenage boy in a mustard beanie with a": PROSE — _doc first clause (max 80 chars): "Sentence (agent S, 2026-11-04): 'A skinny teenage boy in a mustard beanie with a"
- age = "teen": PROSE — _doc age phrase: "teen"
- costume = "beanie #d0a032, jumper, pocket, trousers": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["jumper","pocket"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "slim": PROSE — _doc build word: "Slim"; torso.body.build = "slim"

### Losses, review and stage handoff
- _doc = "Sentence (agent S, 2026-11-04): 'A skinny teenage boy in a mustard beanie with a pompom, a grey hoodie-like jumper with a blue stripe and short legs.' Slim W .62, legs 1.05 (teen, between kid and adult); beanie mustard + pom; jumper grey + one wide blue chest stripe; dark brown hair. ~2 min." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 1.06 — rig-driven expressions.
- face.mouthSize = 1 — rig-driven expressions.
- hair.seed = 14 — no specified Look/Shape conversion; review source detail.
- hat.pom = true — no specified Look/Shape conversion; review source detail.
- hat.mount.y = 0.17 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "slim" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 0.82 — fixed SK skeleton.
- torso.outfit.layers[0].t = "jumper" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckW = 0.34 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].neckD = 0.09 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.type = "stripes" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.color = "#3f62a8" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.every = 0.5 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.width = 0.07 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.from = 0.4 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].pattern.to = 0.5 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "pocket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].x = 0 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].y = 0.18 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].w = 0.5 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].h = 0.12 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].color = "#7f7d86" — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.05 — fixed SK skeleton.
- limbs.armLen = 0.82 — fixed SK skeleton.
- limbs.width = 0.056 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.058 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: wide blue chest stripe

## townsperson

### LOOKS
- key: MAPPED — townsperson.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#5c4234": JSON — head.hairDark = "#5c4234"
- hairStyle = "part": DEFAULT — legacy/absent hair.style; documented part fallback
- hat = "fedora": MAPPED — hat.kind = "bowler"; hat painter conversion table
- hatCol = "#c4bfbc": JSON — hat.crownLit = "#c4bfbc"
- hatBand = "#3c3438": JSON — hat.band = "#3c3438"
- outfit = "suit": PROSE — HAND52["townsperson"].outfit = "suit"
- main = "#665041": PROSE — HAND52["townsperson"].main = "#665041"
- second = "#f4eeec": PROSE — HAND52["townsperson"].second = "#f4eeec"
- accent = "#2e2530": PROSE — HAND52["townsperson"].accent = "#2e2530"
- pants = "#634e46": PROSE — HAND52["townsperson"].pants = "#634e46"

### SHAPES
- key: MAPPED — townsperson.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — townsperson.json file stem
- id = "townsperson": MAPPED — townsperson.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['townsperson'], SHAPES['townsperson']": MAPPED — catalog code-reference template + file stem
- role = "The Townsperson (2026-11-03, s12 fitter)": PROSE — _doc first clause (max 80 chars): "The Townsperson (2026-11-03, s12 fitter)"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "bowler #c4bfbc": MAPPED — hat.kind + hatCol, no layers: [], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "round ball head": DEFAULT — no build word or structured body build; kit round ball head

### Losses, review and stage handoff
- _doc = "The Townsperson (2026-11-03, s12 fitter). Grey bowler (src/hats/bowler.js, colours here), brown hair #7e5c48 on the sides under the hat (tracks/townsperson/head.json), brown jacket = torso outfit 'jacket' (src/torso.js buildJacket: lapels, shirt V, dotted tie, 1 button, welt pocket, pale rim streak), limbs .058, prop newspaper (src/props/newspaper.js, the printed page drawn on a canvas texture). Tracks: tracks/townsperson/*.json + per shot *.s12.json (tools/s12_build.py)." — design intent; review detailing and neutral shape against render.
- head.hairLit = "#7e5c48" — kit shades hair.
- head.hairHi = "#9a7863" — kit shades hair.
- head.hairRim = "#7e5c48" — kit shades hair.
- head.litDir[0] = -0.3 — kit shades hair.
- head.litDir[1] = 0.4 — kit shades hair.
- head.litDir[2] = 0.86 — kit shades hair.
- backHair.color = "#5c4234" — derived from hair and hairStyle.
- backHair.shell = "look80" — derived from hair and hairStyle.
- backHair.back = 100 — derived from hair and hairStyle.
- backHair.seed = 2 — derived from hair and hairStyle.
- backHair.litDir[0] = -0.3 — derived from hair and hairStyle.
- backHair.litDir[1] = 0.4 — derived from hair and hairStyle.
- backHair.litDir[2] = 0.86 — derived from hair and hairStyle.
- face = {} — rig-driven expressions.
- hat.crownDark = "#7d7876" — no specified Look/Shape conversion; review source detail.
- hat.term = 0.1 — no specified Look/Shape conversion; review source detail.
- hat.termSoft = 0.42 — no specified Look/Shape conversion; review source detail.
- hat.arc = "#ecebea" — no specified Look/Shape conversion; review source detail.
- hat.arcOn = 0.8 — no specified Look/Shape conversion; review source detail.
- hat.stripe = "#a5a09d" — no specified Look/Shape conversion; review source detail.
- hat.stripeOn = 0.5 — no specified Look/Shape conversion; review source detail.
- hat.brimLit = "#5c5558" — no specified Look/Shape conversion; review source detail.
- hat.brimDark = "#3a3337" — no specified Look/Shape conversion; review source detail.
- hat.brimEdge = "#a39da0" — no specified Look/Shape conversion; review source detail.
- hat.brimEdgeOn = 0.6 — no specified Look/Shape conversion; review source detail.
- torso.outfit = "jacket" — no specified Look/Shape conversion; review source detail.
- limbs.width = 0.058 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.06 — fixed LIMB_W / hand geometry.
- props[0].kind = "newspaper" — stage-author handoff; not a Look field.
- props[0].w = 1 — stage-author handoff; not a Look field.
- props[0].h = 1.28 — stage-author handoff; not a Look field.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: side hair #7e5c48

## tycoon

### LOOKS
- key: MAPPED — tycoon.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#211b26": JSON — head.hairDark = "#211b26"
- hairStyle = "part": DEFAULT — legacy/absent hair.style; documented part fallback
- hat = "fedora": MAPPED — hat.kind = "tophat"; hat painter conversion table
- hatCol = "#3d3742": PROSE — HAND52["tycoon"].hatCol = "#3d3742"
- hatBand = "#d3ac3a": PROSE — HAND52["tycoon"].hatBand = "#d3ac3a"
- outfit = "suit": PROSE — HAND52["tycoon"].outfit = "suit"
- main = "#28222f": PROSE — HAND52["tycoon"].main = "#28222f"
- second = "#f4ead6": DEFAULT — kit standard shirt cream; no under-garment layer
- accent = "#e3c25a": PROSE — HAND52["tycoon"].accent = "#e3c25a"
- pants = "#634e46": PROSE — HAND52["tycoon"].pants = "#634e46"

### SHAPES
- key: MAPPED — tycoon.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — tycoon.json file stem
- id = "tycoon": MAPPED — tycoon.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['tycoon'], SHAPES['tycoon']": MAPPED — catalog code-reference template + file stem
- role = "The Rival Tycoon (2026-11-03, tycoon builder)": PROSE — _doc first clause (max 80 chars): "The Rival Tycoon (2026-11-03, tycoon builder)"
- age = "adult": DEFAULT — no age word in _doc; adult is the majority default
- costume = "tophat #3d3742": MAPPED — hat.kind + hatCol, no layers: [], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "round ball head": DEFAULT — no build word or structured body build; kit round ball head

### Losses, review and stage handoff
- _doc = "The Rival Tycoon (2026-11-03, tycoon builder). Head: black hair top + back, silver wings #a79a9c (tracks/tycoon/head.json hair + hi). Hat: src/hats/tophat.js (gold band, gold brim trim; the Passenger wears it too with bandOn/trimOn 0 or other colours). Torso: outfit 'tycoon' in src/torso.js (tall pill, black frock coat, charcoal lapels, 4 gold buttons, chain + fob, rose; per frame beach (gold waistcoat) / sash / rose flags in torso.json). Limbs .056, hands .058. No props yet (sledgehammer missing). Tracks: tracks/tycoon/*.json (tools/tycoon_build.py)." — design intent; review detailing and neutral shape against render.
- head.hairLit = "#3a3240" — kit shades hair.
- head.hairHi = "#a79a9c" — kit shades hair.
- head.hairRim = "#3a3240" — kit shades hair.
- head.litDir[0] = -0.3 — kit shades hair.
- head.litDir[1] = 0.5 — kit shades hair.
- head.litDir[2] = 0.8 — kit shades hair.
- backHair.color = "#211b26" — derived from hair and hairStyle.
- backHair.shell = "look80" — derived from hair and hairStyle.
- backHair.lit = "#3a3240" — derived from hair and hairStyle.
- backHair.back = 100 — derived from hair and hairStyle.
- backHair.seed = 4 — derived from hair and hairStyle.
- backHair.litDir[0] = -0.3 — derived from hair and hairStyle.
- backHair.litDir[1] = 0.5 — derived from hair and hairStyle.
- backHair.litDir[2] = 0.8 — derived from hair and hairStyle.
- face = {} — rig-driven expressions.
- torso.outfit = "tycoon" — no specified Look/Shape conversion; review source detail.
- limbs.width = 0.056 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.058 — fixed LIMB_W / hand geometry.
- props = [] — stage-author handoff; not a Look field.
- hide = [] — no specified Look/Shape conversion; review source detail.
- HAND52: silver hair wings #a79a9c
- HAND52: Gold waistcoat #d3ac3a has no separate suit-painter slot.

## walter

### LOOKS
- key: MAPPED — walter.json file stem
- skin = "#f2d6bd": DEFAULT — no source skin; kit conversion skin
- hair = "#f2ece5": MAPPED — hair.colour = "white"; hair.js COLOURS
- hairStyle = "bald_sides": MAPPED — hair.style = "bald_sides"; hair style conversion table
- outfit = "suit": MAPPED — jacket or coat layer; torso.outfit.layers: ["shirt","jacket","tie"]
- main = "#7a5a40": MAPPED — torso.outfit.layers[1].color = "#7a5a40"; outer garment for kit outfit
- second = "#f4eeec": MAPPED — torso.outfit.layers[0].color = "#f4eeec"; shirt/blouse layer
- accent = "#3d5241": MAPPED — torso.outfit.layers[2].color = "#3d5241"; torso trim priority
- pants = "#77737a": JSON — torso.outfit.trousers = "#77737a"
- wide = 0.64: JSON — torso.body.W = 0.64
- glasses = true: MAPPED — glasses.kind = "round"; presence only; one kit glasses painter
- beard = "walrus": JSON — facialHair.kind = "walrus"

### SHAPES
- key: MAPPED — walter.json file stem
- w = 1: DEFAULT — documented neutral shape.w; no source shape parameters
- h = 0.98: DEFAULT — documented neutral shape.h; no source shape parameters
- jaw = 0.05: DEFAULT — documented neutral shape.jaw; no source shape parameters
- sq = 2.1: DEFAULT — documented neutral shape.sq; no source shape parameters
- sk = 0: DEFAULT — documented neutral shape.sk; no source shape parameters
- lean = 0: DEFAULT — documented neutral shape.lean; no source shape parameters
- tilt = 0: DEFAULT — documented neutral shape.tilt; no source shape parameters

### catalog
- key: MAPPED — walter.json file stem
- id = "walter": MAPPED — walter.json file stem (not name/id)
- code = "code/engine/chars/charparts.ts -> LOOKS['walter'], SHAPES['walter']": MAPPED — catalog code-reference template + file stem
- role = "Walter, the old man (The Last Loaf, agent F)": PROSE — _doc first clause (max 80 chars): "Walter, the old man (The Last Loaf, agent F)"
- age = "old man": PROSE — _doc age phrase: "old man"
- costume = "shirt, jacket, tie, trousers, round, beard": MAPPED — hat.kind + hatCol, torso.outfit.layers: ["shirt","jacket","tie"], torso.outfit.trousers, glasses.kind and facial hair when present
- shape = "slim": PROSE — _doc build word: "slim"; torso.body.build = "slim"

### Losses, review and stage handoff
- hat.kind = "none": omit hat.
- Glasses kind "round" reduced to presence.
- Dropped facialHair.colour = "white" (beard.js BEARD_COLOURS: #f2ece5); Look has no independent beard colour.
- _doc = "Walter, the old man (The Last Loaf, agent F). Body/outfit = agent E's lab/body/specs/oldman.json (tall, slim, tweed); hair = W's bald_sides white (horseshoe), walrus moustache, round glasses; no hat (the script says bald on top). Voice bm_george." — design intent; review detailing and neutral shape against render.
- head = {} — no specified Look/Shape conversion; review source detail.
- face.eyeSize = 0.95 — rig-driven expressions.
- face.browThick = 1.2 — rig-driven expressions.
- hair.seed = 2 — no specified Look/Shape conversion; review source detail.
- torso.body.build = "slim" — no specified Look/Shape conversion; review source detail.
- torso.body.H = 1 — fixed SK skeleton.
- torso.outfit.layers[0].t = "shirt" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[0].collar = "point" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].t = "jacket" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].tip = 0.5 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].openW = 0.42 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].buttons = 2 — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].pattern.type = "tweed" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].pattern.color = "#4e3828" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[1].pattern.light = "#a8896a" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].t = "tie" — no specified Look/Shape conversion; review source detail.
- torso.outfit.layers[2].stripes = "#8a9a74" — no specified Look/Shape conversion; review source detail.
- limbs.legLen = 1.45 — fixed SK skeleton.
- limbs.armLen = 1 — fixed SK skeleton.
- limbs.width = 0.056 — fixed LIMB_W / hand geometry.
- limbs.handR = 0.058 — fixed LIMB_W / hand geometry.
- hide = [] — no specified Look/Shape conversion; review source detail.
