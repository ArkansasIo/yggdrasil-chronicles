export type CharacterProfile = {
  name: string
  race: string
  className: string
  keepsake: string
}

export type CharacterStep = 'Race' | 'Class' | 'Finish'

export const defaultCharacter: CharacterProfile = {
  name: 'The Unnamed',
  race: 'Aelborn',
  className: 'Lantern Astrologer',
  keepsake: 'Empty Hands',
}

export const races = [
  { name: 'Aelborn', description: 'Lantern keepers and road-builders from the old human kingdoms.' },
  { name: 'Reedkin', description: 'The quiet river folk read currents by the sound of flooded reeds.' },
  { name: 'Cinderborn', description: 'Born beside the foundries. The heat of the first fire endures in their skin.' },
  { name: 'Rootkin', description: 'The deep woods remember them as the first keepers of the buried roads.' },
  { name: 'Mirekin', description: 'Marshland guides who find a safe path through the drowned places.' },
  { name: 'Stonewake', description: 'Old mountain families shaped by the patient weight of the earth.' },
  { name: 'Gloamkin', description: 'Dusk-roamers who keep watch where the light thins.' },
  { name: 'Emberkin', description: 'A scattered people who carry a spark from the first fire.' },
  { name: 'Starborn', description: 'Wayfarers who navigate by constellations remembered in song.' },
]

export const classes = [
  { name: 'Lantern Astrologer', description: 'Intelligence caster. Opens fights with focused radiance.', weapon: 'Lantern Staff', skill: 'Lantern Spark', stats: [10, 12, 9, 7, 8, 13, 7, 7] },
  { name: 'Ash Vanguard', description: 'Sturdy infantry. Reliable sword and shield from the first road.', weapon: 'Ashen Sword', skill: 'Shield Rush', stats: [14, 8, 13, 13, 9, 7, 8, 6] },
  { name: 'Thorn Strider', description: 'Dexterity skirmisher. Builds bleed quickly with a short blade.', weapon: 'Thornknife', skill: 'Quickstep', stats: [9, 9, 10, 7, 14, 8, 8, 10] },
  { name: 'Votive Penitent', description: 'Faith striker. Carries a fire incantation and a votive mace.', weapon: 'Votive Mace', skill: 'Cinder Prayer', stats: [11, 11, 10, 10, 8, 8, 14, 7] },
  { name: 'Hollow Duelist', description: 'A precise blade fighter who turns a narrow opening into an answer.', weapon: 'Hollow Rapier', skill: 'Riposte', stats: [10, 9, 10, 8, 14, 9, 8, 10] },
  { name: 'Root Warden', description: 'A patient guardian who draws strength from old-growth vows.', weapon: 'Rootbound Maul', skill: 'Barkskin', stats: [15, 8, 14, 14, 7, 7, 10, 8] },
  { name: 'Cinder Alchemist', description: 'Mixes volatile field brews with measured arcane craft.', weapon: 'Ashglass Vial', skill: 'Kindle Flask', stats: [9, 13, 9, 7, 9, 13, 8, 11] },
  { name: 'Bellkeeper', description: 'A support mystic trained to steady allies and unsettle foes.', weapon: 'Pilgrim Bell', skill: 'Resonant Ward', stats: [10, 13, 10, 8, 8, 10, 13, 8] },
  { name: 'Umbral Ranger', description: 'Tracks what moves between the trees and strikes from cover.', weapon: 'Gloam Bow', skill: 'Marked Shot', stats: [10, 8, 11, 9, 13, 8, 8, 12] },
  { name: 'Tide Seer', description: 'Reads the pull of hidden currents and shapes them into spells.', weapon: 'Reedglass Rod', skill: 'Tidal Veil', stats: [9, 14, 8, 7, 9, 12, 12, 9] },
  { name: 'Iron Cantor', description: 'A disciplined frontline voice with a heavy, deliberate guard.', weapon: 'Iron Hymnal', skill: 'Steadfast Verse', stats: [13, 10, 13, 12, 8, 8, 11, 7] },
  { name: 'Wayfinder', description: 'An adaptable scout who carries a tool for every rough road.', weapon: 'Wayfinder Spear', skill: 'Trail Sense', stats: [11, 10, 11, 10, 11, 9, 9, 9] },
  { name: 'Ashen Monk', description: 'A close-range adept who turns movement into force.', weapon: 'Cinder Wraps', skill: 'Rising Palm', stats: [11, 9, 12, 9, 13, 8, 10, 8] },
  { name: 'Gravetide Herald', description: 'A solemn medium who listens for truths left beneath the roots.', weapon: 'Gravetide Scepter', skill: 'Waking Echo', stats: [10, 12, 9, 8, 9, 11, 11, 10] },
  { name: 'Starforged', description: 'A heavy-hitting keeper whose craft is tempered by distant light.', weapon: 'Starforged Hammer', skill: 'Meteor Break', stats: [13, 10, 12, 14, 7, 10, 8, 8] },
  { name: 'Briar Witch', description: 'Bends thorn and shadow into close, punishing spells.', weapon: 'Briar Wand', skill: 'Witchbloom', stats: [9, 13, 9, 7, 10, 12, 9, 13] },
  { name: 'Riftbound', description: 'A wanderer changed by the fracture, balanced between force and mystery.', weapon: 'Riftsteel Blade', skill: 'Fracture Step', stats: [11, 11, 10, 10, 10, 10, 9, 10] },
  { name: 'Oathless', description: 'A blank slate with no order behind them and no road already chosen.', weapon: 'Traveler’s Blade', skill: 'Second Wind', stats: [10, 10, 10, 10, 10, 10, 10, 10] },
]

