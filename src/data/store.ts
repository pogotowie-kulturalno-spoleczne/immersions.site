import { create } from 'zustand'

type State = {
  pageTitle: string
  didAutoplay: boolean | null
}

type Action = {
  setPageTitle: (pageTitle: State['pageTitle']) => void
  setAutoplayState: (didAutoplay: State['didAutoplay']) => void
}

export const usePageStore = create<State & Action>((set) => ({
  pageTitle: '',
  didAutoplay: null,
  setPageTitle: (pageTitle) => set(() => ({ pageTitle: pageTitle })),
  setAutoplayState: (didAutoplay) => set(() => ({ didAutoplay: didAutoplay })),
}))
