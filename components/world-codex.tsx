'use client';
import { useState } from 'react';
import { BookOpen,Castle,Skull,Pickaxe,Trophy } from 'lucide-react';
import { ACHIEVEMENTS,ARC_BOSSES,DUNGEONS,PROFESSIONS,WORLD_LORE,type CodexSection } from '@/lib/game/world-content';
const sections:{id:CodexSection;label:string;icon:typeof BookOpen}[]=[{id:'lore',label:'Lore',icon:BookOpen},{id:'dungeons',label:'Dungeons',icon:Castle},{id:'bosses',label:'Arc bosses',icon:Skull},{id:'professions',label:'Professions',icon:Pickaxe},{id:'achievements',label:'Achievements',icon:Trophy}];
export function WorldCodex(){
 const [section,setSection]=useState<CodexSection>('lore');
 return <div className="codex"><p className="chapter-kicker">The archivist’s collection</p><h2>Chronicle Codex</h2><p className="codex-intro">Records of the realms, their forgotten powers and the trials that await beyond the roots.</p>
 <nav className="codex-tabs">{sections.map(s=><button key={s.id} className={section===s.id?'active':''} onClick={()=>setSection(s.id)}><s.icon size={14}/>{s.label}</button>)}</nav>
 {section==='lore'&&<div className="codex-grid">{WORLD_LORE.map(x=><article className="codex-card" key={x.title}><small>{x.region}</small><h3>{x.title}</h3><p>{x.text}</p></article>)}</div>}
 {section==='dungeons'&&<div className="codex-grid">{DUNGEONS.map(d=><article className="codex-card" key={d.id}><small>{d.realm} · Recommended level {d.level}</small><h3>{d.name}</h3><p>{d.description}</p><div className="codex-detail"><b>Party</b><span>{d.size}</span><b>Final guardian</b><span>{d.boss}</span><b>Encounter mechanic</b><span>{d.mechanic}</span><b>Notable rewards</b><span>{d.reward}</span></div></article>)}</div>}
 {section==='bosses'&&<div className="codex-grid">{ARC_BOSSES.map(b=><article className="codex-card boss-card" key={b.name}><small>{b.realm} · Level {b.level} · {b.threat}</small><h3>{b.name}</h3><p>{b.lore}</p></article>)}</div>}
 {section==='professions'&&<><p className="codex-intro">Three gathering disciplines and eight crafting disciplines form the realm-wide trade network.</p><div className="profession-grid">{PROFESSIONS.map(p=><article className="profession-card" key={p.name}><small>{p.type}</small><strong>{p.name}</strong><p>{p.description}</p></article>)}</div></>}
 {section==='achievements'&&<div className="codex-grid">{ACHIEVEMENTS.map(a=><article className="codex-card achievement-card" key={a.name}><Trophy size={17}/><h3>{a.name}</h3><p>{a.condition}</p><small>Reward: {a.reward}</small></article>)}</div>}
 </div>;
}
