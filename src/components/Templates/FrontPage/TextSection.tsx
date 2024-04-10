import Link from '@/components/Content/Link';
import PortableTextSection from '@/components/Content/PortableTextSection';
import { hasContent } from '@/components/Content/helpers';
import Section from '@/components/Layout/Section';
import { TypedObject } from 'sanity';

type Props = {
  page: FrontPageDocument
}

export default function TextSection({ page }: Props) {
  return (
    <>
      {(hasContent(page.content) || page.ctaLink) && (
        <Section className='snap-start snap-always min-h-screen flex items-center'>
          <div className='mx-auto max-w-2xl text-center flex flex-col gap-y-6'>
            {hasContent(page.content) && (
              <PortableTextSection className='text-xl' content={page.content} />
            )}
            {page.ctaLink && (
              <div>
                <Link 
                  link={page.ctaLink} 
                  className='border px-3.5 py-1 border-offwhite hover:bg-offwhite hover:text-zinc-800 rounded-full font-euro-technic-extended uppercase text-offwhite'
                />
              </div>
            )}
          </div>
          
        </Section>
      )}



        
    
    </>
  )
}