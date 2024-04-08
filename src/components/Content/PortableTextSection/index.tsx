import { PortableText } from '@portabletext/react'
import { TypedObject } from '@portabletext/types'
import styles from './PortableTextSection.module.scss'

type Props = {
  content: TypedObject
  className?: string
}

const PortableTextSection = ({ content, className = '' }: Props) => {
  return (
    <div className={`${className} ${styles.content} text-offwhite font-extralight text-xl leading-8`}>
      <PortableText value={content} />
    </div>
  )
}

export default PortableTextSection
