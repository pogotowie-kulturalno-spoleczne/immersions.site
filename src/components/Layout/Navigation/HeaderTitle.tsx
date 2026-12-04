'use client'

import tt from '@/app/styling/TransparentText.module.scss'
//import SlidedownContent from '@/components/Content/SlidedownContent'

type Props = {
  pageTitle: string
}

export default function HeaderTitle({ pageTitle }: Props) {
  return (
    <>
      {pageTitle && (
        <p aria-hidden='true' className={`${tt['transparent-text-plain-inverse']} text-base xs:text-2xl sm:text-3xl lg:text-4xl sm:pr-[2px] font-euro-technic-extended uppercase text-offwhite`}>
          {pageTitle}
        </p>
      )}
      {/*
      <SlidedownContent allowOverflow={true} open={pageTitle ? true : false}>
        <PageTitle className={`${tt['transparent-text-plain-inverse']} text-base xs:text-2xl sm:text-3xl lg:text-4xl sm:pr-[2px]`}>
          {pageTitle}
        </PageTitle>
      </SlidedownContent>
      */}
    </>
  )
}