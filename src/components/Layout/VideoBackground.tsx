type Props = {
  children: React.ReactNode
}

export default function VideoBackground({ children }: Props) {
  return (
    <div aria-hidden={true}>
      <video
        id='video'
        itemType="http://schema.org/VideoObject"
        poster="/video/poster.jpg" 
        className="object-cover w-full min-h-full h-full"
        autoPlay muted loop playsInline
      >
        <source src="/video/background.mp4" type="video/mp4" />
        <source src="/video/background.webm" type="video/webm" />
        <meta itemProp="description" content="Full screen video-background displaying abstract waves of colors in a cloud-like pattern" />
      </video>
      {children}
    </div>
  )
}