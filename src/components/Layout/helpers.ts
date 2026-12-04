import Cookies from 'js-cookie'
import { useSyncExternalStore } from 'react'

// Read on the client: a server-side cookie read made every page dynamic (no CDN caching)
export const shouldAutoPlay = (): boolean =>
  Cookies.get('shouldAutoPlay') !== 'false' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches

const noSubscribe = () => () => {}

export const useShouldAutoPlay = (): boolean => useSyncExternalStore(noSubscribe, shouldAutoPlay, () => true)
