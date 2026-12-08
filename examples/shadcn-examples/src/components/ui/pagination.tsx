import * as React from 'react'
import {ChevronLeftIcon, ChevronRightIcon, MoreHorizontalIcon} from 'lucide-react'

import {cn} from '@/lib/utils'
import {buttonVariants} from '@/components/ui/button'

function Pagination({className, ...props}: React.ComponentProps<'nav'>) {
  return <nav role="navigation" aria-label="Seitennavigation" className={cn('mx-auto flex w-full justify-center', className)} {...props} />
}

function PaginationContent({className, ...props}: React.ComponentProps<'ul'>) {
  return <ul className={cn('flex flex-row items-center gap-1', className)} {...props} />
}

function PaginationItem({...props}: React.ComponentProps<'li'>) {
  return <li {...props} />
}

function PaginationLink({className, isActive, size = 'icon', ...props}: React.ComponentProps<'a'> & {isActive?: boolean; size?: 'icon' | 'default'}) {
  return <a aria-current={isActive ? 'page' : undefined} className={cn(buttonVariants({variant: isActive ? 'outline' : 'ghost', size}), className)} {...props} />
}

function PaginationPrevious({className, ...props}: React.ComponentProps<typeof PaginationLink>) {
  return <PaginationLink aria-label="Vorherige Seite" size="default" className={cn('gap-1 px-2.5', className)} {...props}><ChevronLeftIcon className="size-4" /><span className="hidden sm:block">Zurück</span></PaginationLink>
}

function PaginationNext({className, ...props}: React.ComponentProps<typeof PaginationLink>) {
  return <PaginationLink aria-label="Nächste Seite" size="default" className={cn('gap-1 px-2.5', className)} {...props}><span className="hidden sm:block">Weiter</span><ChevronRightIcon className="size-4" /></PaginationLink>
}

function PaginationEllipsis({className, ...props}: React.ComponentProps<'span'>) {
  return <span aria-hidden className={cn('flex size-9 items-center justify-center', className)} {...props}><MoreHorizontalIcon className="size-4" /><span className="sr-only">Weitere Seiten</span></span>
}

export {Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationPrevious, PaginationNext, PaginationEllipsis}
