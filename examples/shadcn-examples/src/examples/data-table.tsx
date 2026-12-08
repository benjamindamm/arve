import * as React from 'react'
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from '@tanstack/react-table'
import {ArrowUpDown} from 'lucide-react'

import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow} from '@/components/ui/table'
import {Button} from '@/components/ui/button'

type Row = {component: string; status: string; pages: number}

const data: Row[] = [
  {component: 'Button', status: 'Geprüft', pages: 1},
  {component: 'Checkbox', status: 'Entwurf', pages: 1},
  {component: 'Dialog', status: 'Geprüft', pages: 2},
  {component: 'Switch', status: 'Geprüft', pages: 1},
]

const columns: ColumnDef<Row>[] = [
  {
    accessorKey: 'component',
    header: ({column}) => (
      <Button variant="ghost" size="sm" className="-ml-3" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
        Komponente <ArrowUpDown className="size-3" />
      </Button>
    ),
  },
  {accessorKey: 'status', header: 'Status'},
  {accessorKey: 'pages', header: 'Seiten'},
]

export function DataTableExample() {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const table = useReactTable({data, columns, state: {sorting}, onSortingChange: setSorting, getCoreRowModel: getCoreRowModel(), getSortedRowModel: getSortedRowModel()})
  return (
    <div className="w-full max-w-md rounded-md border">
      <Table>
        <TableHeader>
          {table.getHeaderGroups().map(headerGroup => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map(header => <TableHead key={header.id}>{header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}</TableHead>)}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {table.getRowModel().rows.map(row => (
            <TableRow key={row.id}>
              {row.getVisibleCells().map(cell => <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>)}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
