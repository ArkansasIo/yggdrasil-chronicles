'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Backpack,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  CircleUserRound,
  Compass,
  Flame,
  Globe2,
  Hammer,
  Heart,
  Map,
  LockKeyhole,
  Save,
  Settings,
  Shield,
  Sparkles,
  UsersRound,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { attributeNames, classes, menuSections, panelDescriptions, type CharacterProfile } from '@/lib/yggdrasil-data'

type Props = {
  profile: CharacterProfile
  hasSave: boolean
  onSave: () => void
  difficulty: string
  onDifficultyChange: (difficulty: string) => void
  autoSave: boolean
  onAutoSaveChange: (autoSave: boolean) => void
  onTitleMenu: () => void
  onVenture: () => void
}

type ActivePanel = { title: string; category: string } | null

const sectionIcons: Record<string, LucideIcon> = {
  character: CircleUserRound,
  world: Globe2,
  combat: Flame,
  guild: UsersRound,
  items: Backpack,
  crafting: Hammer,
  settings: Settings,
}

const quickLinks = [
  { title: 'Quests', icon: BookOpen, panel: 'Quest Journal', category: 'WORLD' },
  { title: 'Gear', icon: Shield, panel: 'Equipment & Armaments', category: 'CHARACTER' },
  { title: 'Finder', icon: Compass, panel: 'Dungeon Finder', category: 'GUILD & PARTY' },
  { title: 'Guild', icon: UsersRound, panel: 'Guild Hall', category: 'GUILD & PARTY' },
  { title: 'Log', icon: Map, panel: 'Field Log', category: 'WORLD' },
]

const worldRegions = [
  { name: 'Ashroot Reach', note: 'The First Lantern · Safe refuge', status: 'Open' },
  { name: 'Whispering Wilds', note: 'Old growth · Gathering path', status: 'Open' },
  { name: 'Thorn Gate', note: 'The Bellkeeper waits beyond', status: 'Veiled' },
]

const loreFragments = [
  { title: 'The First Fracture', text: 'When Yggdrasil split, its roots held the kingdoms together, but the four royal bells vanished. Without their song, names began to loosen from memory.' },
  { title: 'The Four Stolen Bells', text: 'Each bell once kept a promise between the living world and the roots beneath it. Their silence now travels farther than any echo.' },
  { title: 'Rootways of the Old Kingdoms', text: 'The old roads were grown, not laid. Lanterns mark the places where a traveler can still ask the roots for shelter.' },
]

