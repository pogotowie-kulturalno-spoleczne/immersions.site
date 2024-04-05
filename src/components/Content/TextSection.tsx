import { PortableText } from '@portabletext/react';
import { TypedObject } from '@portabletext/types';

const TextSection = ({
  content
}: {
  content: TypedObject
}) => {
  return (
    <div className='text-offwhite leading-8'>
      <PortableText value={content} />
    </div>
  )
}

export default TextSection
