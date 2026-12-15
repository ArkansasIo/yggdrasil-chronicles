'use client'

import { useEffect, useMemo, useState } from 'react'
import { Download, Eraser, Mountain, Paintbrush, Save, Sparkles, Trees, Waves, Castle, RotateCcw } from 'lucide-react'

type Terrain = 'grass' | 'forest' | 'water' | 'sand' | 'rock' | 'snow' | 'swamp'
type Stamp = 'town' | 'castle' | 'dungeon' | 'tower' | 'camp' | 'bridge' | 'resource'
type Cell = { terrain: Terrain; stamp?: Stamp }
type Tool = 'paint' | 'raise' | 'lower' | 'smooth' | 'erase' | 'stamp'

const W = 16, H = 11
const terrainInfo: Record<Terrain, { label: string; color: string; glyph: string }> = {
  grass: { label: 'Grassland', color: '#526d43', glyph: '·' },
  forest: { label: 'Forest', color: '#244b38', glyph: '♣' },
  water: { label: 'Water', color: '#285b78', glyph: '≈' },
  sand: { label: 'Sand', color: '#a58a54', glyph: '˙' },
  rock: { label: 'Mountain', color: '#77766c', glyph: '▲' },
  snow: { label: 'Snowfield', color: '#b8c5c1', glyph: '❄' },
  swamp: { label: 'Swamp', color: '#59634a', glyph: '♧' },
}
const stampInfo: Record<Stamp, { label: string; glyph: string }> = {
  town: { label: 'Settlement', glyph: '⌂' }, castle: { label: 'Castle', glyph: '♜' },
  dungeon: { label: 'Dungeon', glyph: '⬟' }, tower: { label: 'Tower', glyph: '♟' },
  camp: { label: 'Camp', glyph: '⌃' }, bridge: { label: 'Bridge', glyph: '▤' },
  resource: { label: 'Resource node', glyph: '✦' },
}
const seed: Cell[] = Array.from({ length: W * H }, (_, i) => ({
  terrain: (i % W < 2 || i % W > W - 3 || Math.floor(i / W) < 1 || Math.floor(i / W) > H - 2) ? 'forest' : 'grass',
}))

