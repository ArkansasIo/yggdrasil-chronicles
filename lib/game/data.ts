import type { Enemy, Item, Quest } from './types';

export const REALMS = [
 { id:'verdant',name:'The Verdant Reach',description:'Ancient forests shelter the first roots of the World Tree.',level:'1–10',regions:[{id:'rootfall',name:'Rootfall Glade',danger:'Safe'},{id:'hollow',name:'The Hollow March',danger:'Dangerous'},{id:'moonwell',name:'Moonwell Thicket',danger:'Dangerous'}]},
 { id:'ashen',name:'The Ashen Expanse',description:'A scorched frontier where fallen stars still burn beneath a copper sky.',level:'10–20',regions:[{id:'cinder',name:'Cinder Fields',danger:'Dangerous'},{id:'glassfall',name:'Glassfall Basin',danger:'Deadly'}]},
 { id:'frost',name:'The Frostbound Crown',description:'Glaciers and forgotten halls beneath an endless aurora.',level:'20–30',regions:[{id:'glacier',name:'Glass Glacier',danger:'Deadly'},{id:'skald',name:'Skaldheim Pass',danger:'Deadly'}]},
 { id:'drowned',name:'The Drowned Kingdom',description:'A sunken empire of drowned bells, coral palaces and restless oath-keepers.',level:'30–40',regions:[{id:'tidegrave',name:'Tidegrave Coast',danger:'Deadly'},{id:'abyssal',name:'The Abyssal Archive',danger:'Extreme'}]},
 { id:'starfall',name:'The Astral Wastes',description:'A broken celestial frontier where constellations have fallen into the earth.',level:'40–50',regions:[{id:'shardsteppe',name:'Shardglass Steppe',danger:'Extreme'},{id:'observatory',name:'The Last Observatory',danger:'Extreme'}]}
] as const;

export const ENEMIES: Enemy[] = [
 {id:'mossling',name:'Mossling',level:1,health:34,attack:4,xp:12,gold:3},
 {id:'thornwolf',name:'Thorn Wolf',level:2,health:48,attack:6,xp:18,gold:5},
 {id:'barkguard',name:'Hollow Barkguard',level:4,health:86,attack:9,xp:30,gold:9},
 {id:'gloommoth',name:'Gloomwing Moth',level:5,health:105,attack:11,xp:38,gold:12},
 {id:'rootbound',name:'Rootbound Sentinel',level:8,health:155,attack:15,xp:55,gold:16},
 {id:'ashwraith',name:'Ashen Wraith',level:11,health:180,attack:18,xp:90,gold:22},
 {id:'emberknight',name:'Ember Knight',level:14,health:260,attack:24,xp:130,gold:35},
 {id:'slagbeetle',name:'Slagback Beetle',level:16,health:310,attack:27,xp:155,gold:39},
 {id:'cinderdrake',name:'Cinder Drake',level:19,health:390,attack:32,xp:190,gold:48},
 {id:'icewisp',name:'Glacier Wisp',level:21,health:430,attack:35,xp:220,gold:58},
 {id:'rimegiant',name:'Rime Giant',level:25,health:720,attack:52,xp:360,gold:95},
 {id:'frostfang',name:'Frostfang Stalker',level:28,health:610,attack:47,xp:315,gold:82},
 {id:'drowned',name:'Drowned Oathkeeper',level:33,health:880,attack:62,xp:440,gold:115},
 {id:'coralwitch',name:'Coral Witch',level:37,health:1020,attack:74,xp:520,gold:138},
 {id:'starfallen',name:'Starfallen Herald',level:43,health:1450,attack:95,xp:720,gold:190},
 {id:'voidmanta',name:'Voidglass Manta',level:48,health:1800,attack:112,xp:900,gold:240}
];

