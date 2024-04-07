import { ionify } from '@/components/Content/helpers'
import TextFit from '@/components/Content/TextFit'
import dayjs from 'dayjs'

type Props = {
  event: EventDocument
}

export default function EventCard({ event }: Props) {
  return (
    <div className='mx-auto max-w-2xl flex flex-col text-offwhite'>
      
      <h3 className='font-euro-technic-extended text-5xl uppercase'>
        <TextFit text='Upcoming event' />
      </h3>
      <div className='flex justify-between'>
        <time dateTime=''>{dayjs(event.date).format('D.MM.YYYY')}</time>
        {event.activity?.title && (
          <div className='uppercase' dangerouslySetInnerHTML={{__html: ionify(event.activity?.title ?? '')}} />
        )}
      </div>
      <h2>{event.title}</h2>
      <div>{event.content}</div>
      {event.links && (
        <>
          <h4>{event.linkTitle}</h4>
          {event.links.map((link) => (
            <a href={link.url} target='_blank' key={link.title}>{link.title}</a> 
          ))}
        </>
      )}
    </div>
  )
}