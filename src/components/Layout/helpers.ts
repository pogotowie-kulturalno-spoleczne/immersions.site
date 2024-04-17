import { cookies, draftMode } from 'next/headers'

export const shouldAutoPlay = (): boolean => {
  const cookieStore = cookies()
  const autoPlayValue = cookieStore.get('shouldAutoPlay')
  return autoPlayValue?.value !== 'false'
}