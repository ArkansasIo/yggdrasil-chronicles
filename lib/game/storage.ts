import { SAVE_KEY } from './engine';
import type { GameState } from './types';
export function loadGame():GameState|null { if(typeof window==='undefined')return null;try{const raw=window.localStorage.getItem(SAVE_KEY);if(!raw)return null;const data=JSON.parse(raw) as GameState;if(data.version!==1||!data.player||!Array.isArray(data.player.inventory))return null;return data;}catch{return null;} }
export function saveGame(state:GameState):boolean { if(typeof window==='undefined')return false;try{window.localStorage.setItem(SAVE_KEY,JSON.stringify(state));return true;}catch{return false;} }
export function deleteSave():void { if(typeof window!=='undefined')window.localStorage.removeItem(SAVE_KEY); }
