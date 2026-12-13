import type { Enemy, Item, Quest } from './types';
export const REALMS = [
 { id:'verdant',name:'The Verdant Reach',description:'Ancient forests shelter the first roots of the World Tree.',level:'1–10',regions:[{id:'rootfall',name:'Rootfall Glade',danger:'Safe'},{id:'hollow',name:'The Hollow March',danger:'Dangerous'}]},
 { id:'ashen',name:'The Ashen Expanse',description:'A scorched frontier where fallen stars still burn.',level:'10–20',regions:[{id:'cinder',name:'Cinder Fields',danger:'Dangerous'}]},
 { id:'frost',name:'The Frostbound Crown',description:'Glaciers and forgotten halls beneath an endless aurora.',level:'20–30',regions:[{id:'glacier',name:'Glass Glacier',danger:'Deadly'}]}
] as const;
export const ENEMIES: Enemy[] = [
 {id:'mossling',name:'Mossling',level:1,health:34,attack:4,xp:12,gold:3},
 {id:'thornwolf',name:'Thorn Wolf',level:2,health:48,attack:6,xp:18,gold:5},
 {id:'barkguard',name:'Hollow Barkguard',level:4,health:86,attack:9,xp:30,gold:9},
 {id:'ashwraith',name:'Ashen Wraith',level:11,health:180,attack:18,xp:90,gold:22},
 {id:'emberknight',name:'Ember Knight',level:14,health:260,attack:24,xp:130,gold:35},
 {id:'icewisp',name:'Glacier Wisp',level:21,health:430,attack:35,xp:220,gold:58},
 {id:'rimegiant',name:'Rime Giant',level:25,health:720,attack:52,xp:360,gold:95}
];
export const ITEMS: Item[] = [
 {id:'rootwood-sword',name:'Rootwood Blade',slot:'weapon',rarity:'common',level:1,power:4,description:'A blade carved from fallen world-tree wood.'},
 {id:'warden-helm',name:'Warden’s Circlet',slot:'head',rarity:'uncommon',level:2,power:2,description:'A leaf-work circlet worn by glade wardens.'},
 {id:'barkweave',name:'Barkweave Mantle',slot:'chest',rarity:'common',level:1,power:3,description:'Layered bark and linen offer modest protection.'},
 {id:'seed-of-dawn',name:'Seed of Dawn',slot:'relic',rarity:'rare',level:5,power:7,description:'A warm seed carrying a fragment of the first light.'}
];
export const STARTING_QUESTS: Quest[] = [
 {id:'first-roots',title:'Among the First Roots',description:'Learn to survive in the Verdant Reach.',objective:'Defeat Mosslings',progress:0,required:2,rewardXp:35,rewardGold:12,completed:false},
 {id:'wolf-trouble',title:'A Howl in the Glade',description:'Thin the thorn-wolf packs near Rootfall.',objective:'Defeat Thorn Wolves',progress:0,required:3,rewardXp:55,rewardGold:20,completed:false}
];
export function enemyById(id:string): Enemy | undefined { return ENEMIES.find((enemy)=>enemy.id===id); }