export const attributeNames = ['Vigor', 'Mind', 'Endurance', 'Strength', 'Dexterity', 'Intelligence', 'Faith', 'Arcane']

export const keepsakes = [
  { name: 'Empty Hands', description: 'Start with the class loadout alone.' },
  { name: 'Faded Ember', description: 'Start with 100 additional Ash.' },
  { name: 'Smith’s Token', description: 'Start with 3 additional Ashiron Slivers.' },
  { name: 'Field Remedy', description: 'Start with 2 Sunleaf Salves.' },
]

export const prologuePages = [
  {
    title: 'The Bell With No Tongue',
    speaker: 'Narrator',
    text: 'On the night the world tree split, the royal bells rang without hands to pull them. By dawn, your name had vanished from every book that held it. You wrapped your keepsake in a strip of wool and followed the roots east.',
  },
  {
    title: 'A Light on the Causeway',
    speaker: 'Narrator',
    text: 'Beneath Yggdrasil, even the roads have roots. A hound calls from the hedge, and something larger answers behind the Thorn Gate. Ahead, a lone lantern burns in a shelter built into the tree.',
  },
  {
    title: 'The First Lantern',
    speaker: 'Rook',
    text: 'Come in. Warm your hands. The Bellkeeper bars the gate, and the road beyond it leads to four stolen bells. I have kept the lantern lit this long. The road is yours to walk.',
  },
]

export const menuSections = [
  {
    title: 'CHARACTER',
    icon: 'character',
    items: ['Stats & Attributes', 'Equipment & Armaments', 'Skills & Incantations', 'Inventory', 'Status Effects', 'Leveling & Progression', 'Oaths & Specializations', 'Ranks & Titles'],
  },
  {
    title: 'WORLD',
    icon: 'world',
    items: ['Open World', 'Regions & Travel', 'Quest Journal', 'Story Acts', 'Field Log', 'World Lore', 'Bestiary', 'Elden Ring Name Index'],
  },
  {
    title: 'COMBAT',
    icon: 'combat',
    items: ['Combat Overview', 'World Tiers', 'PvE Expeditions', 'PvP Practice Arena', 'Skill Core', 'Skills & Incantations', 'D20 Rules'],
  },
  {
    title: 'GUILD & PARTY',
    icon: 'guild',
    items: ['Guild Hall', 'Companions', 'Dungeon Finder', 'Guild Contracts', 'Lantern Market', 'Auction House', 'Courier Mail', 'Ash Vault'],
  },
  {
    title: 'ITEMS & EQUIPMENT',
    icon: 'items',
    items: ['Inventory', 'Backpack', 'Field Bag', 'Item Vault', 'Equipment & Armaments', 'Armor Sets', 'Equipment Loadouts'],
  },
  {
    title: 'CRAFTING',
    icon: 'crafting',
    items: ['Crafting Recipes', 'Professions', 'Gathering', 'Materials', 'Weapon Reinforcement', 'Gems & Runes'],
  },
  {
    title: 'GAME SETTINGS',
    icon: 'settings',
    items: ['Difficulty', 'Options', 'Soundtrack', 'Build & Version', 'Save Settings'],
  },
] as const

