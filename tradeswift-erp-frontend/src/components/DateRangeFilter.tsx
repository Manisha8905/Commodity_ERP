import { ArrowRight, X } from 'lucide-react'
import { DateInputDmy } from './DateInputDmy'

/** Compact "From → To" date range control for list filter bars. Values are YYYY-MM-DD. */
export function DateRangeFilter({
  from,
  to,
  onFromChange,
  onToChange,
  onClear,
}: {
  from: string
  to: string
  onFromChange: (iso: string) => void
  onToChange: (iso: string) => void
  onClear?: () => void
}) {
  const hasValue = Boolean(from || to)
  return (
    <div className="flex h-10 w-full min-w-0 items-center rounded-lg border border-slate-200 bg-white shadow-xs transition-colors focus-within:border-brand-500 focus-within:ring-[3px] focus-within:ring-brand-500/15 hover:border-slate-300 sm:w-auto">
      <span className="shrink-0 pl-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400">From</span>
      <DateInputDmy bare value={from} onChange={onFromChange} aria-label="From date" className="min-w-0 flex-1 sm:w-[132px] sm:flex-none" />
      <ArrowRight size={14} className="shrink-0 text-slate-300" aria-hidden="true" />
      <span className="shrink-0 pl-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">To</span>
      <DateInputDmy bare value={to} onChange={onToChange} aria-label="To date" className="min-w-0 flex-1 sm:w-[132px] sm:flex-none" />
      {onClear && hasValue && (
        <button
          type="button"
          onClick={onClear}
          title="Clear dates"
          aria-label="Clear dates"
          className="mr-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
        >
          <X size={14} />
        </button>
      )}
    </div>
  )
}
