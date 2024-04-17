import { create } from 'zustand'

type State = {
  pageTitle: string
  autoPlay: boolean | null
}

type Action = {
  setPageTitle: (pageTitle: State['pageTitle']) => void
  setAutoPlay: (pageTitle: State['autoPlay']) => void
}

export const usePageStore = create<State & Action>((set) => ({
  pageTitle: '',
  autoPlay: null,
  setPageTitle: (pageTitle) => set(() => ({ pageTitle: pageTitle })),
  setAutoPlay: (autoPlay) => set(() => ({ autoPlay: autoPlay })),
}))
