'use client'

import AnimatedDots from '@/components/icons/AnimatedDots'
import DotsIcon from '@/components/icons/DotsIcon'
import FrontPageHeader from '@/components/layout/FrontPageHeader'
import Header from '@/components/layout/Header'
import { scrollBelowFold } from '@/helpers'

export default function FrontPage ({
  data,
}: {
  data: PageWithExtras<FrontPage>
}) {
  return (
    <>
      <FrontPageHeader title={data.page.title}>
        <div className='frontPageGrid-header pt-10'>
          <Header />
        </div>
        <div className='frontPageGrid-content flex flex-col-reverse sm:flex-row items-center gap-y-32 gap-x-12 justify-center'>
          <div className='text-offwhite font-eina text-lg sm:text-xl xl:text-lg 2xl:text-xl uppercase text-center sm:text-right'>
            {data.page.title}
          </div>
          <DotsIcon className='w-24 sm:w-32 fill-offwhite' />
        </div>
        <div className='frontPageGrid-aboveTheFold flex items-center justify-center pt-4'>
          <button type='button' onClick={scrollBelowFold}>
            <AnimatedDots />
          </button>
        </div>
      </FrontPageHeader>

      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam eros quam, malesuada sit amet finibus ullamcorper, fringilla non elit. Cras volutpat eget ante in viverra. Maecenas luctus viverra tortor eu dapibus. Integer nec justo mollis enim suscipit ornare eu ut dui. Sed nec purus ultricies, bibendum leo finibus, tristique nulla. In nisl purus, gravida sit amet ex vitae, sagittis commodo lectus. Donec finibus lacus sed lectus dignissim, eu sagittis ante lacinia. Praesent vestibulum nisl ut sem pretium, sed sodales risus eleifend. Donec dictum pulvinar posuere. Morbi fermentum vulputate dapibus.

Nullam quis aliquam turpis. Integer mollis dui sed massa luctus varius. Integer vulputate risus a nulla feugiat mollis. Nam sit amet ante purus. Vestibulum a tortor hendrerit, commodo odio id, efficitur tellus. Nulla sodales, quam vitae tincidunt mattis, mauris risus sodales nibh, tempor rhoncus arcu lorem et quam. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi at commodo urna. Donec elit lectus, interdum eu sollicitudin id, pharetra sit amet neque. Sed euismod sollicitudin nibh sit amet varius. Nulla non odio vehicula, accumsan dui in, consectetur nibh. Fusce fringilla vel lorem a consequat.

Ut aliquet nisl vehicula lacus vestibulum tristique. Maecenas feugiat augue eget nibh lacinia, in egestas ligula facilisis. Nunc convallis enim dolor, ut viverra lorem mattis vel. Etiam venenatis lacinia sem et commodo. Ut fringilla ultricies ante, non aliquet eros facilisis a. Praesent ultricies lectus at accumsan accumsan. Integer maximus augue quis velit ornare tempor. Nam tincidunt dolor eros, in aliquet massa vulputate quis. Vivamus at tortor in erat rutrum pellentesque id maximus elit. In sed metus convallis, interdum lectus ac, fermentum metus. Morbi viverra imperdiet vehicula. Nulla elementum efficitur nibh, eu gravida sem convallis sit amet.

Donec vitae risus id mauris posuere iaculis. Sed in risus sed orci dignissim pulvinar eu non orci. Morbi vitae est at diam semper commodo. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Suspendisse sed libero ante. Proin interdum tortor vel massa interdum rhoncus sit amet eu massa. Vivamus in neque et quam venenatis malesuada suscipit in purus. Ut condimentum ullamcorper nibh, eget laoreet eros tristique eget. Suspendisse porta ultricies dui at sollicitudin. Suspendisse suscipit nulla a egestas pellentesque. Interdum et malesuada fames ac ante ipsum primis in faucibus.</p>
      {/*
      <main>
        <div className="flex flex-col gap-section">
          {data.page.title}
        </div>
      </main>
      */}
    </>
  )
}