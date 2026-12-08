import {Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, PolarAngleAxis, Radar, RadarChart, RadialBar, RadialBarChart, XAxis, YAxis} from 'recharts'

import {ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig} from '@/components/ui/chart'

const monthly = [
  {month: 'Jan', besuche: 186, anmeldungen: 80},
  {month: 'Feb', besuche: 305, anmeldungen: 120},
  {month: 'Mär', besuche: 237, anmeldungen: 98},
  {month: 'Apr', besuche: 273, anmeldungen: 140},
  {month: 'Mai', besuche: 209, anmeldungen: 110},
  {month: 'Jun', besuche: 264, anmeldungen: 150},
]
const config = {
  besuche: {label: 'Besuche', color: 'var(--chart-1)'},
  anmeldungen: {label: 'Anmeldungen', color: 'var(--chart-2)'},
} satisfies ChartConfig
const pieData = [
  {name: 'Formulare', value: 34, fill: 'var(--chart-1)'},
  {name: 'Anzeige', value: 28, fill: 'var(--chart-2)'},
  {name: 'Overlays', value: 19, fill: 'var(--chart-3)'},
  {name: 'Navigation', value: 12, fill: 'var(--chart-4)'},
]
const radarData = [
  {bereich: 'Formulare', abdeckung: 92},
  {bereich: 'Anzeige', abdeckung: 88},
  {bereich: 'Overlays', abdeckung: 74},
  {bereich: 'Navigation', abdeckung: 81},
]
const radialData = [{name: 'Geprüft', value: 72, fill: 'var(--chart-1)'}]

function BarDemo() {
  return <ChartContainer config={config} className="h-64 w-full max-w-md"><BarChart data={monthly}><CartesianGrid vertical={false} /><XAxis dataKey="month" tickLine={false} axisLine={false} /><ChartTooltip content={<ChartTooltipContent />} /><Bar dataKey="besuche" fill="var(--color-besuche)" radius={4} /></BarChart></ChartContainer>
}

export function ChartExample() {
  return <BarDemo />
}

export function ChartBarExample() {
  return <BarDemo />
}

export function ChartAreaExample() {
  return <ChartContainer config={config} className="h-64 w-full max-w-md"><AreaChart data={monthly}><CartesianGrid vertical={false} /><XAxis dataKey="month" tickLine={false} axisLine={false} /><ChartTooltip content={<ChartTooltipContent />} /><Area dataKey="besuche" fill="var(--color-besuche)" fillOpacity={0.4} stroke="var(--color-besuche)" /><Area dataKey="anmeldungen" fill="var(--color-anmeldungen)" fillOpacity={0.4} stroke="var(--color-anmeldungen)" /></AreaChart></ChartContainer>
}

export function ChartLineExample() {
  return <ChartContainer config={config} className="h-64 w-full max-w-md"><LineChart data={monthly}><CartesianGrid vertical={false} /><XAxis dataKey="month" tickLine={false} axisLine={false} /><ChartTooltip content={<ChartTooltipContent />} /><Line dataKey="besuche" stroke="var(--color-besuche)" strokeWidth={2} dot={false} /><Line dataKey="anmeldungen" stroke="var(--color-anmeldungen)" strokeWidth={2} dot={false} /></LineChart></ChartContainer>
}

export function ChartTooltipExample() {
  return <ChartContainer config={config} className="h-64 w-full max-w-md"><LineChart data={monthly}><CartesianGrid vertical={false} /><XAxis dataKey="month" tickLine={false} axisLine={false} /><ChartTooltip content={<ChartTooltipContent />} /><Line dataKey="besuche" stroke="var(--color-besuche)" strokeWidth={2} dot={false} /></LineChart></ChartContainer>
}

export function ChartPieExample() {
  return <ChartContainer config={{}} className="mx-auto h-64 w-full max-w-xs"><PieChart><ChartTooltip content={<ChartTooltipContent hideLabel />} /><Pie data={pieData} dataKey="value" nameKey="name">{pieData.map(entry => <Cell key={entry.name} fill={entry.fill} />)}</Pie></PieChart></ChartContainer>
}

export function ChartRadarExample() {
  return <ChartContainer config={{}} className="mx-auto h-64 w-full max-w-sm"><RadarChart data={radarData}><PolarAngleAxis dataKey="bereich" /><ChartTooltip content={<ChartTooltipContent hideLabel />} /><Radar dataKey="abdeckung" fill="var(--chart-2)" fillOpacity={0.5} stroke="var(--chart-2)" /></RadarChart></ChartContainer>
}

export function ChartRadialExample() {
  return <ChartContainer config={{}} className="mx-auto h-64 w-full max-w-xs"><RadialBarChart data={radialData} innerRadius="40%" outerRadius="90%" startAngle={90} endAngle={-270}><ChartTooltip content={<ChartTooltipContent hideLabel />} /><RadialBar dataKey="value" background /></RadialBarChart></ChartContainer>
}
