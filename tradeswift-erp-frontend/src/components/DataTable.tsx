import type { ReactNode } from 'react'

export function DataTable({
  columns,
  rows,
  emptyMessage = 'No records found.',
}: {
  columns: { key: string; label: string; render?: (row: Record<string, unknown>) => ReactNode }[]
  rows: Record<string, unknown>[]
  emptyMessage?: string
}) {
  if (!rows.length) {
    return (
      <div className="rounded-lg border border-dashed border-slate-200 px-4 py-12 text-center text-sm text-slate-500">
        {emptyMessage}
      </div>
    )
  }
  return (
    <div className="w-full max-w-full overflow-x-auto overscroll-x-contain rounded-lg border border-slate-200 bg-white">
      <table className="min-w-full w-full divide-y divide-slate-200 text-[13px]">
        <thead className="bg-slate-50">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                className="whitespace-nowrap px-3 py-2.5 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-500 sm:px-4"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {rows.map((row, i) => (
            <tr
              key={(row.id as string) ?? i}
              className="transition-colors duration-150 hover:bg-amber-50/40"
            >
              {columns.map((col) => (
                <td key={col.key} className="whitespace-nowrap px-3 py-2.5 text-slate-700 sm:px-4">
                  {col.render ? col.render(row) : String(row[col.key] ?? '—')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
