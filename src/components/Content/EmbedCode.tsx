import { prepareEmbedHtml } from './helpers'

type Props = {
  value: EmbedCode
}

export default function EmbedCode({ value }: Props) {
  return (
    <div className={value.embedHtmlAspectRatio ? 'relative aspect-video video-embed-container' : ''} dangerouslySetInnerHTML={{__html: prepareEmbedHtml(value.embedHtml)}} />
  )
}