export const ITEMS: Item[] = [
 {id:'rootwood-sword',name:'Rootwood Blade',slot:'weapon',rarity:'common',level:1,power:4,description:'A blade carved from fallen world-tree wood.'},
 {id:'warden-helm',name:'Warden’s Circlet',slot:'head',rarity:'uncommon',level:2,power:2,description:'A leaf-work circlet worn by glade wardens.'},
 {id:'barkweave',name:'Barkweave Mantle',slot:'chest',rarity:'common',level:1,power:3,description:'Layered bark and linen offer modest protection.'},
 {id:'seed-of-dawn',name:'Seed of Dawn',slot:'relic',rarity:'rare',level:5,power:7,description:'A warm seed carrying a fragment of the first light.'},
 {id:'moonsteel-edge',name:'Moonsteel Edge',slot:'weapon',rarity:'rare',level:8,power:13,description:'A silvered sword that hums beneath moonlight.'},
 {id:'ashforged-plate',name:'Ashforged Cuirass',slot:'chest',rarity:'epic',level:15,power:21,description:'Black plate quenched in the heart of a cinder storm.'},
 {id:'drakebone-greaves',name:'Drakebone Greaves',slot:'legs',rarity:'rare',level:18,power:16,description:'Lightweight greaves reinforced with volcanic bone.'},
 {id:'frostglass-crown',name:'Frostglass Crown',slot:'head',rarity:'epic',level:24,power:29,description:'A crown of living ice that never melts.'},
 {id:'rimeguard-shield',name:'Rimeguard Buckler',slot:'hands',rarity:'rare',level:27,power:24,description:'A shield etched with the runes of Skaldheim.'},
 {id:'tidecaller-relic',name:'Tidecaller Pearl',slot:'relic',rarity:'epic',level:35,power:38,description:'A pearl holding the last breath of a drowned queen.'},
 {id:'astral-longblade',name:'Astral Longblade',slot:'weapon',rarity:'legendary',level:45,power:62,description:'A fallen star forged into a blade of pale fire.'},
 {id:'voidwoven-mantle',name:'Voidwoven Mantle',slot:'chest',rarity:'legendary',level:48,power:58,description:'Cloth spun from the dark between constellations.'}
];

export const STARTING_QUESTS: Quest[] = [
 {id:'first-roots',title:'Among the First Roots',description:'Learn to survive in the Verdant Reach.',objective:'Defeat Mosslings',targetEnemyId:'mossling',progress:0,required:2,rewardXp:35,rewardGold:12,completed:false},
 {id:'wolf-trouble',title:'A Howl in the Glade',description:'Thin the thorn-wolf packs near Rootfall.',objective:'Defeat Thorn Wolves',targetEnemyId:'thornwolf',progress:0,required:3,rewardXp:55,rewardGold:20,completed:false},
 {id:'moths-at-dusk',title:'Wings in the Dark',description:'Clear the Moonwell Thicket of gloomwing moths.',objective:'Defeat Gloomwing Moths',targetEnemyId:'gloommoth',progress:0,required:4,rewardXp:95,rewardGold:34,completed:false},
 {id:'embers-awake',title:'The Cinderwake',description:'Disrupt the ember patrols in the Ashen Expanse.',objective:'Defeat Ember Knights',targetEnemyId:'emberknight',progress:0,required:3,rewardXp:260,rewardGold:80,completed:false},
 {id:'cold-shoulder',title:'A Crown of Rime',description:'Hunt the frostfang stalkers along Skaldheim Pass.',objective:'Defeat Frostfang Stalkers',targetEnemyId:'frostfang',progress:0,required:3,rewardXp:520,rewardGold:150,completed:false},
 {id:'sunken-oaths',title:'The Drowned Promise',description:'Silence the oathkeepers haunting Tidegrave.',objective:'Defeat Drowned Oathkeepers',targetEnemyId:'drowned',progress:0,required:4,rewardXp:850,rewardGold:240,completed:false},
 {id:'starfall-signal',title:'A Signal Beyond',description:'Find the source of the strange lights in the Astral Wastes.',objective:'Defeat Starfallen Heralds',targetEnemyId:'starfallen',progress:0,required:2,rewardXp:1300,rewardGold:400,completed:false}
];
export function enemyById(id:string): Enemy | undefined { return ENEMIES.find((enemy)=>enemy.id===id); }
