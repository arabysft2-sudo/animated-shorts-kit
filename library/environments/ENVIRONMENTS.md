# Environment & prop bank
Reference code: `code/src/engine/kits/`. All sets are low-poly 3D with flat toon materials, procedural canvas textures (`code/src/engine/look/draw.ts`) and dark ink outlines.

## 1 · Corner grocery, 1930s (`kits/grocery/store.tsx`)
- Interior: striped wallpaper, wooden shelves full of cans/boxes/jars with labels, checkerboard tile floor (teal/cream), counter with cash register, pendant lamps, wall calendar ("DAY 1/2/3"), price tags, chalkboard, sacks (burlap), barrels, display window with the street behind.
- Front: awning with stripes, big shop sign ("GROCERY"), valance, door, display windows.
- Props: **shopping cart** (`Cart`: wire baskets, wheels, handle; sized to the cast with `CART_K`), wicker baskets with fruit, coins, light bulb ("idea"), workshop pegboard with tools, folding chair → cart build sequence, clock.
- Workshop corner: pegboard wall, workbench, tools, wood floor.

## 2 · 1930s downtown street (`kits/downtown/town.tsx`, `townData.ts`, `street.tsx`)
- A full block, both sides: 28 shop fronts with signs — bakery, hardware, barber shop, five & dime, cinema (RIALTO), tailor, hotels, bank, newspaper office, drug store, shoes, cafe, diner, laundry, books, music, toys, florist, insurance, garage… (brick red/yellow/dark or painted walls, awnings, blade signs, water tanks on roofs).
- Street: asphalt lanes, sidewalks, curbs, parking lanes, cross streets, end towers.
- Street furniture: lamp posts, fire hydrants, mailbox, bins, a street clock (`StreetClock`, settable hours).
- **Cars** (`Car`: colour, doors, driver, wheel spin) and **parking meters** (`Meter`: coin slot, flag, rise) + extras (table & chairs, light bulb, placards).
- Sky: day sky backdrop and a time-of-day switch (day / evening / night / indoor) in the original — basic version only in this kit.

## 3 · Bank — grand banking hall (`kits/bank/bank.tsx`, `furniture.tsx`)
- Interior: marble-tile floor, wallpapered walls, pressed-tin ceiling with wood beams, 4 marble columns with brass bases/capitals, 3 brass chandeliers, tall daylight windows on both side walls, wall clock over the counter, brass "BANK / EST. 1937" plaque over the entry.
- Props: 8 m marble teller counter with brass grille (5 posts + 16 bars), bell + papers + inkwell; BIG round steel vault door (brass ring, 6-spoke wheel, gold dial, handle, rivets) on the back wall; manager's desk corner (desk, chair, banker's lamp, papers, inkwell); velvet queue ropes.
- Angles (9:16): wide hall from the entry [0, 1.7, 3.4] → [0, 1.4, -4]; medium on the counter [0, 1.5, 0.6] → [0, 1.2, -2.2]; close on the vault door [5.2, 1.5, -1.6] → [5.2, 1.4, -3.8].

## 4 · Corporate office (`kits/office/office.tsx`, `furniture.tsx`)
- Interior: wood-plank floor, wallpapered walls, cream ceiling with wood beams, 3 large daylight windows with a city view on the back wall, double entry door with glass panes and brass handles, whiteboard on the left wall, wall clock, brass "ACME CORPORATION / EXECUTIVE OFFICES" plaque over the entry, 4 ceiling light panels.
- Props: 6 open-plan desks (monitor, keyboard, phone, papers, pen cup, chair), conference table with 6 blue chairs and centre runner, **boss's corner** (large desk, leather chair, banker's lamp, brass name plaque, papers, book — the story object, most detailed and brightest), hollow bookshelf with upright books, 3 potted plants.
- Angles (9:16): wide establishing from the entry [0, 2.0, 3.7] → [0, 1.1, -2.5]; medium on the conference table [0.2, 1.6, 3.8] → [2.6, 0.8, 1.8]; close on the boss's desk [3.0, 1.5, -0.9] → [4.2, 0.9, -2.8].

## 5 · Bedroom / living room (`kits/bedroom/bedroom.tsx`, `furniture.tsx`)
- Interior: wood-plank floor, wallpapered walls, cream ceiling with wood beams, daylight windows with red curtains on both side walls, entry door on the front wall, wall clock + framed "HOME" / "FAMILY" plaques on the back wall, two rugs (bedroom + living area).
- Props: **bed** (teal blanket + red throw stripe, pillow — the story object, most detailed and brightest), nightstand with brass lamp + alarm clock + book, dusty-blue sofa with ochre cushions + red throw, coffee table with book + cup, TV on a low stand facing the sofa, hollow bookshelf with upright books + radio, side table with phone (screen lit) + cup.
- Angles (9:16): wide establishing from the entry [0, 2.2, 2.6] → [0, 1.0, -2.0]; medium on the bed [-1.3, 1.5, 0.6] → [-3.5, 0.7, -1.88]; close on the nightstand [-1.5, 1.15, -1.5] → [-2.3, 0.65, -2.55] (phone close-up variant: [1.0, 1.0, -1.6] → [1.85, 0.62, -2.55]); living-room (sofa/TV) [1.2, 1.5, -2.6] → [3.6, 0.8, 0.2] (sofa + coffee table + TV, from the front-left of the living zone — the wide cannot show both the bed zone and the living zone).

## 6 · Courtroom (`kits/courtroom/courtroom.tsx`, `furniture.tsx`)
- Interior: wood-panelled walls, high daylight windows on both side walls, red carpet runner down the centre aisle, brass scales-of-justice emblem + COURT OF LAW sign above the bench, wall clock, two flags flanking the bench.
- Props: raised judge's bench with gold gavel + sound block (story object), witness stand with microphone, jury box (2 rows x 4 chairs, rear row raised), defendant's dock, two lawyers' tables with chairs, papers + inkwell, gallery benches (3 rows), bar rail with centre aisle gap.
- Angles (9:16): wide [0, 1.7, 4.0] → [0, 1.3, -3.5]; medium on the bench [0, 1.6, -0.6] → [0, 1.4, -3.5]; close on the gavel [1.9, 1.9, -2.0] → [1.1, 1.6, -3.25] (witness-stand variant: [-1.8, 1.6, -1.6] → [-3.4, 1.2, -3.3]).

