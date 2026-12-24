import { useSyncExternalStore } from 'react'

const subscribe = () => () => {}

/** False in the prerendered HTML and during hydration, then true. Use it for
 *  anything that depends on today's date, which would otherwise be frozen at
 *  build time. */
export function useHydrated() {
  return useSyncExternalStore(subscribe, () => true, () => false)
}
