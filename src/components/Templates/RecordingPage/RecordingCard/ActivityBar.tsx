import BorderBox from '@/components/Content/BorderBox'
import { getSingletonPageUrl, ionify } from '@/components/Content/helpers'
import dayjs from 'dayjs'
import Link from 'next/link'

type Props = {
  data: ActivityAttributes
  className?: string
  isTabable?: boolean
}

export default function ActivityBar({ data, className = '', isTabable = true }: Props) {
  const activityUrl = getSingletonPageUrl('activityPage', `?open=activity-${data.activity?._id}`)
  return (
    <div className={`${className} flex gap-4 flex-col xxs:flex-row justify-between`}>
      <BorderBox className='px-5 text-sm sm:text-base font-light text-center'>
        <time dateTime={data.date}>{dayjs(data.date).format('DD.MM.YYYY')}</time>
      </BorderBox>
      {data.activity?.title && (
        <>
          {activityUrl ? (
            <Link href={activityUrl} tabIndex={isTabable ? 0 : -1}>
              <BorderBox hover={true} className='px-5'>
                <div className='uppercase text-sm sm:text-base font-light text-center' dangerouslySetInnerHTML={{__html: ionify(data.activity?.title ?? '')}} />
              </BorderBox>
            </Link>
          ) : (
            <BorderBox className='px-5'>
              <div className='uppercase text-sm sm:text-base font-light text-center' dangerouslySetInnerHTML={{__html: ionify(data.activity?.title ?? '')}} />
            </BorderBox>
          )}
        </>
        
      )}
    </div>
  )
}