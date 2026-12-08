import * as React from 'react'
import * as RechartsPrimitive from 'recharts'

import {cn} from '@/lib/utils'

const THEMES = {light: '', dark: '.dark'} as const

export type ChartConfig = Record<string, {label?: React.ReactNode; color?: string}>

type ChartContextProps = {config: ChartConfig}
const ChartContext = React.createContext<ChartContextProps | null>(null)

function useChart() {
  const context = React.useContext(ChartContext)
  if (!context) throw new Error('useChart must be used within a ChartContainer')
  return context
}

function ChartContainer({id, className, children, config, ...props}: React.ComponentProps<'div'> & {config: ChartConfig}) {
  const uniqueId = React.useId()
  const chartId = `chart-${id || uniqueId.replace(/:/g, '')}`
  return (
    <ChartContext.Provider value={{config}}>
      <div data-chart={chartId} data-slot="chart" className={cn('aspect-video w-full text-xs', className)} {...props}>
        <style dangerouslySetInnerHTML={{__html: Object.entries(THEMES).map(([theme, prefix]) => `${prefix} [data-chart=${chartId}] {${Object.entries(config).map(([key, item]) => `--color-${key}: ${item.color};`).join('')}}`).join('')}} />
        <RechartsPrimitive.ResponsiveContainer>{children}</RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  )
}

function ChartTooltip(props: React.ComponentProps<typeof RechartsPrimitive.Tooltip>) {
  return <RechartsPrimitive.Tooltip {...props} />
}

type ChartTooltipContentProps = {active?: boolean; payload?: any[]; label?: React.ReactNode; className?: string; hideLabel?: boolean; config?: ChartConfig}
function ChartTooltipContent({active, payload, label, className, hideLabel, config}: ChartTooltipContentProps) {
  const {config: contextConfig} = useChart()
  const chartConfig = config ?? contextConfig
  if (!active || !payload?.length) return null
  return (
    <div className={cn('border-border/50 bg-background grid min-w-[8rem] gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs shadow-xl', className)}>
      {!hideLabel && <div className="font-medium">{label}</div>}
      <div className="grid gap-1.5">
        {payload.map((item: any) => {
          const key = `${item.dataKey ?? item.name ?? 'value'}`
          const itemConfig = chartConfig[key]
          return (
            <div key={key} className="flex w-full items-center gap-2">
              <div className="size-2.5 shrink-0 rounded-[2px]" style={{backgroundColor: item.color}} />
              <div className="flex flex-1 items-center justify-between gap-2">
                <span className="text-muted-foreground">{itemConfig?.label ?? item.name}</span>
                <span className="text-foreground font-mono font-medium">{item.value}</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export {ChartContainer, ChartTooltip, ChartTooltipContent}
