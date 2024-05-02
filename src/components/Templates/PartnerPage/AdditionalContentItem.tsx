'use client'

import PortableTextSection from '@/components/Content/PortableTextSection'
import CollapsibleRow from '../ActivityPage/CollapsibleRow'
import BorderBox from '@/components/Content/BorderBox'
import { hasContent, hasLinkContent } from '@/components/Content/helpers'
import { useState } from 'react'
import Link from '@/components/Content/Link'
import { LinkTitle } from '@/components/Content/LinkTitle'

type Props = {
  item: AdditionalPartnerContentItem
  id?: string
}

export default function AdditionalContentItem({ item, id }: Props) {
  const [isOpen, setIsOpen] = useState<boolean>(false)
  return (
    <CollapsibleRow persistState={true} setOpen={setIsOpen} id={id ?? ''} title={item.title}>
      <div className='flex flex-col gap-y-6 mt-2 mb-4'>
        {item?.content && hasContent(item.content) && <PortableTextSection content={item.content} />}
        {item?.displayReadMoreLink !== false && item?.readMoreLink && hasLinkContent(item.readMoreLink) && (
          <div className='sm:flex'>
            <Link link={item.readMoreLink} isTabable={isOpen}>
              <BorderBox hover={true} className='px-4 py-2 md:py-0 font-euro-technic-extended uppercase text-center sm:text-left'>
                <LinkTitle link={item.readMoreLink} />
              </BorderBox>
            </Link>
          </div>
        )}
      </div>
    </CollapsibleRow>
  )
}
