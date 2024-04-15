import DotsIcon from '@/components/Icons/DotsIcon'

export default function HeaderTextWithSymbol({
  data,
}: {
  data: FrontPage
}) {
  return (
    <>
      {data.page?.heading && (
        <div className='text-offwhite font-eina text-lg sm:text-xl xl:text-lg 2xl:text-xl uppercase text-center sm:text-right'>
          {data.page.heading}
        </div>
      )}
      <DotsIcon className='w-24 min-h-12 sm:w-32 fill-offwhite' />
    </>
  )
}