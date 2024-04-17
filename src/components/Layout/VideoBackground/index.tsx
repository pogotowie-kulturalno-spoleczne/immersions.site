import { cookies } from 'next/headers'
import Inner from './Inner'

export default async function VideoBackground() {
  const cookieStore = cookies()
  const autoPlayValue = cookieStore.get('shouldAutoPlay')
  const autoPlay = autoPlayValue?.value !== 'false'
  return (
    <Inner autoPlay={autoPlay} />
  )
}