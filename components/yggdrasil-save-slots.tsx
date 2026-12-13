'use client'

import { ArrowLeft, Save } from 'lucide-react'

const slotNames = ['I', 'II', 'III', 'IV', 'V']

type Props = {
  savedSlots: number[]
  replacementSlot: number | null
  onBack: () => void
  onOpen: (slot: number) => void
  onCreate: (slot: number) => void
  onReplaceRequest: (slot: number) => void
  onReplaceConfirm: (slot: number) => void
  onReplaceCancel: () => void
}

export function YggdrasilSaveSlots({ savedSlots, replacementSlot, onBack, onOpen, onCreate, onReplaceRequest, onReplaceConfirm, onReplaceCancel }: Props) {
  return (
    <main className="standalone-panel" aria-labelledby="saves-title">
      <button className="quiet-button" onClick={onBack}><ArrowLeft size={15} /> Title Menu</button>
      <p className="gold-kicker">YOUR JOURNEY SO FAR</p>
      <h1 id="saves-title">Save Slots</h1>
      {savedSlots.length === slotNames.length && <p className="notice" role="status">All slots are occupied. Choose New on a saved slot to replace it.</p>}
      <div className="save-slot-list" aria-label="Five journey save slots">
        {slotNames.map((name, index) => {
          const slot = index + 1
          const isSaved = savedSlots.includes(slot)
          const isReplacing = replacementSlot === slot
          return (
            <section className="save-slot" key={slot} aria-label={`Save slot ${name}${isSaved ? ', saved' : ', empty'}`}>
              <span>{name}</span>
              <div>
                <strong>{isSaved ? 'Journey saved' : 'Empty slot'}</strong>
                <small>{isSaved ? 'Continue your saved adventure' : 'A new path awaits'}</small>
              </div>
              {isReplacing ? (
                <div className="save-slot-confirm" role="group" aria-label={`Replace save slot ${name}`}>
                  <small>Replace this save?</small>
                  <button onClick={() => onReplaceConfirm(slot)}>Replace</button>
                  <button className="save-cancel" onClick={onReplaceCancel}>Keep</button>
                </div>
              ) : isSaved ? (
                <div className="save-slot-actions">
                  <button onClick={() => onOpen(slot)}><Save size={14} /> Open</button>
                  <button className="save-replace" onClick={() => onReplaceRequest(slot)}>New</button>
                </div>
              ) : (
                <button onClick={() => onCreate(slot)}>New Journey</button>
              )}
            </section>
          )
        })}
      </div>
    </main>
  )
}
