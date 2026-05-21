import { useEffect } from 'react'
import { useFlag } from '../useFlag'

export default function ThemeBoot() {
  const { variables, clientReady } = useFlag('dark_mode_default', {
    theme: 'dark',
  })

  useEffect(() => {
    if (!clientReady) return
    const theme = variables.theme === 'light' ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
  }, [clientReady, variables.theme])

  return null
}
