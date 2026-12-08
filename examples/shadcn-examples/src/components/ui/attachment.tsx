import * as React from 'react'
import {FileTextIcon, PaperclipIcon, XIcon} from 'lucide-react'

import {cn} from '@/lib/utils'

function Attachment({className, children, ...props}: React.ComponentProps<'div'>) {
  return <div data-slot="attachment" className={cn('bg-muted/40 inline-flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-sm', className)} {...props}>{children}</div>
}

function AttachmentIcon({className, ...props}: React.ComponentProps<'span'>) {
  return <span data-slot="attachment-icon" className={cn('text-muted-foreground flex items-center', className)} {...props}><FileTextIcon className="size-4" /></span>
}

function AttachmentContent({className, ...props}: React.ComponentProps<'div'>) {
  return <div data-slot="attachment-content" className={cn('flex min-w-0 flex-col', className)} {...props} />
}

function AttachmentTitle({className, ...props}: React.ComponentProps<'span'>) {
  return <span data-slot="attachment-title" className={cn('max-w-[16rem] truncate font-medium', className)} {...props} />
}

function AttachmentDescription({className, ...props}: React.ComponentProps<'span'>) {
  return <span data-slot="attachment-description" className={cn('text-muted-foreground text-xs', className)} {...props} />
}

function AttachmentAction({className, ...props}: React.ComponentProps<'button'>) {
  return <button type="button" data-slot="attachment-action" className={cn('text-muted-foreground hover:text-foreground ml-1 rounded-sm', className)} {...props}><XIcon className="size-3.5" /><span className="sr-only">Anhang entfernen</span></button>
}

export {Attachment, AttachmentIcon, AttachmentContent, AttachmentTitle, AttachmentDescription, AttachmentAction}
