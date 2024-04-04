import DotsIcon from '@/src/components/Icons/DotsIcon'

export default function HeaderTextWithSymbol({
  data,
}: {
  data: PageWithExtras<FrontPage>
}) {
  return (
    <>
      {data.page?.title && (
        <div className='text-offwhite font-eina text-lg sm:text-xl xl:text-lg 2xl:text-xl uppercase text-center sm:text-right'>
          {data.page.title}
        </div>
      )}
      <DotsIcon className='w-24 min-h-12 sm:w-32 fill-offwhite' />
    </>
  )
}