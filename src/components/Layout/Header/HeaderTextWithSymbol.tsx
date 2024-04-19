'use client'

import DotsIcon from '@/components/Icons/DotsIcon'
import { usePageStore } from '@/data/store'

type Props = {
  data: FrontPage
  shouldAutoPlay: boolean
}

export default function HeaderTextWithSymbol({ data, shouldAutoPlay }: Props) {
  const didAutoplay = usePageStore((state) => state.didAutoPlay)
  const isPlaying = usePageStore((state) => state.isPlaying)
  const displayText = isPlaying || !shouldAutoPlay || didAutoplay === null || (shouldAutoPlay && didAutoplay === true)
  return (
    <div className={`${displayText ? '' : 'opacity-0'} transition-opacity flex flex-col-reverse sm:flex-row items-center gap-y-16 sm:gap-y-32 gap-x-12 justify-center`}>
      {data.page?.heading && (
        <div className='text-offwhite font-eina text-lg sm:text-xl xl:text-lg 2xl:text-xl uppercase text-center sm:text-right'>
          {data.page.heading}
        </div>
      )}
      <DotsIcon className='w-24 min-h-12 sm:w-32 fill-offwhite' />
    </div>
  )
}