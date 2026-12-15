'use client'

import Link from 'next/link'
import {useEditorialNavigation} from './editorial-navigation-context'
import type {PresentationCardLink} from './presentation-cards'
import {FoundationCardPreview} from './foundation-card-preview'

export function FoundationCards({cards}: {cards: readonly PresentationCardLink[]}) {
  const display: Array<PresentationCardLink & {draft?: true}> = [...cards]
  for (const card of useEditorialNavigation().cards) {
    display.splice(card.position, 0, {...card, draft: true})
  }
  return <div className="fo-grid">{display.map(card =>
    <Link data-review-block={card.id} key={card.id} href={card.href} className="fo-card">
      <FoundationCardPreview kind={card.preview}/>
      <div className="fo-card-copy">
        <h2>{card.title}<span aria-hidden="true">→</span></h2>
        {card.draft && <small className="fo-card-draft">Entwurf</small>}
        {card.summary && <p>{card.summary}</p>}
      </div>
    </Link>
  )}</div>
}
