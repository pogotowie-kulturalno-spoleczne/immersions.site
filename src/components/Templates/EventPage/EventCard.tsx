import BorderBox from '@/components/Content/BorderBox'
import { ionify } from '@/components/Content/helpers'
import TextFit from '@/components/Content/TextFit'
import dayjs from 'dayjs'

type Props = {
  event: EventDocument
  title?: string
}

export default function EventCard({ title, event }: Props) {
  return (
    <div className='mx-auto max-w-2xl flex flex-col gap-y-4 text-offwhite'>
      
      <div className='flex flex-col gap-y-5'>
        {title && (
          <h3 className='font-euro-technic-extended text-5xl uppercase'>
            <TextFit text={title} />
          </h3>
        )}
        <div className='flex gap-4 flex-col xxs:flex-row justify-between'>
          <BorderBox className='px-8 font-light text-center'>
            <time dateTime={event.date}>{dayjs(event.date).format('DD.MM.YYYY')}</time>
          </BorderBox>
          
          {event.activity?.title && (
            <BorderBox className='px-8'>
              <div className='uppercase font-light text-center' dangerouslySetInnerHTML={{__html: ionify(event.activity?.title ?? '')}} />
            </BorderBox>
          )}
        </div>
      </div>

      <div className='flex flex-col gap-y-2'>
        <h2 className='font-euro-technic-extended text-2xl leading-10 uppercase'>
          {event.title} {event.title} {event.title}
        </h2>
        <p className='font-light leading-6'>{event.content}</p>
      </div>
      {event.links && (
        <div className='flex flex-col gap-y-6 md:gap-y-4'>
          {event.linkTitle && (
            <h4 className='font-euro-technic-extended text-xl uppercase'>
              <TextFit maxHeight={40} text={event.linkTitle} />
            </h4>
          )}
          <div className='flex justify-between gap-y-6 gap-x-2 flex-col md:flex-row'>
            {event.links.map((link) => (
              <a href={link.url} target='_blank' key={link.title}>
                <BorderBox className='py-3 md:py-1 px-7 text-center font-euro-technic-extended uppercase  text-offwhite'>
                  {link.title}
                </BorderBox>
              </a> 
            ))}
          </div>
        </div>
      )}
    </div>
  )
}