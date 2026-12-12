// Fictional catalogue for Orvelle Atelier. All names, people and products are invented.

export const collections = [
  {
    id: 'tidal',
    name: 'Tidal',
    season: 'Spring / Summer 2027',
    tone: '#d9e5e2',
    blurb: 'Forms worn smooth by water. Soft hoops, sea-glass stones and silhouettes borrowed from the shoreline at low tide.',
  },
  {
    id: 'meridian',
    name: 'Meridian',
    season: 'Spring / Summer 2027',
    tone: '#e6e0d5',
    blurb: 'Architecture at the scale of a hand. Signets, bars and grids drafted with a ruler and finished by touch.',
  },
  {
    id: 'nocturne',
    name: 'Nocturne',
    season: 'Autumn / Winter 2027',
    tone: '#2a2833',
    blurb: 'Pieces for after dark: onyx, smoked lenses and crescent moons that catch the last of the light.',
  },
  {
    id: 'solstice',
    name: 'Solstice',
    season: 'Autumn / Winter 2027',
    tone: '#f0dcc2',
    blurb: 'Warm metal and saturated silk. A collection about the longest day, dipped in amber and citrine.',
  },
];

export const designers = {
  ines: {
    name: 'Inès Varga',
    role: 'Fine Jewellery Lead',
    city: 'Lisbon',
    color: '#5c8c82',
    bio: 'Trained as a goldsmith in Porto, Inès carves every master model in wax before it ever reaches a screen.',
  },
  kenji: {
    name: 'Kenji Aalto',
    role: 'Structure & Hardware',
    city: 'Helsinki',
    color: '#8a7a5e',
    bio: 'A former furniture designer who treats clasps, hinges and links as tiny pieces of architecture.',
  },
  sable: {
    name: 'Sable Okonkwo',
    role: 'Evening & Leather',
    city: 'Paris',
    color: '#4a4466',
    bio: 'Sable builds the evening line around contrast: matte against polish, black against a single spark.',
  },
  margaux: {
    name: 'Margaux Lind',
    role: 'Textiles & Colour',
    city: 'Copenhagen',
    color: '#c27a3c',
    bio: 'Margaux mixes every dye by hand and names each colourway after the hour of day it was finished.',
  },
};

const cw = (name, metal, stone, primary) => ({ name, metal, stone, primary });

