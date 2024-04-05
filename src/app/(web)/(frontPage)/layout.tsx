export default async function Layout({
  children, // will be a page or nested layout
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <div className='relative bg-yellow-400 z-10 pointer-events-none'>
        {children}
      </div>
    </>
  )
}