import Link from '@/components/Content/Link';
import PortableTextSection from '@/components/Content/PortableTextSection';
import { hasContent, hasLinkContent } from '@/components/Content/helpers';
import Section from '@/components/Layout/Section';
import { TypedObject } from 'sanity';

type Props = {
  page: FrontPageDocument
}

export default function TextSection({ page }: Props) {
  return (
    <>
      {(hasContent(page.content) || hasLinkContent(page?.ctaLink)) && (
        <Section>
          <div className='mx-auto max-w-2xl text-center flex flex-col gap-y-6'>
            {page?.content && hasContent(page.content) && (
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