const genericRows: Record<string, string[]> = {
  'Stats & Attributes': ['Vigor 10', 'Mind 12', 'Endurance 9', 'Strength 7', 'Dexterity 8', 'Intelligence 13', 'Faith 7', 'Arcane 7'],
  'Equipment & Armaments': ['Lantern Staff · Right hand', 'Wayfarer’s Buckler · Left hand', 'Ashroot Mantle · Armor', 'Lantern Spark · Skill'],
  'Skills & Incantations': ['Lantern Spark · Ready', 'Cinder Prayer · Learned', 'Quickstep · Locked'],
  'Status Effects': ['No active status effects', 'Rest at a lantern to recover'],
  'Leveling & Progression': ['Level 1 · 0 / 250 Ash', 'Unspent attributes · 0', 'Next milestone · Reach the Thorn Gate'],
  'Oaths & Specializations': ['Current oath · Unsworn', 'Available path · First Lantern', 'Specialization · Not selected'],
  'Ranks & Titles': ['First Lantern · Current title', 'The Unnamed · Origin title', 'Bells recovered · 0 / 4'],
  'Open World': ['Ashroot Reach · Current refuge', 'Whispering Wilds · Discovered', 'Thorn Gate · Path ahead'],
  'Regions & Travel': ['Ashroot Reach · Open', 'Whispering Wilds · Discovered', 'Thorn Gate · Veiled'],
  'Story Acts': ['The Bells of the Nameless · 0 / 12 acts', 'A Stone for Rook · Side quest', 'The First Fracture · Prologue'],
  'Field Log': ['Arrived at Ashroot Reach', 'Met Rook at the First Lantern', 'The Thorn Gate is barred'],
  'World Lore': ['The First Fracture', 'The Four Stolen Bells', 'Rootways of the old kingdoms'],
  'Bestiary': ['No creatures recorded yet', 'Study an enemy after an encounter'],
  'Elden Ring Name Index': ['Ashroot Reach', 'Bellkeeper', 'First Lantern', 'Thorn Gate'],
  'Combat Overview': ['Turn order · Speed and initiative', 'Guard · Reduce incoming harm', 'Resolve · Use skills and incantations'],
  'World Tiers': ['Tier I · Ashroot Reach', 'Tier II · Thorn Gate', 'Tier III · The Shattered Crown'],
  'PvE Expeditions': ['Ashroot Causeway · Recommended', 'Hollow Orchard · Locked', 'The Bellkeeper’s Road · Locked'],
  'PvP Practice Arena': ['Practice duel · Available', 'Friendly spar · No rewards', 'Ranked trials · Unlock after the first bell'],
  'Skill Core': ['Current core · Lantern Spark', 'Secondary slot · Empty', 'Configure before an expedition'],
  'D20 Rules': ['Checks use a twenty-sided die', 'Attributes add to relevant checks', 'Critical outcomes shift the encounter'],
  'Guild Hall': ['The First Lantern · Your hall', 'Rook · Keeper', 'Contracts available · 2'],
  'Companions': ['Rook · Guide', 'No companions recruited', 'Meet travelers on the road'],
  'Dungeon Finder': ['Ashroot Causeway · Solo or party', 'Matchmaking · Available', 'Private expedition · Available'],
  'Guild Contracts': ['A Stone for Rook · Gather materials', 'Lantern Oil · Bring 3 flasks', 'Reward · Ash and provisions'],
  'Lantern Market': ['Sunleaf Salve · 25 Ash', 'Ashiron Sliver · 40 Ash', 'Lantern Oil · 15 Ash'],
  'Auction House': ['Browse recent listings', 'No active bids', 'Trade unlocks after the first expedition'],
  'Courier Mail': ['No new messages', 'Rook · Welcome to Ashroot Reach'],
  'Ash Vault': ['140 Ash available', 'Vault balance · 0 Ash', 'Deposit or withdraw at the First Lantern'],
  'Backpack': ['Carried weight · 11 / 40 units', 'Red Lantern Flask ×3', 'Blue Lantern Flask ×2'],
  'Field Bag': ['Quick slot 1 · Red Lantern Flask', 'Quick slot 2 · Blue Lantern Flask', 'Usable during battle'],
  'Item Vault': ['Stored materials · 0', 'Ashiron Sliver · 0', 'Sunleaf · 0'],
  'Armor Sets': ['Ashroot Mantle · Equipped', 'Thornwalker Wraps · Not owned', 'Save a complete set as a loadout'],
  'Equipment Loadouts': ['Wayfarer · Current', 'Expedition · Empty', 'Create a loadout from your equipment'],
  'Crafting Recipes': ['Sunleaf Salve · 2 Sunleaf', 'Hearthstone · 1 Ashiron Sliver', 'Lantern Oil · 1 Resin'],
  'Professions': ['Fieldcraft · Novice', 'Smithing · Novice', 'Herbalism · Novice'],
  'Gathering': ['Sunleaf · Found in the wilds', 'Ashiron · Found near old roads', 'Resin · Harvest from root-bark'],
  'Materials': ['Sunleaf · 0', 'Ashiron Sliver · 0', 'Root Resin · 0'],
  'Weapon Reinforcement': ['Lantern Staff · +0', 'Ashiron Slivers · 0 / 1', 'Visit a smith to reinforce'],
  'Gems & Runes': ['Rune slots · 1', 'No runes equipped', 'Find a rune in an expedition'],
  'Soundtrack': ['Ashroot at Dusk · Playing', 'The Thorn Gate · Locked', 'Mute sound from the title bar'],
  'Build & Version': ['Build 4 · v0.4.0', 'Rootlight Engine', 'ArkansasIo'],
  'Save Settings': ['Auto-save · On', 'Current slot · I', 'Save before leaving the realm'],
}