## 7 · Police station / interrogation room (`kits/police/police.tsx`, `furniture.tsx`)
- Interior: checkerboard tile floor (teal/cream), wallpapered walls, cream ceiling with wood beams, daylight windows with navy curtains on both side walls, 2.4 m entry opening on the front wall, wall clock + WANTED posters on the back wall, navy "POLICE / PRECINCT 12" plaque over the entry.
- Props: front desk/reception counter (telephone, papers, pen cup, brass bell + chair), **interrogation corner** (table, two chairs, case folder, single hanging lamp, one-way mirror on the back wall — the story object, most detailed and brightest), holding cell (iron bars front + side, bench with grey blanket), hollow evidence locker with open shelves (evidence boxes, upright folders, brass label).
- Angles (9:16): wide establishing from the entry [0, 1.7, 3.2] → [0, 1.2, -3.5]; medium on the front desk [0, 1.5, 0.3] → [0, 1.0, 2.0]; close on the interrogation table + lamp [-2.6, 1.5, -0.9] → [-3.8, 1.3, -2.3].

## 8 · Restaurant / cafe (`kits/restaurant/restaurant.tsx`, `furniture.tsx`)
- Interior: checker-tile floor, wallpapered walls, cream ceiling with wood beams, large street window on the left wall + side window on the right wall, kitchen pass-through window in the back wall (framed opening + pass shelf + plates), chalk menu board, wall clock, "CAFÉ LUMIÈRE" sign over the entry, 2 potted plants.
- Props: 4 dining tables (**main table set for two** — red cloth, candles, flower vase, the story object, most detailed and brightest), bar counter with 3 stools + brass cash register + bottles, 4 pendant lamps.
- Angles (9:16): wide [0, 2.0, 3.3] → back wall / main table; medium on the main table [-1.5, 1.5, 1.6] → [-1.5, 0, -0.5]; close on the counter [3.4, 1.4, 1.6] → [5.05, 1.2, 1.4] (menu-board variant: [-3.2, 1.8, -1.0] → [-3.2, 1.9, -3.44]).

## 9 · Car interior (`kits/car/car.tsx`, `furniture.tsx`)
- Interior: small enclosed cabin (2.4 m wide × 2.2 m deep × 1.4 m high) — carpet floor, cream roof, wood door panels with chrome handles, daylight through the windshield, side windows and rear window, rear-view mirror, dome light.
- Props: front seats (driver + passenger), back-seat bench with headrests, centre console with gear stick + red knob, handbrake and cup holder; **dashboard** (tilted steering wheel, round gauge faces, glowing radio, hollow glovebox with a folded map — the story object, most detailed and brightest).
- Angles (9:16): wide from the back seat [0, 1.1, -0.95] → [0, 0.7, 0.9]; medium on the driver [0.45, 1.0, -0.1] → [-0.55, 0.75, 0.85]; close on the dashboard gauges [-0.35, 0.95, 0.35] → [-0.55, 0.74, 0.69] (mirror variant: [0, 1.0, 0.3] → [0, 1.18, 0.98]).

## 10 · Residential street (`kits/street/street.tsx`, `furniture.tsx`)
- Exterior: quiet residential side street, 16 × 8 m — the calm/night/mystery alternative to downtown. Asphalt road, sidewalk strip, sky backdrop behind the houses; characters walk at y=0.
- Structures: 3 brick houses (pitched roofs, chimneys, doors, windows) along the back, fronts facing the street; main house has the warm-lit front window (story object, brightest detail); wooden front-garden fences; low stone wall with a path gap to the main door.
- Props: 2 trees, 2 street lamps, parked bicycle, mailbox with red flag, MAPLE STREET sign.
- Angles (9:16): wide [0, 2.2, 6.5]; medium main house [0, 1.6, 2.2]; close lamp/mailbox [2.6, 1.5, 1.0].

## 11 · Market / bazaar (`kits/market/market.tsx`, `furniture.tsx`)
- Exterior: open-air market square, 14 × 10 m stone pavement (drawSidewalk), sky backdrop at the far end. Structures: 4 stalls with striped awnings (drawAwning + scalloped valance) — main fruit stall (story object, brightest, two-layer fruit pile) back-left, second stall back-right, two side stalls facing the centre; central stone well with gabled roof, water disc and bucket; MARKET sign arch at the back; brick corner stubs.
- Props: open produce crates (fruit visible above the rails), burlap sacks, hand cart with wheels.
- Angles (9:16): wide [0, 2.2, 7.5]; medium main stall [-4.3, 1.6, -0.6]; close well/crates [1.0, 1.2, 1.5].

## 12 · Train station (`kits/station/station.tsx`, `furniture.tsx`)
- Exterior: a raised platform beside two railway tracks, 18 × 10 m, for travel, farewells, escapes, and historical/classic stories. Ground is asphalt track bed; the platform (top y=0.9) is brick with a sidewalk slab and a white edge line; sky backdrop at the far end.
- Structures: platform (18 m long), 2 tracks (rails + sleepers), small brick station building with ticket window, door and STATION sign, big station clock on an iron post (story object — largest and brightest element).
- Props: steam locomotive front on track 1 (boiler, chimney, headlamp, cab with window, 8 wheels), 2 benches, 2 luggage groups (trunk + suitcases), 3 platform lamps.
- Characters walk on the platform (feet at y=0.9); the tracks sit lower, at y=0.
- Angles (9:16): wide [0, 2.2, -8] (platform + train + building); medium [-1.5, 2.0, -3.5] (benches + clock); close [-1.5, 1.4, -5.5] (locomotive front; luggage variant [1.1, 1.6, -1.5]).

