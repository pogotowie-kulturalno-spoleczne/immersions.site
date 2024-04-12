import PageTitle from '@/components/Content/PageTitle'
import SlidedownContent from '@/components/Content/SlidedownContent'
import PlusMinusIcon from '@/components/Icons/PlusMinusIcon'
import { useEffect, useMemo, useState } from 'react'
import slugify from 'slugify'

type Props = {
  id?: string|number
  title: string
  children: React.ReactNode
  initiallyOpen?: boolean
  setOpen?: (open: boolean) => void
}

export default function CollapsibleRow({ id = '', title, children, initiallyOpen = false, setOpen: setOpenParent }: Props) {
  const [open, setOpen] = useState<boolean>(initiallyOpen)
  const heightMargin = 50;
  const identifier = useMemo(() => `${id}` ?? slugify(title, { lower: true }), [id, title])
  useEffect(() => {
    if (setOpenParent) {
      setOpenParent(open)
    }
  }, [open, setOpenParent])
  return (
    <>
      <div className='ml-10 sm:ml-16 h-[1px] border-t border-offwhite first:hidden'></div>
      <div className='flex flex-col gap-y-2 mt-4 mb-2'>
        <button className='flex flex-row gap-x-4' onClick={() => setOpen(!open)} aria-controls={identifier} aria-expanded={open}>
          <div className='w-6 sm:w-12'>
            <PlusMinusIcon open={open} className='w-6 h-6 sm:w-10 sm:h-10 fill-offwhite' />
          </div>
          <PageTitle size={2} className='text-left text-xl sm:text-3xl lg:text-4xl'>
            {title}
          </PageTitle>
        </button>
        <SlidedownContent id={identifier} open={open} heightMargin={heightMargin}>
          <div className='mb-2 font-light pl-10 sm:pl-16 text-offwhite'>{children}</div>
        </SlidedownContent>
      </div>
    </>
  )
}