'use client'

import { useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Check, Compass, Save, Volume2, VolumeX } from 'lucide-react'
import { YggdrasilCharacterCreation } from '@/components/yggdrasil-character-creation'
import { YggdrasilDashboard } from '@/components/yggdrasil-dashboard'
import { YggdrasilPrologue } from '@/components/yggdrasil-prologue'
import { defaultCharacter, type CharacterProfile, type CharacterStep } from '@/lib/yggdrasil-data'

type Screen = 'title' | 'creator' | 'prologue' | 'hub' | 'venture' | 'options' | 'saves' | 'credits'

export function YggdrasilGame() {
  const [screen, setScreen] = useState<Screen>('title')
  const [profile, setProfile] = useState<CharacterProfile>(defaultCharacter)
  const [creatorStep, setCreatorStep] = useState<CharacterStep>('Race')
  const [prologuePage, setProloguePage] = useState(0)
  const [hasSave, setHasSave] = useState(false)
  const [difficulty, setDifficulty] = useState('Normal')
  const [autoSave, setAutoSave] = useState(true)
  const [soundOn, setSoundOn] = useState(true)
  const [textSize, setTextSize] = useState('Standard')

  const beginNewGame = () => {
    setProfile(defaultCharacter)
    setCreatorStep('Race')
    setProloguePage(0)
    setScreen('creator')
  }

  const enterWorld = () => {
    setHasSave(true)
    setScreen('hub')
  }

  return (
    <div className="game-shell">
      <div className="forest-art" aria-hidden="true" />
      <div className="atmosphere" aria-hidden="true" />
      <div className="game-frame">
        {screen === 'title' && (
          <main className="title-screen" aria-labelledby="game-title">
            <p className="title-kicker">ROOTLIGHT ENGINE</p>
            <h1 id="game-title" className="game-title">YGGDRASIL<br />CHRONICLES</h1>
            <p className="title-subtitle">The Shattered Realms</p>
            <div className="title-divider"><span /></div>
            <nav className="title-menu" aria-label="Main menu">
              <button className="title-menu-button primary" onClick={beginNewGame}>Start <ArrowRight size={17} /></button>
              <button className="title-menu-button" onClick={beginNewGame}>New Game <ArrowRight size={17} /></button>
              <button className="title-menu-button" onClick={() => setScreen('hub')} disabled={!hasSave}>Continue <ArrowRight size={17} /></button>
              <button className="title-menu-button" onClick={() => setScreen('saves')}>Save Slots <Save size={16} /></button>
              <button className="title-menu-button" onClick={() => setScreen('options')}>Options <Compass size={16} /></button>
              <button className="title-menu-button" onClick={() => setScreen('credits')}>Credits <BookOpen size={16} /></button>
            </nav>
            <p className="title-footnote">A story beneath the roots of the world</p>
          </main>
        )}

        {screen === 'creator' && (
          <YggdrasilCharacterCreation
            profile={profile}
            step={creatorStep}
            onProfileChange={setProfile}
            onStepChange={setCreatorStep}
            onTitleMenu={() => setScreen('title')}
            onReadPrologue={() => { setProloguePage(0); setScreen('prologue') }}
          />
        )}

        {screen === 'prologue' && (
          <YggdrasilPrologue
            page={prologuePage}
            onPageChange={setProloguePage}
            onEditCharacter={() => { setCreatorStep('Finish'); setScreen('creator') }}
            onEnterWorld={enterWorld}
          />
        )}

        {screen === 'hub' && (
          <YggdrasilDashboard
            profile={profile}
            hasSave={hasSave}
            onSave={() => setHasSave(true)}
            difficulty={difficulty}
            onDifficultyChange={setDifficulty}
            autoSave={autoSave}
            onAutoSaveChange={setAutoSave}
            onTitleMenu={() => setScreen('title')}
            onVenture={() => setScreen('venture')}
          />
        )}

        {screen === 'venture' && (
          <main className="venture-screen" aria-labelledby="venture-title">
            <button className="quiet-button" onClick={() => setScreen('hub')}><ArrowLeft size={15} /> Ashroot Reach</button>
            <p className="gold-kicker">THE FIRST LANTERN · ASHROOT REACH</p>
            <h1 id="venture-title">The road beyond the roots</h1>
            <p className="venture-copy">The Bellkeeper bars the gate. Beyond it, four stolen bells wait along the old road. Rook keeps the lantern burning while you choose where to begin.</p>
            <div className="venture-objective"><span className="objective-mark">I</span><span><small>MAIN QUEST · 0 / 12 ACTS</small><strong>Bells of the Nameless</strong><em>Recover the first bell from the oathbound keeper.</em></span></div>
            <div className="venture-options">
              <button className="choice-card" onClick={() => setScreen('hub')}><strong>Speak with Rook</strong><span>Ask about the gate and the first stolen bell.</span></button>
              <button className="choice-card" onClick={() => setScreen('hub')}><strong>Prepare at the lantern</strong><span>Review your gear, journal, and supplies.</span></button>
            </div>
            <button className="primary-button" onClick={() => setScreen('hub')}>Return to Ashroot Reach <ArrowRight size={16} /></button>
          </main>
        )}

        {screen === 'options' && (
          <main className="standalone-panel" aria-labelledby="options-title">
            <button className="quiet-button" onClick={() => setScreen('title')}><ArrowLeft size={15} /> Title Menu</button>
            <p className="gold-kicker">GAME SETTINGS</p><h1 id="options-title">Options</h1>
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
            {[['I', hasSave ? profile.name || 'The Unnamed' : 'Empty slot', hasSave ? 'Ashroot Reach · First Lantern' : 'Your story has yet to begin'], ['II', 'Empty slot', 'A new path awaits'], ['III', 'Empty slot', 'A new path awaits']].map(([slot, title, detail]) => <div className="save-slot" key={slot}><span>{slot}</span><div><strong>{title}</strong><small>{detail}</small></div>{hasSave && slot === 'I' ? <button onClick={() => setScreen('hub')}>Load</button> : <small>—</small>}</div>)}
            <button className="primary-button full-button" onClick={beginNewGame}>Begin a new journey <ArrowRight size={16} /></button>
          </main>
        )}

        {screen === 'credits' && (
          <main className="standalone-panel credits-screen" aria-labelledby="credits-title">
            <button className="quiet-button" onClick={() => setScreen('title')}><ArrowLeft size={15} /> Title Menu</button>
            <p className="gold-kicker">THE HANDS BEHIND THE TALE</p><h1 id="credits-title">Credits</h1>
            <p>Created with care by</p><strong>The Rootlight Studio</strong><p>Inspired by the old stories</p><strong>For all who still believe in wonder</strong>
            <button className="primary-button full-button" onClick={() => setScreen('title')}>Return to Title Menu</button>
          </main>
        )}
      </div>
    </div>
  )
}
