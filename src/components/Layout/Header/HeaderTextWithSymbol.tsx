import { getVideoElement } from '@/components/Content/helpers'
import DotsIcon from '@/components/Icons/DotsIcon'
import { useEffect, useState } from 'react'

export default function HeaderTextWithSymbol({
  data,
}: {
  data: FrontPage
}) {
  const [display, setDisplay] = useState<boolean>(false)
  const [isPlaying, setIsPlaying] = useState<boolean>(false)
  useEffect(() => {
    const video = getVideoElement()
    if (video) {
      video.addEventListener('play', () => setIsPlaying(true))
      video.addEventListener('pause', () => setIsPlaying(false))
      setIsPlaying(!video.paused)
    }
    if (!display) {
      setDisplay(true)
    }
  }, [])
  return (
    <div className={`${!display || !isPlaying ? 'opacity-0' : ''} md:opacity-100 transition-opacity flex flex-col-reverse sm:flex-row items-center gap-y-16 sm:gap-y-32 gap-x-12 justify-center`}>
      {data.page?.heading && (
        <div className='text-offwhite font-eina text-lg sm:text-xl xl:text-lg 2xl:text-xl uppercase text-center sm:text-right'>
          {data.page.heading}
        </div>
      )}
      <DotsIcon className='w-24 min-h-12 sm:w-32 fill-offwhite' />
    </div>
  )
}