export function WorldBuilder() {
  const [cells, setCells] = useState<Cell[]>(seed)
  const [tool, setTool] = useState<Tool>('paint')
  const [terrain, setTerrain] = useState<Terrain>('grass')
  const [stamp, setStamp] = useState<Stamp>('town')
  const [worldName, setWorldName] = useState('Ashroot Reach')
  const [notice, setNotice] = useState('Select a tool, then tap a tile to shape the world.')
  const [heightMap, setHeightMap] = useState<number[]>(Array(W * H).fill(1))
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem('yggdrasil-world-builder-v1')
      if (raw) {
        const data = JSON.parse(raw) as { cells?: Cell[]; heightMap?: number[]; worldName?: string }
        if (Array.isArray(data.cells) && data.cells.length === W * H) setCells(data.cells)
        if (Array.isArray(data.heightMap) && data.heightMap.length === W * H) setHeightMap(data.heightMap)
        if (data.worldName) setWorldName(data.worldName)
      }
    } catch { /* Keep the starter landscape if saved data is unavailable. */ }
  }, [])

  const counts = useMemo(() => cells.reduce((acc, cell) => {
    acc[cell.terrain] = (acc[cell.terrain] ?? 0) + 1
    if (cell.stamp) acc.stamps++
    return acc
  }, { stamps: 0 } as Record<string, number>), [cells])

  const paintCell = (index: number) => {
    setCells(current => current.map((cell, i) => {
      if (i !== index) return cell
      if (tool === 'erase') return { ...cell, stamp: undefined }
      if (tool === 'stamp') return { ...cell, stamp }
      if (tool === 'paint') return { ...cell, terrain }
      return cell
    }))
    if (tool === 'raise' || tool === 'lower' || tool === 'smooth') {
      setHeightMap(current => current.map((value, i) => {
        if (i !== index) return value
        return tool === 'raise' ? Math.min(5, value + 1) : tool === 'lower' ? Math.max(0, value - 1) : Math.max(0, Math.min(5, Math.round((value + 2) / 3)))
      }))
    }
  }

  const generate = () => {
    const next = Array.from({ length: W * H }, (_, i) => {
      const x = i % W, y = Math.floor(i / W)
      const edge = x < 2 || x > W - 3 || y < 1 || y > H - 2
      const roll = Math.random()
      const terrain: Terrain = edge ? 'water' : roll > .86 ? 'rock' : roll > .72 ? 'forest' : roll > .64 ? 'sand' : 'grass'
      return { terrain } as Cell
    })
    setCells(next)
    setHeightMap(next.map(cell => cell.terrain === 'rock' ? 3 : 1))
    setNotice('A new procedural landscape has been generated. Customize it with the tools.')
    setSaved(false)
  }

  const save = () => {
    try {
      localStorage.setItem('yggdrasil-world-builder-v1', JSON.stringify({ cells, heightMap, worldName }))
      setSaved(true)
      setNotice('World saved in this browser.')
    } catch { setNotice('Could not save. Browser storage may be unavailable.') }
  }

  const exportWorld = () => {
    const blob = new Blob([JSON.stringify({ name: worldName, width: W, height: H, cells, heightMap }, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url; link.download = worldName.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.world.json'
    link.click(); URL.revokeObjectURL(url)
    setNotice('World data exported as a JSON file.')
  }

  const tools: { id: Tool; label: string; icon: typeof Paintbrush }[] = [
    { id: 'paint', label: 'Terrain', icon: Paintbrush }, { id: 'raise', label: 'Raise', icon: Mountain },
    { id: 'lower', label: 'Lower', icon: Waves }, { id: 'smooth', label: 'Smooth', icon: Sparkles },
    { id: 'stamp', label: 'Place', icon: Castle }, { id: 'erase', label: 'Erase', icon: Eraser },
  ]

  return <section className="world-builder">
    <header className="builder-heading">
      <div><p className="chapter-kicker">WORLD CREATION · IN-GAME EDITOR</p><h2>Landscape & Builder</h2><p>Shape the lands, raise settlements and prepare new adventures.</p></div>
      <div className="builder-actions"><button className="mini-action" onClick={generate}><Sparkles size={14}/> Generate</button><button className="mini-action" onClick={save}><Save size={14}/> Save</button><button className="mini-action" onClick={exportWorld}><Download size={14}/> Export</button></div>
    </header>
    <label className="builder-world-name">World name <input value={worldName} onChange={event => { setWorldName(event.target.value); setSaved(false) }} maxLength={36}/></label>
    <div className="builder-workspace">
      <aside className="builder-tools">
        <h3>Editor tools</h3>
        {tools.map(item => <button key={item.id} className={tool === item.id ? 'builder-tool active' : 'builder-tool'} onClick={() => setTool(item.id)}><item.icon size={15}/>{item.label}</button>)}
        <div className="builder-divider"/>
        <h3>Biomes</h3>
        {Object.entries(terrainInfo).map(([id, info]) => <button key={id} className={terrain === id ? 'builder-choice active' : 'builder-choice'} onClick={() => { setTerrain(id as Terrain); setTool('paint') }}><i style={{ background: info.color }}/>{info.label}</button>)}
        <div className="builder-divider"/>
        <h3>Structures</h3>
        {Object.entries(stampInfo).map(([id, info]) => <button key={id} className={stamp === id ? 'builder-choice active' : 'builder-choice'} onClick={() => { setStamp(id as Stamp); setTool('stamp') }}><b>{info.glyph}</b>{info.label}</button>)}
      </aside>
      <div className="builder-map-panel">
        <div className="builder-map-top"><span><Trees size={14}/> {worldName}</span><small>{W} × {H} tiles · tap to edit</small></div>
        <div className="builder-grid" role="group" aria-label="Editable world tile map" style={{ gridTemplateColumns: `repeat(${W}, minmax(0, 1fr))` }}>
          {cells.map((cell, index) => <button key={index} className="builder-tile" title={`Tile ${index + 1}: ${terrainInfo[cell.terrain].label}${cell.stamp ? ', ' + stampInfo[cell.stamp].label : ''}`} onClick={() => paintCell(index)} style={{ background: terrainInfo[cell.terrain].color, filter: `brightness(${0.78 + heightMap[index] * 0.09})`, boxShadow: heightMap[index] > 2 ? 'inset 0 2px 0 #ffffff30' : undefined }}><span>{cell.stamp ? stampInfo[cell.stamp].glyph : terrainInfo[cell.terrain].glyph}</span></button>)}
        </div>
        <div className="builder-legend">{Object.entries(terrainInfo).map(([id, info]) => <span key={id}><i style={{ background: info.color }}/>{info.label}</span>)}</div>
        <p className="builder-notice" role="status">{notice}</p>
      </div>
      <aside className="builder-inspector"><h3>World overview</h3><strong className="builder-total">{W * H}</strong><small>Editable land tiles</small><div className="builder-stat-list">{Object.entries(terrainInfo).map(([id, info]) => <div key={id}><span><i style={{ background: info.color }}/>{info.label}</span><b>{counts[id] ?? 0}</b></div>)}<div><span>Placed structures</span><b>{counts.stamps ?? 0}</b></div></div><div className="builder-divider"/><h3>Elevation</h3><p>Raise or lower terrain with the sculpt tools.</p><div className="builder-height-key"><span>Low</span><span>High</span></div><button className="builder-reset" onClick={() => { setCells(seed); setHeightMap(Array(W * H).fill(1)); setSaved(false); setNotice('Starter landscape restored.') }}><RotateCcw size={13}/> Reset landscape</button>{saved && <p className="builder-saved">Saved locally</p>}</aside>
    </div>
  </section>
}