const raw = [
  // ---------- Tidal ----------
  {
    name: 'Halcyon Solitaire', type: 'ring', variant: 0, collection: 'tidal', designer: 'ines', year: 2027,
    material: '18k recycled gold, lab-grown emerald', finish: 'Mirror polish', dimensions: 'Band 2.2 mm · Stone 6.5 mm',
    edition: 'Edition of 120', featured: true, isNew: true,
    description: 'A single stone held in four slim claws, raised just enough to let light pass under it like water over a pebble.',
    colorways: [cw('Gold / Emerald', 'gold', 'emerald'), cw('Silver / Sapphire', 'silver', 'sapphire'), cw('Rose / Moonstone', 'rose', 'moonstone')],
  },
  {
    name: 'Undertow Hoops', type: 'earrings', variant: 0, collection: 'tidal', designer: 'ines', year: 2027,
    material: 'Sterling silver, 18k vermeil', finish: 'Brushed', dimensions: 'Ø 32 mm · 2 mm tube',
    edition: 'Open edition', isNew: true,
    description: 'Oversized hoops drawn as a single unbroken current, light enough to forget you are wearing them.',
    colorways: [cw('Silver', 'silver', 'moonstone'), cw('Gold', 'gold', 'citrine'), cw('Rose', 'rose', 'pearl')],
  },
  {
    name: 'Brine Pendant', type: 'necklace', variant: 0, collection: 'tidal', designer: 'ines', year: 2026,
    material: '14k gold chain, cultured aquamarine-tone sapphire', finish: 'High polish', dimensions: 'Chain 45 cm · Stone 8 mm',
    edition: 'Edition of 200',
    description: 'A round stone suspended from a fine trace chain, cut shallow so it reads like a drop of sea water.',
    colorways: [cw('Gold / Sapphire', 'gold', 'sapphire'), cw('Silver / Moonstone', 'silver', 'moonstone')],
  },
  {
    name: 'Shoal Cuff', type: 'bracelet', variant: 0, collection: 'tidal', designer: 'ines', year: 2026,
    material: 'Sterling silver, single moonstone', finish: 'Satin', dimensions: 'Width 14 mm · Inner Ø 58 mm',
    edition: 'Edition of 90',
    description: 'A wide, soft-edged cuff with a hand-chased ripple running along its front, anchored by one cabochon.',
    colorways: [cw('Silver / Moonstone', 'silver', 'moonstone'), cw('Gold / Emerald', 'gold', 'emerald')],
  },
  {
    name: 'Riptide Round', type: 'sunglasses', variant: 0, collection: 'tidal', designer: 'kenji', year: 2027,
    material: 'Bio-acetate, mineral glass lenses', finish: 'Gloss', dimensions: 'Lens 48 mm · Bridge 21 mm',
    edition: 'Open edition', isNew: true,
    description: 'Perfectly round lenses in a translucent, bio-based acetate, tinted the colour of shallow water.',
    colorways: [cw('Kelp / Sea', 'silver', 'emerald', '#3d5c4f'), cw('Sand / Smoke', 'gold', 'smoke', '#b89a72'), cw('Ink / Blue', 'silver', 'sapphire', '#24324a')],
  },
  {
    name: 'Saltmarsh Square', type: 'scarf', variant: 0, collection: 'tidal', designer: 'margaux', year: 2026,
    material: 'Mulberry silk twill, hand-rolled edges', finish: 'Matte', dimensions: '90 × 90 cm',
    edition: 'Edition of 300',
    description: 'A bias-striped silk square printed in tidal greens, meant to be knotted at the neck or tied to a bag handle.',
    colorways: [cw('Marsh', 'gold', 'emerald', '#c9d8c5'), cw('Estuary', 'silver', 'sapphire', '#d6dfe8')],
  },
  {
    name: 'Tortoise Arc Clip', type: 'hairclip', variant: 1, collection: 'tidal', designer: 'kenji', year: 2027,
    material: 'Bio-acetate, gold-plated spring steel', finish: 'Gloss', dimensions: 'Length 86 mm',
    edition: 'Open edition',
    description: 'A classic barrette, re-proportioned and cut from a marbled acetate block that is never quite the same twice.',
    colorways: [cw('Havana', 'gold', 'citrine', '#9a5b2c'), cw('Blonde', 'gold', 'citrine', '#d8a85b'), cw('Seaglass', 'silver', 'emerald', '#6f9c8c')],
  },

  // ---------- Meridian ----------
  {
    name: 'Axis Signet', type: 'ring', variant: 2, collection: 'meridian', designer: 'kenji', year: 2026,
    material: 'Solid 18k gold', finish: 'Hand polish, engraved face', dimensions: 'Face 14 × 10 mm',
    edition: 'Edition of 60', featured: true,
    description: 'A low oval signet engraved with the Orvelle "O". Weighted so the face always settles upright.',
    colorways: [cw('Yellow Gold', 'gold', 'citrine'), cw('White Gold', 'silver', 'moonstone'), cw('Blackened Silver', 'onyx', 'smoke')],
  },
  {
    name: 'Parallax Square', type: 'watch', variant: 1, collection: 'meridian', designer: 'kenji', year: 2027,
    material: 'Steel case, sapphire crystal, vegetable-tanned leather', finish: 'Brushed case', dimensions: 'Case 34 × 34 mm',
    edition: 'Edition of 250', isNew: true,
    description: 'A square case with a softened radius, a printed index ring and nothing on the dial that does not need to be there.',
    colorways: [cw('Steel / Ivory / Tan', 'silver', 'pearl', '#a7683b'), cw('Gold / Green / Brown', 'gold', 'emerald', '#5a3a26'), cw('Steel / Blue / Navy', 'silver', 'sapphire', '#1f2a44')],
  },
  {
    name: 'Grid Cufflinks', type: 'cufflinks', variant: 0, collection: 'meridian', designer: 'kenji', year: 2026,
    material: 'Sterling silver, onyx inlay', finish: 'Polished frame', dimensions: '16 × 16 mm',
    edition: 'Open edition',
    description: 'Square faces set with flat-cut stone and a hairline cross, finished with a swivel toggle.',
    colorways: [cw('Silver / Onyx', 'silver', 'onyx'), cw('Gold / Emerald', 'gold', 'emerald'), cw('Silver / Sapphire', 'silver', 'sapphire')],
  },
  {
    name: 'Vector Bar Necklace', type: 'necklace', variant: 2, collection: 'meridian', designer: 'ines', year: 2027,
    material: '18k gold, three lab-grown diamonds', finish: 'Satin bar, polished chain', dimensions: 'Bar 38 mm · Chain 42 cm',
    edition: 'Edition of 150',
    description: 'A vertical bar with three flush-set stones spaced on a golden ratio. Meant for layering.',
    colorways: [cw('Gold / Clear', 'gold', 'moonstone'), cw('Silver / Clear', 'silver', 'moonstone'), cw('Rose / Ruby', 'rose', 'ruby')],
  },
  {
    name: 'Transit Tote', type: 'bag', variant: 0, collection: 'meridian', designer: 'sable', year: 2026,
    material: 'Vegetable-tanned calfskin, brass hardware', finish: 'Semi-matte', dimensions: '28 × 24 × 12 cm',
    edition: 'Edition of 75', featured: true,
    description: 'A structured top-handle bag with a single envelope flap and a turn-lock clasp milled from solid brass.',
    colorways: [cw('Cognac', 'gold', 'citrine', '#a0562c'), cw('Stone', 'silver', 'pearl', '#bdb3a4'), cw('Bottle', 'gold', 'emerald', '#2f4a3a')],
  },
  {
    name: 'Plinth Clip', type: 'hairclip', variant: 2, collection: 'meridian', designer: 'kenji', year: 2027,
    material: 'Brass, emerald-cut glass', finish: 'Brushed', dimensions: 'Length 80 mm',
    edition: 'Open edition', isNew: true,
    description: 'A flat brass bar with a single emerald-cut stone set dead centre, like a monument on its plinth.',
    colorways: [cw('Brass / Green', 'gold', 'emerald'), cw('Steel / Blue', 'silver', 'sapphire')],
  },
  {
    name: 'Constellation Square', type: 'scarf', variant: 1, collection: 'meridian', designer: 'margaux', year: 2027,
    material: 'Silk-cashmere blend', finish: 'Brushed hand', dimensions: '110 × 110 cm',
    edition: 'Edition of 200',
    description: 'A star chart reduced to a repeat of dots and four-point sparks, woven in a fabric soft enough to sleep in.',
    colorways: [cw('Midnight', 'gold', 'citrine', '#1e2540'), cw('Clay', 'silver', 'pearl', '#9c5a44')],
  },

  // ---------- Nocturne ----------
  {
    name: 'Eclipse Drops', type: 'earrings', variant: 1, collection: 'nocturne', designer: 'sable', year: 2027,
    material: '18k blackened gold, onyx teardrops', finish: 'Polished stone', dimensions: 'Drop 42 mm',
    edition: 'Edition of 100', featured: true, isNew: true,
    description: 'Long teardrops of onyx hung from a fine wire, moving with every turn of the head.',
    colorways: [cw('Onyx / Gold', 'gold', 'onyx'), cw('Ruby / Black', 'onyx', 'ruby'), cw('Sapphire / Silver', 'silver', 'sapphire')],
  },
  {
    name: 'Crescent Lariat', type: 'necklace', variant: 1, collection: 'nocturne', designer: 'sable', year: 2026,
    material: '18k gold, single ruby', finish: 'High polish', dimensions: 'Moon 26 mm · Chain 50 cm',
    edition: 'Edition of 80',
    description: 'A thick crescent moon with a single star set at its tip. The signature of the Nocturne line.',
    colorways: [cw('Gold / Ruby', 'gold', 'ruby'), cw('Silver / Sapphire', 'silver', 'sapphire'), cw('Rose / Moonstone', 'rose', 'moonstone')],
  },
  {
    name: 'Midnight Tennis', type: 'bracelet', variant: 1, collection: 'nocturne', designer: 'ines', year: 2027,
    material: '18k white gold, lab-grown sapphires', finish: 'Four-claw setting', dimensions: '26 stones · 3 mm',
    edition: 'Edition of 40',
    description: 'An unbroken line of round stones in a supple setting that drapes like fabric across the wrist.',
    colorways: [cw('Sapphire', 'silver', 'sapphire'), cw('Ruby', 'gold', 'ruby'), cw('Moonstone', 'silver', 'moonstone')],
  },
  {
    name: 'Noctis Cat-Eye', type: 'sunglasses', variant: 1, collection: 'nocturne', designer: 'sable', year: 2027,
    material: 'Acetate, polarised lenses, gold rivets', finish: 'Gloss', dimensions: 'Lens 54 mm · Bridge 18 mm',
    edition: 'Open edition', isNew: true,
    description: 'A sharp, lifted cat-eye with smoked lenses and twin rivets at the hinges. Cinematic by design.',
    colorways: [cw('Black / Smoke', 'gold', 'smoke', '#141317'), cw('Bordeaux / Ruby', 'gold', 'ruby', '#5b1626'), cw('Ivory / Sapphire', 'silver', 'sapphire', '#e9e1d2')],
  },
  {
    name: 'Velvet Hour', type: 'watch', variant: 0, collection: 'nocturne', designer: 'kenji', year: 2026,
    material: 'Gold-tone steel, onyx dial, suede strap', finish: 'Polished case', dimensions: 'Case Ø 36 mm',
    edition: 'Edition of 180',
    description: 'A round dress watch with a stone dial and slim gold batons. Reads best by candlelight.',
    colorways: [cw('Gold / Onyx / Black', 'gold', 'onyx', '#1c1b20'), cw('Rose / Ruby / Plum', 'rose', 'ruby', '#4a2034'), cw('Steel / Moonstone / Grey', 'silver', 'moonstone', '#5d5f66')],
  },
  {
    name: 'Obsidian Clutch', type: 'bag', variant: 2, collection: 'nocturne', designer: 'sable', year: 2027,
    material: 'Satin over structured frame, gold bar', finish: 'Satin', dimensions: '30 × 16 × 4 cm',
    edition: 'Edition of 60',
    description: 'An envelope clutch topped with a gold bar and closed with a single faceted stone.',
    colorways: [cw('Black / Ruby', 'gold', 'ruby', '#18171c'), cw('Plum / Sapphire', 'gold', 'sapphire', '#4b2546'), cw('Silver / Onyx', 'silver', 'onyx', '#8f9096')],
  },
  {
    name: 'Orbit Cufflinks', type: 'cufflinks', variant: 1, collection: 'nocturne', designer: 'kenji', year: 2027,
    material: 'Sterling silver, domed stone', finish: 'Polished', dimensions: 'Ø 17 mm',
    edition: 'Open edition',
    description: 'Round faces with a domed cabochon centre, like a planet seen through a porthole.',
    colorways: [cw('Silver / Onyx', 'silver', 'onyx'), cw('Gold / Ruby', 'gold', 'ruby'), cw('Rose / Moonstone', 'rose', 'moonstone')],
  },

  // ---------- Solstice ----------
  {
    name: 'Zenith Emerald-Cut', type: 'ring', variant: 1, collection: 'solstice', designer: 'ines', year: 2027,
    material: '18k gold, lab-grown citrine', finish: 'High polish', dimensions: 'Stone 9 × 7 mm',
    edition: 'Edition of 70', featured: true, isNew: true,
    description: 'A step-cut stone that looks like a window onto late afternoon, raised on two architectural claws.',
    colorways: [cw('Gold / Citrine', 'gold', 'citrine'), cw('Gold / Emerald', 'gold', 'emerald'), cw('Rose / Ruby', 'rose', 'ruby')],
  },
  {
    name: 'Sunpearl Drops', type: 'earrings', variant: 2, collection: 'solstice', designer: 'ines', year: 2026,
    material: '14k gold, freshwater pearls', finish: 'Polished', dimensions: 'Pearl 12 mm · Drop 34 mm',
    edition: 'Open edition',
    description: 'Large, slightly baroque pearls hung low on a bar and bead, softened by the warm gold above them.',
    colorways: [cw('Gold', 'gold', 'pearl'), cw('Rose', 'rose', 'pearl'), cw('Silver', 'silver', 'pearl')],
  },
  {
    name: 'Heliotrope Carré', type: 'scarf', variant: 2, collection: 'solstice', designer: 'margaux', year: 2027,
    material: 'Mulberry silk twill', finish: 'Hand-rolled', dimensions: '90 × 90 cm',
    edition: 'Edition of 250', isNew: true,
    description: 'A framed medallion carré in hand-mixed dyes: the sun at its highest point, rendered in silk.',
    colorways: [cw('Amber', 'gold', 'ruby', '#e2a24b'), cw('Dusk', 'gold', 'citrine', '#a64a3a'), cw('Olive', 'gold', 'citrine', '#6c6a35')],
  },
  {
    name: 'Amber Chain Bag', type: 'bag', variant: 1, collection: 'solstice', designer: 'sable', year: 2027,
    material: 'Quilted lambskin, gold-plated chain', finish: 'Soft matte', dimensions: '24 × 18 × 7 cm',
    edition: 'Edition of 90',
    description: 'A diamond-quilted shoulder bag on a curb chain, closed with a polished sun-disc clasp.',
    colorways: [cw('Amber', 'gold', 'citrine', '#c77a2e'), cw('Cream', 'gold', 'pearl', '#e8d9bf'), cw('Terracotta', 'rose', 'ruby', '#a3492f')],
  },
  {
    name: 'Ember Link', type: 'bracelet', variant: 2, collection: 'solstice', designer: 'kenji', year: 2026,
    material: '18k vermeil links', finish: 'Brushed links, polished clasp', dimensions: 'Link 9 mm · 19 cm',
    edition: 'Open edition',
    description: 'Elongated cable links joined by a square box clasp. Heavier in the hand than it looks.',
    colorways: [cw('Gold', 'gold', 'citrine'), cw('Rose', 'rose', 'ruby'), cw('Silver', 'silver', 'moonstone')],
  },
  {
    name: 'Daybreak Pearl Clip', type: 'hairclip', variant: 0, collection: 'solstice', designer: 'margaux', year: 2027,
    material: 'Gold-plated brass, freshwater pearls', finish: 'Polished', dimensions: 'Length 82 mm',
    edition: 'Open edition',
    description: 'Seven pearls lined up on a slim gold bar, a hair accessory made for the first light of the day.',
    colorways: [cw('Gold / Pearl', 'gold', 'pearl'), cw('Silver / Pearl', 'silver', 'pearl')],
  },
  {
    name: 'Solar Frame', type: 'sunglasses', variant: 2, collection: 'solstice', designer: 'kenji', year: 2026,
    material: 'Acetate, gradient lenses', finish: 'Gloss', dimensions: 'Lens 52 mm · Bridge 20 mm',
    edition: 'Open edition',
    description: 'A soft rectangle with amber gradient lenses that warm everything they look at.',
    colorways: [cw('Honey / Citrine', 'gold', 'citrine', '#b8742d'), cw('Cola / Smoke', 'gold', 'smoke', '#4a2b1c'), cw('Rose / Ruby', 'rose', 'ruby', '#d9a08e')],
  },
];

const CATEGORY = {
  ring: 'Rings', earrings: 'Earrings', necklace: 'Necklaces', bracelet: 'Bracelets', watch: 'Watches',
  sunglasses: 'Eyewear', bag: 'Bags', scarf: 'Scarves', hairclip: 'Hair', cufflinks: 'Cufflinks',
};

const collectionById = Object.fromEntries(collections.map((c) => [c.id, c]));

export const products = raw.map((p, i) => {
  const col = collectionById[p.collection];
  return {
    ...p,
    id: `OR-${String(101 + i)}`,
    order: i,
    category: CATEGORY[p.type],
    collectionName: col.name,
    colorways: p.colorways.map((c) => ({ ...c, bg: c.bg || col.tone })),
  };
});

export const categories = ['All', ...new Set(products.map((p) => p.category))];
