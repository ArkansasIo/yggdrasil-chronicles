'use client'

import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Check, Compass, Save, Volume2, VolumeX } from 'lucide-react'
import { GameDashboard } from '@/components/game-dashboard'
import { YggdrasilCharacterCreation } from '@/components/yggdrasil-character-creation'
import { YggdrasilPrologue } from '@/components/yggdrasil-prologue'
import { YggdrasilSaveSlots } from '@/components/yggdrasil-save-slots'
import { defaultCharacter, type CharacterProfile, type CharacterStep } from '@/lib/yggdrasil-data'
import { getSavedSlots, SAVE_SLOT_COUNT } from '@/lib/game/storage'

type Screen = 'title' | 'creator' | 'prologue' | 'game' | 'options' | 'saves' | 'credits'

const menuItems = ['Start', 'New Game', 'Continue', 'Save Slots', 'Options', 'Credits'] as const

export function YggdrasilGame() {
  const [screen, setScreen] = useState<Screen>('title')
  const [savedSlots, setSavedSlots] = useState<number[]>([])
  const [selectedSlot, setSelectedSlot] = useState(1)
  const [replacementSlot, setReplacementSlot] = useState<number | null>(null)
  const [profile, setProfile] = useState<CharacterProfile>({ ...defaultCharacter })
  const [characterStep, setCharacterStep] = useState<CharacterStep>('Race')
  const [prologuePage, setProloguePage] = useState(0)
  const [difficulty, setDifficulty] = useState('Normal')
  const [soundOn, setSoundOn] = useState(true)
  const [textSize, setTextSize] = useState('Standard')

  useEffect(() => {
    setSavedSlots(getSavedSlots())
  }, [])

  const refreshSavedSlots = () => setSavedSlots(getSavedSlots())
  const returnToMenu = () => {
    refreshSavedSlots()
    setReplacementSlot(null)
    setScreen('title')
  }
  const beginNewJourney = (slot: number) => {
    setSelectedSlot(slot)
    setReplacementSlot(null)
    setProfile({ ...defaultCharacter })
    setCharacterStep('Race')
    setProloguePage(0)
    setScreen('creator')
  }
  const handleStart = () => {
    if (savedSlots.length > 0) {
      setSelectedSlot(savedSlots[0])
      setScreen('game')
      return
    }
    beginNewJourney(1)
  }
  const handleNewGame = () => {
    const emptySlot = Array.from({ length: SAVE_SLOT_COUNT }, (_, index) => index + 1)
      .find(slot => !savedSlots.includes(slot))
    if (emptySlot) beginNewJourney(emptySlot)
    else setScreen('saves')
  }
  const continueGame = () => {
    if (savedSlots.length === 0) return
    setSelectedSlot(savedSlots[0])
    setScreen('game')
  }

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
            <h1 id="game-title" className="game-title"><span>Yggdrasil</span><span>Chronicles</span></h1>
            <p className="subtitle">The Shattered Realms</p>
            <div className="title-rule"><span /><i>✦</i><span /></div>
            <nav className="menu-list" aria-label="Main menu">
              {menuItems.map((label, index) => (
                <button
                  className={`menu-button ${index === 0 ? 'menu-button-primary' : ''} ${label === 'Continue' && savedSlots.length === 0 ? 'menu-button-disabled' : ''}`}
                  key={label}
                  onClick={label === 'Start' ? handleStart : label === 'New Game' ? handleNewGame : label === 'Continue' ? continueGame : () => setScreen(label === 'Save Slots' ? 'saves' : label === 'Options' ? 'options' : 'credits')}
                  disabled={label === 'Continue' && savedSlots.length === 0}
                >
                  <span className="button-glyph" aria-hidden="true">◇</span>
                  <span>{label}</span>
                  <span className="button-glyph" aria-hidden="true">◇</span>
                </button>
              ))}
            </nav>
            <p className="menu-footnote">A story of roots, memory, and the worlds between</p>
          </section>
        )}

        {screen === 'creator' && (
          <YggdrasilCharacterCreation
            profile={profile}
            step={characterStep}
            onProfileChange={setProfile}
            onStepChange={setCharacterStep}
            onTitleMenu={returnToMenu}
            onReadPrologue={() => { setProloguePage(0); setScreen('prologue') }}
          />
        )}

        {screen === 'prologue' && (
          <YggdrasilPrologue
            page={prologuePage}
            onPageChange={setProloguePage}
            onEditCharacter={() => { setCharacterStep('Finish'); setScreen('creator') }}
            onEnterWorld={() => setScreen('game')}
          />
        )}

        {screen === 'game' && (
          <GameDashboard
            onExit={returnToMenu}
            characterProfile={profile}
            saveSlot={selectedSlot}
            onSave={refreshSavedSlots}
          />
        )}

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
          <YggdrasilSaveSlots
            savedSlots={savedSlots}
            replacementSlot={replacementSlot}
            onBack={returnToMenu}
            onOpen={slot => { setSelectedSlot(slot); setScreen('game') }}
            onCreate={beginNewJourney}
            onReplaceRequest={setReplacementSlot}
            onReplaceConfirm={beginNewJourney}
            onReplaceCancel={() => setReplacementSlot(null)}
          />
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
