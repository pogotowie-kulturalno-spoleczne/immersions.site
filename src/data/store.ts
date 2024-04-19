import { create } from 'zustand'

type State = {
  pageTitle: string
  didAutoPlay: boolean | null
  isPlaying: boolean
}

type Action = {
  setPageTitle: (pageTitle: State['pageTitle']) => void
  setDidAutoPlay: (pageTitle: State['didAutoPlay']) => void
  setIsPlaying: (isPlaying: State['isPlaying']) => void
}

export const usePageStore = create<State & Action>((set) => ({
  pageTitle: '',
  didAutoPlay: null,
  isPlaying: false,
  setPageTitle: (pageTitle) => set(() => ({ pageTitle: pageTitle })),
  setDidAutoPlay: (didAutoPlay) => set(() => ({ didAutoPlay: didAutoPlay })),
  setIsPlaying: (isPlaying) => set(() => ({ isPlaying: isPlaying }))
}))
