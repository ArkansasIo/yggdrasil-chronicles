export type CodexSection='lore'|'dungeons'|'bosses'|'professions'|'achievements';
export const WORLD_LORE=[
 {title:'The World Tree',region:'The Verdant Reach',text:'Yggdrasil is older than the first calendar. Its roots cross the borders between realms, carrying memory, magic and the names of those who came before.'},
 {title:'The First Fracture',region:'Rootfall Glade',text:'A star struck the crown of the World Tree. The impact split the old paths and scattered luminous seeds across the five known realms.'},
 {title:'The Ember Compact',region:'The Ashen Expanse',text:'The cinder clans once guarded the furnaces beneath the mountains. Their oath broke when the Ashen Wraiths learned to wear the faces of the dead.'},
 {title:'The Crown Beneath Ice',region:'The Frostbound Crown',text:'Skaldheim was sealed beneath a glacier by its own queen. The aurora above the pass is said to be the memory of her final spell.'},
 {title:'The Drowned Oath',region:'The Drowned Kingdom',text:'The kingdom sank rather than surrender its archive to the deep. Its oathkeepers still patrol halls where the bells ring without hands.'},
 {title:'The Last Observatory',region:'The Astral Wastes',text:'Astronomers mapped a constellation that did not belong to the sky. When it fell, the observatory became a beacon for things between worlds.'}
];
export const DUNGEONS=[
 {id:'verdant-vault',name:'Vault of the First Root',realm:'The Verdant Reach',level:'5+',size:'Solo / 3 adventurers',boss:'Thorn-Crowned Matriarch',mechanic:'Break the root tendrils before they heal the guardian.',reward:'Moonsteel Edge · Rootwarden sigil',description:'A living vault grown around the first seedling of Yggdrasil.'},
 {id:'cinderworks',name:'The Cinderworks',realm:'The Ashen Expanse',level:'15+',size:'3 adventurers',boss:'Forgemaster Kharvox',mechanic:'Move out of the molten runes and interrupt the furnace pulse.',reward:'Ashforged Cuirass · Embercore',description:'An abandoned forge complex now run by an iron-bound warlord.'},
 {id:'skaldcrypt',name:'Crypt of the Last Jarl',realm:'The Frostbound Crown',level:'25+',size:'3–5 adventurers',boss:'Jarl Veyr the Unbroken',mechanic:'Shelter behind rune pillars when the aurora lance descends.',reward:'Frostglass Crown · Rimeguard Buckler',description:'A royal tomb frozen in the instant its king refused to die.'},
 {id:'tidearchive',name:'Archive of Sunken Names',realm:'The Drowned Kingdom',level:'35+',size:'5 adventurers',boss:'Queen Thalassa, the Unmoored',mechanic:'Rotate the tide seals to lower the arena flood level.',reward:'Tidecaller Pearl · Drowned oath relic',description:'A submerged library whose books remember every reader.'},
 {id:'astral-spire',name:'The Shattered Observatory',realm:'The Astral Wastes',level:'45+',size:'5 adventurers',boss:'The Unwritten Constellation',mechanic:'Align the star lenses before the void collapse completes.',reward:'Astral Longblade · Voidwoven Mantle',description:'A tower caught between the moment a star fell and the moment it should have landed.'}
];
export const ARC_BOSSES=[
 {name:'Malverax, Root-Eater',realm:'Verdant Reach',level:10,threat:'World threat',lore:'A colossal blight that feeds on the oldest roots.'},
 {name:'Kharvox the Furnace King',realm:'Ashen Expanse',level:20,threat:'World threat',lore:'The first smith to bind a fire spirit into living armor.'},
 {name:'Skadi, Winter’s Silence',realm:'Frostbound Crown',level:30,threat:'World threat',lore:'A forgotten guardian whose footsteps stop the snowfall.'},
 {name:'Thalassa, Queen Below',realm:'Drowned Kingdom',level:40,threat:'World threat',lore:'The last sovereign of the sunken court.'},
 {name:'The Unwritten Star',realm:'Astral Wastes',level:50,threat:'World threat',lore:'A celestial intelligence that erases the names of its victims.'}
];
export const PROFESSIONS=[
 {name:'Herbalism',type:'Gathering',description:'Gather medicinal leaves, rare blooms and spirit herbs.'},
 {name:'Mining',type:'Gathering',description:'Extract ore, crystal and star-metal from mineral veins.'},
 {name:'Skinning',type:'Gathering',description:'Recover hides, scales and monster components.'},
 {name:'Blacksmithing',type:'Crafting',description:'Forge weapons, plate armor and defensive fittings.'},
 {name:'Armorsmithing',type:'Crafting',description:'Create protective gear for every armor slot.'},
 {name:'Weaponsmithing',type:'Crafting',description:'Craft blades, axes, bows and focus weapons.'},
 {name:'Alchemy',type:'Crafting',description:'Brew healing draughts, tonics and elemental elixirs.'},
 {name:'Runecraft',type:'Crafting',description:'Inscription of runes that alter equipment properties.'},
 {name:'Jewelcrafting',type:'Crafting',description:'Cut gems and set them into relics and jewelry.'},
 {name:'Cooking',type:'Crafting',description:'Prepare meals that grant temporary combat bonuses.'},
 {name:'Enchanting',type:'Crafting',description:'Disenchant gear and bind magical effects to items.'}
];
export const ACHIEVEMENTS=[
 {name:'First Blood',condition:'Defeat your first enemy.',reward:'10 gold'},
 {name:'Rootbound No More',condition:'Complete Among the First Roots.',reward:'Rootwarden title'},
 {name:'Packbreaker',condition:'Defeat 25 Thorn Wolves.',reward:'Packbreaker title'},
 {name:'Relic Seeker',condition:'Collect 10 rare or better items.',reward:'Relic hunter title'},
 {name:'Delver',condition:'Complete your first dungeon.',reward:'Delver title'},
 {name:'The Long Road',condition:'Reach level 25.',reward:'Wayfarer banner'},
 {name:'Worldwalker',condition:'Discover all five realms.',reward:'Worldwalker title'},
 {name:'Starforged',condition:'Defeat The Unwritten Star.',reward:'Astral Longblade appearance'}
];
