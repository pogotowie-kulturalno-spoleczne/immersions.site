import { TypedObject } from '@portabletext/types'
import styles from './PortableTextSection.module.scss'
import { useMemo } from 'react'
import PortableTextSectionInner from './Inner'

type Props = {
  content: TypedObject
  className?: string
  textSize?: 'tiny' | 'small' | 'medium' | 'large'
  fontWeight?: 'thin' | 'normal' | 'bold'
  fontFamily?: 'Inter' | 'Eina'
}

const PortableTextSection = ({ content, textSize = 'medium', fontWeight = 'thin', fontFamily = 'Inter', className = '' }: Props) => {
  const fontFamilyClass = useMemo(() => {
    switch (fontFamily) {
      case 'Inter':
        return 'font-inter'
      case 'Eina':
        return 'font-eina'
    }
  }, [fontFamily])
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
      case 'tiny':
        return 'text-sm leading-6'
      case 'small':
        return 'text-base leading-6'
      case 'medium':
        return 'text-xl leading-8'
      case 'large':
        return 'text-2xl leading-10'
    }
  }, [textSize])
  return (
    <div className={`${className} ${styles.content} ${fontFamilyClass} text-offwhite ${fontWeightClass} ${textSizeClass}`}>
      <PortableTextSectionInner content={content} applyGenericStyling={false} />
    </div>
  )
}

export default PortableTextSection