export const panelDescriptions: Record<string, string> = {
  'Character Profile': 'Your current path through the Shattered Realms.',
  'Stats & Attributes': 'A clear view of your level, core attributes, and combat resources.',
  'Equipment & Armaments': 'Review the weapons, armor, and talismans carried into the wilds.',
  'Skills & Incantations': 'Study the techniques and rites available to your chosen class.',
  'Inventory': 'Supplies, flasks, materials, and the storage places tied to your journey.',
  'Status Effects': 'No active status effects. Rest at a lantern to recover and clear ailments.',
  'Leveling & Progression': 'Spend Ash to grow stronger and prepare for the roads ahead.',
  'Oaths & Specializations': 'Choose an oath to shape the way your character answers the world.',
  'Ranks & Titles': 'Your titles record the promises kept and roads traveled.',
  'Open World': 'Explore the connected paths and hidden places beneath Yggdrasil.',
  'Regions & Travel': 'Ashroot Reach is your current refuge. Other regions remain veiled.',
  'Quest Journal': 'Track the main story, local errands, and discoveries from the field.',
  'Story Acts': 'The Bells of the Nameless begins with twelve acts across the shattered realms.',
  'Field Log': 'Recent discoveries and notes gathered along your path.',
  'World Lore': 'Fragments of old kingdoms, rootways, and the first fracture.',
  'Bestiary': 'Creatures you have encountered, their habits, and their weaknesses.',
  'Elden Ring Name Index': 'An index of names, places, and titles recorded in this realm.',
  'Combat Overview': 'Review battle rules, resources, and available combat actions.',
  'World Tiers': 'Difficulty rises as you travel farther from the first lantern.',
  'PvE Expeditions': 'Take on a guided expedition through a dangerous region.',
  'PvP Practice Arena': 'A practice space for testing builds without risking your journey.',
  'Skill Core': 'Set the active skill core before entering an expedition.',
  'D20 Rules': 'A field guide to checks, turns, and chance-based outcomes.',
  'Guild Hall': 'The First Lantern is your current meeting place and point of return.',
  'Companions': 'Meet the travelers who may join your party.',
  'Dungeon Finder': 'Find an expedition and choose how to approach it.',
  'Guild Contracts': 'Take on local work for Ash and useful field supplies.',
  'Lantern Market': 'Browse provisions and goods offered by the keepers.',
  'Auction House': 'Review wares listed by other travelers.',
  'Courier Mail': 'Messages and deliveries from allies across the realms.',
  'Ash Vault': 'Store currency safely at a lantern keeper’s station.',
  'Backpack': 'Eleven of forty units are currently carried.',
  'Field Bag': 'Two quick slots are reserved for consumables in battle.',
  'Item Vault': 'Store and withdraw supplies and crafting materials.',
  'Armor Sets': 'Mix and match armor pieces or save a complete set.',
  'Equipment Loadouts': 'Save an equipment arrangement for a different encounter.',
  'Crafting Recipes': 'Turn gathered ingredients into useful field equipment.',
  'Professions': 'Develop a craft by practicing at a safe station.',
  'Gathering': 'Collect materials from the living paths and ruined places.',
  'Materials': 'Keep track of gathered ingredients and upgrade components.',
  'Weapon Reinforcement': 'Use Ashiron Slivers to strengthen an armament.',
  'Gems & Runes': 'Socket a rune to adapt an item to the next challenge.',
  'Soundtrack': 'Choose the music that follows your journey.',
  'Build & Version': 'Yggdrasil Chronicles · Build 4 · v0.4.0 · ArkansasIo.',
  'Save Settings': 'Manage save behavior and the current journey slot.',
}
