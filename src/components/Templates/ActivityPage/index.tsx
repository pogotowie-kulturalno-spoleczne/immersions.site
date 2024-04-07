'use client'

import PageTitle from '@/components/Content/PageTitle';
import PortableTextSection from '@/components/Content/PortableTextSection';
import PlusMinusIcon from '@/components/Icons/PlusMinusIcon';
import Section from '@/components/Layout/Section';
import Main from '@/components/Layout/Section/Main';
import { usePageStore } from '@/data/store';
import { PortableText } from '@portabletext/react';
import { useEffect, useState } from 'react';

const ActivityRow = ({ activity }: { activity: ActivityDocument }) => {
  const [open, setOpen] = useState<boolean>(false)
  return (
    <>
      <div className='ml-10 sm:ml-16 h-[1px] border-t border-offwhite first:hidden'></div>
      <div className='flex flex-col gap-y-2 mt-4 mb-2'>
        <button className='flex flex-row gap-x-4' onClick={() => setOpen(!open)}>
          <div className='w-6 sm:w-12'>
            <PlusMinusIcon open={open} className='w-6 h-6 sm:w-10 sm:h-10 fill-offwhite' />
          </div>
          <PageTitle size={2} className='text-xl sm:text-3xl'>
            {activity.title}
          </PageTitle>
        </button>
        <div className={`${open ? 'max-h-[100rem]' : 'max-h-0'} overflow-hidden transition-all pl-10 sm:pl-16 text-offwhite`}>
          <p className='mb-2'>{activity.content}</p>
        </div>
      </div>
    </>
  )
}

export default function ActivityPage ({
  data,
}: {
  data: ActivityPage
}) {
  const setPageTitle = usePageStore((state) => state.setPageTitle)
  useEffect(() => setPageTitle(data.page?.title ?? 'Activities'), [data.page?.title, setPageTitle])
  
  return (
    <Main className='mt-14 mb-20'>
      <Section className='flex flex-col gap-y-4'>
        <div className='mx-auto max-w-2xl flex flex-col gap-y-12'>
          {data.page?.content && <PortableTextSection content={data.page.content} />}

          {data.activities && (
            <div className='flex flex-col'>
              {data.activities.map((activity, index) => (
                <ActivityRow key={index} activity={activity} />
              ))}
            </div>
          )}
        </div>
      </Section>
    </Main>
  )
}