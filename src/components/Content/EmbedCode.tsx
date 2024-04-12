import { Fragment } from 'react';

type Props = {
  value: EmbedCode
}

export default function EmbedCode({ value }: Props) {
  return (
    <div dangerouslySetInnerHTML={{__html: value.embedHtml}} />
  )
}