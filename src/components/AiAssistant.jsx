import { useState } from 'react'
import { useFlag } from '../useFlag'

export default function AiAssistant() {
  const { enabled, variables } = useFlag('ai_partner_assistant', {
    label: 'Ask the partner concierge',
    greeting: "Hi — I'm the partner concierge. Ask me about the agenda, tracks, or who's coming.",
  })
  const [open, setOpen] = useState(false)

  if (!enabled) return null

  return (
    <div className="assistant">
      {open && (
        <div className="assistant-panel" role="dialog" aria-label="Partner concierge">
          <strong>Partner concierge</strong>
          <p>{variables.greeting}</p>
        </div>
      )}
      <button className="assistant-button" onClick={() => setOpen((v) => !v)}>
        {open ? 'Close' : variables.label}
      </button>
    </div>
  )
}
