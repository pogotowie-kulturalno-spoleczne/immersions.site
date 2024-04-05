import { create } from 'zustand'

type State = {
  pageTitle: string
}

type Action = {
  setPageTitle: (pageTitle: State['pageTitle']) => void
}

export const usePageStore = create<State & Action>((set) => ({
  pageTitle: '',
  setPageTitle: (pageTitle) => set(() => ({ pageTitle: pageTitle })),
}))
