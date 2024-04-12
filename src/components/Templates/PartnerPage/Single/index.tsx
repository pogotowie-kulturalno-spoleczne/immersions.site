'use client'

import BorderBox from '@/components/Content/BorderBox'
import PageTitle from '@/components/Content/PageTitle'
import PortableTextSection from '@/components/Content/PortableTextSection'
import TextFit from '@/components/Content/TextFit'
import Section from '@/components/Layout/Section'
import Main from '@/components/Layout/Section/Main'
import { usePageStore } from '@/data/store'
import Link from 'next/link'
import { useEffect } from 'react'
import PartnerImage from '../PartnerImage'

export default function SinglePartnerPage ({
  data,
}: {
  data: SinglePartnerPage
}) {
  const setPageTitle = usePageStore((state) => state.setPageTitle)
  useEffect(() => setPageTitle(data.page.parentPageTitle ?? 'Partner'), [data.page.parentPageTitle, setPageTitle])
  return (
    <Main className='mt-14 mb-32'>
      <Section>
        <div className='mx-auto w-full max-w-3xl flex flex-col gap-y-4 text-offwhite'>
          <div>
            <PageTitle>
              <TextFit maxHeight={75} text={data.page.title} />
            </PageTitle>
            <div className='h-[1px] border-t border-offwhite first:hidden'></div>
          </div>
          <div>
            {data.page?.logoHover && (
              <div className='float-left pt-2 pr-3 pb-2'>
                <PartnerImage partner={data.page} className='max-h-32 max-w-40' />
              </div>
            )}
            {data.page?.introText && <PortableTextSection fontWeight='thin' content={data.page.introText} />}
          </div>
          {data.page?.content && <PortableTextSection content={data.page.content} />}

          {data.page.links && (
            <div className='flex mt-4'>
              <div className='hidden sm:block'>
                <BorderBox className='px-4 flex justify-between gap-x-6 font-extralight uppercase'>
                  {data.page.links.map((link, index) => (
                    <Link key={index} href={link.url} target='_blank' className='hover:underline'>{link.title}</Link>
                  ))}
                </BorderBox>
              </div>
              <div className='sm:hidden flex flex-grow flex-col justify-center gap-y-4'>
                {data.page.links.map((link, index) => (
                  <BorderBox key={index} className='px-4 py-2 font-euro-technic-extended uppercase text-center'>
                    <Link href={link.url} target='_blank'>{link.title}</Link>
                  </BorderBox>
                ))}
              </div>
            </div>
          )}
          
        </div>
      </Section>
    </Main>
  )
}