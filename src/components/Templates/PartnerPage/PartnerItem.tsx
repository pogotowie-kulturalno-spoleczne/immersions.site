'use client'

import PortableTextSection from '@/components/Content/PortableTextSection'
import CollapsibleRow from '../ActivityPage/CollapsibleRow'
import BorderBox from '@/components/Content/BorderBox'
import Link from 'next/link'
import { getSingletonPageUrl, hasContent } from '@/components/Content/helpers'
import { useState } from 'react'
import PartnerImage from './PartnerImage'

type Props = {
  partner: SinglePartnerDocument
  id?: string
}

const partnerSlug = (slug: string) => {
  return getSingletonPageUrl('partnerPage', slug)
} 

export default function PartnerItem ({ partner, id = '' }: Props) {
  const [isOpen, setIsOpen] = useState<boolean>(false)
  return (
    <CollapsibleRow persistState={true} setOpen={setIsOpen} id={id} title={partner.title}>
      <div className='flex flex-col gap-y-6 mt-2 mb-4'>
        <div>
          {partner?.logoHover && (
            <div className='float-left pt-2 pr-3 pb-2'>
              <PartnerImage partner={partner} className='max-h-20 max-w-32' />
            </div>
          )}
          {partner?.introText && hasContent(partner?.introText) && <PortableTextSection content={partner.introText} />}
        </div>
        <div className='flex justify-between md:items-center gap-x-4 gap-y-4 md:gap-y-8 flex-col md:flex-row'>
          {partner.links && (
            <>
              <div className='hidden md:block'>
                <BorderBox className='px-4 flex justify-between gap-x-4 lg:gap-x-5 font-extralight uppercase'>
                  {partner.links.map((link, index) => (
                    <Link key={index} href={link.url} target='_blank' tabIndex={isOpen ? 0 : -1} className='hover:underline'>{link.title}</Link>
                  ))}
                </BorderBox>
              </div>
              <div className='flex md:hidden flex-col justify-center gap-y-4'>
                {partner.links.map((link, index) => (
                  <Link key={index} href={link.url} target='_blank' tabIndex={isOpen ? 0 : -1}>
                    <BorderBox hover={true} className='px-4 py-2 font-euro-technic-extended uppercase text-center'>
                      {link.title}
                    </BorderBox>
                  </Link>
                ))}
              </div>
            </>
          )}
          <Link href={partnerSlug(partner.slug.current) ?? ''} className='md:ml-auto' tabIndex={isOpen ? 0 : -1}>
            <BorderBox hover={true} className='px-4 w-full py-2 md:py-0 font-euro-technic-extended uppercase text-center'>
              Read more<span className='sr-only'> about {partner.title}</span>
            </BorderBox>
          </Link>
        </div>
      </div>
    </CollapsibleRow>
  )
}