export default function VideoBackground() {
  //-top-14 -right-1 -bottom-14 min-h-screen -left-1
  return (
    <div className='fixed top-0 right-0 left-0 h-screen z-0' aria-hidden={true}>
      <video
        itemType="http://schema.org/VideoObject"
        poster="/video/poster.jpg" 
        className="object-fill w-full h-full"
        autoPlay muted loop playsInline
      >
        <source src="/video/background.mp4" type="video/mp4" />
        <source src="/video/background.webm" type="video/webm" />
        <meta itemProp="description" content="Full screen video-background displaying abstract waves of colors in a cloud-like pattern" />
      </video>
    </div>
  )
}