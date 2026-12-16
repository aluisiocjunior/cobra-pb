import { Check } from 'lucide-react'
import type { Option } from '../lib/options'

interface Props<T> {
  options: Option<T>[]
  value: T
  onChange: (value: T) => void
  /** Permite desmarcar clicando de novo na opção escolhida (usa `emptyValue`). */
  emptyValue?: T
}

/** Grade de opções com seleção única (chips). */
export default function ChoiceChips<T extends string | boolean>({
  options,
  value,
  onChange,
  emptyValue,
}: Props<T>) {
  return (
    <div className="choice-grid">
      {options.map((option) => {
        const selected = value === option.value
        return (
          <div
            key={option.label}
            className={`choice-chip ${selected ? 'selected' : ''}`}
            onClick={() =>
              onChange(selected && emptyValue !== undefined ? emptyValue : option.value)
            }
          >
            {selected && <Check size={12} className="icon-inline" />}
            {option.label}
          </div>
        )
      })}
    </div>
  )
}
