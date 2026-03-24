import { memo, useCallback } from 'react'

interface Option {
  label: string
  value: string
}

interface MultiSelectProps {
  label: string
  options: Option[]
  value: string[]
  onChange: (next: string[]) => void
}

export const MultiSelect = memo(function MultiSelect({ label, options, value, onChange }: MultiSelectProps) {
  const toggle = useCallback((target: string) => {
    onChange(value.includes(target) ? value.filter((v) => v !== target) : [...value, target])
  }, [onChange, value])

  return (
    <details className="relative">
      <summary className="cursor-pointer list-none rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700">
        {label} {value.length ? `(${value.length})` : ''}
      </summary>
      <div className="absolute z-20 mt-1 w-56 rounded-md border border-slate-200 bg-white p-2 shadow-lg">
        {options.map((opt) => (
          <label key={opt.value} className="flex cursor-pointer items-center gap-2 rounded px-1 py-1 text-sm hover:bg-slate-50">
            <input type="checkbox" checked={value.includes(opt.value)} onChange={() => toggle(opt.value)} />
            {opt.label}
          </label>
        ))}
      </div>
    </details>
  )
})
