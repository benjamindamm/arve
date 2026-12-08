import {Button} from '@/components/ui/button'
import {Bubble} from '@/components/ui/bubble'
import {Message, MessageContent, MessageMeta} from '@/components/ui/message'
import {MessageScroller} from '@/components/ui/message-scroller'
import {Input} from '@/components/ui/input'

export function BubbleExample() {
  return <div className="grid max-w-md gap-2"><Bubble variant="user">Wie binde ich ein Beispiel ein?</Bubble><Bubble variant="assistant">Über ein versioniertes Paket mit Manifest und Protokoll.</Bubble></div>
}

export function MessageExample() {
  return <div className="grid max-w-md gap-4"><Message from="user"><MessageContent variant="user">Wie binde ich ein Beispiel ein?</MessageContent><MessageMeta>14:32</MessageMeta></Message><Message from="assistant"><MessageContent>Über ein versioniertes Paket mit Manifest und Protokoll.</MessageContent><MessageMeta>14:32</MessageMeta></Message></div>
}

export function MessageScrollerExample() {
  return (
    <div className="grid max-w-md gap-2">
      <MessageScroller>
        {Array.from({length: 6}, (_, index) => (
          <Message key={index} from={index % 2 ? 'assistant' : 'user'}>
            <MessageContent variant={index % 2 ? 'assistant' : 'user'}>Nachricht {index + 1}</MessageContent>
          </Message>
        ))}
      </MessageScroller>
      <div className="flex gap-2"><Input placeholder="Antwort schreiben …" aria-label="Antwort" /><Button>Fordern</Button></div>
    </div>
  )
}
