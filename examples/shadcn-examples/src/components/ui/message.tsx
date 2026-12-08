import * as React from 'react'
import {BotIcon, UserIcon} from 'lucide-react'

import {cn} from '@/lib/utils'
import {Avatar, AvatarFallback} from '@/components/ui/avatar'
import {Bubble} from '@/components/ui/bubble'

function Message({className, from = 'assistant', children, ...props}: React.ComponentProps<'div'> & {from?: 'user' | 'assistant'}) {
  return (
    <div data-slot="message" data-from={from} className={cn('flex items-start gap-3', from === 'user' && 'flex-row-reverse', className)} {...props}>
      <Avatar className="size-7"><AvatarFallback>{from === 'user' ? <UserIcon className="size-3.5" /> : <BotIcon className="size-3.5" />}</AvatarFallback></Avatar>
      <div className={cn('flex min-w-0 flex-col gap-1', from === 'user' && 'items-end')}>{children}</div>
    </div>
  )
}

function MessageContent({className, ...props}: React.ComponentProps<typeof Bubble>) {
  return <Bubble className={className} {...props} />
}

function MessageMeta({className, ...props}: React.ComponentProps<'p'>) {
  return <p data-slot="message-meta" className={cn('text-muted-foreground text-xs', className)} {...props} />
}

export {Message, MessageContent, MessageMeta}
