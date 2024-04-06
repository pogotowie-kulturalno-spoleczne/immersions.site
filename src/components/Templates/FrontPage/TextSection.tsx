import Link from '@/components/Content/Link';
import PortableTextSection from '@/components/Content/PortableTextSection';
import Section from '@/components/Layout/Section';

type Props = {
  page: FrontPageDocument
}

export default function TextSection({ page }: Props) {
  return (
    <Section>
      <div className='mx-auto max-w-2xl text-center flex flex-col gap-y-6'>
        <PortableTextSection className='text-xl' content={page.content} />
        {page.ctaLink && (
          <div>
            <Link link={page.ctaLink} className='border-2 px-3.5 py-1 border-offwhite rounded-full font-euro-technic-extended uppercase text-offwhite font-bold' />
          </div>
        )}
      </div>
    </Section>
  )
}