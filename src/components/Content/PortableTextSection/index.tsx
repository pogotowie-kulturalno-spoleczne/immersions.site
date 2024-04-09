import { PortableText, PortableTextComponents, PortableTextMarkComponent } from '@portabletext/react'
import { TypedObject } from '@portabletext/types'
import styles from './PortableTextSection.module.scss'
import { useMemo } from 'react'
import { Image } from '../Image'
import InlineLink from '../InlineLink'

type Props = {
  content: TypedObject
  className?: string
}

const PortableTextSection = ({ content, className = '' }: Props) => {
  const components = useMemo((): Partial<PortableTextComponents> => {
    return {
      types: {
        image: Image
      },
      marks: {
        link: InlineLink as PortableTextMarkComponent<any> | undefined
      }
    };
  }, []);
  return (
    <div className={`${className} ${styles.content} text-offwhite font-extralight text-xl leading-8`}>
      <PortableText components={components} value={content} />
    </div>
  )
}

export default PortableTextSection
