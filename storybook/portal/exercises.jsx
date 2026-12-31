import React, { useEffect, useState } from 'react'
import { GuidanceDemo } from '../../src/docs/guidance-demos'
import { ReviewExample } from '../../src/docs/review-demo'
import { ColorReviewCard } from '../../src/agent-ui/color-review'
import { exampleDiscussion, readableComparison } from '../../src/agent-ui/color-discussion'
import { Architecture } from './Architecture'
import { Builder } from './Builder'
import { Discovery } from './Discovery'
import './exercises.css'

function Colors() {
  const [snapshot, setSnapshot] = useState('')
  useEffect(() => {
    if (!crypto.subtle) return
    const bytes = new TextEncoder().encode(JSON.stringify(exampleDiscussion))
    crypto.subtle
      .digest('SHA-256', bytes)
      .then((hash) =>
        setSnapshot(Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, '0')).join('')),
      )
  }, [])
  const review = { kind: 'arve-color-discussion/1', discussion: exampleDiscussion, snapshot }
  if (!crypto.subtle) return <pre>{readableComparison({ ...review, snapshot: 'Lokale Übung' })}</pre>
  return (
    snapshot && (
      <ColorReviewCard
        review={review}
        boundary="Die Auswahl gilt nur für dieses Gespräch. Sie speichert und veröffentlicht keine Regel."
      />
    )
  )
}

export default function Exercise({ name }) {
  if (name === 'architecture') return <Architecture />
  if (name === 'builder') return <Builder />
  if (name === 'discovery') return <Discovery />
  if (name === 'review') return <ReviewExample />
  if (name === 'colors') return <Colors />
  return <GuidanceDemo kind={name} />
}
