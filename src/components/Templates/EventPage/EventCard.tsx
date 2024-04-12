import BorderBox from '@/components/Content/BorderBox'
import TextFit from '@/components/Content/TextFit'
import ActivityBar from '../RecordingPage/RecordingCard/ActivityBar'
import PageTitle from '@/components/Content/PageTitle'
import { hasContent } from '@/components/Content/helpers'
import PortableTextSection from '@/components/Content/PortableTextSection'
import ClickTip from '@/components/ClickTip'
import { Fragment } from 'react'

type Props = {
  event: EventDocument
  title?: string
  className?: string
  isTabable?: boolean
  registrationActive?: boolean
}

export default function EventCard({ title, event, className = '', isTabable = true, registrationActive = true }: Props) {
  return (
    <div className={`${className} flex flex-col gap-y-4 text-offwhite`}>
      
      <div className='flex flex-col gap-y-5'>
        {title && (
          <PageTitle size={3} className='text-5xl'>
            <TextFit text={title} />
          </PageTitle>
        )}
        <ActivityBar isTabable={isTabable} data={event} />
      </div>

      <div className='flex flex-col gap-y-2'>
        <PageTitle size={2} className='text-2xl leading-10'>
          {event.title}
        </PageTitle>
        {event.content && hasContent(event.content) && <PortableTextSection textSize='small' fontWeight='normal' content={event.content} />}
      </div>
      {event.links && (
        <div className='flex flex-col gap-y-6 md:gap-y-4'>
          {event.linkTitle && registrationActive && (
            <PageTitle size={4} className='text-xl'>
              <TextFit maxHeight={40} text={event.linkTitle} />
            </PageTitle>
          )}
          <div className='flex gap-y-6 gap-x-4 flex-col md:flex-row'>
            {registrationActive ? (
              <>
                {event.links.map((link, number) => (
                  <Fragment key={`${number}-slugify(link.title)`}>
                    {link?.url ? (
                      <a href={link.url} target='_blank' tabIndex={isTabable ? 0 : -1}>
                        <BorderBox hover={true} className='py-3 md:py-1 px-7 text-center font-euro-technic-extended uppercase text-offwhite'>
                          {link.title}
                        </BorderBox>
                      </a> 
                    ) : (
                      <ClickTip text='Coming soon' isTabable={isTabable}>
                        <BorderBox className='py-3 md:py-1 px-7 text-center font-euro-technic-extended uppercase text-offwhite opacity-60'>
                          {link.title}
                        </BorderBox>
                      </ClickTip>
                    )}
                  </Fragment>
                ))}
              </>
            ) : (
              <>
                {event.links.map((link, number) => (
                  <Fragment key={`${number}-slugify(link.title)`}>
                    <ClickTip text='Expired' isTabable={isTabable}>
                      <BorderBox className='py-3 md:py-1 px-7 text-center font-euro-technic-extended uppercase text-offwhite opacity-60'>
                        {link.title}
                      </BorderBox>
                    </ClickTip>
                  </Fragment>
                ))}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}