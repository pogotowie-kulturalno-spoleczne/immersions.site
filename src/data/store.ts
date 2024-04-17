import { create } from 'zustand'

type State = {
  pageTitle: string
  didAutoPlay: boolean | null
}

type Action = {
  setPageTitle: (pageTitle: State['pageTitle']) => void
  setDidAutoPlay: (pageTitle: State['didAutoPlay']) => void
}

export const usePageStore = create<State & Action>((set) => ({
  pageTitle: '',
  didAutoPlay: null,
  setPageTitle: (pageTitle) => set(() => ({ pageTitle: pageTitle })),
  setDidAutoPlay: (didAutoPlay) => set(() => ({ didAutoPlay: didAutoPlay })),
}))
