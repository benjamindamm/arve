import * as React from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import {ChevronLeftIcon, ChevronRightIcon} from 'lucide-react'

import {cn} from '@/lib/utils'
import {Button} from '@/components/ui/button'

type CarouselContextValue = {api: ReturnType<typeof useEmblaCarousel>[1] | null; scrollPrev: () => void; scrollNext: () => void; canScrollPrev: boolean; canScrollNext: boolean}
const CarouselContext = React.createContext<CarouselContextValue | null>(null)

function useCarousel() {
  const context = React.useContext(CarouselContext)
  if (!context) throw new Error('useCarousel must be used within a Carousel')
  return context
}

function Carousel({className, children, ...props}: React.ComponentProps<'div'>) {
  const [viewport, emblaApi] = useEmblaCarousel({align: 'start'})
  const [canScrollPrev, setCanScrollPrev] = React.useState(false)
  const [canScrollNext, setCanScrollNext] = React.useState(true)
  React.useEffect(() => {
    if (!emblaApi) return
    const update = () => { setCanScrollPrev(emblaApi.canScrollPrev()); setCanScrollNext(emblaApi.canScrollNext()) }
    update()
    emblaApi.on('select', update)
    emblaApi.on('reInit', update)
    return () => { emblaApi.off('select', update); emblaApi.off('reInit', update) }
  }, [emblaApi])
  return (
    <CarouselContext.Provider value={{api: emblaApi ?? null, scrollPrev: () => emblaApi?.scrollPrev(), scrollNext: () => emblaApi?.scrollNext(), canScrollPrev, canScrollNext}}>
      <div ref={viewport} className={cn('relative overflow-hidden', className)} {...props}>{children}</div>
    </CarouselContext.Provider>
  )
}

function CarouselContent({className, ...props}: React.ComponentProps<'div'>) {
  return <div className={cn('flex', className)} {...props} />
}

function CarouselItem({className, ...props}: React.ComponentProps<'div'>) {
  return <div className={cn('min-w-0 shrink-0 grow-0 basis-full pl-4', className)} {...props} />
}

function CarouselPrevious({className, ...props}: React.ComponentProps<typeof Button>) {
  const {scrollPrev, canScrollPrev} = useCarousel()
  return <Button variant="outline" size="icon" className={cn('absolute top-1/2 -left-3 size-8 -translate-y-1/2 rounded-full', className)} disabled={!canScrollPrev} onClick={scrollPrev} {...props}><ChevronLeftIcon /></Button>
}

function CarouselNext({className, ...props}: React.ComponentProps<typeof Button>) {
  const {scrollNext, canScrollNext} = useCarousel()
  return <Button variant="outline" size="icon" className={cn('absolute top-1/2 -right-3 size-8 -translate-y-1/2 rounded-full', className)} disabled={!canScrollNext} onClick={scrollNext} {...props}><ChevronRightIcon /></Button>
}

export {Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext}
