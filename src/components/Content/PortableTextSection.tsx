import { PortableText } from '@portabletext/react';
import { TypedObject } from '@portabletext/types';

type Props = {
  content: TypedObject
  className?: string
}

const PortableTextSection = ({ content, className = '' }: Props) => {
  return (
    <div className={`${className} text-offwhite leading-8`}>
      <PortableText value={content} />
    </div>
  )
}

export default PortableTextSection
