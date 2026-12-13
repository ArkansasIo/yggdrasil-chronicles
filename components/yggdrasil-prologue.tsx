'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Volume2, VolumeX } from 'lucide-react'
import { prologuePages } from '@/lib/yggdrasil-data'

type Props = {
  page: number
  onPageChange: (page: number) => void
  onEditCharacter: () => void
  onEnterWorld: () => void
}

export function YggdrasilPrologue({ page, onPageChange, onEditCharacter, onEnterWorld }: Props) {
  const [speaking, setSpeaking] = useState(false)
  const story = prologuePages[page]

  useEffect(() => {
    setSpeaking(false)
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel()
    }
  }, [page])

  const listen = () => {
    if (!('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(`${story.speaker}. ${story.text}`)
    utterance.onend = () => setSpeaking(false)
    utterance.onerror = () => setSpeaking(false)
    setSpeaking(true)
    window.speechSynthesis.speak(utterance)
  }

  const stop = () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()
    setSpeaking(false)
  }

  return (
    <section className="prologue-card" aria-live="polite" aria-labelledby="prologue-title">
      <header className="prologue-heading">
        <div><p className="gold-kicker">Prologue · {page + 1} / {prologuePages.length}</p><h1 id="prologue-title">{story.title}</h1></div>
      </header>
      <Image className="prologue-image" src="/yggdrasil-chronicles/yggdrasil-grove.png" width={1000} height={620} alt="A lantern-lit path through the forest beneath Yggdrasil" priority />
      <div className="narration-card"><strong>{story.speaker}</strong><p>{story.text}</p></div>
      <div className="prologue-controls">
        <button className="quiet-button" onClick={listen} aria-label="Listen to narration"><Volume2 size={15} /> Listen</button>
        <button className="quiet-button" onClick={stop} disabled={!speaking} aria-label="Stop narration"><VolumeX size={15} /> Stop</button>
      </div>
      <div className="prologue-actions">
        <button className="quiet-button" disabled={page === 0} onClick={() => onPageChange(Math.max(0, page - 1))}><ArrowLeft size={15} /> Previous</button>
        <button className="primary-button" onClick={() => page < prologuePages.length - 1 ? onPageChange(page + 1) : onEnterWorld()}>{page < prologuePages.length - 1 ? 'Continue' : 'Enter Ashroot Reach'} <ArrowRight size={16} /></button>
      </div>
      <button className="quiet-button edit-character-button" onClick={onEditCharacter}>Edit Character</button>
    </section>
  )
}
