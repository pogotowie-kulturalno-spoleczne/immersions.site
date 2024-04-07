import PageTitle from '@/components/Content/PageTitle'
import PlusMinusIcon from '@/components/Icons/PlusMinusIcon'
import { useState } from 'react'

type Props = {
  title: string
  children: React.ReactNode
}

export default function CollapsibleRow({ title, children }: Props) {
  const [open, setOpen] = useState<boolean>(false)
  return (
    <>
      <div className='ml-10 sm:ml-16 h-[1px] border-t border-offwhite first:hidden'></div>
      <div className='flex flex-col gap-y-2 mt-4 mb-2'>
        <button className='flex flex-row gap-x-4' onClick={() => setOpen(!open)}>
          <div className='w-6 sm:w-12'>
            <PlusMinusIcon open={open} className='w-6 h-6 sm:w-10 sm:h-10 fill-offwhite' />
          </div>
          <PageTitle size={2} className='text-xl sm:text-3xl lg:text-4xl'>
            {title}
          </PageTitle>
        </button>
        <div className={`${open ? 'max-h-[500rem]' : 'max-h-0'} overflow-hidden font-light transition-all pl-10 sm:pl-16 text-offwhite`}>
          <div className='mb-2'>{children}</div>
        </div>
      </div>
    </>
  )
}