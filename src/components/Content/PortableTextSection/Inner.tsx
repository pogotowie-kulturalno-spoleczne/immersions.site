import { PortableText, PortableTextComponents, PortableTextMarkComponent } from '@portabletext/react'
import styles from './PortableTextSection.module.scss'
import { TypedObject } from '@portabletext/types'
import { Image } from '../Image'
import InlineLink from '../InlineLink'
import Logoheader from '../Logoheader'
import EmbedCode from '../EmbedCode'
import { useMemo } from 'react'

type Props = {
  content: TypedObject
  className?: string
  applyGenericStyling?: boolean
}

export default function PortableTextSectionInner({ content, className = '', applyGenericStyling = true }: Props) {
  const components = useMemo((): Partial<PortableTextComponents> => {
    return {
      types: {
        image: Image,
        logoHeader: Logoheader,
        embedCode: EmbedCode
      },
      marks: {
        link: InlineLink as PortableTextMarkComponent<any> | undefined
      }
    };
  }, []);
  return (
    <>
      {applyGenericStyling ? (
        <div className={`${className} ${styles.content}`}>
          <PortableText components={components} value={content} />      
        </div>
      ) : (
        <PortableText components={components} value={content} />    
      )}
    </>
  )
}