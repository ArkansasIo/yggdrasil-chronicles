import { ENEMIES, ITEMS, STARTING_QUESTS, enemyById } from './data';
import type { GameAction, GameState, Player } from './types';
export const SAVE_KEY = 'yggdrasil-chronicles-save-v1';
export function createNewGame(name='Wayfarer', character?: GameState['character']): GameState {
 const player:Player={name:name.trim().slice(0,20)||'Wayfarer',level:1,xp:0,health:100,maxHealth:100,mana:60,maxMana:60,gold:25,attributes:{might:8,agility:8,vitality:10,intellect:7,spirit:7},inventory:[ITEMS[0],ITEMS[1],ITEMS[2]],equipment:{weapon:ITEMS[0],chest:ITEMS[2]},quests:STARTING_QUESTS.map(q=>({...q})),defeated:[]};
 return {version:1,player,...(character ? { character } : {}),currentRealm:'verdant',currentRegion:'rootfall',activeEnemy:null,log:['Your journey begins beneath the World Tree.']};
}
export function xpToNextLevel(level:number):number { return Math.floor(100*Math.pow(level,1.35)); }
function log(state:GameState,message:string):GameState { return {...state,log:[message,...state.log].slice(0,30)}; }
export function spawnEnemy(state:GameState,id?:string):GameState {
 const pools:Record<string,string[]>={rootfall:['mossling','thornwolf'],hollow:['thornwolf','barkguard'],moonwell:['gloommoth','rootbound'],cinder:['ashwraith','emberknight','slagbeetle'],glassfall:['slagbeetle','cinderdrake'],glacier:['icewisp','rimegiant'],skald:['rimegiant','frostfang'],tidegrave:['drowned','coralwitch'],abyssal:['drowned','coralwitch'],shardsteppe:['starfallen','voidmanta'],observatory:['starfallen','voidmanta']};const candidates=pools[state.currentRegion]??['mossling','thornwolf'];
 const enemy=enemyById(id??candidates[Math.floor(Math.random()*candidates.length)]);
 return enemy?log({...state,activeEnemy:{...enemy}},'A '+enemy.name+' emerges from the shadows.'):state;
}
function awardXp(state:GameState,amount:number):GameState {
 let player={...state.player,xp:state.player.xp+amount}; let messages=state.log;
 while(player.xp>=xpToNextLevel(player.level)){const next=player.level+1;player={...player,xp:player.xp-xpToNextLevel(player.level),level:next,maxHealth:player.maxHealth+12,maxMana:player.maxMana+6,health:player.maxHealth+12,mana:player.maxMana+6,attributes:{...player.attributes,might:player.attributes.might+1,vitality:player.attributes.vitality+1}};messages=['Level up! You are now level '+next+'.',...messages];}
 return {...state,player,log:messages.slice(0,30)};
}
export function reduceGame(state:GameState,action:GameAction):GameState {
 switch(action.type){
 case 'restore-save': return action.state;
 case 'spawn-enemy': return spawnEnemy(state);
 case 'claim-quest': return rewardQuest(state,action.questId);
 case 'damage-player': return log({...state,player:{...state.player,health:Math.max(0,state.player.health-Math.max(0,action.amount))}},'You take '+action.amount+' damage.');
 case 'damage-enemy': {
  if(!state.activeEnemy)return state; const hp=Math.max(0,state.activeEnemy.health-Math.max(0,action.amount));
  if(hp>0)return {...state,activeEnemy:{...state.activeEnemy,health:hp}};
  const enemy=state.activeEnemy;let next:GameState={...state,activeEnemy:null,player:{...state.player,gold:state.player.gold+enemy.gold,defeated:[...state.player.defeated,enemy.id],quests:state.player.quests.map(q=>{const match=enemy.id===q.targetEnemyId;const progress=match?Math.min(q.required,q.progress+1):q.progress;return {...q,progress,completed:progress>=q.required};})}};
  next=awardXp(next,enemy.xp);return log(next,'Victory over '+enemy.name+'! +'+enemy.xp+' XP, +'+enemy.gold+' gold.');
 }
 case 'use-potion': return state.player.gold<10||state.player.health===state.player.maxHealth?log(state,'A healing draught costs 10 gold and is only useful when wounded.'):log({...state,player:{...state.player,health:Math.min(state.player.maxHealth,state.player.health+45),gold:state.player.gold-10}},'You recover 45 health.');
 case 'equip-item': {const item=state.player.inventory.find(i=>i.id===action.itemId);return item?log({...state,player:{...state.player,equipment:{...state.player.equipment,[item.slot]:item}}},item.name+' equipped.'):state;}
 case 'travel': return log({...state,currentRealm:action.realmId,currentRegion:action.regionId,activeEnemy:null},'You travel to '+action.regionId.replaceAll('-',' ')+'.');
 case 'rest': return log({...state,activeEnemy:null,player:{...state.player,health:state.player.maxHealth,mana:state.player.maxMana}},'You rest at the waystone. Health and mana restored.');
 }
}
export function rewardQuest(state:GameState,id:string):GameState {
 const q=state.player.quests.find(entry=>entry.id===id);if(!q||!q.completed||q.id.startsWith('claimed-'))return state;
 let next=awardXp(state,q.rewardXp);next={...next,player:{...next.player,gold:next.player.gold+q.rewardGold,quests:next.player.quests.map(entry=>entry.id===id?{...entry,id:'claimed-'+entry.id}:entry)}};return log(next,'Quest reward claimed: +'+q.rewardXp+' XP and +'+q.rewardGold+' gold.');
}
