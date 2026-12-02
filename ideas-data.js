// =====================================================================================
// EXPERIMENT IDEAS: the list shown on ideas.html (Leaders Hub → Experiment Ideas).
//
// To add an idea, copy one { ... }, block, paste it, and change the values.
//   name      Short name of the activity
//   subject   'chemistry' | 'physics' | 'biology' | 'engineering' | 'other'
//   grade     'K-2' | '3-5' | 'K-5' (both) | '' (not set yet)
//   time      '10' | '20' | '30+' (minutes) | '' (not set yet)
//   category  where it came from / how proven it is (see IDEA_CATEGORIES below)
//   desc      1-2 sentences on what students do ('' if unknown)
//   materials What's needed ('' if unknown)
//   where     Where the kit/materials are kept (lockers, Room 225, closet...)
//   links     List of links: [{ type: 'video', url: '…' }, …]. Types: video, instructions, pdf, product, doc,
//             picture, canvas. Add label: '…' to change the button text. Use [] if there are none.
//   notes     Anything else leaders should know
//   done      (optional) When and where it was run: [{ date: '2026-11-18', school: 'Pioneer' }, …].
//             Use 'YYYY-MM' if you don't know the day.
//
// Grade, time, and any description/materials not from Canvas are best estimates (Dec 2026).
// When you lead an idea, please correct its time and grade so the filters stay accurate!
// Most ideas came from the UHS STEM Academy Canvas course (Dec 2026).
// Session dates, schools and the "From 2026 sessions" ideas come from the Archive tab of the
// REAL STEM Inventory 26-27 MASTER sheet (Oct–Nov 2026).
// =====================================================================================

const IDEA_CATEGORIES = {
    tried: 'Tried & true',
    reusable: 'Reusable kits',
    new: 'New / not tried yet',
    event: 'Event sessions',
    june: 'June at schools',
    classic: 'Classic activities',
    ideas2025: '2025 ideas doc',
    book: '501 Experiments book',
    sessions2026: 'From 2026 sessions'
};

const CANVAS = 'https://evergreenps.instructure.com/courses/34542/pages/';
const IDEAS_DOC_2025 = 'https://docs.google.com/document/d/1V-k4aSh7XHpPDE0QhzYiT20vTNkEwcK3GPRFkWJa5DM/edit';
const BOOK_DOC = 'https://docs.google.com/document/d/1xf00B2SaKv2_t8Mb0CDKDkkKn0P8W6pg0U8FjaXgY6o/edit';
const BOOK_NOTE = 'From "501 Science Experiments" (book in the STEM closet, see Mr. Schmierer).';

