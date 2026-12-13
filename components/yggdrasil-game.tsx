'use client'

import { useState } from 'react'
import { GameDashboard } from '@/components/game-dashboard'
import { ArrowLeft, ArrowRight, Volume2, VolumeX } from 'lucide-react'

type Screen = 'menu' | 'chapter' | 'game' | 'options' | 'saves' | 'credits'

const menuItems: { label: string; screen: Screen }[] = [
  { label: 'Start', screen: 'chapter' },
  { label: 'New Game', screen: 'chapter' },
  { label: 'Continue', screen: 'chapter' },
  { label: 'Save Slots', screen: 'saves' },
  { label: 'Options', screen: 'options' },
  { label: 'Credits', screen: 'credits' },
]

export function YggdrasilGame() {
  const [screen, setScreen] = useState<Screen>('menu')
  const [soundOn, setSoundOn] = useState(true)
  const [textSize, setTextSize] = useState('Standard')
  const [chapter, setChapter] = useState(0)

  const returnToMenu = () => setScreen('menu')
  const beginChapter = () => {
    setChapter(0)
    setScreen('chapter')
  }

  return (
    <main className="game-shell">
      <div className="forest-art" aria-hidden="true" />
      <div className="atmosphere" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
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

        {screen === 'menu' && (
          <section className="title-screen" aria-label="Main menu">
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
                  className={`menu-button ${index === 0 ? 'menu-button-primary' : ''} ${item.label === 'Continue' ? 'menu-button-disabled' : ''}`}
                  key={item.label}
                  onClick={() => item.label === 'New Game' ? beginChapter() : setScreen(item.screen)}
                  disabled={item.label === 'Continue'}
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
            <div className="chapter-kicker"><span>Prologue</span><i>✦</i><span>{chapter === 0 ? 'The First Fracture' : 'A Voice Beneath the Roots'}</span></div>
            <h2 className="panel-title">{chapter === 0 ? 'When the sky broke' : 'The old song stirs'}</h2>
            <div className="story-divider"><span /></div>
            <p className="story-copy">On the night the stars went dark, the world-tree shuddered. Across the Nine Realms, its golden leaves turned to ash—and something ancient began to wake beneath the roots.</p>
            <p className="story-copy">You remember the sound. A distant bell, ringing from a place that should not exist.</p>
            <div className="story-quote">“Find the seed before the last light fades.”</div>
            <div className="story-actions">
              <button className="menu-button story-back" onClick={returnToMenu}><ArrowLeft size={16} /> Back</button>
              <button className="menu-button menu-button-primary story-next" onClick={() => setScreen('game')}>
                <span>{chapter === 0 ? 'Continue story' : 'Begin your journey'}</span><ArrowRight size={16} />
              </button>
            </div>
          </section>
        )}

        {screen === 'game' && <GameDashboard onExit={returnToMenu} />}

        {screen === 'options' && (
          <section className="settings-panel">
            <button className="back-button" onClick={returnToMenu}><ArrowLeft size={16} /> Main menu</button>
            <p className="eyebrow panel-eyebrow">Make yourself at home</p>
            <h2 className="panel-title">Options</h2>
            <div className="story-divider"><span /></div>
            <div className="setting-row">
              <div><strong>Sound</strong><small>Ambient music and world sounds</small></div>
              <button className={`toggle ${soundOn ? 'toggle-on' : ''}`} onClick={() => setSoundOn(!soundOn)} aria-label="Sound" aria-pressed={soundOn}><span /></button>
            </div>
            <div className="setting-row">
              <div><strong>Text size</strong><small>Adjust story readability</small></div>
              <div className="setting-select">
                {['Standard', 'Large'].map(size => <button key={size} className={textSize === size ? 'selected' : ''} onClick={() => setTextSize(size)} aria-pressed={textSize === size}>{size}</button>)}
              </div>
            </div>
            <button className="menu-button menu-button-primary panel-return" onClick={returnToMenu}>Return to the world</button>
          </section>
        )}

        {screen === 'saves' && (
          <section className="settings-panel">
            <button className="back-button" onClick={returnToMenu}><ArrowLeft size={16} /> Main menu</button>
            <p className="eyebrow panel-eyebrow">Your journey so far</p>
            <h2 className="panel-title">Save slots</h2>
            <div className="story-divider"><span /></div>
            <div className="save-slot"><span className="save-number">I</span><div><strong>Empty slot</strong><small>Your story has yet to begin</small></div><span className="save-status">—</span></div>
            <div className="save-slot save-slot-muted"><span className="save-number">II</span><div><strong>Empty slot</strong><small>A new path awaits</small></div><span className="save-status">—</span></div>
            <div className="save-slot save-slot-muted"><span className="save-number">III</span><div><strong>Empty slot</strong><small>A new path awaits</small></div><span className="save-status">—</span></div>
            <button className="menu-button menu-button-primary panel-return" onClick={beginChapter}>Begin a new journey</button>
          </section>
        )}

        {screen === 'credits' && (
          <section className="settings-panel credits-panel">
            <button className="back-button" onClick={returnToMenu}><ArrowLeft size={16} /> Main menu</button>
            <p className="eyebrow panel-eyebrow">The hands behind the tale</p>
            <h2 className="panel-title">Credits</h2>
            <div className="story-divider"><span /></div>
            <div className="credit-list"><span>Created with care by</span><strong>The Rootlight Studio</strong><span>Inspired by the old stories</span><strong>For all who still believe in wonder</strong></div>
            <button className="menu-button menu-button-primary panel-return" onClick={returnToMenu}>Return to the world</button>
          </section>
        )}

        <footer className="game-footer"><span>ROOTLIGHT ENGINE</span><span className="footer-divider">·</span><span>v. 1.0.4</span></footer>
      </div>
    </main>
  )
}
