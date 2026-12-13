'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { attributeNames, classes, keepsakes, races, type CharacterProfile, type CharacterStep } from '@/lib/yggdrasil-data'

type Props = {
  profile: CharacterProfile
  step: CharacterStep
  onProfileChange: (profile: CharacterProfile) => void
  onStepChange: (step: CharacterStep) => void
  onTitleMenu: () => void
  onReadPrologue: () => void
}

const pageSize = 4

export function YggdrasilCharacterCreation({ profile, step, onProfileChange, onStepChange, onTitleMenu, onReadPrologue }: Props) {
  const [racePage, setRacePage] = useState(0)
  const [classPage, setClassPage] = useState(0)
  const currentClass = classes.find(item => item.name === profile.className) ?? classes[0]
  const racePages = Math.ceil(races.length / pageSize)
  const classPages = Math.ceil(classes.length / pageSize)
  const visibleRaces = races.slice(racePage * pageSize, racePage * pageSize + pageSize)
  const visibleClasses = classes.slice(classPage * pageSize, classPage * pageSize + pageSize)

  return (
    <section className="creator-shell" aria-labelledby="creator-title">
      <header className="creator-header">
        <button className="quiet-button" onClick={onTitleMenu}>Title Menu</button>
        <h1 id="creator-title">Create Character</h1>
      </header>

      <aside className="character-summary" aria-label="Character preview">
        <Image className="character-portrait" src="/yggdrasil-chronicles/aelborn-portrait.png" width={96} height={112} alt={`${profile.race} character portrait`} priority />
        <div className="character-summary-body">
          <span className="gold-kicker">{profile.race}</span>
          <h2>{profile.className}</h2>
          <p>{currentClass.weapon} · {currentClass.skill}</p>
          <div className="resource-preview"><strong>119 <small>HP</small></strong><strong>60 <small>FP</small></strong><strong>55 <small>STA</small></strong></div>
        </div>
        <dl className="attribute-grid">
          {attributeNames.map((name, index) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{currentClass.stats[index]}</dd>
            </div>
          ))}
        </dl>
      </aside>

      <nav className="creator-steps" aria-label="Character creation steps">
        {(['Race', 'Class', 'Finish'] as const).map(item => (
          <button key={item} className={step === item ? 'creator-step active' : 'creator-step'} onClick={() => onStepChange(item)} aria-current={step === item ? 'step' : undefined}>{item}</button>
        ))}
      </nav>

      {step === 'Race' && (
        <div className="creator-content">
          <h2>Choose a race</h2>
          <div className="pager-row">
            <button className="quiet-button" disabled={racePage === 0} onClick={() => setRacePage(page => Math.max(0, page - 1))}>Previous</button>
            <span>{racePage + 1}/{racePages} · {races.length} options</span>
            <button className="quiet-button" disabled={racePage >= racePages - 1} onClick={() => setRacePage(page => Math.min(racePages - 1, page + 1))}>Next</button>
          </div>
          <div className="choice-list" role="listbox" aria-label="Choose a race">
            {visibleRaces.map(race => (
              <button key={race.name} className={profile.race === race.name ? 'choice-card selected' : 'choice-card'} onClick={() => onProfileChange({ ...profile, race: race.name })} aria-pressed={profile.race === race.name}>
                <strong>{race.name}</strong><span>{race.description}</span>
              </button>
            ))}
          </div>
          <div className="creator-actions"><span /><button className="primary-button" onClick={() => onStepChange('Class')}>Continue <ArrowRight size={16} /></button></div>
        </div>
      )}

      {step === 'Class' && (
        <div className="creator-content">
          <h2>Choose a starting class</h2>
          <div className="pager-row">
            <button className="quiet-button" disabled={classPage === 0} onClick={() => setClassPage(page => Math.max(0, page - 1))}>Previous</button>
            <span>{classPage + 1}/{classPages} · {classes.length} options</span>
            <button className="quiet-button" disabled={classPage >= classPages - 1} onClick={() => setClassPage(page => Math.min(classPages - 1, page + 1))}>Next</button>
          </div>
          <div className="choice-list" role="listbox" aria-label="Choose a starting class">
            {visibleClasses.map(item => (
              <button key={item.name} className={profile.className === item.name ? 'choice-card selected' : 'choice-card'} onClick={() => onProfileChange({ ...profile, className: item.name })} aria-pressed={profile.className === item.name}>
                <strong>{item.name}</strong><span>{item.description}</span>
              </button>
            ))}
          </div>
          <div className="creator-actions"><button className="quiet-button" onClick={() => onStepChange('Race')}><ArrowLeft size={15} /> Back</button><button className="primary-button" onClick={() => onStepChange('Finish')}>Continue <ArrowRight size={16} /></button></div>
        </div>
      )}

      {step === 'Finish' && (
        <div className="creator-content">
          <h2>Name and keepsake</h2>
          <label className="field-label" htmlFor="character-name">Character name</label>
          <input id="character-name" className="text-field" maxLength={24} value={profile.name} onChange={event => onProfileChange({ ...profile, name: event.target.value })} />
          <div className="choice-list keepsake-list" role="listbox" aria-label="Choose a keepsake">
            {keepsakes.map(item => (
              <button key={item.name} className={profile.keepsake === item.name ? 'choice-card selected' : 'choice-card'} onClick={() => onProfileChange({ ...profile, keepsake: item.name })} aria-pressed={profile.keepsake === item.name}>
                <strong>{item.name}</strong><span>{item.description}</span>
              </button>
            ))}
          </div>
          <div className="creator-actions"><button className="quiet-button" onClick={() => onStepChange('Class')}><ArrowLeft size={15} /> Back</button><button className="primary-button" onClick={onReadPrologue}>Read Prologue <ArrowRight size={16} /></button></div>
        </div>
      )}
    </section>
  )
}