export function YggdrasilDashboard({ profile, hasSave, onSave, difficulty, onDifficultyChange, autoSave, onAutoSaveChange, onTitleMenu, onVenture }: Props) {
  const [expandedSection, setExpandedSection] = useState<string | null>(null)
  const [panel, setPanel] = useState<ActivePanel>(null)
  const [saveNotice, setSaveNotice] = useState('')
  const [soundOn, setSoundOn] = useState(true)
  const [textSize, setTextSize] = useState('Standard')
  const [ash, setAsh] = useState(140)
  const [materials, setMaterials] = useState({ Sunleaf: 0, 'Ashiron Sliver': 0, 'Root Resin': 0 })
  const [supplies, setSupplies] = useState({ 'Sunleaf Salve': 0, 'Hearthstone': 0, 'Lantern Oil': 0, 'Red Lantern Flask': 3, 'Blue Lantern Flask': 2 })
  const [level, setLevel] = useState(1)
  const [attributePoints, setAttributePoints] = useState(0)
  const [stats, setStats] = useState<number[]>(() => [...(classes.find(item => item.name === profile.className) ?? classes[0]).stats])
  const [activityNotice, setActivityNotice] = useState('')
  const [currentRegion, setCurrentRegion] = useState('Ashroot Reach')
  const [stoneForRookComplete, setStoneForRookComplete] = useState(false)

  const collectMaterial = (material: keyof typeof materials) => {
    setMaterials(current => ({ ...current, [material]: current[material] + 1 }))
    setActivityNotice(`${material} added to your materials.`)
  }

  const craftSupply = (recipe: 'Sunleaf Salve' | 'Hearthstone' | 'Lantern Oil') => {
    const ingredient = recipe === 'Sunleaf Salve' ? 'Sunleaf' : recipe === 'Hearthstone' ? 'Ashiron Sliver' : 'Root Resin'
    if (materials[ingredient] < (recipe === 'Sunleaf Salve' ? 2 : 1)) return
    setMaterials(current => ({ ...current, [ingredient]: current[ingredient] - (recipe === 'Sunleaf Salve' ? 2 : 1) }))
    setSupplies(current => ({ ...current, [recipe]: current[recipe] + 1 }))
    setActivityNotice(`${recipe} crafted and added to your backpack.`)
  }

  const purchaseSupply = (item: 'Sunleaf Salve' | 'Ashiron Sliver' | 'Lantern Oil', price: number) => {
    if (ash < price) return
    setAsh(current => current - price)
    if (item === 'Ashiron Sliver') {
      setMaterials(current => ({ ...current, 'Ashiron Sliver': current['Ashiron Sliver'] + 1 }))
    } else {
      setSupplies(current => ({ ...current, [item]: current[item] + 1 }))
    }
    setActivityNotice(`${item} purchased for ${price} Ash.`)
  }

  const useSupply = (item: 'Sunleaf Salve' | 'Red Lantern Flask' | 'Blue Lantern Flask') => {
    if (supplies[item] < 1) return
    setSupplies(current => ({ ...current, [item]: current[item] - 1 }))
    setActivityNotice(`${item} used. Your supplies have been updated.`)
  }

  const deliverHearthstone = () => {
    if (supplies.Hearthstone < 1 || stoneForRookComplete) return
    setSupplies(current => ({ ...current, Hearthstone: current.Hearthstone - 1 }))
    setAsh(current => current + 40)
    setStoneForRookComplete(true)
    setActivityNotice('Hearthstone delivered to Rook. 40 Ash added to your purse.')
  }

  const travelToRegion = (region: string) => {
    setCurrentRegion(region)
    setActivityNotice(`Route set: ${region}. The First Lantern remains your safe return.`)
  }

  useEffect(() => {
    if (!panel) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPanel(null)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [panel])

  const openPanel = (title: string, category: string) => setPanel({ title, category })
  const handleSave = () => {
    onSave()
    setSaveNotice('Journey saved to slot I.')
  }
  const activeDescription = panel ? panelDescriptions[panel.title] ?? 'Review the details and choices available for this part of your journey.' : ''

  return (
    <main className="hub-shell">
      <header className="hub-heading">
        <button className="hub-title-button" onClick={onTitleMenu} aria-label="Return to title menu">YGGDRASIL<br />CHRONICLES</button>
        <p>THE SHATTERED REALMS</p>
      </header>

      <button className="hub-character-card" onClick={() => openPanel('Character Profile', 'CHARACTER')}>
        <Image src="/yggdrasil-chronicles/aelborn-portrait.png" alt="Character portrait" width={52} height={56} />
        <span className="level-badge">{level}</span>
        <span className="hub-character-copy"><strong>{profile.name || 'The Unnamed'}</strong><small>{profile.race} · {profile.className}</small></span>
        <ChevronRight size={19} aria-hidden="true" />
      </button>

      <section className="resource-bars" aria-label="Character resources">
        <div className="resource-row"><Heart size={14} aria-hidden="true" /><span className="resource-track"><span style={{ width: '100%' }} /></span><strong>119/119</strong></div>
        <div className="resource-row"><Sparkles size={14} aria-hidden="true" /><span className="resource-track"><span style={{ width: '100%' }} /></span><strong>60/60</strong></div>
        <div className="resource-row"><Zap size={14} aria-hidden="true" /><span className="resource-track"><span style={{ width: '100%' }} /></span><strong>55/55</strong></div>
      </section>

      <button className="venture-button" onClick={onVenture}><Flame size={18} aria-hidden="true" /><span><strong>Venture Forth</strong><small>{currentRegion}</small></span><ChevronRight size={19} aria-hidden="true" /></button>

      <nav className="quick-links" aria-label="Travel shortcuts">
        {quickLinks.map(({ title, icon: Icon, panel: panelTitle, category }) => (
          <button key={title} onClick={() => openPanel(panelTitle, category)}><Icon size={14} aria-hidden="true" /><span>{title}</span></button>
        ))}
      </nav>

      <nav className="hub-sections" aria-label="Dashboard sections">
        {menuSections.map(section => {
          const Icon = sectionIcons[section.icon]
          const expanded = expandedSection === section.title
          return (
            <section className="hub-section" key={section.title}>
              <button className="section-toggle" onClick={() => setExpandedSection(expanded ? null : section.title)} aria-expanded={expanded}>
                <Icon size={20} aria-hidden="true" /><span>{section.title}</span><ChevronDown className={expanded ? 'chevron-open' : ''} size={17} aria-hidden="true" />
              </button>
              {expanded && <ul className="section-items">{section.items.map(item => <li key={item}><button onClick={() => openPanel(item, section.title)}><Icon size={15} aria-hidden="true" /><span>{item}</span><ChevronRight size={15} aria-hidden="true" /></button></li>)}</ul>}
            </section>
          )
        })}
      </nav>

      <footer className="hub-footer">
        {saveNotice && <p className="save-notice" role="status">{saveNotice}</p>}
        <div className="lantern-status"><span className={hasSave ? 'status-light saved' : 'status-light'} /> <button onClick={() => openPanel('First Lantern', 'GUILD & PARTY')}>First Lantern · {ash} Ash</button></div>
        <div className="footer-actions">
          <button onClick={handleSave}><Save size={15} aria-hidden="true" /><span>Save</span></button>
          <button onClick={() => openPanel('Difficulty', 'GAME SETTINGS')}><Settings size={15} aria-hidden="true" /><span>Difficulty<small>{difficulty}</small></span></button>
          <button onClick={() => onAutoSaveChange(!autoSave)} aria-pressed={autoSave}><Check size={15} aria-hidden="true" /><span>Auto-Save<small>{autoSave ? 'On' : 'Off'}</small></span></button>
        </div>
        <small className="build-stamp">Yggdrasil Chronicles · Build 4 · v0.4.0 · ArkansasIo</small>
      </footer>

      {panel && (
        <div className="dialog-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setPanel(null) }}>
          <section className="dialog-card" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
            <header className="dialog-header"><div><span className="gold-kicker">{panel.category}</span><h2 id="dialog-title">{panel.title}</h2></div><button className="icon-button" onClick={() => setPanel(null)} aria-label="Close"><X size={20} /></button></header>
            <div className="dialog-body">
              {(panel.title === 'Quest Journal' || panel.title === 'Quests') ? (
                <>
                  <div className="quest-entry"><div><strong>Bells of the Nameless</strong><p>Recover the first bell from the oathbound keeper.</p></div><span>0/12 acts</span></div>
                  <div className="quest-entry"><div><strong>A Stone for Rook</strong><p>{stoneForRookComplete ? 'Delivered at the First Lantern. The keeper has a warm hearth again.' : 'Craft a Hearthstone, then bring it to Rook in Ashroot Reach.'}</p></div><button disabled={supplies.Hearthstone < 1 || stoneForRookComplete} onClick={deliverHearthstone}>{stoneForRookComplete ? 'Complete' : 'Deliver'}</button></div>
                  {activityNotice && <p className="save-notice" role="status">{activityNotice}</p>}
                  <div className="dialog-shortcuts">{['Story Acts', 'World Lore', 'Guild Contracts', 'Bestiary'].map(item => <button key={item} onClick={() => openPanel(item, 'WORLD')}>{item}<ChevronRight size={15} /></button>)}</div>
                </>
              ) : panel.title === 'Open World' || panel.title === 'Regions & Travel' ? (
                <>
                  <p className="dialog-intro">The roots hold a handful of roads open. Choose a discovered place to set your route.</p>
                  <figure className="world-map-figure"><Image src="/yggdrasil-chronicles/ashroot-reach-map.png" alt="Illustrated map of Ashroot Reach, the Thorn Gate, and the root roads of the Shattered Realms" width={1200} height={800} className="world-map-art" /><figcaption>THE OLD ROOTWAYS · ASHROOT REACH</figcaption></figure>
                  <div className="region-list">{worldRegions.map(region => <div className={currentRegion === region.name ? 'region-row current' : 'region-row'} key={region.name}><span><strong>{region.name}</strong><small>{region.note}</small></span><button disabled={region.status !== 'Open' || currentRegion === region.name} onClick={() => travelToRegion(region.name)}>{currentRegion === region.name ? 'Here' : region.status === 'Open' ? 'Set route' : 'Veiled'}</button></div>)}</div>
                  {activityNotice && <p className="save-notice" role="status">{activityNotice}</p>}
                </>
              ) : panel.title === 'Bestiary' ? (
                <>
                  <div className="bestiary-feature"><Image src="/yggdrasil-chronicles/bellkeeper-bestiary.png" alt="The Bellkeeper in bark-and-iron armor at the Thorn Gate" width={800} height={1000} className="bestiary-art" /><div><span className="gold-kicker">OATHBOUND · GATE WARDEN</span><h3>The Bellkeeper</h3><p>A keeper who has mistaken silence for safety. Its cracked bell turns aside careless blows and unsettles the unwary.</p><div className="bestiary-facts"><span>Threat<strong>Unmeasured</strong></span><span>Weakness<strong>Resonance</strong></span><span>Last seen<strong>Thorn Gate</strong></span></div></div></div>
                  <p className="dialog-intro">Field note: listen for the iron ring before the keeper raises its bell.</p>
                </>
              ) : panel.title === 'World Lore' ? (
                <>
                  <p className="dialog-intro">Fragments collected by lantern keepers and travelers along the old roads.</p>
                  <div className="lore-list">{loreFragments.map(fragment => <details className="lore-entry" key={fragment.title}><summary>{fragment.title}</summary><p>{fragment.text}</p></details>)}</div>
                </>
              ) : panel.title === 'Story Acts' ? (
                <>
                  <p className="dialog-intro">The Bells of the Nameless · A journey in twelve acts.</p>
                  <ol className="story-act-list"><li className="active"><span>I</span><div><strong>The First Lantern</strong><small>Meet Rook and learn of the silent gate.</small></div><Check size={16} /></li><li><span>II</span><div><strong>Road to the Thorn Gate</strong><small>Find a way through the keeper&apos;s watch.</small></div><LockKeyhole size={15} /></li><li><span>III</span><div><strong>A Bell Without a Tongue</strong><small>Recover the first stolen bell.</small></div><LockKeyhole size={15} /></li></ol>
                </>
              ) : panel.title === 'Inventory' ? (
                <>
                  <div className="storage-list">
                    {[
                      ['Backpack', '11 / 40 units carried'],
                      ['Field Bag', 'Two quick slots for consumables in battle.'],
                      ['Item Vault', 'Store and withdraw supplies and crafting materials.'],
                      ['Equipment Vault', '0 armaments stored'],
                    ].map(([title, note]) => <div className="storage-row" key={title}><span><strong>{title}</strong><small>{note}</small></span><button onClick={() => openPanel(title, 'ITEMS & EQUIPMENT')}>Open</button></div>)}
                  </div>
                  <h3 className="dialog-section-heading">Flasks</h3>
                  <div className="flask-row"><span><strong>Red Lantern Flask</strong><small>Restores 47% Health in battle</small></span><b>×{supplies['Red Lantern Flask']}</b></div>
                  <div className="flask-row"><span><strong>Blue Lantern Flask</strong><small>Restores 60% Focus in battle</small></span><b>×{supplies['Blue Lantern Flask']}</b></div>
                </>
              ) : panel.title === 'Gathering' ? (
                <>
                  <p className="dialog-intro">Collect materials from the paths around Ashroot Reach. Each outing yields one resource.</p>
                  <div className="option-list">{(['Sunleaf', 'Ashiron Sliver', 'Root Resin'] as const).map(material => <div className="storage-row" key={material}><span><strong>{material}</strong><small>Carried · {materials[material]}</small></span><button onClick={() => collectMaterial(material)}>Gather</button></div>)}</div>
                  {activityNotice && <p className="save-notice" role="status">{activityNotice}</p>}
                </>
              ) : panel.title === 'Materials' ? (
                <>
                  <p className="dialog-intro">Materials gathered on your journey. Use them to prepare supplies at the First Lantern.</p>
                  <ul className="detail-list">{Object.entries(materials).map(([name, count]) => <li key={name}><span>{name}</span><strong>{count}</strong></li>)}</ul>
                  <button className="primary-button dialog-primary" onClick={() => openPanel('Gathering', 'CRAFTING')}>Gather materials <ArrowRight size={15} /></button>
                </>
              ) : panel.title === 'Crafting Recipes' ? (
                <>
                  <p className="dialog-intro">Craft supplies from materials you have gathered. Recipes are available at the First Lantern.</p>
                  <div className="option-list">
                    {([
                      ['Sunleaf Salve', '2 Sunleaf', materials.Sunleaf >= 2, 'Sunleaf Salve'],
                      ['Hearthstone', '1 Ashiron Sliver', materials['Ashiron Sliver'] >= 1, 'Hearthstone'],
                      ['Lantern Oil', '1 Root Resin', materials['Root Resin'] >= 1, 'Lantern Oil'],
                    ] as const).map(([name, cost, canCraft, recipe]) => <div className="storage-row" key={name}><span><strong>{name}</strong><small>{cost} · Owned {supplies[recipe]}</small></span><button disabled={!canCraft} onClick={() => craftSupply(recipe)}>Craft</button></div>)}
                  </div>
                  <button className="quiet-button" onClick={() => openPanel('Gathering', 'CRAFTING')}>Gather ingredients <ArrowRight size={15} /></button>
                  {activityNotice && <p className="save-notice" role="status">{activityNotice}</p>}
                </>
              ) : panel.title === 'Lantern Market' ? (
                <>
                  <p className="dialog-intro">Spend Ash on provisions. Balance: {ash} Ash.</p>
                  <div className="option-list">{([
                    ['Sunleaf Salve', 25], ['Ashiron Sliver', 40], ['Lantern Oil', 15],
                  ] as const).map(([item, price]) => <div className="storage-row" key={item}><span><strong>{item}</strong><small>{price} Ash · {item === 'Ashiron Sliver' ? materials[item] : item === 'Lantern Oil' ? materials['Root Resin'] : supplies[item]} owned</small></span><button disabled={ash < price} onClick={() => purchaseSupply(item, price)}>Buy</button></div>)}</div>
                  {activityNotice && <p className="save-notice" role="status">{activityNotice}</p>}
                </>
              ) : panel.title === 'Backpack' ? (
                <>
                  <p className="dialog-intro">Carried supplies for the road. Use a provision to consume one from your pack.</p>
                  <div className="option-list">{(['Sunleaf Salve', 'Red Lantern Flask', 'Blue Lantern Flask'] as const).map(item => <div className="storage-row" key={item}><span><strong>{item}</strong><small>Owned · {supplies[item]}</small></span><button disabled={supplies[item] < 1} onClick={() => useSupply(item)}>Use</button></div>)}</div>
                  <p className="save-notice" role="status">{activityNotice || `Carried weight · 11 / 40 units`}</p>
                </>
              ) : panel.title === 'Stats & Attributes' ? (
                <>
                  <p className="dialog-intro">Level {level} · {attributePoints} unspent attribute points. Choose an attribute to improve.</p>
                  <div className="option-list">{attributeNames.map((name, index) => <div className="storage-row" key={name}><span><strong>{name}</strong><small>Current value · {stats[index]}</small></span><button disabled={attributePoints < 1} onClick={() => { setStats(current => current.map((value, statIndex) => statIndex === index ? value + 1 : value)); setAttributePoints(current => current - 1); setActivityNotice(`${name} increased.`) }}>Increase</button></div>)}</div>
                  {activityNotice && <p className="save-notice" role="status">{activityNotice}</p>}
                </>
              ) : panel.title === 'Leveling & Progression' ? (
                <>
                  <p className="dialog-intro">Spend Ash at the First Lantern to strengthen your character. Each level costs 100 Ash and grants one attribute point.</p>
                  <div className="fact-grid"><div><small>Level</small><strong>{level}</strong></div><div><small>Attribute points</small><strong>{attributePoints}</strong></div><div><small>Available Ash</small><strong>{ash}</strong></div><div><small>Next level</small><strong>100 Ash</strong></div></div>
                  <button className="primary-button dialog-primary" disabled={ash < 100} onClick={() => { setAsh(current => current - 100); setLevel(current => current + 1); setAttributePoints(current => current + 1); setActivityNotice('Level increased. One attribute point is ready to spend.') }}>Level up <ArrowRight size={15} /></button>
                  <button className="quiet-button" onClick={() => openPanel('Stats & Attributes', 'CHARACTER')}>Spend attribute points <ArrowRight size={15} /></button>
                  {activityNotice && <p className="save-notice" role="status">{activityNotice}</p>}
                </>
              ) : panel.title === 'Difficulty' ? (
                <>
                  <p className="dialog-intro">Choose how demanding encounters and travel should feel.</p>
                  <div className="option-list">{['Story', 'Normal', 'Veteran'].map(option => <button key={option} className={difficulty === option ? 'option-choice selected' : 'option-choice'} onClick={() => onDifficultyChange(option)} aria-pressed={difficulty === option}><span><strong>{option}</strong><small>{option === 'Story' ? 'A gentler path through the realms.' : option === 'Normal' ? 'The intended balance of danger and discovery.' : 'A harsher road for seasoned travelers.'}</small></span>{difficulty === option && <Check size={17} />}</button>)}</div>
                </>
              ) : panel.title === 'Options' || panel.title === 'Soundtrack' ? (
                <>
                  <div className="setting-option"><span><strong>Sound</strong><small>Ambient music and world sounds</small></span><button className={soundOn ? 'switch is-on' : 'switch'} onClick={() => setSoundOn(!soundOn)} aria-pressed={soundOn} aria-label="Toggle sound"><i /></button></div>
                  <div className="setting-option"><span><strong>Text size</strong><small>Adjust story readability</small></span><div className="segmented-control">{['Standard', 'Large'].map(option => <button key={option} className={textSize === option ? 'selected' : ''} onClick={() => setTextSize(option)} aria-pressed={textSize === option}>{option}</button>)}</div></div>
                  <div className="setting-option"><span><strong>Auto-Save</strong><small>Save progress at each lantern</small></span><button className={autoSave ? 'switch is-on' : 'switch'} onClick={() => onAutoSaveChange(!autoSave)} aria-pressed={autoSave} aria-label="Toggle auto-save"><i /></button></div>
                </>
              ) : panel.title === 'Character Profile' ? (
                <>
                  <div className="profile-panel"><Image src="/yggdrasil-chronicles/aelborn-portrait.png" alt="Character portrait" width={72} height={84} /><div><strong>{profile.name || 'The Unnamed'}</strong><p>{profile.race} · {profile.className}</p><small>Level 1 · First Lantern · Ashroot Reach</small></div></div>
                  <div className="fact-grid">{[['Health', '119 / 119'], ['Focus', '60 / 60'], ['Stamina', '55 / 55'], ['Ash', '140']].map(([label, value]) => <div key={label}><small>{label}</small><strong>{value}</strong></div>)}</div>
                </>
              ) : panel.title === 'Save' || panel.title === 'Save Settings' ? (
                <>
                  <div className="save-slot-entry"><span className="slot-number">I</span><span><strong>{hasSave ? 'Ashroot Reach' : 'Current journey'}</strong><small>{hasSave ? 'Saved just now · First Lantern' : 'An open slot for this journey'}</small></span><button onClick={onSave}>{hasSave ? 'Save' : 'Create'}</button></div>
                  <div className="save-slot-entry muted"><span className="slot-number">II</span><span><strong>Empty slot</strong><small>Ready for another path</small></span><span>—</span></div>
                  <div className="save-slot-entry muted"><span className="slot-number">III</span><span><strong>Empty slot</strong><small>Ready for another path</small></span><span>—</span></div>
                </>
              ) : (
                <>
                  <p className="dialog-intro">{activeDescription}</p>
                  <ul className="detail-list">{(genericRows[panel.title] ?? [`${panel.title} · Available`, 'Ashroot Reach · Current region', 'Return to the First Lantern for help']).map((row, index) => <li key={`${row}-${index}`}><span>{row}</span><ChevronRight size={15} aria-hidden="true" /></li>)}</ul>
                  {panel.title === 'First Lantern' && <button className="primary-button dialog-primary" onClick={() => { onSave(); setSaveNotice('Journey saved to slot I.') }}><Save size={15} /> Rest and save</button>}
                </>
              )}
            </div>
            <footer className="dialog-footer"><button className="quiet-button" onClick={() => setPanel(null)}>Return to Ashroot Reach <ArrowRight size={15} /></button></footer>
          </section>
        </div>
      )}
    </main>
  )
}
