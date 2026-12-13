'use client'

import { useState } from 'react'
import { GameDashboard } from '@/components/game-dashboard'
import { ArrowLeft, ArrowRight, BookOpen, Check, Compass, Save, Volume2, VolumeX } from 'lucide-react'

type Screen = 'title' | 'chapter' | 'game' | 'options' | 'saves' | 'credits'

const menuItems: { label: string; screen: Screen }[] = [
  { label: 'Start', screen: 'chapter' },
  { label: 'New Game', screen: 'chapter' },
  { label: 'Continue', screen: 'game' },
  { label: 'Save Slots', screen: 'saves' },
  { label: 'Options', screen: 'options' },
  { label: 'Credits', screen: 'credits' },
]

export function YggdrasilGame() {
  const [screen, setScreen] = useState<Screen>('title')
  const [difficulty, setDifficulty] = useState('Normal')
  const [soundOn, setSoundOn] = useState(true)
  const [textSize, setTextSize] = useState('Standard')

  const returnToMenu = () => setScreen('title')
  const beginChapter = () => setScreen('chapter')

  return (
    <div className="game-shell">
      <div className="forest-art" aria-hidden="true" />
      <div className="atmosphere" aria-hidden="true" />
      <div className="game-frame">
        <header className="game-topbar">
          <button className="wordmark" onClick={returnToMenu} aria-label="Return to main menu">
            <span className="wordmark-mark">Y</span>
            <span>Yggdrasil <i>Chronicles</i></span>
          </button>
          <div className="topbar-right">
            <span className="realm-tag"><span /> The Shattered Realms</span>
            <button className="sound-button" onClick={() => setSoundOn(!soundOn)} aria-label={soundOn ? 'Mute sound' : 'Enable sound'}>
              {soundOn ? <Volume2 size={17} strokeWidth={1.5} /> : <VolumeX size={17} strokeWidth={1.5} />}
            </button>
          </div>
        </header>

        {screen === 'title' && (
          <section className="title-screen" aria-labelledby="game-title">
            <div className="title-emblem" aria-hidden="true">
              <span className="emblem-orbit" />
              <svg viewBox="0 0 64 78" role="presentation">
                <path d="M32 68C21 52 20 31 31 9c9 18 12 38 1 59Z" />
                <path d="M30 69C15 62 11 51 13 40c11 3 17 12 17 29Z" />
                <path d="M34 69c14-8 18-18 16-29-11 3-17 12-16 29Z" />
                <path d="M32 18v53" className="stem" />
              </svg>
            </div>
            <p className="eyebrow">A tale written in the roots of the world</p>
            <h1 className="game-title"><span>Yggdrasil</span><span>Chronicles</span></h1>
            <p className="subtitle">The Shattered Realms</p>
            <div className="title-rule"><span /><i>✦</i><span /></div>
            <nav className="menu-list" aria-label="Main menu">
              {menuItems.map((item, index) => (
                <button
                  className={`menu-button ${index === 0 ? 'menu-button-primary' : ''}`}
                  key={item.label}
                  onClick={() => setScreen(item.screen)}
                >
                  <span className="button-glyph" aria-hidden="true">◇</span>
                  <span>{item.label}</span>
                  <span className="button-glyph" aria-hidden="true">◇</span>
                </button>
              ))}
            </nav>
            <p className="menu-footnote">A story of roots, memory, and the worlds between</p>
          </section>
        )}

        {screen === 'chapter' && (
          <section className="story-panel" aria-live="polite">
            <button className="back-button" onClick={returnToMenu}><ArrowLeft size={16} /> Main menu</button>
            <div className="chapter-kicker"><span>Prologue</span><i>✦</i><span>The First Fracture</span></div>
            <h2 className="panel-title">When the sky broke</h2>
            <div className="story-divider"><span /></div>
            <p className="story-copy">On the night the stars went dark, the world-tree shuddered. Across the Nine Realms, its golden leaves turned to ash—and something ancient began to wake beneath the roots.</p>
            <p className="story-copy">You remember the sound. A distant bell, ringing from a place that should not exist.</p>
            <div className="story-quote">“Find the seed before the last light fades.”</div>
            <div className="story-actions">
              <button className="menu-button story-back" onClick={returnToMenu}><ArrowLeft size={16} /> Back</button>
              <button className="menu-button menu-button-primary story-next" onClick={() => setScreen('game')}>
                <span>Begin your journey</span><ArrowRight size={16} />
              </button>
            </div>
          </section>
        )}

        {screen === 'game' && <GameDashboard onExit={returnToMenu} />}

        {screen === 'options' && (
          <main className="standalone-panel" aria-labelledby="options-title">
            <button className="quiet-button" onClick={() => setScreen('title')}><ArrowLeft size={15} /> Title Menu</button>
            <p className="gold-kicker"><Compass size={14} /> GAME SETTINGS</p><h1 id="options-title">Options</h1>
            <div className="setting-option"><span><strong>Sound</strong><small>Ambient music and world sounds</small></span><button className={soundOn ? 'switch is-on' : 'switch'} onClick={() => setSoundOn(!soundOn)} aria-pressed={soundOn} aria-label="Toggle sound"><i />{soundOn ? <Volume2 size={14} /> : <VolumeX size={14} />}</button></div>
            <div className="setting-option"><span><strong>Text size</strong><small>Adjust story readability</small></span><div className="segmented-control">{['Standard', 'Large'].map(option => <button key={option} className={textSize === option ? 'selected' : ''} onClick={() => setTextSize(option)} aria-pressed={textSize === option}>{option}</button>)}</div></div>
            <div className="setting-option"><span><strong>Difficulty</strong><small>Current path · {difficulty}</small></span><button className="quiet-button" onClick={() => setDifficulty(difficulty === 'Normal' ? 'Story' : 'Normal')}>{difficulty}</button></div>
            <button className="primary-button full-button" onClick={() => setScreen('title')}>Save Settings <Check size={16} /></button>
          </main>
        )}

        {screen === 'saves' && (
          <main className="standalone-panel" aria-labelledby="saves-title">
            <button className="quiet-button" onClick={() => setScreen('title')}><ArrowLeft size={15} /> Title Menu</button>
            <p className="gold-kicker">YOUR JOURNEY SO FAR</p><h1 id="saves-title">Save Slots</h1>
            <div className="save-slot"><span>I</span><div><strong>Browser save</strong><small>Progress is stored from the in-game dashboard</small></div><button onClick={() => setScreen('game')}><Save size={14} /> Open</button></div>
            <div className="save-slot"><span>II</span><div><strong>Empty slot</strong><small>A new path awaits</small></div><small>—</small></div>
            <div className="save-slot"><span>III</span><div><strong>Empty slot</strong><small>A new path awaits</small></div><small>—</small></div>
            <button className="primary-button full-button" onClick={beginChapter}>Begin a new journey <ArrowRight size={16} /></button>
          </main>
        )}

        {screen === 'credits' && (
          <main className="standalone-panel credits-screen" aria-labelledby="credits-title">
            <button className="quiet-button" onClick={() => setScreen('title')}><ArrowLeft size={15} /> Title Menu</button>
            <p className="gold-kicker"><BookOpen size={14} /> THE HANDS BEHIND THE TALE</p><h1 id="credits-title">Credits</h1>
            <p>Created with care by</p><strong>The Rootlight Studio</strong><p>Inspired by the old stories</p><strong>For all who still believe in wonder</strong>
            <button className="primary-button full-button" onClick={() => setScreen('title')}>Return to Title Menu</button>
          </main>
        )}
      </div>
    </div>
  )
}
