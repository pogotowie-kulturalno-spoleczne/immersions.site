import RecordingWithImage from './RecordingWithImage'
import EmbeddedRecording from './EmbeddedRecording'

type Props = {
  recording: RecordingDocument
}

export default function RecordingCard({ recording }: Props) {
  switch (recording.type) {
    case 'embedHtml':
      return <EmbeddedRecording recording={recording} />
    case 'imageWithLink':
      return <RecordingWithImage recording={recording} />
    default:
      return <></>
  }
}