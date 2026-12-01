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
//
// When you lead an idea, please fill in its time and grade so the filters get more useful!
// Most ideas came from the UHS STEM Academy Canvas course (Dec 2026).
// =====================================================================================

const IDEA_CATEGORIES = {
    tried: 'Tried & true',
    reusable: 'Reusable kits',
    new: 'New / not tried yet',
    event: 'Event sessions',
    june: 'June at schools',
    classic: 'Classic activities',
    ideas2025: '2025 ideas doc',
    book: '501 Experiments book'
};

const CANVAS = 'https://evergreenps.instructure.com/courses/34542/pages/';
const IDEAS_DOC_2025 = 'https://docs.google.com/document/d/1V-k4aSh7XHpPDE0QhzYiT20vTNkEwcK3GPRFkWJa5DM/edit';
const BOOK_DOC = 'https://docs.google.com/document/d/1xf00B2SaKv2_t8Mb0CDKDkkKn0P8W6pg0U8FjaXgY6o/edit';
const BOOK_NOTE = 'From "501 Science Experiments" (book in the STEM closet, see Mr. Schmierer).';

const IDEAS = [
    // ---------- Tried & true ----------
    { name: 'Mentos and Coke – But Why?', subject: 'chemistry', grade: '', time: '', category: 'tried',
      desc: 'Small groups predict and test what causes the reaction: color, sugar, citric acid, the candy coating, flat vs. fresh soda.',
      materials: 'Glasses/cups, Coke, Diet Coke, Sprite, sparkling/soda water, flat soda, water, lots of Mentos',
      where: '', links: [{ type: 'canvas', url: CANVAS + 'mentos-and-coke-but-why' }],
      notes: 'The 2025 ideas doc lists plain "Coke and Mentos" under experiments to avoid. This "But why?" version turns it into a real investigation.' },
    { name: 'Paper Airplanes', subject: 'physics', grade: '', time: '', category: 'tried',
      desc: '', materials: 'Paper', where: '', links: [{ type: 'canvas', url: CANVAS + 'paper-airplanes' }],
      notes: 'Good backup activity (2025 ideas doc). The Canvas page is empty.' },
    { name: 'Pepper & Soap / Milk, Dye & Soap', subject: 'chemistry', grade: '', time: '', category: 'tried',
      desc: 'Dish soap scatters pepper on water, and makes food dye swirl in milk.',
      materials: 'Pepper, dish soap, water, milk, food dye', where: '', links: [{ type: 'canvas', url: CANVAS + 'pepper-slash-soap-milk-slash-dye-slash-soap' }],
      notes: 'Very quick (2025 ideas doc). Pair it with another activity.' },
    { name: 'Hovercraft (Balloon, CD, PVC)', subject: 'physics', grade: '', time: '', category: 'tried',
      desc: 'Students build a balloon-powered hovercraft from a CD.',
      materials: 'Balloons, CDs, PVC pipe', where: 'Lockers', links: [{ type: 'video', url: 'https://www.youtube.com/watch?v=blSEC_H_8xQ' }, { type: 'product', url: 'https://www.teachersource.com/product/hovercraft-class-kit' }], notes: '' },
    { name: 'Balloon Rockets', subject: 'physics', grade: '', time: '', category: 'tried',
      desc: 'Balloons zip along a string like rockets.', materials: 'Balloons (instructions from Science Bob list the rest)',
      where: '', links: [{ type: 'instructions', url: 'https://sciencebob.com/make-a-balloon-rocket/' }, { type: 'product', url: 'https://www.amazon.com/dp/B08M39RSQ5', label: 'Balloons' }], notes: '' },
    { name: 'LED Button Battery Cards', subject: 'physics', grade: '', time: '', category: 'tried',
      desc: 'Students make simple circuit cards they can take home.',
      materials: 'LEDs, button batteries, copper wire', where: 'Lockers (full kit with Mr. Nedved)', links: [{ type: 'picture', url: 'https://i2.wp.com/makercamp.com/wp-content/uploads/2017/06/StartMakingTheClubhouseNetwork_6.jpg' }, { type: 'product', url: 'https://www.amazon.com/dp/B0B6PGCY2L', label: 'Product 1' }, { type: 'product', url: 'https://www.amazon.com/dp/B073ZY5RSL', label: 'Product 2' }, { type: 'product', url: 'https://www.amazon.com/dp/B077J2WJRS', label: 'Product 3' }],
      notes: 'Ask Enzo what worked in 2025.' },
    { name: 'Boomwhackers & Resonance Bowl (Sound)', subject: 'physics', grade: '', time: '', category: 'tried',
      desc: 'Explore sound and resonance with Boomwhackers and a resonance bowl.',
      materials: 'Boomwhackers, resonance bowl', where: 'Lockers', links: [{ type: 'video', url: 'https://www.tiktok.com/@sciencedemos/video/7187404512661916974' }, { type: 'product', url: 'https://boomwhackers.com/' }], notes: '' },
    { name: 'Potato Batteries', subject: 'chemistry', grade: '', time: '', category: 'tried',
      desc: '', materials: '', where: 'Lockers', links: [{ type: 'canvas', url: CANVAS + 'potato-batteries-lockers' }], notes: 'The Canvas page is empty.' },
    { name: 'Aluminum Boats', subject: 'physics', grade: '', time: '', category: 'tried',
      desc: 'Build tinfoil boats and load them with pennies until they sink (density).',
      materials: 'Tinfoil, pennies (make sure there are enough)', where: '', links: [{ type: 'canvas', url: CANVAS + 'aluminum-boats' }], notes: '' },
    { name: 'Density: Beads, Boats, Golf Ball, Wood', subject: 'physics', grade: '', time: '', category: 'tried',
      desc: 'Golf balls and wood pieces that sink or float, plus boat-making to explain why.',
      materials: 'Golf balls, wood pieces, beads, boat materials', where: 'Lockers', links: [{ type: 'canvas', url: CANVAS + 'density-beads-boats-golf-ball-wood-lockers' }], notes: '' },
    { name: 'Density Bottles with Pony Beads', subject: 'physics', grade: '', time: '', category: 'tried',
      desc: 'Density column bottles filled with pony beads.',
      materials: 'Pony bead bottles (yellow duct tape)', where: "Mr. Schmierer's room (232)", links: [{ type: 'pdf', url: 'https://www.flinnsci.com/globalassets/flinn-scientific/all-free-pdfs/dc11345.pdf' }, { type: 'instructions', url: 'http://www.scifun.org/homeexpts/bead-bottle.htm' }],
      notes: 'Keep the bottles upright.' },
    { name: 'Cartesian Diver', subject: 'physics', grade: '', time: '', category: 'tried',
      desc: 'Students make a pipette "diver" weighted with a washer that sinks and rises when the bottle is squeezed.',
      materials: 'Pipettes, 1/4" stainless steel washers or nuts, hot glue guns', where: 'Lockers / closet; glue guns in Room 232',
      links: [{ type: 'instructions', url: 'https://buggyandbuddy.com/cool-science-kids-make-cartesian-diver/' }], notes: '' },
    { name: 'Air Pressure: Can Crush & Pressure Cups', subject: 'physics', grade: '', time: '', category: 'tried',
      desc: 'Crush a can by heating it and dropping it into ice water. Also atmospheric pressure cups and breaking a stick with newspaper.',
      materials: 'Cans, boiling setup, ice water; 8 sets of atmospheric pressure cups; stick, newspaper', where: 'Lockers (see Mr. Nedved)',
      links: [{ type: 'video', url: 'https://thekidshouldseethis.com/post/break-a-ruler-atmospheric-pressure-video' }, { type: 'product', url: 'https://www.arborsci.com/products/atmospheric-pressure-cups' }], notes: '' },
    { name: 'Air Pressure: Pop Can and Ring', subject: 'physics', grade: '', time: '', category: 'tried',
      desc: 'Atmospheric pressure demo with rings and pop cans.', materials: 'Atmospheric rings, pop cans', where: 'Lockers (see Mr. Schmierer)',
      links: [{ type: 'canvas', url: CANVAS + 'air-pressure-pop-can-and-ring-lockers' }], notes: '' },

    // ---------- Reusable kits ----------
    { name: "K'NEX Bridges", subject: 'engineering', grade: '', time: '', category: 'reusable',
      desc: "Students build bridges with K'NEX education bridge kits (30 kits).", materials: "K'NEX bridge kits", where: 'Lockers',
      links: [{ type: 'product', url: 'https://www.amazon.com/dp/B000PQJJ42' }], notes: '' },
    { name: 'Parachutes / Wind Tunnels', subject: 'physics', grade: '', time: '', category: 'reusable',
      desc: '', materials: '', where: 'Room 225 (extras in the closet)', links: [{ type: 'canvas', url: CANVAS + 'parachute-slash-wind-tunnels-225' }], notes: 'The Canvas page is empty.' },
    { name: 'Hand Warmers (Sodium Acetate Crystals)', subject: 'chemistry', grade: '', time: '', category: 'reusable',
      desc: 'Reusable hand warmers that crystallize and heat up when clicked.', materials: 'Sodium acetate hand warmers', where: 'Lockers',
      links: [{ type: 'product', url: 'https://www.amazon.com/dp/B0BCH4C9LK' }], notes: '' },
    { name: 'Marble Run', subject: 'engineering', grade: 'K-2', time: '', category: 'reusable',
      desc: 'Seven challenges that get harder: make it work, race, tallest, longest sideways run, tallest while holding a stuffy, longest time, split track. Students can add cardboard.',
      materials: 'Marble run sets, cardboard, scissors, stuffy or tennis ball', where: 'Lockers', links: [{ type: 'product', url: 'https://www.amazon.com/dp/B01BEONPS4' }], notes: 'K-2 only.' },
    { name: 'Boats and Gutter Races', subject: 'physics', grade: '', time: '', category: 'reusable',
      desc: 'Students make small cork boats with sails and race them down a gutter with a fan.', materials: 'Wine corks, sails, gutter, fan',
      where: 'Room 225', links: [{ type: 'canvas', url: CANVAS + 'boats-and-gutter-races-225' }], notes: 'New in 2026.' },
    { name: 'Thermal: Melting Ice & Ice Cream', subject: 'physics', grade: '', time: '', category: 'reusable',
      desc: 'Which melts an ice cube faster, aluminum or wood/plastic? Shows heat transfer. Then make ice cream with ice cream salt.',
      materials: 'Ice cubes, aluminum, wood/plastic, towels; optional thermal cameras/IR probes; creamers, containers, ice cream salt',
      where: 'Lockers; IR cameras in Room 225 (Mr. Nedved)', links: [{ type: 'canvas', url: CANVAS + 'thermal-melting-ice-ice-cream-lockers-ir-225' }], notes: '' },
    { name: 'Snap Circuits', subject: 'physics', grade: '', time: '', category: 'reusable',
      desc: 'Circuit-building kits.', materials: 'Snap Circuits kits', where: 'Lockers', links: [{ type: 'canvas', url: CANVAS + 'snap-circuits-lockers' }],
      notes: 'Works well as stations, with groups rotating to you.' },
    { name: 'Spheros (Coding Robots)', subject: 'other', grade: '', time: '', category: 'reusable',
      desc: 'Students code small robots using iPads.', materials: 'Sphero BOLT robots (30+), iPads', where: 'Spheros in Room 232, iPads in Room 225',
      links: [{ type: 'product', url: 'https://sphero.com/collections/coding-robots/products/sphero-bolt' }], notes: 'Coding.' },
    { name: 'Electromagnet', subject: 'physics', grade: '', time: '', category: 'reusable',
      desc: 'Classroom electromagnet kit.', materials: 'Electromagnet kit', where: '', links: [{ type: 'picture', url: 'https://static.sciencelearn.org.nz/images/images/000/003/408/embed/ACT_Making_an_electromagnet_simple_electromagnet_cropped.jpg' }], notes: '' },
    { name: 'Magnets Exploration', subject: 'physics', grade: '', time: '', category: 'reusable',
      desc: 'Students explore which objects react to a magnetic field.',
      materials: 'Safe magnets, enclosed iron filings, laminated magnetic field paper, compasses, paper clips, pennies, nails', where: 'Kits from Mr. Schmierer',
      links: [{ type: 'canvas', url: CANVAS + 'magnets-exploration' }], notes: '' },
    { name: 'Static Electricity Exploration', subject: 'physics', grade: '', time: '', category: 'reusable',
      desc: 'Charge different rods to see which one rolls a pop can fastest. A Van de Graaff machine is also available.',
      materials: 'Gallon bags with pop can, PVC, wool, silk, plastic, emery, acrylic; Van de Graaff', where: 'Room 232 (Mr. Schmierer)',
      links: [{ type: 'canvas', url: CANVAS + 'static-electricity-exploration-232' }], notes: '' },
    { name: 'Makey Makey', subject: 'physics', grade: '', time: '', category: 'reusable',
      desc: 'Conductivity: turn everyday objects into buttons and keys.', materials: 'Makey Makey kits (3)', where: 'STEM closet',
      links: [{ type: 'product', url: 'https://makeymakey.com/' }], notes: '' },

    // ---------- New / not tried yet ----------
    { name: 'Power Transmission Lines', subject: 'engineering', grade: '', time: '', category: 'new',
      desc: 'Part 1: a hand-crank generator powers a fan through bare copper "power lines". Part 2: students build popsicle-stick towers strong enough to hold the lines.',
      materials: 'Two bare copper wires with end supports (per group), hand-crank generator, 4 alligator wires, small fan, popsicle sticks, masking tape',
      where: '', links: [{ type: 'product', url: 'https://www.amazon.com/dp/B08V5MMTW6', label: 'Hand-crank generator' }, { type: 'product', url: 'https://www.amazon.com/dp/B092LRB5DZ', label: 'Small motors/fans' }], notes: 'Never tried yet.' },
    { name: 'Color-Sensitive Paper & UV Beads', subject: 'chemistry', grade: '', time: '', category: 'new',
      desc: 'Lay objects on sun-print paper, expose it to light, then set the image. Also UV-sensitive beads.',
      materials: 'Photo-sensitive paper, sealed light-proof container, objects (leaves, cutouts), UV beads, safety pins', where: 'Lockers',
      links: [{ type: 'product', url: 'https://www.amazon.com/dp/B0B1V2FBMH', label: 'Sun-print paper' }, { type: 'product', url: 'https://www.amazon.com/dp/B07F7SRYGD', label: 'UV beads' }], notes: '' },
    { name: 'Windmills (Box Fan, Axle, Blades)', subject: 'engineering', grade: '', time: '', category: 'new',
      desc: '', materials: 'Box fan, axle, blades', where: 'Room 232', links: [{ type: 'canvas', url: CANVAS + 'windmills-box-fan-axle-blades-232' }],
      notes: 'The Canvas page is empty (and unpublished).' },

    // ---------- Event sessions ----------
    { name: 'Gravity Wells', subject: 'physics', grade: '', time: '', category: 'event',
      desc: 'Explore gravity and orbits on gravity wells. The walkthrough doc below explains how to lead it.',
      materials: 'Gravity well kits (at least 6 setups)', where: 'Room 225 (Mr. Nedved)', links: [{ type: 'doc', url: 'https://docs.google.com/document/d/1DWx1WE5RI-HZtAetFJLPEAvwes5oEWGlT29mvEn-gCQ/edit?usp=sharing' }], notes: '' },
    { name: 'Wave Generator & Sound Plate with Sand', subject: 'physics', grade: '', time: '', category: 'event',
      desc: 'Sand on a vibrating plate forms patterns that show sound waves.', materials: 'Wave generator, sound plate, sand', where: 'Room 225',
      links: [{ type: 'video', url: 'https://www.youtube.com/watch?v=wvJAgrUBF4w' }], notes: '' },

    // ---------- June at schools ----------
    { name: 'Water Bottle Rockets', subject: 'physics', grade: '', time: '', category: 'june',
      desc: '', materials: '', where: '', links: [{ type: 'canvas', url: CANVAS + 'water-bottle-rockets' }], notes: 'The Canvas page is empty.' },
    { name: 'Giant Bubbles', subject: 'chemistry', grade: '', time: '', category: 'june',
      desc: 'Make giant bubbles.', materials: 'Bubble recipe materials, buckets', where: 'Chemical storage (see Mr. Burris / Mr. Schmierer); buckets in the closet',
      links: [{ type: 'canvas', url: CANVAS + 'giant-bubbles' }], notes: 'The recipe is still to be decided.' },

    // ---------- Classic activities ----------
    { name: 'Chromatography', subject: 'chemistry', grade: '', time: '', category: 'classic',
      desc: 'Separate the colors in ink. Can be run as a mystery: which brand of black pen wrote the note?',
      materials: 'Black pens of different brands; other materials not listed', where: '', links: [{ type: 'video', url: 'https://www.youtube.com/shorts/F91MH1fCtpE' }], notes: 'Marked "new".' },
    { name: 'Volcanoes', subject: 'chemistry', grade: '', time: '', category: 'classic',
      desc: '', materials: '', where: '', links: [{ type: 'canvas', url: CANVAS + 'classic-activities' }], notes: '' },
    { name: 'Egg Drop', subject: 'engineering', grade: '', time: '', category: 'classic',
      desc: '', materials: '', where: '', links: [{ type: 'canvas', url: CANVAS + 'classic-activities' }], notes: 'The 2025 ideas doc lists egg drop under experiments to avoid.' },
    { name: 'Marshmallow Toothpick Towers', subject: 'engineering', grade: '', time: '', category: 'classic',
      desc: '', materials: 'Marshmallows, toothpicks', where: '', links: [{ type: 'canvas', url: CANVAS + 'classic-activities' }], notes: '' },
    { name: 'Spaghetti Bridges', subject: 'engineering', grade: '', time: '', category: 'classic',
      desc: '', materials: 'Spaghetti; other materials not listed', where: '', links: [{ type: 'canvas', url: CANVAS + 'classic-activities' }], notes: '' },

    // ---------- 2025 ideas doc ----------
    { name: 'Cup and String Telephone', subject: 'physics', grade: '', time: '', category: 'ideas2025', desc: '', materials: 'Cups, string', where: '', links: [{ type: 'doc', url: IDEAS_DOC_2025 }], notes: '' },
    { name: 'Licorice & Marshmallow DNA Strands', subject: 'biology', grade: '', time: '', category: 'ideas2025', desc: '', materials: 'Licorice, marshmallows', where: '', links: [{ type: 'doc', url: IDEAS_DOC_2025 }], notes: '' },
    { name: 'Water Bottle Cars', subject: 'engineering', grade: '', time: '', category: 'ideas2025', desc: 'A little complicated, but a great engineering project.', materials: 'Water bottles; others not listed', where: '', links: [{ type: 'doc', url: IDEAS_DOC_2025 }], notes: '' },
    { name: 'Launchers / Catapults', subject: 'engineering', grade: '', time: '', category: 'ideas2025', desc: '', materials: '', where: '', links: [{ type: 'doc', url: IDEAS_DOC_2025 }], notes: '' },
    { name: 'Rainbow Volcano', subject: 'chemistry', grade: '', time: '', category: 'ideas2025', desc: 'A colorful fizzing volcano done on a plate.', materials: 'Baking soda, lemon juice, food coloring, plate', where: '', links: [{ type: 'doc', url: IDEAS_DOC_2025 }], notes: '' },
    { name: 'Lemon Volcano', subject: 'chemistry', grade: '', time: '', category: 'ideas2025', desc: '', materials: 'Lemons; others not listed', where: '', links: [{ type: 'doc', url: IDEAS_DOC_2025 }], notes: '' },
    { name: 'Cabbage pH Indicator', subject: 'chemistry', grade: '', time: '', category: 'ideas2025', desc: '', materials: 'Red cabbage; others not listed', where: '', links: [{ type: 'doc', url: IDEAS_DOC_2025 }], notes: '' },
    { name: 'Constellations', subject: 'other', grade: '', time: '', category: 'ideas2025', desc: 'Punch star patterns into a cup and light it from inside with an LED.', materials: 'Cups, LED lights, button batteries', where: '', links: [{ type: 'doc', url: IDEAS_DOC_2025 }], notes: 'Astronomy.' },

    // ---------- 501 Science Experiments book ----------
    { name: 'Corny Goo', subject: 'chemistry', grade: '', time: '', category: 'book', desc: '', materials: '', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 175. "Charlie approved." ' + BOOK_NOTE },
    { name: 'Floating Egg', subject: 'physics', grade: '', time: '', category: 'book', desc: '', materials: '', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 187. "Charlie approved." ' + BOOK_NOTE },
    { name: 'Ice Pick-Up', subject: 'chemistry', grade: '', time: '', category: 'book', desc: '', materials: '', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 214. "Charlie approved." ' + BOOK_NOTE },
    { name: 'Soap Boats', subject: 'physics', grade: '', time: '', category: 'book', desc: '', materials: '', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 224. "Charlie approved." ' + BOOK_NOTE },
    { name: 'Ocean in a Bottle', subject: 'physics', grade: '', time: '', category: 'book', desc: '', materials: '', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 228. "Charlie approved." ' + BOOK_NOTE },
    { name: 'Water in a Cup with Paper (Air Pressure)', subject: 'physics', grade: '', time: '', category: 'book', desc: '', materials: '', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 378. "Schmierer approved." ' + BOOK_NOTE },
    { name: 'Need Your Lenses Fixed? (Lenses)', subject: 'physics', grade: '', time: '', category: 'book', desc: '', materials: '', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 350. "Schmierer approved." ' + BOOK_NOTE },
    { name: 'Star Tracker (Wavelengths of Light)', subject: 'physics', grade: '', time: '', category: 'book', desc: '', materials: '', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 19. "Schmierer approved." ' + BOOK_NOTE },
    { name: 'Shriveling Potatoes', subject: 'biology', grade: '', time: '30+', category: 'book', desc: '', materials: '', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 84. "Schmierer approved." Listed as a 30-minute activity. ' + BOOK_NOTE },
    { name: 'Bark Rubbing', subject: 'biology', grade: '', time: '', category: 'book', desc: '', materials: '', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 105. Marked "might not be worth doing." ' + BOOK_NOTE },
    { name: 'Leaf Rubbing', subject: 'biology', grade: '', time: '', category: 'book', desc: '', materials: '', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 107. Marked "might not be worth doing." ' + BOOK_NOTE },
    { name: 'Colored Flowers', subject: 'biology', grade: '', time: '', category: 'book', desc: '', materials: '', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 112. "Check the time frame." ' + BOOK_NOTE },
    { name: 'Effect of Salt on Ice', subject: 'chemistry', grade: '', time: '', category: 'book', desc: '', materials: '', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 423. ' + BOOK_NOTE },
    { name: 'Melting Salty Ice', subject: 'chemistry', grade: '', time: '', category: 'book', desc: '', materials: '', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 424. ' + BOOK_NOTE },
    { name: 'Inside / Outside Ice Melting', subject: 'physics', grade: '', time: '', category: 'book', desc: '', materials: '', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 425. ' + BOOK_NOTE },
    { name: 'Shade or Sun? Ice Melting', subject: 'physics', grade: '', time: '', category: 'book', desc: '', materials: '', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 426. ' + BOOK_NOTE },
    { name: 'Ice on Metal vs. Ice on Plastic', subject: 'physics', grade: '', time: '', category: 'book', desc: '', materials: '', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: BOOK_NOTE },
    { name: 'Sink or Float', subject: 'physics', grade: '', time: '', category: 'book', desc: '', materials: '', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 376. ' + BOOK_NOTE },
    { name: 'Penny Float', subject: 'physics', grade: '', time: '', category: 'book', desc: '', materials: '', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 377. ' + BOOK_NOTE },
    { name: 'Basketball & Tennis Ball Bounce', subject: 'physics', grade: '', time: '', category: 'book', desc: '', materials: '', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 382. ' + BOOK_NOTE },
    { name: 'Bounce Factors (Hard Floor vs. Carpet)', subject: 'physics', grade: '', time: '', category: 'book', desc: '', materials: '', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 384. ' + BOOK_NOTE },
    { name: 'Balloon and Paper', subject: 'physics', grade: '', time: '', category: 'book', desc: '', materials: '', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 401. ' + BOOK_NOTE },
    { name: 'Static Electricity Mini Boat / Pop Can', subject: 'physics', grade: '', time: '', category: 'book', desc: '', materials: '', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 404. ' + BOOK_NOTE },
    { name: 'Balloon Static', subject: 'physics', grade: '', time: '', category: 'book', desc: '', materials: '', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 405. ' + BOOK_NOTE },
    { name: 'Make Your Own Lightning', subject: 'physics', grade: '', time: '', category: 'book', desc: '', materials: '', where: '', links: [{ type: 'doc', url: BOOK_DOC }], notes: 'Page 430. ' + BOOK_NOTE }
];

// Experiments the 2025 ideas doc says to avoid (shown at the bottom of the page)
const AVOID = ['Walking water', 'Oobleck', 'Slime (especially in stations)', 'Copper coils', 'Plain Coke and Mentos', 'Egg drop'];

// Not collected yet. Add them here as { name, desc, link } when you have some.
const ICE_BREAKERS = [];
const SLIDE_TEMPLATES = [];