const IDEAS = [
    // ---------- Tried & true ----------
    { name: 'Mentos and Coke – But Why?', subject: 'chemistry', grade: '3-5', time: '20', category: 'tried',
      desc: 'Small groups predict and test what causes the reaction: color, sugar, citric acid, the candy coating, flat vs. fresh soda.',
      materials: 'Glasses/cups, Coke, Diet Coke, Sprite, sparkling/soda water, flat soda, water, lots of Mentos',
      where: '', links: [{ type: 'canvas', url: CANVAS + 'mentos-and-coke-but-why' }],
      notes: 'The 2025 ideas doc lists plain "Coke and Mentos" under experiments to avoid. This "But why?" version turns it into a real investigation.' },
    { name: 'Paper Airplanes', subject: 'physics', grade: 'K-5', time: '20', category: 'tried',
      desc: 'Students fold different paper airplane designs, then test and tweak them in a distance or accuracy contest.', materials: 'Printer paper, tape, paper clips, measuring tape, masking tape for a launch line', where: '', links: [{ type: 'canvas', url: CANVAS + 'paper-airplanes' }],
      notes: 'Good backup activity (2025 ideas doc). The Canvas page is empty.',
      done: [{ date: '2026-11-18', school: 'Harmony 3-5' }] },
    { name: 'Pepper & Soap / Milk, Dye & Soap', subject: 'chemistry', grade: 'K-2', time: '10', category: 'tried',
      desc: 'Dish soap scatters pepper on water, and makes food dye swirl in milk.',
      materials: 'Shallow plates or bowls, water, ground pepper, whole milk, food coloring, dish soap, cotton swabs', where: '', links: [{ type: 'canvas', url: CANVAS + 'pepper-slash-soap-milk-slash-dye-slash-soap' }],
      notes: 'Very quick (2025 ideas doc). Pair it with another activity.' },
    { name: 'Hovercraft (Balloon, CD, PVC)', subject: 'physics', grade: '3-5', time: '30+', category: 'tried',
      desc: 'Students build a balloon-powered hovercraft from a CD.',
      materials: 'Balloons, CDs, PVC pipe', where: 'Lockers', links: [{ type: 'video', url: 'https://www.youtube.com/watch?v=blSEC_H_8xQ' }, { type: 'product', url: 'https://www.teachersource.com/product/hovercraft-class-kit' }], notes: 'Burnt Bridge Creek (Nov 2026) used paper towel tubes and push-pull bottle lids, about 25 of each. They budgeted too much time and had ~5 minutes left over.',
      done: [{ date: '2026-11-18', school: 'Burnt Bridge Creek' }] },
    { name: 'Balloon Rockets', subject: 'physics', grade: 'K-5', time: '20', category: 'tried',
      desc: 'Balloons zip along a string like rockets.', materials: 'Balloons, drinking straws, string or fishing line, tape, measuring tape',
      where: '', links: [{ type: 'instructions', url: 'https://sciencebob.com/make-a-balloon-rocket/' }, { type: 'product', url: 'https://www.amazon.com/dp/B08M39RSQ5', label: 'Balloons' }], notes: '' },
    { name: 'LED Button Battery Cards', subject: 'physics', grade: '3-5', time: '20', category: 'tried',
      desc: 'Students make simple circuit cards they can take home.',
      materials: 'LEDs, button batteries, copper wire', where: 'Lockers (full kit with Mr. Nedved)', links: [{ type: 'picture', url: 'https://i2.wp.com/makercamp.com/wp-content/uploads/2017/06/StartMakingTheClubhouseNetwork_6.jpg' }, { type: 'product', url: 'https://www.amazon.com/dp/B0B6PGCY2L', label: 'Product 1' }, { type: 'product', url: 'https://www.amazon.com/dp/B073ZY5RSL', label: 'Product 2' }, { type: 'product', url: 'https://www.amazon.com/dp/B077J2WJRS', label: 'Product 3' }],
      notes: 'Ask Enzo what worked in 2025. Pioneer (Nov 2026): kids found the cards hard to understand. Bring printed instruction cards. Their kit used copper tape, disc batteries, construction paper and markers.',
      done: [{ date: '2026-11-18', school: 'Pioneer' }] },
    { name: 'Boomwhackers & Resonance Bowl (Sound)', subject: 'physics', grade: 'K-5', time: '20', category: 'tried',
      desc: 'Explore sound and resonance with Boomwhackers and a resonance bowl.',
      materials: 'Boomwhackers, resonance bowl', where: 'Lockers', links: [{ type: 'video', url: 'https://www.tiktok.com/@sciencedemos/video/7187404512661916974' }, { type: 'product', url: 'https://boomwhackers.com/' }], notes: '' },
    { name: 'Potato Batteries', subject: 'chemistry', grade: '3-5', time: '30+', category: 'tried',
      desc: 'Push copper and zinc electrodes into potatoes, wire several in series, and power an LED or small clock.', materials: 'Potatoes, galvanized (zinc) nails, copper strips or pennies, alligator clip wires, LEDs or small LCD clocks, optional multimeter', where: 'Lockers', links: [{ type: 'canvas', url: CANVAS + 'potato-batteries-lockers' }], notes: 'The Canvas page is empty.',
      done: [{ date: '2026-11-18', school: 'Pioneer' }] },
    { name: 'Aluminum Boats', subject: 'physics', grade: 'K-5', time: '30+', category: 'tried',
      desc: 'Build tinfoil boats and load them with pennies until they sink (density).',
      materials: 'Aluminum foil, pennies (lots), tubs of water, towels', where: '', links: [{ type: 'canvas', url: CANVAS + 'aluminum-boats' }], notes: '',
      done: [{ date: '2026-10-14', school: 'Sifton' }, { date: '2026-11', school: 'Sifton' }, { date: '2026-11', school: 'Emerald' }] },
    { name: 'Density: Beads, Boats, Golf Ball, Wood', subject: 'physics', grade: '3-5', time: '20', category: 'tried',
      desc: 'Golf balls and wood pieces that sink or float, plus boat-making to explain why.',
      materials: 'Golf balls, wood pieces, beads, boat materials', where: 'Lockers', links: [{ type: 'canvas', url: CANVAS + 'density-beads-boats-golf-ball-wood-lockers' }], notes: '' },
    { name: 'Density Bottles with Pony Beads', subject: 'physics', grade: 'K-5', time: '10', category: 'tried',
      desc: 'Density column bottles filled with pony beads.',
      materials: 'Pony bead bottles (yellow duct tape)', where: "Mr. Schmierer's room (232)", links: [{ type: 'pdf', url: 'https://www.flinnsci.com/globalassets/flinn-scientific/all-free-pdfs/dc11345.pdf' }, { type: 'instructions', url: 'http://www.scifun.org/homeexpts/bead-bottle.htm' }],
      notes: 'Keep the bottles upright.' },
    { name: 'Cartesian Diver', subject: 'physics', grade: '3-5', time: '30+', category: 'tried',
      desc: 'Students make a pipette "diver" weighted with a washer that sinks and rises when the bottle is squeezed.',
      materials: 'Pipettes, 1/4" stainless steel washers or nuts, hot glue guns, clear plastic bottles with caps, water', where: 'Lockers / closet; glue guns in Room 232',
      links: [{ type: 'instructions', url: 'https://buggyandbuddy.com/cool-science-kids-make-cartesian-diver/' }], notes: '' },
    { name: 'Air Pressure: Can Crush & Pressure Cups', subject: 'physics', grade: '3-5', time: '20', category: 'tried',
      desc: 'Crush a can by heating it and dropping it into ice water. Also atmospheric pressure cups and breaking a stick with newspaper.',
      materials: 'Cans, boiling setup, ice water; 8 sets of atmospheric pressure cups; stick, newspaper', where: 'Lockers (see Mr. Nedved)',
      links: [{ type: 'video', url: 'https://thekidshouldseethis.com/post/break-a-ruler-atmospheric-pressure-video' }, { type: 'product', url: 'https://www.arborsci.com/products/atmospheric-pressure-cups' }], notes: '' },
    { name: 'Air Pressure: Pop Can and Ring', subject: 'physics', grade: '3-5', time: '10', category: 'tried',
      desc: 'Atmospheric pressure demo with rings and pop cans.', materials: 'Atmospheric rings, pop cans', where: 'Lockers (see Mr. Schmierer)',
      links: [{ type: 'canvas', url: CANVAS + 'air-pressure-pop-can-and-ring-lockers' }], notes: '' },

    // ---------- Reusable kits ----------
    { name: "K'NEX Bridges", subject: 'engineering', grade: '3-5', time: '30+', category: 'reusable',
      desc: "Students build bridges with K'NEX education bridge kits (30 kits).", materials: "K'NEX bridge kits", where: 'Lockers',
      links: [{ type: 'product', url: 'https://www.amazon.com/dp/B000PQJJ42' }], notes: '' },
    { name: 'Parachutes / Wind Tunnels', subject: 'physics', grade: 'K-5', time: '30+', category: 'reusable',
      desc: 'Students build small parachutes, drop-test them, and try them in a wind tunnel. Change the canopy size or shape to slow the fall.', materials: 'Plastic bags or tissue paper, string, tape, scissors, small weights (washers or clothespins), wind tunnel', where: 'Room 225 (extras in the closet)', links: [{ type: 'canvas', url: CANVAS + 'parachute-slash-wind-tunnels-225' }], notes: 'The Canvas page is empty.',
      done: [{ date: '2026-11-18', school: 'Burnt Bridge Creek' }] },
    { name: 'Hand Warmers (Sodium Acetate Crystals)', subject: 'chemistry', grade: 'K-5', time: '10', category: 'reusable',
      desc: 'Reusable hand warmers that crystallize and heat up when clicked.', materials: 'Sodium acetate hand warmers', where: 'Lockers',
      links: [{ type: 'product', url: 'https://www.amazon.com/dp/B0BCH4C9LK' }], notes: '' },
    { name: 'Marble Run', subject: 'engineering', grade: 'K-2', time: '30+', category: 'reusable',
      desc: 'Seven challenges that get harder: make it work, race, tallest, longest sideways run, tallest while holding a stuffy, longest time, split track. Students can add cardboard.',
      materials: 'Marble run sets, cardboard, scissors, stuffy or tennis ball', where: 'Lockers', links: [{ type: 'product', url: 'https://www.amazon.com/dp/B01BEONPS4' }], notes: 'K-2 only.' },
    { name: 'Boats and Gutter Races', subject: 'physics', grade: 'K-5', time: '30+', category: 'reusable',
      desc: 'Students make small cork boats with sails and race them down a gutter with a fan.', materials: 'Wine corks, sails, gutter, fan',
      where: 'Room 225', links: [{ type: 'canvas', url: CANVAS + 'boats-and-gutter-races-225' }], notes: 'New in 2026.' },
    { name: 'Thermal: Melting Ice & Ice Cream', subject: 'physics', grade: 'K-5', time: '30+', category: 'reusable',
      desc: 'Which melts an ice cube faster, aluminum or wood/plastic? Shows heat transfer. Then make ice cream with ice cream salt.',
      materials: 'Ice cubes, aluminum, wood/plastic, towels; optional thermal cameras/IR probes; creamers, containers, ice cream salt',
      where: 'Lockers; IR cameras in Room 225 (Mr. Nedved)', links: [{ type: 'canvas', url: CANVAS + 'thermal-melting-ice-ice-cream-lockers-ir-225' }], notes: '' },
    { name: 'Snap Circuits', subject: 'physics', grade: '3-5', time: '30+', category: 'reusable',
      desc: 'Circuit-building kits.', materials: 'Snap Circuits kits', where: 'Lockers', links: [{ type: 'canvas', url: CANVAS + 'snap-circuits-lockers' }],
      notes: 'Works well as stations, with groups rotating to you.' },
    { name: 'Spheros (Coding Robots)', subject: 'other', grade: '3-5', time: '30+', category: 'reusable',
      desc: 'Students code small robots using iPads.', materials: 'Sphero BOLT robots (30+), iPads', where: 'Spheros in Room 232, iPads in Room 225',
      links: [{ type: 'product', url: 'https://sphero.com/collections/coding-robots/products/sphero-bolt' }], notes: 'Coding.' },
    { name: 'Electromagnet', subject: 'physics', grade: '3-5', time: '20', category: 'reusable',
      desc: 'Classroom electromagnet kit.', materials: 'Electromagnet kit', where: '', links: [{ type: 'picture', url: 'https://static.sciencelearn.org.nz/images/images/000/003/408/embed/ACT_Making_an_electromagnet_simple_electromagnet_cropped.jpg' }], notes: '' },
    { name: 'Magnets Exploration', subject: 'physics', grade: 'K-2', time: '20', category: 'reusable',
      desc: 'Students explore which objects react to a magnetic field.',
      materials: 'Safe magnets, enclosed iron filings, laminated magnetic field paper, compasses, paper clips, pennies, nails', where: 'Kits from Mr. Schmierer',
      links: [{ type: 'canvas', url: CANVAS + 'magnets-exploration' }], notes: '' },
    { name: 'Static Electricity Exploration', subject: 'physics', grade: 'K-5', time: '20', category: 'reusable',
      desc: 'Charge different rods to see which one rolls a pop can fastest. A Van de Graaff machine is also available.',
      materials: 'Gallon bags with pop can, PVC, wool, silk, plastic, emery, acrylic; Van de Graaff', where: 'Room 232 (Mr. Schmierer)',
      links: [{ type: 'canvas', url: CANVAS + 'static-electricity-exploration-232' }], notes: '' },
    { name: 'Makey Makey', subject: 'physics', grade: '3-5', time: '30+', category: 'reusable',
      desc: 'Conductivity: turn everyday objects into buttons and keys.', materials: 'Makey Makey kits (3)', where: 'STEM closet',
      links: [{ type: 'product', url: 'https://makeymakey.com/' }], notes: '' },

    // ---------- New / not tried yet ----------
    { name: 'Power Transmission Lines', subject: 'engineering', grade: '3-5', time: '30+', category: 'new',
      desc: 'Part 1: a hand-crank generator powers a fan through bare copper "power lines". Part 2: students build popsicle-stick towers strong enough to hold the lines.',
      materials: 'Two bare copper wires with end supports (per group), hand-crank generator, 4 alligator wires, small fan, popsicle sticks, masking tape',
      where: '', links: [{ type: 'product', url: 'https://www.amazon.com/dp/B08V5MMTW6', label: 'Hand-crank generator' }, { type: 'product', url: 'https://www.amazon.com/dp/B092LRB5DZ', label: 'Small motors/fans' }], notes: 'Never tried yet.' },
    { name: 'Color-Sensitive Paper & UV Beads', subject: 'chemistry', grade: 'K-5', time: '20', category: 'new',
      desc: 'Lay objects on sun-print paper, expose it to light, then set the image. Also UV-sensitive beads.',
      materials: 'Photo-sensitive paper, sealed light-proof container, objects (leaves, cutouts), UV beads, safety pins', where: 'Lockers',
      links: [{ type: 'product', url: 'https://www.amazon.com/dp/B0B1V2FBMH', label: 'Sun-print paper' }, { type: 'product', url: 'https://www.amazon.com/dp/B07F7SRYGD', label: 'UV beads' }], notes: '' },
    { name: 'Windmills (Box Fan, Axle, Blades)', subject: 'engineering', grade: '3-5', time: '30+', category: 'new',
      desc: 'Students design and cut blades for a windmill axle, then test them in front of a box fan. Which shape or angle spins fastest or lifts the most weight?', materials: 'Box fan, axle, blades', where: 'Room 232', links: [{ type: 'canvas', url: CANVAS + 'windmills-box-fan-axle-blades-232' }],
      notes: 'The Canvas page is empty (and unpublished).' },

    // ---------- Event sessions ----------
    { name: 'Gravity Wells', subject: 'physics', grade: '3-5', time: '30+', category: 'event',
      desc: 'Explore gravity and orbits on gravity wells. The walkthrough doc below explains how to lead it.',
      materials: 'Gravity well kits (at least 6 setups): tent-pole hoop, stretch fabric, binder clips, duct tape, large masses, marbles', where: 'Room 225 (Mr. Nedved)', links: [{ type: 'doc', url: 'https://docs.google.com/document/d/1DWx1WE5RI-HZtAetFJLPEAvwes5oEWGlT29mvEn-gCQ/edit?usp=sharing' }, { type: 'video', url: 'https://www.youtube.com/watch?v=mgZ84NAW0zU', label: 'Arbor Sci demo' }, { type: 'video', url: 'https://www.youtube.com/watch?v=MTY1Kje0yLg', label: 'Teacher run-through' }], notes: '' },
    { name: 'Wave Generator & Sound Plate with Sand', subject: 'physics', grade: 'K-5', time: '10', category: 'event',
      desc: 'Sand on a vibrating plate forms patterns that show sound waves.', materials: 'Wave generator, sound plate, sand', where: 'Room 225',
      links: [{ type: 'video', url: 'https://www.youtube.com/watch?v=wvJAgrUBF4w' }], notes: '' },

    // ---------- June at schools ----------
    { name: 'Water Bottle Rockets', subject: 'physics', grade: '3-5', time: '30+', category: 'june',
      desc: 'Students decorate and add fins to soda bottles, then launch them outside with water and a bike-pump launcher. Change the amount of water to see what flies highest.', materials: '2-liter soda bottles, water, bottle rocket launcher, bike pump, cardboard or foam for fins and nose cones, duct tape, safety glasses', where: '', links: [{ type: 'canvas', url: CANVAS + 'water-bottle-rockets' }], notes: 'The Canvas page is empty.' },
    { name: 'Giant Bubbles', subject: 'chemistry', grade: 'K-5', time: '30+', category: 'june',
      desc: 'Make giant bubbles.', materials: 'Dish soap, water, glycerin or guar gum, buckets, string, sticks or straws for wands', where: 'Chemical storage (see Mr. Burris / Mr. Schmierer); buckets in the closet',
      links: [{ type: 'canvas', url: CANVAS + 'giant-bubbles' }], notes: 'The recipe is still to be decided.' },

    // ---------- Classic activities ----------
    { name: 'Chromatography', subject: 'chemistry', grade: '3-5', time: '30+', category: 'classic',
      desc: 'Separate the colors in ink. Can be run as a mystery: which brand of black pen wrote the note?',
      materials: 'Black pens of different brands, coffee filters or paper towel strips, cups, water, pencils, tape', where: '', links: [{ type: 'video', url: 'https://www.youtube.com/shorts/F91MH1fCtpE' }], notes: 'Marked "new".' },
    { name: 'Volcanoes', subject: 'chemistry', grade: 'K-5', time: '20', category: 'classic',
      desc: 'Build a volcano and erupt it with baking soda and vinegar. An acid-base reaction makes carbon dioxide foam.', materials: 'Baking soda, vinegar, dish soap, food coloring, cups or bottles, play dough or clay, trays', where: '', links: [{ type: 'canvas', url: CANVAS + 'classic-activities' }], notes: '' },
    { name: 'Egg Drop', subject: 'engineering', grade: '3-5', time: '30+', category: 'classic',
      desc: 'Students design a container with limited materials to protect a raw egg dropped from a height.', materials: 'Raw eggs, straws, tape, paper, cotton balls, plastic bags, rubber bands, drop location', where: '', links: [{ type: 'canvas', url: CANVAS + 'classic-activities' }], notes: 'The 2025 ideas doc lists egg drop under experiments to avoid.' },
    { name: 'Marshmallow Toothpick Towers', subject: 'engineering', grade: 'K-5', time: '20', category: 'classic',
      desc: 'Teams build the tallest free-standing tower they can from toothpicks and marshmallows. Triangles make it stronger.', materials: 'Marshmallows, toothpicks', where: '', links: [{ type: 'canvas', url: CANVAS + 'classic-activities' }], notes: 'Sifton (Oct 2026): kids would not work in groups at first, then saw that teamwork would have made a taller tower. Try a prize for the best table.',
      done: [{ date: '2026-10-14', school: 'Sifton' }] },
    { name: 'Spaghetti Bridges', subject: 'engineering', grade: '3-5', time: '30+', category: 'classic',
      desc: 'Teams build a bridge from dry spaghetti and test how much weight it holds before breaking.', materials: 'Dry spaghetti, masking tape or hot glue, two desks or books for supports, cup and pennies or weights', where: '', links: [{ type: 'canvas', url: CANVAS + 'classic-activities' }], notes: '' },

    // ---------- 2025 ideas doc ----------
    { name: 'Cup and String Telephone', subject: 'physics', grade: 'K-2', time: '20', category: 'ideas2025', desc: 'Students connect two cups with a string and talk through them. Sound travels as vibrations along the tight string.', materials: 'Paper or plastic cups, string, paper clips, pencil to poke holes', where: '', links: [{ type: 'doc', url: IDEAS_DOC_2025 }], notes: 'Harmony 3-5 made a set of cup phones in 2025. Check whether they are still around before making new ones.',
      done: [{ date: '2026-11-18', school: 'Harmony 3-5' }] },
    { name: 'Licorice & Marshmallow DNA Strands', subject: 'biology', grade: '3-5', time: '30+', category: 'ideas2025', desc: 'Build a DNA model: licorice sides, toothpicks with colored marshmallows as base pairs, then twist it into a double helix.', materials: 'Licorice, mini marshmallows (4 colors), toothpicks', where: '', links: [{ type: 'doc', url: IDEAS_DOC_2025 }], notes: '' },
    { name: 'Water Bottle Cars', subject: 'engineering', grade: '3-5', time: '30+', category: 'ideas2025', desc: 'A little complicated, but a great engineering project.', materials: 'Water bottles, bottle caps (wheels), straws, wooden skewers (axles), tape, hot glue, rubber bands or balloons (power)', where: '', links: [{ type: 'doc', url: IDEAS_DOC_2025 }], notes: '' },
    { name: 'Launchers / Catapults', subject: 'engineering', grade: '3-5', time: '30+', category: 'ideas2025', desc: 'Build popsicle-stick catapults and launch pom-poms or marshmallows at targets. Change the lever arm to change the distance.', materials: 'Popsicle sticks, rubber bands, plastic spoons, bottle caps, tape, pom-poms or mini marshmallows, targets', where: '', links: [{ type: 'doc', url: IDEAS_DOC_2025 }], notes: '' },
    { name: 'Rainbow Volcano', subject: 'chemistry', grade: 'K-2', time: '10', category: 'ideas2025', desc: 'A colorful fizzing volcano done on a plate.', materials: 'Baking soda, lemon juice, food coloring, plate', where: '', links: [{ type: 'doc', url: IDEAS_DOC_2025 }], notes: '' },
    { name: 'Lemon Volcano', subject: 'chemistry', grade: 'K-2', time: '10', category: 'ideas2025', desc: 'Cut a lemon, add food coloring and dish soap, then spoon in baking soda for a fizzy lemon eruption.', materials: 'Lemons, baking soda, dish soap, food coloring, craft sticks, trays', where: '', links: [{ type: 'doc', url: IDEAS_DOC_2025 }], notes: '' },
    { name: 'Cabbage pH Indicator', subject: 'chemistry', grade: '3-5', time: '20', category: 'ideas2025', desc: 'Red cabbage juice changes color with acids and bases. Test household liquids and sort them from acid to base.', materials: 'Red cabbage juice (made ahead), clear cups, vinegar, lemon juice, baking soda water, soap, other household liquids, droppers', where: '', links: [{ type: 'doc', url: IDEAS_DOC_2025 }], notes: '' },
    { name: 'Constellations', subject: 'other', grade: 'K-5', time: '20', category: 'ideas2025', desc: 'Punch star patterns into a cup and light it from inside with an LED.', materials: 'Cups, LED lights, button batteries', where: '', links: [{ type: 'doc', url: IDEAS_DOC_2025 }], notes: 'Astronomy. Harmony K-2 (Nov 2026) poked the stars with thumb tacks and decorated with markers. Firehouse Subs cups work best (ask Mr. Nedved).',
      done: [{ date: '2026-11', school: 'Harmony K-2' }] },

    // ---------- 501 Science Experiments book ----------
    { name: 'Corny Goo', subject: 'chemistry', grade: 'K-2', time: '20', category: 'book', desc: 'Mix cornstarch and water into a goo that acts like a solid when squeezed and a liquid when relaxed.', materials: 'Cornstarch, water, bowls, spoons, trays, food coloring (optional)', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 175. "Charlie approved." ' + BOOK_NOTE },
    { name: 'Floating Egg', subject: 'physics', grade: 'K-5', time: '10', category: 'book', desc: 'An egg sinks in fresh water but floats as you stir in salt. Salt water is denser.', materials: 'Eggs, tall clear glasses, water, salt, spoons', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 187. "Charlie approved." ' + BOOK_NOTE },
    { name: 'Ice Pick-Up', subject: 'chemistry', grade: 'K-5', time: '10', category: 'book', desc: 'Lay a string on an ice cube, sprinkle salt on it, wait a minute, and lift the ice with the string. The salt melts the ice and it refreezes around the string.', materials: 'Ice cubes, string, salt, plates', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 214. "Charlie approved." ' + BOOK_NOTE },
    { name: 'Soap Boats', subject: 'physics', grade: 'K-2', time: '10', category: 'book', desc: 'A paper or foam boat with a drop of soap at the back zooms across water as the soap breaks the surface tension.', materials: 'Index cards or foam trays, scissors, dish soap, toothpicks, shallow pans of water', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 224. "Charlie approved." ' + BOOK_NOTE },
    { name: 'Ocean in a Bottle', subject: 'physics', grade: 'K-2', time: '20', category: 'book', desc: 'Oil and colored water in a bottle make waves that never mix. Shows density and that oil and water don\'t mix.', materials: 'Clear plastic bottles, water, vegetable or baby oil, blue food coloring, funnel, tape', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 228. "Charlie approved." ' + BOOK_NOTE },
    { name: 'Water in a Cup with Paper (Air Pressure)', subject: 'physics', grade: 'K-5', time: '10', category: 'book', desc: 'Fill a cup with water, cover it with an index card, and flip it: air pressure holds the card and water in.', materials: 'Plastic cups, index cards, water, tub or tray to catch spills', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 378. "Schmierer approved." ' + BOOK_NOTE },
    { name: 'Need Your Lenses Fixed? (Lenses)', subject: 'physics', grade: '3-5', time: '20', category: 'book', desc: 'Explore how convex and concave lenses bend light and magnify, and how glasses correct vision.', materials: 'Convex and concave lenses or magnifying glasses, flashlights, printed text, water drops on plastic wrap', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 350. "Schmierer approved." ' + BOOK_NOTE },
    { name: 'Star Tracker (Wavelengths of Light)', subject: 'physics', grade: '3-5', time: '20', category: 'book', desc: 'Use a diffraction grating or spectroscope to split light into colors and compare different light sources.', materials: 'Diffraction grating glasses or spectroscopes, different light bulbs or flashlights', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 19. "Schmierer approved." ' + BOOK_NOTE },
    { name: 'Shriveling Potatoes', subject: 'biology', grade: '3-5', time: '30+', category: 'book', desc: 'Put potato slices in salt water and fresh water and compare. Osmosis makes the salty ones limp and the fresh ones crisp.', materials: 'Potatoes, knife (leader only), cups, water, salt', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 84. "Schmierer approved." Listed as a 30-minute activity. ' + BOOK_NOTE },
    { name: 'Bark Rubbing', subject: 'biology', grade: 'K-2', time: '20', category: 'book', desc: 'Use crayons and paper to make rubbings of tree bark and compare patterns between trees.', materials: 'Paper, crayons with the wrappers peeled off, trees (outside)', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 105. Marked "might not be worth doing." ' + BOOK_NOTE },
    { name: 'Leaf Rubbing', subject: 'biology', grade: 'K-2', time: '20', category: 'book', desc: 'Lay leaves under paper and rub with crayons to show veins and shapes. Sort and compare the leaves.', materials: 'Paper, crayons with the wrappers peeled off, assorted leaves', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 107. Marked "might not be worth doing." ' + BOOK_NOTE },
    { name: 'Colored Flowers', subject: 'biology', grade: 'K-5', time: '30+', category: 'book', desc: 'Put white flowers or celery in colored water and watch the color travel up the stem.', materials: 'White carnations or celery, cups, water, food coloring', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 112. "Check the time frame." ' + BOOK_NOTE },
    { name: 'Effect of Salt on Ice', subject: 'chemistry', grade: 'K-5', time: '20', category: 'book', desc: 'Sprinkle salt on some ice cubes and not others, then compare how fast they melt.', materials: 'Ice cubes, salt, plates, timer', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 423. ' + BOOK_NOTE },
    { name: 'Melting Salty Ice', subject: 'chemistry', grade: 'K-5', time: '20', category: 'book', desc: 'Freeze salt water and fresh water ahead of time and race them. Which melts first?', materials: 'Ice made from salt water and fresh water (frozen ahead), plates, timer', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 424. ' + BOOK_NOTE },
    { name: 'Inside / Outside Ice Melting', subject: 'physics', grade: 'K-2', time: '20', category: 'book', desc: 'Put ice cubes inside and outside and predict which melts first.', materials: 'Ice cubes, plates or cups, timer', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 425. ' + BOOK_NOTE },
    { name: 'Shade or Sun? Ice Melting', subject: 'physics', grade: 'K-2', time: '20', category: 'book', desc: 'Compare ice cubes in sunlight and in shade to see how sunlight adds heat.', materials: 'Ice cubes, plates, a sunny spot and a shady spot, timer', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 426. ' + BOOK_NOTE },
    { name: 'Ice on Metal vs. Ice on Plastic', subject: 'physics', grade: 'K-5', time: '10', category: 'book', desc: 'Set ice cubes on metal and plastic. Metal conducts heat faster, so its ice melts first, even though both feel the same temperature.', materials: 'Ice cubes, metal trays or blocks, plastic trays or blocks', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: BOOK_NOTE },
    { name: 'Sink or Float', subject: 'physics', grade: 'K-2', time: '20', category: 'book', desc: 'Predict whether everyday objects will sink or float, test them, and sort them.', materials: 'Tub of water, assorted small objects (corks, coins, crayons, foil, fruit, toys), towels', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 376. ' + BOOK_NOTE },
    { name: 'Penny Float', subject: 'physics', grade: 'K-5', time: '10', category: 'book', desc: 'Float a penny on water using surface tension, or count how many drops of water fit on a penny.', materials: 'Pennies, water, droppers, small foil squares, dish soap', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 377. ' + BOOK_NOTE },
    { name: 'Basketball & Tennis Ball Bounce', subject: 'physics', grade: '3-5', time: '10', category: 'book', desc: 'Drop a tennis ball stacked on a basketball and watch it rocket up. The big ball\'s energy transfers to the small one.', materials: 'Basketball, tennis ball, open space', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 382. ' + BOOK_NOTE },
    { name: 'Bounce Factors (Hard Floor vs. Carpet)', subject: 'physics', grade: 'K-5', time: '20', category: 'book', desc: 'Drop balls on different surfaces from the same height and measure the bounce: a scientific-method practice.', materials: 'Assorted balls, meter sticks, hard floor, carpet or mat, recording sheet', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 384. ' + BOOK_NOTE },
    { name: 'Balloon and Paper', subject: 'physics', grade: 'K-5', time: '10', category: 'book', desc: 'Rub a balloon on hair or wool and use it to pick up small bits of paper (static electricity).', materials: 'Balloons, tissue paper bits or confetti, wool or hair', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 401. ' + BOOK_NOTE },
    { name: 'Static Electricity Mini Boat / Pop Can', subject: 'physics', grade: 'K-5', time: '10', category: 'book', desc: 'Use a charged balloon to pull an empty pop can across the floor or a small boat across water without touching it.', materials: 'Balloons, empty pop cans, foil or foam mini boats, pan of water', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 404. ' + BOOK_NOTE },
    { name: 'Balloon Static', subject: 'physics', grade: 'K-2', time: '10', category: 'book', desc: 'Charge balloons by rubbing them and stick them to walls, make hair stand up, or bend a stream of water.', materials: 'Balloons, wool or hair, a faucet or water bottle', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 405. ' + BOOK_NOTE },
    { name: 'Make Your Own Lightning', subject: 'physics', grade: '3-5', time: '10', category: 'book', desc: 'Build up a static charge and touch a metal object to make a small spark, like a tiny lightning bolt. Works best in a dark room on a dry day.', materials: 'Balloon or wool and foam plate, aluminum pie tin, metal object, dark room', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 430. ' + BOOK_NOTE },
    // ---------- From 2026 sessions (Archive tab of the inventory sheet) ----------
    { name: 'Dancing Corn', subject: 'chemistry', grade: 'K-5', time: '20', category: 'sessions2026',
      desc: 'Drop popcorn kernels into vinegar and add baking soda. Carbon dioxide bubbles stick to the kernels and lift them up, then they sink when the bubbles pop.',
      materials: 'Popcorn kernels, baking soda, white vinegar, clear jars or cups, food coloring, measuring cups (1/4 cup, 1 cup, 1 tsp), spoons', where: '', links: [],
      notes: 'Worked well at Illahee. Illahee Orr kept it at the tables and didn\'t let kids touch it because of spills, so plan a hands-on part or a take-home activity too.',
      done: [{ date: '2026-10-14', school: 'Sifton' }, { date: '2026-11', school: 'Sifton' }, { date: '2026-11-18', school: 'Illahee Orr' }, { date: '2026-11-18', school: 'Illahee Boehi' }] },
    { name: 'Lava Lamps', subject: 'chemistry', grade: 'K-5', time: '20', category: 'sessions2026',
      desc: 'Fill a bottle with oil and a little colored water, then drop in an Alka-Seltzer tablet. Gas bubbles carry blobs of colored water up through the oil.',
      materials: 'Vegetable oil, food coloring, Alka-Seltzer tablets, empty plastic bottles or cups (~30)', where: '', links: [],
      notes: 'Worked at Illahee Orr. They also kept it at the tables because of spills.',
      done: [{ date: '2026-11', school: 'Harmony K-2' }, { date: '2026-11-18', school: 'Illahee Orr' }] },
    { name: 'Invisible Ink (Turmeric)', subject: 'chemistry', grade: 'K-5', time: '20', category: 'sessions2026',
      desc: 'Students write a secret message with baking soda water on cardstock. Brushing on turmeric mixed with rubbing alcohol turns the message red, because turmeric is an acid-base indicator.',
      materials: 'Turmeric powder, rubbing (isopropyl) alcohol, baking soda, white cardstock, cotton swabs, paintbrushes, small paper bowls or cups, spoons, plastic tablecloths, goggles', where: '', links: [],
      notes: 'Goggles are needed for the alcohol. Mill Plain K-2 (Nov 2026): it filled the time well with little mess, and students understood the science.',
      done: [{ date: '2026-11-18', school: 'Mill Plain K-2' }, { date: '2026-11-18', school: 'Mill Plain 3-5' }, { date: '2026-11', school: 'Harmony K-2' }] },
    { name: 'Water Balloon Drop', subject: 'engineering', grade: 'K-5', time: '30+', category: 'sessions2026',
      desc: 'Like an egg drop, but with a water balloon: teams build a parachute or padded cup to keep it from popping when dropped.',
      materials: 'Water balloons, coffee filters, paper cups, popsicle sticks, cotton balls, straws, rubber bands, string, tape', where: '', links: [],
      notes: 'Water balloons weren\'t on the archived materials lists, so don\'t forget them. Mill Plain K-2 found team builds hard for that age; 3-5 went about 15 minutes over time.',
      done: [{ date: '2026-11-18', school: 'Mill Plain K-2' }, { date: '2026-11-18', school: 'Mill Plain 3-5' }] },
    { name: 'Skittles Turkey', subject: 'chemistry', grade: 'K-5', time: '20', category: 'sessions2026',
      desc: 'Arrange Skittles in a ring on a plate and pour warm water in the middle. The colors dissolve and spread like turkey feathers without mixing. Add a paper or foam turkey body.',
      materials: 'Skittles (family-size bag), plates with a rim, warm water, cups, brown paper or orange/red craft foam, googly eyes, markers', where: '', links: [],
      notes: 'A Thanksgiving activity. It went well at Illahee Boehi.',
      done: [{ date: '2026-11', school: 'Emerald' }, { date: '2026-11-18', school: 'Illahee Boehi' }] },
    { name: 'Mayflower Buoyancy Boats', subject: 'physics', grade: 'K-5', time: '20', category: 'sessions2026',
      desc: 'Students build small boats from wine corks held together with rubber bands, with toothpick masts and foam sails, then load them with cargo until they tip or sink.',
      materials: 'Wine corks (Mr. Schmierer may have some), rubber bands, toothpicks, craft foam sheets, aluminum foil, ~1 1/4" screws as cargo, candy-corn pumpkins, clear plastic bin of water', where: '', links: [],
      notes: 'A Thanksgiving activity. Similar to Boats and Gutter Races.',
      done: [{ date: '2026-11', school: 'Columbia Valley' }] },
    { name: 'Applesauce Oobleck', subject: 'chemistry', grade: 'K-5', time: '20', category: 'sessions2026',
      desc: 'Mix applesauce and cornstarch into a goo that feels solid when squeezed and runs like a liquid when relaxed.',
      materials: 'Applesauce (~3 cups), cornstarch (3 boxes), disposable bowls, plastic spoons, sandwich bags', where: '', links: [],
      notes: 'The 2025 ideas doc says to avoid oobleck because of the mess. Mixing it in sandwich bags helps.',
      done: [{ date: '2026-11', school: 'Columbia Valley' }] },
    { name: 'Paper Towel Water Coloring', subject: 'chemistry', grade: 'K-5', time: '20', category: 'sessions2026',
      desc: 'Students draw on paper towels with markers and spray them with water. The ink spreads and splits into colors as water travels through the towel.',
      materials: 'Paper towels, washable markers, spray bottles, scissors', where: '', links: [],
      notes: 'Similar to Chromatography. Sifton\'s kids wanted take-home activities, and these can go home.',
      done: [{ date: '2026-10-14', school: 'Sifton' }, { date: '2026-11', school: 'Sifton' }] },
    { name: 'Pumpkin Spinners', subject: 'engineering', grade: 'K-5', time: '30+', category: 'sessions2026',
      desc: 'A fall build: students make a paper pumpkin on a wooden skewer that spins.',
      materials: 'Orange and green paper (printer or cardstock), wooden skewers (~12"), glue sticks, hot glue guns and sticks, scissors', where: '', links: [],
      notes: 'The archive only has the materials list. Ask the Emerald leaders how they ran it.',
      done: [{ date: '2026-11', school: 'Emerald' }] },
    { name: 'Build Your Own Harmonica', subject: 'physics', grade: '3-5', time: '20', category: 'sessions2026',
      desc: 'Students sandwich a wide rubber band and two pieces of straw between craft sticks, held with small rubber bands. Blowing through it makes the band vibrate. Move the straws to change the pitch.',
      materials: '6" craft sticks (2 per student), wide rubber bands (#64), small rubber bands, drinking straws, rulers, scissors', where: '', links: [],
      notes: 'It went well at Illahee Boehi. A take-home activity.',
      done: [{ date: '2026-11-18', school: 'Illahee Boehi' }] },
    { name: 'Paper Towers', subject: 'engineering', grade: 'K-5', time: '20', category: 'sessions2026',
      desc: 'Teams build the tallest tower they can from paper and tape.',
      materials: 'Paper (~30 sheets), tape', where: '', links: [],
      notes: 'Harmony 3-5 (Nov 2026): set clear rules for the competition before starting.',
      done: [{ date: '2026-11-18', school: 'Harmony 3-5' }] },
    { name: 'Air Cannon', subject: 'physics', grade: 'K-5', time: '10', category: 'sessions2026',
      desc: 'A leader demo: an air cannon fires a ring of air across the room to knock over cups or move paper.',
      materials: 'Air cannon (one, already in the program\'s supplies)', where: '', links: [],
      notes: 'Harmony 3-5 used it as a backup to Paper Towers.',
      done: [{ date: '2026-11-18', school: 'Harmony 3-5' }] }
];

// Experiments the 2025 ideas doc says to avoid (shown at the bottom of the page)
const AVOID = ['Walking water', 'Oobleck', 'Slime (especially in stations)', 'Copper coils', 'Plain Coke and Mentos', 'Egg drop'];

// Not collected yet. Add them here as { name, desc, link } when you have some.
const ICE_BREAKERS = [];
const SLIDE_TEMPLATES = [];
