import { PortableText, PortableTextComponents, PortableTextMarkComponent } from '@portabletext/react'
import { TypedObject } from '@portabletext/types'
import styles from './PortableTextSection.module.scss'
import { useMemo } from 'react'
import { Image } from '../Image'
import InlineLink from '../InlineLink'
import Logoheader from '../Logoheader'
import EmbedCode from '../EmbedCode'

type Props = {
  content: TypedObject
  className?: string
  textSize?: 'small' | 'medium' | 'large'
  fontWeight?: 'thin' | 'normal' | 'bold'
}

const PortableTextSection = ({ content, textSize = 'medium', fontWeight = 'thin', className = '' }: Props) => {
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
  const fontWeightClass = useMemo(() => {
    switch (fontWeight) {
      case 'thin':
        return 'font-extralight'
      case 'normal':
        return 'font-normal'
      case 'bold':
        return 'font-semibold'
    }
  }, [fontWeight])
  const textSizeClass = useMemo(() => {
    switch (textSize) {
      case 'small':
        return 'text-base leading-6'
      case 'medium':
        return 'text-xl leading-8'
      case 'large':
        return 'text-2xl leading-10'
    }
  }, [textSize])
  return (
    <div className={`${className} ${styles.content} text-offwhite ${fontWeightClass} ${textSizeClass}`}>
      <PortableText components={components} value={content} />
    </div>
  )
}

export default PortableTextSection