## 13 · School / Classroom (`kits/school/school.tsx`, `furniture.tsx`)
- Interior: a classroom, 10 × 7 × 3.4 m. Front wall (z=−3.5) carries the story object: a big chalkboard (4.4 m, `drawChalk` with frame, chalk tray, chalk sticks + eraser), flanked by educational posters (ABC/123, THE SUN / LA TERRE) and a wall clock. Teacher's desk (books, brass bell, chair) at the front; 3 rows × 3 student desks with chairs, each with books + pencil; bookshelf (hollow frame, open shelves, upright + stacked books) on the left wall; globe on a stand by the teacher's desk.
- Tall daylight windows (`drawDay` glass, red curtains) on both side walls; wood floor, wallpaper walls, ceiling beams; entry door (right side of back wall) + SCHOOL / CLASSROOM plaque.
- Angles (9:16): wide [0, 1.9, 3.2] (whole classroom); medium [0, 1.5, 0.2] (teacher's desk + blackboard); close [−2.6, 1.3, 0.6] (front-row student desk; globe variant [−3.2, 1.2, −2.0]).

## 14 · Public park (`kits/park/park.tsx`, `furniture.tsx`)
- Exterior: a park lawn, 16 × 12 m. Structures: central stone fountain (story object — basin, water disc above the rim, upper tier, brass spout with droplet, 4 falling-water streams); winding 3-slab stone path; 3 wooden benches (2 angled toward the fountain, 1 at the back); 6 trees; 2 flower beds; 2 street lamps; small pond (stone rim + water disc above it); PUBLIC PARK / EST. 1924 sign on iron posts at the front; sky backdrop.
- Props: flowers (red/yellow/pink, 8 per bed), glowing lamp glass.
- Palette: green lawn, grey stone, warm wood, blue water.
- Angles (9:16): wide [0, 2.4, 7.5] (whole park, fountain centre); medium [0, 1.6, 1.2] (fountain); close [−2.0, 1.2, 1.8] (bench + flowers; fountain-water variant [1.2, 1.3, −0.6]).

## 15 · Home kitchen (`kits/kitchen/kitchen.tsx`, `furniture.tsx`)
- Interior: a home kitchen, 9 × 6 × 3.2 m, floor y=0, entry from +z (hallway door in the front wall). Counter run with hollow open wall shelf (jars, bottles, cutting board); stove with the steaming pot (story object — red pot, steel lid, brass knob/handles, 3 steam puffs); sink with iron faucet + dish rack of upright plates; dining table for four (red cloth, plates, cups, bread loaf) under a pendant lamp; tall steel fridge with cream door + brass handles + magnet/note; hanging pots rail on the right wall; 2 daylight windows with teal curtains (left + right walls); wall clock + "KITCHEN / HOME SWEET HOME" plaque; red rug.
- Palette: checker-tile floor, striped wallpaper, warm wood counters, cream/steel appliances, red + teal accents.
- Angles (9:16): wide [0, 1.9, 2.7] (full kitchen, back wall); medium [0, 1.5, −0.6] (stove + counters); close [2.6, 1.4, 2.0] (dining table; steaming-pot variant [0.9, 1.4, −1.4]).

## 16 · Parking garage (`kits/garage/garage.tsx`, `furniture.tsx`)
- Interior: an underground garage, 20 × 12 × 3 m, for crime / mystery / chase Shorts. Concrete floor with painted bay lines (white left row, yellow right row), 6 concrete pillars with yellow base stripes, 9 fluorescent ceiling lights, a ramp up to the exit (front-right), elevator + stairwell doors on the back wall, PARKING / EXIT / ELEVATOR / STAIRS signs, oil stains, ticket machine.
- Props: 5 parked cars — hero red car (centre-left bay, most detailed: antenna, licence plate, chrome grille) + blue / teal / grey / blue cars; ticket machine (glowing screen, ticket + coin slots); pillars.
- Angles (9:16): wide [0, 1.8, 5.5] (full 20 m garage); medium [−4.5, 1.5, 2.5] (hero car); close [−6, 1.5, −3.2] (elevator door; bay-lines variant [−8.6, 1.0, 2.0]).

## 17 · Dark alley (`kits/alley/alley.tsx`, `furniture.tsx`)
- Exterior: a dark narrow alley between two tall brick walls, 4 × 14 m — crime/mystery scenes, chases, secret meetings. Night sky strip above; entry from +z.
- Shell: wet asphalt ground, two 5 m brick walls, brick back wall, rusted door (left wall) with brass handle, drainpipe (right wall), 3 puddles.
- Story object: green dumpster (brightest in the scene) with lid, ribs, wheels, 2 trash bags — against the right wall at the far end.
- Props: fire-escape platform + 6-step staircase (left wall), 2 trash cans, flickering wall lamp (right wall), 2 hollow open crates with visible bottles, 2 black cat silhouettes, "RUELLE SOMBRE" plaque on the back wall.
- Palette: dark red-brown brick, wet grey asphalt, pale-blue puddles, bright green dumpster, warm lamp glow against a night-blue sky.
- Angles (9:16): wide [0, 1.8, 9.0] (full 14 m length); medium [0, 1.6, 0.5] (lamp/dumpster); close [−0.7, 0.9, 1.0] (trash cans/puddle).

## 18 · Rooftop (`kits/rooftop/rooftop.tsx`, `furniture.tsx`)
- Exterior terrace, 12 × 9 m, floor y=0. Roof slab with parapet walls all round + iron cap rails; city skyline backdrop plane at the far end (z=−4.49, normal +Z). Stairwell shed (back-left) with wood door, brass knob, ROOFTOP sign.
- Props: red water tank on legs with ladder + outlet pipe (story object), 2 AC units with fan + copper pipe, antenna mast + satellite dish + red tip light, wooden bench with backrest, clothesline with 4 drying cloths.
- Angles (9:16): wide [0, 2.2, 7.0] (whole rooftop + skyline); medium [0.8, 1.6, −0.2] (tank/AC); close [1.6, 1.3, 3.4] (bench; clothesline variant [−3.4, 1.4, 4.0]).

## 19 · Elevator (`kits/elevator/elevator.tsx`, `furniture.tsx`)
- Interior: a small steel elevator cabin, 2 × 2 × 2.4 m, floor y=0, entry from +z through the sliding doors. A 1.7 m character fits standing inside.
- Story object: sliding steel doors (closed, brass jambs + header, floor indicator "3" above).
- Props: button panel on the right wall (6 floor buttons + red emergency button); handrail along the back wall; full-length mirror on the left wall; small wood bench with red cushion in the back-left corner; "MAX 8 PERSONS / 1200 KG" plaque on the back wall; recessed ceiling lamp.
- Palette: brushed steel greys, brass, cream ceiling, checker-tile floor, red emergency accent.
- Angles (9:16): wide [0, 1.7, 0.9] (just inside the doors, looking back); medium [−0.1, 1.3, 0.6] (button panel); close [0, 1.3, −0.2] (doors + indicator; mirror variant [0.3, 1.4, 0]).

## 20 · Palace / Throne Room (`kits/palace/palace.tsx`, `furniture.tsx`)
- Interior: a grand throne room, 14 × 10 × 5 m, entry from +z, for kings, ancient history and wealth/power stories.
- Story object: gold throne with red velvet cushion and crown motif, on a raised marble dais (2 steps) at the back wall.
- Long red carpet with gold edges leading from the entry to the dais; 6 marble columns with gold capitals/bases; 4 tall arched windows with daylight + red velvet curtains on the side walls; 2 crystal chandeliers (2 tiers, 10 candles) hanging from the ceiling; red wall banners with gold crests flanking the throne; wall clock; "PALACE" plaque above the entry.
- Props: long banquet table with golden goblets, plates and candlesticks; crown on a red velvet cushion on a round side table.
- Angles (9:16): wide [0, 1.9, 4.2] (down the carpet to the dais); medium [0, 1.6, −0.8] (throne); close [3.6, 1.3, 0.3] (crown cushion; banquet-table variant [−3.0, 1.5, 2.8]).

## 21 · Science lab (`kits/lab/lab.tsx`, `furniture.tsx`)
- Interior: a science laboratory, 10 × 7 × 3.4 m, entry from +z (2.4 m opening), for inventions, experiments, scientist stories and medical discoveries. Checker-tile floor, striped wallpaper, tall daylight windows on both side walls, chalkboard with formulas on the back wall, wall clock, "LABORATORY / EST. 1924" plaque over the entry.
- Props: 2 lab benches (sink + tap, test-tube rack, coloured beakers, gas burner with blue flame); bubbling flask story object — bright green liquid, bubbles, steam — on the main bench; microscope on its own side table (brass stage, slide, angled tube); teaching skeleton on a wheeled stand; 2 hollow open bottle shelves with 12 coloured bottles; ceiling lamps, wood beams.
- Angles (9:16): wide [0, 1.9, 3.2] (whole lab); medium [−2.2, 1.5, 0.6] (flask bench); close [1.2, 1.3, 2.5] (microscope).

## 22 · Theater / Auditorium (`kits/theater/theater.tsx`, `furniture.tsx`)
- Interior: an auditorium, 16 × 12 × 6 m, entry from +z (rear double doors), for speeches, performances, inventions in front of an audience, embarrassing moments. Raised stage (top y=0.9) with red velvet curtains (gold trim, valance, tie-backs), gold proscenium arch, footlights; podium with microphone; grand piano (open lid, music stand); 4 rows × 8 red audience seats with a centre red-carpet aisle; rear balcony with brass railing; 3 ceiling spotlights; wall clock; THEATER plaque above the entry.
- Angles (9:16): wide [0, 2.2, 5.5] (full auditorium from under the balcony); medium [0, 1.8, 0.5] (stage); close [−0.8, 1.7, −2.8] (podium; piano variant [2.2, 1.7, −2.6]).

## 23 · Museum / Art Gallery (`kits/museum/museum.tsx`, `furniture.tsx`)
- Interior: a gallery hall, 14 × 9 × 4 m, entry from +z, for clever thefts, artifacts, historical/art stories. No windows.
- Gallery walls with framed paintings on all three walls; the famous portrait (gold frame, "LA GIOCONDA" plaque beneath) is the story object, centred on the back wall under its own spotlight.
- Two hollow glass display cases on pedestals — a golden vase and an ancient scroll, both visible through the glass; marble statue on a pedestal under a second spotlight.
- Velvet rope barrier in front of the famous painting; two benches; ceiling spotlights; "MUSEUM" plaque above the entry.
- Angles (9:16): wide [0, 2.2, 3.8] (full hall); medium [0, 2.0, −0.5] (famous painting); close [−3.6, 1.5, 0.2] (display case; statue variant [3.2, 1.8, 0.3]).

## 24 · Factory / Workshop (`kits/factory/factory.tsx`, `furniture.tsx`)
- Interior: a factory floor, 16 × 10 × 4.5 m, concrete floor, brick walls, entry from +z, for engineering, manufacturing, struggle/inventor stories.
- Props: big steel press machine with lever, gauges and warning stripes (story object); workbench with vise, hammer, wrench and parts; conveyor belt with rollers and cardboard boxes; control panel with buttons, red emergency button and blinking light; tool wall with hanging wrenches; crates and barrels; wall pipes; hanging industrial lamps; "FACTORY / EST. 1924" sign.
- Palette: steel grey, safety yellow, brick red-brown, teal/rust barrels.
- Angles (9:16): wide [0, 2.2, 4.2] (full floor); medium [−4.5, 1.6, −0.5] (press); close [5.6, 1.5, −2.0] (control panel; tool-wall variant [0.8, 1.6, −2.6]).

## 25 · Old library / Archive (`kits/library/library.tsx`, `furniture.tsx`)
- Interior: an old library/archive, 12 × 8 × 4 m, entry from +z, for research, historical secrets, discovering documents.
- Tall bookshelves with old books (4 hollow-frame shelves, 32 books each), on both side walls and flanking the fireplace on the back wall.
- Reading table with a brass lamp and the ancient open book (story object: glowing pages, most detailed and brightest), stacked books, ink pot.
- Rolling ladder on a rail against the left bookshelf; globe on a brass stand.
- Stone fireplace with a glowing fire, mantel, hearth; tall arched windows with daylight and red velvet curtains; red rug with gold edges; wall clock; "LIBRARY / READING ROOM" plaque above the entry.
- Angles (9:16): wide [0, 1.9, 3.4] (full hall); medium [0.5, 1.4, 2.5] (table/book); close [−3.4, 1.6, 1.2] (bookshelf/ladder); fireplace [0, 1.5, 1.5] (stone fireplace + glowing fire + mantel + clock, from the reading table — the wide trades the fireplace for the shelves).

## 26 · Prison / Jail Cell (`kits/prison/prison.tsx`, `furniture.tsx`)
- Interior: a jail cell block, 10 × 6 × 3.5 m, floor y=0, entry from +z (guard corridor), for prison escapes, regret, true crime stories. Brick walls, concrete floor, wood ceiling beams.
- Story object: barred cell door — iron-bar frame (7 vertical bars + rails) with a brass lock and keyhole, facing the guard corridor.
- Props: iron-frame bunk bed (two mattresses, grey blankets, pillows, ladder rungs) against the left wall; small wood table with tin cup and plate + wood stool; tin bucket with water in the back-right corner; barred window high on the back wall (daylight glass, 5 iron bars); guard-corridor railing (iron bars, gap at the entry); flickering ceiling light in a wire cage; "CELL 13" plaque above the entry.
- Palette: grey-brown brick, grey concrete, dark iron, brass lock, grey blankets.
- Angles (9:16): wide [0, 1.9, 2.6] (full cell block); medium [−3.2, 1.5, 0.8] (cell door); close [2.6, 1.3, −0.9] (table; bucket variant [4.5, 1.0, −1.5]).

## 27 · Old castle / Fortress hall (`kits/castle/castle.tsx`, `furniture.tsx`)
- Interior: a stone hall, 14 × 9 × 5 m, entry from +z through a 2.4 m opening, for historical wars, sieges, medieval stories. Stone-flag floor, grey brick walls, dark wood ceiling with beams, 4 stone columns with capitals.
- Props: war table (story object — rolled map with gold caps, cream map with red route lines, 2 candles, 4 miniature flags), 2 suits of armor with spears flanking the back wall, 6 wall torches with flames (3 per side wall), fireplace with fire and iron logs, 4 red banners with gold crests, 3 shields on the back wall, "CASTLE" plaque above the entry.
- Palette: grey stone, dark wood, red + gold, iron/steel, candle-flame orange.
- Angles (9:16): wide [0, 1.9, 4.2] (down the hall); medium [0, 1.6, 0.6] (war table; armor variant [−4.6, 1.6, −1.2]); close [0.5, 2.0, −2.2] (shields; torch variant [−5.0, 1.9, −1.0]).

## 28 · Bunker / Secret Room (`kits/bunker/bunker.tsx`, `furniture.tsx`)
- Interior: a concrete bunker / secret room, 9 × 7 × 3 m, floor y=0, entry from +z through a heavy metal door with a wheel handle, for conspiracies, military plans, secret decisions.
- Story object: big map table — war map with red/blue route lines, 5 coloured pins, 3 miniature flags, papers, brass desk lamp (most detailed and brightest), under a hanging bulb.
- Props: radio set with dial, needle, speaker grille, brass knobs and slanted antenna on a stand table against the right wall; steel safe with brass combination dial, handle and rivets against the left wall; heavy metal door with wheel handle, hinges and "TOP SECRET / EYES ONLY" plaque; wall clock; iron ceiling beams and back-wall pipe; stacked wood crates.
- Palette: grey-green concrete, dark iron/steel, brass, wood, cream map, red/blue/green pins.
- Angles (9:16): wide [2.8, 1.9, 3.0] (full room); medium [1.2, 1.5, 1.6] (map table); close [2.7, 1.3, −1.3] (radio; safe variant [−2.6, 1.2, −1.4]).

## 29 · TV / Radio studio (`kits/studio/studio.tsx`, `furniture.tsx`)
- Interior: a TV/radio studio, 12 × 9 × 4 m, entry from +z (2.4 m opening), for media interviews, live scandals and breaking news. Dark wood floor, dark blue-grey walls.
- News desk (story object): wood desk with red front stripe, two gooseneck microphones, paper stacks, brass pencil cup, glowing red ON AIR desk lamp.
- Backdrop screen: 7 m wide city-skyline screen (`drawSkyBack`) on the back wall, glowing red "ON AIR" sign above it.
- Two studio cameras on tripods (lens + glass front + red tally light), two studio light stands with tilted lamp heads, two red-cushion guest chairs.
- "STUDIO / RADIO · TELEVISION" plaque on the front wall, wall clock, 3 ceiling light panels.
- Angles (9:16): wide [0, 1.9, 4.0] (whole studio); medium [0, 1.5, −0.4] (news desk); close [−1.4, 1.5, −0.2] (studio camera; mic variant [0.7, 1.35, −1.8]).

## 30 · Harbor / Port (`kits/harbor/harbor.tsx`, `furniture.tsx`)
- Exterior: a 16 × 10 m wooden pier (deck y=0) over a sea plane (y=−0.4), sky backdrop at z=−14, for shipping, smuggling, arrival/departure of ships.
- Props: docked ship with mast, two sails and red flag (story object, moored in the sea at x=9.8); small dock crane with jib, cable and hook block; crate stacks (`drawCrate`); iron-banded barrels; coiled ropes; striped lighthouse on a rock in the background; 5 seagulls; iron bollards; "HARBOR" plaque sign on posts at the pier entrance.
- Palette: weathered wood, sea blue, sail cream, hull red-brown.
- Angles (9:16): wide [0, 2.2, 9.5] (full pier + ship + lighthouse); medium [−3.2, 1.6, 2.0] (crane/crates); close [1.2, 0.9, 4.6] (ropes/lighthouse).

## 31 · Sea / Boat (`kits/sea/sea.tsx`, `furniture.tsx`)
- Exterior: a 10 × 6 m wooden boat deck (deck y=0) on the open sea, sea plane at y=−0.3, sky backdrop at z=−8, for survival, sailors, exploration, storms.
- Story object: tall mast with a white sail (brightest, most detailed), red flag at the mast top, rigging lines to the rails, hanging lantern.
- Props: ship's wheel / helm at the stern; railings around the deck; crates (`drawCrate`) and iron-banded barrels; coiled ropes; hull sides below the deck edge; sun in the sky.
- Palette: deck wood, dark wood, hull red-brown, sea blue, sail cream, rope tan, brass, red flag.
- Angles (9:16): wide [0, 2.2, 7.5] (full deck + mast + sea); medium [0, 1.6, 4.2] (helm, mast + sail behind); close [−2.6, 1.0, 3.0] (crate; barrel variant [2.6, 1.0, 0.6]).

## 32 · Snow / Arctic (`kits/snow/snow.tsx`, `furniture.tsx`)
- Exterior: a snowy arctic landscape, 16 × 12 m, for survival, bitter cold and expedition Shorts. Snow-covered ground with drift mounds and a footprint trail; pine trees with snow on their branches; a snow-brick igloo with a glowing entrance (the story object, brightest in frame); a campfire ringed with stones, logs and crossed sticks; a wooden sled with rope; snow-capped mountain cones against a pale sky backdrop plane.
- Props: igloo (dome + brick courses + glowing tunnel entrance), campfire (stone ring, 3 logs, twin flames), sled (runners, slats, rails, rope), 5 snowy pines, footprint trail, 4 snow drifts, 5 mountains (2 snow-capped).
- Angles (9:16): wide [0, 2.2, 5.5] (whole landscape); medium [0.2, 1.5, 3.2] (igloo/campfire); close [4.2, 1.2, 3.4] (sled/trees).

## 33 · Dense forest (`kits/forest/forest.tsx`, `furniture.tsx`)
- Exterior: a misty forest clearing, 16 × 12 m, for lost / survival / chase / mystery Shorts. Ground: moss-green forest floor, dirt path front-to-back, small stream across the clearing with flat stepping stones.
- Story object: giant ancient tree with a hollow (dark cavity mouth framed in wood, firefly glow inside) and mushrooms at its base, back-left.
- Fallen-log bridge over the stream, 10 tall pines around the edges, bushes with red berries, 8 fireflies, FOREST sign on an iron post at the front-right, misty green backdrop plane at the far end.
- Angles (9:16): wide [0, 2.4, 7.5] (whole clearing); medium [1.0, 1.6, 4.5] (tree + log); close [2.6, 1.0, 1.6] (mushrooms/stream; hollow variant [−4.5, 1.4, −1.5]).

## 34 · Desert (`kits/desert/desert.tsx`, `furniture.tsx`)
- Exterior: a desert, 18 × 12 m sand ground y=0, for challenge, thirst, survival, historical caravans. Sand ground plane + darker sand patches; dunes backdrop plane at z=−6 with a flattened-sphere dune ridge in front of it; bright sun disc; scattered rocks.
- Story object: saddled camel (body + hump, neck/head, blanket + saddle + pommel, reins) centre-left at [−2.5, 0, −1].
- Oasis: water pool plane at y=0.02 with a 10-stone rim + 2 leaning palms (`Tb` trunks, 6 frond tubes each) back-right at [4.5, 0, −2.5].
- Bedouin tent: hollow shell, two sloped box roofs meeting at ridge y≈1.86, striped slopes, split front wall with 0.9 m doorway + lintel, ridge pole + door posts; front-left at [−5.5, 0, 2.5].
- Campfire: 8-stone ring, 3 leaning logs, flame + ember spheres; front-centre at [0.8, 0, 3.0].
- "DESERT / THE EMPTY QUARTER" sign on two posts, front-right at [7.8, 2.6, 4.6].
- Angles (9:16): wide [0, 3.2, 10.5] → [0, 1.2, −2]; medium [1.5, 1.9, 4.5] → [1, 1.3, −1.8] (oasis/camel); close [−2.2, 1.4, 6.5] → [−2.5, 0.9, 2.8] (tent/campfire).

## 35 · Mountain / Cliff (`kits/mountain/mountain.tsx`, `furniture.tsx`)
- Exterior: a rocky mountain slope with a steep cliff face, 18 × 12 m, for climbing, challenge, achievement and danger Shorts. Winding dirt path of flat circles and slope stepping stones from the front to the cliff base; tilted rock slope rising to the cliff; two snow-capped peaks and three clouds against a sky backdrop plane at the far end.
- Story object: summit peak with a red flag on an iron pole and a cairn of three stones, brightest in frame, at [−2, 0, −4.6] (apex y 5.0).
- Climbing rope (anchor piton, red rope with 3 knots, 2 coils resting on the slope) down the cliff front face at [−2, 0, −2.8]; hollow stone shelter (walls + 1.0 m doorway + lintel + roof slab + floor stone) at [5.5, 0, 3.6]; 3 boulder clusters; SUMMIT sign on a wooden post at the trailhead [1.8, 0, 2.6]; 5 scattered rocks.
- Angles (9:16): wide [0, 2.2, 7.5] → [0, 2.5, −3] (whole mountain + cliff); medium [−1.5, 4.2, 0.8] → [−2, 5.5, −4.6] (summit flag + cairn); close [−1.2, 2.4, −0.6] → [−2, 3.2, −2.8] (climbing rope / rocks).

## 36 · Cave (`kits/cave/cave.tsx`, `furniture.tsx`)
- Rock-enclosed interior: a cave, 12 × 9 m, height 4 m, for exploration, treasure, hiding and survival Shorts. Rock floor, walls and low ceiling; dark tunnel opening in the front wall (entry from +z) with a dark tunnel plane + side walls behind it.
- Story object: open treasure chest with gold coins spilling out, brightest piece, at [−1.5, 0, −2.5].
- 8 stalactites hanging from the ceiling, 5 stalagmites rising from the floor; wall torches with flames; small pool of water with a stone rim; glowing crystal clusters; boulders; "CAVE" sign on the back wall.
- Angles (9:16): wide [0, 1.5, 6.0] → [−1.5, 0.6, −2.5] (whole interior through the tunnel mouth); medium [−0.8, 1.4, 0.2] → [−1.5, 0.5, −2.5] (treasure chest); close [3.4, 1.0, −1.2] → [3.0, 0.3, −3.5] (glowing crystals / torch).

## 37 · Deserted Island / Beach (`kits/island/island.tsx`, `furniture.tsx`)
- Exterior: a deserted island beach, 16 × 12 m, for survival, castaway and adventure Shorts. Sand ground with darker patches, sea plane at the far end (y=−0.15), sky backdrop + bright sun at z=−6.
- Story object: leaning palm tree with coconuts, brightest, on the left side near the water.
- Small raft with mast + sail floating on the sea; campfire with logs and stone ring; "SOS" spelled out in stones on the sand; message in a bottle (upright, paper scroll out); buried treasure chest, half-dug out — hollow, open lid, gold pile + coins visible.
- Angles (9:16): wide [0, 2.2, 7.5] → [0, 1.0, −3.0] (beach + sea); medium [−2.0, 1.7, 2.5] → [−4.5, 1.5, −3.0] (palm / raft); close [0.5, 1.1, 3.8] → [0, 0.2, 1.2] (SOS stones + bottle).

## 38 · Farm / Countryside (`kits/farm/farm.tsx`, `furniture.tsx`)
- Exterior: a farmyard, 18 × 12 m, for simple stories, rural life, calm and humble-beginnings Shorts. Grass ground with a dirt road from the front gate to the barn door; wooden front fence with a road gap; 4-row vegetable garden; FARM / EST. 1924 sign on iron posts; green-fields sky backdrop at the far end.
- Story object: red barn with white trim and an open doorway (hollow shell, swung-open door, hay inside), brightest, with a windmill beside it.
- 3 hay bales (one stacked); a cow, 3 chickens.
- Angles (9:16): wide [0, 2.2, 7.5] (whole farmyard + barn + windmill); medium [−1.5, 1.8, 0.5] (barn doorway / windmill); close [5.0, 1.3, 4.5] (stacked hay bales / cow; garden variant [6.6, 1.0, 0.5]).

## 39 · Campsite / Tent (`kits/campsite/campsite.tsx`, `furniture.tsx`)
- Exterior, night: a campsite clearing, 16 × 12 m, for outdoor survival, overnight, nature and campfire stories. Grass ground at night; starry sky backdrop plane at the far end with moon; pine trees ringing the clearing; "CAMPSITE" sign on an iron post.
- Story object: bright orange A-frame tent (hollow shell, open doorway, warm glow inside) with the campfire in front of it.
- Campfire (stone ring, log teepee, flame + ember glow), two sleeping bags (blue + red, pillows + folded flaps), hanging lantern on a wooden post, two log seats around the fire, dirt patch under the fire, scattered stones.
- Angles (9:16): wide [0, 2.4, 8.5] → [−1, 1.0, −2] (whole clearing + tent + fire); medium [1.8, 1.6, 4.2] → [−1.5, 0.9, −1.5] (tent lit doorway + campfire); close [2.9, 1.2, 3.2] → [2.4, 1.2, 1.8] (hanging lantern; fire-ring variant [0.5, 0.8, 2.6] → [0.5, 0.4, 0.5]).

## 40 · Airplane Cabin (`kits/airplane/airplane.tsx`, `furniture.tsx`)
- Interior: an airplane cabin, 12 m long × 5 m wide × 2.4 m high, for travel, flight, fear and adventure Shorts. Floor y=0, entry from the rear (+z), cockpit at the front (−z). 3+3 seat rows with a centre aisle, overhead bins, windows with sky outside.
- Shell: wood floor, wallpaper walls, cream ceiling with 3 light panels + 2 beams, red aisle carpet.
- Cockpit door (front wall) with brass handle + round window; AIRLINE / FASTEN SEAT BELTS sign on the front lintel; wall clock on the rear lintel.
- 4 seat rows (6 seats each, blue with red aisle-seat headrests); 4 hollow overhead bins (cream, wood door + brass handle); 8 windows (sky glass, wood frame, half-down cream blind).
- Story object: drinks cart in the aisle — bright red open-top body, white rim, 3 white cups + 3 coloured bottles visible above the rim, iron push bar, 4 wheels.
- Angles (9:16): wide [0, 1.7, 5.2] down the aisle; medium [1.6, 1.5, 2.8] (seat rows / windows); close [0.7, 1.2, 1.6] (drinks cart; window variant [−1.6, 1.5, −1.4]).

## 41 · Gas Station (`kits/gasstation/gasstation.tsx`, `furniture.tsx`)
- Exterior, night: a gas station forecourt, 16 × 12 m, for road-trip, night, crime and meeting-point Shorts. Concrete forecourt with an asphalt road strip at the front; night-sky backdrop plane at z=−6.2 with moon + 10 stars.
- Canopy: red flat slab (10 × 5 m) on 4 iron columns over the pump islands, cream underside, 2 glowing canopy lights.
- Story object: fuel pumps, brightest — 4 red/white pumps with glowing display windows + hose/nozzle, on 2 concrete islands, 4 red bollards.
- Shop: hollow brick shell (x 4.5..7.5, z −6..−3.6) with warm-glass window + door, SHOP sign board, open counter with goods inside. Tall GAS STATION sign (24 HOURS plaque) on a 7.4 m iron pole; parked blue sedan on the forecourt.
- Angles (9:16): wide [0, 2.6, 9.0] → [0, 1.2, −3.0] (whole forecourt + canopy); medium [−3.5, 1.8, 2.5] → [−2.5, 1.0, −2.0] (pumps under the canopy); close [5.0, 1.6, 0.5] → [5.35, 1.5, −3.6] (shop window; tall-sign variant [−5.0, 4.5, 0.5] → [−6.8, 6.2, −4.5]).

## 42 · Airport Terminal (`kits/airport/airport.tsx`, `furniture.tsx`)
- Interior: an airport departure hall, 16 × 10 × 4 m, for travel, departure, goodbye and reunion Shorts. Floor y=0, entry +z. Checker-tile floor, striped wallpaper, wood beams, 6 big side windows with plane silhouettes outside, wall clock, AIRPORT sign over the entry.
- Story object: departure board, brightest — blue plaque with 4 flight rows (Paris / London / Rome / Cairo), lamp strip on top.
- 4 hollow check-in counters (monitor, brass rail, number plaque, scale tray); 2 rows of 4 teal waiting seats; 3 luggage piles (suitcases + duffel).
- Angles (9:16): wide [0, 2.0, 4.2] (whole hall, board centred); medium [2.5, 1.6, 0.8] (check-in counters); close [0, 2.2, −2.0] (departure board; luggage variant [3.5, 1.0, 1.8]).

## 43 · Hotel Lobby / Room (`kits/hotel/hotel.tsx`, `furniture.tsx`)
- Interior: a hotel lobby, 14 × 10 × 4 m, for luxury, secrets, meetings and overnight Shorts. Entry from +z. Checker-tile marble floor, wallpaper walls, pressed-tin ceiling with wood beams, red carpet runner from the entry to the desk.
- Story object: reception desk — hollow-front counter with marble inlay, brass service bell, five gold room keys on the front panel, brass desk lamp, register papers.
- Two brass-framed elevator doors on the back wall, three chandeliers (one large centre, two small), wall clock, HOTEL / GRAND PALACE sign above the entry.
- Four red armchairs in two pairs facing the room centre, open-frame luggage cart with two suitcases near the entry, two potted plants flanking the entry.
- Angles (9:16): wide [0, 1.9, 4.2] (whole lobby down the carpet); medium [0, 1.5, −0.8] (reception desk); close [0.3, 1.5, −3.0] (service bell; luggage-cart variant [4.6, 1.3, 2.0]).

## 44 · Gym / Boxing Ring (`kits/gym/gym.tsx`, `furniture.tsx`)
- Interior: a gym, 14 × 10 × 4 m, for training, discipline, comeback and fight Shorts. Entry +z. Tile floor, wallpaper walls, ceiling with 3 beams + 4 lamps, 3 mirrors with wood frames, wall clock, GYM / BOXING CLUB plaque.
- Story object: boxing ring, brightest and most detailed in the room — raised blue apron, canvas with red centre circle, four red corner posts with brass caps, three rope levels.
- Three hanging punching bags along the mirrored +x wall; two dumbbell racks with dumbbells and a loaded floor barbell; two flat benches, each with a barbell resting on its pad.
- Angles (9:16): wide [0, 2.0, 4.4] (whole gym, ring centred); medium [2.5, 1.6, 0.5] (ring + bags); close [−4.0, 1.1, −2.0] (weights; bag variant [4.8, 1.9, 0.8]).

## 45 · Sports Stadium (`kits/stadium/stadium.tsx`, `furniture.tsx`)
- Exterior: a sports stadium, 20 × 14 m, for victory, defeat, crowd and underdog Shorts. Bright green pitch with mowing stripes, halfway line, centre-circle ring and penalty-box lines, on an asphalt running track; three-tier far stand and two-tier side stands dotted with a four-colour crowd; sky backdrop at the far end; "STADIUM" sign above the far stand.
- Story object: the pitch, brightest green in the set, with white line markings and a centre-circle ring.
- Trophy: solid gold cup on a wooden podium at the centre spot. Goals: two hollow-frame goals with net (back, sides, top) at x = ±6; football by the left goal. Scoreboard: "HOME 2 - 1 AWAY / 90:00" face on two iron legs at the right end of the far stand. Floodlights: four 7 m poles with four glowing lamp panels each, at the corners. Corner flags: red flags at all four pitch corners.
- Angles (9:16): wide [0, 4.5, 13] → [0, 1.5, −2] (whole stadium); medium [2.5, 1.8, 5] → [0, 0.8, 0] (trophy podium); close [5.0, 2.8, −1.5] → [6.5, 3.2, −6.2] (scoreboard; goal variant [−3.5, 1.6, 3.5] → [−6, 1.2, 0]).

## 46 · Shopping Mall (`kits/mall/mall.tsx`, `furniture.tsx`)
- Interior: a shopping mall atrium, 16 × 12 × 5 m, for consumerism, meeting, shopping and chase Shorts. Entry +z. Marble-tile floor, wallpaper walls, brass ceiling beams, balcony level along the back wall with brass railing, MALL sign above the entry, wall clock, 4 side windows, 6 ceiling lights.
- Story object: escalator pair — 10 marble steps, brass handrails and balusters, gold comb strip, rising from the floor to the balcony.
- Central fountain between the escalators (basin, centre column + bowl, spout, 4 jets); 6 hollow shop fronts with glass windows and goods inside; 2 wooden benches.
- Angles (9:16): wide [0, 2.2, 5.2] (whole atrium); medium [4.5, 1.6, 2.0] (shop fronts / benches); close [0, 1.1, 3.2] (fountain; shop-window variant [5.6, 1.5, −0.5]).

## 47 · Cemetery (`kits/cemetery/cemetery.tsx`, `furniture.tsx`)
- Exterior, dusk: a cemetery, 16 × 12 m, for grief, memory, horror and legacy Shorts. Grass ground with a dirt path running from the front gate to the angel statue; dusk-sky backdrop plane at the far end with moon and stars.
- Story object: large white-marble angel statue on a two-step pedestal (robe, wings, praying arms, glowing halo) — the most detailed and brightest piece, centre back.
- 16 tombstones in three rows (rounded-top slabs, some with crosses, slight tilts); hollow-shell mausoleum with recessed door, flanking columns and roof cross (back right); dead tree (back left).
- Iron fence around the front and sides with a gate gap at the path; 4 glowing lanterns flanking the path; CEMETERY sign on iron posts by the gate.
- Angles (9:16): wide [0, 2.2, 8.5] (whole cemetery); medium [0, 1.6, 1.5] (angel statue); close [1.9, 1.2, 3.6] (lantern / tombstone; statue variant [0, 1.8, −1.2]).

## 48 · Construction Site (`kits/construction/construction.tsx`, `furniture.tsx`)
- Exterior: a construction site, 18 × 12 m, for building dreams, danger and hard-work Shorts. Dirt ground with two dirt piles; half-built brick wall with a shorter top step and two concrete columns along the back; open scaffolding frame of poles, rails and planks in front of the wall; sky backdrop at the far end; "CONSTRUCTION / DANGER — KEEP OUT" sign on iron posts at the front right.
- Story object: the tall yellow tower crane (back left) — open lattice tower with ring braces and diagonals, cab with red roof, 4.5 m jib with apex pole and tie, hook cable and suspended brick load — the most detailed and brightest piece in the set.
- Cement mixer (tilted yellow drum with dark mouth, iron frame, wheels) at the back right; two brick piles (4 stacked rows + loose bricks); 5 striped red-and-cream A-frame barriers across the front.
- Angles (9:16): wide [0, 4.5, 12] → [0, 2.5, −3] (whole site + crane); medium [2.0, 2.2, 1.5] → [3.0, 1.5, −3.5] (scaffolding / mixer); close [−0.5, 1.4, 5.0] → [−2.0, 0.5, 2.5] (brick pile / barriers).

## 49 · Spaceship / Space Station — Bridge (`kits/spaceship/spaceship.tsx`, `furniture.tsx`)
- Interior: a spaceship bridge / space-station deck, 12 × 8 × 3.5 m, for future, space, adventure and sci-fi Shorts.
- Big viewscreen on the back wall showing stars and a ringed green planet, framed in gold.
- Story object: captain's command chair — red seat and backrest, gold trim, cream panel, armrest control buttons — on a raised platform with a gold edge strip.
- Two angled control panels with glowing screens flanking the platform, two wall consoles with accent screens, two crew seats.
- Teal walkway strip down the centre, metal floor and walls, pressed-tin ceiling with three light strips, "SPACE STATION — BRIDGE, DECK 1" plaque sign above the entry.
- Angles (9:16): wide [0, 2.2, 3.6] (full bridge); medium [2.8, 1.6, 0.6] (command chair); close [−2.2, 1.4, −1.8] (control panel; viewscreen variant [−1.8, 2.0, −1.2]).

## 50 · Hospital ward (1816 Paris) (`kits/hospital/ward.tsx`, `furniture.tsx`)
- Interior: a hospital ward / salle des malades, 12 × 6 × 3.6 m, entry from +z, for 1816 Paris / Laennec Shorts. Wood-plank floor, wallpapered walls, cream ceiling with wood beams, daylight windows with teal curtains on both side walls (3 per side).
- 4 beds (white sheets + teal blankets) in the corners, one the story bed (red stripe + bedside oil lamp); cream privacy screens beside the beds.
- Story object: the doctor's desk with the wooden-cylinder stethoscope (Laennec's wooden tube, brass ends) + papers + glowing oil lamp, against the back wall.
- Medicine cabinet with glass door and 6 coloured bottles (green, ochre, blue, red, brown, white) on two shelves; wash basin on a stand in the front-left corner; wall clock above the desk.
- "HÔPITAL NECKER / SALLE DES MALADES" plaque sign above the entry.
- Angles (9:16): wide [5.75, 1.8, -2.75] → [-4.25, 1.2, 0.0], FOV 60 (back-right corner — the privacy screens block a front camera's view of the desk/cabinet; 3 beds + desk + oil lamp + stethoscope + basin); medium on the story bed [0.5, 1.5, 2.8] → [3.5, 0.7, 2.0]; close on the stethoscope [0.9, 1.3, -1.2] → [0.45, 0.95, -2.65].

## Palette (base, flat — not the premium light/grade)
| use | colours |
|---|---|
| ink (all outlines) | `#241726` |
| faces | `#fdf9f6` |
| warm oranges / reds | `#d0532f` `#c8432a` `#b2391f` `#f2992a` `#f2b234` |
| teals / blues | `#2f6f73` `#3f9a8c` `#3f8a86` `#2a5f9a` `#5b7fb5` `#3d4a66` |
| creams / neutrals | `#f4ead6` `#f2e3c0` `#fbf3e0` `#e8d8b0` `#efe0c0` |
| browns / wood | `#7a3b22` `#8a5a32` `#6b5240` `#4a2418` |
Rule: orange/warm vs teal/blue complementary scheme; medium brightness; never crushed blacks; the main story object is the most detailed and brightest thing.
