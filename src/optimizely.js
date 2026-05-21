import { createInstance } from '@optimizely/react-sdk'

const sdkKey = import.meta.env.VITE_OPTIMIZELY_SDK_KEY

export const optimizely = createInstance({
  sdkKey: sdkKey || 'placeholder-no-sdk-key-set',
  datafileOptions: {
    autoUpdate: true,
    updateInterval: 1_000,
  },
})

function getOrCreateAnonId() {
  if (typeof window === 'undefined') return 'ssr-user'
  const existing = window.localStorage.getItem('pcu_user_id')
  if (existing) return existing
  const fresh = `pcu-${Math.random().toString(36).slice(2)}-${Date.now()}`
  window.localStorage.setItem('pcu_user_id', fresh)
  return fresh
}

export const optimizelyUser = {
  id: getOrCreateAnonId(),
  attributes: {
    partner_tier: 'gold',
    audience: 'business',
    region: 'EMEA',
    is_returning_partner: true,
    company_size: 'enterprise',
    country: 'SE',
  },
}
