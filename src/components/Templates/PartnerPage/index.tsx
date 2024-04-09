'use client'

import PortableTextSection from '@/components/Content/PortableTextSection'
import Section from '@/components/Layout/Section'
import Main from '@/components/Layout/Section/Main'
import { usePageStore } from '@/data/store'
import { useEffect } from 'react'
import CollapsibleRow from '../ActivityPage/CollapsibleRow'
import Image from 'next/image'
import BorderBox from '@/components/Content/BorderBox'
import Link from 'next/link'
import { listPages } from '@/studio/structure/constants'
import { getProductionUrl } from '@/studio/lib/helpers'
import { hasContent } from '@/components/Content/helpers'

const partnerSlug = (slug: string) => {
  const page = listPages.find((page) => page.type === 'partnerPage')
  return getProductionUrl(`/${page?.value}/${slug}`)
} 

export default function PartnerPage ({
  data,
}: {
  data: PartnerPage
}) {
  const setPageTitle = usePageStore((state) => state.setPageTitle)
  useEffect(() => setPageTitle(data.page?.title ?? 'Partners'), [data.page?.title, setPageTitle])
  return (
    <Main className='mt-14 mb-20'>
      <Section>
        <div className='mx-auto max-w-3xl flex flex-col gap-y-12 text-offwhite'>
          {data.page?.content && <PortableTextSection content={data.page.content} />}
          {(data.page.partners && data.page.partners.length > 0) && (
            <div className='flex flex-col'>
              {data.page.partners.map((partner, index) => (
                <CollapsibleRow key={index} id={index} title={partner.title}>
                  <div className='flex flex-col gap-y-6 mt-2 mb-4'>
                    <div>
                      <div className='float-left pt-2 pr-3 pb-2'>
                        <Image loading='eager' src={partner?.logoHover?.asset.url ?? partner?.logo?.asset.url} alt={partner.title} width={200} height={200} className='h-20 w-auto' />
                      </div>
                      {partner?.introText && hasContent(partner?.introText) && <PortableTextSection content={partner.introText} />}
                    </div>
                    <div className='flex justify-between md:items-center gap-x-4 gap-y-4 md:gap-y-8 flex-col md:flex-row'>
                      {partner.links && (
                        <>
                          <div className='hidden md:block'>
                            <BorderBox className='px-4 flex justify-between gap-x-4 lg:gap-x-5 font-extralight uppercase'>
                              {partner.links.map((link, index) => (
                                <Link key={index} href={link.url} target='_blank' className='hover:underline'>{link.title}</Link>
                              ))}
                            </BorderBox>
                          </div>
                          <div className='flex md:hidden flex-col justify-center gap-y-4'>
                            {partner.links.map((link, index) => (
                              <Link key={index} href={link.url} target='_blank' >
                                <BorderBox className='px-4 py-2 font-euro-technic-extended uppercase text-center hover:bg-offwhite hover:text-zinc-800'>
                                  {link.title}
                                </BorderBox>
                              </Link>
                            ))}
                          </div>
                        </>
                      )}
                      <Link href={partnerSlug(partner.slug.current)} className='md:ml-auto'>
                        <BorderBox className='px-4 w-full py-2 md:py-0 font-euro-technic-extended uppercase text-center hover:bg-offwhite hover:text-zinc-800'>
                          Read more
                        </BorderBox>
                      </Link>
                    </div>
                  </div>
                </CollapsibleRow>
              ))}
            </div>
          )}
        </div>        
      </Section>
    </Main>
  )
}
