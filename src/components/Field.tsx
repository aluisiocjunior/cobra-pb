import type { ReactNode } from 'react'

/** Campo de formulário com rótulo. */
export default function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="field">
      <label>{label}</label>
      {children}
    </div>
  )
}
